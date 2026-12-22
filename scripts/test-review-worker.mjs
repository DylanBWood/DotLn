#!/usr/bin/env node
// The change review helper (`npm run worker -- review`) over fixture
// repositories with the fake transport: no model is launched here.
import {
  createFixtureRoot,
  excludeFixtureOwnership,
  readTemporaryOwner,
  removeTemporaryPath as rmSync,
} from "./lib/temporary-roots.mjs";
import { runGit } from "./lib/git.mjs";
import {
  write,
  json as prettyJson,
  sha256Hex as sha256,
} from "./lib/helpers.mjs";
import { isMainModule } from "./lib/paths.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  rmdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import {
  capAnswer,
  recordAgentReview,
  readAcceptedReview,
  reviewsLane,
  runChangeReview,
} from "./lib/review-worker.mjs";
import { workingTree } from "./lib/checkpoint.mjs";
import { reviewerBriefs } from "../packages/skeleton/dist/src/loadouts/contributor.js";
import { wholeReviewCases } from "./test-review-record.mjs";
import { spawnSync } from "node:child_process";
import {
  initializeSubagentCounter,
  subagentUsage,
} from "../packages/skeleton/dist/src/subagent-budget.js";

const fixtureGitOptions = {
  maxBuffer: 1024 * 1024,
  onFailure: (result, args) =>
    assert.equal(result.status, 0, `git ${args.join(" ")}: ${result.stderr}`),
};
const git = (repo, args) => runGit(repo, args, fixtureGitOptions);
const commit = (repo, message) => {
  git(repo, ["add", "-A"]);
  git(repo, [
    "-c",
    "maintenance.auto=false",
    "commit",
    "--quiet",
    "-m",
    message,
  ]);
};

const ORDER = `# WO-901 — Fixture order

**Acceptance criteria (all required)**

1. src/module.mjs exports value 2.
2. The fixture's README names the change.
`;

/** A launchpad on main with one order, then that order's branch with a
 * tracked change and an untracked file; the reviews lane is ignored. */
function orderRepository(parent) {
  const repo = realpathSync(createFixtureRoot(join(parent, "review-")));
  git(repo, ["init", "--quiet", "-b", "main"]);
  excludeFixtureOwnership(repo);
  for (const [key, value] of [
    ["user.email", "fixture@example.invalid"],
    ["user.name", "Fixture"],
    ["commit.gpgsign", "false"],
  ])
    git(repo, ["config", key, value]);
  write(repo, ".gitignore", "docs/control/local/\n.dotln-owner.json\n");
  write(repo, "README.md", "# Fixture\n");
  write(repo, "src/module.mjs", "export const value = 1;\n");
  write(repo, "docs/work-orders/WO-901-fixture-order.md", ORDER);
  commit(repo, "fixture base");
  git(repo, ["switch", "--quiet", "-c", "wo-901"]);
  write(repo, "src/module.mjs", "export const value = 2;\n");
  write(repo, "src/added.mjs", "export const added = true;\n");
  return repo;
}

/** A launchpad on main with one order, then a planning branch whose pass
 * document is committed; the reviews lane is ignored. */
function planningRepository(parent, branch) {
  const repo = realpathSync(createFixtureRoot(join(parent, "planning-")));
  git(repo, ["init", "--quiet", "-b", "main"]);
  excludeFixtureOwnership(repo);
  for (const [key, value] of [
    ["user.email", "fixture@example.invalid"],
    ["user.name", "Fixture"],
    ["commit.gpgsign", "false"],
  ])
    git(repo, ["config", key, value]);
  write(repo, ".gitignore", "docs/control/local/\n.dotln-owner.json\n");
  write(repo, "README.md", "# Fixture\n");
  write(repo, "docs/work-orders/WO-901-fixture-order.md", ORDER);
  commit(repo, "fixture base");
  git(repo, ["switch", "--quiet", "-c", branch]);
  write(
    repo,
    "docs/planning/fixture-pass.md",
    "# Fixture pass\n\nPlans WO-901.\n",
  );
  commit(repo, "fixture planning pass");
  return repo;
}

const canned = (parent, name, value) => {
  const path = join(parent, `${name}.json`);
  write(
    parent,
    `${name}.json`,
    prettyJson({ result: value, answerAssignments: true }),
  );
  return path;
};
const roundOne = {
  schemaVersion: 2,
  requestId: "fixture-request",
  items: [],
  tracedConsumers: [],
  findings: [
    {
      id: "F1",
      severity: "blocking",
      summary: "src/module.mjs still needs the README line criterion 2 names.",
      file: "src/module.mjs",
      line: 1,
      basis: { criterion: "2" },
    },
    {
      id: "F2",
      severity: "note",
      summary: "The added module has no consumer yet.",
      file: "src/added.mjs",
      line: null,
      basis: null,
    },
  ],
  rechecks: [],
  filesRead: ["src/module.mjs", "src/added.mjs"],
  report: "Read src/module.mjs and src/added.mjs against the order.",
};

/** Run the helper with the fixture's environment, capturing its output. */
async function review(repo, args, env, now) {
  const saved = Object.fromEntries(
    [
      "DOTLN_WORKER_FIXTURE",
      "CODEX_THREAD_ID",
      "CLAUDE_CODE_SESSION_ID",
      "CLAUDE_SESSION_ID",
      "COPILOT_AGENT_SESSION_ID",
      "DOTLN_DRIVEN_WORKER",
    ].map((key) => [key, process.env[key]]),
  );
  saved.DOTLN_WORKER_FIXTURE_TOUCH = process.env.DOTLN_WORKER_FIXTURE_TOUCH;
  for (const key of Object.keys(saved)) delete process.env[key];
  Object.assign(process.env, env);
  let printed = "";
  try {
    const result = await runChangeReview(repo, args, {
      write: (text) => (printed += text),
      ...(typeof now === "function" ? { now } : now),
    });
    return { result, printed };
  } finally {
    for (const [key, value] of Object.entries(saved))
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
  }
}

// What the kit's one model table launches for a worker on a provider: the
// bound model's exact id, at the binding's effort or else the model's own.
// A case that checks a launch reads it here, so that a change of model is
// made in the table alone.
const kitLaunch = async (worker, provider) => {
  const { KIT_MODELS, KIT_WORKERS } =
    await import("../packages/skeleton/src/worker-models.mjs");
  const binding = KIT_WORKERS[worker][provider];
  const model = KIT_MODELS[binding.model ?? binding];
  return { model: model.id, effort: binding.effort ?? model.effort };
};

export async function reviewWorkerFixtures() {
  const parent = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-review-worker-fixtures-")),
  );
  // The fixture owns its prepared inputs, including those deliberately left
  // incomplete for a retry. Remove them with the fixture at the end of the run.
  const previousTemporaryDirectory = process.env.TMPDIR;
  process.env.TMPDIR = parent;
  try {
    const launchCount = (repo) => {
      const dir = join(repo, "docs/control/local/harness");
      return existsSync(dir)
        ? readdirSync(dir)
            .filter((name) => name.endsWith(".jsonl"))
            .flatMap((name) =>
              readFileSync(join(dir, name), "utf8").split("\n"),
            )
            .filter((line) => line.includes('"event":"WorkerLaunched"')).length
        : 0;
    };
    const reviewArtifacts = (repo) => {
      const dir = join(repo, "docs/control/local/reviews");
      return readdirSync(dir, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) =>
          readFileSync(join(entry.parentPath, entry.name), "utf8"),
        );
    };
    const workerCli = (repo, args, env = {}) =>
      spawnSync("npm", ["run", "--silent", "worker", "--", ...args], {
        cwd: new URL("..", import.meta.url),
        env: { ...process.env, ...env, DOTLN_LAUNCHPAD: repo },
        encoding: "utf8",
        maxBuffer: 8 * 1024 * 1024,
      });
    await wholeReviewCases(parent, {
      orderRepository,
      planningRepository,
      roundOne,
      git,
      write,
      canned,
      review,
      workingTree,
      launchCount,
      reviewArtifacts,
      workerCli,
      mkdir: mkdirSync,
      rmdir: rmdirSync,
    });
    await test("a criteria review on Codex writes its report pair, prints its counts, journals the launch and counts one use", async () => {
      // A launch that names no worker runs the default worker.
      const codexDefault = await kitLaunch("default", "codex");
      const repo = orderRepository(parent);
      const lane = join(repo, "docs/control/local/reviews/WO-901");
      const session = "fixture-codex-thread";
      const harness = join(repo, "docs/control/local/harness");
      assert.equal(initializeSubagentCounter(harness, session), null);
      const before = git(repo, ["status", "--porcelain"]);
      const { result, printed } = await review(
        repo,
        ["--kind", "criteria", "--host", "codex"],
        {
          DOTLN_WORKER_FIXTURE: canned(parent, "round-one", roundOne),
          CODEX_THREAD_ID: session,
        },
      );
      assert.match(
        printed,
        /^review: criteria round 1 found 2 \(1 blocking\); 0 h 0 min\n$/u,
      );
      assert.equal(
        result.report,
        "docs/control/local/reviews/WO-901/round-1-criteria.md",
      );
      const record = JSON.parse(
        readFileSync(join(lane, "round-1-criteria.json"), "utf8"),
      );
      assert.equal(record.kind, "change-review-report");
      assert.deepEqual(record.review, { kind: "criteria", round: 1 });
      assert.equal(record.host, "codex");
      assert.equal(record.model.value, codexDefault.model);
      assert.equal(record.effort.value, codexDefault.effort);
      assert.equal(record.model.source, "command-line");
      assert.equal(record.since, git(repo, ["merge-base", "HEAD", "main"]));
      assert.equal(record.sinceSource, "the merge base with main");
      assert.deepEqual(
        record.findings.map((finding) => [finding.id, finding.basis]),
        [
          ["F1", { criterion: "2" }],
          ["F2", null],
        ],
      );
      assert.ok(record.brief.includes(reviewerBriefs.criteria));
      assert.ok(!record.brief.includes(reviewerBriefs.design));
      assert.ok(record.brief.includes("never start a test-runner gate"));
      assert.ok(
        record.brief.includes("src/added.mjs"),
        "untracked files count",
      );
      assert.ok(record.brief.includes(ORDER.trim()));
      assert.equal(record.checkout.unchanged, true);
      const report = readFileSync(join(lane, "round-1-criteria.md"), "utf8");
      assert.match(report, /^# Change review: criteria, round 1, WO-901$/mu);
      assert.match(
        report,
        /\*\*F1\*\* \(blocking; criterion 2\) `src\/module\.mjs:1`/u,
      );
      assert.match(report, /^- `src\/added\.mjs`$/mu);
      assert.equal(git(repo, ["status", "--porcelain"]), before);
      const journal = readFileSync(
        join(harness, `${sha256(session)}.jsonl`),
        "utf8",
      )
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line));
      const launched = journal.filter((row) => row.event === "WorkerLaunched");
      assert.equal(launched.length, 1);
      assert.equal(launched[0].session, sha256(session));
      assert.equal(launched[0].workOrder, "WO-901");
      assert.equal(launched[0].kind, "criteria");
      assert.equal(launched[0].round, 1);
      assert.equal(launched[0].host, "codex");
      assert.equal(launched[0].harnessVersion, "fixture-v1");
      assert.equal(launched[0].outcome, "report");
      assert.deepEqual(launched[0].model, {
        value: codexDefault.model,
        source: "command-line",
      });
      for (const key of ["startedAt", "endedAt", "durationMs", "tokens"])
        assert.ok(key in launched[0], key);
      const usage = subagentUsage(repo, harness, session);
      assert.equal(usage.count, 1);
      assert.deepEqual(usage.launchedByHost, {
        claude: 0,
        codex: 1,
        unattributed: 0,
      });
    });

    await test("a recheck reads its prior report, and the combined last round carries the three briefs and the prior findings", async () => {
      const repo = orderRepository(parent);
      const first = await review(
        repo,
        ["--kind", "criteria", "--host", "claude"],
        { DOTLN_WORKER_FIXTURE: canned(parent, "first", roundOne) },
      );
      write(repo, "README.md", "# Fixture\n\nValue 2.\n");
      const recheck = canned(parent, "recheck", {
        ...roundOne,
        findings: [],
        rechecks: [
          { id: "criteria.1.F1", outcome: "held", note: "README names it." },
          { id: "criteria.1.F2", outcome: "not-held", note: "Still unused." },
        ],
      });
      const second = await review(
        repo,
        [
          "--kind",
          "criteria",
          "--host",
          "claude",
          "--recheck",
          first.result.report,
        ],
        { DOTLN_WORKER_FIXTURE: recheck },
      );
      assert.match(
        second.printed,
        /^review: criteria round 2 found 0 \(0 blocking\)/u,
      );
      const secondRecord = JSON.parse(
        readFileSync(join(repo, second.result.record), "utf8"),
      );
      const firstRecord = JSON.parse(
        readFileSync(join(repo, first.result.record), "utf8"),
      );
      // A recheck reviews the whole change against its base again, and names
      // the tree the earlier round reviewed so the fixes can be read too.
      assert.equal(secondRecord.since, firstRecord.since);
      assert.equal(secondRecord.sinceSource, "the merge base with main");
      assert.equal(secondRecord.priorReviewedTree, firstRecord.reviewedTree);
      assert.notEqual(secondRecord.reviewedTree, firstRecord.reviewedTree);
      assert.deepEqual(secondRecord.priorFindingIds, [
        "criteria.1.F1",
        "criteria.1.F2",
      ]);
      assert.deepEqual(secondRecord.answered, [
        {
          path: first.result.record,
          recordSha256: sha256(
            readFileSync(join(repo, first.result.record), "utf8"),
          ),
        },
      ]);
      assert.ok(
        secondRecord.brief.includes(
          "This is round 2, a recheck: first confirm or refute the fixes of the earlier findings listed below on the current tree, then review the whole current change against the base below again under your brief.",
        ),
      );
      assert.ok(
        secondRecord.brief.includes(
          `\`git diff ${firstRecord.reviewedTree} ${secondRecord.reviewedTree}\` shows what its fixes changed`,
        ),
      );
      // The stat is the whole change since the merge base, not the fix alone.
      const stat = secondRecord.brief
        .split("The stat is:")[1]
        .split("\n## ")[0];
      for (const path of ["README.md", "src/added.mjs", "src/module.mjs"])
        assert.ok(stat.includes(path), path);
      assert.match(
        readFileSync(join(repo, second.result.report), "utf8"),
        /^- criteria\.1\.F1: held\. README names it\.$/mu,
      );
      write(repo, "src/module.mjs", "export const value = 2; // checked\n");
      const combined = await review(
        repo,
        [
          "--kind",
          "combined",
          "--round",
          "3",
          "--host",
          "codex",
          "--recheck",
          first.result.report,
        ],
        {
          DOTLN_WORKER_FIXTURE: canned(parent, "combined", {
            ...roundOne,
            findings: [],
            rechecks: [],
          }),
        },
      );
      const record = JSON.parse(
        readFileSync(join(repo, combined.result.record), "utf8"),
      );
      assert.equal(
        combined.result.report,
        "docs/control/local/reviews/WO-901/round-3-combined.md",
      );
      for (const brief of Object.values(reviewerBriefs))
        assert.ok(record.brief.includes(brief));
      // The combined round's instruction is WO-250's, word for word.
      assert.ok(
        record.brief.includes(
          `This is the last round: one combined review carrying all three briefs over the change since the base below (the tree ${first.result.record} reviewed). A new finding is admitted only when it breaks an acceptance criterion or a behavior \`main\` had, and any other new finding is recorded in the handoff, not fixed. Recheck the earlier findings listed below where they bear on that change.`,
        ),
      );
      assert.equal(record.since, firstRecord.reviewedTree);
      assert.match(
        record.brief,
        /\*\*criteria\.1\.F1\*\* \(blocking; criterion 2\)/u,
      );
      assert.match(record.brief, /\*\*criteria\.1\.F2\*\* \(note\)/u);
      assert.match(
        record.brief,
        /admitted only when it breaks an acceptance criterion/u,
      );
    });

    await test("a planning subject reviews the branch's planning document and changed orders into the branch's planning lane", async () => {
      const repo = orderRepository(parent);
      git(repo, ["switch", "--quiet", "--discard-changes", "main"]);
      rmSync(join(repo, "src/added.mjs"));
      git(repo, ["switch", "--quiet", "-c", "planning/2030-01-02-fixture"]);
      write(
        repo,
        "docs/planning/fixture-pass-2030-01-02.md",
        "# Fixture pass\n\nPlans WO-901.\n",
      );
      write(
        repo,
        "docs/work-orders/WO-901-fixture-order.md",
        `${ORDER}3. A third criterion the pass adds.\n`,
      );
      commit(repo, "fixture planning pass");
      write(repo, "src/module.mjs", "export const value = 3;\n");
      const { result } = await review(
        repo,
        ["--kind", "criteria", "--host", "codex", "--subject", "planning"],
        { DOTLN_WORKER_FIXTURE: canned(parent, "planning", roundOne) },
        () => new Date("2030-01-02T12:00:00Z"),
      );
      assert.equal(
        result.report,
        "docs/control/local/reviews/planning-2030-01-02-fixture/round-1-criteria.md",
      );
      const record = JSON.parse(
        readFileSync(join(repo, result.record), "utf8"),
      );
      assert.equal(record.subject, "planning");
      assert.equal(record.workOrder, null);
      assert.ok(
        record.brief.includes("docs/planning/fixture-pass-2030-01-02.md:"),
      );
      assert.ok(record.brief.includes("A third criterion the pass adds."));
      assert.ok(!record.brief.includes("export const value = 3"));
      await assert.rejects(
        review(
          repo,
          [
            "--kind",
            "criteria",
            "--host",
            "codex",
            "--order",
            "WO-901",
            "--subject",
            "planning",
          ],
          {},
        ),
        /--order and --subject are exclusive/u,
      );
      git(repo, ["switch", "--quiet", "-c", "wo-902"]);
      await assert.rejects(
        review(
          repo,
          ["--kind", "criteria", "--host", "codex", "--subject", "planning"],
          {},
        ),
        /--subject planning reviews a planning\/ branch/u,
      );
    });

    await test("WO-257 criterion 12: a planning brief past the ceiling is split into batches over more workers with one merged report, a --since round carries only the documents changed since that tree, a batch that returns no report records nothing, and the dry run prints the measured size, the ceiling and the batch plan", async () => {
      const repo = planningRepository(parent, "planning/2030-01-03-batches");
      // Three orders under the per-document cap whose sum passes the ceiling.
      const filler = (id) =>
        `# ${id} — Fixture order\n\n${`${id} carries a long paragraph of fixture prose for the review. `.repeat(2400)}\n`;
      for (const id of ["WO-903", "WO-904", "WO-905"])
        write(repo, `docs/work-orders/${id}-fixture-order.md`, filler(id));
      commit(repo, "three large orders");
      const large = git(repo, ["rev-parse", "HEAD"]).trim();
      const capture = join(parent, "batch-dispatch.md");
      write(
        parent,
        "batch-dispatch.md",
        "planning: fixture\n\n1. first item\n2. second item\n",
      );
      const planning = [
        "--kind",
        "criteria",
        "--host",
        "codex",
        "--subject",
        "planning",
        "--capture",
        capture,
      ];
      const documents = [
        "docs/planning/fixture-pass.md",
        "docs/work-orders/WO-903-fixture-order.md",
        "docs/work-orders/WO-904-fixture-order.md",
        "docs/work-orders/WO-905-fixture-order.md",
      ];
      const dry = JSON.parse(
        (await review(repo, [...planning, "--dry-run"], {})).printed,
      );
      assert.equal(dry.measured.ceiling, 400_000);
      assert.ok(
        dry.measured.brief > dry.measured.ceiling,
        "the whole brief is past the ceiling",
      );
      assert.equal(dry.measured.batches.length, 2);
      assert.deepEqual(
        dry.measured.batches.flatMap((batch) => batch.documents),
        documents,
        "every document of the round is in exactly one batch, in order",
      );
      for (const batch of dry.measured.batches)
        assert.ok(batch.brief <= dry.measured.ceiling, `batch ${batch.number}`);
      assert.ok(dry.brief.includes("this is batch 1 of 2"));
      assert.ok(
        dry.brief.includes(
          "- batch 2: docs/work-orders/WO-905-fixture-order.md",
        ),
      );
      assert.ok(!existsSync(join(repo, "docs/control/local/reviews")));
      const items = (rows) =>
        `Read the orders against the dispatch.\n\n## Items\n\n| Item | Location in the subject | Disposition |\n| --- | --- | --- |\n${rows.map((row) => `| ${row} |`).join("\n")}\n`;
      const first = canned(parent, "batch-one", {
        ...roundOne,
        report: items(["1 | WO-903 criterion 1 | acted on"]),
      });
      const second = canned(parent, "batch-two", {
        ...roundOne,
        findings: [roundOne.findings[1]],
        report: items(["2 | WO-905 criterion 1 | reviewed"]),
      });
      // A batch that returns no report ends the round naming the batch, and
      // no merged report is recorded over the missing one.
      const missing = await review(repo, planning, {
        DOTLN_WORKER_FIXTURE: `${first},none`,
      });
      assert.equal(missing.result.status, "incomplete");
      assert.match(missing.result.failure, /final output absent/);
      const lane = join(
        repo,
        "docs/control/local/reviews/planning-2030-01-03-batches",
      );
      assert.ok(!existsSync(join(lane, "round-1-criteria.md")));
      assert.ok(
        existsSync(join(lane, "round-1-criteria.requests/accepted-1.json")),
      );
      // One worker per batch, each brief under the ceiling with the round's
      // index, and one report keyed by batch.
      const { result, printed } = await review(repo, planning, {
        DOTLN_WORKER_FIXTURE: `${first},${second}`,
      });
      assert.match(
        printed,
        /^review: criteria round 1 found 3 \(1 blocking\); 0 h 0 min; 2 batches\n/u,
      );
      assert.equal(result.batches, 2);
      const record = JSON.parse(
        readFileSync(join(repo, result.record), "utf8"),
      );
      assert.deepEqual(
        record.findings.map((finding) => finding.id),
        ["b1.F1", "b1.F2", "b2.F2"],
      );
      assert.deepEqual(
        record.batches.map((batch) => batch.documents),
        dry.measured.batches.map((batch) => batch.documents),
      );
      for (const batch of record.batches) {
        assert.ok(batch.briefLength <= 400_000);
        assert.ok(batch.brief.includes(`this is batch ${batch.number} of 2`));
        for (const path of documents)
          assert.ok(
            batch.brief.includes(`: ${path} (`),
            `${path} in the index`,
          );
        assert.match(batch.episodeId, new RegExp(`_b${batch.number}$`, "u"));
      }
      const report = readFileSync(join(repo, result.report), "utf8");
      assert.match(
        report,
        /^- Batches: 1 of 2 \(docs\/planning\/fixture-pass\.md, docs\/work-orders\/WO-903-fixture-order\.md, docs\/work-orders\/WO-904-fixture-order\.md; brief \d+ characters; 0 h 0 min\); 2 of 2 \(docs\/work-orders\/WO-905-fixture-order\.md; brief \d+ characters; 0 h 0 min\); each finding is keyed by its batch\.$/mu,
      );
      assert.equal(record.items.length, 2);
      assert.equal(new Set(record.items.map((item) => item.id)).size, 2);
      assert.ok(record.items.every((item) => item.disposition === "reviewed"));
      // A --since round carries only the documents changed since that tree.
      write(
        repo,
        "docs/work-orders/WO-906-fixture-order.md",
        "# WO-906 — Small\n\nOne line.\n",
      );
      commit(repo, "one small order");
      const since = JSON.parse(
        (await review(repo, [...planning, "--dry-run", "--since", large], {}))
          .printed,
      );
      assert.deepEqual(
        since.measured.batches.flatMap((batch) => batch.documents),
        ["docs/work-orders/WO-906-fixture-order.md"],
      );
      assert.equal(since.measured.batches.length, 1);
      // A round under the ceiling has one batch and no batch fields.
      const small = planningRepository(parent, "planning/2030-01-04-small");
      const under = JSON.parse(
        (await review(small, [...planning.slice(0, 6), "--dry-run"], {}))
          .printed,
      );
      assert.equal(under.measured.batches.length, 1);
      assert.ok(under.measured.brief <= under.measured.ceiling);
      assert.ok(!under.brief.includes("this is batch"));
    });

    await test("WO-257 round 2: a document past the room a batch's captures leave is a pointer, and an untracked document unchanged since the named tree is left out", async () => {
      const repo = planningRepository(parent, "planning/2030-01-06-pointers");
      const filler = (id, repeats) =>
        `# ${id} — Fixture order\n\n${`${id} carries a long paragraph of fixture prose for the review. `.repeat(repeats)}\n`;
      write(
        repo,
        "docs/work-orders/WO-903-fixture-order.md",
        filler("WO-903", 2400),
      );
      write(
        repo,
        "docs/work-orders/WO-904-fixture-order.md",
        filler("WO-904", 400),
      );
      commit(repo, "two orders");
      // Two captures, each under the document cap, that together leave the
      // larger order no room beside them under the ceiling: the order becomes
      // a pointer to the checkout, never a refusal (round 1's Codex criteria
      // F5; round 2's criteria F10).
      const captureText = (name) =>
        `planning: fixture ${name}\n\n1. first item\n${"a wide capture line of operator prose that fills the brief. ".repeat(2500)}\n`;
      write(parent, "pointer-dispatch-1.md", captureText("one"));
      write(parent, "pointer-dispatch-2.md", captureText("two"));
      const planning = [
        "--kind",
        "criteria",
        "--host",
        "claude",
        "--subject",
        "planning",
        "--capture",
        join(parent, "pointer-dispatch-1.md"),
        "--capture",
        join(parent, "pointer-dispatch-2.md"),
      ];
      const dry = JSON.parse(
        (await review(repo, [...planning, "--dry-run"], {})).printed,
      );
      assert.ok(dry.measured.brief > dry.measured.ceiling, "the round splits");
      const pointed = dry.batches.find((batch) =>
        batch.pointers.includes("docs/work-orders/WO-903-fixture-order.md"),
      );
      assert.ok(pointed, "the large order is a pointer in its batch");
      assert.match(
        pointed.prompt,
        /docs\/work-orders\/WO-903-fixture-order\.md is \d+ bytes; read it from the checkout\./u,
      );
      assert.ok(
        !dry.batches.some((batch) =>
          batch.pointers.includes("docs/work-orders/WO-904-fixture-order.md"),
        ),
        "the order that fits is carried whole",
      );
      for (const batch of dry.measured.batches)
        assert.ok(batch.brief <= dry.measured.ceiling, `batch ${batch.number}`);
      // An untracked document the named tree already holds unchanged is
      // left out of a --since round; a changed one is in (criteria F4).
      write(
        repo,
        "docs/planning/untracked-pass.md",
        "# Untracked\n\nOne line.\n",
      );
      const withUntracked = JSON.parse(
        (await review(repo, [...planning, "--dry-run"], {})).printed,
      );
      assert.ok(
        withUntracked.measured.batches
          .flatMap((batch) => batch.documents)
          .includes("docs/planning/untracked-pass.md"),
      );
      const snapshot = withUntracked.reviewedTree;
      // A tracked order changes after the snapshot, so the since set is not
      // empty and the branch-base fallback never runs.
      write(
        repo,
        "docs/work-orders/WO-904-fixture-order.md",
        `${filler("WO-904", 400)}An amendment after the snapshot.\n`,
      );
      const unchanged = JSON.parse(
        (
          await review(
            repo,
            [...planning, "--dry-run", "--since", snapshot],
            {},
          )
        ).printed,
      );
      assert.deepEqual(
        unchanged.measured.batches.flatMap((batch) => batch.documents),
        ["docs/work-orders/WO-904-fixture-order.md"],
        "an untracked document unchanged since the tree is not carried",
      );
      write(
        repo,
        "docs/planning/untracked-pass.md",
        "# Untracked\n\nTwo lines.\n",
      );
      const changed = JSON.parse(
        (
          await review(
            repo,
            [...planning, "--dry-run", "--since", snapshot],
            {},
          )
        ).printed,
      );
      assert.deepEqual(
        changed.measured.batches.flatMap((batch) => batch.documents),
        [
          "docs/planning/untracked-pass.md",
          "docs/work-orders/WO-904-fixture-order.md",
        ],
      );
    });

    await test("WO-257 round 1: the helper's brief ceiling is the figure the protocol admits, one character past it refused", async () => {
      const { validateChangeReviewRequest, CHANGE_REVIEW_EFFECT } =
        await import("../packages/skeleton/dist/src/change-review-protocol.js");
      const { CHANGE_REVIEW_BRIEF_CEILING } =
        await import("./lib/review-worker.mjs");
      const capture = realpathSync(
        createFixtureRoot(join(parent, "ceiling-capture-")),
      );
      const request = (length) => ({
        kind: "change-review",
        command: {
          commandId: "cmd_review_ceiling",
          workstreamId: "ws_change_review",
          intent: { kind: "Act", effect: CHANGE_REVIEW_EFFECT, payload: {} },
        },
        episodeId: "ep_review_ceiling",
        model: "claude-opus-5-5",
        effort: "xhigh",
        // The capture lane sits beside the checkout, never inside it.
        cwd: join(parent, "ceiling-checkout"),
        capture,
        review: {
          kind: "criteria",
          round: 1,
          subject: "WO-901",
          requestId: "fixture-request",
          items: [],
          consumerIds: [],
          priorFindingIds: [],
        },
        brief: "x".repeat(length),
        profile: {
          profileId: "change-review-v2",
          modelTools: ["Read", "Grep", "Glob", "Bash"],
        },
      });
      validateChangeReviewRequest(request(CHANGE_REVIEW_BRIEF_CEILING));
      assert.throws(() =>
        validateChangeReviewRequest(request(CHANGE_REVIEW_BRIEF_CEILING + 1)),
      );
    });

    await test("a worker that returns no report is reported as such and writes nothing", async () => {
      const repo = orderRepository(parent);
      const { result, printed } = await review(
        repo,
        ["--kind", "design", "--host", "codex"],
        {
          DOTLN_WORKER_FIXTURE: "none",
          CLAUDE_CODE_SESSION_ID: "fixture-claude",
        },
      );
      assert.equal(result.report, null);
      assert.equal(result.status, "incomplete");
      assert.match(printed, /final output absent/);
      assert.ok(
        !existsSync(
          join(repo, "docs/control/local/reviews/WO-901/round-1-design.md"),
        ),
      );
      const rows = readFileSync(
        join(
          repo,
          "docs/control/local/harness",
          `${sha256("fixture-claude")}.jsonl`,
        ),
        "utf8",
      );
      assert.match(rows, /"event":"WorkerLaunched".*"outcome":"no-report"/u);
    });

    await test("under a Codex session a launch past the cap is refused with the cap's message before any process starts", async () => {
      const repo = orderRepository(parent);
      write(repo, "docs/control/budgets.json", prettyJson({ subagentCap: 1 }));
      const session = "fixture-capped-thread";
      const harness = join(repo, "docs/control/local/harness");
      initializeSubagentCounter(harness, session);
      const env = {
        DOTLN_WORKER_FIXTURE: canned(parent, "capped", roundOne),
        CODEX_THREAD_ID: session,
      };
      assert.ok(
        (await review(repo, ["--kind", "criteria", "--host", "codex"], env))
          .result.report,
      );
      const refused = await review(
        repo,
        ["--kind", "design", "--host", "codex"],
        {
          ...env,
          // A dispatched worker would fail on this path; the refusal never gets there.
          DOTLN_WORKER_FIXTURE: join(parent, "absent.json"),
        },
      );
      assert.match(
        refused.printed,
        /^DOTLN_SUBAGENT_CAP_REFUSED: count 1, cap 1; docs\/control\/budgets\.json subagentCap, or the cap accepted for this dispatch, would be exceeded\./u,
      );
      assert.equal(
        refused.result.refused.split("\n")[0],
        refused.printed.trim(),
      );
      assert.ok(
        !existsSync(
          join(repo, "docs/control/local/reviews/WO-901/round-1-design.md"),
        ),
      );
      assert.equal(subagentUsage(repo, harness, session).count, 1);
      assert.ok(
        !readFileSync(
          join(harness, `${sha256(session)}.jsonl`),
          "utf8",
        ).includes('"kind":"design"'),
        "a refused launch journals no worker",
      );
    });

    await test("WO-287 criterion A4: in an instance the review helper's launch past the cap starts its worker, counts the use and prints the cap's advisory; set to refuse it is withheld as in core", async () => {
      const repo = orderRepository(parent);
      // An exported instance: the kit's manifest and no package sources.
      write(repo, "KIT-MANIFEST.json", "{}\n");
      write(repo, "docs/control/budgets.json", prettyJson({ subagentCap: 1 }));
      const session = "fixture-advised-thread";
      const harness = join(repo, "docs/control/local/harness");
      initializeSubagentCounter(harness, session);
      const env = {
        DOTLN_WORKER_FIXTURE: canned(parent, "advised", roundOne),
        CODEX_THREAD_ID: session,
      };
      assert.ok(
        (await review(repo, ["--kind", "criteria", "--host", "codex"], env))
          .result.report,
      );
      // The second launch is past the cap: the worker runs all the same.
      const advised = await review(
        repo,
        ["--kind", "design", "--host", "codex"],
        env,
      );
      assert.equal(
        advised.result.report,
        "docs/control/local/reviews/WO-901/round-1-design.md",
      );
      assert.match(
        advised.printed,
        /^DotLn advisory: count 1, cap 1; docs\/control\/budgets\.json subagentCap, or the cap accepted for this dispatch, would be exceeded\..* Stop worker-cap advises in this root and the work goes on; it protects the worker uses one spawning session may make\. "stops": \{ "worker-cap": "refuse" \} in dotln\.config\.json makes it refuse and "off" silences it\.\n/u,
      );
      assert.equal(subagentUsage(repo, harness, session).count, 2);
      // The cap's line joins what an admission already said: a count that
      // is a minimum says so in a line of its own, and both are printed.
      const minimum = "DotLn advisory: Subagents: at least 2/1";
      const passed = {
        exceeded:
          "DOTLN_SUBAGENT_CAP_REFUSED: count at least 2, cap 1 would be exceeded.",
        usage: {},
      };
      const both = capAnswer(repo, "worker-cap", {
        ...passed,
        advisory: minimum,
      }).advisory.split("\n");
      assert.equal(both.length, 2, both.join("\n"));
      assert.equal(both[0], minimum);
      assert.match(
        both[1],
        /^DotLn advisory: count at least 2, cap 1 would be exceeded\. Stop worker-cap advises in this root and the work goes on; /u,
      );
      assert.equal(
        capAnswer(repo, "worker-cap", passed).advisory,
        both[1],
        "an admission that said nothing prints the cap's line alone",
      );
      // The owner's line makes the cap refuse again, as it does in core.
      write(
        repo,
        "dotln.config.json",
        prettyJson({ version: 1, stops: { "worker-cap": "refuse" } }),
      );
      const refused = await review(
        repo,
        ["--kind", "consistency", "--host", "codex"],
        { ...env, DOTLN_WORKER_FIXTURE: join(parent, "absent.json") },
      );
      assert.match(
        refused.printed,
        /^DOTLN_SUBAGENT_CAP_REFUSED: count 2, cap 1; .* This is stop worker-cap, which protects the worker uses one spawning session may make\. Its level is this root's owner's to set: "stops": \{ "worker-cap": "advise" \} in dotln\.config\.json, then node scripts\/harness\.mjs emit; a session changes it only when its owner asks\./u,
      );
      assert.ok(
        !existsSync(
          join(
            repo,
            "docs/control/local/reviews/WO-901/round-1-consistency.md",
          ),
        ),
      );
      assert.equal(subagentUsage(repo, harness, session).count, 2);
    });

    await test("a round needs what its brief states, a repair writes its own lane and no report is overwritten", async () => {
      const repo = orderRepository(parent);
      const env = { DOTLN_WORKER_FIXTURE: canned(parent, "rules", roundOne) };
      await assert.rejects(
        review(
          repo,
          ["--kind", "design", "--host", "codex", "--round", "2"],
          env,
        ),
        /round 2 rechecks an earlier report: name it with --recheck/u,
      );
      await assert.rejects(
        review(
          repo,
          ["--kind", "combined", "--host", "codex", "--round", "3"],
          env,
        ),
        /the combined round reads the change since the tree an earlier round reviewed/u,
      );
      const first = await review(
        repo,
        ["--kind", "design", "--host", "codex"],
        env,
      );
      assert.equal(
        first.result.report,
        "docs/control/local/reviews/WO-901/round-1-design.md",
      );
      await assert.rejects(
        review(
          repo,
          [
            "--kind",
            "design",
            "--host",
            "codex",
            "--recheck",
            first.result.report,
            "--round",
            "1",
          ],
          env,
        ),
        /round 1 reviews the whole change; a recheck is round 2 or later/u,
      );
      await assert.rejects(
        review(repo, ["--kind", "design", "--host", "codex"], env),
        /round-1-design\.md already holds this round's design report/u,
      );
      // A fix dispatch after the activation starts the order's first repair,
      // whose ladder starts again at round 1 in a lane of its own.
      write(
        repo,
        "docs/control/orders/WO-901.jsonl",
        [
          '{"type":"WorkOrderActivated","workOrderId":"WO-901"}',
          '{"type":"RepairRequested","workOrderId":"WO-901"}',
          "",
        ].join("\n"),
      );
      const repair = await review(
        repo,
        ["--kind", "design", "--host", "codex"],
        env,
      );
      assert.equal(
        repair.result.report,
        "docs/control/local/reviews/WO-901/repair-1/round-1-design.md",
      );
      const combined = await review(
        repo,
        [
          "--kind",
          "combined",
          "--round",
          "3",
          "--host",
          "codex",
          "--since",
          git(repo, ["rev-parse", "HEAD^{tree}"]),
        ],
        env,
      );
      const record = JSON.parse(
        readFileSync(join(repo, combined.result.record), "utf8"),
      );
      assert.match(
        record.brief,
        /This is the last round: one combined review carrying all three briefs over the change since the base below \(named with --since\)\./u,
      );
      assert.doesNotMatch(record.brief, /Recheck the earlier findings/u);
      assert.ok(
        existsSync(join(repo, first.result.report)),
        "the execution's report stays",
      );
    });

    await test("a failed complete run starts a repair whose ladder writes its own lane", async () => {
      const repo = orderRepository(parent);
      const env = {
        DOTLN_WORKER_FIXTURE: canned(parent, "failed-run", roundOne),
      };
      write(
        repo,
        "docs/control/orders/WO-901.jsonl",
        '{"type":"WorkOrderActivated","workOrderId":"WO-901","recordedAt":"2030-01-01T00:00:00.000Z"}\n',
      );
      const first = await review(
        repo,
        ["--kind", "criteria", "--host", "codex"],
        env,
      );
      assert.equal(
        first.result.report,
        "docs/control/local/reviews/WO-901/round-1-criteria.md",
      );
      // A failed complete review run in this checkout after the activation;
      // an earlier failure, before it, belongs to another activation.
      write(
        repo,
        "docs/control/local/harness/checks.json",
        JSON.stringify([
          {
            checkId: "npm test",
            gateSelection: "review",
            executed: true,
            exitCode: 1,
            recordedAt: "2029-12-31T00:00:00.000Z",
          },
          {
            checkId: "npm test",
            gateSelection: "review",
            executed: true,
            exitCode: 1,
            recordedAt: "2030-01-02T00:00:00.000Z",
          },
        ]),
      );
      const repair = await review(
        repo,
        ["--kind", "criteria", "--host", "codex"],
        env,
      );
      assert.equal(
        repair.result.report,
        "docs/control/local/reviews/WO-901/repair-1/round-1-criteria.md",
      );
    });

    await test("the checkout witness compares contents, and a planning recheck still finds the branch's documents", async () => {
      const repo = orderRepository(parent);
      // src/module.mjs is already modified; changing it again keeps its
      // status line and changes its bytes.
      const touched = await review(
        repo,
        ["--kind", "criteria", "--host", "codex"],
        {
          DOTLN_WORKER_FIXTURE: canned(parent, "touch", roundOne),
          DOTLN_WORKER_FIXTURE_TOUCH: "src/module.mjs",
        },
      );
      assert.equal(touched.result.status, "incomplete");
      assert.match(touched.result.failure, /pinned input changed/);
      const planning = realpathSync(
        createFixtureRoot(join(parent, "planning-")),
      );
      git(planning, ["init", "--quiet", "-b", "main"]);
      excludeFixtureOwnership(planning);
      for (const [key, value] of [
        ["user.email", "fixture@example.invalid"],
        ["user.name", "Fixture"],
        ["commit.gpgsign", "false"],
      ])
        git(planning, ["config", key, value]);
      write(planning, ".gitignore", "docs/control/local/\n.dotln-owner.json\n");
      write(planning, "README.md", "# Fixture\n");
      write(planning, "docs/work-orders/WO-901-fixture-order.md", ORDER);
      commit(planning, "fixture base");
      git(planning, ["switch", "--quiet", "-c", "planning/2030-01-03-fixture"]);
      write(planning, "docs/planning/fixture-pass-2030-01-03.md", "# Pass\n");
      commit(planning, "pass");
      const at = () => new Date("2030-01-03T12:00:00Z");
      const first = await review(
        planning,
        ["--kind", "criteria", "--host", "codex", "--subject", "planning"],
        { DOTLN_WORKER_FIXTURE: canned(parent, "planning-first", roundOne) },
        at,
      );
      write(planning, "README.md", "# Fixture\n\nOnly a supporting file.\n");
      const again = await review(
        planning,
        [
          "--kind",
          "criteria",
          "--host",
          "codex",
          "--subject",
          "planning",
          "--recheck",
          first.result.report,
        ],
        {
          DOTLN_WORKER_FIXTURE: canned(parent, "planning-recheck", {
            ...roundOne,
            findings: [],
            rechecks: [],
          }),
        },
        at,
      );
      const recheckRecord = JSON.parse(
        readFileSync(join(planning, again.result.record), "utf8"),
      );
      assert.ok(
        recheckRecord.brief.includes(
          "docs/planning/fixture-pass-2030-01-03.md:",
        ),
      );
    });

    await test("WO-276 criteria J1 to J4, the worker table: a name is a worker or a model and means one thing, any number of workers resolve each on its own, every refusal names what the table has, and a session's launch of each is the provider's own", async () => {
      const {
        PROVIDERS,
        listWorkerRows,
        listWorkers,
        resolveWorker,
        sessionLaunch,
        showWorker,
        workerTable,
      } = await import("./lib/worker-launch.mjs");
      const { KIT_MODELS, KIT_WORKERS } =
        await import("../packages/skeleton/src/worker-models.mjs");
      const kit = workerTable();
      // Every model the kit lists resolves, by its name and by its exact
      // id, to its own row; the kit's rows are the four the operator named
      // for workers and the two the resident's judge already ran.
      assert.deepEqual(Object.keys(KIT_MODELS), [
        "opus",
        "fable",
        "sol",
        "astra",
        "sonnet",
        "luna",
      ]);
      assert.deepEqual(Object.keys(KIT_WORKERS), [
        "default",
        "advanced",
        "judge",
        "verifier",
      ]);
      for (const [name, row] of Object.entries(KIT_MODELS))
        for (const asked of [name, row.id]) {
          const resolved = resolveWorker(kit, asked);
          assert.deepEqual(
            [
              resolved.name,
              resolved.entry,
              resolved.provider,
              resolved.model,
              resolved.effort,
              resolved.workerType,
            ],
            [
              name,
              "model",
              row.provider,
              { name, id: row.id, family: row.family ?? null },
              row.effort,
              PROVIDERS[row.provider].workerType,
            ],
            asked,
          );
        }
      // The kit's workers: a default and an advanced choice for each
      // provider, and the verifier at an effort of its own.
      for (const [name, worker] of Object.entries(KIT_WORKERS))
        for (const provider of ["claude", "codex"]) {
          const binding = worker[provider];
          const model = typeof binding === "string" ? binding : binding.model;
          const resolved = resolveWorker(kit, name, { provider });
          assert.deepEqual(
            [resolved.entry, resolved.model.id, resolved.effort],
            [
              "worker",
              KIT_MODELS[model].id,
              typeof binding === "string"
                ? KIT_MODELS[model].effort
                : binding.effort,
            ],
            `${name} on ${provider}`,
          );
        }
      // A worker bound to several providers needs one named; an effort
      // given for one launch stands over the binding's and the model's.
      assert.throws(
        () => resolveWorker(kit),
        /the worker "default" runs on claude and codex; name the provider/u,
      );
      assert.equal(
        resolveWorker(kit, "advanced", { provider: "codex", effort: "low" })
          .effort,
        "low",
      );
      assert.throws(
        () => resolveWorker(kit, "opus", { effort: "extreme" }),
        /the effort "extreme" is not one a claude launch takes/u,
      );
      // Forty workers of an instance's own, several on one model, each
      // resolve on their own, and restating the default changes no other.
      const efforts = PROVIDERS.codex.efforts;
      const forty = Object.fromEntries(
        Array.from({ length: 40 }, (unused, index) => [
          `crew-${index + 1}`,
          {
            description: null,
            bindings:
              index % 2
                ? { claude: { model: "fable", effort: null } }
                : {
                    codex: {
                      model: "astra",
                      effort: efforts[index % efforts.length],
                    },
                  },
          },
        ]),
      );
      const crew = workerTable({ named: forty });
      const restated = workerTable({
        named: {
          ...forty,
          default: {
            description: null,
            bindings: { claude: { model: "fable", effort: "low" } },
          },
        },
      });
      for (const [index, name] of Object.keys(forty).entries()) {
        const resolved = resolveWorker(crew, name);
        assert.deepEqual(
          [resolved.provider, resolved.model.name, resolved.effort],
          index % 2
            ? ["claude", "fable", KIT_MODELS.fable.effort]
            : ["codex", "astra", efforts[index % efforts.length]],
          name,
        );
        assert.equal(
          resolved.source.model,
          `dotln.config.json#workers.${name}.${resolved.provider}`,
        );
        assert.deepEqual(resolveWorker(restated, name), resolved, name);
      }
      // The restated default keeps the binding it did not state.
      assert.deepEqual(
        ["claude", "codex"].map((provider) => {
          const { model, effort } = resolveWorker(restated, "default", {
            provider,
          });
          return [model.name, effort];
        }),
        [
          ["fable", "low"],
          ["sol", KIT_MODELS.sol.effort],
        ],
      );
      assert.equal(
        listWorkerRows().length,
        Object.keys(KIT_WORKERS).length + Object.keys(KIT_MODELS).length,
      );
      // One name, one meaning; an unknown name is answered with every
      // name; one id is one model of a provider.
      const row = { provider: "claude", id: "model-a", effort: "high" };
      assert.throws(
        () =>
          workerTable({
            named: {
              fable: {
                description: null,
                bindings: { claude: { model: "opus", effort: null } },
              },
            },
          }),
        /the worker "fable" \(dotln\.config\.json#workers\.fable\) has the name of a model \(the kit's model list\); a name means one thing/u,
      );
      assert.throws(
        () => resolveWorker(crew, "gemini"),
        new RegExp(
          `"gemini" is no worker or model of this instance; it has ${[...Object.keys(KIT_WORKERS), ...Object.keys(forty), ...Object.keys(KIT_MODELS)].join(", ")}`,
          "u",
        ),
      );
      assert.throws(
        () =>
          workerTable({
            models: { second: { ...row, id: KIT_MODELS.opus.id } },
          }),
        /dotln\.models\.json#models\.second\.id gives "second" the id .*, which is the claude model "opus" already; a second effort of a model is a worker, not a model/u,
      );
      assert.throws(
        () => resolveWorker(kit, "sol", { provider: "claude" }),
        /"sol" is a codex model, and this launch is on claude; claude has opus, fable/u,
      );
      // A model of a provider the kit has no launcher for is listed, and
      // refused where a launch would be resolved, naming what is missing.
      const foreign = workerTable({
        models: {
          flash: { provider: "gemini", id: "flash-9", effort: "high" },
        },
      });
      assert.deepEqual(
        listWorkers(foreign).find((entry) => entry.name === "flash").runs,
        [
          {
            provider: "gemini",
            model: "flash",
            id: "flash-9",
            effort: "high",
            family: null,
            launchable: false,
            source: "dotln.models.json#models.flash",
          },
        ],
      );
      assert.throws(
        () => resolveWorker(foreign, "flash"),
        /"flash" runs the gemini model flash-9, and the kit has no launcher for gemini; its launchers are claude and codex/u,
      );
      // A name is any word of the name's form, and `constructor` is one:
      // it is a worker, a model's id or a provider's name like any other,
      // and never something an object merely inherits.
      const odd = workerTable({
        named: {
          constructor: {
            description: null,
            bindings: { claude: { model: "fable", effort: null } },
          },
        },
        models: {
          plain: { provider: "codex", id: "constructor-1", effort: "low" },
          stray: { provider: "constructor", id: "valueof", effort: "low" },
        },
      });
      assert.equal(resolveWorker(odd, "constructor").model.name, "fable");
      assert.equal(resolveWorker(odd, "plain").model.id, "constructor-1");
      assert.throws(
        () => resolveWorker(odd, "stray"),
        /the kit has no launcher for constructor/u,
      );
      assert.throws(
        () =>
          workerTable({
            named: {
              night: {
                description: null,
                bindings: { claude: { model: "constructor", effort: null } },
              },
            },
          }),
        /names the model "constructor", which is not in the model list/u,
      );
      assert.throws(
        () => resolveWorker(kit, "constructor"),
        /"constructor" is no worker or model of this instance/u,
      );
      // An instance's row of a kit model's name replaces that row whole:
      // the family the kit's row stated is gone with its id.
      const repinned = workerTable({ models: { fable: row } });
      assert.deepEqual(resolveWorker(repinned, "fable").model, {
        name: "fable",
        id: "model-a",
        family: null,
      });
      assert.equal(
        sessionLaunch(repinned, resolveWorker(repinned, "fable")),
        null,
      );
      // A Claude session launches the one worker definition: as it stands
      // for the model the definition holds, with an effort where the launch
      // differs, and by family for any other model, which the host
      // resolves and the launch therefore does not call exact.
      const claude = (name, effort) =>
        sessionLaunch(
          kit,
          resolveWorker(kit, name, { provider: "claude", effort }),
        );
      assert.deepEqual(claude("default"), {
        tool: "Agent",
        arguments: { subagent_type: "dotln-worker" },
        exact: true,
      });
      assert.deepEqual(claude("default", "low"), {
        tool: "Agent",
        arguments: { subagent_type: "dotln-worker", effort: "low" },
        exact: true,
      });
      for (const [name, model] of Object.entries(KIT_MODELS)) {
        if (model.provider !== "claude" || model.id === KIT_MODELS.opus.id)
          continue;
        const launch = claude(name);
        assert.deepEqual(
          [launch.tool, launch.arguments, launch.exact],
          [
            "Agent",
            {
              subagent_type: "dotln-worker",
              model: model.family,
              effort: model.effort,
            },
            false,
          ],
          name,
        );
        assert.match(launch.note, /record the model the worker reports/u);
      }
      // What `npm run worker -- show` prints. In a Claude session a
      // worker bound to both providers is Claude's, the other provider's
      // model has no session launch and the note names the kit's commands;
      // a Codex spawn carries the worker's standing rules as its preamble.
      const shown = await showWorker(undefined, "advanced", {
        session: "claude",
      });
      assert.deepEqual(
        [
          shown.provider,
          shown.model.id,
          shown.session.arguments,
          shown.receipt,
        ],
        [
          "claude",
          KIT_MODELS.fable.id,
          { subagent_type: "dotln-worker", model: "fable", effort: "xhigh" },
          "--worker-type dotln-worker",
        ],
      );
      const other = await showWorker(undefined, "sol", { session: "claude" });
      assert.equal(other.session, null);
      assert.match(
        other.note,
        /this Claude session cannot launch a Codex worker itself; npm run worker -- review --host codex --model sol launches a review on it, and npm run plan -- refute --transport codex-cli-exec --model sol a refutation/u,
      );
      // An effort given for the launch is in both commands the note names.
      assert.match(
        (
          await showWorker(undefined, "sol", {
            session: "claude",
            effort: "low",
          })
        ).note,
        /review --host codex --model sol --effort low launches a review on it, and npm run plan -- refute --transport codex-cli-exec --model sol --effort low a refutation/u,
      );
      const spawned = await showWorker(undefined, "astra", {
        provider: "codex",
        session: "codex",
      });
      assert.deepEqual(
        [
          spawned.session.tool,
          spawned.session.arguments,
          spawned.session.exact,
          spawned.receipt,
        ],
        [
          "spawn_agent",
          {
            fork_turns: "none",
            model: KIT_MODELS.astra.id,
            reasoning_effort: KIT_MODELS.astra.effort,
          },
          true,
          "--worker-type codex-spawn-agent",
        ],
      );
      assert.match(
        spawned.session.preamble,
        /never start a test-runner gate in any form/u,
      );
      assert.match(
        spawned.session.preamble,
        /never reads or prints the contents of `docs\/control\/local\/`/u,
      );
      await assert.rejects(
        showWorker(undefined, "default", { session: null }),
        /the worker "default" runs on claude and codex; name the provider/u,
      );
      // A re-pinned model with no family has no session launch on its own
      // provider either, and the note says why.
      const bare = orderRepository(parent);
      write(
        bare,
        "dotln.models.json",
        prettyJson({ schemaVersion: 1, models: { fable: row } }),
      );
      const familyless = await showWorker(bare, "fable", { session: "claude" });
      assert.equal(familyless.session, null);
      assert.match(
        familyless.note,
        /a Claude session's own launch takes a model family, and the model fable states none; npm run worker -- review --host claude --model fable/u,
      );
    });

    await test("WO-276 criteria J2 and J4: every launcher takes what a name runs from the one table, the instance's workers and models over the kit's; the review helper's dry run carries them; and a launch that fails names where the instance wrote its model", async () => {
      const { TRANSPORT_DEFAULTS, resolveLaunch, transportLaunch } =
        await import("./lib/worker-launch.mjs");
      const { KIT_MODELS } =
        await import("../packages/skeleton/src/worker-models.mjs");
      // With nothing declared each transport runs the kit's default
      // worker for its provider, and no place of the instance's named it.
      for (const [transport, provider, model] of [
        ["claude-cli-print", "claude", KIT_MODELS.opus],
        ["codex-cli-exec", "codex", KIT_MODELS.sol],
      ]) {
        assert.deepEqual(transportLaunch(undefined, transport), {
          model: model.id,
          effort: model.effort,
          modelKey: null,
        });
        assert.deepEqual(TRANSPORT_DEFAULTS[transport], {
          host: provider,
          harness: provider === "claude" ? "claude-code" : "codex-cli",
        });
      }
      // A transport's launch names a worker or a model as every other
      // launch does: the name is resolved for the transport's provider, an
      // effort given for the launch stands over the table's, and another
      // provider's model is refused. The fixture double runs the fixture
      // model, and with no transport what is stated is recorded as stated.
      assert.deepEqual(
        transportLaunch(undefined, "claude-cli-print", "advanced"),
        {
          model: KIT_MODELS.fable.id,
          effort: KIT_MODELS.fable.effort,
          modelKey: null,
        },
      );
      assert.deepEqual(
        transportLaunch(undefined, "codex-cli-exec", "advanced", "low"),
        { model: KIT_MODELS.astra.id, effort: "low", modelKey: null },
      );
      assert.throws(
        () => transportLaunch(undefined, "claude-cli-print", "sol"),
        /--model sol: "sol" is a codex model, and this launch is on claude/u,
      );
      assert.throws(
        () => transportLaunch(undefined, "claude-cli-print", KIT_MODELS.sol.id),
        /"sol" is a codex model, and this launch is on claude/u,
      );
      assert.deepEqual(transportLaunch(undefined, "fake"), {
        model: "fixture",
        effort: "max",
        modelKey: null,
      });
      assert.deepEqual(transportLaunch(undefined, null, "as-stated"), {
        model: "as-stated",
        effort: "unknown",
        modelKey: null,
      });
      assert.throws(
        () => transportLaunch(undefined, "carrier-pigeon"),
        /unknown worker transport carrier-pigeon/u,
      );
      // An instance with a model of its own, a default that runs it on
      // Claude and the kit's model at another effort on Codex, and a worker
      // of its own.
      const repo = orderRepository(parent);
      write(
        repo,
        "dotln.config.json",
        prettyJson({
          version: 1,
          workers: {
            default: {
              claude: "haiku",
              codex: { model: "sol", effort: "high" },
            },
            night: { codex: { model: "astra", effort: "medium" } },
          },
        }),
      );
      write(
        repo,
        "dotln.models.json",
        prettyJson({
          schemaVersion: 1,
          models: {
            haiku: { provider: "claude", id: "model-a", effort: "high" },
          },
        }),
      );
      assert.deepEqual(transportLaunch(repo, "claude-cli-print"), {
        model: "model-a",
        effort: "high",
        modelKey:
          "dotln.models.json#models.haiku and dotln.config.json#workers.default.claude",
      });
      assert.deepEqual(transportLaunch(repo, "codex-cli-exec"), {
        model: KIT_MODELS.sol.id,
        effort: "high",
        modelKey: "dotln.config.json#workers.default.codex",
      });
      assert.deepEqual(transportLaunch(repo, "codex-cli-exec", "night"), {
        model: KIT_MODELS.astra.id,
        effort: "medium",
        modelKey: "dotln.config.json#workers.night.codex",
      });
      const night = resolveLaunch(repo, "night");
      assert.deepEqual(
        [night.name, night.host, night.model, night.effort, night.selection],
        ["night", "codex", KIT_MODELS.astra.id, "medium", "model-flag"],
      );
      // A model asked for by its exact id answers to its name, and the
      // kit's model the instance did not touch names no place of its own.
      assert.equal(resolveLaunch(repo, "model-a").name, "haiku");
      assert.equal(resolveLaunch(repo, "fable").modelKey, null);
      // The review helper's dry run prints the launch it would make.
      const args = ["--kind", "criteria", "--host", "claude"];
      const dry = (await review(repo, [...args, "--dry-run"], {})).result;
      const flag = (name) => dry.argv[dry.argv.indexOf(name) + 1];
      assert.deepEqual(
        [flag("--model"), flag("--effort")],
        ["model-a", "high"],
      );
      const codexDry = async (...more) =>
        (
          await review(
            repo,
            ["--kind", "criteria", "--host", "codex", ...more, "--dry-run"],
            {},
          )
        ).result;
      const codex = await codexDry();
      assert.deepEqual(codex.option, {
        name: "default",
        selection: "host-default",
      });
      assert.ok(
        codex.argv.includes('model_reasoning_effort="high"'),
        codex.argv.join(" "),
      );
      const named = await codexDry("--model", "night");
      assert.deepEqual(named.option, {
        name: "night",
        selection: "model-flag",
      });
      assert.ok(
        named.argv.includes('model_reasoning_effort="medium"'),
        named.argv.join(" "),
      );
      // An effort given for the one launch stands over the worker's.
      assert.ok(
        (await codexDry("--model", "night", "--effort", "low")).argv.includes(
          'model_reasoning_effort="low"',
        ),
      );
      await assert.rejects(
        codexDry("--model", "night", "--effort", "extreme"),
        /--model night: the effort "extreme" is not one a codex launch takes/u,
      );
      // A launch that fails, here the fixture launcher's failing double,
      // says where the instance wrote its model; one whose model the kit's
      // own list supplied says nothing of the instance's files.
      const failing = { DOTLN_WORKER_FIXTURE: join(parent, "absent.json") };
      assert.match(
        (await review(repo, args, failing)).printed,
        /review incomplete: .* The model model-a came from dotln\.models\.json#models\.haiku and dotln\.config\.json#workers\.default\.claude; a model the host does not offer is corrected there\./u,
      );
      const bare = orderRepository(parent);
      const unconfigured = await review(bare, args, failing);
      assert.match(unconfigured.printed, /review incomplete:/u);
      assert.ok(
        !/The model .* came from/u.test(unconfigured.printed),
        unconfigured.printed,
      );
    });

    await test("a long transcript costs a bounded tail, never the run, and Codex's final message is read from its own file", async () => {
      const { runWorkerProcess, CodexCliExecWorkOrderTransport } =
        await import("../packages/skeleton/dist/src/worker-transport.js");
      // Two megabytes of event lines, then the last line a decoder needs.
      const running = runWorkerProcess({
        binary: process.execPath,
        args: [
          "-e",
          "const line = JSON.stringify({type:'item.completed',item:{type:'command_execution',aggregated_output:'x'.repeat(1000)}}) + '\\n'; for (let i = 0; i < 2000; i++) process.stdout.write(line); process.stdout.write(JSON.stringify({type:'turn.completed'}) + '\\n');",
        ],
        cwd: parent,
        input: "",
        timeoutMs: 60_000,
        stdoutTailBytes: 64 * 1024,
      });
      const output = await running.completed;
      assert.ok(Buffer.byteLength(output.stdout) <= 64 * 1024);
      const lines = output.stdout.trim().split("\n");
      for (const line of lines) JSON.parse(line);
      assert.deepEqual(JSON.parse(lines.at(-1)), { type: "turn.completed" });
      // The Codex form writes its final message to the capture lane; the
      // decoder reads it there, whatever the kept stream holds.
      const repo = orderRepository(parent);
      const dry = await review(
        repo,
        ["--kind", "criteria", "--host", "codex", "--dry-run"],
        {},
      );
      const argv = JSON.parse(dry.printed).argv;
      const lastMessage = argv[argv.indexOf("--output-last-message") + 1];
      assert.match(lastMessage, /\/last-message\.txt$/u);
      const { CHANGE_REVIEW_EFFECT } =
        await import("../packages/skeleton/dist/src/change-review-protocol.js");
      const capture = realpathSync(createFixtureRoot(join(parent, "capture-")));
      const request = {
        kind: "change-review",
        command: {
          commandId: "cmd_review_fixture",
          workstreamId: "ws_change_review",
          intent: { kind: "Act", effect: CHANGE_REVIEW_EFFECT, payload: {} },
        },
        episodeId: "ep_review_fixture",
        model: "gpt-6.1-sol",
        effort: "max",
        cwd: repo,
        capture,
        review: {
          kind: "criteria",
          round: 1,
          subject: "WO-901",
          requestId: "fixture-request",
          items: [],
          consumerIds: [],
          priorFindingIds: [],
        },
        brief: "# Fixture brief\n",
        profile: {
          profileId: "change-review-v2",
          modelTools: ["Read", "Grep", "Glob", "Bash"],
        },
      };
      let launched;
      const transport = new CodexCliExecWorkOrderTransport((launch) => {
        launched = launch;
        write(capture, "last-message.txt", JSON.stringify(roundOne));
        return {
          accepted: Promise.resolve(),
          completed: Promise.resolve({
            // The kept tail lost every agent message; the file holds it.
            stdout: `${JSON.stringify({ type: "turn.completed" })}\n`,
            stderr: "",
            exitCode: 0,
          }),
          alive: () => false,
          kill: () => {},
        };
      }, "0.166.0");
      const result = await transport.dispatch(request, Date.now).completed;
      assert.equal(launched.stdoutTailBytes, 8_000_000);
      assert.equal(
        launched.args[launched.args.indexOf("--output-last-message") + 1],
        join(capture, "last-message.txt"),
      );
      assert.deepEqual(
        result.findings.map((finding) => finding.id),
        ["F1", "F2"],
      );
    });

    await test("every kind's brief on both hosts opens with the paraphrase rule and the two no-print rules, and its measured size is printed (WO-259)", async () => {
      const repo = orderRepository(parent);
      const { operatorWordsRule, workerNoPrintRules } =
        await import("../packages/compiler/dist/src/index.js");
      // The combined round names the tree an earlier round reviewed.
      const since = runGit(repo, ["rev-parse", "HEAD^{tree}"]);
      for (const host of ["claude", "codex"])
        for (const kind of ["criteria", "design", "consistency", "combined"]) {
          const printed = JSON.parse(
            (
              await review(
                repo,
                [
                  "--kind",
                  kind,
                  "--host",
                  host,
                  ...(kind === "combined" ? ["--since", since] : []),
                  "--dry-run",
                ],
                {},
              )
            ).printed,
          );
          const preamble = printed.brief.split("\n## Brief")[0];
          for (const rule of [operatorWordsRule, workerNoPrintRules])
            assert.ok(preamble.includes(rule), `${host} ${kind}`);
          assert.match(
            preamble,
            /never prints a commit header or an author line/u,
          );
          assert.equal(printed.measured.brief, printed.brief.length);
          assert.equal(typeof printed.measured.ceiling, "number");
        }
    });

    await test("a launch that names a part tells its worker which part's criteria are due and that the others are not, in every kind's brief, and refuses a part that is no capital letter or belongs to a planning subject (WO-276)", async () => {
      const repo = orderRepository(parent);
      const since = runGit(repo, ["rev-parse", "HEAD^{tree}"]);
      const brief = async (kind, extra) =>
        JSON.parse(
          (
            await review(
              repo,
              [
                "--kind",
                kind,
                "--host",
                "codex",
                ...(kind === "combined" ? ["--since", since] : []),
                ...extra,
                "--dry-run",
              ],
              {},
            )
          ).printed,
        ).brief;
      const sentence =
        "This launch reviews Part C of an order whose execution plan is divided into parts. Judge the change against the order's design frame (the Design items before its first part) and Part C's own design, steps, acceptance criteria, Preflight line, known issues and non-goals. The other parts' criteria are not due: a criterion of another part that the change does not meet is no finding.";
      for (const kind of ["criteria", "design", "consistency", "combined"]) {
        const named = await brief(kind, ["--part", "C"]);
        const round = named.split("\n## Round\n")[1].split("\n## Change\n")[0];
        assert.ok(round.includes(sentence), `${kind} names the part`);
        // A launch that names no part carries the same brief without it.
        const whole = await brief(kind, []);
        assert.ok(!whole.includes("This launch reviews Part"), kind);
        assert.equal(named.replace(`\n\n${sentence}`, ""), whole, kind);
      }
      for (const [part, refusal] of [
        ["c", /--part names a part by its capital letter/u],
        ["AB", /--part names a part by its capital letter/u],
        ["3", /--part names a part by its capital letter/u],
        ["C-A", /--part names a part by its capital letter/u],
        ["B-B", /--part names a part by its capital letter/u],
      ])
        await assert.rejects(brief("criteria", ["--part", part]), refusal);
      // A review of the whole change while the order is still being executed
      // names the parts done so far: the later parts' criteria are not due.
      const ranged = await brief("design", ["--part", "A-C"]);
      assert.ok(
        ranged.includes(
          "This launch reviews Parts A to C of an order whose execution plan is divided into parts and is still being executed, part by part.",
        ),
      );
      assert.ok(
        ranged.includes(
          "The later parts are not built yet and their criteria are not due",
        ),
      );
      await assert.rejects(
        review(
          repo,
          [
            "--kind",
            "criteria",
            "--host",
            "codex",
            "--subject",
            "planning",
            "--part",
            "C",
            "--dry-run",
          ],
          {},
        ),
        /--part names a part of an order, never of a planning subject/u,
      );
    });

    await test("a dry run prints the Codex argv with its tool features on and the Claude argv with its read tools", async () => {
      // Each host's launch runs that host's default worker.
      const codexDefault = await kitLaunch("default", "codex");
      const claudeDefault = await kitLaunch("default", "claude");
      const repo = orderRepository(parent);
      const codex = await review(
        repo,
        ["--kind", "criteria", "--host", "codex", "--dry-run"],
        {},
      );
      const codexArgv = JSON.parse(codex.printed).argv;
      assert.ok(codexArgv.includes("--sandbox"));
      assert.equal(codexArgv[codexArgv.indexOf("--sandbox") + 1], "read-only");
      const disabled = codexArgv.flatMap((arg, index) =>
        arg === "--disable" ? [codexArgv[index + 1]] : [],
      );
      assert.ok(disabled.length > 0);
      for (const feature of ["code_mode_host", "shell_tool", "unified_exec"])
        assert.ok(!disabled.includes(feature), feature);
      assert.equal(
        codexArgv[codexArgv.indexOf("--model") + 1],
        codexDefault.model,
      );
      const claude = await review(
        repo,
        ["--kind", "criteria", "--host", "claude", "--dry-run"],
        {},
      );
      const claudeArgv = JSON.parse(claude.printed).argv;
      assert.equal(
        claudeArgv[claudeArgv.indexOf("--tools") + 1],
        "Read,Grep,Glob,Bash",
      );
      const allowedTools = claudeArgv[claudeArgv.indexOf("--allowedTools") + 1];
      for (const tool of ["Read", "Grep", "Glob", "Bash(git diff:*)"])
        assert.ok(allowedTools.split(",").includes(tool), tool);
      assert.equal(
        claudeArgv[claudeArgv.indexOf("--model") + 1],
        claudeDefault.model,
      );
      assert.equal(
        claudeArgv[claudeArgv.indexOf("--effort") + 1],
        claudeDefault.effort,
      );
      assert.ok(
        !existsSync(join(repo, "docs/control/local/reviews")),
        "a dry run writes nothing",
      );
    });

    await test("two planning passes on one date each run their own round 1 in a lane named by the branch, and a --since round 1 starts a ladder of its own", async () => {
      const repo = planningRepository(parent, "planning/2030-01-02-first");
      const args = ["--kind", "criteria", "--host", "claude"];
      const planning = [...args, "--subject", "planning"];
      const env = {
        DOTLN_WORKER_FIXTURE: canned(parent, "lane-first", roundOne),
      };
      const dry = async () =>
        JSON.parse(
          (await review(repo, [...planning, "--dry-run"], {})).printed,
        );
      const lane = "docs/control/local/reviews";
      assert.equal(
        (await dry()).report,
        `${lane}/planning-2030-01-02-first/round-1-criteria.md`,
      );
      const first = await review(repo, planning, env);
      assert.equal(
        first.result.report,
        `${lane}/planning-2030-01-02-first/round-1-criteria.md`,
      );
      // The day's second pass, on its own branch from main.
      git(repo, ["switch", "--quiet", "main"]);
      git(repo, ["switch", "--quiet", "-c", "planning/2030-01-02-second"]);
      write(repo, "docs/planning/second-pass.md", "# Second pass\n");
      commit(repo, "second pass");
      assert.equal(
        (await dry()).report,
        `${lane}/planning-2030-01-02-second/round-1-criteria.md`,
      );
      const second = await review(repo, planning, env);
      assert.equal(
        second.result.report,
        `${lane}/planning-2030-01-02-second/round-1-criteria.md`,
      );
      // The first pass's lane holds its round 1; a fresh round 1 names its
      // base with --since and keeps a ladder of its own beside the first.
      git(repo, ["switch", "--quiet", "planning/2030-01-02-first"]);
      await assert.rejects(
        review(repo, planning, env),
        /round-1-criteria\.md already holds this round's criteria report; .*a fresh round 1 names its base with --since/u,
      );
      const base = git(repo, ["rev-parse", "HEAD^{tree}"]);
      const fresh = await review(repo, [...planning, "--since", base], env);
      const ladder = `${lane}/planning-2030-01-02-first/since-${base.slice(0, 12)}`;
      assert.equal(fresh.result.report, `${ladder}/round-1-criteria.md`);
      const record = JSON.parse(
        readFileSync(join(repo, fresh.result.record), "utf8"),
      );
      assert.equal(record.since, base);
      assert.equal(record.sinceSource, "named with --since");
      assert.deepEqual(record.ladder, {
        base,
        lane: `since-${base.slice(0, 12)}`,
      });
      assert.ok(existsSync(join(repo, first.result.report)));
      // Its recheck follows it into that ladder, against the same base.
      write(
        repo,
        "docs/planning/fixture-pass.md",
        "# Fixture pass\n\nAmended.\n",
      );
      const recheck = await review(
        repo,
        [...planning, "--recheck", fresh.result.report],
        {
          DOTLN_WORKER_FIXTURE: canned(parent, "lane-recheck", {
            ...roundOne,
            findings: [],
            rechecks: [],
          }),
        },
      );
      assert.equal(recheck.result.report, `${ladder}/round-2-criteria.md`);
      const recheckRecord = JSON.parse(
        readFileSync(join(repo, recheck.result.record), "utf8"),
      );
      assert.equal(recheckRecord.since, base);
      assert.equal(recheckRecord.priorReviewedTree, record.reviewedTree);
      // The record route takes the same lane and the same --since rule.
      const prepared = await runChangeReview(
        repo,
        [
          "--kind",
          "design",
          "--subject",
          "planning",
          "--since",
          base,
          "--prepare",
        ],
        { write() {} },
      );
      const [request] = prepared.requests;
      writeFileSync(
        request.returnSlot,
        JSON.stringify({ ...roundOne, requestId: request.requestId }),
      );
      const recorded = await recordAgentReview(
        repo,
        ["--request", request.requestId, "--from", request.returnSlot],
        { write() {} },
      );
      assert.equal(recorded.report, `${ladder}/round-1-design.md`);
    });

    await test("a prepared review belongs to the session, not to its command", async () => {
      const repo = orderRepository(parent);
      const prepared = await runChangeReview(
        repo,
        ["--kind", "design", "--prepare"],
        { write() {} },
      );
      const { owner } = readTemporaryOwner(
        dirname(prepared.requests[0].inputDirectory),
      );
      assert.notEqual(owner.pid, process.pid);
      const { sessionHostIdentity } =
        await import("../packages/skeleton/dist/src/harness-host.js");
      const host = sessionHostIdentity(repo);
      assert.deepEqual([owner.pid, owner.birth], [host.pid, host.birth]);
    });

    await test("WO-276 criterion C1: every kind's round-one brief states what blocks and asks for the writer, a recheck's brief states what blocks beside its own rule, and a refused criteria report is kept under a name that marks it refused while the round records none", async () => {
      const repo = orderRepository(parent);
      const blocking =
        "A finding blocks when it names the acceptance criterion it fails and an input the kit's writers or an author's ordinary text produce, or a leak (a copy, a broken link or a wrong pass admitted), or behavior `main` had with the probe that shows it; anything else is reported as a recorded finding.";
      const asks =
        "For each finding, say which writer produces the input it names, or that you found none.";
      const round = (brief) =>
        brief.split("\n## Round\n")[1].split("\n## Change\n")[0];
      const dry = async (args) =>
        JSON.parse(
          (await review(repo, [...args, "--host", "claude", "--dry-run"], {}))
            .printed,
        ).brief;
      for (const kind of ["criteria", "design", "consistency"]) {
        const text = round(await dry(["--kind", kind]));
        assert.ok(text.includes(blocking), `${kind} states what blocks`);
        assert.ok(text.includes(asks), `${kind} asks for the writer`);
      }
      // A combined round 1 is round one of a combined or a paired ladder.
      const combined = round(await dry(["--kind", "combined", "--round", "1"]));
      assert.ok(
        combined.includes(
          "This is round 1: one combined review carrying all three briefs over the whole change against the base below (the merge base with main).",
        ),
        combined,
      );
      assert.ok(combined.includes(blocking) && combined.includes(asks));
      // A recheck keeps its own rule and states what blocks beside it.
      const first = await review(
        repo,
        ["--kind", "criteria", "--host", "codex"],
        {
          DOTLN_WORKER_FIXTURE: canned(parent, "c1-round-one", roundOne),
        },
      );
      const recheck = round(
        await dry([
          "--kind",
          "criteria",
          "--round",
          "2",
          "--recheck",
          first.result.report,
        ]),
      );
      assert.ok(recheck.includes(blocking), recheck);
      assert.ok(recheck.includes("A new finding is admitted only when"));
      assert.ok(!recheck.includes(asks));
    });

    await test("WO-276 criterion C6: the failures report counts each paired order's rounds by class and by who found each finding, with its first verification and the sums, and an order that declares no paired round contributes nothing", async () => {
      const { pairedRoundReport } = await import("./lib/plan-failures.mjs");
      const repo = realpathSync(createFixtureRoot(join(parent, "paired-")));
      const order = (id, ladder) =>
        `# ${id} — Fixture order\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n${ladder ? `**Review ladder:** ${ladder}\n` : ""}\n**Objective:** fixture.\n`;
      const finding = (id, finders, klass, disposition = "fixed") => ({
        id,
        finders,
        class: klass,
        disposition,
      });
      const decision = (id, number, extra = {}) =>
        `## ${id}-D00${number} — Fixture decision ${number}\n\n\`\`\`json\n${JSON.stringify(
          {
            id: `${id}-D00${number}`,
            date: "2030-01-09",
            dispatch: "resume: next",
            decision: "A fixture decision.",
            evidence: ["fixture"],
            rejected: [],
            reopenWhen: "never in this fixture",
            ...extra,
          },
          null,
          2,
        )}\n\`\`\`\n`;
      const decisions = (id, blocks) =>
        write(
          repo,
          `docs/evidence/${id}/decisions.md`,
          `# ${id} decisions\n\n${blocks.join("\n")}`,
        );
      write(
        repo,
        "docs/work-orders/WO-911-first.md",
        order("WO-911", "paired"),
      );
      // A derived order is an order: the report enumerates what every
      // reader of the orders does (rolling review 10).
      write(
        repo,
        "docs/work-orders/derived/WO-912-second.md",
        order("WO-912", "paired"),
      );
      write(repo, "docs/work-orders/WO-913-full.md", order("WO-913", "full"));
      write(repo, "docs/work-orders/WO-914-silent.md", order("WO-914"));
      decisions("WO-911", [
        decision("WO-911", 1),
        decision("WO-911", 2, {
          roundFindings: [
            finding("F1", ["criteria", "combined"], "criterion"),
            finding("F2", ["combined"], "criterion"),
            finding("F3", ["design"], "lesser", "recorded"),
            finding("F4", ["consistency", "design"], "improvement", "recorded"),
          ],
        }),
        decision("WO-911", 3, {
          roundFindings: [finding("G1", ["combined"], "none", "recorded")],
        }),
      ]);
      decisions("WO-912", [
        decision("WO-912", 1, {
          roundFindings: [
            finding("F1", ["criteria"], "criterion"),
            finding("F2", ["criteria", "design", "combined"], "lesser"),
          ],
        }),
      ]);
      // An order that declares the full ladder is not counted, whatever its
      // decisions hold.
      decisions("WO-913", [
        decision("WO-913", 1, {
          roundFindings: [finding("F1", ["combined"], "criterion")],
        }),
      ]);
      const report = pairedRoundReport(repo, {
        facts: [
          { fact: "first-verification", order: "WO-911", failed: true },
          { fact: "first-verification", order: "WO-913", failed: false },
        ],
      });
      const counts = (rows) =>
        Object.fromEntries(
          ["criterion", "lesser", "improvement", "none"].map((name, at) => [
            name,
            {
              combinedOnly: rows[at][0],
              kindsOnly: rows[at][1],
              both: rows[at][2],
            },
          ]),
        );
      assert.deepEqual(
        report.orders.map(
          ({ workOrder, firstVerification, rounds, counts }) => ({
            workOrder,
            firstVerification,
            rounds,
            counts,
          }),
        ),
        [
          {
            workOrder: "WO-911",
            firstVerification: "fail",
            rounds: 2,
            counts: counts([
              [1, 0, 1],
              [0, 1, 0],
              [0, 1, 0],
              [1, 0, 0],
            ]),
          },
          {
            workOrder: "WO-912",
            firstVerification: "none",
            rounds: 1,
            counts: counts([
              [0, 1, 0],
              [0, 0, 1],
              [0, 0, 0],
              [0, 0, 0],
            ]),
          },
        ],
      );
      assert.deepEqual(
        report.orders[0].perRound.map(({ decision, findings }) => [
          decision,
          findings,
        ]),
        [
          ["WO-911-D002", 4],
          ["WO-911-D003", 1],
        ],
      );
      assert.deepEqual(report.sums, {
        orders: 2,
        rounds: 3,
        counts: counts([
          [1, 1, 1],
          [0, 1, 1],
          [0, 1, 0],
          [1, 0, 0],
        ]),
        firstVerification: { pass: 0, fail: 1, none: 1 },
      });
      // An entry the shape check refuses is not counted (WO-276, the attack
      // on Part C): an unknown finder, a repeated identifier, a field of no
      // finding.
      const { roundFindingCounts } = await import("./lib/round-findings.mjs");
      assert.deepEqual(
        roundFindingCounts([
          finding("F1", ["combined"], "criterion"),
          finding("F1", ["combined"], "criterion"),
          finding("F2", ["reviewer"], "lesser"),
          { ...finding("F3", ["design"], "none"), note: "extra" },
          finding("F4", ["design", "design"], "none"),
          finding("F5", ["design"], "none", "maybe"),
        ]),
        counts([
          [1, 0, 0],
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 0],
        ]),
      );
      // The page is bounded, and every later order declares a paired ladder:
      // with forty of them the page still fits, holds the sums over all and
      // a line for each of the latest eight, and names where the rest are.
      for (let number = 20; number < 60; number++) {
        const id = `WO-9${number}`;
        write(repo, `docs/work-orders/${id}-paired.md`, order(id, "paired"));
        decisions(id, [
          decision(id, 1, {
            roundFindings: [
              finding("F1", ["criteria", "combined"], "criterion"),
            ],
          }),
        ]);
      }
      write(repo, ".gitignore", "docs/control/local/\n");
      git(repo, ["init", "--quiet", "-b", "main"]);
      for (const [key, value] of [
        ["user.email", "fixture@example.invalid"],
        ["user.name", "Fixture"],
        ["commit.gpgsign", "false"],
      ])
        git(repo, ["config", key, value]);
      commit(repo, "paired orders");
      const { planningFailures } = await import("./lib/plan-failures.mjs");
      const page = planningFailures(repo);
      assert.ok(Buffer.byteLength(JSON.stringify(page, null, 2)) <= 8192);
      assert.equal(page.pairedRounds.sums.orders, 42);
      assert.equal(page.pairedRounds.ordersNotShown, 34);
      assert.deepEqual(
        page.pairedRounds.orders.map((line) => line.slice(0, 6)),
        [52, 53, 54, 55, 56, 57, 58, 59].map((number) => `WO-9${number}`),
      );
      assert.equal(
        page.pairedRounds.orders.at(-1),
        "WO-959: first verification none; rounds 1; criterion 0/0/1; lesser 0/0/0; improvement 0/0/0; none 0/0/0",
      );
      assert.match(page.pairedRounds.every, /failures --export/u);
    });

    await test("a registered target's order is reviewed on the target's base and candidate, read-only in the target, counted once and reported in the launchpad's lane", async () => {
      const launchpad = orderRepository(parent);
      const target = realpathSync(createFixtureRoot(join(parent, "target-")));
      git(target, ["init", "--quiet", "-b", "main"]);
      excludeFixtureOwnership(target);
      for (const [key, value] of [
        ["user.email", "fixture@example.invalid"],
        ["user.name", "Fixture"],
        ["commit.gpgsign", "false"],
      ])
        git(target, ["config", key, value]);
      write(target, "lib/service.mjs", "export const service = 1;\n");
      commit(target, "target base");
      const baseCommit = git(target, ["rev-parse", "HEAD"]);
      git(target, ["switch", "--quiet", "-c", "wo-901"]);
      write(target, "lib/service.mjs", "export const service = 2;\n");
      write(target, "lib/added.mjs", "export const added = true;\n");
      write(
        launchpad,
        "docs/control/orders/WO-901.jsonl",
        `${JSON.stringify({
          type: "WorkOrderActivated",
          workOrderId: "WO-901",
          workOrderPath: "docs/work-orders/WO-901-fixture-order.md",
          repositoryId: "service",
          baseCommit,
        })}\n`,
      );
      // The launchpad registers the target repository, as worktree start
      // requires and the binding the close shares checks.
      write(
        launchpad,
        "dotln.config.json",
        prettyJson({
          version: 1,
          classes: { fixture: { checks: [], supports: [] } },
          repositories: {
            service: {
              baseBranch: "main",
              worktreeParent: "../targets",
              repositoryClass: "fixture",
              authorityProfile: {
                authorityEnvelopeId: "fixture.target",
                allowedEffects: ["repo.read", "repo.test"],
                deniedEffects: ["repo.push"],
                resourceLimits: {},
                requiredEvidence: [],
                expiresAt: Number.MAX_SAFE_INTEGER,
                revocationEventTypes: [],
              },
            },
          },
        }),
      );
      write(
        launchpad,
        "docs/control/local/target-worktrees.json",
        prettyJson({
          [target]: {
            target,
            launchpad,
            workOrderId: "WO-901",
            repositoryId: "service",
            baseCommit,
            branch: "wo-901",
          },
        }),
      );
      const args = [
        "--kind",
        "criteria",
        "--host",
        "claude",
        "--target",
        "service",
        "--order",
        "WO-901",
      ];
      // The target's own file monitor never runs for a review: the helper
      // reads the target with the host's safe Git options.
      const marker = join(parent, "fsmonitor-ran");
      write(parent, "fsmonitor.sh", `#!/bin/sh\ntouch "${marker}"\n`);
      chmodSync(join(parent, "fsmonitor.sh"), 0o755);
      git(target, ["config", "core.fsmonitor", join(parent, "fsmonitor.sh")]);
      const dry = JSON.parse(
        (await review(launchpad, [...args, "--dry-run"], {})).printed,
      );
      assert.ok(!existsSync(marker), "the target's file monitor did not run");
      git(target, ["config", "--unset", "core.fsmonitor"]);
      assert.equal(dry.since, baseCommit);
      assert.equal(dry.reviewedTree, workingTree(target));
      assert.equal(git(target, ["cat-file", "-t", dry.reviewedTree]), "tree");
      const stat = dry.brief.split("The stat is:")[1].split("\n## ")[0];
      for (const path of ["lib/service.mjs", "lib/added.mjs"])
        assert.ok(stat.includes(path), path);
      assert.ok(
        !stat.includes("src/module.mjs"),
        "the launchpad's change is not reviewed",
      );
      assert.ok(
        dry.brief.includes(
          "The assigned working directory contains the pinned checkout.",
        ),
      );
      assert.ok(dry.brief.includes("registered target service"));
      assert.ok(dry.brief.includes(ORDER.trim()));
      const session = "fixture-target-thread";
      const harness = join(launchpad, "docs/control/local/harness");
      assert.equal(initializeSubagentCounter(harness, session), null);
      const before = git(target, ["status", "--porcelain"]);
      const { result } = await review(launchpad, args, {
        DOTLN_WORKER_FIXTURE: canned(parent, "target", roundOne),
        CODEX_THREAD_ID: session,
      });
      assert.equal(
        result.report,
        "docs/control/local/reviews/WO-901/round-1-criteria.md",
      );
      const record = JSON.parse(
        readFileSync(join(launchpad, result.record), "utf8"),
      );
      const { worktree: targetDisplay, ...targetIdentity } = record.target;
      assert.ok(targetDisplay === undefined || targetDisplay === target);
      assert.deepEqual(targetIdentity, {
        repositoryId: "service",
        worktreeDigest: sha256(target),
        baseCommit,
      });
      assert.equal(record.since, baseCommit);
      assert.equal(record.branch, "wo-901");
      assert.equal(record.checkout.unchanged, true);
      assert.equal(git(target, ["status", "--porcelain"]), before);
      assert.equal(subagentUsage(launchpad, harness, session).count, 1);
      assert.match(
        readFileSync(join(launchpad, result.report), "utf8"),
        /^- Target: service, worktree `.*`, activation base `[0-9a-f]{40}`\.$/mu,
      );
      // The hook charges the literal command one use.
      const { kitWorkerLaunch } =
        await import("../packages/skeleton/dist/src/harness-host.js");
      assert.deepEqual(
        kitWorkerLaunch(`npm run worker -- review ${args.join(" ")}`),
        { uses: 1, host: "claude" },
      );
      await assert.rejects(
        review(
          launchpad,
          [
            ...args.slice(0, 4),
            "--target",
            "other",
            "--order",
            "WO-901",
            "--dry-run",
          ],
          {},
        ),
        /WO-901 is activated for target service, not other/u,
      );
      await assert.rejects(
        review(launchpad, [...args.slice(0, 6), "--dry-run"], {}),
        /--target binds a registered target's order: name it with --order WO-NNN/u,
      );
      const relocated = target + "-moved";
      const sourceTree = workingTree(target);
      const { result: moved } = await review(
        launchpad,
        [...args, "--kind", "design"],
        {
          DOTLN_WORKER_FIXTURE: canned(parent, "target-moved", roundOne),
        },
        { afterPrepare: () => renameSync(target, relocated) },
      );
      try {
        assert.equal(moved.status, "completed");
        const held = readAcceptedReview(launchpad, moved.record);
        assert.equal(held.reviewedTree, sourceTree);
        assert.equal(held.checkout.unchanged, null);
        assert.equal(held.findings[0].id, "F1");
      } finally {
        renameSync(relocated, target);
      }
      // A repository the launchpad no longer registers binds nothing, as for
      // the close and target publication.
      write(
        launchpad,
        "dotln.config.json",
        prettyJson({
          version: 1,
          classes: { fixture: { checks: [], supports: [] } },
          repositories: {},
        }),
      );
      await assert.rejects(
        review(launchpad, [...args, "--dry-run"], {}),
        /target registry repository, base or branch differs from the activated order/u,
      );
    });

    await test("each launch runs what its name runs in the worker table: the default worker for its host, or the worker or model --model names, and another provider's model is refused naming the host's own", async () => {
      const { KIT_MODELS, KIT_WORKERS } =
        await import("../packages/skeleton/src/worker-models.mjs");
      const repo = planningRepository(parent, "planning/2030-01-05-models");
      const launch = async (args, env = {}) => {
        const dry = JSON.parse(
          (
            await review(
              repo,
              [
                "--kind",
                "design",
                "--subject",
                "planning",
                ...args,
                "--dry-run",
              ],
              env,
            )
          ).printed,
        );
        const at = (flag) => dry.argv[dry.argv.indexOf(flag) + 1];
        return {
          model: at("--model"),
          effort: dry.argv.includes("--effort")
            ? at("--effort")
            : dry.argv.find((arg) => arg.startsWith("model_reasoning_effort=")),
          option: dry.option,
        };
      };
      const codexEffort = (model) => `model_reasoning_effort="${model.effort}"`;
      assert.deepEqual(await launch(["--host", "codex"]), {
        model: KIT_MODELS.sol.id,
        effort: codexEffort(KIT_MODELS.sol),
        option: { name: "default", selection: "host-default" },
      });
      assert.deepEqual(await launch(["--host", "codex", "--model", "astra"]), {
        model: KIT_MODELS.astra.id,
        effort: codexEffort(KIT_MODELS.astra),
        option: { name: "astra", selection: "model-flag" },
      });
      assert.deepEqual(await launch(["--host", "claude"]), {
        model: KIT_MODELS.opus.id,
        effort: KIT_MODELS.opus.effort,
        option: { name: "default", selection: "host-default" },
      });
      // A worker's name and a model's are named the same way, and the
      // host given says which of a worker's bindings runs.
      assert.deepEqual(
        await launch(["--host", "claude", "--model", "advanced"]),
        {
          model: KIT_MODELS.fable.id,
          effort: KIT_MODELS.fable.effort,
          option: { name: "advanced", selection: "model-flag" },
        },
      );
      assert.deepEqual(
        await launch(["--host", "codex", "--model", "advanced"]),
        {
          model: KIT_MODELS.astra.id,
          effort: codexEffort(KIT_MODELS.astra),
          option: { name: "advanced", selection: "model-flag" },
        },
      );
      assert.deepEqual(
        await launch(["--host", "claude", "--model", KIT_MODELS.fable.id]),
        {
          model: KIT_MODELS.fable.id,
          effort: KIT_MODELS.fable.effort,
          option: { name: "fable", selection: "model-flag" },
        },
      );
      await assert.rejects(
        launch(["--host", "codex", "--model", "fable"]),
        /--model fable: "fable" is a claude model, and this launch is on codex; codex has sol, astra/u,
      );
      await assert.rejects(
        launch(["--host", "claude", "--model", "astra"]),
        /--model astra: "astra" is a codex model, and this launch is on claude; claude has opus, fable/u,
      );
      await assert.rejects(
        launch(["--host", "claude", "--model", "gpt-5"]),
        new RegExp(
          `--model gpt-5: "gpt-5" is no worker or model of this instance; it has ${[...Object.keys(KIT_WORKERS), ...Object.keys(KIT_MODELS)].join(", ")}`,
          "u",
        ),
      );
      // A dispatch line selects nothing: a journal row an earlier kit
      // wrote for one is not read, and a launch that names nothing runs
      // the default.
      const session = "fixture-dispatch-session";
      const journal = `docs/control/local/harness/${sha256(session)}.jsonl`;
      write(
        repo,
        journal,
        `${JSON.stringify({ typedEvent: "WorkerOptionsSelected", options: { codex: "astra" }, source: "claude-prompt-hook" })}\n`,
      );
      assert.deepEqual(
        await launch(["--host", "codex"], { CLAUDE_CODE_SESSION_ID: session }),
        {
          model: KIT_MODELS.sol.id,
          effort: codexEffort(KIT_MODELS.sol),
          option: { name: "default", selection: "host-default" },
        },
      );
    });

    await test("a combined round named by --since alone is the ladder's last round, and a fresh round 1 over the tree its lane last reviewed is named a re-roll", async () => {
      const repo = orderRepository(parent);
      const env = { DOTLN_WORKER_FIXTURE: canned(parent, "reroll", roundOne) };
      const first = await review(
        repo,
        ["--kind", "design", "--host", "codex"],
        env,
      );
      const reviewed = JSON.parse(
        readFileSync(join(repo, first.result.record), "utf8"),
      ).reviewedTree;
      const combined = await review(
        repo,
        ["--kind", "combined", "--host", "codex", "--since", reviewed],
        env,
      );
      assert.equal(
        combined.result.report,
        "docs/control/local/reviews/WO-901/round-3-combined.md",
      );
      const reroll = await review(
        repo,
        ["--kind", "criteria", "--host", "codex", "--since", reviewed],
        env,
      );
      assert.equal(
        reroll.result.report,
        `docs/control/local/reviews/WO-901/since-${reviewed.slice(0, 12)}/round-1-criteria.md`,
      );
      assert.match(
        reroll.printed,
        /DotLn advisory: this fresh round 1 reviews tree [0-9a-f]{40}, which docs\/control\/local\/reviews\/WO-901\/round-3-combined\.json already reviewed; nothing in it is newer than that review\./u,
      );
    });

    await test("WO-276 (the attack on Part C): a combined worker's round 2 over its own round 1 is a recheck of the whole change and never the last round, and another kind's round 1 in one ladder over one tree is no re-roll", async () => {
      const repo = orderRepository(parent);
      const env = {
        DOTLN_WORKER_FIXTURE: canned(parent, "combined-recheck", roundOne),
      };
      const recordOf = (launch) =>
        JSON.parse(readFileSync(join(repo, launch.result.record), "utf8"));
      const one = await review(
        repo,
        ["--kind", "combined", "--host", "codex", "--round", "1"],
        env,
      );
      const first = recordOf(one);
      const two = await review(
        repo,
        [
          "--kind",
          "combined",
          "--host",
          "codex",
          "--round",
          "2",
          "--recheck",
          one.result.report,
        ],
        env,
      );
      const second = recordOf(two);
      assert.match(
        second.brief,
        /This is round 2, a recheck: first confirm or refute the fixes of the earlier findings listed below on the current tree, then review the whole current change against the base below again under the three briefs you carry\./u,
      );
      assert.doesNotMatch(second.brief, /This is the last round/u);
      // The whole change again, against the base round 1 read it from, with
      // the tree round 1 reviewed named beside it.
      assert.equal(second.since, first.since);
      assert.equal(second.priorReviewedTree, first.reviewedTree);
      // A paired round's blind launches: each kind's round 1 in the ladder
      // one base opens, over one tree. The second is no re-roll of the first.
      const blind = (kind) =>
        review(
          repo,
          [
            "--kind",
            kind,
            "--host",
            "codex",
            "--round",
            "1",
            "--since",
            first.since,
          ],
          env,
        );
      const criteria = await blind("criteria");
      const design = await blind("design");
      assert.equal(
        recordOf(design).reviewedTree,
        recordOf(criteria).reviewedTree,
      );
      assert.doesNotMatch(
        design.printed,
        /DotLn advisory: this fresh round 1/u,
      );
    });

    await test("every planning branch names a lane of its own that decodes back to it, so passes whose names differ only in escaped characters each run their round 1, and a name too long for a directory is refused before any worker starts", async () => {
      const lanes = "docs/control/local/reviews";
      const planning = [
        "--kind",
        "criteria",
        "--host",
        "claude",
        "--subject",
        "planning",
      ];
      const env = {
        DOTLN_WORKER_FIXTURE: canned(parent, "lane-escape", roundOne),
      };
      const repo = planningRepository(parent, "planning/2030-01-02/recheck");
      // One date's passes: a nested name and the literal name an earlier
      // digest rule gave it the same lane as, then names that rule read as
      // hyphens too: a percent sign spelling the nested name's own escape, a
      // plus sign and the hyphen itself.
      const passes = [
        ["planning/2030-01-02/recheck", "planning-2030-01-02%2Frecheck"],
        [
          "planning/2030-01-02-recheck-5cd9ca9c",
          "planning-2030-01-02-recheck-5cd9ca9c",
        ],
        ["planning/2030-01-02%2Frecheck", "planning-2030-01-02%252Frecheck"],
        ["planning/2030-01-02+recheck", "planning-2030-01-02%2Brecheck"],
        ["planning/2030-01-02-recheck", "planning-2030-01-02-recheck"],
      ];
      for (const [index, [branch, lane]] of passes.entries()) {
        if (index) {
          git(repo, ["switch", "--quiet", "main"]);
          git(repo, ["switch", "--quiet", "-c", branch]);
          write(repo, `docs/planning/pass-${index}.md`, `# Pass ${index}\n`);
          commit(repo, `pass ${index}`);
        }
        const report = `${lanes}/${lane}/round-1-criteria.md`;
        const dry = JSON.parse(
          (await review(repo, [...planning, "--dry-run"], {})).printed,
        );
        assert.equal(dry.report, report, branch);
        const run = await review(repo, planning, env);
        assert.equal(run.result.report, report, branch);
        assert.equal(
          JSON.parse(readFileSync(join(repo, run.result.record), "utf8"))
            .branch,
          branch,
        );
      }
      // The rule over names no fixture branch takes: each lane is distinct
      // and decodes back to its branch, and a name of letters, digits, dots,
      // underscores and hyphens alone keeps its spelling.
      const names = [
        "planning/a/b",
        "planning/a-b",
        "planning/a_b",
        "planning/a.b",
        "planning/a+b",
        "planning/a%2Fb",
        "planning/a%252Fb",
        "planning/a/-b",
        "planning/2030-01-02/café",
        "planning/2030-01-02-café",
        "planning/2030-01-02-cafe",
      ];
      const named = names.map((branch) =>
        reviewsLane(repo, "planning", { branch }).replace(`${lanes}/`, ""),
      );
      assert.equal(new Set(named).size, names.length, named.join(" "));
      named.forEach((lane, index) => {
        assert.match(lane, /^planning-[A-Za-z0-9._%-]+$/u);
        assert.equal(
          decodeURIComponent(lane.slice("planning-".length)),
          names[index].slice("planning/".length),
        );
      });
      assert.equal(named[1], "planning-a-b");
      // A lane is one directory name: 255 bytes is admitted, one more is
      // refused, and the helper refuses before it renders or launches.
      const longest = `planning/${"z".repeat(255 - "planning-".length)}`;
      assert.equal(
        reviewsLane(repo, "planning", { branch: longest }),
        `${lanes}/planning-${"z".repeat(246)}`,
      );
      assert.throws(
        () => reviewsLane(repo, "planning", { branch: `${longest}z` }),
        /names a reviews lane of 256 bytes, longer than the 255 a directory name holds/u,
      );
      git(repo, ["switch", "--quiet", "main"]);
      git(repo, [
        "switch",
        "--quiet",
        "-c",
        `planning/${"x".repeat(120)}/${"y".repeat(140)}`,
      ]);
      write(repo, "docs/planning/long-pass.md", "# Long pass\n");
      commit(repo, "long pass");
      await assert.rejects(
        review(repo, [...planning, "--dry-run"], {}),
        /names a reviews lane of 272 bytes/u,
      );
      await assert.rejects(
        review(repo, planning, env),
        /names a reviews lane of 272 bytes/u,
      );
      assert.equal(
        existsSync(join(repo, lanes, `planning-${"x".repeat(120)}`)),
        false,
      );
    });
  } finally {
    if (previousTemporaryDirectory === undefined) delete process.env.TMPDIR;
    else process.env.TMPDIR = previousTemporaryDirectory;
    rmSync(parent, { recursive: true, force: true });
  }
}

if (isMainModule(import.meta.url)) await reviewWorkerFixtures();
