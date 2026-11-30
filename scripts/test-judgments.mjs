import test from "node:test";
import assert from "node:assert/strict";
import { execFile, spawnSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fold, parseControlEvents } from "./lib/control.mjs";
import { copyFixtureFiles } from "./lib/fixture-inputs.mjs";
import { isolatedGitEnvironment, spawnGit } from "./lib/git.mjs";
import { sha256Bytes } from "./lib/off-ramps.mjs";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "./lib/temporary-roots.mjs";
import { installBeaconFixture } from "./test-beacon-fixture.mjs";

const source = resolve(import.meta.dirname, "..");
const order = "WO-999";
const orderPath = `docs/work-orders/${order}-fixture.md`;
const segment = `docs/control/orders/${order}.jsonl`;
const capture = "docs/intake/judgment-ceiling.txt";
const words = "Admit one more failed judgment in this fixture.\n";
const actor = {
  harness: "human",
  harnessVersion: "not-applicable",
  model: "human",
  effort: "unknown",
  source: "operator-attested",
};
const actorFlags = [
  "--harness",
  actor.harness,
  "--harness-version",
  actor.harnessVersion,
  "--model",
  actor.model,
  "--effort",
  actor.effort,
  "--source",
  actor.source,
];
const authority = [
  "# WO-999 — judgment fixture",
  "",
  "**Model:** any.",
  "**Effort:** executor any; verifier any; reviewer any.",
  "**Objective:** exercise a judgment.",
  "",
  "**Acceptance criteria (all required)**",
  "",
  "1. The fixture records its result.",
  "",
].join("\n");

function ownedRoot(t) {
  const root = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-judgments-")),
  );
  t.after(() => removeTemporaryPath(root, { recursive: true, force: true }));
  return root;
}

function write(root, file, bytes) {
  mkdirSync(dirname(join(root, file)), { recursive: true });
  writeFileSync(join(root, file), bytes);
}

function writeEvents(root, events) {
  write(
    root,
    segment,
    events.map((row) => JSON.stringify(row)).join("\n") + "\n",
  );
}

const readEvents = (root) =>
  parseControlEvents(readFileSync(join(root, segment), "utf8"));
const event = (type, fields = {}) => ({
  schemaVersion: 1,
  type,
  workOrderId: order,
  recordedAt: "2026-11-29T00:00:00.000Z",
  ...fields,
});
const activation = event("WorkOrderActivated", {
  workOrderPath: orderPath,
  effortDeclarationValidated: true,
});
const ready = event("ImplementationReady", { actor, unmetCriteria: [] });

const regression = {
  id: "F1",
  route: "blocking",
  class: "escape",
  summary: "A prior result disappeared.",
  basis: { regression: "The fixture kept the prior result." },
  reproduction: `docs/evidence/${order}/prior-result.txt`,
};
function reportText(verdict, findings = []) {
  const judgment =
    verdict === "pass" || findings.length
      ? "**Criterion 1:** met. The fixture recorded its result."
      : "**Criterion 1:** unmet. The fixture lost its result.";
  return [
    "# Fixture judgment",
    "",
    `**Actor attestation:** ${JSON.stringify(actor)}`,
    "",
    "**Process cost:** unknown; cause no-session",
    "",
    judgment,
    "",
    "<!-- dotln-findings:start -->",
    JSON.stringify(findings),
    "<!-- dotln-findings:end -->",
    "",
  ].join("\n");
}

function reportPath(id) {
  return `docs/${id.startsWith("VER-") ? "verifications" : "final-reviews"}/${order}/${id}.md`;
}

// Older completions lack the judgment and returned fields. Both formats
// carry the digest of the report the result command actually judged.
function resultEvents(id, verdict, judgment) {
  const verification = id.startsWith("VER-");
  const kind = verification ? "Verification" : "FinalReview";
  const identity = {
    [verification ? "verificationId" : "finalReviewId"]: id,
    reportPath: reportPath(id),
  };
  return [
    event(`${kind}Requested`, identity),
    event(`${kind}Completed`, {
      ...identity,
      verdict,
      actor,
      reportHash: sha256Bytes(reportText(verdict)),
      ...(judgment
        ? { judgment, returned: { criteria: ["1"], findings: [], report: id } }
        : {}),
    }),
  ];
}

function repairAfter(id) {
  return [
    event("RepairRequested", {
      sourceFindingId: id,
      sourceReportPath: reportPath(id),
    }),
    event("RepairCompleted", { actor, unmetCriteria: [] }),
  ];
}
const counted = (failed, level = "refuse", ceiling = 3) => ({
  failed,
  ceiling,
  level,
});
const mixed = (last = counted(3)) => [
  activation,
  ready,
  ...resultEvents("VER-001", "fail", counted(1)),
  ...repairAfter("VER-001"),
  ...resultEvents("VER-002", "pass"),
  ...resultEvents("FINAL-001", "fail", counted(2)),
  ...repairAfter("FINAL-001"),
  ...resultEvents("VER-003", "fail", last),
];
const accepted = (hold, ceiling) =>
  event("DispatchBoundAccepted", {
    phase: "held",
    metric: "failedJudgments",
    ceiling,
    hold,
    reason: "One more",
    capture,
    captureHash: sha256Bytes(words),
    actor,
  });

function replay(t, events) {
  const root = ownedRoot(t);
  writeEvents(root, events);
  return fold(readEvents(root));
}

const row = (criterion, number, title, run) =>
  test(`WO-293 criterion ${criterion} row ${number}: ${title}`, run);

row(1, 1, "the third mixed failure holds the order", (t) => {
  assert.equal(replay(t, mixed()).phase, "held");
});
row(1, 2, "the hold names the judgment bound", (t) => {
  assert.equal(replay(t, mixed()).hold?.reason, "judgment-bound");
});
for (const [number, level] of [
  [3, "advise"],
  [4, "off"],
]) {
  row(1, number, `a third failure at ${level} admits repair`, (t) => {
    assert.equal(replay(t, mixed(counted(3, level))).phase, "needs-fix");
  });
}
row(1, 5, "the fold refuses a copied count", (t) => {
  assert.throws(() => replay(t, mixed(counted(4))), /judgment\.failed/u);
});
row(1, 6, "an acceptance releases its hold", (t) => {
  assert.equal(
    replay(t, [...mixed(), accepted("VER-003", 5)]).phase,
    "needs-fix",
  );
});
row(1, 7, "the fourth judgment reads the accepted ceiling", (t) => {
  const events = [
    ...mixed(),
    accepted("VER-003", 5),
    ...repairAfter("VER-003"),
    ...resultEvents("VER-004", "fail", counted(4, "refuse", 5)),
  ];
  assert.equal(replay(t, events).phase, "needs-fix");
});
row(1, 8, "a new activation starts its own count", (t) => {
  const withdrawn = event("WorkOrderWithdrawn", {
    disposition: "superseded",
    reason: "Changed revision",
    orderHash: sha256Bytes(authority),
    capture,
    captureHash: sha256Bytes(words),
    actor,
  });
  assert.equal(
    replay(t, [
      ...mixed(),
      withdrawn,
      activation,
      ready,
      ...resultEvents("VER-004", "fail", counted(1)),
    ]).phase,
    "needs-fix",
  );
});

// Run the build-free lifecycle in an owned checkout. Only the command
// under test produces new judgments. Historical events may be supplied
// to exercise a fixture created by an earlier version.
function checkout(t, { level, history = [activation, ready] } = {}) {
  const parent = ownedRoot(t);
  const root = join(parent, "repo");
  mkdirSync(root);
  copyFixtureFiles(
    source,
    root,
    "scripts/test-verification-review.fixture-inputs.json",
  );
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  cpSync(join(source, ".gitignore"), join(root, ".gitignore"));
  installBeaconFixture(root);
  if (level)
    write(
      root,
      "dotln.config.json",
      JSON.stringify({ version: 1, stops: { "judgment-bound": level } }) + "\n",
    );
  write(root, orderPath, authority);
  write(
    root,
    `docs/evidence/${order}/handoff.md`,
    "**Criterion 1:** met. Recorded.\n",
  );
  write(root, regression.reproduction, "Fixture observed the prior result.\n");
  write(root, capture, words);
  for (const item of history) {
    if (item.verdict) write(root, item.reportPath, reportText(item.verdict));
  }
  writeEvents(root, history);
  const env = {
    ...Object.fromEntries(
      Object.entries(process.env).filter(
        ([name]) => !/^(?:CLAUDE|CODEX|COPILOT|DOTLN_|GIT_)/u.test(name),
      ),
    ),
    ...isolatedGitEnvironment(parent),
    GIT_AUTHOR_NAME: "fixture",
    GIT_AUTHOR_EMAIL: "fixture@example.invalid",
    GIT_COMMITTER_NAME: "fixture",
    GIT_COMMITTER_EMAIL: "fixture@example.invalid",
  };
  for (const args of [
    ["init", "-q", "-b", "main"],
    ["add", "-A"],
    ["commit", "-qm", "fixture"],
    ["checkout", "-qb", "wo-999"],
  ]) {
    const git = spawnGit(args, { cwd: root, env, encoding: "utf8" });
    assert.equal(git.status, 0, git.stderr);
  }
  const run = (args, nodeArgs = []) =>
    spawnSync(
      process.execPath,
      [...nodeArgs, join(root, "scripts/resume.mjs"), ...args],
      { cwd: root, env, encoding: "utf8" },
    );
  const call = (...args) => {
    const result = run(args);
    assert.equal(result.status, 0, `${args[0]}: ${result.stderr}`);
    return result;
  };
  const status = () => JSON.parse(call("status", "--json").stdout);
  const result = (id, verdict, findings = []) => {
    const verify = id.startsWith("VER-");
    call(verify ? "verify" : "final-review");
    write(root, reportPath(id), reportText(verdict, findings));
    return call(
      verify ? "verification-result" : "final-review-result",
      verdict,
      ...actorFlags,
    );
  };
  const repair = () => {
    call("fix");
    call("repair-complete", ...actorFlags);
  };
  const accept = (ceiling) =>
    run([
      "accept-overrun",
      "failedJudgments",
      "--ceiling",
      String(ceiling),
      "--reason",
      "one more",
      "--capture",
      capture,
      "--capture-hash",
      sha256Bytes(words),
      ...actorFlags,
    ]);
  return {
    root,
    env,
    run,
    runAsync: (...args) =>
      new Promise((resolve, reject) => {
        execFile(
          process.execPath,
          [join(root, "scripts/resume.mjs"), ...args],
          { cwd: root, env, encoding: "utf8" },
          (error, stdout) => (error ? reject(error) : resolve(stdout)),
        );
      }),
    call,
    status,
    result,
    repair,
    accept,
    events: () => readEvents(root),
  };
}

function verificationHistory(count, lastJudgment) {
  const events = [activation, ready];
  for (let n = 1; n <= count; n++) {
    const id = `VER-${String(n).padStart(3, "0")}`;
    events.push(
      ...resultEvents(id, "fail", n === count ? lastJudgment : undefined),
    );
    if (n < count) events.push(...repairAfter(id));
  }
  return events;
}

function mixedResults(f) {
  f.result("VER-001", "fail");
  f.repair();
  f.result("VER-002", "pass");
  f.result("FINAL-001", "fail");
  f.repair();
  return f.result("VER-003", "fail");
}

function afterLegacyFailures(t) {
  const f = checkout(t, {
    history: [...verificationHistory(2), ...repairAfter("VER-002")],
  });
  f.result("VER-003", "fail");
  return f;
}

row(2, 1, "a first failed result records the root's count and level", (t) => {
  const f = checkout(t);
  f.result("VER-001", "fail");
  assert.deepEqual(f.events().at(-1).judgment, counted(1));
});
row(2, 2, "the result counts two legacy failures", (t) => {
  assert.equal(afterLegacyFailures(t).events().at(-1).judgment?.failed, 3);
});
row(2, 3, "one new result after two legacy failures holds the order", (t) => {
  assert.equal(afterLegacyFailures(t).status().phase, "held");
});
row(2, 4, "real verification and final-review results share a count", (t) => {
  const f = checkout(t);
  mixedResults(f);
  assert.equal(f.status().phase, "held");
});
row(2, 5, "the third result records the configured level", (t) => {
  const f = checkout(t, { level: "advise" });
  mixedResults(f);
  assert.equal(f.events().at(-1).judgment?.level, "advise");
});
row(2, 6, "the third result at advise allows attended repair", (t) => {
  const f = checkout(t, { level: "advise" });
  mixedResults(f);
  assert.equal(f.status().phase, "needs-fix");
});
row(2, 7, "the result prints the advisory it records at the ceiling", (t) => {
  const f = checkout(t, { level: "advise" });
  const result = mixedResults(f);
  const matching = f
    .events()
    .at(-1)
    .evidence.advisories.filter((line) => line.includes("judgment-bound"));
  assert.equal(
    matching.length,
    1,
    "the third judgment records one bound advisory",
  );
  assert.match(matching[0], /count 3\b/u);
  assert.match(matching[0], /ceiling 3\b/u);
  const lines = (result.stdout + result.stderr).split("\n");
  assert.equal(
    lines.filter((line) => line === `Advisory: ${matching[0]}`).length,
    1,
  );
});
row(2, 8, "the result keeps the plainly unmet criterion", (t) => {
  const f = checkout(t);
  f.result("VER-001", "fail");
  assert.deepEqual(f.events().at(-1).returned, {
    criteria: ["1"],
    findings: [],
    report: "VER-001",
  });
});
for (const [number, field, expected] of [
  [9, "findings", "F1"],
  [10, "criteria", []],
]) {
  row(2, number, `a regression without a criterion keeps its ${field}`, (t) => {
    const f = checkout(t);
    f.result("VER-001", "fail", [regression]);
    const returned = f.events().at(-1).returned;
    assert.deepEqual(
      field === "findings" ? returned?.findings?.[0]?.id : returned?.criteria,
      expected,
    );
    assert.deepEqual(returned?.findings, [
      { id: "F1", basis: regression.basis },
    ]);
  });
}
row(
  2,
  11,
  "a fresh process folds the real appended judgment without a projection",
  (t) => {
    const f = checkout(t);
    f.result("VER-001", "fail");
    f.repair();
    f.result("VER-002", "pass");
    f.result("FINAL-001", "fail");
    f.repair();
    f.call("verify");
    write(f.root, reportPath("VER-003"), reportText("fail"));
    const projection = () =>
      readFileSync(join(f.root, "docs/control/current.md"));
    const before = projection();
    // Interrupt the child immediately after the real segment append.
    const interrupt = join(dirname(f.root), "interrupt.mjs");
    writeFileSync(
      interrupt,
      [
        'import fs from "node:fs";',
        'import { syncBuiltinESMExports } from "node:module";',
        "const write = fs.writeFileSync;",
        "fs.writeFileSync = (path, data, options) => {",
        "  const result = write(path, data, options);",
        `  if (path === ${JSON.stringify(join(f.root, segment))} && options?.flag === "a") process.exit(73);`,
        "  return result;",
        "};",
        "syncBuiltinESMExports();",
        "",
      ].join("\n"),
    );
    const result = f.run(
      ["verification-result", "fail", ...actorFlags],
      ["--import", interrupt],
    );
    assert.equal(result.status, 73, result.stderr);
    assert.deepEqual(projection(), before);
    assert.equal(f.events().at(-1).verificationId, "VER-003");
    assert.equal(f.status().phase, "held");
    const recorded = f.events();
    assert.match(
      f.call("verification-result", "fail", ...actorFlags).stdout,
      /Already recorded VER-003/u,
    );
    assert.deepEqual(f.events(), recorded);
  },
);
for (const [number, title] of [
  [12, "an identical retry adopts the completion"],
  [13, "an identical retry leaves one failed judgment"],
  [14, "a different verdict names the completion it conflicts with"],
]) {
  row(2, number, title, (t) => {
    const f = checkout(t);
    f.result("VER-001", "fail");
    const retry = f.run([
      "verification-result",
      number === 14 ? "pass" : "fail",
      ...actorFlags,
    ]);
    if (number === 12) {
      assert.equal(retry.status, 0, retry.stderr);
      assert.match(retry.stdout, /VER-001/u);
    } else if (number === 13) {
      assert.deepEqual(
        f
          .events()
          .filter(
            (e) => e.type === "VerificationCompleted" && e.verdict === "fail",
          )
          .map((e) => e.verificationId),
        ["VER-001"],
      );
    } else {
      assert.notEqual(retry.status, 0);
      assert.match(retry.stderr, /VER-001/u);
    }
  });
}

const heldCheckout = (t, count = 3) =>
  checkout(t, { history: verificationHistory(count, counted(count)) });
function requireAcceptance(f, ceiling) {
  const result = f.accept(ceiling);
  assert.equal(result.status, 0, result.stderr);
  return f.status();
}
row(3, 1, "canonical status offers no next action while held", (t) => {
  assert.deepEqual(heldCheckout(t).status().legalNextActions, []);
});
row(3, 2, "canonical status names the held phase's five off-ramps", (t) => {
  assert.deepEqual(heldCheckout(t).status().legalOffRamps, [
    "accept-overrun",
    "waive",
    "withdraw",
    "correct",
    "override-record",
  ]);
});
row(3, 3, "a released order offers fix", (t) => {
  assert.deepEqual(requireAcceptance(heldCheckout(t), 4).legalNextActions, [
    "fix",
  ]);
});
row(3, 4, "a refused repair names the owner's release", (t) => {
  const result = heldCheckout(t).run(["fix"]);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /accept-overrun failedJudgments/u);
});
row(4, 1, "a ceiling of four releases a hold at three", (t) => {
  assert.equal(requireAcceptance(heldCheckout(t), 4).phase, "needs-fix");
});
row(4, 2, "a ceiling equal to the count names both in its refusal", (t) => {
  const result = heldCheckout(t).accept(3);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /count 3/u);
  assert.match(result.stderr, /ceiling 3/u);
});
row(4, 3, "answering an older hold leaves the current hold standing", (t) => {
  const events = [
    ...verificationHistory(3, counted(3)),
    accepted("VER-003", 4),
    ...repairAfter("VER-003"),
    ...resultEvents("VER-004", "fail", counted(4, "refuse", 4)),
    accepted("VER-003", 5),
  ];
  assert.equal(replay(t, events).phase, "held");
});
row(4, 4, "a ceiling of seventeen admits repair at sixteen", (t) => {
  assert.equal(requireAcceptance(heldCheckout(t, 16), 17).phase, "needs-fix");
});
row(4, 5, "status keeps the accepted absolute ceiling", (t) => {
  assert.equal(
    requireAcceptance(heldCheckout(t, 16), 17).judgments?.ceiling,
    17,
  );
});
row(4, 6, "a raised ceiling at advise lets the drive go on", (t) => {
  const f = checkout(t, {
    level: "advise",
    history: verificationHistory(3, counted(3, "advise")),
  });
  assert.equal(requireAcceptance(f, 4).route.action, "fix");
});
row(6, 1, "JSON status shows the held judgment", (t) => {
  assert.deepEqual(heldCheckout(t).status().judgments, {
    ...counted(3),
    held: true,
  });
});
row(6, 2, "text status names the count and the hold", (t) => {
  assert.match(
    heldCheckout(t).call("status").stdout,
    /^- Judgments: 3 failed of a ceiling of 3; held\.$/mu,
  );
});

test("WO-293 simultaneous results record a single hold and only its acceptance releases it", async (t) => {
  const f = checkout(t, {
    history: [...verificationHistory(2), ...repairAfter("VER-002")],
  });
  f.call("verify");
  write(f.root, reportPath("VER-003"), reportText("fail"));
  const args = ["verification-result", "fail", ...actorFlags];
  const results = await Promise.all([f.runAsync(...args), f.runAsync(...args)]);
  assert.equal(
    results.filter((stdout) => stdout.includes("Already recorded VER-003"))
      .length,
    1,
  );
  assert.equal(
    f
      .events()
      .filter(
        (row) =>
          row.type === "VerificationCompleted" &&
          row.verificationId === "VER-003",
      ).length,
    1,
  );
  assert.equal(f.status().phase, "held");
  write(
    f.root,
    "dotln.config.json",
    JSON.stringify({ version: 1, stops: { "judgment-bound": "off" } }),
  );
  assert.equal(f.status().route.stop.reason, "held");
  assert.match(
    f.run(["accept-overrun", "completeRuns", "--ceiling", "4", ...actorFlags])
      .stderr,
    /accept-overrun failedJudgments/u,
  );
  assert.equal(requireAcceptance(f, "unlimited").judgments.ceiling, null);
  f.repair();
  f.result("VER-004", "fail");
  assert.deepEqual(f.status().judgments, {
    failed: 4,
    ceiling: null,
    level: "off",
    held: false,
  });
});

test("WO-293 final-review retries require the same report, actor and verdict", (t) => {
  const f = checkout(t);
  f.result("VER-001", "pass");
  const pass = f.events().at(-1);
  assert.ok(
    !Object.hasOwn(pass, "judgment") && !Object.hasOwn(pass, "returned"),
  );
  f.result("FINAL-001", "fail", [regression]);
  const events = f.events();
  assert.deepEqual(events.at(-1).returned, {
    criteria: [],
    findings: [{ id: "F1", basis: regression.basis }],
    report: "FINAL-001",
  });
  const args = ["final-review-result", "fail", ...actorFlags];
  assert.match(f.call(...args).stdout, /Already recorded FINAL-001/u);
  const changedActor = [...args];
  changedActor[changedActor.indexOf("--model") + 1] = "other-fixture";
  for (const different of [
    changedActor,
    ["final-review-result", "pass", ...actorFlags],
  ]) {
    const refusal = f.run(different);
    assert.equal(refusal.status, 1);
    assert.match(refusal.stderr, /completion already recorded for FINAL-001/u);
  }
  write(f.root, reportPath("FINAL-001"), reportText("fail"));
  const changed = f.run(args);
  assert.equal(changed.status, 1);
  assert.match(changed.stderr, /completion already recorded for FINAL-001/u);
  assert.deepEqual(f.events(), events);
});

for (const moment of ["before completion", "after completion"]) {
  test(`WO-293 result retry after a waiver retraction ${moment}`, (t) => {
    const f = checkout(t);
    f.call("verify");
    const args = ["verification-result", "fail", ...actorFlags];
    write(f.root, reportPath("VER-001"), reportText("fail"));
    if (moment === "after completion") f.call(...args);
    const captureArgs = [
      "--reason",
      "Fixture direction",
      "--capture",
      capture,
      "--capture-hash",
      sha256Bytes(words),
      ...actorFlags,
    ];
    f.call("waive", "1", ...captureArgs);
    f.call("retract", String(f.events().length), ...captureArgs);
    if (moment === "before completion") f.call(...args);
    const recorded = f.events();
    assert.match(f.call(...args).stdout, /Already recorded VER-001/u);
    assert.deepEqual(f.events(), recorded);
  });
}

test("WO-293 a real worktree's drive reads the owner's current judgment level", (t) => {
  const f = checkout(t, {
    level: "advise",
    history: verificationHistory(3, counted(3, "advise")),
  });
  const before = f.status();
  assert.equal(before.route.stop.reason, "judgment-bound");
  write(
    f.root,
    "dotln.config.json",
    JSON.stringify({ version: 1, stops: { "judgment-bound": "off" } }),
  );
  const after = f.status();
  assert.equal(after.route.action, "fix");
  assert.deepEqual(after.judgments, before.judgments);
});

const registerFixtureTarget = (root) =>
  write(
    root,
    "dotln.config.json",
    JSON.stringify({
      version: 1,
      classes: { fixture: { checks: [], supports: [] } },
      repositories: {
        target: {
          baseBranch: "main",
          worktreeParent: "../targets",
          repositoryClass: "fixture",
          authorityProfile: {
            authorityEnvelopeId: "fixture",
            allowedEffects: [],
            deniedEffects: [],
            resourceLimits: {},
            requiredEvidence: [],
            expiresAt: Number.MAX_SAFE_INTEGER,
            revocationEventTypes: [],
          },
        },
      },
    }),
  );

test("WO-293 the held drive release from linked main records its acceptance", async (t) => {
  const { driveStatus } = await import("./lib/drive-session.mjs");
  const f = heldCheckout(t);
  registerFixtureTarget(f.root);
  const { scripts } = JSON.parse(
    readFileSync(join(source, "package.json"), "utf8"),
  );
  write(
    f.root,
    "package.json",
    JSON.stringify({ scripts: { resume: scripts.resume } }),
  );
  const main = join(dirname(f.root), "main checkout");
  const linked = spawnGit(["worktree", "add", "-q", main, "main"], {
    cwd: f.root,
    env: f.env,
    encoding: "utf8",
  });
  assert.equal(linked.status, 0, linked.stderr);
  const stop = driveStatus(main, order).route.stop;
  assert.equal(stop.reason, "held");
  const command = stop.next.split(" --reason ")[0];
  const result = spawnSync(
    "/bin/sh",
    [
      "-c",
      command + ' "$@"',
      "fixture",
      "--reason",
      "extend the fixture",
      "--capture",
      capture,
      "--capture-hash",
      sha256Bytes(words),
      ...actorFlags,
    ],
    { cwd: main, env: f.env, encoding: "utf8" },
  );
  assert.equal(result.status, 0, result.stderr);
  assert.equal(f.events().at(-1).type, "DispatchBoundAccepted", result.stdout);
  assert.equal(f.status().phase, "needs-fix");
});

test("WO-293 the tracked held target projection contains a portable release command", (t) => {
  const history = verificationHistory(3, counted(3));
  history[0] = {
    ...history[0],
    repositoryId: "target",
    baseCommit: "a".repeat(40),
  };
  const f = checkout(t, { history });
  registerFixtureTarget(f.root);
  f.call("status", "--refresh");
  const summary = readFileSync(join(f.root, "docs/control/current.md"), "utf8");
  assert.match(
    summary,
    /Release in the order's launchpad checkout: npm run resume -- accept-overrun failedJudgments --ceiling 4/u,
  );
  assert.ok(!summary.includes(f.root));
});
