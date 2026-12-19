import test from "node:test";
import assert from "node:assert/strict";
import { execFile, spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fold, parseControlEvents } from "./lib/control.mjs";
import { copyFixtureFiles } from "./lib/fixture-inputs.mjs";
import { isolatedGitEnvironment, spawnGit } from "./lib/git.mjs";
import { sha256Bytes } from "./lib/off-ramps.mjs";
import { PHASE_RESULT_KINDS } from "./lib/phase-result.mjs";
import { phaseRecordFixture } from "./lib/phase-result-fixture.mjs";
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
  ground: { regression: "The fixture kept the prior result." },
  reproduction: `docs/evidence/${order}/prior-result.txt`,
};
// A judgment's Markdown report: a page for a person, which no program reads.
const reportText = (verdict) =>
  `# Fixture judgment\n\nA person reads this ${verdict}.\n`;
// What a judgment's record holds in this fixture where a case chooses no
// criteria: a pass, and a fail that carries a finding, judge the criterion
// met; a bare fail judges it unmet.
const judged = (verdict, findings = [], criteria) => ({
  findings,
  criteria: criteria ?? {
    1:
      verdict === "pass" || findings.length
        ? { evidence: ["The fixture recorded its result."] }
        : { judgment: "unmet", evidence: ["The fixture lost its result."] },
  },
});

function reportPath(id) {
  return `docs/${id.startsWith("VER-") ? "verifications" : "final-reviews"}/${order}/${id}.md`;
}

// A history's judgment as its completion bound it: the report a person reads
// and the record the command validated, each by its digest. The drive reads
// a failure's findings from that record.
const recordPath = (id) => reportPath(id).replace(/\.md$/u, ".json");
const recordText = (id, verdict) =>
  JSON.stringify(
    {
      schemaVersion: "phase-result-v1",
      kind: id.startsWith("VER-") ? "verification" : "final-review",
      workOrderId: order,
      id,
      verdict,
      criteria: [],
      findings: [],
      unread: [],
      report: reportPath(id),
    },
    null,
    2,
  ) + "\n";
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
      resultPath: recordPath(id),
      resultHash: sha256Bytes(recordText(id, verdict)),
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
function checkout(
  t,
  { level, history = [activation, ready], base, orderText = authority } = {},
) {
  const parent = base ? dirname(base) : ownedRoot(t);
  const root = base ?? join(parent, "repo");
  mkdirSync(root, { recursive: true });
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
  write(root, orderPath, orderText);
  write(root, regression.reproduction, "Fixture observed the prior result.\n");
  write(root, capture, words);
  for (const item of history) {
    if (!item.verdict) continue;
    write(root, item.reportPath, reportText(item.verdict));
    if (item.resultPath)
      write(
        root,
        item.resultPath,
        recordText(item.verificationId ?? item.finalReviewId, item.verdict),
      );
  }
  if (history.length) writeEvents(root, history);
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
  // A completion is run as a role makes it: the phase's record is written
  // first for the dispatch that is pending, with what the case chose.
  const script = join(history.length ? root : source, "scripts/resume.mjs");
  let chosen = null;
  const record = (args, choices) =>
    phaseRecordFixture(args, {
      resume: script,
      cwd: root,
      env: { ...env, DOTLN_LAUNCHPAD: root },
      choices:
        choices ??
        chosen ??
        (args[0].endsWith("-result") ? judged(args[1]) : {}),
    });
  const run = (args, nodeArgs = []) => {
    if (Object.hasOwn(PHASE_RESULT_KINDS, args[0])) record(args);
    return spawnSync(process.execPath, [...nodeArgs, script, ...args], {
      cwd: root,
      env: { ...env, DOTLN_LAUNCHPAD: root },
      encoding: "utf8",
    });
  };
  const call = (...args) => {
    const result = run(args);
    assert.equal(result.status, 0, `${args[0]}: ${result.stderr}`);
    return result;
  };
  const status = () => JSON.parse(call("status", "--json").stdout);
  const result = (id, verdict, findings = [], criteria) => {
    const verify = id.startsWith("VER-");
    call(verify ? "verify" : "final-review");
    write(root, reportPath(id), reportText(verdict));
    chosen = judged(verdict, findings, criteria);
    try {
      return call(
        verify ? "verification-result" : "final-review-result",
        verdict,
        ...actorFlags,
      );
    } finally {
      chosen = null;
    }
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
    record,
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

test("WO-319 criterion 2: the second failure's fix briefing", async (t) => {
  const fixture = checkout(t);
  fixture.result("VER-001", "fail");
  fixture.repair();
  fixture.result("VER-002", "fail");
  const failures = fixture
    .events()
    .filter(
      (item) =>
        item.type === "VerificationCompleted" && item.verdict === "fail",
    );
  assert.deepEqual(
    failures.map((item) => [item.judgment.failed, item.reportPath]),
    [
      [1, reportPath("VER-001")],
      [2, reportPath("VER-002")],
    ],
  );
  const briefing = fixture.call("fix").stdout;
  for (const [label, expected] of [
    ["row 1 names the first failed report", failures[0].reportPath],
    ["row 2 names the second failed report", failures[1].reportPath],
    ["row 3 names the planner flag", "--recut"],
    ["row 4 names the refuter flag", "--recheck"],
  ]) {
    await t.test(label, () => {
      assert.ok(
        briefing.includes(expected),
        `Missing from fix briefing: ${expected}`,
      );
    });
  }
});

// These WO-293 cases judge the third completion. Elect off only for the
// second repair handoff, then restore the level the third result must use.
function repairBeforeThirdJudgment(f) {
  const file = join(f.root, "dotln.config.json");
  const before = existsSync(file) ? readFileSync(file) : null;
  const config = before ? JSON.parse(before) : { version: 1 };
  writeFileSync(
    file,
    JSON.stringify({
      ...config,
      stops: { ...config.stops, "judgment-bound": "off" },
    }) + "\n",
  );
  try {
    f.repair();
  } finally {
    if (before) writeFileSync(file, before);
    else unlinkSync(file);
  }
}

function mixedResults(f) {
  f.result("VER-001", "fail");
  f.repair();
  f.result("VER-002", "pass");
  f.result("FINAL-001", "fail");
  repairBeforeThirdJudgment(f);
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
      { id: "F1", basis: regression.ground },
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
    repairBeforeThirdJudgment(f);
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
  f.record(args);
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

test("a passing launchpad review prints one complete publication line", (t) => {
  const f = checkout(t);
  f.result("VER-001", "pass");
  const { stdout } = f.result("FINAL-001", "pass");
  assert.deepEqual(
    stdout.split("\n").filter((line) => line.includes("publish WO-999")),
    ["node scripts/worktree.mjs publish WO-999"],
  );
});

test("WO-293 final-review retries require the same record, actor and verdict", (t) => {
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
    findings: [{ id: "F1", basis: regression.ground }],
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
  // The accepted record is immutable: other bytes at its path are another
  // result, and the first accepted one stands.
  const accepted = reportPath("FINAL-001").replace(/\.md$/u, ".json");
  write(
    f.root,
    accepted,
    readFileSync(join(f.root, accepted), "utf8").replace(
      "A prior result disappeared.",
      "Another result.",
    ),
  );
  const changed = f.run(args);
  assert.equal(changed.status, 1);
  assert.match(
    changed.stderr,
    /completion already recorded for FINAL-001: fail, with its record docs\/final-reviews\/WO-999\/FINAL-001\.json accepted at sha256:[0-9a-f]{64}; that record's bytes now hash to sha256:[0-9a-f]{64}\. An accepted record is immutable/u,
  );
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

const firstCriterion =
  "1. Print the recorded value.\n\n   | Input | Observable |\n   | --- | --- |\n   | One record | The value on stdout |";
const replacement =
  "1. Observe the recorded value with the CLI.\n\n   | Input | Observable |\n   | --- | --- |\n   | One record | The same value on stdout |";
const recutAuthority = authority.replace(
  "1. The fixture records its result.",
  [
    firstCriterion,
    "2. Preserve the other record.",
    "3. Print its identifier.",
    "**Non-goals:** Changing the printed value.",
  ].join("\n\n"),
);
// What a judgment's record holds of the three criteria: the one named is
// judged unmet and the others met.
const judgedWith = (unmet) =>
  Object.fromEntries(
    ["1", "2", "3"].map((id) => [
      id,
      {
        judgment: id === unmet ? "unmet" : "met",
        evidence: ["Observed the fixture result."],
      },
    ]),
  );
const hex = (value) => sha256Bytes(value).slice("sha256:".length);
const reviewArgs = [
  "review",
  "--kind",
  "criteria",
  "--host",
  "claude",
  "--order",
  order,
];

async function recutFixture(
  t,
  {
    judged = false,
    filed = recutAuthority,
    afterActivation,
    beforeSecond,
    second = "1",
    count = 2,
    legacy = false,
    level,
    foreign = false,
  } = {},
) {
  const base = judged
    ? await (
        await import("./test-plan-order-fixture.mjs")
      ).judgedRepairFixture(ownedRoot(t), order, orderPath, filed)
    : null;
  const f = checkout(t, {
    base,
    history: [],
    orderText: filed,
    level,
  });
  if (foreign) {
    const sibling = "docs/work-orders/WO-998-fixture.md";
    write(f.root, sibling, recutAuthority);
    for (const args of [
      ["add", sibling],
      ["commit", "-qm", "sibling at the fixture activation base"],
    ])
      success(spawnGit(args, { cwd: f.root, env: f.env, encoding: "utf8" }));
  }
  f.call("activate", order, orderPath);
  afterActivation?.(f);
  f.call("implementation-ready", ...actorFlags);
  f.result("VER-001", "fail", [], judgedWith("1"));
  if (legacy) {
    const rows = f.events();
    delete rows.at(-1).returned;
    delete rows.at(-1).judgment;
    writeEvents(f.root, rows);
  }
  if (count > 1) {
    beforeSecond?.(f);
    f.repair();
    f.result(
      "VER-002",
      "fail",
      [{ ...regression, id: "F2" }],
      judgedWith(second),
    );
  }
  f.call("fix");
  return f;
}

function fixtureCommand(f, script, args, extra = {}) {
  return spawnSync(
    process.execPath,
    [join(source, "scripts", script), ...args],
    {
      cwd: f.root,
      env: { ...f.env, DOTLN_LAUNCHPAD: f.root, ...extra },
      encoding: "utf8",
      maxBuffer: 8 * 1024 * 1024,
    },
  );
}

const success = (run) => {
  assert.equal(run.status, 0, run.stderr + run.stdout);
  return run.stdout;
};

function refused(result, ...patterns) {
  assert.notEqual(result.status, 0, "command admitted the input");
  for (const pattern of patterns)
    assert.match(result.stderr + result.stdout, pattern);
}

// Produce rounds using the existing worker protocol even on the baseline
// where the command-line assignment does not exist. The fixture derives its
// expected sources directly from the two completion events.
function fixtureAssignment(f) {
  const events = f.events();
  const activated = events.find((row) => row.type === "WorkOrderActivated");
  const sources = new Map();
  for (const [index, event] of events.entries()) {
    if (event.verdict !== "fail") continue;
    const reference = {
      id: event.verificationId,
      digest: event.reportHash.slice(7),
      completionId: `${order}:${index + 1}`,
      completionDigest: hex(JSON.stringify(event)),
    };
    for (const [key, criterion] of [
      ...(event.returned?.criteria ?? []).map((id) => [`criterion:${id}`, id]),
      ...(event.returned?.findings ?? []).map((finding) => [
        `${reference.id}:${finding.id}`,
        null,
      ]),
      ...(!event.returned ? [[`unknown:${reference.id}`, null]] : []),
    ]) {
      if (!sources.has(key)) sources.set(key, { key, criterion, reports: [] });
      sources.get(key).reports.push(reference);
    }
  }
  const filedRevision = spawnGit(
    ["rev-parse", `${activated.checkpointSha}^1`],
    {
      cwd: f.root,
      env: f.env,
      encoding: "utf8",
    },
  ).stdout.trim();
  return {
    role: "planner",
    activation: activated.recordedAt,
    filedRevision,
    filedDigest: hex(
      success(
        spawnGit(["show", filedRevision + ":" + orderPath], {
          cwd: f.root,
          env: f.env,
          encoding: "utf8",
        }),
      ),
    ),
    assignments: [...sources.values()],
  };
}

test("WO-319 re-cut references use original ordinals in a shared legacy segment", async () => {
  const { recutEpisode } = await import("./lib/recut.mjs");
  const failed = (id) =>
    event("VerificationCompleted", { verificationId: id, verdict: "fail" });
  const rows = [
    { ...activation, workOrderId: "WO-998" },
    { ...failed("VER-001"), workOrderId: "WO-998" },
    activation,
    failed("VER-001"),
    ready,
    failed("VER-002"),
    failed("VER-003"),
  ];
  const control = {
    eventSegments: new Map([["shared", rows]]),
    locations: new Map([[order, "shared"]]),
  };
  assert.deepEqual(
    recutEpisode(control, order).failures.map((row) => row.ordinal),
    [4, 6],
  );
});

async function fixturePair(
  f,
  {
    cut = false,
    proposed = replacement,
    returned = false,
    assignment = fixtureAssignment(f),
    ownerCut = null,
    missingPassage,
    priorDigest,
    subject = order,
    label = "first",
    plannerOnly = false,
  } = {},
) {
  const { runChangeReview, readAcceptedReview } =
    await import("./lib/review-worker.mjs");
  const file = join(dirname(f.root), `${label}-worker.json`);
  // The launch double consumes a complete, validated host return for each
  // round. Each pair has its own ladder base to keep earlier reports intact.
  write(f.root, `docs/evidence/${order}/fixture-round.txt`, label + "\n");
  const since = (await import("./lib/checkpoint.mjs")).workingTree(f.root);
  const scriptArgs = [
    "--kind",
    "criteria",
    "--host",
    "claude",
    "--order",
    subject,
  ];
  const previous = {};
  for (const name of [
    "DOTLN_WORKER_FIXTURE",
    "CODEX_THREAD_ID",
    "CLAUDE_CODE_SESSION_ID",
    "CLAUDE_SESSION_ID",
    "TMPDIR",
  ]) {
    previous[name] = process.env[name];
    delete process.env[name];
  }
  process.env.DOTLN_WORKER_FIXTURE = file;
  process.env.TMPDIR = dirname(f.root);
  const launch = async (recut, flags, rows) => {
    writeFileSync(
      file,
      JSON.stringify({
        answerAssignments: true,
        result: {
          schemaVersion: 2,
          requestId: "fixture-request",
          findings: [],
          rechecks: [],
          filesRead: [orderPath],
          report: "Read each returned item.",
          items: [],
          tracedConsumers: [],
          recut: rows,
        },
      }),
    );
    const value = await runChangeReview(f.root, [...scriptArgs, ...flags], {
      recut,
      write() {},
    });
    assert.equal(value.status, "completed", JSON.stringify(value));
    const record = readAcceptedReview(f.root, value.record);
    const accepted = JSON.parse(
      readFileSync(
        join(
          f.root,
          value.record.replace(/\.json$/, ".requests/accepted-1.json"),
        ),
        "utf8",
      ),
    );
    return {
      path: value.record,
      id: record.requestId,
      digest: hex(JSON.stringify(accepted.value.result)),
    };
  };
  try {
    const planner = await launch(
      assignment,
      ["--since", since, "--round", "1"],
      assignment.assignments.map((item) =>
        item.criterion === "1" && cut
          ? {
              ...item,
              role: "planner",
              decision: "re-evidence",
              replacement: proposed,
              retiredEvidence: "The separate output capture.",
              ownerCut,
            }
          : {
              ...item,
              role: "planner",
              decision: "stands",
              repair: "Repair the recorded result.",
            },
      ),
    );
    if (plannerOnly) return { planner };
    if (missingPassage) {
      const result = readAcceptedReview(f.root, planner.path).result;
      result.recut.find((row) => row.criterion === "1").ownerCut.passage =
        missingPassage;
      priorDigest = hex(JSON.stringify(result));
    }
    const priorRound = {
      id: planner.id,
      digest: priorDigest ?? planner.digest,
    };
    const refuter = await launch(
      { ...assignment, role: "refuter", priorRound },
      ["--recheck", planner.path],
      assignment.assignments.map((item) => ({
        ...item,
        role: "refuter",
        priorRound,
        judgment: returned && item.criterion === "1" ? "return" : "admit",
        reason:
          returned && item.criterion === "1"
            ? "The observable is weaker."
            : "The promise is preserved.",
      })),
    );
    if (missingPassage) {
      // Make the archived result, its sealed acceptance and the refuter's
      // reference agree. Only its cited bytes are absent from the filed order.
      const recordPath = join(f.root, planner.path);
      const record = JSON.parse(readFileSync(recordPath, "utf8"));
      record.recut.find((row) => row.criterion === "1").ownerCut.passage =
        missingPassage;
      writeFileSync(recordPath, JSON.stringify(record, null, 2) + "\n");
      const partPath = recordPath.replace(
        /\.json$/u,
        ".requests/accepted-1.json",
      );
      const part = JSON.parse(readFileSync(partPath, "utf8"));
      part.value.result.recut.find(
        (row) => row.criterion === "1",
      ).ownerCut.passage = missingPassage;
      part.digest = hex(JSON.stringify(part.value));
      writeFileSync(partPath, JSON.stringify(part) + "\n");
    }
    return { planner, refuter };
  } finally {
    for (const [name, value] of Object.entries(previous))
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
  }
}

test("WO-319 criterion 1: repair handoff after returned judgments", async (t) => {
  for (const [name, options] of [
    ["missing rounds", { missing: true, error: /--order WO-999 --recut/ }],
    ["advisory", { missing: true, level: "advise" }],
    ["all stand", {}],
    ["first failure", { count: 1, missing: true }],
    [
      "returned key",
      { returned: true, error: /criterion 1/i, command: /--recut/ },
    ],
    [
      "unbound replacement",
      { cut: true, error: /criterion 1/i, command: /amend-order.*--recut/ },
    ],
    ["waived returned key", { returned: true, waive: true }],
    ["early rounds", { early: true, error: /planner round/i }],
    ["another order", { foreign: true, error: /planner round/i }],
    ["latest pair", { returned: true, retry: true }],
  ]) {
    await t.test(name, async (t) => {
      const f = await recutFixture(t, options);
      if (!options.missing) {
        const assignment = fixtureAssignment(f);
        if (options.early) {
          const rows = f.events();
          rows.find(
            (row) => row.verificationId === "VER-002" && row.verdict,
          ).recordedAt = "2099-01-01T00:00:00.000Z";
          writeEvents(f.root, rows);
        }
        await fixturePair(f, {
          ...options,
          assignment: options.early ? fixtureAssignment(f) : assignment,
          subject: options.foreign ? "WO-998" : order,
        });
      }
      if (options.waive)
        f.call(
          "waive",
          "1",
          "--reason",
          "Owner accepts the recorded gap.",
          "--capture",
          capture,
          "--capture-hash",
          sha256Bytes(words),
          ...actorFlags,
        );
      if (options.retry) await fixturePair(f, { label: "second" });
      const result = f.run(["repair-complete", ...actorFlags]);
      if (options.error) {
        refused(
          result,
          options.error,
          ...(options.command ? [options.command] : []),
        );
        assert.equal(f.events().at(-1).type, "RepairRequested");
      } else {
        success(result);
        assert.equal(f.events().at(-1).type, "RepairCompleted");
        if (options.level) {
          assert.match(result.stdout + result.stderr, /judgment-bound/);
          const advisories = f.events().at(-1).evidence.advisories;
          assert.equal(
            advisories.filter((line) => line.includes("judgment-bound")).length,
            1,
          );
        }
      }
    });
  }
});

test("WO-319 criterion 3: assign the two completions to independent workers", async (t) => {
  for (const [label, options] of [
    ["both reports and a finding", {}],
    ["a new criterion", { second: "3" }],
    ["legacy first report", { legacy: true }],
  ]) {
    await t.test(label, async (t) => {
      const f = await recutFixture(t, options);
      const expected = fixtureAssignment(f);
      const prepared = JSON.parse(
        success(
          fixtureCommand(f, "worker.mjs", [
            ...reviewArgs,
            "--recut",
            "--prepare",
          ]),
        ),
      );
      const request = prepared.requests[0].recut;
      assert.deepEqual(request, expected);
      if (options.legacy)
        assert.match(prepared.requests[0].prompt, /unknown:VER-001/);
    });
  }
  await t.test(
    "refuter request binds the accepted planner digest",
    async (t) => {
      const f = await recutFixture(t);
      const { planner } = await fixturePair(f, { plannerOnly: true });
      const retry = JSON.parse(
        success(
          fixtureCommand(f, "worker.mjs", [
            ...reviewArgs,
            "--recheck",
            planner.path,
            "--prepare",
          ]),
        ),
      );
      assert.deepEqual(retry.requests[0].recut?.priorRound, {
        id: planner.id,
        digest: planner.digest,
      });
    },
  );
});

test("WO-319 criterion 6: verify after a repair", async (t) => {
  const f = await recutFixture(t, { count: 1 });
  f.call("repair-complete", ...actorFlags);
  const output = f.call("verify").stdout;
  assert.match(
    output,
    /after a repair, follow product 07's re-verification paragraph/,
  );
  assert.match(
    output,
    /Return the order only on a ground of docs\/product\/14-how-work-runs\.md §3/,
  );
});

test("WO-319 a missing accepted planner view cannot restore the earlier pair", async (t) => {
  const f = await recutFixture(t);
  await fixturePair(f);
  const latest = await fixturePair(f, { label: "returned", returned: true });
  unlinkSync(join(f.root, latest.planner.path));
  refused(
    f.run(["repair-complete", ...actorFlags]),
    /planner round/i,
    /--recover --request/,
  );
});

// Exercise an entire public planner/refuter pair on a pre-WO-293 report.
// Its declared unknown key stays visible alongside the planner's recovered
// criterion, so returning the completeness of that list keeps its cut open.
function recordRound(f, flags, answer) {
  const prepared = JSON.parse(
    success(
      fixtureCommand(f, "worker.mjs", [...reviewArgs, ...flags, "--prepare"]),
    ),
  );
  const [request] = prepared.requests;
  const recut = request.recut.assignments.map((item) => ({
    ...item,
    role: request.recut.role,
    ...answer(item, request.recut),
  }));
  writeFileSync(
    request.returnSlot,
    JSON.stringify({
      schemaVersion: 2,
      requestId: request.requestId,
      findings: [],
      rechecks: [],
      filesRead: [orderPath],
      report: "Read both judgments.",
      items: [],
      tracedConsumers: [],
      recut,
    }),
  );
  success(
    fixtureCommand(f, "worker.mjs", [
      "record",
      "--request",
      request.requestId,
      "--from",
      request.returnSlot,
      "--host",
      "claude",
    ]),
  );
  for (const name of [
    "subject",
    "filed-order.md",
    "VER-001.md",
    "VER-002.md",
    "planner-round.json",
  ])
    assert.equal(
      existsSync(join(request.inputDirectory, "..", name)),
      false,
      name,
    );
  return {
    path: prepared.report.replace(/\.md$/u, ".json"),
    request: request.recut,
  };
}

test("WO-319 the refuter judges a legacy list and a later public pair can replace it", async (t) => {
  const f = await recutFixture(t, { judged: true, legacy: true, second: "3" });
  const listed = {
    criterion: "1",
    decision: "re-evidence",
    replacement,
    retiredEvidence: "Separate capture.",
    ownerCut: null,
  };
  const planner = () =>
    recordRound(f, ["--recut"], (item) => ({
      decision: "stands",
      repair:
        item.key === "unknown:VER-001"
          ? JSON.stringify([listed])
          : "Repair the recorded result.",
    }));
  const refuter = (path, complete) =>
    recordRound(f, ["--recheck", path], (item, request) => ({
      priorRound: request.priorRound,
      judgment:
        item.key === "unknown:VER-001" && !complete ? "return" : "admit",
      reason: "Read the legacy report and its returned items.",
    }));
  const first = planner();
  const declined = refuter(first.path, false);
  const recovered = declined.request.assignments.find(
    (item) => item.key === "criterion:1",
  );
  assert.deepEqual(
    recovered.reports.map((r) => r.id),
    ["VER-001"],
  );
  write(f.root, orderPath, amendedOrder);
  refused(amend(f, declined.path), /refuter.*criterion 1/i);
  const second = planner();
  assert.notEqual(second.path, first.path);
  const accepted = refuter(second.path, true);
  success(amend(f, accepted.path));
  success(f.run(["repair-complete", ...actorFlags]));
});

const amend = (f, reference) =>
  fixtureCommand(f, "refute-plan.mjs", [
    "amend-order",
    order,
    "--recut",
    reference,
  ]);
const amendedOrder = recutAuthority.replace(firstCriterion, replacement);
const amendments = (f) =>
  readFileSync(join(f.root, "docs/control/plan-refutations.jsonl"), "utf8")
    .trim()
    .split("\n")
    .map(JSON.parse);

test("WO-319 criterion 4: bind the admitted replacement and only its bytes", async (t) => {
  for (const [name, expected] of [
    ["admitted replacement", null],
    ["another span", /line 1\b/],
    ["one changed replacement byte", /criterion 1/i],
    ["different filed revision", /order.*digest|digest.*order/i],
    ["omitted finding", /F2/],
    ["unreturned criterion", /criterion 4/i],
    [
      "refuter returns the observable",
      /refuter.*criterion 1|criterion 1.*refuter/i,
    ],
    ["absent owner's passage", /passage/i],
    ["different planner digest", /digest/i],
    ["rounds too early", /planner round/i],
    ["another order", /planner round/i],
  ]) {
    await t.test(name, async (t) => {
      const f = await recutFixture(t, {
        judged: true,
        foreign: name === "another order",
      });
      let assignment = fixtureAssignment(f);
      const options = { cut: true, assignment };
      let candidate = amendedOrder;
      const git = (args) =>
        success(
          spawnGit(args, { cwd: f.root, env: f.env, encoding: "utf8" }),
        ).trim();
      if (name === "another span")
        candidate = candidate.replace("judgment fixture", "changed heading");
      if (name === "one changed replacement byte")
        candidate = candidate.replace("with the CLI", "with the ClI");
      if (name === "omitted finding")
        assignment.assignments = assignment.assignments.filter(
          (item) => item.criterion !== null,
        );
      if (name === "unreturned criterion")
        assignment.assignments.push({
          ...assignment.assignments[0],
          key: "criterion:4",
          criterion: "4",
        });
      if (name === "refuter returns the observable") {
        options.proposed = replacement.replace(
          "The same value on stdout",
          "Some output on stdout",
        );
        options.returned = true;
        candidate = recutAuthority.replace(firstCriterion, options.proposed);
      }
      if (name === "different planner digest")
        options.priorDigest = hex("another-round");
      if (name === "rounds too early") {
        const rows = f.events();
        rows.find(
          (row) => row.verificationId === "VER-002" && row.verdict,
        ).recordedAt = "2099-01-01T00:00:00.000Z";
        writeEvents(f.root, rows);
        assignment = fixtureAssignment(f);
        options.assignment = assignment;
      }
      if (name === "another order") options.subject = "WO-998";
      if (name === "different filed revision") {
        const contents = recutAuthority.replace(
          "the printed value",
          "the other value",
        );
        write(f.root, orderPath, contents);
        git(["add", orderPath]);
        git(["commit", "-qm", "fixture alternate order"]);
        assignment.filedRevision = git(["rev-parse", "HEAD"]);
        assignment.filedDigest = hex(contents);
      }
      if (name === "absent owner's passage") {
        options.ownerCut = {
          revision: assignment.filedRevision,
          passage: "Changing the printed value.",
        };
        options.missingPassage =
          "Accept any output in place of the recorded value.";
        options.proposed = replacement.replace(
          "The same value on stdout",
          "Some output on stdout",
        );
        candidate = recutAuthority.replace(firstCriterion, options.proposed);
      }
      const { planner, refuter } = await fixturePair(f, options);
      write(f.root, orderPath, candidate);
      const result = amend(f, refuter.path);
      if (expected) return refused(result, expected);
      success(result);
      const row = amendments(f).at(-1);
      assert.equal(row.type, "PlanExecutionAmended");
      for (const round of [planner, refuter]) {
        assert.ok(JSON.stringify(row).includes(round.id), round.id);
        assert.ok(JSON.stringify(row).includes(round.digest), round.digest);
      }
      assert.ok(JSON.stringify(row).includes("The separate output capture."));
      success(amend(f, refuter.path));
      assert.equal(
        amendments(f).filter((r) => r.type === "PlanExecutionAmended").length,
        1,
      );
      success(fixtureCommand(f, "refute-plan.mjs", ["check"]));
      success(f.run(["repair-complete", ...actorFlags]));
    });
  }
});

test("WO-319 criterion 5: status identifies what a bound amendment retires and how to withdraw it", async (t) => {
  const f = await recutFixture(t, { judged: true });
  const { planner, refuter } = await fixturePair(f, { cut: true });
  write(f.root, orderPath, amendedOrder);
  success(amend(f, refuter.path));
  const row = f
    .call("status")
    .stdout.split("\n")
    .find((line) =>
      line.includes("npm run plan -- amend-order WO-999 --withdraw"),
    );
  assert.ok(row);
  assert.ok(row.includes("The separate output capture."));
  assert.ok(row.includes(refuter.id) || row.includes(refuter.path));
  success(
    fixtureCommand(f, "refute-plan.mjs", [
      "amend-order",
      order,
      "--withdraw",
      String(amendments(f).length),
      "Owner withdraws the fixture cut.",
    ]),
  );
  refused(
    f.run(["repair-complete", ...actorFlags]),
    /criterion 1/i,
    /amend-order.*--recut/,
  );
  const count = amendments(f).length;
  refused(amend(f, refuter.path), /withdrawn.*fresh planner and refuter/);
  assert.equal(amendments(f).length, count);
  const refuterOnly = recordRound(
    f,
    ["--recheck", planner.path, "--round", "3"],
    (_item, request) => ({
      priorRound: request.priorRound,
      judgment: "admit",
      reason: "Rechecked the same planner.",
    }),
  );
  refused(amend(f, refuterOnly.path), /withdrawn.*fresh planner and refuter/);
  assert.equal(amendments(f).length, count);
  const fresh = await fixturePair(f, { cut: true, label: "after-withdrawal" });
  success(amend(f, fresh.refuter.path));
  success(f.run(["repair-complete", ...actorFlags]));
});

test("WO-319 criterion 5 control: a persisted worker amendment in the status projection", async (t) => {
  const f = await recutFixture(t, { judged: true });
  const { planner, refuter } = await fixturePair(f, { cut: true });
  const request = fixtureAssignment(f);
  const { readReceipts } = await import("./lib/plan-receipts.mjs");
  const { executionAmendmentSource } =
    await import("./lib/plan-continuation.mjs");
  const receipt = (await readReceipts(f.root)).at(-1);
  const applied = executionAmendmentSource(amendedOrder, recutAuthority);
  write(f.root, orderPath, amendedOrder);
  const event = {
    schemaVersion: 5,
    type: "PlanExecutionAmended",
    recordedAt: new Date().toISOString(),
    workOrderId: order,
    receiptId: receipt.receiptId,
    receiptHash: receipt.receiptHash,
    sourceOrderHash: sha256Bytes(executionAmendmentSource(recutAuthority)),
    orderHash: sha256Bytes(applied),
    orderLength: applied.length,
    reason: "The planner and refuter admitted the replacement.",
    recut: {
      activation: request.activation,
      filedRevision: request.filedRevision,
      filedDigest: request.filedDigest,
      planner: { id: planner.id, digest: planner.digest },
      refuter: { id: refuter.id, digest: refuter.digest },
      replacements: [
        {
          key: "criterion:1",
          criterion: "1",
          retiredEvidence: "The separate output capture.",
        },
      ],
    },
  };
  write(
    f.root,
    "docs/control/plan-refutations.jsonl",
    JSON.stringify(event) + "\n",
  );
  assert.match(
    f.call("status").stdout,
    /npm run plan -- amend-order WO-999 --withdraw 1/,
  );
});

test("WO-319 staged release title still binds only admitted bytes", async (t) => {
  const filed = recutAuthority
    .replace(
      "judgment fixture",
      "judgment fixture (version assigned at activation)",
    )
    .replace(
      "**Objective:**",
      "**Release classification:** minor.\n\n**Objective:**",
    );
  const f = await recutFixture(t, {
    judged: true,
    filed,
    afterActivation(f) {
      write(
        f.root,
        "README.md",
        "# Fixture\n\n<!-- DOTLN-RELEASE-BEGIN -->\nThis source prepares DotLn `v1.0.0`.\n<!-- DOTLN-RELEASE-END -->\n",
      );
      success(
        spawnGit(["tag", "-a", "v1.0.0", "-m", "Prior fixture release"], {
          cwd: f.root,
          env: f.env,
          encoding: "utf8",
        }),
      );
      assert.match(
        success(fixtureCommand(f, "release.mjs", ["prepare", "--local"])),
        /Assigned WO-999: v1.1.0/,
      );
    },
    beforeSecond(f) {
      write(
        f.root,
        orderPath,
        readFileSync(join(f.root, orderPath), "utf8").replace(
          "(v1.1.0)",
          "(v9.9.9)",
        ),
      );
    },
  });
  const { refuter } = await fixturePair(f, { cut: true });
  const after = readFileSync(join(f.root, orderPath), "utf8").replace(
    firstCriterion,
    replacement,
  );
  write(f.root, orderPath, after);
  refused(amend(f, refuter.path), /line 1/);
  write(f.root, orderPath, after.replace("(v9.9.9)", "(v1.1.0)"));
  success(amend(f, refuter.path));
  success(fixtureCommand(f, "refute-plan.mjs", ["check"]));
  success(f.run(["repair-complete", ...actorFlags]));
});

test("WO-319 corrected path still identifies the original completion and report", async (t) => {
  const original = reportPath("VER-001");
  const moved = `docs/verifications/${order}/moved/VER-001.md`;
  const f = await recutFixture(t, {
    beforeSecond(f) {
      write(f.root, moved, readFileSync(join(f.root, original)));
      f.call(
        "correct",
        original,
        "--set",
        "reportPath=" + moved,
        "--reason",
        "Move the immutable report.",
        ...actorFlags,
      );
      unlinkSync(join(f.root, original));
    },
  });
  const briefing = f.call("briefing").stdout;
  assert.ok(briefing.includes(moved) && !briefing.includes(original));
  const [request] = JSON.parse(
    success(
      fixtureCommand(f, "worker.mjs", [...reviewArgs, "--recut", "--prepare"]),
    ),
  ).requests;
  assert.ok(request.prompt.includes(moved));
  const completion = f
    .events()
    .find((e) => e.verificationId === "VER-001" && e.verdict);
  const bound = request.recut.assignments[0].reports[0];
  assert.equal(bound.completionDigest, hex(JSON.stringify(completion)));
  assert.equal(
    bound.digest,
    hex(readFileSync(join(request.inputDirectory, "..", "VER-001.md"))),
  );
});

test("WO-319 admitted Markdown cannot end the criteria field", async (t) => {
  const f = await recutFixture(t, { judged: true });
  const proposed =
    replacement + "\n\n### Evidence note\n\nThe fixture compares stdout.";
  const { refuter } = await fixturePair(f, { cut: true, proposed });
  write(f.root, orderPath, recutAuthority.replace(firstCriterion, proposed));
  refused(amend(f, refuter.path), /criterion 1/);
  assert.equal(
    existsSync(join(f.root, "docs/control/plan-refutations.jsonl")),
    false,
  );
});

test("WO-319 a reactivation binds the revised authority, including without a recovery commit", async (t) => {
  for (const withoutCheckpoint of [false, true])
    await t.test(
      withoutCheckpoint ? "checkpoint unavailable" : "checkpoint available",
      (t) => {
        const f = checkout(t, { history: [], orderText: recutAuthority });
        f.call("activate", order, orderPath);
        f.call(
          "withdraw",
          "--disposition",
          "abandoned",
          "--reason",
          "Revise the fixture.",
          "--capture",
          capture,
          "--capture-hash",
          sha256Bytes(words),
          ...actorFlags,
        );
        const revised =
          recutAuthority.replace(firstCriterion, replacement) +
          "\n**Reactivation (" +
          new Date().toISOString().slice(0, 10) +
          "):** Use the revised criterion.\n";
        write(f.root, orderPath, revised);
        if (withoutCheckpoint) {
          // Git refuses commit-tree with an empty author name, while tree and
          // object operations remain available just as on a restricted host.
          const name = f.env.GIT_AUTHOR_NAME;
          f.env.GIT_AUTHOR_NAME = "";
          try {
            assert.match(
              f.call("activate", order, orderPath).stderr,
              /proceeding without one/,
            );
          } finally {
            f.env.GIT_AUTHOR_NAME = name;
          }
          assert.equal(f.events().at(-1).checkpointUnavailable, true);
        } else f.call("activate", order, orderPath);
        f.call("implementation-ready", ...actorFlags);
        f.result("VER-001", "fail", [], judgedWith("1"));
        f.repair();
        f.result("VER-002", "fail", [], judgedWith("1"));
        f.call("fix");
        const [request] = JSON.parse(
          success(
            fixtureCommand(f, "worker.mjs", [
              ...reviewArgs,
              "--recut",
              "--prepare",
            ]),
          ),
        ).requests;
        assert.equal(request.recut.filedDigest, hex(revised));
        assert.equal(
          readFileSync(
            join(request.inputDirectory, "..", "filed-order.md"),
            "utf8",
          ),
          revised,
        );
        refused(
          f.run(["repair-complete", ...actorFlags]),
          /criterion 1/,
          /--recut/,
        );
        f.call(
          "waive",
          "1",
          "--reason",
          "Owner accepts this fixture criterion.",
          "--capture",
          capture,
          "--capture-hash",
          sha256Bytes(words),
          ...actorFlags,
        );
        unlinkSync(join(f.root, reportPath("VER-001")));
        success(f.run(["repair-complete", ...actorFlags]));
      },
    );
});

test("WO-319 branch-only clone replays a reactivation amendment", async (t) => {
  const base = await (
    await import("./test-plan-order-fixture.mjs")
  ).judgedRepairFixture(ownedRoot(t), order, orderPath, recutAuthority);
  const f = checkout(t, { base, history: [], orderText: recutAuthority });
  const git = (args, cwd = f.root) =>
    success(spawnGit(args, { cwd, env: f.env, encoding: "utf8" }));
  f.call("activate", order, orderPath);
  f.call(
    "withdraw",
    "--disposition",
    "abandoned",
    "--reason",
    "Revise the fixture.",
    "--capture",
    capture,
    "--capture-hash",
    sha256Bytes(words),
    ...actorFlags,
  );
  const revised =
    recutAuthority +
    "\n**Reactivation (" +
    new Date().toISOString().slice(0, 10) +
    "):** Use the existing criterion for the revised fixture.\n";
  write(f.root, orderPath, revised);
  f.call("activate", order, orderPath);
  const activationOrdinal = f.events().length;
  function checkpoint(marker) {
    write(f.root, `docs/evidence/${order}/checkpoint.txt`, marker);
    const reply = f.call("checkpoint").stdout;
    const match =
      /Recorded recovery checkpoint (\S+) at ([0-9a-f]+) for /u.exec(reply);
    assert.ok(match, reply);
    return { ref: match[1], sha: match[2] };
  }
  const first = checkpoint("First retained authority.");
  const second = checkpoint("Second retained authority.");
  const pointTo = ({ ref, sha }) =>
    f.call(
      "correct",
      String(activationOrdinal),
      "--set",
      "checkpointRef=" + ref,
      "--set",
      "checkpointSha=" + sha,
      "--reason",
      "Use the retained checkpoint of the same filed bytes.",
      ...actorFlags,
    );
  assert.notEqual(first.sha, second.sha);
  pointTo(first);
  f.call("implementation-ready", ...actorFlags);
  f.result("VER-001", "fail", [], judgedWith("1"));
  f.repair();
  f.result("VER-002", "fail", [{ ...regression, id: "F2" }], judgedWith("1"));
  f.call("fix");
  const planner = recordRound(f, ["--recut"], (item) =>
    item.criterion === "1"
      ? {
          decision: "re-evidence",
          replacement,
          retiredEvidence: "Separate capture.",
          ownerCut: null,
        }
      : { decision: "stands", repair: "Preserve prior result." },
  );
  const refuter = recordRound(
    f,
    ["--recheck", planner.path],
    (_item, request) => ({
      judgment: "admit",
      reason: "The replacement preserves the CLI observable.",
      priorRound: request.priorRound,
    }),
  );
  write(f.root, orderPath, revised.replace(firstCriterion, replacement));
  success(amend(f, refuter.path));
  success(fixtureCommand(f, "refute-plan.mjs", ["check"]));
  success(f.run(["repair-complete", ...actorFlags]));
  const bound = amendments(f).at(-1);
  assert.equal(bound.type, "PlanExecutionAmended");
  assert.equal(bound.recut.filedRevision, first.sha);
  pointTo(second);
  success(fixtureCommand(f, "refute-plan.mjs", ["check"]));
  git(["add", "--all"]);
  git(["commit", "-qm", "Record the fixture repair and its worker binding"]);
  const clone = join(dirname(f.root), "replayed-clone");
  git(["clone", "--quiet", "--no-local", "--branch", "wo-999", f.root, clone]);
  const absence = spawnGit(["cat-file", "-t", bound.recut.filedRevision], {
    cwd: clone,
    env: f.env,
    encoding: "utf8",
  });
  assert.notEqual(absence.status, 0);
  assert.equal(bound.recut.filedSource, revised);
  success(fixtureCommand({ ...f, root: clone }, "refute-plan.mjs", ["check"]));
});
