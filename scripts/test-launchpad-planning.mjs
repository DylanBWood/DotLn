import {
  excludeFixtureOwnership,
  createFixtureRoot,
  removeTemporaryPath as rmSync,
} from "./lib/temporary-roots.mjs";
// Exercise the planning command surface in one real export, using only
// synthetic planning judgments and the fake entropy transport.
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { TEST_FIXTURE_TREES, TEST_SUPPORT_FILES } from "./launchpad.mjs";
import {
  installTargetPublicationFixture,
  publicationVocabulary,
  publicationGrant,
} from "./test-target-publication-fixture.mjs";
import { markdownLinks } from "./docs-check.mjs";
import { PHASE_RESULT_KINDS } from "./lib/phase-result.mjs";
import { phaseRecordFixture } from "./lib/phase-result-fixture.mjs";

const repository = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const env = {
  ...process.env,
  // plan start applies the owned-root prune; the export's prune stays within
  // its own repository, as the gate scopes its product children, whatever
  // scope this run inherits.
  DOTLN_PRUNE_SCOPE: "repository",
  CODEX_THREAD_ID: "",
  COPILOT_AGENT_SESSION_ID: "",
  COPILOT_PROJECT_DIR: "",
  CLAUDE_EFFORT: "",
  CLAUDE_CODE_SESSION_ID: "",
  CLAUDE_SESSION_ID: "",
  DOTLN_LAUNCHPAD: "",
  DOTLN_BEACON_KEY_FILE: "",
  DOTLN_ENTROPY_FIXTURE: "1",
  npm_config_update_notifier: "false",
};
for (const key of [
  "GIT_DIR",
  "GIT_WORK_TREE",
  "GIT_INDEX_FILE",
  "GIT_COMMON_DIR",
  "GIT_PREFIX",
])
  delete env[key];
const run = (cwd, file, args, environment = env) =>
  spawnSync(file, args, {
    cwd,
    env: environment,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
const ok = (result, label) => {
  assert.equal(
    result.status,
    0,
    `${label}: ${result.stdout}\n${result.stderr}`,
  );
  return result;
};
const git = (cwd, args) =>
  ok(run(cwd, "git", args), `git ${args.join(" ")}`).stdout.trim();
const write = (root, path, value) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(
    join(root, path),
    typeof value === "string" ? value : `${JSON.stringify(value, null, 2)}\n`,
  );
};
const configure = (root) => {
  for (const [key, value] of [
    ["user.name", "Fixture Operator"],
    ["user.email", "fixture@example.invalid"],
    ["maintenance.auto", "false"],
    ["commit.gpgsign", "false"],
  ])
    git(root, ["config", key, value]);
};
const commit = (root, message) => {
  git(root, ["add", "."]);
  git(root, [
    "-c",
    "maintenance.auto=false",
    "commit",
    "--allow-empty",
    "--signoff",
    "-qm",
    message,
  ]);
};
const parse = (result) => {
  try {
    return JSON.parse(result.stdout);
  } catch {
    return null;
  }
};
// The export inputs of this checkout, copied into a scratch core.
const copyCoreSource = (source) => {
  const copy = (path) => {
    mkdirSync(dirname(join(source, path)), { recursive: true });
    cpSync(join(repository, path), join(source, path), { recursive: true });
  };
  for (const path of [
    "scripts",
    "packages/beacons",
    "packages/console/uifa-board-v1.schema.json",
    "packages/console/runtime-status-v1.schema.json",
    ...TEST_FIXTURE_TREES,
    ...TEST_SUPPORT_FILES,
    "package.json",
    "package-lock.json",
    "tsconfig.json",
    "LICENSE",
    "LICENSE-docs",
    "NOTICE",
    "THIRD_PARTY_NOTICES",
    ".gitignore",
    "docs/product/07-execution-guide.md",
    "docs/product/operator-reference.md",
    "docs/product/08-publication-compiler.md",
    "docs/product/14-how-work-runs.md",
    "docs/PLAYBOOK.md",
    "docs/KIT.md",
    "docs/OPERATOR.md",
    "docs/publication/implementation-overlay-template.md",
    "docs/releases/tag-manifest.template.json",
    "docs/LEGAL.md",
  ])
    copy(path);
  for (const { path } of JSON.parse(
    readFileSync(join(repository, "tsconfig.json"), "utf8"),
  ).references)
    for (const entry of ["package.json", "tsconfig.json", "src", "test"])
      if (existsSync(join(repository, path, entry)))
        copy(`${path.replace(/^\.\//u, "")}/${entry}`);
};
// Share this checkout's installed dependencies, and link each workspace
// package to the root's own copy, as an install would.
const linkDependencies = (root) => {
  mkdirSync(join(root, "node_modules/@dotln"), { recursive: true });
  for (const entry of readdirSync(join(repository, "node_modules")))
    if (
      ![".bin", "@dotln"].includes(entry) &&
      !existsSync(join(root, "node_modules", entry))
    )
      symlinkSync(
        join(repository, "node_modules", entry),
        join(root, "node_modules", entry),
      );
  for (const name of readdirSync(join(root, "packages")))
    if (
      existsSync(join(root, "packages", name, "package.json")) &&
      !existsSync(join(root, "node_modules/@dotln", name))
    )
      symlinkSync(
        `../../packages/${name}`,
        join(root, "node_modules/@dotln", name),
      );
};
const actor = {
  harness: "human",
  harnessVersion: "not-applicable",
  model: "human",
  effort: "unknown",
  source: "operator-attested",
};
const actorArgs = Object.entries(actor).flatMap(([key, value]) => [
  `--${key === "harnessVersion" ? "harness-version" : key}`,
  value,
]);
const report = "# Synthetic fixture report\n\nA person reads this report.\n";
// The record a role ends its phase with, written before the completion
// `args` names with the root's own lifecycle command; any other command
// has no record. `choices` are the case's own for that record.
const phaseRecord = (root, environment, args, choices = {}) => {
  if (Object.hasOwn(PHASE_RESULT_KINDS, args[0]))
    phaseRecordFixture(args, {
      resume: join(root, "scripts/resume.mjs"),
      cwd: root,
      env: environment,
      choices,
    });
};
// What the first order's executor records in these fixtures, where no
// inspection ran: each of its five criteria unmet.
const firstOrderUnmet = {
  criteria: Object.fromEntries(
    [1, 2, 3, 4, 5].map((id) => [
      id,
      { judgment: "unmet", evidence: ["Synthetic fixture."] },
    ]),
  ),
};
// The report v0.81.0's own scripts completed a verification on: they read
// its attestation and cost lines, and its executor's ledger of lines.
const legacyReport = `# Synthetic fixture report\n\n**Actor attestation:** ${JSON.stringify(actor)}\n\n**Process cost:** unknown; cause no-session\n`;
const firstOrderPath = "docs/work-orders/WO-001-environment-truth.md";
// The records a verified WO-001 leaves uncommitted on an instance's main.
const firstOrderRecords = [
  "docs/control/orders/WO-001.jsonl",
  "docs/evidence/WO-001/handoff.md",
  "docs/evidence/WO-001/decisions.md",
  "docs/verifications/WO-001/VER-001.md",
  "docs/discovery/environment.md",
  "docs/discovery/environment.json",
];
// Activate WO-001 and record it verified with the root's own resume script,
// that of v0.81.0, in the forms it read.
const verifyFirstOrder = (root, resume) => {
  resume(root, "activate", "WO-001", firstOrderPath);
  write(
    root,
    "docs/evidence/WO-001/handoff.md",
    `# Fixture handoff\n\n${[1, 2, 3, 4, 5].map((id) => `**Criterion ${id}:** unmet — synthetic fixture.`).join("\n")}\n\nself-review: found 0; fixed 0; recorded 0\n`,
  );
  write(
    root,
    "docs/evidence/WO-001/decisions.md",
    "# Decisions\n\n## WO-001-D001 — Preserve observations\n\n```json\n" +
      JSON.stringify({
        id: "WO-001-D001",
        date: "2026-10-14",
        dispatch: "synthetic fixture",
        decision: "Preserve synthetic environment observations.",
        evidence: ["Synthetic fixture observation."],
        rejected: [],
        reopenWhen: "The fixture changes.",
      }) +
      "\n```\n",
  );
  write(
    root,
    "docs/discovery/environment.md",
    "# Environment\n\nSynthetic fixture observation.\n",
  );
  write(root, "docs/discovery/environment.json", { fixture: true });
  resume(root, "implementation-ready", ...actorArgs);
  resume(root, "verify");
  write(root, "docs/verifications/WO-001/VER-001.md", legacyReport);
  resume(root, "verification-result", "pass", ...actorArgs);
  return new Map(
    firstOrderRecords.map((path) => [path, readFileSync(join(root, path))]),
  );
};

test("planning and release-close reads run in a fresh exported instance", async (t) => {
  const scratch = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-planning-kit-")),
  );
  const source = join(scratch, "source");
  let kit = join(scratch, "kit");
  const rows = [];
  const baseEnvironment = { ...env };
  try {
    mkdirSync(source);
    copyCoreSource(source);
    write(
      source,
      "docs/control/local/terms.txt",
      `${["Term", "Forbidden", "Planning", "Synthetic"].reverse().join("")}\n`,
    );
    git(source, ["init", "-q", "-b", "main"]);
    excludeFixtureOwnership(source);
    configure(source);
    git(source, [
      "remote",
      "add",
      "origin",
      "https://example.invalid/fixture/core.git",
    ]);
    const currentSeeds = new Map(
      ["README.client.md", "first-order.template.md"].map((name) => [
        name,
        readFileSync(join(source, "scripts/kit", name)),
      ]),
    );
    const legacyHashes = {
      "README.client.md":
        "178aa4ccf962416db20d8d8923985131cffc0d2ff7213ece3b1393434fa10895",
      "first-order.template.md":
        "5768a933422679e1de0e2840466ad9dc4ae1649b27d7755f96d641d7b26e2ea0",
    };
    // Freeze the exact old seed blobs while keeping the exercised runtime at
    // this repair's source. No historical runtime compatibility is claimed.
    for (const name of currentSeeds.keys()) {
      const bytes = readFileSync(
        join(repository, "scripts/fixtures/legacy-v0.81.0", name),
      );
      assert.equal(
        createHash("sha256").update(bytes).digest("hex"),
        legacyHashes[name],
      );
      writeFileSync(join(source, "scripts/kit", name), bytes);
    }
    commit(source, "bounded planning kit source");
    linkDependencies(source);
    ok(
      run(source, process.execPath, ["scripts/launchpad.mjs", "export", kit]),
      "export",
    );
    configure(kit);
    // A fresh export is Claude-only; a Codex session's granted scratch roots
    // come from the Codex profile, so this instance elects Codex, as one a
    // Codex session runs in does (WO-258-D031).
    const kitConfig = JSON.parse(
      readFileSync(join(kit, "dotln.config.json"), "utf8"),
    );
    writeFileSync(
      join(kit, "dotln.config.json"),
      `${JSON.stringify({ ...kitConfig, features: { ...kitConfig.features, "host-codex": true } }, null, 2)}\n`,
    );
    ok(
      run(kit, process.execPath, ["scripts/harness.mjs", "emit"]),
      "emit with Codex elected",
    );
    const historical = ok(
      run(kit, process.execPath, [
        "--input-type=module",
        "-e",
        "import { historicalDependencyIds } from './scripts/lib/dependencies.mjs'; console.log(JSON.stringify([...historicalDependencyIds(process.cwd())]));",
      ]),
      "instance historical ids",
    );
    assert.deepEqual(JSON.parse(historical.stdout), []);
    commit(kit, "exported instance");
    ok(
      run(kit, "npm", [
        "ci",
        "--offline",
        "--no-audit",
        "--no-fund",
        "--loglevel=error",
      ]),
      "offline install",
    );
    await t.test(
      "instance Preflight refuses a core-only suite that the same core order admits",
      () => {
        const orderPath = "docs/work-orders/WO-901-preflight-fixture.md";
        const order =
          "# WO-901 — Preflight fixture (version assigned at activation)\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n\n**Preflight:** `npm test -- --only harness-fixtures`.\n\n**Objective:** Resolve this checkout's suite.\n";
        const pages = [
          "docs/work-orders/README.md",
          "docs/work-orders/HISTORY.md",
          "docs/control/release-history.json",
          "docs/control/workstream-observations.json",
          "docs/planning/sequence.md",
        ];
        const previous = new Map(
          pages.map((name) => [
            name,
            existsSync(join(kit, name)) ? readFileSync(join(kit, name)) : null,
          ]),
        );
        try {
          write(source, orderPath, order);
          write(
            source,
            "docs/planning/sequence.md",
            "# Sequence\n\n<!-- dotln-work-order-sequence:start -->\n- WO-901 — Preflight fixture\n<!-- dotln-work-order-sequence:end -->\n",
          );
          ok(
            run(source, process.execPath, ["scripts/work-orders.mjs", "index"]),
            "core Preflight index",
          );
          ok(
            run(source, process.execPath, [
              "scripts/work-orders.mjs",
              "index",
              "--check",
            ]),
            "core Preflight check",
          );
          write(kit, orderPath, order);
          write(
            kit,
            "docs/planning/sequence.md",
            "# Sequence\n\n<!-- dotln-work-order-sequence:start -->\n- WO-001 — First fixture order\n\n- WO-901 — Preflight fixture\n<!-- dotln-work-order-sequence:end -->\n",
          );
          ok(
            run(kit, process.execPath, ["scripts/work-orders.mjs", "index"]),
            "instance Preflight index",
          );
          const refused = run(kit, process.execPath, [
            "scripts/work-orders.mjs",
            "index",
            "--check",
          ]);
          assert.notEqual(refused.status, 0);
          assert.match(
            refused.stderr,
            /WO-901: Preflight suite harness-fixtures.*not declared/u,
          );
          const listed = ok(
            run(kit, process.execPath, [
              "scripts/test-runner.mjs",
              "--list",
              "--review",
            ]),
            "instance review list",
          );
          assert.match(listed.stdout, /^work-orders-fixtures — protects:/mu);
          assert.doesNotMatch(listed.stdout, /^harness-fixtures — protects:/mu);
        } finally {
          rmSync(join(source, "docs/work-orders"), {
            recursive: true,
            force: true,
          });
          rmSync(join(source, "docs/planning"), {
            recursive: true,
            force: true,
          });
          rmSync(join(kit, orderPath), { force: true });
          for (const [name, bytes] of previous)
            if (bytes) writeFileSync(join(kit, name), bytes);
            else rmSync(join(kit, name), { force: true });
        }
      },
    );
    const observe = (args, note = "") => {
      const started = Date.now();
      const result = run(kit, "npm", ["run", "--silent", ...args]);
      const output = `${result.stdout ?? ""}${result.stderr ?? ""}`.replaceAll(
        scratch,
        "<fixture>",
      );
      rows.push({
        command: `npm run ${args.join(" ")}`.replaceAll(scratch, "<fixture>"),
        exitCode: result.status,
        durationMs: Date.now() - started,
        inputs: [
          ...new Set(
            output.match(/(?:docs|packages|scripts)\/[\w./-]+/gu) ?? [],
          ),
        ],
        result: output.split("\n").slice(0, 28).join("\n"),
        fix: null,
        ...(note ? { setup: note } : {}),
      });
      return result;
    };
    const nodeObserve = (args) => {
      const started = Date.now(),
        result = run(kit, process.execPath, args);
      const output = `${result.stdout ?? ""}${result.stderr ?? ""}`.replaceAll(
        scratch,
        "<fixture>",
      );
      rows.push({
        command: `node ${args.join(" ")}`,
        exitCode: result.status,
        durationMs: Date.now() - started,
        inputs: [
          ...new Set(
            output.match(/(?:docs|packages|scripts)\/[\w./-]+/gu) ?? [],
          ),
        ],
        result: output.split("\n").slice(0, 28).join("\n"),
        fix: null,
      });
      return result;
    };
    const initialStatus = observe(["resume", "--", "status"]);
    assert.doesNotMatch(
      initialStatus.stderr,
      /disagrees with the canonical fold/u,
    );
    observe(["plan", "--", "followups"]);
    const started = observe(["plan", "--", "start", "fixture"]);
    if (started.status !== 0)
      git(kit, ["switch", "-qc", "planning/fixture-probe"]);
    else assert.match(git(kit, ["branch", "--show-current"]), /^planning\//u);
    // Operator-authored instance planning content, never core's records.
    const ledgerPath = "docs/lineage/idea-ledger.md";
    const ledger = existsSync(join(kit, ledgerPath))
      ? readFileSync(join(kit, ledgerPath), "utf8")
      : "# Idea ledger\n";
    write(
      kit,
      ledgerPath,
      `${ledger}\n## 2030-01-02 fixture planning pass\n\n- **Planning command fixture** \`specified\` Exercise the pre-drafted first order.\n`,
    );
    write(
      kit,
      "docs/planning/fixture.md",
      "# Fixture planning\n\n## Candidate\n\nA synthetic candidate to exercise batch disposition.\n",
    );
    observe(["plan", "--", "followups", "--sync"]);
    const feed = parse(observe(["plan", "--", "followups"]));
    observe([
      "plan",
      "--",
      "followups",
      "--export",
      "docs/control/local/followups.json",
    ]);
    write(
      kit,
      "docs/control/local/batch.json",
      (feed?.rows ?? []).map((row) => ({
        expectedRevision: feed.revision,
        id: row.id,
        sourceRevision: row.sourceRevision,
        status: "declined",
        reason: "Synthetic fixture candidate is not product work.",
        reopenWhen: "The fixture changes.",
        targets: [],
      })),
    );
    observe([
      "plan",
      "--",
      "followups",
      "--apply",
      "docs/control/local/batch.json",
    ]);
    await t.test(
      "followups apply accepts only the current session's granted scratch roots",
      () => {
        const session = `planning-fixture-${createHash("sha256").update(scratch).digest("hex").slice(0, 16)}`;
        const key = (id) => createHash("sha256").update(id).digest("hex");
        const sessionFile = (id) =>
          `docs/control/local/harness/${key(id)}.json`;
        const request = () => {
          const current = parse(
            ok(
              run(kit, "npm", [
                "run",
                "--silent",
                "plan",
                "--",
                "followups",
                "--all",
              ]),
              "scratch request revision",
            ),
          );
          return {
            expectedRevision: current.revision,
            id: feed.rows[0].id,
            sourceRevision: feed.rows[0].sourceRevision,
            status: "declined",
            reason:
              "Synthetic request from the current session's granted scratchpad.",
            reopenWhen: "The fixture changes.",
            targets: [],
          };
        };
        const apply = (file, environment = env) =>
          run(
            kit,
            "npm",
            ["run", "--silent", "plan", "--", "followups", "--apply", file],
            environment,
          );
        const scratchResult = ok(
          run(kit, process.execPath, [
            "--input-type=module",
            "-e",
            "import {harnessSessionScratch} from './packages/skeleton/dist/src/harness-host.js'; console.log(harnessSessionScratch(process.argv[1]));",
            session,
          ]),
          "session scratch path",
        );
        const sessionScratch = scratchResult.stdout.trim();
        const scratchRequest = join(sessionScratch, "request.json");
        const codexEnv = { ...env, CODEX_THREAD_ID: session };
        const hostSession = `${session}-claude`;
        const project = resolve(kit).replace(/[^a-zA-Z0-9]/gu, "-");
        const claudeConfig = join(scratch, "claude-config");
        const transcript = join(
          claudeConfig,
          "projects",
          project,
          `${hostSession}.jsonl`,
        );
        const hostPath = ok(
          run(kit, process.execPath, [
            "--input-type=module",
            "-e",
            "import {claudeHostScratchpad} from './packages/skeleton/dist/src/harness-host.js'; console.log(claudeHostScratchpad({cwd:process.cwd(),session_id:process.argv[1],transcript_path:process.argv[2]}));",
            hostSession,
            transcript,
          ]),
          "host scratchpad path",
        ).stdout.trim();
        const hostRequest = join(hostPath, "request.json");
        try {
          write(kit, sessionFile(session), {
            role: "planner",
            startedAt: "2030-01-02T00:00:00Z",
          });
          mkdirSync(sessionScratch, { recursive: true, mode: 0o700 });
          writeFileSync(scratchRequest, JSON.stringify(request()));
          for (const environment of [
            env,
            { ...env, CODEX_THREAD_ID: `${session}-other` },
          ]) {
            const refused = apply(scratchRequest, environment);
            assert.notEqual(refused.status, 0);
            assert.match(
              refused.stderr,
              /use docs\/control\/local\/followup-request.json/u,
            );
          }
          ok(apply(scratchRequest, codexEnv), "current session scratch apply");
          write(
            kit,
            `docs/control/local/harness/${key(session)}.correction.json`,
            { allowedEffects: [] },
          );
          writeFileSync(scratchRequest, JSON.stringify(request()));
          assert.notEqual(
            apply(scratchRequest, codexEnv).status,
            0,
            "a correction withholds the scratch grant",
          );
          rmSync(
            join(
              kit,
              `docs/control/local/harness/${key(session)}.correction.json`,
            ),
          );
          const outside = join(scratch, "not-session-request.json");
          writeFileSync(outside, JSON.stringify(request()));
          assert.notEqual(
            apply(outside, codexEnv).status,
            0,
            "the system temp grant alone does not admit a request",
          );
          symlinkSync(outside, join(sessionScratch, "linked.json"));
          assert.notEqual(
            apply(join(sessionScratch, "linked.json"), codexEnv).status,
            0,
            "a link does not become a scratch request",
          );
          write(kit, sessionFile(hostSession), {
            role: "planner",
            startedAt: "2030-01-02T00:00:00Z",
          });
          mkdirSync(dirname(transcript), { recursive: true });
          writeFileSync(
            transcript,
            JSON.stringify({ sessionId: hostSession, cwd: kit }) + "\n",
          );
          mkdirSync(hostPath, { recursive: true, mode: 0o700 });
          writeFileSync(hostRequest, JSON.stringify(request()));
          ok(
            apply(hostRequest, {
              ...env,
              CLAUDE_CODE_SESSION_ID: hostSession,
              CLAUDE_CONFIG_DIR: claudeConfig,
              CODEX_HOME: join(scratch, "no-codex-sessions"),
            }),
            "current host scratchpad apply",
          );
        } finally {
          rmSync(dirname(sessionScratch), { recursive: true, force: true });
          rmSync(dirname(hostPath), { recursive: true, force: true });
          for (const id of [session, hostSession])
            rmSync(join(kit, sessionFile(id)), { force: true });
        }
      },
    );
    await t.test(
      "instance conditions omit absent core sources before probing and hold only with three baseline samples",
      () => {
        const result = nodeObserve([
          "--input-type=module",
          "-e",
          `
        import assert from "node:assert/strict";
        import {planningConditions,gatePerformanceConditions,CONDITION_TABLE} from "./scripts/lib/planning-conditions.mjs";
        const measured=[];
        const table=[
          {id:"local",sources:[${JSON.stringify(feed.rows[0].id)}],threshold:10,unit:"s",method:"fixture"},
          {id:"core",sources:["FUP-core-only-absent"],threshold:10,unit:"s",method:"fixture"}
        ];
        const result=await planningConditions(process.cwd(),{table,measure:async(_root,row)=>{measured.push(row.id);return {value:1};}});
        assert.deepEqual(measured,["local"]);
        assert.deepEqual(result.rows.map(row=>row.id),["local"]);
        const full=await planningConditions(process.cwd(),{measure:async()=>({value:1})});
        assert.ok(!full.rows.some(row=>CONDITION_TABLE.some(core=>core.id===row.id)));
        assert.ok(!full.rows.some(row=>row.unavailable?.includes("core condition sources absent")));
        const checks=Array.from({length:4},(_,i)=>({checkId:"npm test",executed:true,exitCode:0,gateSelection:"plain",executionMode:"fresh",durationMs:1000,recordedAt:\`2030-01-0\${i+1}T00:00:00Z\`,evidenceRef:\`fixture:\${i}\`,taskTimeline:[{name:"fixture-task",executed:true,exitCode:0,durationMs:i===3?5000:1000}]}));
        for(const count of [2,3]) assert.equal(gatePerformanceConditions(checks.slice(0,count),"2030-01-05T00:00:00Z").find(row=>row.id==="gate-task:fixture-task").holds,null);
        assert.equal(gatePerformanceConditions(checks,"2030-01-05T00:00:00Z").find(row=>row.id==="gate-task:fixture-task").holds,true);
        console.log("instance condition sources and sample minimum passed");
      `,
        ]);
        ok(result, "instance condition sources");
      },
    );
    const conditions = observe(["plan", "--", "conditions"]);
    observe(["plan", "--", "failures"]);
    observe(["meta"]);
    commit(kit, "fixture planning subject");
    const costs = observe(["meta", "--", "--plan-cost"]);
    commit(kit, "fixture planning cost evidence");
    const guidePath = "docs/product/07-execution-guide.md";
    const guide = readFileSync(join(kit, guidePath), "utf8");
    const section = guide
      .slice(guide.indexOf("## Goal-aligned decisions\n"))
      .split(/\n## /u)[0];
    const rules = [
      ...section.matchAll(
        /<!-- dotln-goal-rules:start -->\r?\n([\s\S]*?)<!-- dotln-goal-rules:end -->/gu,
      ),
    ].map((match) => match[1]);
    const sharedStandard = [section.split("\n")[0], ...rules];
    const goal = (workspace = true) =>
      run(kit, process.execPath, [
        "--input-type=module",
        "-e",
        `import {buildPlanSubject} from './scripts/lib/plan-subject.mjs'; console.log(JSON.stringify(buildPlanSubject(process.cwd(), 'HEAD', {goalReview:true, workspace:${workspace}}).goalReview.goalStandard));`,
      ]);
    const unavailablePurpose =
      "unavailable: docs/product/purpose.md; this instance has not declared its purpose";
    const expectedStandard = [...sharedStandard, unavailablePurpose].join("\n");
    assert.equal(parse(ok(goal(), "instance goal subject")), expectedStandard);
    for (const { href } of markdownLinks(expectedStandard))
      if (!/^(?:[a-z]+:|#)/iu.test(href))
        assert.ok(
          existsSync(resolve(kit, dirname(guidePath), href.split("#")[0])),
          `goal link ${href}`,
        );
    const purposePath = "docs/product/purpose.md",
      purpose = "This instance improves a synthetic team's source checks.\n";
    write(
      kit,
      purposePath,
      `# Purpose\n\n<!-- dotln-purpose:start -->\n${purpose}<!-- dotln-purpose:end -->\n`,
    );
    commit(kit, "docs: declare instance purpose");
    assert.equal(
      parse(ok(goal(false), "committed instance purpose")),
      [...sharedStandard, purpose].join("\n"),
    );
    for (const content of [
      "# Purpose without a block\n",
      "<!-- dotln-purpose:start -->\n\n<!-- dotln-purpose:end -->\n",
      `<!-- dotln-purpose:start -->\n${purpose}<!-- dotln-purpose:end -->\n<!-- dotln-purpose:start -->\n${purpose}<!-- dotln-purpose:end -->\n`,
    ]) {
      write(kit, purposePath, content);
      const result = goal();
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /docs\/product\/purpose.md/u);
    }
    rmSync(join(kit, purposePath));
    symlinkSync("07-execution-guide.md", join(kit, purposePath));
    const linkedPurpose = goal();
    assert.notEqual(linkedPurpose.status, 0);
    assert.match(linkedPurpose.stderr, /purpose.md/u);
    rmSync(join(kit, purposePath));
    for (const changed of [
      guide.replaceAll(/<!-- dotln-goal-rules:(?:start|end) -->\r?\n/gu, ""),
      guide.replace("<!-- dotln-goal-rules:end -->", ""),
    ]) {
      write(kit, guidePath, changed);
      const result = goal();
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /07-execution-guide.md/u);
    }
    write(kit, guidePath, guide);
    commit(kit, "docs: retain undeclared instance purpose fixture");
    // An initiative's layout as the seeded workstreams page describes it
    // (WO-276 Part O): four parts in prose and a plain table, its planned
    // items lines of the document with no order file. Both workstream
    // fixtures below carry it, and every reader takes the marked block alone.
    const layoutSection = [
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
      "",
    ].join("\n");
    // The open members of a track: separate workstream follow the sequenced
    // orders in the export's judged subject (WO-257 criterion 13), with a
    // layout in the document as without one; the fixture is restored before
    // the receipt below is filed.
    {
      const memberOrder = (id, title) =>
        `# ${id} — ${title}\n\n**Workstream:** WS-001\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n**Nomination provenance:** the export fixture.\n\n**Objective:** ${title}.\n\n**Design:** a bounded fixture.\n\n**Acceptance criteria (all required)**\n\n1. Evidence confirms a useful shape.\n\n**Evidence gate:** the fixture suite.\n\n**Non-goals:** other shapes.\n\n**Operator-review assumptions**\n\n1. None.\n`;
      const fixtureFiles = [
        "docs/work-orders/WO-903-separate-member.md",
        "docs/work-orders/WO-902-separate-member.md",
        "docs/workstreams/WS-001-separate-fixture.md",
      ];
      write(
        kit,
        fixtureFiles[0],
        memberOrder("WO-903", "Separate member three"),
      );
      write(kit, fixtureFiles[1], memberOrder("WO-902", "Separate member two"));
      write(
        kit,
        fixtureFiles[2],
        `# WS-001 — Separate fixture\n\n${layoutSection}<!-- dotln-workstream:start -->\n${JSON.stringify(
          {
            id: "WS-001",
            track: "separate",
            members: [
              { workOrderId: "WO-903", repositoryId: "self" },
              { workOrderId: "WO-902", repositoryId: "self" },
            ],
            edges: [],
          },
        )}\n<!-- dotln-workstream:end -->\n`,
      );
      commit(kit, "fixture: a separate-track workstream with two open members");
      const separate = parse(
        observe(
          ["plan", "--", "refute"],
          "the subject with a separate-track workstream",
        ),
      );
      const judged = separate.subject.orders.map((row) => row.workOrderId);
      assert.deepEqual(
        judged.slice(-2),
        ["WO-903", "WO-902"],
        "the workstream's open members follow the sequenced orders in member order",
      );
      assert.ok(judged.indexOf("WO-001") < judged.indexOf("WO-903"));
      for (const file of fixtureFiles) rmSync(join(kit, file));
      commit(kit, "fixture: remove the separate-track workstream");
    }
    const prompt = observe(["plan", "--", "refute"]);
    const promptValue = parse(prompt);
    assert.equal(promptValue.subject.goalReview.goalStandard, expectedStandard);
    write(kit, "docs/control/local/result.json", {
      schemaVersion: "plan-goal-review-v1",
      orders: [
        {
          workOrderId: "WO-001",
          verdict: "aligned",
          criticalPathAndNoOp: "Synthetic fixture; no observed NoOp cost.",
          systemTraps: "Synthetic fixture considers all eight system traps.",
          removalBalance: "Unknown fixture process cost; no structural hold.",
          failureBehavior: "Synthetic fixture preserves existing behavior.",
          findings: [],
        },
      ],
      planVerdict: "aligned",
      holdReasons: [],
    });
    write(
      kit,
      "docs/control/local/statement.txt",
      "Synthetic fixture result; no live independent judgment is claimed.\n",
    );
    const receipt = observe([
      "plan",
      "--",
      "receipt",
      "docs/control/local/result.json",
      "--statement",
      "docs/control/local/statement.txt",
    ]);
    observe(["plan", "--", "check"]);
    // The continuation gate reads product 00 as optional (WO-257 criterion
    // 7): this export carries none, and an order's release label after the
    // receipt passes plan check here as it does in core.
    {
      const first = "docs/work-orders/WO-001-environment-truth.md";
      const filed = readFileSync(join(kit, first), "utf8");
      write(kit, first, filed.replace(/ \(v0\.1\.0\)$/mu, " (v0.1.1)"));
      observe(
        ["plan", "--", "check"],
        "an order's release label after the receipt, in an export without product 00",
      );
      write(kit, first, filed);
    }
    // The committed judgment reads the after side at the current revision: a
    // product 00 present at the receipt's revision and removed by a later
    // commit is a changed input refused by name, where a judgment that read
    // the judged revision's paths would have read the removed page at the
    // current revision and thrown (round 2's design F9, the repair round's
    // combined.3.F5).
    {
      const vision = "docs/product/00-vision.md";
      const commit = (message) =>
        run(kit, "git", [
          "-c",
          "user.name=Fixture",
          "-c",
          "user.email=fixture@example.invalid",
          "-c",
          "commit.gpgsign=false",
          "commit",
          "-qm",
          message,
        ]);
      // A receipt answers the refutation dispatched over the subject as it
      // stands, so the prompt is drawn first.
      // A receipt answers the refutation dispatched over the subject as it
      // stands: the prompt names the orders judged afresh (the rest carry
      // their earlier verdicts), and the result judges exactly those.
      const receipt = () => {
        const prompt = parse(
          ok(
            observe(
              ["plan", "--", "refute"],
              "the prompt over the subject as it stands",
            ),
            "the prompt over the subject as it stands",
          ),
        );
        const judged =
          prompt.review?.judgedOrderIds ?? prompt.judgedOrderIds ?? [];
        write(kit, "docs/control/local/result.json", {
          schemaVersion: "plan-goal-review-v1",
          orders: judged.map((workOrderId) => ({
            workOrderId,
            verdict: "aligned",
            criticalPathAndNoOp: "Synthetic fixture; no observed NoOp cost.",
            systemTraps: "Synthetic fixture considers all eight system traps.",
            removalBalance: "Unknown fixture process cost; no structural hold.",
            failureBehavior: "Synthetic fixture preserves existing behavior.",
            findings: [],
          })),
          planVerdict: "aligned",
          holdReasons: [],
        });
        return ok(
          observe(
            [
              "plan",
              "--",
              "receipt",
              "docs/control/local/result.json",
              "--statement",
              "docs/control/local/statement.txt",
            ],
            "a receipt over the subject as it stands",
          ),
          "a receipt over the subject as it stands",
        );
      };
      // A vision page the subject builder admits: the five theses and the
      // exclusions, as the planning fixtures write it.
      const visionText =
        "# Vision\n\n## The one-paragraph story\n\nEvidence describes the shape.\n\n## The core bet\n\nEvidence describes the shape.\n\n## The differentiated interface\n\nEvidence describes the shape.\n\n## Three horizons, one kernel\n\nEvidence describes the shape.\n\n## Mission — increase the chance of operator flow\n\nEvidence describes the shape.\n\n## What DotLn is not\n\n- Not a fixture-shaped dead end.\n- Not a compulsory doctrine.\n\n";
      const commitVision = (message) => {
        write(kit, vision, visionText);
        ok(run(kit, "git", ["add", vision]), "stage product 00");
        ok(commit(message), message);
      };
      commitVision("fixture: add product 00");
      receipt();
      ok(
        observe(
          ["plan", "--", "check"],
          "plan check with product 00 at the receipt",
        ),
        "plan check with product 00 at the receipt",
      );
      ok(run(kit, "git", ["rm", "-q", vision]), "remove product 00");
      ok(
        commit("fixture: remove product 00 after the receipt"),
        "commit the removal",
      );
      const refused = run(kit, "npm", [
        "run",
        "--silent",
        "plan",
        "--",
        "check",
      ]);
      assert.notEqual(
        refused.status,
        0,
        "product 00 removed after the receipt is a changed input",
      );
      const output = `${refused.stdout}${refused.stderr}`;
      assert.match(
        output,
        /sequence, vision, roles or order inventory changed/u,
      );
      assert.doesNotMatch(output, /requires a committed regular file/u);
      // The page returns with the receipt's bytes, so the subject matches
      // its receipt again and the export carries product 00 from here on.
      commitVision("fixture: restore product 00");
      ok(
        observe(
          ["plan", "--", "check"],
          "after product 00 was restored to the receipt's bytes",
        ),
        "after product 00 was restored to the receipt's bytes",
      );
    }
    // A workstream document whose layout names planned items with no order
    // file, committed with the index refreshed, passes the index's check and
    // the plan check under the receipt already filed. A member added to its
    // marked block with no order file is refused by both, in the words each
    // prints for the same document without a layout (WO-276 criterion O2).
    // The four runs with the layout are printed for the order's evidence,
    // and the fixture is removed before the reads below.
    {
      const stream = "docs/workstreams/WS-002-layout-fixture.md";
      const document = (members, layout = layoutSection) =>
        `# WS-002 — Layout fixture\n\n${layout}<!-- dotln-workstream:start -->\n${JSON.stringify({ id: "WS-002", members, edges: [] })}\n<!-- dotln-workstream:end -->\n`;
      const commands = [
        ["work-orders", "--", "index", "--check"],
        ["plan", "--", "check"],
      ];
      const answers = () =>
        commands.map((args) => {
          const result = run(kit, "npm", ["run", "--silent", ...args]);
          return {
            command: `npm run ${args.join(" ")}`,
            exitCode: result.status,
            output: `${result.stdout}${result.stderr}`
              .replaceAll(scratch, "<fixture>")
              .trim(),
          };
        });
      write(kit, stream, document([]));
      commit(kit, "fixture: a workstream with a layout and no filed member");
      ok(
        run(kit, "npm", ["run", "--silent", "work-orders", "--", "index"]),
        "the index with the layout's workstream",
      );
      commit(kit, "fixture: the index with the layout's workstream");
      const passing = answers();
      assert.deepEqual(
        passing.map((row) => row.exitCode),
        [0, 0],
        JSON.stringify(passing),
      );
      const stray = [{ workOrderId: "WO-905", repositoryId: "self" }];
      write(kit, stream, document(stray));
      const refused = answers();
      write(kit, stream, document(stray, ""));
      const refusedAtBase = answers();
      for (const row of refused) {
        assert.notEqual(row.exitCode, 0, row.command);
        assert.match(
          row.output,
          /WS-002-layout-fixture\.md: WO-905 must declare \*\*Workstream:\*\* WS-002 in its order/u,
        );
      }
      assert.deepEqual(
        refused,
        refusedAtBase,
        "a member with no order file is refused as without a layout",
      );
      console.log(`LAYOUT-RUNS ${JSON.stringify([...passing, ...refused])}`);
      rmSync(join(kit, stream));
      commit(kit, "fixture: remove the layout's workstream");
      ok(
        run(kit, "npm", ["run", "--silent", "work-orders", "--", "index"]),
        "the index without the layout's workstream",
      );
      commit(kit, "fixture: the index without the layout's workstream");
      ok(
        run(kit, "npm", ["run", "--silent", "plan", "--", "check"]),
        "plan check after the layout's workstream is removed",
      );
    }
    const entropySubject = observe(["entropy", "--", "subject"]);
    observe(["work-orders", "--", "index"]);
    observe(["work-orders", "--", "index", "--check"]);
    nodeObserve(["scripts/docs-check.mjs"]);
    observe(["publication:check"]);
    nodeObserve(["scripts/lineage.mjs", "index"]);
    observe(["reader", "--", "check"]);
    observe(["release", "--", "check-surfaces", "--local"]);
    nodeObserve([
      "scripts/operator-control.mjs",
      "status",
      "--session",
      "planning-fixture",
    ]);
    nodeObserve([
      "scripts/harness-probe.mjs",
      "--writing-worker",
      "report",
      "--date",
      "2030-01-02",
    ]);
    nodeObserve([
      "scripts/harness-probe.mjs",
      "--authority",
      "report",
      "--date",
      "2030-01-02",
    ]);
    nodeObserve([
      "--input-type=module",
      "-e",
      `
      import { activeGateRuns } from './packages/skeleton/src/gate-evidence.mjs';
      import { writerTeardownBlocker } from './packages/skeleton/src/writer-teardown.mjs';
      import { usageObservation } from './packages/skeleton/src/usage-observation.mjs';
      import { codexContinuation } from './packages/compiler/src/codex-continuation.mjs';
      console.log(JSON.stringify({ gates: activeGateRuns(process.cwd()), writer: writerTeardownBlocker(process.cwd()), usage: usageObservation([]), continuation: await codexContinuation({}, async () => null) }));
    `,
    ]);
    // Generated indexes and formatting precede the nested document gate.
    observe(["meta"]);
    observe(["format"]);
    commit(kit, "fixture generated planning records");
    observe(["test:docs"]);
    const review = observe(["entropy", "--", "review", "--transport", "fake"]);
    const filing = parse(review)?.file;
    const entropyReceipt = filing
      ? observe(filing.split(" ").slice(2))
      : observe([
          "entropy",
          "--",
          "receipt",
          "docs/control/local/absent-result.json",
          "--statement",
          "docs/control/local/statement.txt",
        ]);
    console.log(`PLANNING-COMMANDS ${JSON.stringify(rows)}`);
    {
      assert.deepEqual(
        rows.filter((row) => row.exitCode !== 0),
        [],
        "every planning command exits successfully",
      );
      assert.match(prompt.stdout, /WO-001/u);
      assert.match(prompt.stdout, /Environment truth for this launchpad/u);
      assert.match(prompt.stdout, /unavailable.*docs\/product\/00-vision.md/u);
      assert.match(
        costs.stdout,
        /Planning cost input unavailable: docs\/product\/00-vision.md/u,
      );
      assert.doesNotMatch(conditions.stdout, /core condition sources absent/u);
      assert.doesNotMatch(conditions.stdout, /collect-sources.*console/u);
      assert.equal(parse(receipt)?.verdict, "aligned");
      for (const result of [started, receipt])
        assert.doesNotMatch(
          result.stdout + result.stderr,
          /best comparable|shorten/iu,
        );
      for (const result of [receipt, entropyReceipt]) {
        const receiptPath = parse(result)?.receipt;
        assert.match(receiptPath, /^docs\//u);
        assert.ok(existsSync(join(kit, receiptPath)));
        assert.ok(
          existsSync(join(kit, receiptPath.replace(/\.md$/u, ".json"))),
        );
      }
      assert.equal(parse(entropySubject)?.latestFiledReview, null);
      assert.equal(entropyReceipt.status, 0);
    }
    // The carried entropy host reviews a registered product clone, using
    // the same exported runtime and fake transport as the launchpad above.
    const entropyTarget = join(scratch, "entropy-target");
    mkdirSync(entropyTarget);
    git(entropyTarget, ["init", "--quiet", "-b", "main"]);
    excludeFixtureOwnership(entropyTarget);
    configure(entropyTarget);
    write(entropyTarget, "app.txt", "Exported instance target.\n");
    commit(entropyTarget, "test: entropy target");
    const entropyBase = git(entropyTarget, ["rev-parse", "HEAD"]);
    git(entropyTarget, ["update-ref", "refs/remotes/origin/main", entropyBase]);
    const entropyConfig = JSON.parse(
      readFileSync(join(kit, "dotln.config.json"), "utf8"),
    );
    entropyConfig.classes = {
      ...entropyConfig.classes,
      entropyFixture: { checks: [], supports: [] },
    };
    entropyConfig.repositories = {
      ...entropyConfig.repositories,
      entropyTarget: {
        baseBranch: "main",
        worktreeParent: "../targets",
        repositoryClass: "entropyFixture",
        authorityProfile: {
          authorityEnvelopeId: "fixture.entropy",
          allowedEffects: ["repo.read", "repo.test"],
          deniedEffects: ["repo.push"],
          resourceLimits: {},
          requiredEvidence: [],
          expiresAt: Number.MAX_SAFE_INTEGER,
          revocationEventTypes: [],
        },
      },
    };
    write(kit, "dotln.config.json", entropyConfig);
    ok(
      nodeObserve([
        "--input-type=module",
        "-e",
        `import { recordRepositoryClone } from './scripts/lib/target-worktrees.mjs'; recordRepositoryClone(process.cwd(), 'entropyTarget', ${JSON.stringify(entropyTarget)});`,
      ]),
      "register exported entropy target",
    );
    const targetSubject = parse(
      ok(
        observe(["entropy", "--", "subject", "--repository", "entropyTarget"]),
        "exported target subject",
      ),
    );
    assert.equal(targetSubject.repository, "entropyTarget");
    assert.equal(targetSubject.baseCommit, entropyBase);
    const targetReview = parse(
      ok(
        observe([
          "entropy",
          "--",
          "review",
          "--repository",
          "entropyTarget",
          "--transport",
          "fake",
        ]),
        "exported target review",
      ),
    );
    const targetFiled = parse(
      ok(
        observe(targetReview.file.split(" ").slice(2)),
        "exported target receipt",
      ),
    );
    const targetReceipt = JSON.parse(
      readFileSync(
        join(kit, targetFiled.receipt.replace(/\.md$/u, ".json")),
        "utf8",
      ),
    );
    assert.equal(targetReceipt.subject.repository, "entropyTarget");
    assert.equal(targetReceipt.subject.baseCommit, entropyBase);
    assert.equal(
      targetReceipt.confinement.launchpad.workingTreeDirtyAtDispatch,
      true,
    );
    assert.equal(
      parse(
        ok(
          observe(["entropy", "--", "check"]),
          "exported target receipt chain",
        ),
      ).status,
      "ok",
    );
    write(kit, "docs/product/00-vision.md", "# Malformed declared vision\n");
    const malformed = run(kit, "npm", [
      "run",
      "--silent",
      "meta",
      "--",
      "--plan-cost",
    ]);
    assert.notEqual(malformed.status, 0);
    assert.match(malformed.stderr, /expected exactly one section/u);
    rmSync(join(kit, "docs/product/00-vision.md"));
    symlinkSync("missing-vision.md", join(kit, "docs/product/00-vision.md"));
    const linked = run(kit, "npm", [
      "run",
      "--silent",
      "meta",
      "--",
      "--plan-cost",
    ]);
    assert.notEqual(linked.status, 0);
    assert.match(
      linked.stderr,
      /symbolic link at docs\/product\/00-vision.md/u,
    );
    rmSync(join(kit, "docs/product/00-vision.md"));
    write(
      kit,
      "docs/planning/broken-link.md",
      "# Instance document\n\n[Missing](absent.md)\n",
    );
    // A link that resolves nowhere is a stop that advises in an exported
    // instance: the check names the file, the line and the stop, and passes.
    const broken = run(kit, process.execPath, ["scripts/docs-check.mjs"]);
    assert.equal(broken.status, 0, broken.stdout + broken.stderr);
    assert.match(
      broken.stdout,
      /^ADVISED docs\/planning\/broken-link\.md:\d+: missing file: absent\.md.* \(stop docs-links\)$/mu,
    );
    assert.doesNotMatch(broken.stderr, /broken-link/u);
    write(
      kit,
      "docs/publication/everyday-ai-user-toc.md",
      "# Incomplete declaration\n",
    );
    assert.notEqual(
      run(kit, "npm", ["run", "--silent", "publication:check"]).status,
      0,
    );
    rmSync(join(kit, "docs/planning/broken-link.md"));
    rmSync(join(kit, "docs/publication/everyday-ai-user-toc.md"));
    commit(kit, "fixture planning observations");
    git(kit, ["switch", "main"]);

    // Establish the instance's release failures before changing product code.
    const origin = join(scratch, "instance.git");
    git(scratch, ["init", "--bare", "-q", "-b", "main", origin]);
    git(kit, ["remote", "add", "origin", origin]);
    git(kit, ["push", "-qu", "origin", "main"]);
    const orderPath = firstOrderPath;
    // An actual starter refresh carries the legacy seeds into the starter. The
    // v0.81.0 case below recovers a verified fork through such a refresh.
    const starterOrigin = join(scratch, "starter.git"),
      starter = join(scratch, "starter");
    git(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      "--bare",
      origin,
      starterOrigin,
    ]);
    git(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      starterOrigin,
      starter,
    ]);
    configure(starter);
    const instanceUrl = "https://github.com/dotln-fixture/instance.git",
      starterUrl = "https://github.com/dotln-fixture/starter-fixture.git";
    const refreshForge = join(scratch, "refresh-forge");
    mkdirSync(refreshForge);
    const refreshEnvironment = { ...env };
    installTargetPublicationFixture(refreshForge, refreshEnvironment, [
      { url: starterUrl, origin: starterOrigin },
    ]);
    assert.ok(
      Object.keys(env).length === Object.keys(baseEnvironment).length &&
        Object.entries(baseEnvironment).every(
          ([key, value]) => env[key] === value,
        ),
      "forge setup preserves local gate environment",
    );
    git(starter, ["remote", "set-url", "origin", starterUrl]);
    git(source, [
      "remote",
      "set-url",
      "origin",
      "https://github.com/dotln-fixture/core.git",
    ]);
    assert.doesNotMatch(
      readFileSync(join(starter, orderPath), "utf8"),
      /v0\.1\.0|Release classification/u,
    );
    assert.doesNotMatch(
      readFileSync(join(starter, "README.md"), "utf8"),
      /DOTLN-RELEASE-BEGIN/u,
    );
    for (const [name, bytes] of currentSeeds)
      writeFileSync(join(source, "scripts/kit", name), bytes);
    write(source, "docs/siblings/siblings.json", {
      schemaVersion: 1,
      siblings: [
        {
          id: "starter-fixture",
          purpose: "Fixture export",
          relation: { kind: "export", coreCommit: null },
          capabilityRows: [],
        },
      ],
    });
    write(source, "docs/control/local/repository-clones.json", {
      "starter-fixture": starter,
    });
    commit(source, "refresh the legacy starter seeds");
    git(source, ["tag", "v10.1.0"]);
    const sourceHead = git(source, ["rev-parse", "HEAD"]);
    const refreshed = ok(
      run(
        source,
        process.execPath,
        [
          "--input-type=module",
          "-e",
          `import {refreshStarters} from './scripts/lib/starter-refresh.mjs'; console.log('REFRESH '+JSON.stringify(await refreshStarters({main:process.cwd(),head:${JSON.stringify(sourceHead)},tag:'v10.1.0'})));`,
        ],
        refreshEnvironment,
      ),
      "refresh legacy starter",
    );
    const refreshRow = JSON.parse(
      refreshed.stdout
        .split("\n")
        .find((line) => line.startsWith("REFRESH "))
        .slice(8),
    )[0];
    assert.equal(refreshRow.outcome, "refreshed", JSON.stringify(refreshRow));
    assert.deepEqual(refreshRow.rewrittenSeeds, [
      "docs/work-orders/WO-001-environment-truth.md",
      "README.md",
    ]);
    // The separate fresh-start assertions now use the same refreshed export.
    git(kit, ["fetch", starterOrigin, "main"]);
    git(kit, ["merge", "--ff-only", "FETCH_HEAD"]);
    git(kit, ["push", "-q", "origin", "main"]);
    const firstStart = ok(
      run(kit, process.execPath, [
        "scripts/worktree.mjs",
        "start",
        "WO-001",
        orderPath,
      ]),
      "start the seeded first instance order in its own worktree",
    );
    assert.equal(
      (firstStart.stdout.match(/names no author of its own/gmu) ?? []).length,
      1,
    );
    assert.match(
      firstStart.stdout,
      /Stop contribution-signoff advises in this root and the work goes on/u,
    );
    const instanceMain = kit;
    kit = `${kit}-wo001`;
    assert.equal(git(kit, ["branch", "--show-current"]), "wo-001");
    const planningLog = "docs/control/plan-refutations.jsonl";
    const planningBefore = existsSync(join(kit, planningLog))
      ? readFileSync(join(kit, planningLog), "utf8")
      : null;
    const seedAmendment = run(kit, process.execPath, [
      "scripts/refute-plan.mjs",
      "amend-order",
      "WO-001",
      "WO-001-D001",
      "Operator-authorized fixture scope",
    ]);
    assert.notEqual(seedAmendment.status, 0);
    assert.match(
      `${seedAmendment.stdout}${seedAmendment.stderr}`,
      /no judged horizon exists.*never-judged seed order.*structured decisions/su,
    );
    assert.equal(
      existsSync(join(kit, planningLog))
        ? readFileSync(join(kit, planningLog), "utf8")
        : null,
      planningBefore,
    );
    assert.match(
      readFileSync(join(kit, orderPath), "utf8"),
      /^# .+ \(v0\.1\.0\)$/mu,
    );
    commit(kit, "fixture release surfaces");
    const releaseRows = [];
    const releaseObserve = (args, environment = env) => {
      const started = Date.now();
      const result = run(kit, process.execPath, args, environment);
      ok(result, args.join(" "));
      assert.doesNotMatch(`${result.stdout}${result.stderr}`, /^FAIL /mu);
      releaseRows.push({
        command: `node ${args.join(" ")}`,
        exitCode: result.status,
        durationMs: Date.now() - started,
        nonPass: `${result.stdout ?? ""}${result.stderr ?? ""}`
          .replaceAll(scratch, "<fixture>")
          .split(/\r?\n/u)
          .filter((line) => line && !line.startsWith("PASS ")),
      });
      return result;
    };
    const starterHead = ok(
      run(kit, "git", ["rev-parse", "HEAD"]),
      "starter baseline head",
    ).stdout.trim();
    ok(
      run(kit, "git", [
        "tag",
        "-a",
        "v99.0.0",
        "-m",
        `Starter v99.0.0\n\nCore commit: ${starterHead}`,
      ]),
      "starter baseline tag",
    );
    // A proposal packet routed to the order learns its release when the
    // order's release is prepared (WO-238); the probe removes it afterwards.
    const routedPacket = "docs/proposals/fixture-route/packet.json";
    write(
      kit,
      routedPacket,
      JSON.stringify(
        {
          schemaVersion: 1,
          kind: "FiledProductSuggestionPacket",
          deliveredBy: {
            workOrderId: "WO-001",
            release: null,
            recordedAt: "2030-01-02T00:00:00.000Z",
          },
        },
        null,
        2,
      ) + "\n",
    );
    ok(
      releaseObserve(["scripts/release.mjs", "prepare", "--local"]),
      "prepare release probe",
    );
    assert.match(
      readFileSync(join(kit, orderPath), "utf8"),
      /^# .+ \(v0\.1\.0\)$/mu,
      "a Starter provenance tag does not retime the instance release",
    );
    const delivered = JSON.parse(
      readFileSync(join(kit, routedPacket), "utf8"),
    ).deliveredBy;
    assert.equal(delivered.workOrderId, "WO-001");
    assert.equal(delivered.release, "v0.1.0");
    assert.notEqual(delivered.recordedAt, "2030-01-02T00:00:00.000Z");
    rmSync(join(kit, "docs/proposals"), { recursive: true, force: true });
    releaseObserve(["scripts/release.mjs", "check-surfaces", "--local"]);
    assert.doesNotMatch(readFileSync(join(kit, "README.md"), "utf8"), /v99\./u);
    ok(
      run(kit, "git", [
        "tag",
        "-a",
        "v100.0.0",
        "-m",
        "Ordinary instance release",
      ]),
      "ordinary baseline tag",
    );
    const ordinaryBaseline = run(kit, process.execPath, [
      "scripts/release.mjs",
      "check-surfaces",
      "--local",
    ]);
    assert.notEqual(ordinaryBaseline.status, 0);
    assert.match(ordinaryBaseline.stdout, /v100\.0\.0/u);
    ok(run(kit, "git", ["tag", "-d", "v100.0.0"]), "remove ordinary test tag");
    const resume = (...args) => {
      phaseRecord(
        kit,
        env,
        args,
        args[0] === "implementation-ready" ? firstOrderUnmet : {},
      );
      return ok(
        run(kit, process.execPath, ["scripts/resume.mjs", ...args]),
        `resume ${args[0]}`,
      );
    };
    resume("implementation-ready", ...actorArgs);
    resume("verify");
    write(kit, "docs/verifications/WO-001/VER-001.md", report);
    resume("verification-result", "pass", ...actorArgs);
    resume("final-review");
    // Keep a separate older main for release-close preview and preparation.
    // Its origin is a disposable local bare repository, never the live forge.
    const releaseOrigin = join(scratch, "release-instance.git");
    const releaseMain = join(scratch, "release-main");
    git(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      "--bare",
      origin,
      releaseOrigin,
    ]);
    git(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      releaseOrigin,
      releaseMain,
    ]);
    configure(releaseMain);
    linkDependencies(releaseMain);
    ok(
      run(releaseMain, process.execPath, ["scripts/harness.mjs", "emit"]),
      "install older main runtime",
    );
    const oldReleaseHead = git(releaseMain, ["rev-parse", "HEAD"]);
    // A real upstream kit update can change compiled console code without
    // declaring any of core's source fixtures in the consuming instance.
    const consoleSource = "packages/console/src/index.ts";
    write(
      source,
      consoleSource,
      readFileSync(join(source, consoleSource), "utf8") +
        "\n// Fixture upstream console revision.\n",
    );
    commit(source, "test: upstream console runtime update");
    ok(
      run(source, process.execPath, ["scripts/build.mjs"]),
      "build the upstream update",
    );
    ok(
      run(source, process.execPath, [
        "scripts/launchpad.mjs",
        "export",
        "--update",
        instanceMain,
      ]),
      "update the instance main from core",
    );
    commit(instanceMain, "test: consume upstream console runtime update");
    git(instanceMain, ["push", "-q", "origin", "main"]);
    const integrated = releaseObserve([
      "scripts/worktree.mjs",
      "integrate",
      "WO-001",
    ]);
    assert.match(integrated.stdout, /Regenerated: runtime/u);
    assert.doesNotMatch(
      integrated.stdout,
      /Pending:|publication locks|selected console fixtures/u,
    );
    assert.equal(existsSync(join(kit, "packages/console/fixtures")), false);
    assert.equal(
      JSON.parse(
        readFileSync(join(kit, "docs/control/local/integration.json"), "utf8"),
      ).consoleSelected,
      true,
    );
    assert.equal(existsSync(join(kit, "tsconfig.json")), false);
    assert.equal(
      existsSync(join(kit, "packages/compiler/tsconfig.json")),
      false,
    );
    assert.equal(
      existsSync(join(kit, "packages/compiler/src/harness.ts")),
      false,
    );
    assert.equal(
      existsSync(join(kit, "docs/publication/software-engineer-toc.md")),
      false,
    );
    assert.deepEqual(
      JSON.parse(
        readFileSync(join(kit, "docs/control/local/integration.json"), "utf8"),
      ).pending,
      [],
    );
    ok(
      run(kit, "npm", ["test", "--", "--review"]),
      "review the actual integrated kit runtime",
    );
    write(kit, "docs/final-reviews/WO-001/FINAL-001.md", report);
    resume("final-review-result", "pass", ...actorArgs);
    commit(kit, "fixture closed instance order");
    git(kit, ["push", "-q", releaseOrigin, "HEAD:refs/heads/main"]);
    const releaseEnvironment = { ...env };
    const releaseForge = join(scratch, "release-forge");
    mkdirSync(releaseForge);
    const releaseUrl = "https://github.com/dotln-fixture/release-instance.git";
    installTargetPublicationFixture(releaseForge, releaseEnvironment, [
      { url: releaseUrl, origin: releaseOrigin },
    ]);
    git(releaseMain, ["remote", "set-url", "origin", releaseUrl]);
    const selectedSnapshot = JSON.parse(
      readFileSync(join(kit, ".claude/harness-manifest.json"), "utf8"),
    ).profiles[0].profile.runtime.snapshot;
    assert.equal(existsSync(join(releaseMain, selectedSnapshot)), false);
    const previewClose = ok(
      run(
        releaseMain,
        process.execPath,
        ["scripts/release.mjs", "close", "WO-001", "--dry-run"],
        releaseEnvironment,
      ),
      "preview release against reviewed runtime with older main installed",
    );
    const closeDetail = () => {
      const record = JSON.parse(
        readFileSync(
          join(
            releaseMain,
            "docs/control/local/retained/WO-001/release-close.json",
          ),
          "utf8",
        ),
      );
      return readFileSync(join(releaseMain, record.reportPath), "utf8");
    };
    assert.match(previewClose.stdout, /dry run: preview/u);
    assert.match(closeDetail(), /Preparing the carried release runtime/u);
    assert.doesNotMatch(closeDetail(), /Building release metadata runtime/u);
    assert.equal(git(releaseMain, ["rev-parse", "HEAD"]), oldReleaseHead);
    assert.equal(existsSync(join(releaseMain, selectedSnapshot)), false);
    const prepareClose = ok(
      run(
        releaseMain,
        process.execPath,
        ["scripts/release.mjs", "close", "WO-001"],
        releaseEnvironment,
      ),
      "prepare the reviewed release without a source build or publication",
    );
    assert.match(prepareClose.stdout, /prepared/u);
    assert.match(closeDetail(), /Preparing the carried release runtime/u);
    assert.doesNotMatch(closeDetail(), /Building release metadata runtime/u);
    assert.equal(existsSync(join(releaseMain, selectedSnapshot)), true);
    write(
      releaseMain,
      `${selectedSnapshot}/packages/kernel/dist/src/index.js`,
      "// Altered installed runtime.\n",
    );
    const alteredClose = run(
      releaseMain,
      process.execPath,
      ["scripts/release.mjs", "close", "WO-001"],
      releaseEnvironment,
    );
    assert.notEqual(alteredClose.status, 0);
    assert.match(
      `${alteredClose.stdout}${alteredClose.stderr}`,
      /reviewed installed runtime differs/u,
    );
    releaseObserve([
      "scripts/release.mjs",
      "check-surfaces",
      "--committed",
      "WO-001",
    ]);
    releaseObserve(["scripts/license-surfaces.mjs"]);
    releaseObserve(["scripts/license-surfaces.mjs", "--committed"]);
    const previewBefore = git(kit, ["status", "--porcelain"]);
    const manifest = parse(
      ok(
        run(kit, process.execPath, [
          "--input-type=module",
          "-e",
          "import {previewReleaseManifest} from './scripts/release.mjs'; console.log(JSON.stringify(previewReleaseManifest(process.cwd(), 'WO-001')));",
        ]),
        "preview kit release manifest",
      ),
    );
    assert.equal(manifest.release.application, "v0.1.0");
    const schema = Number(
      /export interface EventEnvelope[^\{]*\{\s*readonly schemaVersion:\s*(\d+)/su.exec(
        readFileSync(join(source, "packages/kernel/src/types.ts"), "utf8"),
      )[1],
    );
    assert.deepEqual(manifest.schemas.eventEnvelope, {
      min: schema,
      max: schema,
    });
    assert.equal(git(kit, ["status", "--porcelain"]), previewBefore);
    const carriedManifest = JSON.parse(
      readFileSync(join(kit, "KIT-MANIFEST.json"), "utf8"),
    );
    assert.ok(
      carriedManifest.files.some(
        (file) => file.path === "docs/releases/tag-manifest.template.json",
      ),
    );
    assert.deepEqual(
      readFileSync(join(kit, "docs/releases/tag-manifest.template.json")),
      readFileSync(join(source, "docs/releases/tag-manifest.template.json")),
    );
    write(
      kit,
      "docs/LEGAL.md",
      readFileSync(join(source, "docs/LEGAL.md"), "utf8"),
    );
    commit(kit, "docs: declare legal pins");
    const legal = releaseObserve([
      "scripts/release.mjs",
      "check-surfaces",
      "--committed",
      "WO-001",
    ]);
    assert.equal(
      (legal.stdout.match(/^PASS .*pin/gmu) ?? []).length >= 3,
      true,
      legal.stdout,
    );
    rmSync(join(kit, "docs/LEGAL.md"));
    const readme = readFileSync(join(kit, "README.md"), "utf8");
    write(
      kit,
      "README.md",
      readme.replace(
        /<!-- DOTLN-RELEASE-BEGIN -->[\s\S]*?<!-- DOTLN-RELEASE-END -->/u,
        "",
      ),
    );
    commit(kit, "test: remove release declaration");
    const missingMarker = run(kit, process.execPath, [
      "scripts/release.mjs",
      "check-surfaces",
      "--committed",
      "WO-001",
    ]);
    assert.equal(missingMarker.status, 0, missingMarker.stderr);
    assert.match(
      missingMarker.stdout,
      /PASS release-block: not carried \(kit root without markers\)/u,
    );
    write(kit, "README.md", readme);
    write(
      kit,
      "publication-body.md",
      "# WO-001\n\n## Result\n\nRecord the reviewed environment.\n",
    );
    commit(kit, "docs: restore release declaration");
    const kitMain = join(scratch, "kit");
    const targetOrigin = join(scratch, "target.git"),
      targetClone = join(scratch, "target");
    git(scratch, ["init", "--bare", "-q", "-b", "main", targetOrigin]);
    git(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      targetOrigin,
      targetClone,
    ]);
    configure(targetClone);
    write(targetClone, "source.txt", "Base target text.\n");
    commit(targetClone, "test: base target");
    git(targetClone, ["push", "-qu", "origin", "main"]);
    const targetBase = git(targetClone, ["rev-parse", "HEAD"]);
    const targetUrl = "https://github.com/dotln-fixture/target.git";
    const publicationEnvironment = { ...env };
    const forge = installTargetPublicationFixture(
      scratch,
      publicationEnvironment,
      [
        { url: instanceUrl, origin },
        { url: targetUrl, origin: targetOrigin },
      ],
    );
    assert.ok(
      Object.keys(env).length === Object.keys(baseEnvironment).length &&
        Object.entries(baseEnvironment).every(
          ([key, value]) => env[key] === value,
        ),
      "publication setup preserves local gate environment",
    );
    // Remote operations use the synthetic transport; local document gates
    // retain the base environment and avoid a Node wrapper for every Git call.
    const publicationRun = (cwd, file, args) =>
      run(cwd, file, args, publicationEnvironment);
    const publicationGit = (cwd, args) =>
      ok(
        publicationRun(cwd, "git", args),
        `git ${args.join(" ")}`,
      ).stdout.trim();
    const publicationResume = (...args) => {
      phaseRecord(kit, publicationEnvironment, args);
      return ok(
        publicationRun(kit, process.execPath, ["scripts/resume.mjs", ...args]),
        `resume ${args[0]}`,
      );
    };
    const publicationReleaseObserve = (args) =>
      releaseObserve(args, publicationEnvironment);
    publicationGit(kitMain, ["remote", "set-url", "origin", instanceUrl]);
    publicationGit(targetClone, ["remote", "set-url", "origin", targetUrl]);
    const noNotes = publicationRun(kitMain, process.execPath, [
      "scripts/worktree.mjs",
      "publish",
      "WO-001",
      "--title",
      "docs: record environment",
      "--body-file",
      "publication-body.md",
    ]);
    assert.notEqual(noNotes.status, 0);
    assert.match(
      `${noNotes.stdout}${noNotes.stderr}`,
      /release-notes file is missing/u,
    );
    assert.equal(existsSync(forge.log), false);
    kit = kitMain;
    mkdirSync(join(scratch, "Targets"));
    write(kit, "dotln.config.json", {
      ...JSON.parse(readFileSync(join(kit, "dotln.config.json"), "utf8")),
      version: 1,
      classes: { fixture: { checks: [], supports: [] } },
      repositories: {
        target: {
          baseBranch: "main",
          worktreeParent: "../Targets",
          repositoryClass: "fixture",
          authorityProfile: {
            authorityEnvelopeId: "fixture.target",
            allowedEffects: [
              "repo.read",
              "repo.write",
              "repo.test",
              "repo.push",
              "pr.open",
            ],
            deniedEffects: [],
            resourceLimits: {},
            requiredEvidence: [],
            expiresAt: Number.MAX_SAFE_INTEGER,
            revocationEventTypes: [],
          },
          gate: {
            commands: {
              test: {
                argv: [
                  process.execPath,
                  "-e",
                  "if (!require('node:fs').readFileSync('source.txt', 'utf8').includes('Reviewed')) process.exit(1)",
                ],
                timeoutMs: 5000,
              },
            },
            plain: ["test"],
            review: ["test"],
          },
        },
      },
    });
    write(kit, "docs/control/outward-vocabulary.json", publicationVocabulary);
    write(kit, "docs/control/local/terms.txt", "refuse: PrivateFixtureTerm\n");
    write(kit, "packages/skeleton/loadouts/grants.json", [publicationGrant]);
    const targetOrder = "docs/work-orders/WO-002-target-fixture.md";
    write(
      kit,
      targetOrder,
      `# WO-002 — reviewed target fixture\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n**Repository:** target @ ${targetBase}\n`,
    );
    commit(kit, "docs: declare target order and publication authority");
    publicationGit(kit, ["push", "-q", "origin", "main"]);
    ok(
      publicationRun(kit, process.execPath, [
        "scripts/worktree.mjs",
        "clone",
        "target",
        targetClone,
      ]),
      "register target clone",
    );
    ok(
      publicationRun(kit, process.execPath, [
        "scripts/worktree.mjs",
        "start",
        "WO-002",
        targetOrder,
      ]),
      "start target order in export",
    );
    kit = `${kitMain}-wo002`;
    const target = join(scratch, "Targets/target-wo002");
    write(target, "source.txt", "Reviewed target text.\n");
    commit(target, "fix: preserve reviewed target text");
    const reviewed = publicationGit(target, ["rev-parse", "HEAD"]);
    ok(
      publicationRun(kit, process.execPath, [
        "scripts/target-gate.mjs",
        "WO-002",
        "--review",
      ]),
      "review target gate in export",
    );
    publicationResume("implementation-ready", ...actorArgs);
    publicationResume("verify");
    write(kit, "docs/verifications/WO-002/VER-001.md", report);
    publicationResume("verification-result", "pass", ...actorArgs);
    publicationResume("final-review");
    write(kit, "docs/final-reviews/WO-002/FINAL-001.md", report);
    publicationResume("final-review-result", "pass", ...actorArgs);
    write(
      kit,
      "docs/evidence/WO-002/decisions.md",
      `# Decisions\n\n## WO-002-D001\n\n\`\`\`json\n${JSON.stringify({
        id: "WO-002-D001",
        date: "2026-10-20",
        dispatch: "resume: next",
        decision: "Preserve the reviewed target behavior.",
        evidence: ["The synthetic target review passed."],
        rejected: [],
        reopenWhen: "The fixture contract changes.",
      })}\n\`\`\`\n`,
    );
    // The records commit precedes the filing, so the commit the footer
    // names holds every record (WO-259).
    commit(kit, "docs: commit the instance records before filing them");
    publicationResume("target-records", ...actorArgs);
    // The document gate must read the moved decisions and continue to its
    // later checks in a real export, not just in the isolated reader fixture.
    ok(observe(["meta"]), "moved-record meta in export");
    ok(nodeObserve(["scripts/lineage.mjs", "index"]), "moved-record lineage");
    ok(observe(["format"]), "format moved-record export");
    const movedGate = ok(observe(["test:docs"]), "moved-record document gate");
    for (const name of [
      "docs-check",
      "entropy",
      "reader-profiles",
      "plan",
      "plan-refutation-current",
    ])
      assert.match(movedGate.stdout, new RegExp(`PASS ${name} `, "u"));
    const targetEvents = readFileSync(
      join(kit, "docs/control/orders/WO-002.jsonl"),
      "utf8",
    )
      .trim()
      .split("\n")
      .map(JSON.parse);
    const final = targetEvents.findLast(
        (event) => event.type === "FinalReviewCompleted",
      ),
      records = targetEvents.findLast(
        (event) => event.type === "TargetRecordsCommitted",
      );
    assert.equal(final.targetSubject.commit, reviewed);
    assert.equal(final.targetGate.commit, reviewed);
    assert.equal(final.evidence.productGate, undefined);
    write(
      kit,
      "publication-body.md",
      "# Reviewed target text\n\n## Result\n\nPreserve the reviewed target text and its validation.\n",
    );
    ok(
      publicationRun(kit, process.execPath, [
        "scripts/work-orders.mjs",
        "index",
      ]),
      "target records index",
    );
    commit(kit, "docs: record target validation links");
    const targetSurfaces = publicationReleaseObserve([
      "scripts/release.mjs",
      "check-surfaces",
      "--committed",
      "WO-002",
    ]);
    assert.match(targetSurfaces.stdout, /target order records no release/u);
    const targetReadme = readFileSync(join(kit, "README.md"), "utf8");
    write(
      kit,
      "README.md",
      targetReadme.replace(
        "<!-- DOTLN-RELEASE-END -->",
        "A second release claim.\n<!-- DOTLN-RELEASE-END -->",
      ),
    );
    commit(kit, "test: extra release line");
    assert.notEqual(
      publicationRun(kit, process.execPath, [
        "scripts/release.mjs",
        "check-surfaces",
        "--committed",
        "WO-002",
      ]).status,
      0,
    );
    write(kit, "README.md", targetReadme);
    commit(kit, "docs: restore single release line");
    publicationGit(origin, ["tag", "v0.2.0", "main"]);
    const olderClaim = publicationRun(kit, process.execPath, [
      "scripts/release.mjs",
      "check-surfaces",
      "--committed",
      "WO-002",
    ]);
    assert.notEqual(olderClaim.status, 0);
    assert.match(`${olderClaim.stdout}${olderClaim.stderr}`, /release-block/u);
    publicationGit(origin, ["tag", "-d", "v0.2.0"]);
    const targetSegment = "docs/control/orders/WO-002.jsonl",
      segmentBytes = readFileSync(join(kit, targetSegment), "utf8");
    const selfPublish = () =>
      publicationRun(kitMain, process.execPath, [
        "scripts/worktree.mjs",
        "publish",
        "WO-002",
        "--title",
        "docs: record target validation",
        "--body-file",
        "publication-body.md",
      ]);
    write(
      kit,
      targetSegment,
      targetEvents
        .filter((event) => event.type !== "TargetRecordsCommitted")
        .map(JSON.stringify)
        .join("\n") + "\n",
    );
    commit(kit, "test: omit records binding");
    const unrecorded = selfPublish();
    assert.notEqual(unrecorded.status, 0);
    assert.match(unrecorded.stderr, /no TargetRecordsCommitted/u);
    assert.equal(existsSync(forge.log), false);
    write(kit, targetSegment, segmentBytes);
    commit(kit, "docs: restore records binding");
    write(kit, "docs/evidence/WO-002/decisions.md", "Duplicate decisions.\n");
    commit(kit, "test: duplicate moved decisions");
    const copied = selfPublish();
    assert.notEqual(copied.status, 0);
    assert.match(copied.stderr, /adds moved target records.*decisions.md/u);
    assert.equal(existsSync(forge.log), false);
    rmSync(join(kit, "docs/evidence/WO-002/decisions.md"));
    commit(kit, "docs: retain target record links");
    // The body names exactly the criterion-record lines the order's record
    // gives, so the operator never merges on a stale reading; a target order's
    // records body carries them by hand, and this order's record holds none,
    // so a body naming one is refused (WO-249, WO-257).
    const reviewedBody = readFileSync(join(kit, "publication-body.md"), "utf8");
    write(
      kit,
      "publication-body.md",
      `${reviewedBody}\n<!-- dotln-criterion-records:start -->\n\n- Criterion 3: defective (bookkeeping) by ordinal 9; npm run resume -- retract 9 --work-order WO-002 in the order's worktree undoes a wrong record before the merge.\n\n<!-- dotln-criterion-records:end -->\n`,
    );
    commit(kit, "test: name a record the control lacks");
    const staleRecords = selfPublish();
    assert.notEqual(staleRecords.status, 0);
    assert.match(
      staleRecords.stderr,
      /publication-body\.md: the body names criterion records the order's record no longer holds; a target order's records publication body carries these lines, written by hand as its last block, since release preparation writes nothing for a target order:\n\(none\)\nRemove the lines, commit the body and publish again\./u,
    );
    assert.equal(existsSync(forge.log), false);
    write(kit, "publication-body.md", reviewedBody);
    commit(kit, "docs: restore reviewed body");
    const targetPublication = ok(
      publicationRun(kitMain, process.execPath, [
        "scripts/worktree.mjs",
        "publish",
        "WO-002",
        "--target-worktree",
        "--branch",
        "fix/reviewed-target-text",
        "--title",
        "fix: preserve reviewed target text",
        "--body-file",
        "publication-body.md",
      ]),
      "publish exported target branch",
    );
    assert.ok(targetPublication.stdout.includes(records.commit));
    assert.equal(
      publicationGit(targetOrigin, ["rev-parse", "fix/reviewed-target-text"]),
      records.commit,
    );
    const recordPublication = ok(
      publicationRun(kitMain, process.execPath, [
        "scripts/worktree.mjs",
        "publish",
        "WO-002",
        "--title",
        "docs: record target validation",
        "--body-file",
        "publication-body.md",
      ]),
      "publish exported records branch without release notes",
    );
    assert.match(recordPublication.stdout, /target order records no release/u);
    assert.match(
      readFileSync(forge.body, "utf8"),
      /No launchpad code changed/u,
    );
    publicationGit(kitMain, [
      "merge",
      "--no-ff",
      "-qm",
      "Merge target records",
      "wo-002",
    ]);
    publicationGit(kitMain, ["push", "-q", "origin", "main"]);
    const forgeCheckout = join(scratch, "forge-merge");
    publicationGit(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      targetOrigin,
      forgeCheckout,
    ]);
    configure(forgeCheckout);
    publicationGit(forgeCheckout, [
      "merge",
      "--no-ff",
      "-qm",
      "Merge target change",
      "origin/fix/reviewed-target-text",
    ]);
    publicationGit(forgeCheckout, ["push", "-q", "origin", "main"]);
    const close = ok(
      publicationRun(kitMain, process.execPath, [
        "scripts/release.mjs",
        "close",
        "WO-002",
        "--publish",
      ]),
      "close exported target order",
    );
    assert.match(close.stdout, /no-release/u);
    assert.doesNotMatch(close.stdout, /Cleanup: blocked/u);
    assert.equal(existsSync(kit), false);
    assert.equal(existsSync(target), false);
    assert.equal(publicationGit(kitMain, ["tag", "--list"]), "v99.0.0");
    assert.equal(publicationGit(targetClone, ["tag", "--list"]), "");
    const card = readFileSync(
      join(kitMain, "docs/work-orders/HISTORY.md"),
      "utf8",
    );
    assert.ok(card.includes(records.commit));
    assert.match(card, /Records: target/u);
    for (const row of records.records) assert.ok(card.includes(row.path));
    assert.ok(!card.includes("../evidence/WO-002/decisions.md"));
    console.log(`INSTANCE-RELEASE-PROBE ${JSON.stringify(releaseRows)}`);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
});

// The v0.81.0 release commit on core's main. Its export carries v0.81.0's own
// scripts and compiled runtime; only this checkout's dependencies are shared.
const v0810 = "3b5e29e4d36956b680ac1339aeeca887947e7987";

// The commands in the kit guide's fenced block after the named sentence, split
// into words; the block holds only literal, unquoted words.
const documentedCommands = (readme, sentence) => {
  const from = readme.indexOf(sentence);
  assert.notEqual(from, -1, `Kit guide names: ${sentence}`);
  const block = /```sh\n([^`]*)```/u.exec(readme.slice(from));
  assert.ok(block, `Kit guide block after: ${sentence}`);
  return block[1]
    .trim()
    .split("\n")
    .map((line) => line.trim().split(/\s+/u));
};

test("an instance exported at v0.81.0 takes this release by the kit guide's procedure", () => {
  const scratch = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-legacy-update-")),
  );
  // This case's forge double never reaches the other case's environment.
  const local = { ...env };
  // The kit guide runs these commands from a standalone shell. Archived code
  // cannot parse this release's wider scheduler declaration; retain its
  // finite standalone deadlines and the inherited host reservation.
  for (const key of [
    "DOTLN_GATE_LOAD_CLASS",
    "DOTLN_GATE_CONCURRENCY",
    "DOTLN_GATE_LOAD_FACTOR",
    "DOTLN_GATE_CAPACITY",
  ])
    delete local[key];
  try {
    const forgeBase = join(scratch, "forge");
    mkdirSync(forgeBase);
    const starterOrigin = join(scratch, "starter.git"),
      forkOrigin = join(scratch, "fork.git");
    const starterUrl = "https://github.com/dotln-fixture/starter-fixture.git",
      forkUrl = "https://github.com/dotln-fixture/fork.git";
    const forge = installTargetPublicationFixture(forgeBase, local, [
      { url: starterUrl, origin: starterOrigin },
      { url: forkUrl, origin: forkOrigin },
    ]);
    const exec = (cwd, file, args) => run(cwd, file, args, local);
    const lgit = (cwd, args) =>
      ok(exec(cwd, "git", args), `git ${args.join(" ")}`).stdout.trim();
    const node = (cwd, args, label) =>
      ok(exec(cwd, process.execPath, args), label);
    const setup = (root) => {
      for (const [key, value] of [
        ["user.name", "Fixture Operator"],
        ["user.email", "fixture@example.invalid"],
        ["maintenance.auto", "false"],
        ["commit.gpgsign", "false"],
      ])
        lgit(root, ["config", key, value]);
    };
    const record = (root, message) => {
      lgit(root, ["add", "."]);
      lgit(root, [
        "-c",
        "maintenance.auto=false",
        "commit",
        "--signoff",
        "-qm",
        message,
      ]);
    };

    // Core's history holds v0.81.0's tree, whose own launchpad exports the
    // starter, then this checkout's tree as the next release.
    const core = join(scratch, "core");
    mkdirSync(core);
    const archive = join(scratch, "v0.81.0.tar");
    lgit(repository, [
      "archive",
      "--format=tar",
      "-o",
      archive,
      v0810,
      ...[
        ".gitignore",
        ".prettierignore",
        ".prettierrc.json",
        "LICENSE",
        "LICENSE-docs",
        "NOTICE",
        "corpus",
        "package-lock.json",
        "package.json",
        "packages",
        "scripts",
        "tsconfig.json",
        "docs/LEGAL.md",
        "docs/PLAYBOOK.md",
        "docs/product/07-execution-guide.md",
        "docs/product/08-publication-compiler.md",
        "docs/publication/implementation-overlay-template.md",
      ],
    ]);
    ok(spawnSync("tar", ["-xf", archive, "-C", core]), "extract v0.81.0");
    lgit(core, ["init", "-q", "-b", "main"]);
    excludeFixtureOwnership(core);
    setup(core);
    lgit(core, [
      "remote",
      "add",
      "origin",
      "https://github.com/dotln-fixture/core.git",
    ]);
    record(core, "v0.81.0 core");
    linkDependencies(core);
    const exported = join(scratch, "export");
    node(core, ["scripts/launchpad.mjs", "export", exported], "v0.81.0 export");
    setup(exported);
    record(exported, "exported instance");
    lgit(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      "--bare",
      exported,
      starterOrigin,
    ]);
    lgit(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      "--bare",
      starterOrigin,
      forkOrigin,
    ]);
    // The export's commit leaves thousands of loose objects in both bare
    // origins, so a push into one could start a detached gc --auto that a
    // later clone of it races; the fixture runs none (WO-258-D031).
    for (const origin of [starterOrigin, forkOrigin])
      for (const [key, value] of [
        ["gc.auto", "0"],
        ["receive.autogc", "false"],
        ["maintenance.auto", "false"],
      ])
        lgit(origin, ["config", key, value]);
    const starter = join(scratch, "starter");
    lgit(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      starterUrl,
      starter,
    ]);
    setup(starter);

    // The fork verifies WO-001 on main with v0.81.0's own scripts and leaves
    // every record uncommitted.
    const fork = join(scratch, "fork");
    lgit(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      forkUrl,
      fork,
    ]);
    setup(fork);
    lgit(fork, ["remote", "add", "upstream", starterUrl]);
    linkDependencies(fork);
    write(
      fork,
      "docs/control/local/terms.txt",
      "refuse: SyntheticForbiddenTerm\n",
    );
    write(
      fork,
      "docs/intake/fork.md",
      "Ignored synthetic intake stays in main.\n",
    );
    const resume = (root, ...args) =>
      ok(
        exec(root, process.execPath, ["scripts/resume.mjs", ...args]),
        `resume ${args[0]}`,
      );
    const savedRecords = verifyFirstOrder(fork, resume);
    assert.equal(parse(resume(fork, "status", "--json")).phase, "verified");
    for (const path of firstOrderRecords)
      assert.equal(lgit(fork, ["ls-files", "--", path]), "", path);
    // A fork-local edit to a seed the refresh rewrites survives recovery.
    const recoveryNote = "\nRecovery fixture work.\n";
    write(
      fork,
      "README.md",
      readFileSync(join(fork, "README.md"), "utf8") + recoveryNote,
    );
    // v0.81.0's README had the fork generate its indexes on main with its own
    // scripts, which leaves the lineage index untracked there.
    node(fork, ["scripts/lineage.mjs", "index"], "v0.81.0 lineage index");
    ok(exec(fork, "npm", ["run", "--silent", "meta"]), "v0.81.0 meta");

    // Release close refreshes the starter from this checkout's tree.
    lgit(core, ["rm", "-rq", "."]);
    copyCoreSource(core);
    write(core, "docs/siblings/siblings.json", {
      schemaVersion: 1,
      siblings: [
        {
          id: "starter-fixture",
          purpose: "Fixture export",
          relation: { kind: "export", coreCommit: null },
          capabilityRows: [],
        },
      ],
    });
    write(core, "docs/control/local/repository-clones.json", {
      "starter-fixture": starter,
    });
    record(core, "this release");
    lgit(core, ["tag", "v0.82.0"]);
    linkDependencies(core);
    const head = lgit(core, ["rev-parse", "HEAD"]);
    const refreshed = node(
      core,
      [
        "--input-type=module",
        "-e",
        `import {refreshStarters} from './scripts/lib/starter-refresh.mjs'; console.log('REFRESH '+JSON.stringify(await refreshStarters({main:process.cwd(),head:${JSON.stringify(head)},tag:'v0.82.0'})));`,
      ],
      "refresh the v0.81.0 starter",
    );
    const refreshRow = JSON.parse(
      refreshed.stdout
        .split("\n")
        .find((line) => line.startsWith("REFRESH "))
        .slice(8),
    )[0];
    assert.equal(refreshRow.outcome, "refreshed", JSON.stringify(refreshRow));
    assert.deepEqual(refreshRow.rewrittenSeeds, [
      ".gitignore",
      // Its operator record gains the sentence on standing rules (WO-254).
      "AI-HARNESS-SECURITY.md",
      "CLAUDE.md",
      "docs/control/budgets.json",
      // Its map still holds the bytes its own export wrote, so the refresh
      // brings it to the current one (WO-281).
      "docs/README.md",
      "docs/repositories/README.md",
      "docs/work-orders/WO-001-environment-truth.md",
      "docs/workstreams/README.md",
      "README.md",
    ]);
    assert.equal(
      readFileSync(join(starter, "docs/README.md"), "utf8"),
      readFileSync(join(core, "scripts/kit/docs-map.template.md"), "utf8"),
      "the refreshed starter carries the current documentation map",
    );
    assert.equal(
      readFileSync(join(starter, "docs/workstreams/README.md"), "utf8"),
      readFileSync(join(core, "scripts/kit/workstream.template.md"), "utf8"),
      "the refreshed starter carries the current workstream convention",
    );
    // The refresh adds every export seed the starter lacked, the lineage index
    // among them (WO-258-D012), so a new fork of the refreshed starter carries
    // it; the kit guide's first step still tells an older, unrefreshed fork how
    // to generate it.
    const newFork = join(scratch, "new-fork");
    lgit(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      starterUrl,
      newFork,
    ]);
    // Step 1's sentence as WO-258's write-back states it: the refresh adds
    // the lineage index from v0.121.0, so only an older, unrefreshed fork
    // generates it.
    const firstStep = readFileSync(
      join(newFork, "docs/KIT.md"),
      "utf8",
    ).replace(/\s+/gu, " ");
    assert.ok(
      firstStep.includes(
        "If `docs/lineage/README.md` is absent, as in a fork of a starter exported by an older release and not refreshed since v0.121.0",
      ) &&
        firstStep.includes(
          "run `node scripts/lineage.mjs index` and commit the generated index with the fork's setup commit",
        ),
      "the first step tells an older fork to generate and commit the index",
    );
    const indexed = exec(newFork, process.execPath, [
      "scripts/lineage.mjs",
      "index",
      "--check",
    ]);
    assert.equal(indexed.status, 0, indexed.stderr);
    // The fork's setup changes no tracked file: the index was the only one.
    setup(newFork);
    assert.equal(lgit(newFork, ["status", "--porcelain"]), "");
    node(
      newFork,
      ["scripts/lineage.mjs", "index", "--check"],
      "check the new fork's index",
    );

    // v0.81.0's own reader refuses the kit path this release adds, so the
    // kit guide previews with the incoming revision's launchpad instead.
    lgit(fork, ["fetch", "-q", "upstream"]);
    const own = exec(fork, process.execPath, [
      "scripts/launchpad.mjs",
      "preview",
      "--from",
      "upstream/main",
    ]);
    assert.notEqual(own.status, 0);
    assert.match(
      own.stderr,
      /^error: malformed prior manifest entry in upstream\/main:KIT-MANIFEST\.json: \S+$/mu,
    );
    const guide = lgit(fork, ["show", "upstream/main:docs/KIT.md"]);
    const prose = guide.replace(/\s+/gu, " ");
    const recovery = prose.slice(
      prose.indexOf("The session in `main` first stops competing writers"),
      prose.indexOf("The operator then opens a session in `wo-001`"),
    );
    const restoredAt = recovery.indexOf("apply <stash hash>");
    const statusAt = recovery.indexOf("`npm run resume -- status`");
    assert.ok(
      restoredAt >= 0 && statusAt > restoredAt,
      "the recorded phase is checked after restoring the saved stash",
    );
    // The worktree's files belong to the session opened there.
    assert.ok(
      prose.includes(
        "The session started in `main` writes no other file in that worktree",
      ),
    );
    // The session opened in the worktree prepares it first: what the guide
    // says that session does opens with the bootstrap and the terms list.
    // The sentence's paragraph and the numbered list under it, however
    // long either grows: no window of characters.
    const blocks = guide
      .split(/\n{2,}/u)
      .map((block) => block.replace(/\s+/gu, " ").trim());
    const openedAt = blocks.findIndex((block) =>
      block.includes("The operator then opens a session in `wo-001`"),
    );
    let listEnd = openedAt + 1;
    while (listEnd < blocks.length && /^\d+\. /u.test(blocks[listEnd]))
      listEnd += 1;
    const opened = blocks.slice(Math.max(openedAt, 0), listEnd).join(" ");
    assert.ok(
      openedAt >= 0 &&
        opened.includes("runs `node scripts/bootstrap.mjs`") &&
        opened.includes("registers its own ignored local-terms list"),
      "the session in the worktree runs the bootstrap and registers its terms list first",
    );
    assert.ok(!prose.includes("The session moves to that directory"));
    // The export seeds the lineage index and bootstrap never writes it.
    assert.ok(
      !prose.includes("bootstrap generates it if an older instance lacks it"),
    );
    assert.ok(!prose.includes("Two READMEs are generated rather than seeded"));
    // The phrase itself points an older session at the current kit guide.
    assert.ok(
      prose.includes(
        "recover WO-001 into its own worktree by the refreshed starter's kit guide",
      ),
    );
    // The steps below follow the recovery and update pull request paragraphs.
    for (const sentence of [
      "The update reaches the instance's `main` through its own update pull request",
      "reviews and merges with a merge commit, so `main` keeps the starter's history",
      // The instance's own repository alone: a target's merge method is
      // its team's (WO-276 Part M).
      "The operator merges each pull request of the instance's own repository with a merge commit",
      "If `git status --porcelain --untracked-files=all` then lists an untracked lineage index (`docs/lineage/README.md` under the default documentation root), the session deletes that file before the stash",
      "the export seeds it, and bootstrap never writes it. For an older export, step 1 or the update branch of [Taking upstream updates](#taking-upstream-updates) generates and commits it",
      "regenerates it after ledger edits and generates it for an older export, in step 1 of the setup or on the update branch. Bootstrap never writes it",
    ])
      assert.ok(prose.includes(sentence), sentence);
    const manifest = readFileSync(join(fork, "KIT-MANIFEST.json"));
    const worktrees = lgit(fork, ["worktree", "list", "--porcelain"]);
    const status = lgit(fork, ["status", "--porcelain=v1"]);
    let preview;
    for (const [program, ...args] of documentedCommands(
      guide,
      "Inside an instance, its own session takes a starter update",
    )) {
      assert.ok(["git", "node"].includes(program), program);
      const result = ok(
        exec(fork, program === "node" ? process.execPath : program, args),
        `documented ${program} ${args.join(" ")}`,
      );
      if (program === "node") preview = result.stdout;
    }
    assert.match(
      preview,
      /^kit files: \d+ replaced; \d+ added; \d+ removed; 0 refused; \d+ unchanged\.$/mu,
    );
    assert.match(
      preview,
      /^add: docs\/releases\/tag-manifest\.template\.json$/mu,
    );
    assert.match(
      preview,
      new RegExp(`^incoming: ${head} \\(v0\\.82\\.0\\)$`, "mu"),
    );
    // The preview writes nothing and leaves no worktree behind.
    assert.deepEqual(readFileSync(join(fork, "KIT-MANIFEST.json")), manifest);
    assert.equal(lgit(fork, ["worktree", "list", "--porcelain"]), worktrees);
    assert.equal(lgit(fork, ["status", "--porcelain=v1"]), status);

    // As the kit guide directs, the session deletes the untracked generated
    // lineage index before the stash: the update branch commits that path,
    // and a stash holding it could not be applied over the committed copy.
    assert.match(
      lgit(fork, ["status", "--porcelain", "--untracked-files=all"]),
      /^\?\? docs\/lineage\/README\.md$/mu,
    );
    rmSync(join(fork, "docs/lineage/README.md"));
    // The update reaches the fork's main through its own pull request, merged
    // with a merge commit, before wo-001 is cut from that main.
    lgit(fork, [
      "stash",
      "push",
      "--include-untracked",
      "-m",
      "WO-001 main recovery",
    ]);
    const stash = lgit(fork, ["rev-parse", "refs/stash"]);
    lgit(fork, ["switch", "-q", "-c", "chore/starter-update"]);
    lgit(fork, ["merge", "-q", "upstream/main"]);
    linkDependencies(fork);
    node(fork, ["scripts/harness.mjs", "emit"], "re-emit the update");
    node(fork, ["scripts/lineage.mjs", "index"], "index the update branch");
    if (lgit(fork, ["status", "--porcelain=v1"]))
      record(fork, "chore: re-emit");
    lgit(fork, ["push", "-q", "origin", "chore/starter-update"]);
    write(
      scratch,
      "update-body.md",
      "## Result\n\nTake the refreshed starter.\n",
    );
    ok(
      exec(fork, "gh", [
        "pr",
        "create",
        "--repo",
        "dotln-fixture/fork",
        "--base",
        "main",
        "--head",
        "chore/starter-update",
        "--title",
        "chore: take starter v0.82.0",
        "--body-file",
        join(scratch, "update-body.md"),
      ]),
      "open the update pull request",
    );
    const forgeMerge = join(scratch, "forge-merge");
    lgit(scratch, [
      "-c",
      "maintenance.auto=false",
      "clone",
      "-q",
      forkOrigin,
      forgeMerge,
    ]);
    setup(forgeMerge);
    lgit(forgeMerge, [
      "merge",
      "--no-ff",
      "-q",
      "-m",
      "Merge pull request #7 from chore/starter-update",
      "origin/chore/starter-update",
    ]);
    lgit(forgeMerge, ["push", "-q", "origin", "main"]);
    lgit(fork, ["switch", "-q", "main"]);
    lgit(fork, ["fetch", "-q", "origin"]);
    lgit(fork, ["merge", "--ff-only", "-q", "origin/main"]);
    node(fork, ["scripts/bootstrap.mjs"], "bootstrap main after the update");
    assert.equal(
      lgit(fork, ["status", "--porcelain", "--untracked-files=all"]),
      "",
    );
    assert.equal(
      lgit(fork, ["rev-parse", "main"]),
      lgit(fork, ["rev-parse", "origin/main"]),
    );
    // main keeps the starter's history, so the next update merges cleanly.
    lgit(fork, ["merge-base", "--is-ancestor", "upstream/main", "main"]);
    const recovered = join(scratch, "fork-wo001");
    lgit(fork, ["worktree", "add", "-q", "-b", "wo-001", recovered, "main"]);
    const applied = exec(recovered, "git", ["stash", "apply", stash]);
    if (applied.status !== 0) {
      // Both the upstream guidance and the saved local work can append to
      // the README. Follow the documented conflict inspection, preserving
      // the complete updated seed and the exact saved local addition.
      assert.equal(applied.status, 1, applied.stderr);
      assert.equal(
        lgit(recovered, ["diff", "--name-only", "--diff-filter=U"]),
        "README.md",
      );
      const readmeAt = (revision) =>
        ok(
          exec(recovered, "git", ["show", `${revision}:README.md`]),
          `README at ${revision}`,
        ).stdout;
      assert.equal(readmeAt(stash), readmeAt(`${stash}^1`) + recoveryNote);
      assert.match(
        readFileSync(join(recovered, "README.md"), "utf8"),
        /^<<<<<<< Updated upstream$/mu,
      );
      const resolvedReadme = readmeAt("HEAD") + recoveryNote;
      write(recovered, "README.md", resolvedReadme);
      lgit(recovered, ["add", "README.md"]);
      assert.equal(
        readFileSync(join(recovered, "README.md"), "utf8"),
        resolvedReadme,
      );
    }
    // The applied stash leaves the update's committed lineage index intact.
    assert.equal(
      readFileSync(join(recovered, "docs/lineage/README.md"), "utf8"),
      ok(
        exec(recovered, "git", ["show", "HEAD:docs/lineage/README.md"]),
        "committed lineage index",
      ).stdout,
    );

    // The session opened in wo-001 prepares and registers its own files.
    linkDependencies(recovered);
    node(recovered, ["scripts/bootstrap.mjs"], "bootstrap wo-001");
    write(
      recovered,
      "docs/control/local/terms.txt",
      readFileSync(join(fork, "docs/control/local/terms.txt"), "utf8"),
    );
    for (const [path, bytes] of savedRecords)
      assert.deepEqual(readFileSync(join(recovered, path)), bytes, path);
    assert.match(
      readFileSync(join(recovered, "README.md"), "utf8"),
      /Recovery fixture work/u,
    );
    assert.equal(lgit(fork, ["rev-parse", "refs/stash"]), stash);
    assert.ok(existsSync(join(fork, "docs/intake/fork.md")));
    assert.equal(
      parse(resume(recovered, "status", "--json")).phase,
      "verified",
    );
    node(
      recovered,
      ["scripts/release.mjs", "prepare", "--local"],
      "prepare the recovered order",
    );
    // The final review is dispatched by this release's scripts, so it ends
    // with its record; the handoff and the verification before it were
    // completed by v0.81.0's and hold none.
    resume(recovered, "final-review");
    write(recovered, "docs/final-reviews/WO-001/FINAL-001.md", report);
    phaseRecord(recovered, local, [
      "final-review-result",
      "pass",
      ...actorArgs,
    ]);
    resume(recovered, "final-review-result", "pass", ...actorArgs);
    for (const [path, bytes] of savedRecords)
      assert.deepEqual(
        readFileSync(join(recovered, path)).subarray(0, bytes.length),
        bytes,
        `${path} survives final review`,
      );
    record(recovered, "docs: record recovered environment");
    node(
      recovered,
      ["scripts/release.mjs", "check-surfaces", "--committed", "WO-001"],
      "committed recovered release surfaces",
    );
    write(
      recovered,
      "publication-body.md",
      "# WO-001\n\n## Result\n\nRecord the recovered environment.\n",
    );
    record(recovered, "docs: describe recovery");
    // wo-001's pull request carries only WO-001's own commits.
    assert.deepEqual(
      lgit(recovered, ["log", "--format=%s", "origin/main..HEAD"]).split("\n"),
      ["docs: describe recovery", "docs: record recovered environment"],
    );
    const changed = lgit(recovered, [
      "diff",
      "--name-only",
      "origin/main...HEAD",
    ]).split("\n");
    assert.ok(!changed.includes("KIT-MANIFEST.json"), changed.join(", "));
    assert.ok(
      changed.every((path) => !path.startsWith("scripts/")),
      changed.join(", "),
    );
    const published = exec(fork, process.execPath, [
      "scripts/worktree.mjs",
      "publish",
      "WO-001",
      "--title",
      "docs: record recovered environment",
      "--body-file",
      "publication-body.md",
    ]);
    const output = `${published.stdout}${published.stderr}`;
    assert.match(published.stdout, /^PASS /mu);
    assert.notEqual(published.status, 0);
    assert.match(output, /notes.*missing|missing.*notes/u);
    assert.doesNotMatch(output, /^FAIL /mu);
    assert.deepEqual(
      readFileSync(forge.log, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line))
        .filter(([group, verb]) => group === "pr" && verb === "create")
        .map((args) => args[args.indexOf("--head") + 1]),
      ["chore/starter-update"],
      "only the update pull request was opened",
    );
    // The recovered order's merge must not collide with generated untracked
    // files on main, and the next ordinary start must accept that checkout.
    lgit(fork, ["merge", "--ff-only", "wo-001"]);
    assert.equal(
      lgit(fork, ["status", "--porcelain", "--untracked-files=all"]),
      "",
    );
    write(
      fork,
      "docs/work-orders/WO-002-next.md",
      "# WO-002 — Next order (v0.1.1)\n\n**Model:** any capable model.\n**Effort:** executor max; verifier xhigh; reviewer xhigh.\n**Track:** delivery\n**Release classification:** patch.\n\n**Acceptance criteria:**\n\n1. The next order starts.\n",
    );
    record(fork, "docs: plan next order");
    lgit(fork, ["push", "origin", "main"]);
    node(
      fork,
      [
        "scripts/worktree.mjs",
        "start",
        "WO-002",
        "docs/work-orders/WO-002-next.md",
      ],
      "start after the documented update",
    );
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
});
