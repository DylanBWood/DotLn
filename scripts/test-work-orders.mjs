import { copyFixtureFiles } from "./lib/fixture-inputs.mjs";
import { write } from "./lib/helpers.mjs";
import { parseWorkstreamDocument } from "./lib/work-order-workstream.mjs";
import test from "node:test";
import { installBeaconFixture } from "./test-beacon-fixture.mjs";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import {
  cpSync,
  existsSync,
  rmSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  parseDependencies,
  projectDependencies,
  closedDependencySet,
  dependencyReleaseSet,
  historicalDependencyIds,
  historicalDependencyIdsAt,
  readDependencies,
} from "./lib/dependencies.mjs";
import { fold, foldWorkOrders } from "./lib/control.mjs";
import {
  runGit,
  failureOf,
  readGitObjects,
  readGitObjectsInBatches,
} from "./lib/git.mjs";
import { linkFailures } from "./docs-check.mjs";
import {
  checkReleaseHistory,
  historyEnd,
  historyStart,
} from "./lib/release-history.mjs";
import {
  localReleaseRecords,
  manifestWorkOrders,
} from "./lib/release-records.mjs";
import {
  checkIndex,
  checkPartition,
  checkSequenceCoverage,
  checkSequenceTopology,
  checkPreflightSuites,
  criteriaAdvisories,
  parseHeader,
  pageCards,
  parseSequence,
  readIndex,
  renderHistory,
  renderIndex,
} from "./work-orders.mjs";

const scriptRoot = dirname(fileURLToPath(import.meta.url));
const root = process.argv[2];
assert.ok(root && isAbsolute(root) && realpathSync(root) === root);
assert.ok(existsSync(join(root, ".dotln-test-root-owner")));
const check = (label, run) => test(label, run);
const planningPath = "docs/planning/work-order-map.md";
const sequenceSource = (items = []) =>
  `# Plan\n\n<!-- dotln-work-order-sequence:start -->\n${items.map(([id, label]) => `- ${id} — ${label}`).join("\n")}\n<!-- dotln-work-order-sequence:end -->\n`;
const makeRepo = (name) => {
  const repo = join(root, name);
  mkdirSync(repo);
  assert.equal(realpathSync(repo), resolve(repo));
  runGit(repo, ["init", "-q"]);
  assert.equal(runGit(repo, ["rev-parse", "--show-toplevel"]), repo);
  runGit(repo, ["config", "user.name", "DotLn Index Fixture"]);
  runGit(repo, ["config", "user.email", "test@example.invalid"]);
  mkdirSync(join(repo, "scripts"));
  copyFixtureFiles(
    join(scriptRoot, ".."),
    repo,
    "scripts/test-work-orders.fixture-inputs.json",
  );
  installBeaconFixture(repo);
  cpSync(join(scriptRoot, "lib"), join(repo, "scripts/lib"), {
    recursive: true,
  });
  write(repo, "docs/control/resume.jsonl", "");
  write(
    repo,
    "dotln.config.json",
    JSON.stringify({ version: 1, historicalWorkOrders: ["WO-001", "WO-002"] }),
  );
  write(repo, planningPath, sequenceSource());
  mkdirSync(join(repo, "docs/work-orders"));
  return repo;
};
const authorityPath = (id) => `docs/work-orders/${id}-fixture.md`;
const header = (id, version, depends = "nothing", model = "fixture model") =>
  `# ${id} — Fixture ${version}\n\n**Model:** ${model}\ncontinued model declaration.\n\n**Effort:** executor xhigh+; verifier xhigh+; reviewer any.\n${depends === undefined ? "" : `**Depends on:** ${depends}\n`}\n**Objective:** fixture.\n`;
const activation = (id) => ({
  type: "WorkOrderActivated",
  workOrderId: id,
  workOrderPath: authorityPath(id),
});
const completed = (id) => [
  activation(id),
  { type: "ImplementationReady", workOrderId: id },
  {
    type: "VerificationRequested",
    workOrderId: id,
    verificationId: "VER-001",
    reportPath: `docs/verifications/${id}/VER-001.md`,
  },
  {
    type: "VerificationCompleted",
    workOrderId: id,
    verificationId: "VER-001",
    reportPath: `docs/verifications/${id}/VER-001.md`,
    verdict: "pass",
  },
  {
    type: "FinalReviewRequested",
    workOrderId: id,
    finalReviewId: "FINAL-001",
    reportPath: `docs/final-reviews/${id}/FINAL-001.md`,
  },
  {
    type: "FinalReviewCompleted",
    workOrderId: id,
    finalReviewId: "FINAL-001",
    reportPath: `docs/final-reviews/${id}/FINAL-001.md`,
    verdict: "pass",
  },
];
const writeLog = (repo, events) =>
  write(
    repo,
    "docs/control/resume.jsonl",
    events
      .map((event) => JSON.stringify({ schemaVersion: 1, ...event }))
      .join("\n") + "\n",
  );
const commit = (repo, label) => {
  runGit(repo, ["add", "."]);
  runGit(repo, ["-c", "maintenance.auto=false", "commit", "-qm", label], {
    env: {
      ...process.env,
      GIT_AUTHOR_DATE: "2020-01-02T00:00:00Z",
      GIT_COMMITTER_DATE: "2020-01-02T00:00:00Z",
    },
  });
};
const tag = (
  repo,
  name,
  id,
  paths = [],
  revision = "HEAD",
  date = "2020-01-02T00:00:00Z",
) => {
  const manifest = {
    release: { application: name },
    workOrder: { id },
    notes: { changedFiles: paths },
  };
  runGit(
    repo,
    [
      "tag",
      "-a",
      name,
      revision,
      "-m",
      `DotLn ${name}\n\nDOTLN-MANIFEST-BEGIN\n${JSON.stringify(manifest)}\nDOTLN-MANIFEST-END`,
    ],
    { env: { ...process.env, GIT_COMMITTER_DATE: date } },
  );
};
const cli = (repo, args, ok = true) => {
  const result = spawnSync(
    process.execPath,
    [join(repo, "scripts/work-orders.mjs"), ...args],
    { encoding: "utf8", cwd: repo },
  );
  assert.equal(result.status === 0, ok, result.stdout + result.stderr);
  return result.stdout + result.stderr;
};
const repo = makeRepo("space and narrow\u202fspace");
const specs = [
  ["WO-001", "v0.0.1"],
  ["WO-002", "v0.1.0", "WO-001"],
  ["WO-030", "v1.0.0"],
  ["WO-031", "v0.9.0", "WO-030"],
  ["WO-032", "v0.5.0"],
  ["WO-033", "v1.0.0"],
  ["WO-034", "v2.0.0", "WO-030"],
  ["WO-035", "unassigned", "WO-034"],
  ["WO-036", "unassigned", "WO-030 and WO-031; WO-030 mentioned twice"],
  ["WO-037", "v1.0.0 and v2.0.0"],
  ["WO-038", "unassigned"],
  ["WO-039", "unassigned", "nothing"],
  ["WO-040", "v2.0.0", "WO-030", "model | <script> [link](elsewhere)"],
];
for (const args of specs) write(repo, authorityPath(args[0]), header(...args));
// Every open draft has a place in the sequence (WO-190); the first three keep
// the operator's order the checklist assertions below rely on.
const openDrafts = [
  ["WO-036", "Draft four"],
  ["WO-037", "Draft five"],
  ["WO-038", "Draft six"],
  ["WO-039", "Draft seven"],
  ["WO-040", "Draft eight"],
];
write(
  repo,
  planningPath,
  sequenceSource([
    ["WO-035", "Later dependency"],
    ["WO-030", "Completed fixture"],
    ["WO-034", "Current fixture"],
    ...openDrafts,
  ]),
);
write(
  repo,
  authorityPath("WO-038"),
  header("WO-038", "unassigned").replace("**Depends on:** nothing\n", ""),
);
const early = [...completed("WO-030"), ...completed("WO-031")];
writeLog(repo, early);
commit(repo, "release prefix");
const earlyCommit = runGit(repo, ["rev-parse", "HEAD"]);
tag(repo, "v1.0.0", "WO-030", ["docs/final-reviews/WO-031/FINAL-001.md"]);
runGit(repo, ["tag", "v9.0.0"]); // Lightweight, deliberately excluded.
runGit(repo, ["tag", "-a", "v8.0.0", "-m", "Unrelated annotated tag"]);
const events = [
  ...early,
  ...completed("WO-032"),
  ...completed("WO-033"),
  activation("WO-034"),
];
writeLog(repo, events);
commit(repo, "closed and active orders");
const indexFile = join(repo, "docs/work-orders/README.md");
const historyFile = join(repo, "docs/work-orders/HISTORY.md");
// The cards are data only in the index command's own output; what the pages
// were rendered from outside this repository's files is in two records.
const indexJson = (root = repo) =>
  JSON.parse(
    spawnSync(
      process.execPath,
      [join(root, "scripts/work-orders.mjs"), "index", "--json"],
      { encoding: "utf8", cwd: root, maxBuffer: 64_000_000 },
    ).stdout,
  );
const tagRecord = (root = repo) =>
  join(root, "docs/control/release-history.json");
const observationRecord = (root = repo) =>
  join(root, "docs/control/workstream-observations.json");
const rows = () => new Map(readIndex(repo).rows.map((row) => [row.id, row]));
const cardIds = (page) =>
  [...page.matchAll(/^### (WO-\d{3})$/gm)].map((match) => match[1]);

await check(
  "historical dependency ids belong to the instance configuration",
  () => {
    const instance = makeRepo("own-historical-orders");
    write(instance, "dotln.config.json", JSON.stringify({ version: 1 }));
    write(instance, authorityPath("WO-020"), header("WO-020", "unassigned"));
    write(
      instance,
      planningPath,
      sequenceSource([["WO-020", "Own open order"]]),
    );
    commit(instance, "instance with no core historical orders");
    let view = readIndex(instance);
    assert.deepEqual(
      view.rows.map((row) => row.id),
      ["WO-020"],
    );
    assert.notEqual(view.rows[0].section, "Historical");
    write(
      instance,
      "dotln.config.json",
      JSON.stringify({ version: 1, historicalWorkOrders: ["WO-020"] }),
    );
    view = readIndex(instance);
    assert.equal(view.rows[0].section, "Historical");
    assert.doesNotMatch(renderHistory(view), /WO-001|WO-002/u);
  },
);

await check(
  "index derives release membership, no-release, unreleased, active, blocked, ready, malformed and unknown",
  () => {
    const byId = rows();
    assert.equal(byId.size, specs.length);
    assert.equal(byId.get("WO-001").section, "Historical");
    assert.equal(byId.get("WO-002").section, "Historical");
    assert.equal(
      byId.get("WO-030").disposition,
      "v1.0.0 (manifest workOrder.id)",
    );
    assert.equal(
      byId.get("WO-031").disposition,
      "v1.0.0 (manifest changedFiles)",
    );
    assert.match(
      byId.get("WO-032").disposition,
      /^no-release close .*v0\.5\.0 below v1\.0\.0/,
    );
    assert.equal(byId.get("WO-033").disposition, "unreleased");
    assert.equal(byId.get("WO-034").section, "Active");
    assert.equal(
      byId.get("WO-035").dependencyState,
      "conservative token view; does not block",
    );
    assert.equal(
      byId.get("WO-036").dependencyState,
      "conservative token view; does not block",
    );
    assert.deepEqual(
      byId.get("WO-036").dependencies.entries.map((entry) => entry.workOrderId),
      ["WO-030", "WO-031"],
    );
    assert.deepEqual(byId.get("WO-035").dependencies.blocking, []);
    assert.equal(byId.get("WO-037").version, "malformed");
    assert.equal(
      byId.get("WO-038").dependencyState,
      "conservative token view; does not block",
    );
    assert.equal(
      byId.get("WO-039").dependencyState,
      "conservative token view; does not block",
    );
    assert.match(byId.get("WO-030").model, /continued model declaration/);
    assert.equal(byId.get("WO-030").finalReviewVerdict, "pass");
    assert.equal(byId.get("WO-030").state.latestVerdict, "pass");
  },
);

await check(
  "plain-text checklist first, complete details once per file, sorted sections, safe Markdown and deterministic bytes",
  () => {
    cli(repo, ["index"]);
    const first = readFileSync(indexFile, "utf8");
    const history = readFileSync(historyFile, "utf8");
    cli(repo, ["index"]);
    assert.equal(first, readFileSync(indexFile, "utf8"));
    assert.equal(history, readFileSync(historyFile, "utf8"));
    for (const page of [first, history])
      assert.doesNotMatch(page, /^\|/m, "the reader view has no wide tables");
    const front = first.split("## Active")[0];
    assert.match(front, /\*\*Now:\*\* \[WO-034\].*— active/);
    assert.deepEqual(
      [...front.matchAll(/^- \[[ x]\] \[(WO-\d{3})\]/gm)].map(
        (match) => match[1],
      ),
      ["WO-035", "WO-030", "WO-034", ...openDrafts.map(([id]) => id)],
      "preserve the operator's order rather than sorting or scheduling it",
    );
    assert.match(front, /^- \[x\] \[WO-030\].*final-reviewed/m);
    assert.match(front, /^- \[ \] \[WO-034\].*active/m);
    assert.match(front, /^- \[ \] \[WO-035\].*queued/m);
    assert.doesNotMatch(front, /dotln-work-order-tags|Model:|Effort:/);
    assert.doesNotMatch(first, /## Other open work/);
    // Each page defines only the references it uses (WO-190).
    for (const id of ["WO-030", "WO-034", "WO-035", "WO-040"])
      assert.ok(
        first.includes(`[${id}]: ${id}-fixture.md\n`),
        "reference links retain authority destinations",
      );
    for (const id of ["WO-001", "WO-031", "WO-033"])
      assert.ok(!first.includes(`[${id}]: `), `${id} is not referenced`);
    const cards = [...cardIds(first), ...cardIds(history)];
    assert.equal(cards.length, specs.length);
    assert.equal(new Set(cards).size, specs.length);
    // The Active card, then the Open cards in sequence order (which this
    // fixture's sequence keeps in identifier order; the two-pages fixture
    // below proves the ordering).
    assert.deepEqual(cardIds(first), [
      "WO-034",
      "WO-035",
      ...openDrafts.map(([id]) => id),
    ]);
    for (const section of history.split(/^## /m).slice(1)) {
      const ids = cardIds(section);
      assert.deepEqual(ids, [...ids].sort());
    }
    for (const detail of [first, history].flatMap((page) =>
      page.split(/^### WO-\d{3}$/m).slice(1),
    ))
      for (const field of [
        "State",
        "Application target",
        "Dependencies",
        "References",
        "Verification",
        "Final review",
        "Release",
        "Model",
        "Effort",
        "Authority",
      ])
        assert.ok(detail.includes(`- ${field}:`), field);
    // The card leaves the order's Cost paragraph in the order file, where
    // its reader is the planner (WO-238).
    for (const page of [first, history])
      assert.doesNotMatch(page, /^- Cost:/mu);
    assert.match(first, /model &#124; &lt;script&gt; &#91;link&#93;/);
    assert.match(
      history,
      /\[VER-001\]\(\.\.\/\.\.\/docs\/verifications\/WO-030\/VER-001.md\) \(pass\)/,
    );
    assert.doesNotMatch(history, /`v[89]\.0\.0`/);
    assert.ok(history.startsWith("# Work-order history\n"));
    assert.match(history, /^## Sources and limits$/m);
    // The pages carry no data for a reader to recover; the command's own
    // output holds the release tags and the workstream observation, and no
    // file records the cards.
    for (const page of [first, history])
      assert.doesNotMatch(page, /<!-- dotln-/);
    assert.ok(!existsSync(join(repo, "docs/work-orders/index.json")));
    const record = indexJson();
    assert.deepEqual(
      record.releaseTags.map(({ name }) => name),
      ["v1.0.0"],
    );
    assert.deepEqual(record.workstreams, []);
    checkPartition(readIndex(repo), {
      "docs/work-orders/README.md": cardIds(first),
      "docs/work-orders/HISTORY.md": cardIds(history),
    });
    commit(repo, "generated index");
  },
);

await check(
  "check is read-only; deleting a detail or editing evidence names the first differing line",
  () => {
    const original = readFileSync(indexFile, "utf8");
    const log = readFileSync(join(repo, "docs/control/resume.jsonl"), "utf8");
    const refs = runGit(repo, ["show-ref"]);
    cli(repo, ["index", "--check"]);
    assert.equal(runGit(repo, ["status", "--porcelain"]), "");
    const lines = original.split("\n");
    const at = lines.findIndex((line) => line === "### WO-035");
    const dependencyAt = lines.findIndex((line) =>
      line.includes("conservative token view; does not block"),
    );
    for (const [changed, changedAt] of [
      [lines.filter((_, index) => index !== at).join("\n"), at],
      [
        original.replace(
          "conservative token view; does not block",
          "invented dependency state",
        ),
        dependencyAt,
      ],
    ]) {
      writeFileSync(indexFile, changed);
      assert.match(
        cli(repo, ["index", "--check"], false),
        new RegExp(`stale at line ${changedAt + 1}\\b`),
      );
      assert.equal(readFileSync(indexFile, "utf8"), changed);
    }
    writeFileSync(indexFile, original);
    // A stale history page is named as such (WO-190).
    const settled = readFileSync(historyFile, "utf8");
    const closedAt = settled
      .split("\n")
      .findIndex((line) => line === "### WO-030");
    writeFileSync(
      historyFile,
      settled
        .split("\n")
        .filter((_, index) => index !== closedAt)
        .join("\n"),
    );
    assert.match(
      cli(repo, ["index", "--check"], false),
      new RegExp(`HISTORY\\.md is stale at line ${closedAt + 1}\\b`),
    );
    writeFileSync(historyFile, settled);
    assert.equal(
      readFileSync(join(repo, "docs/control/resume.jsonl"), "utf8"),
      log,
    );
    assert.equal(runGit(repo, ["show-ref"]), refs);
    assert.equal(existsSync(`${indexFile}.tmp`), false);
    assert.equal(existsSync(`${historyFile}.tmp`), false);
    assert.throws(() => checkIndex("a\n", "a\nextra\n"), /line 2/);
  },
);

await check(
  "sequence edits stale the generated view; malformed, missing, duplicate and unknown recommendations refuse without mutation",
  () => {
    const plan = readFileSync(join(repo, planningPath), "utf8");
    const original = readFileSync(indexFile, "utf8");
    const control = readFileSync(
      join(repo, "docs/control/resume.jsonl"),
      "utf8",
    );
    const refs = runGit(repo, ["show-ref"]);
    write(
      repo,
      planningPath,
      sequenceSource([
        ["WO-034", "First now"],
        ["WO-030", "Then completed"],
        ["WO-035", "Later dependency"],
        ...openDrafts,
      ]),
    );
    assert.match(cli(repo, ["index", "--check"], false), /stale at line/);
    cli(repo, ["index"]);
    const changed = readFileSync(indexFile, "utf8");
    assert.ok(changed.indexOf("First now") < changed.indexOf("Then completed"));
    assert.match(changed, /- \[x\] \[WO-030\]/);
    for (const [bad, expected] of [
      ["# Unmarked plan\n", /expected one marked proposed sequence/],
      [
        sequenceSource() + sequenceSource(),
        /expected one marked proposed sequence/,
      ],
      [
        sequenceSource().replace("sequence:start", "sequence:end"),
        /expected one marked proposed sequence/,
      ],
      [
        sequenceSource([
          ["WO-030", "One"],
          ["WO-030", "Again"],
        ]),
        /duplicate proposed order WO-030/,
      ],
      [
        sequenceSource([["WO-999", "Unknown"]]),
        /unknown proposed order WO-999/,
      ],
      [sequenceSource([["WO-030", ""]]), /expected '- WO-NNN — short label'/],
      [
        sequenceSource().replace(
          "sequence:start -->\n",
          "sequence:start -->\nnot an entry\n",
        ),
        /expected '- WO-NNN — short label'/,
      ],
    ]) {
      write(repo, planningPath, bad);
      assert.match(cli(repo, ["index"], false), expected);
      assert.equal(readFileSync(indexFile, "utf8"), changed);
    }
    unlinkSync(join(repo, planningPath));
    assert.match(cli(repo, ["index"], false), /contained regular file/);
    const outside = join(root, "external-plan.md");
    writeFileSync(outside, sequenceSource());
    symlinkSync(outside, join(repo, planningPath));
    assert.match(cli(repo, ["index"], false), /contained regular file/);
    unlinkSync(join(repo, planningPath));
    write(repo, planningPath, plan);
    cli(repo, ["index"]);
    assert.equal(readFileSync(indexFile, "utf8"), original);
    assert.equal(
      readFileSync(join(repo, "docs/control/resume.jsonl"), "utf8"),
      control,
    );
    assert.equal(runGit(repo, ["show-ref"]), refs);
    assert.deepEqual(parseSequence(sequenceSource()), []);
  },
);

await check(
  "a new release tag preserves the recorded check; explicit refresh includes it without retroactive no-release inference",
  () => {
    const original = readFileSync(indexFile, "utf8");
    const settledOriginal = readFileSync(historyFile, "utf8");
    tag(repo, "v2.0.0", "WO-040", ["docs/final-reviews/WO-030/FINAL-002.md"]);
    assert.match(
      cli(repo, ["index", "--check"]),
      /NEWER local release evidence: v2\.0\.0/,
    );
    assert.equal(readFileSync(indexFile, "utf8"), original);
    assert.equal(readFileSync(historyFile, "utf8"), settledOriginal);
    cli(repo, ["index"]);
    assert.notEqual(readFileSync(indexFile, "utf8"), original);
    // The refreshed tags are listed on the history page and recorded in the
    // tag record.
    assert.ok(
      JSON.parse(readFileSync(tagRecord(), "utf8")).tags.some(
        ({ name }) => name === "v2.0.0",
      ),
    );
    assert.match(
      readFileSync(historyFile, "utf8"),
      /Local annotated release tags used: .*`v2\.0\.0`/,
    );
    const byId = rows();
    assert.equal(
      byId.get("WO-030").disposition,
      "v1.0.0 (manifest workOrder.id)",
    );
    assert.equal(byId.get("WO-033").disposition, "unreleased");
    assert.match(byId.get("WO-032").disposition, /below v1\.0\.0/);
    assert.match(byId.get("WO-040").disposition, /v2\.0\.0/);
    cli(repo, ["index", "--check"]);
  },
);

await check(
  "WO-276 (rolling review 1, F1): one tag record serves the index and the roadmap's release table: the index's refresh extends it and leaves the table valid for its rows, and the table's writer renders the index with it",
  () => {
    const roadmapPath = "docs/product/06-roadmap.md";
    const roadmap = () => readFileSync(join(repo, roadmapPath), "utf8");
    const table = () => checkReleaseHistory(repo, roadmap(), roadmapPath);
    const writeTable = () => {
      const result = spawnSync(
        process.execPath,
        [join(scriptRoot, "release.mjs"), "list", "--markdown", "--write"],
        {
          encoding: "utf8",
          cwd: repo,
          env: { ...process.env, DOTLN_LAUNCHPAD: repo },
        },
      );
      assert.equal(result.status, 0, result.stdout + result.stderr);
    };
    const pages = [indexFile, historyFile, tagRecord()].map((file) =>
      readFileSync(file, "utf8"),
    );
    write(repo, roadmapPath, `# Roadmap\n\n${historyStart}\n${historyEnd}\n`);
    writeTable();
    assert.deepEqual(table(), { present: true, failures: [], newer: [] });
    cli(repo, ["index", "--check"]);
    // The index's refresh extends the record and writes no product
    // document: the table stays valid for the rows it holds, and the tag
    // recorded since is reported as a newer one, as a local tag is.
    const written = roadmap();
    tag(repo, "v2.1.0", "WO-040");
    assert.deepEqual(table().newer, ["v2.1.0"]);
    assert.doesNotMatch(cli(repo, ["index"]), /06-roadmap/u);
    assert.equal(roadmap(), written);
    assert.ok(
      JSON.parse(readFileSync(tagRecord(), "utf8")).tags.some(
        ({ name }) => name === "v2.1.0",
      ),
    );
    assert.deepEqual(table(), {
      present: true,
      failures: [],
      newer: ["v2.1.0"],
    });
    // A row that is not its recorded tag's row still refuses, whatever the
    // record gained since.
    assert.match(written, /^\| `v2\.0\.0` \|/mu);
    write(repo, roadmapPath, written.replace("| `v2.0.0` |", "| `v2.0.9` |"));
    assert.match(
      table().failures.join("\n"),
      /generated release history differs from the rows of its recorded tags/u,
    );
    // So does a table that lost the row of a tag it was rendered through:
    // the record names that tag, whatever was recorded after it.
    const rows = written.split("\n");
    write(
      repo,
      roadmapPath,
      rows.filter((line) => !line.startsWith("| `v2.0.0` |")).join("\n"),
    );
    assert.match(
      table().failures.join("\n"),
      /generated release history differs from the rows of its recorded tags/u,
    );
    write(repo, roadmapPath, written);
    assert.equal(JSON.parse(readFileSync(tagRecord(), "utf8")).table, "v2.0.0");
    // The table's writer extends the record: the index is rendered with it.
    tag(repo, "v2.2.0", "WO-040");
    writeTable();
    assert.match(roadmap(), /^\| `v2\.1\.0` \|/mu);
    assert.match(roadmap(), /^\| `v2\.2\.0` \|/mu);
    assert.deepEqual(table(), { present: true, failures: [], newer: [] });
    assert.equal(JSON.parse(readFileSync(tagRecord(), "utf8")).table, "v2.2.0");
    assert.doesNotMatch(
      cli(repo, ["index", "--check"]),
      /NEWER local release evidence/u,
    );
    // A render that failed after the record was written leaves the record
    // current and a page stale. Running the writer again finds the record
    // unchanged and renders the stale page all the same (rolling reviews
    // 15, 20, 21 and 22).
    const current = readFileSync(indexFile, "utf8");
    writeFileSync(indexFile, `${current}\nA line no render wrote.\n`);
    assert.throws(() => cli(repo, ["index", "--check"]));
    writeTable();
    assert.equal(readFileSync(indexFile, "utf8"), current);
    cli(repo, ["index", "--check"]);
    // A tag replaced after the table was rendered, by one whose row is the
    // same: the index's refresh takes the new object for its own pages and
    // keeps, for the table, the object the table was rendered from, so the
    // table's check names the replaced tag until its writer renders again.
    runGit(repo, ["tag", "-d", "v2.2.0"]);
    // The same manifest a second later the same day: another object, the
    // same row.
    tag(repo, "v2.2.0", "WO-040", [], "HEAD", "2020-01-02T00:00:01Z");
    const rendered = roadmap();
    cli(repo, ["index"]);
    assert.equal(roadmap(), rendered);
    assert.deepEqual(
      Object.keys(JSON.parse(readFileSync(tagRecord(), "utf8")).tableObjects),
      ["v2.2.0"],
    );
    assert.match(
      table().failures.join("\n"),
      /missing or changed recorded release tag: v2\.2\.0/u,
    );
    cli(repo, ["index", "--check"]);
    writeTable();
    assert.deepEqual(table(), { present: true, failures: [], newer: [] });
    assert.equal(
      JSON.parse(readFileSync(tagRecord(), "utf8")).tableObjects,
      undefined,
    );
    runGit(repo, ["tag", "-d", "v2.1.0", "v2.2.0"]);
    unlinkSync(join(repo, roadmapPath));
    cli(repo, ["index"]);
    assert.deepEqual(
      [indexFile, historyFile, tagRecord()].map((file) =>
        readFileSync(file, "utf8"),
      ),
      pages,
    );
  },
);

await check(
  "WO-276 (rolling review 3, F1): every document and configuration file the index reads is one the resident's card cache watches",
  async () => {
    const { cardInputFiles } = await import("./lib/work-order-cards.mjs");
    const seen = new Set();
    const originals = Object.fromEntries(
      ["readFileSync", "readdirSync", "openSync"].map((name) => [
        name,
        fs[name],
      ]),
    );
    // The derived root stands so that the index lists it (rolling review 9:
    // the cache had left it out while the index's enumeration read it).
    const derivedRoot = join(repo, "docs/work-orders/derived");
    const derivedStood = existsSync(derivedRoot);
    if (!derivedStood) mkdirSync(derivedRoot);
    try {
      for (const [name, original] of Object.entries(originals))
        fs[name] = function (path, ...rest) {
          if (typeof path === "string") seen.add(path);
          return original.call(this, path, ...rest);
        };
      syncBuiltinESMExports();
      readIndex(repo);
    } finally {
      Object.assign(fs, originals);
      syncBuiltinESMExports();
      if (!derivedStood) rmSync(derivedRoot, { recursive: true });
    }
    assert.ok(seen.has(derivedRoot), "the index lists the derived root");
    const { files, directories } = cardInputFiles(repo);
    const watched = (path) =>
      files.includes(path) ||
      directories.some(
        ([directory, extension]) =>
          path === directory ||
          (dirname(path) === directory && path.endsWith(extension)),
      );
    // What the index reads of the repository itself, Git's store and the
    // scripts aside: its documents, its control logs and its configuration.
    const read = [...seen].filter(
      (path) =>
        isAbsolute(path) &&
        path.startsWith(`${repo}/`) &&
        ![".git", "scripts", "node_modules"].some((part) =>
          path.startsWith(`${join(repo, part)}/`),
        ),
    );
    assert.ok(read.length > 3, `the index read ${read.length} files`);
    assert.deepEqual(
      read.filter((path) => !watched(path)),
      [],
      "a file the index reads and the card cache does not watch",
    );
  },
);

await check(
  "later tag time cannot turn an old source prefix into a prior release; unvalidated additional tags do not invalidate the snapshot",
  () => {
    tag(repo, "v3.0.0", "WO-040", [], earlyCommit, "2020-01-03T00:00:00Z");
    assert.equal(rows().get("WO-033").disposition, "unreleased");
    assert.match(rows().get("WO-032").disposition, /below v1\.0\.0/);
    runGit(repo, [
      "tag",
      "-a",
      "v4.0.0",
      "-m",
      "DotLn v4.0.0\n\nDOTLN-MANIFEST-BEGIN\nnull\nDOTLN-MANIFEST-END",
    ]);
    assert.match(
      cli(repo, ["index", "--check"]),
      /additional manifests are not validated/,
    );
    assert.match(cli(repo, ["index"], false), /malformed release attribution/);
    runGit(repo, ["tag", "-d", "v3.0.0", "v4.0.0"]);
  },
);

await check(
  "custom release candidates retain strict manifest attribution validation",
  () => {
    const original = readFileSync(indexFile, "utf8");
    for (const [body, refusal] of [
      ["DOTLN-MANIFEST-BEGIN\n{}", /manifest/iu],
      ["DOTLN-MANIFEST-BEGIN\n{\nDOTLN-MANIFEST-END", /manifest|JSON/iu],
      [
        "DOTLN-MANIFEST-BEGIN\nnull\nDOTLN-MANIFEST-END",
        /malformed release attribution/u,
      ],
    ]) {
      runGit(repo, [
        "tag",
        "-a",
        "v4.0.0",
        "-m",
        `Example Starter v4.0.0\n\n${body}`,
      ]);
      assert.throws(() => localReleaseRecords(repo), refusal);
      assert.match(cli(repo, ["index"], false), refusal);
      assert.equal(readFileSync(indexFile, "utf8"), original);
      runGit(repo, ["tag", "-d", "v4.0.0"]);
    }
  },
);

await check(
  "missing or changed recorded tag objects refuse without rewriting the index",
  () => {
    const original = readFileSync(indexFile, "utf8");
    const settledOriginal = readFileSync(historyFile, "utf8");
    const object = runGit(repo, ["rev-parse", "refs/tags/v1.0.0"]);
    runGit(repo, ["tag", "-d", "v1.0.0"]);
    // The tags are in their own record, which the refusal names.
    assert.match(
      cli(repo, ["index", "--check"], false),
      /release-history\.json: missing or changed recorded release tag: v1\.0\.0/,
    );
    tag(repo, "v1.0.0", "WO-033");
    assert.match(
      cli(repo, ["index", "--check"], false),
      /release-history\.json: missing or changed recorded release tag: v1\.0\.0/,
    );
    runGit(repo, ["update-ref", "refs/tags/v1.0.0", object]);
    assert.equal(readFileSync(indexFile, "utf8"), original);
    assert.equal(readFileSync(historyFile, "utf8"), settledOriginal);
  },
);

await check(
  "lifecycle transitions stale the index; failed final review and a new request have distinct verdicts",
  () => {
    const failed = completed("WO-034").slice(1);
    failed.at(-1).verdict = "fail";
    const cycle = [...events, ...failed];
    writeLog(repo, cycle);
    assert.match(cli(repo, ["index", "--check"], false), /stale at line/);
    assert.equal(rows().get("WO-034").phase, "needs-fix");
    assert.equal(rows().get("WO-034").finalReviewVerdict, "fail");
    assert.match(
      renderIndex(readIndex(repo)),
      /^- \[ \] \[WO-034\].*needs-fix/m,
    );
    cycle.push({ type: "RepairRequested", workOrderId: "WO-034" });
    cycle.push({ type: "RepairCompleted", workOrderId: "WO-034" });
    cycle.push({
      type: "VerificationRequested",
      workOrderId: "WO-034",
      verificationId: "VER-002",
      reportPath: "docs/verifications/WO-034/VER-002.md",
    });
    writeLog(repo, cycle);
    assert.equal(rows().get("WO-034").state.latestVerdict, undefined);
    assert.match(
      renderIndex(readIndex(repo)),
      /^- Verification: VER-002 \(pending\)\.$/m,
    );
    cycle.push({
      type: "VerificationCompleted",
      workOrderId: "WO-034",
      verificationId: "VER-002",
      reportPath: "docs/verifications/WO-034/VER-002.md",
      verdict: "pass",
    });
    cycle.push({
      type: "FinalReviewRequested",
      workOrderId: "WO-034",
      finalReviewId: "FINAL-002",
      reportPath: "docs/final-reviews/WO-034/FINAL-002.md",
    });
    writeLog(repo, cycle);
    assert.equal(rows().get("WO-034").finalReviewVerdict, undefined);
    assert.match(
      renderIndex(readIndex(repo)),
      /^- Final review: FINAL-002 \(pending\)\.$/m,
    );
    assert.match(
      renderIndex(readIndex(repo)),
      /Verification: \[VER-002\]\(\.\.\/\.\.\/docs\/verifications\/WO-034\/VER-002\.md\) \(pass\)/,
    );
    const projected = foldWorkOrders(cycle);
    assert.deepEqual(projected.current, fold(cycle));
    assert.equal(projected.orders.get("WO-030").state.phase, "closed");
    cycle.push({
      type: "FinalReviewCompleted",
      workOrderId: "WO-034",
      finalReviewId: "FINAL-002",
      reportPath: "docs/final-reviews/WO-034/FINAL-002.md",
      verdict: "pass",
    });
    writeLog(repo, cycle);
    assert.match(
      renderIndex(readIndex(repo)),
      /^- \[x\] \[WO-034\].*final-reviewed/m,
    );
    assert.match(
      renderIndex(readIndex(repo)),
      /\*\*Now:\*\* between work orders/,
    );
    writeLog(repo, events);
  },
);

await check(
  "unknown event and invalid time refuse at the original global ordinal",
  () => {
    const corrupt = [...events];
    corrupt[8] = { type: "UnrecognizedFutureEvent", workOrderId: "WO-031" };
    writeLog(repo, corrupt);
    assert.match(
      cli(repo, ["index", "--check"], false),
      /unknown control event type at line 9: UnrecognizedFutureEvent/,
    );
    corrupt[8] = { ...events[8], recordedAt: "yesterday" };
    writeLog(repo, corrupt);
    assert.match(cli(repo, ["index"], false), /invalid recordedAt at line 9/);
    writeLog(repo, events);
  },
);

await check(
  "unassigned product versions and inherited decision links follow the source",
  async () => {
    const fixture = makeRepo("decision-links");
    const source =
      header("WO-901", "SourceBundle v1 (version assigned at activation)") +
      "\n**Acceptance criteria**\n1. Update the ledgers.\n\n**Non-goals:** None.\n";
    write(fixture, authorityPath("WO-901"), source);
    write(fixture, planningPath, sequenceSource([["WO-901", "Draft"]]));
    assert.equal(
      parseHeader(source, authorityPath("WO-901")).version,
      "unassigned",
    );
    assert.equal(
      parseHeader(source, authorityPath("WO-901")).ledgerSubstitution,
      true,
    );
    commit(fixture, "fixture");
    let index = readIndex(fixture, []);
    assert.doesNotMatch(
      renderIndex(index),
      /\]\(\.\.\/evidence\/WO-901\/decisions\.md\)/,
    );
    write(
      fixture,
      "package.json",
      JSON.stringify({
        scripts: { "work-orders": "node scripts/work-orders.mjs" },
      }),
    );
    cli(fixture, ["index"]);
    write(
      fixture,
      "docs/evidence/WO-901/decisions.md",
      "# Decisions\n\n## WO-901-D001\n\n```json\n" +
        JSON.stringify({
          id: "WO-901-D001",
          date: "2026-09-19",
          dispatch: "fixture",
          decision: "Preserve a first decision link",
          evidence: ["fixture"],
          rejected: [],
          reopenWhen: "fixture changes",
        }) +
        "\n```\n",
    );
    assert.match(cli(fixture, ["index", "--check"], false), /stale/);
    const meta = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `const {metaMain} = await import(${JSON.stringify(new URL("./meta.mjs", import.meta.url).href)}); await metaMain(["--json"], ${JSON.stringify(fixture)});`,
      ],
      { encoding: "utf8" },
    );
    assert.equal(meta.status, 0, meta.stderr);
    assert.match(cli(fixture, ["index", "--check"]), /is current/);
    index = readIndex(fixture, []);
    assert.match(
      renderIndex(index),
      /\]\(\.\.\/evidence\/WO-901\/decisions\.md\)/,
    );
  },
);

await check(
  "target record cards point at the committed repository records",
  () => {
    const fixture = makeRepo("target-record-links"),
      baseCommit = "a".repeat(40),
      reviewed = "b".repeat(40),
      commitId = "c".repeat(40);
    write(
      fixture,
      authorityPath("WO-901"),
      header("WO-901", "unassigned").replace(
        "**Depends on:** nothing",
        `**Repository:** target @ ${baseCommit}\n**Depends on:** nothing`,
      ),
    );
    const events = completed("WO-901");
    Object.assign(events[0], {
      repositoryId: "target",
      baseCommit,
      documentationRoot: "manual",
    });
    Object.assign(events.at(-1), {
      targetSubject: {
        repositoryId: "target",
        branch: "wo-901",
        baseCommit,
        commit: reviewed,
      },
    });
    const records = [
      {
        kind: "order",
        path: "manual/work-orders/WO-901-fixture.md",
        sha256: "d".repeat(64),
      },
      {
        kind: "decisions",
        path: "manual/evidence/WO-901/decisions.md",
        sha256: "e".repeat(64),
      },
      {
        kind: "verification",
        path: "manual/verifications/WO-901/VER-001.md",
        sha256: "f".repeat(64),
      },
      {
        kind: "verification",
        path: "manual/verifications/WO-901/VER-002.md",
        sha256: "1".repeat(64),
      },
      {
        kind: "final-review",
        path: "manual/final-reviews/WO-901/FINAL-001.md",
        sha256: "0".repeat(64),
      },
    ];
    // Before any records are filed, the card says where they are only for
    // a repository registered to keep them in the instance (WO-276
    // criterion N6); under the default it says nothing, as before.
    const registered = (records) => {
      const config = JSON.parse(
        readFileSync(join(fixture, "dotln.config.json"), "utf8"),
      );
      config.classes = { "fixture-class": { checks: [], supports: [] } };
      config.repositories = {
        target: {
          automationLogins: [],
          linkHosts: [],
          baseBranch: "main",
          worktreeParent: "../target-worktrees",
          repositoryClass: "fixture-class",
          authorityProfile: {
            authorityEnvelopeId: "fixture.registered",
            allowedEffects: ["repo.read"],
            deniedEffects: ["repo.delete"],
            resourceLimits: {},
            requiredEvidence: ["registered-target"],
            expiresAt: Number.MAX_SAFE_INTEGER,
            revocationEventTypes: [],
          },
          ...(records ? { records } : {}),
        },
      };
      write(fixture, "dotln.config.json", JSON.stringify(config));
    };
    writeLog(fixture, events);
    registered("instance");
    commit(fixture, "a closed target order, records in the instance");
    assert.ok(
      renderHistory(readIndex(fixture)).includes(
        "- Records: in this instance (`repositories.target.records` is `instance`).",
      ),
      renderHistory(readIndex(fixture)),
    );
    registered(undefined);
    commit(fixture, "the same order, records to the target and none filed");
    assert.doesNotMatch(renderHistory(readIndex(fixture)), /^- Records: /mu);
    // Records already filed are read from the binding whatever the
    // registration now says.
    registered("instance");
    events.push({
      type: "TargetRecordsCommitted",
      workOrderId: "WO-901",
      repositoryId: "target",
      branch: "wo-901",
      parent: reviewed,
      commit: commitId,
      root: "manual",
      records,
    });
    writeLog(fixture, events);
    commit(fixture, "target records fixture");
    const rendered = renderHistory(readIndex(fixture));
    assert.doesNotMatch(rendered, /Records: in this instance/u);
    assert.ok(rendered.includes(`Records: target at commit ${commitId}`));
    for (const record of records) {
      assert.ok(rendered.includes(record.path));
      assert.ok(rendered.includes(record.sha256));
    }
    const fields = [...rendered.matchAll(/^- (Record [^:]+): /gmu)].map(
      (match) => match[1],
    );
    assert.equal(fields.length, records.length);
    assert.equal(new Set(fields).size, records.length);
    assert.doesNotMatch(
      rendered,
      /\]\(\.\.\/(?:evidence|verifications|final-reviews)\/WO-901\//u,
    );
  },
);

await check(
  "registered repository identity is parsed and projected without a path",
  () => {
    const fixture = makeRepo("registered-repository-index");
    const baseCommit = "c".repeat(40);
    const source = header("WO-901", "unassigned").replace(
      "**Depends on:** nothing",
      `**Repository:** target @ ${baseCommit}\n**Depends on:** nothing`,
    );
    write(fixture, authorityPath("WO-901"), source);
    writeLog(fixture, [
      {
        ...activation("WO-901"),
        repositoryId: "target",
        baseCommit,
      },
    ]);
    commit(fixture, "registered repository fixture");
    assert.deepEqual(parseHeader(source, authorityPath("WO-901")).repository, {
      id: "target",
      baseCommit,
    });
    const rendered = renderIndex(readIndex(fixture));
    assert.match(rendered, new RegExp(`Repository: target @ ${baseCommit}`));
    assert.doesNotMatch(rendered, /target-worktrees|\/Users\//u);

    writeLog(fixture, [
      {
        ...activation("WO-901"),
        repositoryId: "self",
        baseCommit,
      },
    ]);
    assert.throws(
      () => readIndex(fixture),
      /invalid registered repository identity/u,
    );
    writeLog(fixture, [{ ...activation("WO-901"), repositoryId: "target" }]);
    assert.throws(
      () => readIndex(fixture),
      /invalid registered repository identity/u,
    );
    writeLog(fixture, [activation("WO-901")]);
    assert.throws(
      () => readIndex(fixture),
      /control repository identity differs/u,
    );
    writeLog(fixture, [
      {
        ...activation("WO-901"),
        repositoryId: "target",
        baseCommit,
      },
    ]);
    write(
      fixture,
      authorityPath("WO-901"),
      source.replace(baseCommit, "d".repeat(40)),
    );
    assert.throws(
      () => readIndex(fixture),
      /control repository identity differs/u,
    );
    write(fixture, authorityPath("WO-901"), source);
    assert.throws(
      () =>
        parseHeader(
          source.replace(
            `**Repository:** target @ ${baseCommit}`,
            "**Repository:** target @ main",
          ),
          authorityPath("WO-901"),
        ),
      /malformed \*\*Repository:\*\* line/u,
    );
    assert.throws(
      () =>
        parseHeader(
          source.replace(
            `**Repository:** target @ ${baseCommit}`,
            `**Repository:**target @ ${baseCommit}`,
          ),
          authorityPath("WO-901"),
        ),
      /malformed \*\*Repository:\*\* line/u,
    );
  },
);

await check(
  "lifecycle dispatch refreshes its index and stale temporary files name recovery",
  () => {
    const fixture = makeRepo("dispatch-index");
    cpSync(join(scriptRoot, "resume.mjs"), join(fixture, "scripts/resume.mjs"));
    write(
      fixture,
      "package.json",
      JSON.stringify({
        scripts: { "work-orders": "node scripts/work-orders.mjs" },
      }),
    );
    write(fixture, authorityPath("WO-901"), header("WO-901", "v1.2.3"));
    commit(fixture, "fixture lifecycle");
    // Repair observed 62 local releases; VER-001 averaged about 40 ms/Git call.
    // Model that latency so the 12 s hook budget discriminates on fast hosts.
    for (let edition = 0; edition < 62; edition++)
      tag(fixture, `v1.0.${edition}`, "WO-901");
    const preload = join(fixture, "git-latency.mjs");
    writeFileSync(
      preload,
      `import childProcess from "node:child_process";
import { syncBuiltinESMExports } from "node:module";
const spawn = childProcess.spawnSync;
const wait = new Int32Array(new SharedArrayBuffer(4));
childProcess.spawnSync = (command, ...args) => {
  if (command === "git") Atomics.wait(wait, 0, 0, 40);
  return spawn(command, ...args);
};
syncBuiltinESMExports();
`,
    );
    for (const [count, action] of [
      [2, "verify"],
      [4, "final-review"],
    ]) {
      writeLog(fixture, completed("WO-901").slice(0, count));
      cli(fixture, ["index"]);
      const dispatch = spawnSync(
        process.execPath,
        [
          "--import",
          preload,
          join(fixture, "scripts/resume.mjs"),
          action,
          "--work-order",
          "WO-901",
        ],
        {
          encoding: "utf8",
          timeout: 12_000,
          maxBuffer: 4 * 1024 * 1024,
          env: { ...process.env, CODEX_THREAD_ID: "" },
        },
      );
      assert.equal(
        dispatch.status,
        0,
        dispatch.error?.message || dispatch.stderr,
      );
      assert.match(cli(fixture, ["index", "--check"]), /is current/);
    }
    writeLog(fixture, completed("WO-901").slice(0, 1));
    const priorIndex = readFileSync(
      join(fixture, "docs/work-orders/README.md"),
      "utf8",
    );
    const next = spawnSync(
      process.execPath,
      [join(fixture, "scripts/resume.mjs"), "next", "--work-order", "WO-901"],
      {
        encoding: "utf8",
        timeout: 12_000,
        env: { ...process.env, CODEX_THREAD_ID: "" },
      },
    );
    assert.equal(next.status, 0, next.stderr);
    assert.equal(
      readFileSync(join(fixture, "docs/work-orders/README.md"), "utf8"),
      priorIndex,
    );
    write(fixture, authorityPath("WO-902"), header("WO-902", "v1.2.4"));
    write(
      fixture,
      "docs/work-orders/README.md.tmp",
      "preserve interrupted output",
    );
    assert.match(
      cli(fixture, ["index"], false),
      /index temporary already exists:.*README.md.tmp; inspect/,
    );
    assert.equal(
      readFileSync(join(fixture, "docs/work-orders/README.md.tmp"), "utf8"),
      "preserve interrupted output",
    );
  },
);

await check("a symlinked script entry executes the same index command", () => {
  const fixture = makeRepo("symlink-entry");
  write(fixture, authorityPath("WO-901"), header("WO-901", "v1.2.3"));
  write(fixture, planningPath, sequenceSource([["WO-901", "Draft"]]));
  commit(fixture, "fixture");
  cli(fixture, ["index"]);
  const alias = join(fixture, "scripts/linked-index.mjs");
  symlinkSync("work-orders.mjs", alias);
  const result = spawnSync(process.execPath, [alias, "index", "--check"], {
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /PASS docs\/work-orders\/README.md is current/);
});

await check(
  "unknown headers, invalid versions, duplicate fields, body metadata and duplicate IDs never become guesses",
  () => {
    assert.equal(parseHeader("# A C# tool\n", "fixture.md").title, "A C# tool");
    assert.equal(
      parseHeader("# A tool in C#\n", "fixture.md").title,
      "A tool in C#",
    );
    assert.equal(
      parseHeader("# A tool in C# ##\n", "fixture.md").title,
      "A tool in C#",
    );
    for (const version of [
      "v01.2.3",
      "v1.0.0-beta",
      "v9007199254740992.0.0",
      "v1.0.0 / v2.0.0",
    ])
      assert.equal(
        parseHeader(header("WO-099", version), "fixture.md").version,
        "malformed",
      );
    assert.equal(
      parseHeader("No H1\n\n**Model:** guess\n", "fixture.md").model,
      "unknown",
    );
    assert.equal(
      parseHeader("# Valid\n\n## Body\n**Model:** too late\n", "fixture.md")
        .model,
      "unknown",
    );
    assert.equal(
      parseHeader("# Valid\n\n**Model:** one\n**Model:** two\n", "fixture.md")
        .model,
      "unknown",
    );
    assert.equal(
      parseHeader("# Valid\n\n**Effort:**\n", "fixture.md").effort,
      "unknown",
    );
    for (const track of ["delivery", "machinery", "evidence"])
      assert.equal(
        parseHeader(`# Valid\n\n**Track:** ${track}\n`, "fixture.md").track,
        track,
      );
    for (const header of [
      "",
      "**Track:** invalid",
      "**Track:** delivery\n**Track:** machinery",
      "## Body\n**Track:** delivery",
    ])
      assert.equal(
        parseHeader(`# Valid\n\n${header}\n`, "fixture.md").track,
        "unknown",
      );
    write(
      repo,
      "docs/work-orders/WO-035-duplicate.md",
      header("WO-035", "v1.0.0"),
    );
    assert.match(cli(repo, ["index"], false), /duplicate work-order id WO-035/);
    unlinkSync(join(repo, "docs/work-orders/WO-035-duplicate.md"));
  },
);

await check(
  "source and destination symlinks refuse; CLI rejects unknown arguments",
  () => {
    const original = readFileSync(indexFile, "utf8");
    const outside = join(root, "outside.md");
    writeFileSync(outside, "sentinel\n");
    unlinkSync(indexFile);
    symlinkSync(outside, indexFile);
    assert.match(cli(repo, ["index"], false), /contained regular file/);
    assert.equal(readFileSync(outside, "utf8"), "sentinel\n");
    unlinkSync(indexFile);
    writeFileSync(indexFile, original);
    const settled = readFileSync(historyFile, "utf8");
    unlinkSync(historyFile);
    symlinkSync(outside, historyFile);
    assert.match(
      cli(repo, ["index"], false),
      /HISTORY\.md: expected a contained regular file/,
    );
    assert.equal(readFileSync(outside, "utf8"), "sentinel\n");
    unlinkSync(historyFile);
    writeFileSync(historyFile, settled);
    const path = join(repo, authorityPath("WO-040"));
    const authority = readFileSync(path, "utf8");
    unlinkSync(path);
    symlinkSync(outside, path);
    assert.match(
      cli(repo, ["index"], false),
      /invalid work-order authority path/,
    );
    unlinkSync(path);
    writeFileSync(path, authority);
    for (const args of [
      [],
      ["status"],
      ["index", "--fetch"],
      ["index", "--check", "extra"],
    ])
      assert.match(cli(repo, args, false), /usage: work-orders index/);
  },
);

await check(
  "the sole manifest-free historical release requires its explicit record",
  () => {
    const past = makeRepo("historical");
    write(past, authorityPath("WO-003"), header("WO-003", "v0.2.0"));
    writeLog(past, completed("WO-003"));
    assert.equal(readIndex(past).rows[0].disposition, "unreleased");
    commit(past, "historical closure");
    runGit(past, [
      "tag",
      "-a",
      "v0.2.0",
      "-m",
      "DotLn v0.2.0 — walking skeleton",
    ]);
    assert.throws(() => readIndex(past), /requires docs\/releases\/v0.2.0.md/);
    write(
      past,
      "docs/releases/v0.2.0.md",
      "# Release v0.2.0\n\nReviewed WO-003 closure.\n",
    );
    assert.equal(
      readIndex(past).rows[0].disposition,
      "v0.2.0 (historical record)",
    );
    runGit(past, [
      "tag",
      "-a",
      "v0.2.1",
      "-m",
      "DotLn v0.2.1\n\nDOTLN-MANIFEST-BEGIN\n{\nDOTLN-MANIFEST-END",
    ]);
    assert.throws(() => localReleaseRecords(past), /invalid manifest JSON/);
    assert.deepEqual(
      manifestWorkOrders({
        workOrder: { id: "WO-003" },
        notes: {
          changedFiles: [
            "docs/final-reviews/WO-004/FINAL-001.md",
            "docs/final-reviews/WO-003/FINAL-001.md",
            "docs/final-reviews/WO-004ish/file.md",
          ],
        },
      }),
      ["WO-003", "WO-004"],
    );
  },
);

await check(
  "segments retain close attribution, every open row, and tagged source inventories",
  () => {
    const segmented = makeRepo("segment-attribution");
    for (const [id, version] of [
      ["WO-030", "v1.0.0"],
      ["WO-031", "v0.5.0"],
      ["WO-032", "v1.1.0"],
      ["WO-033", "v1.2.0"],
    ])
      write(segmented, authorityPath(id), header(id, version));
    writeLog(segmented, completed("WO-030"));
    commit(segmented, "legacy closed baseline");
    tag(segmented, "v1.0.0", "WO-030");
    const segment = (id, events) =>
      write(
        segmented,
        `docs/control/orders/${id}.jsonl`,
        events.map(JSON.stringify).join("\n") + "\n",
      );
    segment(
      "WO-031",
      completed("WO-031").map((event) => ({
        ...event,
        recordedAt: "2020-01-03T00:00:00.000Z",
      })),
    );
    segment("WO-032", [activation("WO-032")]);
    segment("WO-033", [activation("WO-033")]);
    commit(segmented, "independent closed and open orders");
    const observed = readIndex(segmented);
    assert.match(
      observed.rows.find((row) => row.id === "WO-031").disposition,
      /no-release close/,
    );
    assert.deepEqual(
      observed.rows
        .filter((row) => row.section === "Active")
        .map((row) => row.id),
      ["WO-032", "WO-033"],
    );
    assert.match(
      renderIndex(observed),
      /\*\*Now:\*\* \[WO-032\] — active; \[WO-033\] — active/,
    );
    assert.deepEqual(observed.releases[0].controlSegments, [
      "docs/control/resume.jsonl",
    ]);
    const original = readFileSync(
      join(segmented, "docs/control/resume.jsonl"),
      "utf8",
    );
    write(
      segmented,
      "docs/control/resume.jsonl",
      original.replace('"schemaVersion":1', '"schemaVersion": 1'),
    );
    assert.equal(
      readIndex(segmented).rows.find((row) => row.id === "WO-031").disposition,
      "unreleased",
      "even equivalent JSON cannot forge a byte-prefix proof",
    );
    write(segmented, "docs/control/resume.jsonl", original);
    tag(segmented, "v1.0.1", "WO-031");
    const tagged = readIndex(segmented);
    assert.match(
      tagged.rows.find((row) => row.id === "WO-031").disposition,
      /^v1.0.1 /,
    );
    assert.deepEqual(tagged.releases.at(-1).controlSegments, [
      "docs/control/resume.jsonl",
      "docs/control/orders/WO-031.jsonl",
      "docs/control/orders/WO-032.jsonl",
      "docs/control/orders/WO-033.jsonl",
    ]);
    assert.throws(
      () =>
        readIndex(
          segmented,
          tagged.releases.map((release) => ({
            ...release,
            controlSegments: [],
          })),
        ),
      /recorded control segment snapshot differs/,
    );
  },
);

const typedHeader = (id, entries) =>
  header(id, "unassigned").replace(
    "**Objective:**",
    `<!-- dotln-dependencies:start -->\n${JSON.stringify(entries)}\n<!-- dotln-dependencies:end -->\n\n**Objective:**`,
  );
const dependency = (workOrderId, relation, extra = {}) => ({
  workOrderId,
  relation,
  reason: "fixture input",
  ...extra,
});

await check(
  "typed parser accepts all relations and refuses malformed authority entries with their source",
  () => {
    const entries = [
      dependency("WO-010", "hard"),
      dependency("WO-011", "satisfied-by-release", { release: "v1.0.0" }),
      dependency("WO-012", "satisfied-by-close"),
      dependency("WO-001", "historical-evidence"),
      dependency("WO-013", "reference-only"),
      dependency("WO-014", "waived", { date: "2026-09-08" }),
      dependency("WO-015", "superseded", { by: "WO-016" }),
      dependency("WO-017", "planning-deferral", {
        until: "candidate: next horizon",
        date: "2026-09-08",
      }),
    ];
    const path = authorityPath("WO-099");
    const parse = (value) =>
      parseDependencies(typedHeader("WO-099", value), path);
    assert.deepEqual(parse(entries), { source: "typed", entries });
    // The block's markers are comments of the order's own text. The same
    // lines inside a fenced example below the header are code: beside a real
    // block they are no second block, and alone they declare nothing
    // (WO-276 criterion B1; rolling review 6, F3).
    const example = [
      "",
      "An order declares its dependencies as this example does:",
      "",
      "```markdown",
      "<!-- dotln-dependencies:start -->",
      JSON.stringify([dependency("WO-018", "hard")]),
      "<!-- dotln-dependencies:end -->",
      "```",
      "",
    ].join("\n");
    assert.deepEqual(
      parseDependencies(`${typedHeader("WO-099", entries)}${example}`, path),
      { source: "typed", entries },
    );
    assert.deepEqual(
      parseDependencies(`${header("WO-099", "unassigned")}${example}`, path)
        .source,
      "conservative-tokens",
    );
    // A second real block, or one below the header, still refuses.
    assert.throws(
      () =>
        parseDependencies(
          `${typedHeader("WO-099", entries)}${example.replaceAll("```markdown", "").replaceAll("```", "")}`,
          path,
        ),
      /require one ordered block in leading metadata/u,
    );
    const instanceEntries = [
      dependency("WO-001", "hard"),
      dependency("WO-002", "satisfied-by-close"),
    ];
    for (const entry of instanceEntries) {
      assert.throws(() => parse([entry]), /historical id/);
      assert.throws(
        () => parseHeader(typedHeader("WO-099", [entry]), path),
        /historical id/,
      );
    }
    const withoutHistorical = parseDependencies(
      typedHeader("WO-099", instanceEntries),
      path,
      undefined,
      new Set(),
    );
    assert.deepEqual(withoutHistorical.entries, instanceEntries);
    assert.equal(
      projectDependencies(
        withoutHistorical,
        new Map([
          ["WO-001", "pass"],
          ["WO-002", "pass"],
        ]),
      ).blocking.length,
      0,
    );
    for (const [entry, pattern] of [
      [dependency("WO-010", "unknown"), /unknown relation/],
      [dependency("WO-010", "hard", { reason: "" }), /reason/],
      [dependency("WO-010", "hard", { reason: "two\nlines" }), /reason/],
      [dependency("WO-099", "reference-only"), /self-reference/],
      [dependency("WO-010", "waived", { date: "2026-02-30" }), /valid date/],
      [
        dependency("WO-010", "satisfied-by-release", { release: "v1.0" }),
        /strict release/,
      ],
      [
        dependency("WO-010", "planning-deferral", {
          until: "",
          date: "2026-09-08",
        }),
        /until/,
      ],
      [dependency("WO-010", "superseded", { by: "unknown" }), /by WO-NNN/],
      [dependency("WO-010", "hard", { until: "WO-020" }), /expected fields/],
    ]) {
      assert.throws(
        () => parse([entry]),
        (error) => {
          assert.ok(error.message.includes(path));
          assert.ok(error.message.includes(JSON.stringify(entry)));
          assert.match(error.message, pattern);
          return true;
        },
      );
    }
    const missing = dependency("WO-010", "hard");
    delete missing.reason;
    assert.throws(() => parse([missing]), /reason.*offending entry/);
    assert.throws(() => parse([entries[0], entries[0]]), /duplicate id WO-010/);
    assert.throws(() => parse({}), /JSON array.*offending entry/);
    assert.throws(
      () =>
        parseDependencies(
          typedHeader("WO-099", []).replace("[]", "[invalid]"),
          path,
        ),
      /JSON array.*offending entry/,
    );
    for (const source of [
      typedHeader("WO-099", []).replace("<!-- dotln-dependencies:end -->", ""),
      typedHeader("WO-099", []).replace(
        "<!-- dotln-dependencies:start -->",
        "<!-- dotln-dependencies:start -->\n<!-- dotln-dependencies:start -->",
      ),
      header("WO-099", "unassigned") +
        "\n<!-- dotln-dependencies:start -->\n[]\n<!-- dotln-dependencies:end -->\n",
      typedHeader("WO-099", []).replace(
        "\n\n<!-- dotln-dependencies:start -->",
        "\n<!-- dotln-dependencies:start -->",
      ),
    ])
      assert.throws(() => parseDependencies(source, path), /leading metadata/);
    assert.deepEqual(
      parseDependencies(
        header("WO-099", "unassigned", "WO-001 and WO-050"),
        path,
      ).entries,
      [{ workOrderId: "WO-001" }, { workOrderId: "WO-050" }],
    );
  },
);

await check(
  "typed projection distinguishes passing closure, ancestry, deferral and non-blocking relations",
  () => {
    const parsed = (entries) =>
      parseDependencies(
        typedHeader("WO-099", entries),
        authorityPath("WO-099"),
      );
    const closures = closedDependencySet({
      orders: new Map([
        ["WO-010", { state: { phase: "closed" }, finalReviewVerdict: "pass" }],
        ["WO-011", { state: { phase: "closed" }, finalReviewVerdict: "fail" }],
        ["WO-012", { state: { phase: "closed" } }],
        ["WO-013", { state: { phase: "active" }, finalReviewVerdict: "pass" }],
      ]),
    });
    for (const relation of ["hard", "satisfied-by-close"])
      for (const id of ["WO-010", "WO-011", "WO-012", "WO-013", "WO-014"])
        assert.equal(
          projectDependencies(parsed([dependency(id, relation)]), closures)
            .blocking.length,
          id === "WO-010" ? 0 : 1,
        );
    for (const until of ["WO-010", "WO-013", "candidate: next horizon"])
      assert.equal(
        projectDependencies(
          parsed([
            dependency("WO-020", "planning-deferral", {
              until,
              date: "2026-09-08",
            }),
          ]),
          closures,
        ).blocking.length,
        until === "WO-010" ? 0 : 1,
      );
    const nonblocking = parsed([
      dependency("WO-001", "historical-evidence"),
      dependency("WO-030", "reference-only"),
      dependency("WO-031", "waived", { date: "2026-09-11" }),
      dependency("WO-032", "superseded", { by: "WO-033" }),
    ]);
    assert.deepEqual(projectDependencies(nonblocking, closures).blocking, []);
    assert.ok(
      projectDependencies(nonblocking, closures).entries.every(
        (entry) => entry.state === "non-blocking",
      ),
    );
    const target = makeRepo("dependency-ancestry");
    write(target, authorityPath("WO-099"), typedHeader("WO-099", []));
    commit(target, "reachable release");
    tag(target, "v1.0.0", "WO-010");
    const unrelated = runGit(target, [
      "commit-tree",
      runGit(target, ["rev-parse", "HEAD^{tree}"]),
      "-m",
      "unrelated root",
    ]);
    tag(target, "v2.0.0", "WO-010", [], unrelated);
    runGit(target, ["tag", "v3.0.0"]);
    runGit(target, ["tag", "-a", "v4.0.0", "-m", "Unrelated tag"]);
    const releases = dependencyReleaseSet(target);
    assert.deepEqual([...releases], ["v1.0.0"]);
    for (const release of ["v1.0.0", "v2.0.0", "v3.0.0", "v4.0.0", "v5.0.0"])
      assert.equal(
        projectDependencies(
          parsed([dependency("WO-010", "satisfied-by-release", { release })]),
          closures,
          releases,
        ).blocking.length,
        release === "v1.0.0" ? 0 : 1,
      );
  },
);

await check(
  "unlimited dispatch acceptances render as needed for both metrics",
  () => {
    const target = makeRepo("unlimited-bound-index");
    write(target, authorityPath("WO-099"), typedHeader("WO-099", []));
    write(target, planningPath, sequenceSource([["WO-099", "fixture"]]));
    writeLog(target, [
      activation("WO-099"),
      ...["wallClockMs", "completeRuns"].map((metric) => ({
        type: "DispatchBoundAccepted",
        workOrderId: "WO-099",
        phase: "active",
        metric,
        ceiling: null,
        reason: "operator authorizes this phase as needed",
        capture: "docs/intake/operator.md",
        captureHash: `sha256:${"a".repeat(64)}`,
        actor: {
          harness: "human",
          harnessVersion: "fixture",
          model: "human",
          effort: "unknown",
          source: "operator-attested",
        },
      })),
    ]);
    const rendered = renderIndex(readIndex(target));
    assert.match(rendered, /active wallClockMs=as needed/);
    assert.match(rendered, /active completeRuns=as needed/);
    assert.doesNotMatch(
      rendered,
      /(?:wallClockMs|completeRuns)=(?:unknown|null)/,
    );
  },
);

await check(
  "WO-158 a withdrawn order is a settled Withdrawn entry under its disposition, unmet: withdrawn for dependents and unchecked in the sequence",
  () => {
    const target = makeRepo("withdrawn-index");
    const human = {
      harness: "human",
      harnessVersion: "not-applicable",
      model: "human",
      effort: "unknown",
      source: "operator-attested",
    };
    const captured = {
      capture: "docs/intake/notes/operator.md",
      captureHash: `sha256:${"a".repeat(64)}`,
      actor: human,
    };
    write(target, authorityPath("WO-030"), typedHeader("WO-030", []));
    write(
      target,
      authorityPath("WO-099"),
      typedHeader("WO-099", [dependency("WO-030", "hard")]),
    );
    write(
      target,
      planningPath,
      sequenceSource([
        ["WO-099", "dependent"],
        ["WO-030", "prerequisite"],
      ]),
    );
    writeLog(target, [activation("WO-030"), activation("WO-099")]);
    assert.throws(
      () => checkSequenceTopology(readIndex(target, [])),
      /WO-099 -> WO-030 \(hard\): dependency follows its dependent/,
    );
    writeLog(target, [
      activation("WO-030"),
      {
        type: "CriterionWaived",
        workOrderId: "WO-030",
        criterionId: "2",
        reason: "accepted deviation",
        ...captured,
      },
      {
        type: "WorkOrderWithdrawn",
        workOrderId: "WO-030",
        disposition: "superseded",
        reason: "replaced by WO-099",
        orderHash: `sha256:${"b".repeat(64)}`,
        ...captured,
      },
      activation("WO-099"),
    ]);
    const projection = readIndex(target, []);
    const byId = new Map(projection.rows.map((row) => [row.id, row]));
    assert.equal(byId.get("WO-030").section, "Withdrawn");
    assert.equal(byId.get("WO-030").phase, "withdrawn");
    assert.equal(
      byId.get("WO-030").dependencyState,
      "typed; activation not applicable",
    );
    assert.equal(
      byId.get("WO-099").dependencyState,
      "typed; blocked on WO-030",
    );
    assert.doesNotThrow(() => checkSequenceTopology(projection));
    const rendered = renderIndex(projection);
    assert.match(rendered, /\*\*Now:\*\* \[WO-099\] — active\./);
    // The two entries form one lane pair, so both rows carry its mark.
    assert.match(
      rendered,
      /^- \[ \] \[WO-030\] — prerequisite · \*\*withdrawn: superseded\*\* · pair 1$/m,
    );
    assert.match(
      rendered,
      /^- \[ \] \[WO-099\] — dependent · \*\*active\*\* · pair 1$/m,
    );
    // A withdrawn order has its own section on the history page (WO-190).
    const history = renderHistory(projection);
    assert.doesNotMatch(rendered, /### WO-030/);
    const withdrawn = history.split("## Withdrawn\n")[1].split(/\n## /)[0];
    assert.match(withdrawn, /### WO-030/);
    assert.match(withdrawn, /- State: withdrawn\./);
    assert.match(
      withdrawn,
      /- Withdrawal: superseded at ordinal 3 — replaced by WO-099\./,
    );
    assert.match(withdrawn, /- Waived criteria: 2 by ordinal 2\./);
    assert.doesNotMatch(
      history.split("## Closed\n")[1].split(/\n## /)[0],
      /### WO-030/,
    );
    assert.match(rendered, /WO-030: hard \(unmet: withdrawn\)/);
    assert.match(history, /never counts as a pass/);
    // A release edge is met by its release, so it keeps the release remedy.
    const release = projectDependencies(
      parseDependencies(
        typedHeader("WO-099", [
          dependency("WO-030", "satisfied-by-release", { release: "v9.9.9" }),
        ]),
        authorityPath("WO-099"),
      ),
      new Map(),
      new Set(),
      new Map([["WO-030", "superseded"]]),
    );
    assert.equal(release.entries[0].state, "unmet");
    assert.equal(release.entries[0].detail, undefined);
  },
);

await check(
  "typed index shares status projection, stales on declaration edits, and never reopens closed or historical rows",
  () => {
    const target = makeRepo("typed-index");
    cpSync(join(scriptRoot, "resume.mjs"), join(target, "scripts/resume.mjs"));
    for (const id of ["WO-001", "WO-030", "WO-099"])
      write(
        target,
        authorityPath(id),
        id === "WO-099"
          ? typedHeader(id, [
              dependency("WO-030", "hard"),
              dependency("WO-040", "reference-only"),
            ])
          : header(id, "unassigned", "WO-002 and WO-105"),
      );
    writeLog(target, [...completed("WO-030"), activation("WO-099")]);
    commit(target, "typed index base");
    const projection = readIndex(target);
    const status = spawnSync(
      process.execPath,
      [
        join(target, "scripts/resume.mjs"),
        "status",
        "--json",
        "--work-order",
        "WO-099",
      ],
      { cwd: target, encoding: "utf8" },
    );
    assert.equal(status.status, 0, status.stderr);
    assert.deepEqual(
      JSON.parse(status.stdout).dependencies,
      projection.rows.find((row) => row.id === "WO-099").dependencies,
    );
    const rendered = renderIndex(projection);
    assert.match(rendered, /WO-030: hard \(met\)/);
    assert.match(rendered, /WO-040: reference-only \(non-blocking\)/);
    const settledPage = renderHistory(projection);
    for (const section of ["Closed", "Withdrawn", "Superseded", "Historical"])
      assert.doesNotMatch(
        settledPage.split(`## ${section}\n`)[1].split(/\n## /)[0],
        /\bblocked\b/,
      );
    cli(target, ["index"]);
    write(
      target,
      authorityPath("WO-099"),
      typedHeader("WO-099", [dependency("WO-040", "hard")]),
    );
    assert.match(cli(target, ["index", "--check"], false), /stale at line/);
    assert.match(renderIndex(readIndex(target)), /typed; blocked on WO-040/);
    const before = readFileSync(
      join(target, "docs/work-orders/README.md"),
      "utf8",
    );
    write(
      target,
      authorityPath("WO-099"),
      typedHeader("WO-099", [dependency("WO-040", "unknown")]),
    );
    assert.match(
      cli(target, ["index"], false),
      /WO-099-fixture.md: dependencies unknown relation.*WO-040/,
    );
    assert.equal(
      readFileSync(join(target, "docs/work-orders/README.md"), "utf8"),
      before,
    );
  },
);

await check(
  "WO-190 two pages partition the orders by class, the Open cards follow the sequence with pairs marked, the stale page is named, and an open order outside the sequence is refused",
  () => {
    const target = makeRepo("two-pages");
    const human = {
      harness: "human",
      harnessVersion: "not-applicable",
      model: "human",
      effort: "unknown",
      source: "operator-attested",
    };
    for (const id of [
      "WO-001",
      "WO-901",
      "WO-902",
      "WO-903",
      "WO-904",
      "WO-905",
      "WO-906",
    ])
      write(target, authorityPath(id), header(id, "unassigned"));
    // The fixture's umbrella record is WO-907; WO-910 carries the same header
    // but a recorded activation, so its control state wins over the class.
    const umbrellaHeader = (id) =>
      typedHeader(id, [
        dependency("WO-902", "superseded", { by: "WO-902" }),
        dependency("WO-903", "superseded", { by: "WO-903" }),
      ]).replace(
        "**Depends on:** nothing\n",
        "**Depends on:** nothing\n**Umbrella record (2026-10-09):** superseded whole by WO-902 and WO-903; not activatable.\n",
      );
    write(target, authorityPath("WO-907"), umbrellaHeader("WO-907"));
    write(target, authorityPath("WO-910"), umbrellaHeader("WO-910"));
    const sequence = [
      ["WO-904", "Single first"],
      [],
      ["WO-902", "Pair A"],
      ["WO-903", "Pair B"],
      [],
      ["WO-905", "Closed entry"],
    ];
    const grouped = (entries) =>
      `# Plan\n\n<!-- dotln-work-order-sequence:start -->\n${entries.map((entry) => (entry.length ? `- ${entry[0]} — ${entry[1]}` : "")).join("\n")}\n<!-- dotln-work-order-sequence:end -->\n`;
    write(target, planningPath, grouped(sequence));
    writeLog(target, [
      activation("WO-901"),
      ...completed("WO-905"),
      activation("WO-906"),
      {
        type: "WorkOrderWithdrawn",
        workOrderId: "WO-906",
        disposition: "abandoned",
        reason: "fixture withdrawal",
        orderHash: `sha256:${"b".repeat(64)}`,
        capture: "docs/intake/notes/operator.md",
        captureHash: `sha256:${"a".repeat(64)}`,
        actor: human,
      },
      activation("WO-910"),
    ]);
    commit(target, "two-page fixture");
    const readmePath = join(target, "docs/work-orders/README.md");
    const historyPath = join(target, "docs/work-orders/HISTORY.md");
    assert.match(
      cli(target, ["index"]),
      /Generated docs\/control\/release-history\.json\nGenerated docs\/control\/workstream-observations\.json\nGenerated docs\/work-orders\/README\.md\nGenerated docs\/work-orders\/HISTORY\.md/,
    );
    const readme = readFileSync(readmePath, "utf8");
    const history = readFileSync(historyPath, "utf8");
    // No file records the cards: `index --json` prints the ones the pages
    // show.
    assert.ok(!existsSync(join(target, "docs/work-orders/index.json")));
    const record = indexJson(target);
    // Criterion 1 and 2: the index page holds the active line, the sequence,
    // and one card per active or sequenced order, the Open cards in
    // sequence order; nothing settled and no tag record.
    assert.ok(readme.startsWith("# Work orders\n"));
    assert.ok(
      readme.includes(
        "This file is generated by `npm run work-orders -- index`",
      ),
    );
    assert.match(
      readme,
      /^\*\*Now:\*\* \[WO-901\] — active; \[WO-910\] — active\.$/m,
    );
    assert.deepEqual(
      [...readme.matchAll(/^- \[[ x]\] \[WO-\d{3}\].*$/gm)].map(
        (match) => match[0],
      ),
      [
        "- [ ] [WO-904] — Single first · **queued**",
        "- [ ] [WO-902] — Pair A · **queued** · pair 1",
        "- [ ] [WO-903] — Pair B · **queued** · pair 1",
        "- [x] [WO-905] — Closed entry · **final-reviewed**",
      ],
    );
    assert.deepEqual(cardIds(readme), [
      "WO-901",
      "WO-910",
      "WO-904",
      "WO-902",
      "WO-903",
    ]);
    assert.deepEqual(
      readme.split("\n").filter((line) => /^## /.test(line)),
      ["## Proposed order", "## Workstreams", "## Active", "## Open"],
    );
    assert.doesNotMatch(
      readme,
      /Other open work|dotln-work-order-tags|Sources and limits/,
    );
    assert.match(readme, /\[the history page\]\(HISTORY\.md\)/);
    for (const id of [
      "WO-901",
      "WO-902",
      "WO-903",
      "WO-904",
      "WO-905",
      "WO-910",
    ])
      assert.ok(readme.includes(`[${id}]: ${id}-fixture.md\n`), id);
    for (const id of ["WO-001", "WO-906", "WO-907"])
      assert.ok(!readme.includes(`[${id}]: `), id);
    // The history page: every other class, the sources and the tag record.
    assert.ok(history.startsWith("# Work-order history\n"));
    assert.ok(
      history.includes(
        "This file is generated by `npm run work-orders -- index`",
      ),
    );
    assert.deepEqual(cardIds(history), [
      "WO-905",
      "WO-906",
      "WO-907",
      "WO-001",
    ]);
    assert.deepEqual(
      history.split("\n").filter((line) => /^## /.test(line)),
      [
        "## Closed",
        "## Withdrawn",
        "## Superseded",
        "## Historical",
        "## Sources and limits",
      ],
    );
    const section = (page, name) =>
      page.split(`## ${name}\n`)[1].split(/\n## /)[0];
    assert.match(
      section(history, "Closed"),
      /### WO-905[\s\S]*- State: closed\./,
    );
    assert.match(
      section(history, "Withdrawn"),
      /### WO-906[\s\S]*- State: withdrawn\.\n- Withdrawal: abandoned at ordinal \d+ — fixture withdrawal\./,
    );
    // Criterion 4 (index side): the umbrella record with its named successors.
    assert.match(
      section(history, "Superseded"),
      /^- \[WO-907\] — superseded by WO-902, WO-903$/m,
    );
    assert.match(
      section(history, "Superseded"),
      /### WO-907[\s\S]*- State: superseded\.[\s\S]*- Dependencies: typed; activation not applicable\.[\s\S]*WO-902: superseded \(non-blocking\) by WO-902/,
    );
    assert.match(
      section(history, "Historical"),
      /### WO-001[\s\S]*- State: historical \(time-indexed\)\./,
    );
    assert.deepEqual(record.releaseTags, []);
    assert.ok(history.includes("[WO-907]: WO-907-fixture.md\n"));
    assert.ok(!history.includes("[WO-905]: "));
    const index = readIndex(target);
    assert.deepEqual(
      Object.fromEntries(index.rows.map((row) => [row.id, row.section])),
      {
        "WO-001": "Historical",
        "WO-901": "Active",
        "WO-902": "Open",
        "WO-903": "Open",
        "WO-904": "Open",
        "WO-905": "Closed",
        "WO-906": "Withdrawn",
        "WO-907": "Superseded",
        "WO-910": "Active",
      },
    );
    assert.deepEqual(index.rows.find((row) => row.id === "WO-907").umbrella, {
      successors: ["WO-902", "WO-903"],
    });
    // The partition is judged on the cards each page holds, which the index
    // record holds with the line of each card's heading on its page.
    const indexCards = pageCards(index.rows, "index").map((row) => row.id);
    const historyCards = pageCards(index.rows, "history").map((row) => row.id);
    assert.deepEqual(indexCards, cardIds(readme));
    assert.deepEqual(historyCards, cardIds(history));
    assert.deepEqual(Object.keys(record), [
      "schemaVersion",
      "index",
      "history",
      "workstreams",
      "releaseTags",
    ]);
    for (const [page, text, ids] of [
      ["index", readme, indexCards],
      ["history", history, historyCards],
    ]) {
      assert.deepEqual(
        record[page].cards.map((card) => card.id),
        ids,
      );
      for (const card of record[page].cards)
        assert.equal(text.split("\n")[card.line - 1], `### ${card.id}`);
    }
    checkPartition(index, {
      "docs/work-orders/README.md": indexCards,
      "docs/work-orders/HISTORY.md": historyCards,
    });
    assert.throws(
      () =>
        checkPartition(index, {
          a: indexCards,
          b: [...historyCards, "WO-901"],
        }),
      /WO-901 has cards on a and b/,
    );
    assert.throws(
      () => checkPartition(index, { a: indexCards }),
      /WO-905 has no card on either page/,
    );
    assert.throws(
      () =>
        checkPartition(index, {
          a: indexCards,
          b: [...historyCards, "WO-999"],
        }),
      /WO-999 has a card on b but no authority/,
    );
    assert.match(
      cli(target, ["index", "--check"]),
      /PASS docs\/work-orders\/README\.md is current\nPASS docs\/work-orders\/HISTORY\.md is current\n$/,
    );
    // Criterion 3: a changed header, control state, sequence or page names
    // the stale page.
    // Mutates one input, expects the named stale page, then restores that
    // input and both pages.
    const stale = (path, mutate, pattern) => {
      const before = readFileSync(join(target, path), "utf8");
      mutate();
      assert.match(cli(target, ["index", "--check"], false), pattern);
      write(target, path, before);
      writeFileSync(readmePath, readme);
      writeFileSync(historyPath, history);
    };
    stale(
      authorityPath("WO-905"),
      () =>
        write(
          target,
          authorityPath("WO-905"),
          header("WO-905", "unassigned", "nothing", "edited model"),
        ),
      /HISTORY\.md is stale at line \d+/,
    );
    stale(
      authorityPath("WO-904"),
      () =>
        write(
          target,
          authorityPath("WO-904"),
          header("WO-904", "unassigned", "nothing", "edited model"),
        ),
      /README\.md is stale at line \d+/,
    );
    stale(
      "docs/control/resume.jsonl",
      () =>
        writeLog(target, [
          activation("WO-901"),
          ...completed("WO-905"),
          activation("WO-906"),
          {
            type: "WorkOrderWithdrawn",
            workOrderId: "WO-906",
            disposition: "abandoned",
            reason: "fixture withdrawal",
            orderHash: `sha256:${"b".repeat(64)}`,
            capture: "docs/intake/notes/operator.md",
            captureHash: `sha256:${"a".repeat(64)}`,
            actor: human,
          },
          activation("WO-910"),
          activation("WO-904"),
        ]),
      /README\.md is stale at line \d+/,
    );
    stale(
      planningPath,
      () =>
        write(
          target,
          planningPath,
          grouped([sequence[2], sequence[3], [], sequence[0], [], sequence[5]]),
        ),
      /README\.md is stale at line \d+/,
    );
    stale(
      "docs/work-orders/HISTORY.md",
      () =>
        writeFileSync(
          historyPath,
          history.replace("- State: closed.", "- State: invented."),
        ),
      /HISTORY\.md is stale at line \d+/,
    );
    stale(
      "docs/work-orders/README.md",
      () =>
        writeFileSync(
          readmePath,
          readme.replace("- State: active.", "- State: invented."),
        ),
      /README\.md is stale at line \d+/,
    );
    // The check reads the release tags and the workstream facts from the two
    // observation records: without one it refuses naming the command that
    // writes it, even while both pages are current, and a damaged one refuses
    // by its path.
    for (const [path, missing] of [
      [
        tagRecord(target),
        /the work-order index needs its tag record docs\/control\/release-history\.json; run npm run work-orders -- index/,
      ],
      [
        observationRecord(target),
        /workstream-observations\.json: the workstream observations are missing; run npm run work-orders -- index/,
      ],
    ]) {
      const recorded = readFileSync(path, "utf8");
      rmSync(path);
      assert.match(cli(target, ["index", "--check"], false), missing);
      writeFileSync(path, "{\n");
      assert.match(
        cli(target, ["index", "--check"], false),
        new RegExp(`${path.split("/").at(-1).replace(".", "\\.")}`, "u"),
      );
      writeFileSync(path, recorded);
    }
    assert.match(cli(target, ["index", "--check"]), /is current/);
    // Criterion 5: an open order that is neither an umbrella record nor a
    // derived draft must have a place; the write path still writes.
    write(
      target,
      planningPath,
      grouped([sequence[0], [], sequence[2], [], sequence[5]]),
    );
    assert.match(
      cli(target, ["index"]),
      /Generated docs\/work-orders\/README\.md/,
    );
    assert.match(
      cli(target, ["index", "--check"], false),
      /sequence\.md: open orders absent from the proposed sequence: WO-903; add each to the marked sequence/,
    );
    write(target, planningPath, grouped(sequence));
    cli(target, ["index"]);
    // A label without typed superseded entries is an open draft, not an umbrella.
    write(
      target,
      authorityPath("WO-908"),
      header("WO-908", "unassigned").replace(
        "**Depends on:** nothing\n",
        "**Depends on:** nothing\n**Umbrella record:** a label with no typed entry.\n",
      ),
    );
    cli(target, ["index"]);
    assert.equal(
      readIndex(target).rows.find((row) => row.id === "WO-908").section,
      "Open",
    );
    assert.match(
      cli(target, ["index", "--check"], false),
      /absent from the proposed sequence: WO-908/,
    );
    unlinkSync(join(target, authorityPath("WO-908")));
    cli(target, ["index"]);
    assert.match(cli(target, ["index", "--check"]), /is current/);
    assert.throws(
      () =>
        checkSequenceCoverage({
          rows: [{ id: "WO-904", section: "Open" }],
          sequence: [],
        }),
      /WO-904/,
    );
    assert.doesNotThrow(() =>
      checkSequenceCoverage({
        rows: [
          { id: "WO-901", section: "Active" },
          { id: "WO-907", section: "Superseded" },
          { id: "WO-905", section: "Closed" },
          {
            id: "WO-980",
            section: "Open",
            provenance: { kind: "runtime", sourceId: "fixture" },
          },
        ],
        sequence: [],
      }),
    );
    // A leftover history temporary refuses before either page is replaced:
    // both pages need writing here, and neither changes.
    const closedAuthority = readFileSync(
      join(target, authorityPath("WO-905")),
      "utf8",
    );
    write(target, authorityPath("WO-909"), header("WO-909", "unassigned"));
    write(
      target,
      authorityPath("WO-905"),
      header("WO-905", "unassigned", "nothing", "edited model"),
    );
    writeFileSync(`${historyPath}.tmp`, "interrupted\n");
    assert.match(
      cli(target, ["index"], false),
      /index temporary already exists:.*HISTORY\.md\.tmp; inspect/,
    );
    assert.equal(readFileSync(readmePath, "utf8"), readme);
    assert.equal(readFileSync(historyPath, "utf8"), history);
    assert.equal(readFileSync(`${historyPath}.tmp`, "utf8"), "interrupted\n");
    assert.equal(existsSync(`${readmePath}.tmp`), false);
    unlinkSync(`${historyPath}.tmp`);
    unlinkSync(join(target, authorityPath("WO-909")));
    write(target, authorityPath("WO-905"), closedAuthority);
    assert.match(cli(target, ["index", "--check"]), /is current/);
  },
);

cli(repo, ["index", "--check"]);
process.stdout.write("PASS work-order index fixtures\n");

// The criteria screen (WO-249): index --check prints one advisory per open
// order criterion whose wording often marks a defect; an advisory refuses
// nothing, and only a criteria list the reader cannot read whole is refused.
await check(
  "WO-249 index --check advises once per matched criterion of an open order, none for a clean order, and exits 0",
  () => {
    const lint = makeRepo("criteria lint");
    const order = (id, criteria) =>
      write(
        lint,
        authorityPath(id),
        `${header(id, "(version assigned at activation)")}\n**Acceptance criteria (all required)**\n\n${criteria.map((text, index) => `${index + 1}. ${text}`).join("\n")}\n`,
      );
    // One criterion per pattern, in the screen's order.
    const matching = [
      "The handoff completes within 30 s.",
      "The meter stays under its ceiling of 40,194.",
      "The checkout's `HEAD` names the reviewed commit.",
      "`git log` lists the change.",
      "The diff `main..wo-999` holds only the order's files.",
      "The release is judged after the review gate.",
      // The other phrases, one split by emphasis; the three-dot range; and
      // the units the figure screen names.
      "The record stands at release close.",
      "The record is judged *after the final* review.",
      "The diff `origin/main...wo-999` holds the order's files.",
      "The block stays within 8 KB, 512 bytes, 3 MB or 1 GB.",
      "The probe takes 40 ms, 10 min or 2 h.",
      "The run spends 1,200 tokens, $5, 4 USD or 75%.",
      // Shapes the first screens missed: a range's second figure, a figure
      // beside punctuation, git options before log and open or variable ranges.
      "Between 2-5 s per case.",
      "Runs in 10-20ms each.",
      "A budget: 20 subagents.",
      "It stays within its ceiling (40,194).",
      "`git --no-pager log` lists it.",
      "The diff `main..` holds it.",
      "The range $base..$head holds it.",
    ];
    order("WO-901", matching);
    order("WO-902", [
      "The status names the order's phase.",
      "A refusal names its reason and appends nothing.",
      // Identifiers, versions, decision ids and dates are not figures.
      "Order WO-163 ships in v0.107.0 under D015 on 2026-11-02, and its report cites 2026-11-02T10:00:00.000Z.",
    ]);
    write(
      lint,
      planningPath,
      sequenceSource([
        ["WO-901", "lint fixture"],
        ["WO-902", "clean fixture"],
      ]),
    );
    cli(lint, ["index"]);
    const output = cli(lint, ["index", "--check"]);
    const advisories = output
      .split("\n")
      .filter((line) => line.startsWith("criteria advisory: "));
    assert.deepEqual(advisories, [
      'criteria advisory: WO-901 criterion 1: "30 s" (a figure with a unit)',
      'criteria advisory: WO-901 criterion 2: "ceiling of 40,194" (a median, ceiling, budget or cap beside a figure)',
      'criteria advisory: WO-901 criterion 3: "HEAD" (HEAD)',
      'criteria advisory: WO-901 criterion 4: "git log" (git log)',
      'criteria advisory: WO-901 criterion 5: "main..wo-999" (a revision range)',
      'criteria advisory: WO-901 criterion 6: "after the review gate" (a later-phase judgment)',
      'criteria advisory: WO-901 criterion 7: "at release close" (a later-phase judgment)',
      'criteria advisory: WO-901 criterion 8: "after the final review" (a later-phase judgment)',
      'criteria advisory: WO-901 criterion 9: "origin/main...wo-999" (a revision range)',
      'criteria advisory: WO-901 criterion 10: "8 KB" (a figure with a unit); "512 bytes" (a figure with a unit); "3 MB" (a figure with a unit); "1 GB" (a figure with a unit)',
      'criteria advisory: WO-901 criterion 11: "40 ms" (a figure with a unit); "10 min" (a figure with a unit); "2 h" (a figure with a unit)',
      'criteria advisory: WO-901 criterion 12: "1,200 tokens" (a figure with a unit); "$5" (a figure with a unit); "4 USD" (a figure with a unit); "75%" (a figure with a unit)',
      'criteria advisory: WO-901 criterion 13: "5 s" (a figure with a unit)',
      'criteria advisory: WO-901 criterion 14: "20ms" (a figure with a unit)',
      'criteria advisory: WO-901 criterion 15: "budget: 20" (a median, ceiling, budget or cap beside a figure)',
      'criteria advisory: WO-901 criterion 16: "ceiling (40,194" (a median, ceiling, budget or cap beside a figure)',
      'criteria advisory: WO-901 criterion 17: "git --no-pager log" (git log)',
      'criteria advisory: WO-901 criterion 18: "main.." (a revision range)',
      'criteria advisory: WO-901 criterion 19: "$base..$head" (a revision range)',
    ]);
    assert.match(output, /^PASS docs\/work-orders\/README\.md is current$/m);
    assert.deepEqual(
      criteriaAdvisories(
        "WO-902",
        readFileSync(join(lint, authorityPath("WO-902")), "utf8"),
      ),
      [],
    );
    // A closed order's criteria are history, not this screen's subject.
    writeLog(lint, completed("WO-901"));
    cli(lint, ["index"]);
    assert.doesNotMatch(cli(lint, ["index", "--check"]), /criteria advisory/);
    // The card names a defect record, a retraction and a reopened handoff.
    const captured = {
      capture: "docs/intake/notes/operator.md",
      captureHash: `sha256:${"a".repeat(64)}`,
      actor: {
        harness: "human",
        harnessVersion: "not-applicable",
        model: "human",
        effort: "unknown",
        source: "operator-attested",
      },
    };
    writeLog(lint, [
      ...completed("WO-901"),
      activation("WO-902"),
      { type: "ImplementationReady", workOrderId: "WO-902" },
      {
        type: "HandoffReopened",
        workOrderId: "WO-902",
        handoff: { ordinal: 8, type: "ImplementationReady" },
        reason: "the operator widened the order",
        ...captured,
      },
      { type: "ImplementationReady", workOrderId: "WO-902" },
      {
        type: "VerificationRequested",
        workOrderId: "WO-902",
        verificationId: "VER-001",
        reportPath: "docs/verifications/WO-902/VER-001.md",
      },
      {
        type: "CriterionDefectRecorded",
        workOrderId: "WO-902",
        criterionId: "1",
        criterionHash: `sha256:${"b".repeat(64)}`,
        class: "bookkeeping",
        evidence: "Its subject is a count.",
        actor: captured.actor,
      },
      {
        type: "CriterionWaived",
        workOrderId: "WO-902",
        criterionId: "2",
        reason: "accepted deviation",
        ...captured,
      },
      {
        type: "OffRampRetracted",
        workOrderId: "WO-902",
        subject: { ordinal: 13, type: "CriterionWaived", criterionId: "2" },
        reason: "the operator asked for no waiver",
        ...captured,
      },
    ]);
    const card = renderIndex(readIndex(lint, []))
      .split("### WO-902\n")[1]
      .split(/\n### /u)[0];
    assert.match(
      card,
      /^- Defective criteria: 1 \(bookkeeping\) by ordinal 12\.$/mu,
    );
    assert.match(
      card,
      /^- Retracted off-ramps: ordinal 14 retracts ordinal 13 \(criterion 2\)\.$/mu,
    );
    assert.match(
      card,
      /^- Reopened handoffs: ordinal 9 reopens ordinal 8\.$/mu,
    );
    assert.doesNotMatch(
      card,
      /Waived criteria/u,
      "the retracted waiver no longer stands",
    );
  },
);

await check(
  "WO-276 criterion C4: an open order's Review ladder line is one of the three sizes and shows on its card, any other value refuses naming the order and the line, an open order without the line passes, and a closed order keeps whatever its line holds",
  () => {
    const instance = makeRepo("review-ladder");
    write(instance, "dotln.config.json", JSON.stringify({ version: 1 }));
    const sized = (id, value) =>
      header(id, "unassigned").replace(
        "**Depends on:**",
        `${value === undefined ? "" : `**Review ladder:** ${value}\n`}**Depends on:**`,
      );
    const orders = [
      ["WO-040", "full"],
      ["WO-041", "combined"],
      ["WO-042", "paired"],
      ["WO-043", undefined],
    ];
    for (const [id, value] of orders)
      write(instance, authorityPath(id), sized(id, value));
    // A closed order's line is not judged.
    write(instance, authorityPath("WO-039"), sized("WO-039", "sideways"));
    writeLog(instance, completed("WO-039"));
    write(
      instance,
      planningPath,
      sequenceSource(orders.map(([id]) => [id, "fixture"])),
    );
    const index = readIndex(instance);
    const byId = new Map(index.rows.map((row) => [row.id, row]));
    assert.deepEqual(
      orders.map(([id]) => byId.get(id).reviewLadder),
      ["full", "combined", "paired", undefined],
    );
    assert.equal(byId.get("WO-039").section, "Closed");
    assert.equal(byId.get("WO-039").reviewLadder, undefined);
    const page = renderIndex(index);
    const card = (id) =>
      page.slice(page.indexOf(`### ${id}\n`)).split("\n### ")[0];
    for (const [id, value] of orders)
      if (value)
        assert.match(
          card(id),
          new RegExp(`Review ladder:\\W+${value}\\b`, "u"),
          id,
        );
      else assert.doesNotMatch(card(id), /Review ladder/u, id);
    // Any other value on an open order refuses, naming the order and line.
    write(instance, authorityPath("WO-043"), sized("WO-043", "sideways"));
    assert.throws(
      () => readIndex(instance),
      /docs\/work-orders\/WO-043-fixture\.md:\d+: WO-043 declares \*\*Review ladder:\*\* sideways; an open order declares one of full, combined, paired, or no line for the full ladder/u,
    );
    write(
      instance,
      authorityPath("WO-043"),
      sized("WO-043", "paired").replace(
        "**Depends on:**",
        "**Review ladder:** full\n**Depends on:**",
      ),
    );
    assert.throws(
      () => readIndex(instance),
      /WO-043-fixture\.md:\d+: WO-043 repeats its \*\*Review ladder:\*\* line/u,
    );
  },
);

test("WO-142 binary Git failures retain diagnostics and identify missing batch objects", () => {
  assert.equal(
    failureOf(
      { stderr: Buffer.from(" original error "), stdout: Buffer.alloc(0) },
      "fallback",
    ),
    "original error",
  );
  assert.equal(
    failureOf(
      { stderr: Buffer.alloc(0), stdout: Buffer.from(" output diagnostic ") },
      "fallback",
    ),
    "output diagnostic",
  );
  assert.equal(
    failureOf(
      {
        stderr: Buffer.alloc(0),
        stdout: Buffer.alloc(0),
        error: new Error("buffer limit"),
      },
      "fallback",
    ),
    "buffer limit",
  );
  assert.equal(failureOf({ stderr: "  ", stdout: "" }, "fallback"), "fallback");
  const missing = "0".repeat(40);
  assert.throws(
    () => readGitObjects(process.cwd(), [missing], "blob"),
    new RegExp(`invalid framing for requested object ${missing}`),
  );
  // One capture holds 16 MB. A set that sums past it is read in halves:
  // the export reads its kit files that way, and refused once they summed
  // past the bound. An object past the bound by itself still refuses.
  const large = makeRepo("large-batch");
  const sizes = [9, 9, 17].map((megabytes) => megabytes * 1024 * 1024 + 1);
  const ids = sizes.map((size, at) => {
    writeFileSync(join(large, `blob-${at}`), Buffer.alloc(size, 97 + at));
    return runGit(large, ["hash-object", "-w", `blob-${at}`]);
  });
  const pair = ids.slice(0, 2);
  assert.throws(() => readGitObjects(large, pair, "blob"), /ENOBUFS/u);
  const read = readGitObjectsInBatches(large, pair, "blob");
  assert.deepEqual(
    pair.map((id) => read.get(id).length),
    sizes.slice(0, 2),
  );
  assert.equal(read.get(ids[1])[sizes[1] - 1], 98);
  assert.throws(() => readGitObjectsInBatches(large, ids, "blob"), /ENOBUFS/u);
});

await check(
  "generated pending report rows resolve and completed missing reports remain failures",
  () => {
    const target = makeRepo("pending-report-links");
    write(target, authorityPath("WO-998"), header("WO-998", "v1.0.0"));
    const cycle = completed("WO-998");
    const indexPath = "docs/work-orders/report-links.md";
    const renderReports = (length) => {
      writeLog(target, cycle.slice(0, length));
      const index = readIndex(target);
      const rendered = renderIndex(index) + renderHistory(index);
      const reports = rendered
        .split("\n")
        .filter((line) => /^- (?:Verification|Final review):/.test(line))
        .join("\n");
      write(target, indexPath, reports);
      return linkFailures(target, [indexPath]);
    };
    assert.deepEqual(
      renderReports(3),
      [],
      "pending verification has no report destination",
    );
    assert.deepEqual(
      renderReports(4).map((row) => row.reason),
      ["missing file"],
    );
    write(target, "docs/verifications/WO-998/VER-001.md", "# Verification\n");
    assert.deepEqual(
      renderReports(4),
      [],
      "completed verification links its existing report",
    );
    assert.deepEqual(
      renderReports(5),
      [],
      "pending final review has no report destination",
    );
    assert.deepEqual(
      renderReports(6).map((row) => row.reason),
      ["missing file"],
    );
    write(target, "docs/final-reviews/WO-998/FINAL-001.md", "# Final review\n");
    assert.deepEqual(
      renderReports(6),
      [],
      "completed final review links its existing report",
    );
  },
);

await check(
  "Preflight suites resolve product and machinery declarations and exempt settled orders",
  () => {
    const fixture = makeRepo("preflight-declarations");
    const authority = authorityPath("WO-901");
    write(
      fixture,
      authority,
      header("WO-901", "unassigned") +
        "\n**Preflight:** `npm test -- --only product-case`;\n`npm test -- --only machinery-case`.\n",
    );
    write(
      fixture,
      "scripts/test-runner.mjs",
      'export const suites = [{name:"product-case",product:true},{name:"machinery-case",machinery:true}];\n',
    );
    const index = {
      rows: [{ id: "WO-901", path: authority, section: "Open" }],
    };
    assert.doesNotThrow(() => checkPreflightSuites(fixture, index));
    write(
      fixture,
      authority,
      header("WO-901", "unassigned") +
        "\n**Preflight:** `npm test -- --only absent-case`.\n",
    );
    assert.throws(
      () => checkPreflightSuites(fixture, index),
      /WO-901: Preflight suite absent-case.*not declared/u,
    );
    for (const section of ["Closed", "Withdrawn", "Historical", "Superseded"])
      assert.doesNotThrow(() =>
        checkPreflightSuites(fixture, {
          rows: [{ ...index.rows[0], section }],
        }),
      );
    unlinkSync(join(fixture, "scripts/test-runner.mjs"));
    assert.throws(
      () => checkPreflightSuites(fixture, index),
      /Preflight suites cannot be read from scripts\/test-runner.mjs/u,
    );
  },
);

await check(
  "configured historical dependencies refuse through parser, index and activation readers; an empty instance admits the same ids",
  () => {
    const repo = makeRepo("configured-history-readers");
    const source = (relation) =>
      typedHeader("WO-099", [
        dependency(
          "WO-020",
          relation,
          relation === "satisfied-by-release" ? { release: "v1.0.0" } : {},
        ),
      ]);
    write(
      repo,
      "dotln.config.json",
      JSON.stringify({ version: 1, historicalWorkOrders: ["WO-020"] }),
    );
    const path = authorityPath("WO-099");
    for (const relation of [
      "hard",
      "satisfied-by-release",
      "satisfied-by-close",
    ]) {
      write(repo, path, source(relation));
      const historicalIds = historicalDependencyIds(repo);
      assert.throws(
        () =>
          parseDependencies(source(relation), path, undefined, historicalIds),
        /historical id/,
      );
      assert.throws(
        () => parseHeader(source(relation), path, { historicalIds }),
        /historical id/,
      );
      assert.throws(() => readIndex(repo), /historical id/);
      assert.throws(
        () =>
          readDependencies(
            repo,
            { workOrderId: "WO-099", workOrderPath: path },
            { orders: new Map() },
            () => new Set(),
          ),
        /historical id/,
      );
    }
    write(repo, "dotln.config.json", JSON.stringify({ version: 1 }));
    const historicalIds = historicalDependencyIds(repo);
    assert.equal(historicalIds.size, 0);
    assert.equal(
      parseHeader(source("hard"), path, { historicalIds }).dependencies
        .entries[0].workOrderId,
      "WO-020",
    );
    assert.equal(
      readIndex(repo).rows.find((row) => row.id === "WO-099").dependencies
        .entries[0].workOrderId,
      "WO-020",
    );
    const historicalReader = {
      paths: ["dotln.config.json"],
      read: () => JSON.stringify({ version: 1 }),
    };
    assert.equal(
      historicalDependencyIdsAt(historicalReader).size,
      0,
      "old receipts do not acquire today's configured historical ids",
    );
  },
);

const {
  createWorkstreamIndexFixture,
  streamSnapshot,
  streamAuthority,
  streamDocument,
  streamSequence,
  fixtureCommit,
} = await import("./test-workstream-index-fixture.mjs");

await check("an unpinned repository line names the target alone", () => {
  const source = header("WO-301", "").replace(
    "**Depends on:**",
    "**Repository:** service\n**Depends on:**",
  );
  assert.deepEqual(parseHeader(source, authorityPath("WO-301")).repository, {
    id: "service",
  });
});

await check("a malformed repository line names both accepted forms", () => {
  const source = header("WO-301", "").replace(
    "**Depends on:**",
    "**Repository:** service @ abc\n**Depends on:**",
  );
  assert.throws(() => parseHeader(source, authorityPath("WO-301")), {
    message:
      /expected \*\*Repository:\*\* <id> or \*\*Repository:\*\* <id> @ <40-or-64-hex-base-commit>/u,
  });
});

for (const pinned of [true, false]) {
  for (const active of [false, true]) {
    const situation = `${pinned ? "pinned" : "unpinned"} ${active ? "active" : "open"}`;
    await check(`the board shows the base for ${situation} orders`, () => {
      const f = createWorkstreamIndexFixture(
        join(root, `board-${situation.replace(" ", "-")}`),
      );
      const id = "WO-301";
      const path = authorityPath(id);
      const config = JSON.parse(
        readFileSync(join(f.launchpad, "dotln.config.json"), "utf8"),
      );
      config.repositories.service.baseBranch = "delivery";
      write(f.launchpad, "dotln.config.json", JSON.stringify(config));
      runGit(f.service, ["branch", "delivery", f.serviceTip]);
      if (!pinned)
        write(
          f.launchpad,
          path,
          readFileSync(join(f.launchpad, path), "utf8").replace(
            ` @ ${f.serviceBase}`,
            "",
          ),
        );
      if (active)
        writeLog(f.launchpad, [
          {
            ...activation(id),
            repositoryId: "service",
            baseCommit: pinned ? f.serviceBase : f.serviceTip,
          },
        ]);
      const expected = pinned
        ? f.serviceBase
        : active
          ? f.serviceTip
          : "delivery";
      if (!pinned) {
        const previous = streamSnapshot(f.record()).workstreams[0].members.find(
          (row) => row.workOrderId === id,
        );
        assert.equal(previous.base, expected);
        assert.equal(previous.integration, "unknown");
        assert.equal(previous.stale, "unknown");
      }
      cli(f.launchpad, ["index"]);
      const member = streamSnapshot(f.record()).workstreams[0].members.find(
        (row) => row.workOrderId === id,
      );
      assert.equal(member.base, expected);
      assert.ok(f.readme().includes(`Repository: service @ ${expected}.`));
      const observations = JSON.parse(
        readFileSync(
          join(f.launchpad, "docs/control/workstream-observations.json"),
          "utf8",
        ),
      );
      assert.equal(
        observations.workstreams[0].members.find(
          (row) => row.workOrderId === id,
        ).base,
        pinned || active ? expected : "unknown",
      );
      cli(f.launchpad, ["index", "--check"]);
    });
  }
}

await check(
  "WO-080 members group with repository, base, phase, verdict, integration state and staleness",
  () => {
    const fixture = createWorkstreamIndexFixture(
      join(root, "workstream-columns"),
    );
    const page = fixture.readme();
    const [stream] = streamSnapshot(fixture.record()).workstreams;
    assert.deepEqual(stream.members, [
      {
        workOrderId: "WO-301",
        repository: "service",
        base: fixture.serviceBase,
        phase: "draft",
        verdict: "unknown",
        integration: "behind",
        stale: "yes",
        targetCommit: fixture.serviceTip,
      },
      ...["WO-302", "WO-303"].map((workOrderId) => ({
        workOrderId,
        repository: "client",
        base: fixture.clientBase,
        phase: "draft",
        verdict: "unknown",
        integration: "current",
        stale: "no",
        targetCommit: fixture.clientBase,
      })),
    ]);
    for (const physical of [
      root,
      fixture.launchpad,
      fixture.service,
      fixture.client,
      join(root, "target-worktrees"),
    ])
      assert.equal(page.includes(physical), false, physical);
    assert.equal((page.match(/^### WO-/gm) ?? []).length, 3);
    cli(fixture.launchpad, ["index", "--check"]);
    write(
      fixture.launchpad,
      "docs/workstreams/WS-001-fixture.md",
      streamDocument({
        id: stream.id,
        members: stream.members.map((member) => ({
          workOrderId: member.workOrderId,
          repositoryId: member.repository,
        })),
        edges: [
          { from: "WO-302", to: "WO-301", relation: "hard" },
          { relation: "hard", to: "WO-301", from: "WO-302" },
        ],
      }),
    );
    assert.match(
      cli(fixture.launchpad, ["index"], false),
      /invalid or duplicate dependency edge/,
    );
  },
);

await check(
  "WO-080 moved base stays stale beside a green sibling; unreadable target is unknown; --check passes with targets absent",
  () => {
    const fixture = createWorkstreamIndexFixture(
      join(root, "workstream-stale"),
    );
    const activated = activation("WO-302");
    activated.repositoryId = "client";
    activated.baseCommit = fixture.clientBase;
    const events = completed("WO-302");
    events[0] = activated;
    writeLog(fixture.launchpad, events);
    cli(fixture.launchpad, ["index"]);
    let members = streamSnapshot(fixture.record()).workstreams[0].members;
    assert.equal(members[0].stale, "yes");
    assert.equal(members[1].verdict, "pass");
    assert.equal(members[1].phase, "closed");
    // Moving target refs alone cannot invalidate a recorded index.
    write(fixture.client, "later.txt", "Later target change\n");
    fixtureCommit(fixture.client, "Later client");
    cli(fixture.launchpad, ["index", "--check"]);
    renameSync(fixture.client, `${fixture.client}-absent`);
    renameSync(fixture.service, `${fixture.service}-absent`);
    cli(fixture.launchpad, ["index", "--check"]);
    cli(fixture.launchpad, ["index"]);
    members = streamSnapshot(fixture.record()).workstreams[0].members;
    for (const member of members) {
      assert.equal(member.integration, "unknown");
      assert.equal(member.stale, "unknown");
      assert.equal(member.targetCommit, "unknown");
    }
    cli(fixture.launchpad, ["index", "--check"]);
  },
);

await check(
  "WO-276 criterion O2: a workstream document that carries a layout whose planned items have no order file passes the index and its check, and a member added to the marked block without an order file is refused as before",
  () => {
    const fixture = makeRepo("workstream-layout");
    runGit(fixture, ["symbolic-ref", "HEAD", "refs/heads/main"]);
    const id = "WO-301";
    write(fixture, authorityPath(id), streamAuthority(id, "WS-002"));
    write(fixture, planningPath, streamSequence([]));
    const block = {
      id: "WS-002",
      track: "separate",
      members: [{ workOrderId: id, repositoryId: "self" }],
      edges: [],
    };
    // The layout as the seeded page describes it: four parts in prose and a
    // plain table, its planned items lines of the document and nothing more.
    const layout = [
      "## Layout",
      "",
      "### What exists",
      "",
      "Prices are stored as integer cents with no currency.",
      "",
      "### What the initiative asks",
      "",
      "A customer can pay in euros or dollars.",
      "",
      "### The way there",
      "",
      "| Phase | Planned item | Depends on | Side by side with |",
      "| ----- | ------------ | ---------- | ----------------- |",
      "| 1 | Store a currency beside every stored amount | nothing | the rate source |",
      "| 1 | Choose one source of exchange rates | the unknown below | the stored column |",
      "| 2 | Invoices and refunds in the paid currency | both items of phase 1 | nothing |",
      "",
      "### What is unknown",
      "",
      "- Which rate source finance accepts: a research order would settle it.",
      "",
    ].join("\n");
    const withLayout = (members) =>
      streamDocument({ ...block, members }).replace(
        "<!-- dotln-workstream:start -->",
        `${layout}\n<!-- dotln-workstream:start -->`,
      );
    assert.notEqual(withLayout(block.members), streamDocument(block));
    // A workstream document that opens with a byte-order mark is the same
    // document: its marked block is read as it is without the mark.
    {
      const path = "docs/workstreams/WS-002-fixture.md";
      assert.deepEqual(
        parseWorkstreamDocument(
          `\uFEFF${streamDocument(block)}`,
          path,
          block.id,
        ),
        parseWorkstreamDocument(streamDocument(block), path, block.id),
      );
    }
    write(
      fixture,
      "docs/workstreams/WS-002-fixture.md",
      withLayout(block.members),
    );
    commit(fixture, "A workstream with a layout");
    cli(fixture, ["index"]);
    cli(fixture, ["index", "--check"]);
    // The three planned items are no orders: the index holds the one member.
    const page = readFileSync(
      join(fixture, "docs/work-orders/README.md"),
      "utf8",
    );
    assert.equal((page.match(/^### WO-/gm) ?? []).length, 1);
    assert.deepEqual(
      streamSnapshot(
        JSON.stringify(indexJson(fixture)),
      ).workstreams[0].members.map((member) => member.workOrderId),
      [id],
    );
    // A member of the marked block is an order: one with no order file is
    // refused, in the same words with a layout as without one.
    const stray = [
      ...block.members,
      { workOrderId: "WO-302", repositoryId: "self" },
    ];
    const refusal = (document) => {
      write(fixture, "docs/workstreams/WS-002-fixture.md", document);
      return cli(fixture, ["index"], false);
    };
    const refused = refusal(withLayout(stray));
    assert.match(refused, /WO-302/);
    assert.equal(
      refused,
      refusal(streamDocument({ ...block, members: stray })),
    );
  },
);

await check(
  "WO-080 a self member, a refused block entry and a separate track",
  () => {
    const fixture = makeRepo("workstream-self");
    runGit(fixture, ["symbolic-ref", "HEAD", "refs/heads/main"]);
    const id = "WO-301";
    const source = streamAuthority(id, "WS-002");
    write(fixture, authorityPath(id), source);
    write(fixture, planningPath, streamSequence([]));
    write(
      fixture,
      "docs/workstreams/WS-002-fixture.md",
      streamDocument({
        id: "WS-002",
        track: "separate",
        members: [{ workOrderId: id, repositoryId: "self" }],
        edges: [],
      }),
    );
    commit(fixture, "Self member");
    const base = runGit(fixture, ["rev-parse", "HEAD"]);
    cli(fixture, ["index"]);
    let page = readFileSync(
      join(fixture, "docs/work-orders/README.md"),
      "utf8",
    );
    assert.deepEqual(
      streamSnapshot(JSON.stringify(indexJson(fixture))).workstreams[0]
        .members[0],
      {
        workOrderId: id,
        repository: "self",
        base,
        phase: "draft",
        verdict: "unknown",
        integration: "current",
        stale: "no",
        targetCommit: base,
      },
    );
    assert.match(page, /### WS-002/);
    assert.doesNotMatch(
      page.split("## Proposed order")[1].split("## Workstreams")[0],
      /\[WO-301\]/,
    );
    cli(fixture, ["index", "--check"]);
    runGit(fixture, ["switch", "-qc", "chore/index-refresh"]);
    write(
      fixture,
      "unrelated.txt",
      "A branch commit does not move the self member.\n",
    );
    commit(fixture, "Unrelated branch commit");
    cli(fixture, ["index"]);
    const refreshed = streamSnapshot(JSON.stringify(indexJson(fixture)))
      .workstreams[0].members[0];
    assert.equal(refreshed.base, base);
    assert.equal(refreshed.targetCommit, base);
    assert.equal(refreshed.integration, "current");
    assert.equal(refreshed.stale, "no");
    cli(fixture, ["index", "--check"]);
    write(fixture, planningPath, streamSequence([id]));
    cli(fixture, ["index"]);
    page = readFileSync(join(fixture, "docs/work-orders/README.md"), "utf8");
    assert.doesNotMatch(
      page.split("## Proposed order")[1].split("## Workstreams")[0],
      /\[WO-301\]/,
    );
    cli(fixture, ["index", "--check"]);
    write(
      fixture,
      authorityPath(id),
      source.replace("**Workstream:** WS-002\n", ""),
    );
    assert.match(
      cli(fixture, ["index"], false),
      /WO-301 must declare \*\*Workstream:\*\* WS-002/,
    );
    for (const field of [
      "**Workstream:** bad",
      "**Workstream:** WS-002\n**Workstream:** WS-003",
    ]) {
      assert.throws(
        () =>
          parseHeader(
            source.replace("**Workstream:** WS-002", field),
            "fixture",
          ),
        /Workstream/,
      );
    }
  },
);

await check(
  "closed workstream members may lack the field while open and contradictory membership still refuses",
  () => {
    const fixture = makeRepo("closed-workstream-field");
    runGit(fixture, ["symbolic-ref", "HEAD", "refs/heads/main"]);
    const id = "WO-301",
      declared = streamAuthority(id, "WS-001");
    write(
      fixture,
      authorityPath(id),
      declared.replace("**Workstream:** WS-001\n", ""),
    );
    write(fixture, planningPath, streamSequence([]));
    writeLog(fixture, completed(id));
    const document = "docs/workstreams/WS-001-fixture.md";
    const stream = {
      id: "WS-001",
      members: [{ workOrderId: id, repositoryId: "self" }],
      edges: [],
    };
    write(fixture, document, streamDocument(stream));
    commit(fixture, "Closed member without a later field");
    const output = cli(fixture, ["index"]);
    assert.equal(
      (
        output.match(/Advisory:.*closed WO-301.*\*\*Workstream:\*\* WS-001/g) ??
        []
      ).length,
      1,
    );
    const member = streamSnapshot(JSON.stringify(indexJson(fixture)))
      .workstreams[0].members[0];
    assert.equal(member.phase, "closed");
    assert.equal(member.integration, "current");
    assert.equal(member.stale, "no");
    cli(fixture, ["index", "--check"]);
    assert.equal(
      readFileSync(join(fixture, authorityPath(id)), "utf8"),
      declared.replace("**Workstream:** WS-001\n", ""),
    );
    writeLog(fixture, [activation(id)]);
    assert.match(
      cli(fixture, ["index"], false),
      /WO-301 must declare \*\*Workstream:\*\* WS-001/,
    );
    writeLog(fixture, completed(id));
    write(fixture, authorityPath(id), declared.replace("WS-001", "WS-002"));
    assert.match(cli(fixture, ["index"], false), /WO-301 must declare/);
    write(fixture, authorityPath(id), declared);
    unlinkSync(join(fixture, document));
    assert.match(
      cli(fixture, ["index"], false),
      /\*\*Workstream:\*\* WS-001 has no workstream document/,
    );
    write(fixture, document, streamDocument({ ...stream, members: [] }));
    assert.match(
      cli(fixture, ["index"], false),
      /WO-301 declares.*absent from members/,
    );
    write(
      fixture,
      authorityPath(id),
      declared.replace("**Workstream:** WS-001\n", ""),
    );
    write(fixture, document, streamDocument(stream));
    write(
      fixture,
      "docs/workstreams/WS-002-fixture.md",
      streamDocument({ ...stream, id: "WS-002" }),
    );
    assert.match(
      cli(fixture, ["index"], false),
      /WO-301 is already a member of WS-001/,
    );
  },
);

check(
  "WO-257 criterion 8: the index shows an executor-unmet criterion by its later judgment with the executor's ordinal beside it, and as the current state only while no later judgment exists",
  () => {
    const repo = makeRepo("criteria-status");
    write(
      repo,
      authorityPath("WO-030"),
      `${header("WO-030", "(v1.0.0)")}\n**Acceptance criteria (all required)**\n\n1. First.\n2. Second.\n3. Third.\n4. Fourth.\n\n**Non-goals:** None.\n`,
    );
    const human = {
      harness: "human",
      harnessVersion: "not-applicable",
      model: "human",
      effort: "unknown",
      source: "operator-attested",
    };
    const captured = {
      capture: "docs/intake/notes/operator.md",
      captureHash: `sha256:${"a".repeat(64)}`,
      actor: human,
    };
    const handoff = [
      activation("WO-030"),
      {
        type: "ImplementationReady",
        workOrderId: "WO-030",
        unmetCriteria: ["1", "2", "3"],
      },
    ];
    writeLog(repo, handoff);
    // No later judgment yet: the executor's record is the current state.
    assert.match(
      renderIndex(readIndex(repo)),
      /^- Unmet criteria: 1, 2, 3 \(recorded unmet by the executor at ordinal 2\)\.$/mu,
    );
    const judged = [
      ...handoff,
      {
        type: "CriterionWaived",
        workOrderId: "WO-030",
        criterionId: "2",
        reason: "accepted deviation",
        ...captured,
      },
      {
        type: "CriterionDefectRecorded",
        workOrderId: "WO-030",
        criterionId: "3",
        criterionHash: `sha256:${"c".repeat(64)}`,
        class: "bookkeeping",
        evidence: "a count as its subject",
        actor: human,
      },
      {
        type: "VerificationRequested",
        workOrderId: "WO-030",
        verificationId: "VER-001",
        reportPath: "docs/verifications/WO-030/VER-001.md",
      },
      {
        type: "VerificationCompleted",
        workOrderId: "WO-030",
        verificationId: "VER-001",
        reportPath: "docs/verifications/WO-030/VER-001.md",
        verdict: "pass",
      },
      {
        type: "FinalReviewRequested",
        workOrderId: "WO-030",
        finalReviewId: "FINAL-001",
        reportPath: "docs/final-reviews/WO-030/FINAL-001.md",
      },
      {
        type: "FinalReviewCompleted",
        workOrderId: "WO-030",
        finalReviewId: "FINAL-001",
        reportPath: "docs/final-reviews/WO-030/FINAL-001.md",
        verdict: "pass",
      },
    ];
    writeLog(repo, judged);
    const projection = readIndex(repo);
    assert.equal(
      projection.rows.find((row) => row.id === "WO-030").phase,
      "closed",
    );
    // Closed and passing: each criterion by its later judgment, the
    // executor's ordinal beside it, so the accepted unmet history stays.
    const history = renderHistory(projection);
    assert.match(
      history,
      /^- Criteria: 1 met by VER-001 \(executor: unmet at handoff, ordinal 2\); 2 unmet, waived by ordinal 3 \(executor: unmet at handoff, ordinal 2\); 3 defective \(bookkeeping\) by ordinal 4 \(executor: unmet at handoff, ordinal 2\)\.$/mu,
    );
    assert.doesNotMatch(history, /Unmet criteria:/u);

    // A failed final review and a repair dispatch do not erase the later
    // verification. A new handoff does require a new judgment, even if it
    // lists the same criterion the earlier verification met.
    const failed = judged.map((event) =>
      event.type === "FinalReviewCompleted"
        ? { ...event, verdict: "fail" }
        : event,
    );
    const repair = { type: "RepairRequested", workOrderId: "WO-030" };
    for (const events of [failed, [...failed, repair]]) {
      writeLog(repo, events);
      const current = readIndex(repo);
      assert.equal(
        current.rows.find((row) => row.id === "WO-030").state
          .latestVerificationOrdinal,
        6,
      );
      assert.match(
        renderIndex(current),
        /Criteria: 1 met by VER-001 \(executor: unmet at handoff, ordinal 2\)/u,
      );
    }
    const nextHandoff = [
      ...failed,
      repair,
      {
        type: "RepairCompleted",
        workOrderId: "WO-030",
        unmetCriteria: ["1"],
      },
    ];
    writeLog(repo, nextHandoff);
    assert.match(
      renderIndex(readIndex(repo)),
      /Unmet criteria: 1 \(recorded unmet by the executor at ordinal 10\)/u,
    );
    const request = {
      type: "VerificationRequested",
      workOrderId: "WO-030",
      verificationId: "VER-002",
      reportPath: "docs/verifications/WO-030/VER-002.md",
    };
    writeLog(repo, [...nextHandoff, request]);
    assert.equal(
      readIndex(repo).rows.find((row) => row.id === "WO-030").state
        .latestVerificationOrdinal,
      undefined,
    );
    assert.match(
      renderIndex(readIndex(repo)),
      /Unmet criteria: 1 \(recorded unmet by the executor at ordinal 10\)/u,
    );
    writeLog(repo, [
      ...nextHandoff,
      request,
      {
        ...request,
        type: "VerificationCompleted",
        verdict: "pass",
      },
    ]);
    assert.match(
      renderIndex(readIndex(repo)),
      /Criteria: 1 met by VER-002 \(executor: unmet at handoff, ordinal 10\)/u,
    );
  },
);

await check(
  "WO-276 criterion R1: in a kit root the cards of orders numbered as core's delivery-gated ones carry no delivery line and an order titled as core's ledger exemption owes the ledger like any other; in core's own root each is as before",
  () => {
    const withLedger = (id) =>
      `${header(id, "unassigned")}\n**Acceptance criteria**\n\n1. Add a ledger entry.\n\n**Non-goals:** Elsewhere.\n`;
    // The same five orders in a root that is core's own and in a kit root.
    const indexed = (name, kit) => {
      const fixture = makeRepo(name);
      if (kit) write(fixture, "KIT-MANIFEST.json", "{}\n");
      for (const id of ["WO-112", "WO-118", "WO-120"])
        write(fixture, authorityPath(id), header(id, "unassigned"));
      for (const id of ["WO-126", "WO-127"])
        write(fixture, authorityPath(id), withLedger(id));
      write(
        fixture,
        planningPath,
        sequenceSource([
          ["WO-112", "Numbered as a gated order"],
          ["WO-118", "Numbered as the other"],
          ["WO-120", "Any other order"],
          ["WO-126", "Titled as the exemption"],
          ["WO-127", "Any other order with the duty"],
        ]),
      );
      const index = readIndex(fixture);
      return {
        rows: new Map(index.rows.map((row) => [row.id, row])),
        page: renderIndex(index),
      };
    };
    const delivery = /require-deliverable-ready/gu;

    const core = indexed("r1-core-root", false);
    assert.deepEqual(
      ["WO-112", "WO-118", "WO-120"].map(
        (id) => core.rows.get(id).deliveryGated,
      ),
      [true, true, false],
    );
    assert.equal(core.page.match(delivery)?.length, 2);
    assert.equal(core.rows.get("WO-126").ledgerSubstitution, false);
    assert.equal(core.rows.get("WO-127").ledgerSubstitution, true);

    const kit = indexed("r1-kit-root", true);
    assert.deepEqual(
      ["WO-112", "WO-118", "WO-120"].map(
        (id) => kit.rows.get(id).deliveryGated,
      ),
      [false, false, false],
    );
    assert.equal(kit.page.match(delivery), null);
    assert.equal(kit.rows.get("WO-126").ledgerSubstitution, true);
    assert.equal(kit.rows.get("WO-127").ledgerSubstitution, true);
    // A reader that is not told which root it reads compares no number.
    assert.equal(
      parseHeader(withLedger("WO-126"), authorityPath("WO-126"))
        .ledgerSubstitution,
      true,
    );
    assert.equal(
      parseHeader(withLedger("WO-126"), authorityPath("WO-126"), {
        core: true,
      }).ledgerSubstitution,
      false,
    );
  },
);

await check(
  "WO-276 criterion R2: withdrawing a never-activated order of a registered repository records the repository its file declares, so the index reads it as it reads a launchpad order's withdrawal; a first-event withdrawal that carries no repository or a malformed one is refused by name",
  () => {
    const target = makeRepo("withdrawn-unactivated-target");
    cpSync(join(scriptRoot, "resume.mjs"), join(target, "scripts/resume.mjs"));
    const baseCommit = "c".repeat(40);
    const ofTarget = header("WO-041", "unassigned").replace(
      "**Depends on:** nothing",
      `**Repository:** target @ ${baseCommit}\n**Depends on:** nothing`,
    );
    write(target, authorityPath("WO-040"), header("WO-040", "unassigned"));
    write(target, authorityPath("WO-041"), ofTarget);
    write(target, authorityPath("WO-042"), header("WO-042", "unassigned"));
    write(target, planningPath, sequenceSource([["WO-042", "Still open"]]));
    // The operator's capture is ignored intake, as the command requires.
    const words = "Operator: set both orders aside before they begin.\n";
    write(target, ".gitignore", "/docs/intake/\n");
    write(target, "docs/intake/notes/abandon.md", words);
    commit(target, "two filed orders, neither activated");
    const before = readIndex(target, []);
    assert.deepEqual(
      ["WO-040", "WO-041"].map(
        (id) => before.rows.find((row) => row.id === id).phase,
      ),
      ["draft", "draft"],
    );
    const withdraw = (id) => {
      const result = spawnSync(
        process.execPath,
        [
          join(target, "scripts/resume.mjs"),
          "withdraw",
          "--work-order",
          id,
          "--disposition",
          "abandoned",
          "--reason",
          "set aside before it began",
          "--capture",
          "docs/intake/notes/abandon.md",
          "--capture-hash",
          `sha256:${createHash("sha256").update(words).digest("hex")}`,
          "--harness",
          "human",
          "--harness-version",
          "not-applicable",
          "--model",
          "human",
          "--effort",
          "unknown",
          "--source",
          "operator-attested",
        ],
        { cwd: target, encoding: "utf8" },
      );
      assert.equal(result.status, 0, result.stdout + result.stderr);
      const rows = readFileSync(
        join(target, `docs/control/orders/${id}.jsonl`),
        "utf8",
      )
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line));
      assert.equal(rows.length, 1, id);
      assert.equal(rows[0].type, "WorkOrderWithdrawn", id);
      return rows[0];
    };
    // The launchpad order's event names no repository; the target order's
    // names the one its file declares, id and base commit.
    const launchpad = withdraw("WO-040");
    assert.deepEqual(
      [launchpad.repositoryId, launchpad.baseCommit],
      [undefined, undefined],
    );
    const registered = withdraw("WO-041");
    assert.deepEqual(
      [registered.repositoryId, registered.baseCommit],
      ["target", baseCommit],
    );
    const projection = readIndex(target, []);
    const byId = new Map(projection.rows.map((row) => [row.id, row]));
    for (const id of ["WO-040", "WO-041"]) {
      assert.equal(byId.get(id).section, "Withdrawn", id);
      assert.equal(byId.get(id).phase, "withdrawn", id);
    }
    assert.deepEqual(byId.get("WO-041").repository, {
      id: "target",
      baseCommit,
    });
    cli(target, ["index"]);
    assert.match(cli(target, ["index", "--check"]), /is current/u);
    // The identity is held as an activation's is: a file whose declaration
    // moves away from the recorded one is refused by the index.
    write(
      target,
      authorityPath("WO-041"),
      ofTarget.replace(baseCommit, "d".repeat(40)),
    );
    assert.throws(
      () => readIndex(target, []),
      /WO-041: control repository identity differs/u,
    );
    write(target, authorityPath("WO-041"), ofTarget);
    // An id-only withdrawal is valid for an unpinned file. This file pins a
    // commit, so omitting it makes the record disagree with the authority.
    const segment = "docs/control/orders/WO-041.jsonl";
    const { repositoryId: _id, baseCommit: _base, ...bare } = registered;
    write(target, segment, `${JSON.stringify(bare)}\n`);
    assert.throws(
      () => readIndex(target, []),
      /WO-041: control repository identity differs/u,
    );
    write(
      target,
      segment,
      `${JSON.stringify({ ...bare, repositoryId: "target" })}\n`,
    );
    assert.throws(
      () => readIndex(target, []),
      /WO-041: control repository identity differs/u,
    );
    for (const identity of [
      { baseCommit },
      { repositoryId: "self", baseCommit },
      { repositoryId: "target", baseCommit: "main" },
    ]) {
      write(target, segment, `${JSON.stringify({ ...bare, ...identity })}\n`);
      assert.throws(
        () => readIndex(target, []),
        /invalid registered repository identity at line 1/u,
        JSON.stringify(identity),
      );
    }
    write(target, segment, `${JSON.stringify(registered)}\n`);
    assert.equal(
      readIndex(target, []).rows.find((row) => row.id === "WO-041").phase,
      "withdrawn",
    );
  },
);

await check(
  "WO-276 criterion R2: an order whose first event is its withdrawal is listed as withdrawn, the sequence lets it go, and the index check passes with it absent from the sequence",
  () => {
    const target = makeRepo("withdrawn-unactivated");
    const human = {
      harness: "human",
      harnessVersion: "not-applicable",
      model: "human",
      effort: "unknown",
      source: "operator-attested",
    };
    const withdrawal = (id) => ({
      schemaVersion: 1,
      type: "WorkOrderWithdrawn",
      workOrderId: id,
      workOrderPath: authorityPath(id),
      disposition: "abandoned",
      reason: "set aside before it began",
      orderHash: `sha256:${"c".repeat(64)}`,
      capture: "docs/intake/notes/operator.md",
      captureHash: `sha256:${"a".repeat(64)}`,
      actor: human,
    });
    for (const id of ["WO-030", "WO-031", "WO-032"])
      write(target, authorityPath(id), header(id, "unassigned"));
    // One open order in the sequence; the two withdrawn before any
    // activation are absent from it, one in the legacy log and one in a
    // segment of its own.
    write(target, planningPath, sequenceSource([["WO-032", "Still open"]]));
    write(
      target,
      "docs/control/resume.jsonl",
      `${JSON.stringify(withdrawal("WO-030"))}\n`,
    );
    write(
      target,
      "docs/control/orders/WO-031.jsonl",
      `${JSON.stringify(withdrawal("WO-031"))}\n`,
    );
    const projection = readIndex(target, []);
    const byId = new Map(projection.rows.map((row) => [row.id, row]));
    for (const id of ["WO-030", "WO-031"]) {
      assert.equal(byId.get(id).section, "Withdrawn", id);
      assert.equal(byId.get(id).phase, "withdrawn", id);
    }
    assert.equal(byId.get("WO-032").section, "Open");
    const history = renderHistory(projection);
    const withdrawn = history.split("## Withdrawn\n")[1].split(/\n## /)[0];
    for (const id of ["WO-030", "WO-031"]) {
      assert.match(withdrawn, new RegExp(`### ${id}`, "u"));
      assert.doesNotMatch(
        renderIndex(projection),
        new RegExp(`### ${id}`, "u"),
      );
    }
    assert.match(
      withdrawn,
      /- Withdrawal: abandoned at ordinal 1 — set aside before it began\./u,
    );
    // The pages are written and the check passes with neither in the
    // sequence.
    cli(target, ["index"]);
    assert.match(cli(target, ["index", "--check"]), /is current/u);
    // An order filed and neither activated nor withdrawn still owes a place.
    write(target, authorityPath("WO-033"), header("WO-033", "unassigned"));
    assert.notEqual(
      spawnSync(
        process.execPath,
        [join(target, "scripts/work-orders.mjs"), "index", "--check"],
        { cwd: target, encoding: "utf8" },
      ).status,
      0,
    );
    // A segment that opens with any other event is still refused.
    write(
      target,
      "docs/control/orders/WO-033.jsonl",
      `${JSON.stringify({ schemaVersion: 1, type: "ImplementationReady", workOrderId: "WO-033" })}\n`,
    );
    assert.throws(
      () => readIndex(target, []),
      /WO-033\.jsonl: expected activation at ordinal 1/u,
    );
    // So is one that opens with a withdrawal naming no file, in the same
    // words, and one whose file is not a plain path under the root.
    const { workOrderPath: _file, ...unnamed } = withdrawal("WO-033");
    const segment = "docs/control/orders/WO-033.jsonl";
    write(target, segment, `${JSON.stringify(unnamed)}\n`);
    assert.throws(
      () => readIndex(target, []),
      /WO-033\.jsonl: expected activation at ordinal 1/u,
    );
    for (const outside of ["/outside.md", "docs/../outside.md", "", null]) {
      write(
        target,
        segment,
        `${JSON.stringify({ ...unnamed, workOrderPath: outside })}\n`,
      );
      assert.throws(
        () => readIndex(target, []),
        /WO-033\.jsonl: invalid WorkOrderWithdrawn workOrderPath at ordinal 1/u,
        String(outside),
      );
    }
    rmSync(join(target, segment));
    // Rows written by hand into the legacy log before such a withdrawal
    // existed fold as they did: a first-event withdrawal that names no file,
    // or none that is a plain path, leaves its order unknown to the log, and
    // the path on a withdrawal that follows an activation is not read.
    write(
      target,
      "docs/control/resume.jsonl",
      [
        withdrawal("WO-030"),
        unnamed,
        ...["/outside.md", "../outside.md", null].map((workOrderPath, at) => ({
          ...withdrawal(`WO-03${at + 4}`),
          workOrderPath,
        })),
        activation("WO-032"),
        { ...withdrawal("WO-032"), workOrderPath: "/outside.md" },
      ]
        .map((event) => JSON.stringify(event))
        .join("\n") + "\n",
    );
    const folded = new Map(
      readIndex(target, []).rows.map((row) => [row.id, row]),
    );
    assert.equal(folded.get("WO-030").phase, "withdrawn");
    assert.equal(folded.get("WO-032").phase, "withdrawn");
    assert.notEqual(folded.get("WO-033").phase, "withdrawn");
    for (const id of ["WO-034", "WO-035", "WO-036"])
      assert.equal(folded.has(id), false, id);
  },
);
