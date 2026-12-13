import { copyFixtureFiles } from "./lib/fixture-inputs.mjs";
// Real lifecycle fixture, also executable against an older resume source.
import assert from "node:assert/strict";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { spawnGit } from "./lib/git.mjs";
import { installBeaconFixture } from "./test-beacon-fixture.mjs";
import { verificationKnownIssues } from "./lib/verification-briefing.mjs";
import { declaredCriteria } from "./lib/handoff-ledger.mjs";
import { GROUND_FORMS, validatePhaseResult } from "./lib/phase-result.mjs";
import { phaseRecordFixture } from "./lib/phase-result-fixture.mjs";
import {
  finalReviewFindings,
  failuresAtStart,
  planningFailures,
  exportFailures,
} from "./lib/plan-failures.mjs";

const [parent, subject] = process.argv.slice(2);
assert.ok(parent && isAbsolute(parent) && realpathSync(parent) === parent);
assert.ok(readFileSync(join(parent, ".dotln-test-root-owner")));
const scripts = dirname(fileURLToPath(import.meta.url));
const root = join(parent, "verification-review");
mkdirSync(join(root, "scripts"), { recursive: true });
copyFixtureFiles(
  join(scripts, ".."),
  root,
  "scripts/test-verification-review.fixture-inputs.json",
);
if (subject) cpSync(subject, join(root, "scripts/resume.mjs"));
cpSync(join(scripts, "lib"), join(root, "scripts/lib"), { recursive: true });
cpSync(join(scripts, "../.gitignore"), join(root, ".gitignore"));
installBeaconFixture(root);
const write = (file, text) => {
  mkdirSync(dirname(join(root, file)), { recursive: true });
  writeFileSync(join(root, file), text);
};
write(
  "docs/work-orders/WO-187-fixture.md",
  "# WO-187 — fixture\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n**Objective:** fixture.\n\n**Acceptance criteria (all required)**\n\n1. Prose read.\n\n```md\n**Known issues and carry-ins:**\n\n- fenced-example sentinel.\n```\n\n**Known issues and carry-ins:**\n\n- order-known-issue sentinel.\n```md\n## This heading remains inside the carry-in example\nbody-example sentinel.\n```\n\n**Non-goals:** ignored-section sentinel.\n\n**Known issues and carry-ins:** inline-label sentinel.\n\n**Receipt 038:** bold-paragraph sentinel.\n\n**Operator-review assumptions**\n\n1. assumption sentinel.\n",
);
const receipt = {
  schemaVersion: "plan-refutation-receipt-v1",
  receiptId: "2030-01-01-planning-fixture-001",
  ordinal: 1,
  episode: { completedAt: "2030-01-01T00:00:00.000Z" },
  pass: { kind: "planning" },
  result: {
    orders: [
      {
        workOrderId: "WO-187",
        findings: [
          {
            kind: "known-issue",
            criterionId: "criterion:1",
            reason: "receipt-known-issue sentinel.",
            reopenWhen: "reopening sentinel.",
          },
        ],
      },
    ],
  },
};
write(
  `docs/planning/refutations/${receipt.receiptId}.json`,
  JSON.stringify(receipt),
);
for (const [n, value] of [null, 42, [], {}].entries())
  write(
    `docs/planning/refutations/2030-01-01-planning-shape-${String(n).padStart(3, "0")}.json`,
    JSON.stringify(value),
  );
const env = {
  ...Object.fromEntries(
    Object.entries(process.env).filter(
      ([name]) => !/^(?:CLAUDE|CODEX|COPILOT|DOTLN_|GIT_)/u.test(name),
    ),
  ),
  GIT_AUTHOR_NAME: "fixture",
  GIT_AUTHOR_EMAIL: "fixture@example.invalid",
  GIT_COMMITTER_NAME: "fixture",
  GIT_COMMITTER_EMAIL: "fixture@example.invalid",
};
for (const args of [
  ["init", "-q"],
  ["add", "-A"],
  ["-c", "maintenance.auto=false", "commit", "-q", "-m", "fixture"],
  ["checkout", "-q", "-b", "wo-187"],
])
  assert.equal(spawnGit(["-C", root, ...args], { env }).status, 0);
const actor = {
  harness: "human",
  harnessVersion: "not-applicable",
  model: "human",
  effort: "unknown",
  source: "operator-attested",
};
const flags = Object.entries(actor).flatMap(([key, value]) => [
  `--${key === "harnessVersion" ? "harness-version" : key}`,
  value,
]);
const call = (args, cwd = root) => {
  const result = spawnSync(
    process.execPath,
    [join(root, "scripts/resume.mjs"), ...args],
    { cwd, env, encoding: "utf8" },
  );
  assert.equal(result.status, 0, `${args.join(" ")}: ${result.stderr}`);
  return result;
};
// The record a role ends its phase with, written before its completion as
// the role writes it: valid for the dispatch pending, with the case's own
// choices laid over it.
const record = (args, choices = {}, cwd = root) =>
  phaseRecordFixture(args, {
    resume: join(root, "scripts/resume.mjs"),
    cwd,
    env,
    choices,
  });
const events = (order = "WO-187") =>
  readFileSync(join(root, `docs/control/orders/${order}.jsonl`), "utf8")
    .trim()
    .split("\n")
    .map(JSON.parse);
// A result the lifecycle refuses appends nothing and names its reason.
const refusedResult = (args, pattern, order = "WO-187") => {
  const before = events(order).length;
  const result = spawnSync(
    process.execPath,
    [join(root, "scripts/resume.mjs"), ...args],
    { cwd: root, env, encoding: "utf8" },
  );
  assert.notEqual(result.status, 0, `refusal expected: ${args.join(" ")}`);
  assert.match(result.stderr, pattern);
  assert.equal(events(order).length, before, "a refusal appends nothing");
};
const literal = (text) =>
  new RegExp(text.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&"), "u");
const handoff = (n, order = "WO-187") =>
  `docs/evidence/${order}/handoff-${n}.json`;
const SELF_REVIEW =
  'selfReview is not {"found", "fixed", "recorded", "rounds", "unreviewedLines"} as counts with a "reason", which says why any lines went unreviewed';
call(["activate", "WO-187", "docs/work-orders/WO-187-fixture.md"]);
// A handoff states its review ladder's counts in its record's selfReview
// field: a record without the field is refused by the field's name.
record(["implementation-ready", ...flags]);
const ready = readFileSync(join(root, handoff(1)), "utf8");
const unreviewed = JSON.parse(ready);
delete unreviewed.selfReview;
write(handoff(1), `${JSON.stringify(unreviewed, null, 2)}\n`);
refusedResult(
  ["implementation-ready", ...flags],
  literal(`${handoff(1)}: missing field selfReview`),
);
write(handoff(1), ready);
call(["implementation-ready", ...flags]);
// A briefing read failure must not consume the next report identity.
const refutations = join(root, "docs/planning/refutations");
const beforeVerify = readFileSync(
  join(root, "docs/control/orders/WO-187.jsonl"),
  "utf8",
);
renameSync(refutations, `${refutations}.held`);
writeFileSync(refutations, "not a directory\n");
try {
  const refused = spawnSync(
    process.execPath,
    [join(root, "scripts/resume.mjs"), "verify"],
    { cwd: root, env, encoding: "utf8" },
  );
  assert.equal(refused.status, 1);
  assert.match(refused.stderr, /ENOTDIR|not a directory/i);
  assert.equal(
    readFileSync(join(root, "docs/control/orders/WO-187.jsonl"), "utf8"),
    beforeVerify,
    "unreadable briefing allocated a verification identity",
  );
} finally {
  rmSync(refutations);
  renameSync(`${refutations}.held`, refutations);
}
const verify = call(["verify"]).stdout;
assert.match(
  verify,
  /VER-001/,
  "ordinary retry must retain the first report identity",
);
console.log(
  "verification briefing failure preserves its phase and next report identity",
);
assert.ok(
  verify.includes("order-known-issue sentinel"),
  "verify must print the order's known issues",
);
assert.ok(
  verify.includes("receipt-known-issue sentinel"),
  "verify must print planning known issues",
);
assert.ok(verify.includes("reopening sentinel"));
assert.ok(!verify.includes("ignored-section sentinel"));
assert.ok(!verify.includes("fenced-example sentinel"));
// The briefing prints each section as written, under the lines it printed.
assert.ok(
  verify.includes(
    "Known issues and carry-ins (docs/work-orders/WO-187-fixture.md:17-23; ends before line 25, **Non-goals:**):\n- order-known-issue sentinel.\n```md\n## This heading remains inside the carry-in example\nbody-example sentinel.\n```\n\nKnown issues and carry-ins (docs/work-orders/WO-187-fixture.md:27-29; ends before line 31, **Operator-review assumptions**):\ninline-label sentinel.\n\n**Receipt 038:** bold-paragraph sentinel.\n\nPlanning receipt 2030-01-01-planning-fixture-001 known issues for WO-187:\n- criterion:1: receipt-known-issue sentinel. Reopen when: reopening sentinel.",
  ),
  verify,
);
assert.ok(!verify.includes("assumption sentinel"));
const beforeBriefing = readFileSync(
  join(root, "docs/control/orders/WO-187.jsonl"),
);
assert.equal(
  call(["briefing"]).stdout.replace(/^Observed facts.*$/mu, ""),
  verify.replace(/^Observed facts.*$/mu, ""),
  "read-only briefing retains both inputs",
);
assert.deepEqual(
  readFileSync(join(root, "docs/control/orders/WO-187.jsonl")),
  beforeBriefing,
);
const newerReceipt = structuredClone(receipt);
newerReceipt.receiptId = "2030-01-01-planning-fixture-002";
newerReceipt.ordinal = 2;
newerReceipt.result.orders[0].findings[0].reason = "newer-receipt sentinel.";
write(
  `docs/planning/refutations/${newerReceipt.receiptId}.json`,
  JSON.stringify(newerReceipt),
);
const newerBriefing = call(["briefing"]).stdout;
assert.ok(newerBriefing.includes("newer-receipt sentinel"));
assert.ok(!newerBriefing.includes("receipt-known-issue sentinel"));
const clearedReceipt = structuredClone(newerReceipt);
clearedReceipt.receiptId = "2030-01-01-planning-fixture-003";
clearedReceipt.ordinal = 3;
clearedReceipt.result.orders[0].findings = [];
write(
  `docs/planning/refutations/${clearedReceipt.receiptId}.json`,
  JSON.stringify(clearedReceipt),
);
const clearedBriefing = call(["briefing"]).stdout;
assert.ok(clearedBriefing.includes("order-known-issue sentinel"));
assert.ok(!clearedBriefing.includes("receipt-known-issue sentinel"));
assert.ok(!clearedBriefing.includes("newer-receipt sentinel"));
// Briefing skips non-receipt JSON; planning separately validates its records.
// Remove only these four malformed files created by this private fixture.
for (let n = 0; n < 4; n++)
  rmSync(
    join(
      root,
      `docs/planning/refutations/2030-01-01-planning-shape-${String(n).padStart(3, "0")}.json`,
    ),
  );
// A judgment's Markdown report is a page for a person; its completion reads
// the record beside it. The page ends with one newline: the lifecycle
// whitespace check reads an untracked report too, and a blank line at its
// end refuses.
const report = (file, text = "A person reads this report.") =>
  write(file, `# Fixture\n\n${text}\n`);
// A finding as a record lists it; `entry` omits a class given as undefined.
const entry = (id, route, label, summary = "a defect.") => ({
  id,
  route,
  ...(label === undefined ? {} : { class: label }),
  summary,
});
// A blocking finding with its ground and its reproduction, a file under the
// order's evidence directory.
const grounded = (id, label, order = "WO-187") => {
  const reproduction = `docs/evidence/${order}/${id.toLowerCase()}-reproduction.md`;
  write(reproduction, "The probe main passes and the change fails.\n");
  return {
    ...entry(id, "blocking", label),
    ground: { regression: "the behavior main had" },
    reproduction,
  };
};
const zero = { escape: 0, integration: 0, "new-scope": 0, unclassed: 0 };
const NO_BLOCKING_FAIL =
  "a fail names an unmet criterion or a blocking finding: every criterion here is met, waived or defective, and findings lists no blocking entry";
const NEEDS_CLASS = (id) =>
  `finding ${id} needs a class escape, integration, new-scope`;
// Finding-shaped prose in a report never counts: the canonical line of the
// earlier reader and the eight shapes VER-004 recorded.
const prose = [
  "**Finding F1:** blocking; class: escape; counted control.",
  "**Issue 1:** blocking; class: escape; second defect.",
  "**Finding #2:** blocking; class: escape; second defect.",
  "**Defect A:** blocking; class: integration; second defect.",
  "**Finding F2.1:** blocking; class: escape; second defect.",
  "**F 2:** blocking; class: escape; second defect.",
  "**R1:** route: blocking; class: escape; second defect.",
  "**R1:** class: escape; blocking; second defect.",
  "**Finding F3:** F1's repair regressed the briefing; blocking; class: escape.",
].join("\n\n");
// A recorded final review holds its verdict, its record's path and the
// counts of that record's findings by class, and no advisory names the
// report or the record.
const recorded = (result, path, counts, verdict, order = "WO-187") => {
  const event = events(order).at(-1);
  assert.equal(event.type, "FinalReviewCompleted");
  assert.equal(event.verdict, verdict);
  assert.deepEqual(event.findingCounts, counts);
  assert.equal(event.resultPath, path.replace(/\.md$/u, ".json"));
  for (const named of [path, event.resultPath]) {
    assert.ok(!result.stderr.includes(`${named}: `), result.stderr);
    assert.deepEqual(
      event.evidence.advisories.filter((text) => text.startsWith(`${named}: `)),
      [],
    );
  }
};
report("docs/verifications/WO-187/VER-001.md");
record(["verification-result", "pass", ...flags]);
call(["verification-result", "pass", ...flags]);
call(["final-review"]);
const first = "docs/final-reviews/WO-187/FINAL-001.md";
report(first, prose);
// A finding with no class, or one outside the three, is refused by its id,
// so no count holds an unclassed finding.
const counted = [
  grounded("F1", "escape"),
  entry("F2", "follow-up", "integration"),
  entry("F3", "operator", "new-scope"),
];
record(["final-review-result", "fail", ...flags], {
  findings: [
    ...counted,
    entry("F4", "blocking"),
    entry("F5", "blocking", "typo"),
  ],
});
refusedResult(
  ["final-review-result", "fail", ...flags],
  literal(`${first.replace(/\.md$/u, ".json")}: ${NEEDS_CLASS("F4")}`),
);
// The record's findings are counted by class, here from the nested docs
// directory; the finding-shaped prose of the report beside it adds nothing.
record(
  ["final-review-result", "fail", ...flags],
  { findings: counted },
  join(root, "docs"),
);
recorded(
  call(["final-review-result", "fail", ...flags], join(root, "docs")),
  first,
  { escape: 1, integration: 1, "new-scope": 1, unclassed: 0 },
  "fail",
);
call(["fix"]);
// A repair's handoff states its ladder's counts too, in its own record.
record(["repair-complete", ...flags], {
  selfReview: { found: 1, fixed: 1, recorded: 0 },
});
refusedResult(
  ["repair-complete", ...flags],
  literal(`${handoff(2)}: ${SELF_REVIEW}`),
);
record(["repair-complete", ...flags]);
call(["repair-complete", ...flags]);
call(["verify"]);
report("docs/verifications/WO-187/VER-002.md");
record(["verification-result", "pass", ...flags]);
call(["verification-result", "pass", ...flags]);
call(["final-review"]);
// A failed review whose findings stand only in its report's prose names
// none: with every criterion met it is refused. One that fails on its unmet
// criterion records, and its count is its record's: no finding.
const second = "docs/final-reviews/WO-187/FINAL-002.md";
report(second, prose);
record(["final-review-result", "fail", ...flags]);
refusedResult(
  ["final-review-result", "fail", ...flags],
  literal(NO_BLOCKING_FAIL),
);
record(["final-review-result", "fail", ...flags], {
  criteria: {
    1: { judgment: "unmet", evidence: ["The review fails on it."] },
  },
});
recorded(call(["final-review-result", "fail", ...flags]), second, zero, "fail");
call(["fix"]);
// The fixture elects the instance advisory for its open review findings at
// this second failure, and the record is written for the tree that holds
// the election.
write(
  "dotln.config.json",
  JSON.stringify({ version: 1, stops: { "judgment-bound": "advise" } }),
);
try {
  record(["repair-complete", ...flags], {
    selfReview: {
      found: 19,
      fixed: 18,
      recorded: 1,
      rounds: 3,
      unreviewedLines: 12,
      reason: "comments and a test name",
    },
  });
  const repaired = call(["repair-complete", ...flags]);
  if (!subject) assert.match(repaired.stderr, /judgment-bound/u);
} finally {
  rmSync(join(root, "dotln.config.json"));
}
call(["verify"]);
report("docs/verifications/WO-187/VER-003.md");
record(["verification-result", "pass", ...flags]);
call(["verification-result", "pass", ...flags]);
call(["final-review"]);
const third = "docs/final-reviews/WO-187/FINAL-003.md";
report(third);
record(["final-review-result", "pass", ...flags], {
  findings: [entry("F1", "follow-up", "escape", "on a passing review.")],
});
recorded(
  call(["final-review-result", "pass", ...flags]),
  third,
  { ...zero, escape: 1 },
  "pass",
);
const page = planningFailures(root, { all: true });
assert.equal(page.finalReviewFindings.byOrder["WO-187"].escapes, 2);
assert.equal(page.finalReviewFindings.byOrder["WO-187"].unclassed, 0);
// A review whose result is a record is measured, a fail on its unmet
// criterion with no finding among them, so the rate is the measured one.
assert.equal(page.finalReviewFindings.byOrder["WO-187"].measured, 3);
assert.equal(page.finalReviewFindings.recent.escapesPerFinalReview, 2 / 3);
assert.deepEqual(
  exportFailures(root, { all: true }).finalReviewFindings.byOrder,
  page.finalReviewFindings.byOrder,
);
const synthetic = [];
for (let n = 1; n <= 12; n++)
  synthetic.push({
    type: "FinalReviewCompleted",
    workOrderId: `WO-${String(n).padStart(3, "0")}`,
    finalReviewId: "FINAL-001",
    recordedAt: `2999-01-${String(n).padStart(2, "0")}T00:00:00.000Z`,
    findingCounts: {
      escape: n,
      integration: 0,
      "new-scope": 0,
      unclassed: n === 12 ? 1 : 0,
    },
  });
synthetic.push({
  ...synthetic.at(-1),
  finalReviewId: "FINAL-002",
  recordedAt: "2999-01-13T00:00:00.000Z",
  findingCounts: { escape: 1, integration: 0, "new-scope": 0, unclassed: 0 },
});
const counts = finalReviewFindings({
  eventSegments: new Map([["fixture", synthetic]]),
});
assert.deepEqual(counts.recent, {
  orders: 10,
  reviews: 11,
  measured: 11,
  escapes: 76,
  unclassed: 1,
  escapesPerFinalReview: 76 / 11,
});
// A review whose event holds no count, as one recorded before a record
// counted its findings can, makes the rate unknown, not a lower measured one.
assert.equal(
  finalReviewFindings({
    eventSegments: new Map([
      ["fixture", [{ type: "FinalReviewCompleted", workOrderId: "WO-001" }]],
    ]),
  }).recent.escapesPerFinalReview,
  null,
);
// Clean passing reviews, older than the last ten, add no failure item; one
// holding only an unclassed finding adds one.
const clean = ["WO-021", "WO-022", "WO-023", "WO-024"].map((order, n) => ({
  type: "FinalReviewCompleted",
  workOrderId: order,
  finalReviewId: "FINAL-001",
  verdict: "pass",
  recordedAt: `2998-01-0${n + 1}T00:00:00.000Z`,
  findingCounts: {
    escape: 0,
    integration: 0,
    "new-scope": 0,
    unclassed: order === "WO-024" ? 1 : 0,
  },
}));
// Exercise plan start's bounded figure against the same synthetic log.
const logged = [...synthetic, ...clean];
for (const order of new Set(logged.map((event) => event.workOrderId))) {
  const activation = {
    type: "WorkOrderActivated",
    workOrderId: order,
    workOrderPath: `docs/work-orders/${order}-fixture.md`,
    recordedAt: "2999-01-01T00:00:00.000Z",
  };
  write(
    activation.workOrderPath,
    `# ${order} — fixture\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n**Track:** machinery\n`,
  );
  write(
    `docs/control/orders/${order}.jsonl`,
    [activation, ...logged.filter((event) => event.workOrderId === order)]
      .map((event) => JSON.stringify({ schemaVersion: 3, ...event }))
      .join("\n") + "\n",
  );
}
const start = failuresAtStart(root);
assert.ok(start.finalReviewEscapes, JSON.stringify(start));
assert.equal(start.finalReviewEscapes, "76/11 reviews; 10 orders; 1 unclassed");
assert.ok(Buffer.byteLength(JSON.stringify(start, null, 2)) <= 1024);
const reviewItems = exportFailures(root, { all: true })
  .rows.filter((row) => row.kind === "review-findings")
  .map((row) => row.order);
for (const order of ["WO-021", "WO-022", "WO-023"])
  assert.ok(!reviewItems.includes(order), `${order} is a clean review`);
assert.ok(reviewItems.includes("WO-024"));
assert.equal(
  reviewItems.filter((order) => order === "WO-187").length,
  2,
  "a failed review that lists no finding adds no review item",
);
// A judgment's findings, one row per outcome: [case, the record's findings,
// verdict, the counts recorded or the refusal]. The record alone decides
// each: a list that is refused records nothing, and no entry is counted
// outside its class.
const order187 = {
  workOrderId: "WO-187",
  workOrderPath: "docs/work-orders/WO-187-fixture.md",
};
const criteria187 = declaredCriteria(
  readFileSync(join(root, order187.workOrderPath), "utf8"),
);
const reviewed = third.replace(/\.md$/u, ".json");
const accepted = JSON.parse(readFileSync(join(root, reviewed), "utf8"));
const judge = (findings, verdict) =>
  validatePhaseResult(
    { ...accepted, verdict, findings },
    {
      path: reviewed,
      kind: accepted.kind,
      workOrderId: accepted.workOrderId,
      id: accepted.id,
      verdict,
      subject: accepted.subject,
      actor: accepted.actor,
      report: accepted.report,
      criteria: criteria187,
      state: order187,
      evidenceRoot: "docs/evidence/WO-187",
      exists: (path) => existsSync(join(root, path)),
    },
  );
const NEEDS_ID = (n) =>
  `findings[${n}] needs an id F<n>, n from 1 with no leading zero`;
const BLOCKING_PASS = (ids) =>
  `a pass holds no blocking finding, and ${ids.map((id) => `finding ${id}`).join(", ")} ${ids.length === 1 ? "is" : "are"} blocking; record fail, or route the finding as a follow-up`;
const real = [entry("F1", "follow-up", "integration")];
for (const [name, findings, verdict, outcome] of [
  [
    "one finding of each class is counted in its class",
    [
      grounded("F1", "escape"),
      entry("F2", "follow-up", "integration"),
      entry("F3", "operator", "new-scope"),
    ],
    "fail",
    { escape: 1, integration: 1, "new-scope": 1 },
  ],
  ["a passing review with none", [], "pass", {}],
  // A review fails on an unmet criterion or a blocking finding, so a failed
  // review's list without one, every criterion met, is refused whatever
  // else it lists.
  ["a failed review with none", [], "fail", NO_BLOCKING_FAIL],
  ["a failed review with only a follow-up", real, "fail", NO_BLOCKING_FAIL],
  [
    "a failed review with only an operator finding",
    [entry("F1", "operator", "new-scope")],
    "fail",
    NO_BLOCKING_FAIL,
  ],
  ["a passing review with only a follow-up", real, "pass", { integration: 1 }],
  // A pass holds no blocking finding, and names each it was given.
  [
    "a passing review with a blocking finding",
    [grounded("F1", "escape")],
    "pass",
    BLOCKING_PASS(["F1"]),
  ],
  [
    "a passing review with two blocking findings",
    [
      grounded("F1", "escape"),
      entry("F2", "follow-up", "escape"),
      grounded("F3", "integration"),
    ],
    "pass",
    BLOCKING_PASS(["F1", "F3"]),
  ],
  [
    "one object, not a list",
    entry("F1", "blocking", "escape"),
    "fail",
    "findings is not a list",
  ],
  ["null", null, "pass", "findings is not a list"],
  ["a list written as text", "[]", "pass", "findings is not a list"],
  ["a string entry", ["F1"], "fail", NEEDS_ID(0)],
  ["a null entry", [null], "fail", NEEDS_ID(0)],
  ["a list entry", [[]], "fail", NEEDS_ID(0)],
  ...[
    "R1",
    "F01",
    "F0",
    "f1",
    "F1.2",
    " F1",
    "Finding F1",
    "",
    1,
    null,
    undefined,
  ].map((id) => [
    `id ${JSON.stringify(id)}`,
    [grounded("F9", "escape"), { ...entry("F1", "blocking", "escape"), id }],
    "fail",
    NEEDS_ID(1),
  ]),
  [
    "a repeated id",
    [
      grounded("F1", "escape"),
      grounded("F2", "escape"),
      entry("F1", "follow-up", "integration"),
    ],
    "fail",
    "finding F1 is listed twice",
  ],
  ...[
    "Blocking",
    "major",
    "non-blocking",
    "blocking ",
    "",
    ["blocking"],
    undefined,
  ].map((route) => [
    `route ${JSON.stringify(route)}`,
    [entry("F1", route, "escape")],
    "pass",
    "finding F1 needs a route blocking, follow-up, operator",
  ]),
  // No count holds a finding outside the three classes: a class the record
  // does not define, or none, is refused by the finding's id.
  ...[
    "Escape",
    "escape ",
    "unclassed",
    "escape|integration",
    "",
    null,
    7,
    ["escape"],
    undefined,
  ].map((label) => [
    `class ${JSON.stringify(label)}`,
    [entry("F1", "follow-up", label)],
    "pass",
    NEEDS_CLASS("F1"),
  ]),
  ...[
    "",
    "  ",
    "two\nlines",
    "a b",
    "a\u0085b",
    "a\fb",
    "a\tb",
    5,
    null,
    undefined,
  ].map((summary) => [
    `summary ${JSON.stringify(summary)}`,
    [{ ...entry("F1", "follow-up", "escape"), summary }],
    "pass",
    "finding F1 needs a one-line summary",
  ]),
  // A key the record does not define is refused by its name, the earlier
  // form's `basis` among them.
  [
    "a key the record does not define",
    [{ ...entry("F1", "follow-up", "integration"), basis: "arose at merge." }],
    "pass",
    "finding F1 has the unknown field basis",
  ],
  // The first faulty entry decides, and no entry before it is counted.
  [
    "a counted entry before a faulty one",
    [grounded("F1", "escape"), entry("R1", "blocking", "escape")],
    "fail",
    NEEDS_ID(1),
  ],
  [
    "identifiers are compared as written",
    [
      grounded("F9007199254740992", "escape"),
      grounded("F9007199254740993", "integration"),
    ],
    "fail",
    { escape: 1, integration: 1 },
  ],
]) {
  if (typeof outcome === "string")
    assert.throws(
      () => judge(findings, verdict),
      { message: `${reviewed}: ${outcome}` },
      name,
    );
  else
    assert.deepEqual(
      judge(findings, verdict).findingCounts,
      { ...zero, ...outcome },
      name,
    );
}
// A blocking finding without its ground or its reproduction is returned for
// the stop that answers it, and the count holds the finding all the same.
const ungrounded = judge([entry("F1", "blocking", "escape")], "fail");
assert.deepEqual(ungrounded.groundProblems, [
  `blocking finding F1 has no ground (${GROUND_FORMS}) and no reproduction (a file under docs/evidence/WO-187/)`,
]);
assert.deepEqual(ungrounded.findingCounts, { ...zero, escape: 1 });
assert.deepEqual(judge([grounded("F1", "escape")], "fail").groundProblems, []);
// The carry-in sections, one row per input: [order number, the order's text
// from its line 5, what the briefing prints]. A `section` is printed under
// its label's line, the last line printed and what ended it, by default the
// `**Non-goals:**` line that follows every row's text; the other entries are
// advisories.
const layout = (n) => `docs/work-orders/WO-${n}-layout.md`;
const section = (lines, body, end) => ({ lines, body, end });
const UNREAD = (n, lines) =>
  `Advisory: ${layout(n)} ${lines.includes(",") ? `lines ${lines} start` : `line ${lines} starts`} with \`Known issue\` in a layout this briefing does not read; nothing is printed from ${lines.includes(",") ? "them" : "it"}.`;
const EMPTY = (line, end) => ({ empty: line, end });
const OPEN_FENCE = (n, line) =>
  `Advisory: ${layout(n)} line ${line} opens a code fence that never closes, so no Known issues label or order field after it is read; read the order from that line for carry-ins.`;
const KI = "**Known issues and carry-ins:**";
for (const [n, text, printed] of [
  // Text on the label line (WO-123's layout), the colon outside, a heading,
  // a bold-led paragraph and a second section.
  [
    "901",
    `${KI} every duty this order owes that is not a\ncriterion, in one place:\n\n- first duty.\n- second duty.`,
    [
      section(
        "5-9",
        "every duty this order owes that is not a\ncriterion, in one place:\n\n- first duty.\n- second duty.",
      ),
    ],
  ],
  [
    "902",
    "**Known issues and carry-ins**: colon-outside sentinel.",
    [section("5", "colon-outside sentinel.")],
  ],
  [
    "903",
    "## Known issues and carry-ins:\n\n- heading sentinel.\n\n### Receipt 038\n\nsubheading sentinel.\n\n## Later\n\nafter sentinel.",
    [
      section(
        "5-11",
        "- heading sentinel.\n\n### Receipt 038\n\nsubheading sentinel.",
        "before line 13, ## Later",
      ),
    ],
  ],
  [
    "904",
    `${KI}\n\n**Receipt 038:** first-bold sentinel.`,
    [section("5-7", "**Receipt 038:** first-bold sentinel.")],
  ],
  [
    "905",
    `${KI} first section.\n\n**Deliverables:** between.\n\n${KI} second section.`,
    [
      section("5", "first section.", "before line 7, **Deliverables:**"),
      section("9", "second section."),
    ],
  ],
  // A quoted fence that never closes, before a top-level label.
  [
    "906",
    `> \`\`\`md\n> ${KI} hidden-example.\n\n${KI} visible-issue.`,
    [UNREAD(906, "6"), section("8", "visible-issue.")],
  ],
  // Emphasis in the text after the label is that text's.
  [
    "907",
    `${KI} Investigate **critical failure**`,
    [section("5", "Investigate **critical failure**")],
  ],
  // A stray backtick on the line before the label pairs with the one after
  // it into a code span, so the label is that span's text: its line advises
  // and nothing is hidden.
  [
    "908",
    `**Write-back duty:** a stray \` opener\n${KI} hidden whole line\nA stray \` closer`,
    [UNREAD(908, "6")],
  ],
  // A paragraph that starts with a bold field word stays.
  [
    "909",
    `${KI}\n\n**Design** for the repair: retain this paragraph.\n\n- later carry-in sentinel.`,
    [
      section(
        "5-9",
        "**Design** for the repair: retain this paragraph.\n\n- later carry-in sentinel.",
      ),
    ],
  ],
  // A wrapped line that starts with a field label continues its paragraph,
  // and the carry-in after it prints.
  [
    "910",
    `${KI}\n\n- Receipt 038: the order's estimate in the\n**Cost:** field was wrong; carry in its correction.\n- Receipt 040: second-sentinel.`,
    [
      section(
        "5-9",
        "- Receipt 038: the order's estimate in the\n**Cost:** field was wrong; carry in its correction.\n- Receipt 040: second-sentinel.",
      ),
    ],
  ],
  // A fenced example label is no label; a fence that never closes advises
  // and hides nothing that an open section holds.
  [
    "911",
    `\`\`\`md\n${KI} fenced-example.\n\`\`\`\n\n${KI} real.`,
    [section("9", "real.")],
  ],
  [
    "912",
    `${KI} before the fence.\n\n\`\`\`md\n**Design:** example in a fence.\n\n${KI} inside the fence.`,
    [
      OPEN_FENCE(912, 7),
      section(
        "5-12",
        `before the fence.\n\n\`\`\`md\n**Design:** example in a fence.\n\n${KI} inside the fence.\n\n**Non-goals:** after sentinel.`,
        "with the order",
      ),
    ],
  ],
  ["913", `~~~\nexample\n\n${KI} after an open fence.`, [OPEN_FENCE(913, 5)]],
  // Not quoted by a report. A fence closes only at its own character and
  // length: a shorter fence or a tilde line inside it is its text, so the
  // field label after them ends nothing.
  [
    "914",
    `${KI}\n\n- first carry-in:\n\n\`\`\`\`md\n\`\`\`md\n\n**Design:** example\n\`\`\`\n\`\`\`\`\n\n- second carry-in.`,
    [
      section(
        "5-16",
        "- first carry-in:\n\n````md\n```md\n\n**Design:** example\n```\n````\n\n- second carry-in.",
      ),
    ],
  ],
  [
    "915",
    `${KI}\n\n\`\`\`md\n~~~\n\n**Design:** example\n\`\`\`\n\n- after the fence.`,
    [
      section(
        "5-13",
        "```md\n~~~\n\n**Design:** example\n```\n\n- after the fence.",
      ),
    ],
  ],
  // A closing fence may be indented up to three spaces, so the label after
  // it is read and the later fence is its own.
  [
    "935",
    `**Design:** see:\n\`\`\`md\nexample\n  \`\`\`\n${KI} after an indented closer.\n\`\`\`js\ncode\n\`\`\``,
    [section("9-12", "after an indented closer.\n```js\ncode\n```")],
  ],
  // A line that opens with inline code opens no fence, so the field after
  // it ends the section.
  [
    "916",
    `${KI}\n\n\`\`\`npm test\`\`\` fails in this order.\n\n**Deliverables:** after sentinel.\n\n- not a carry-in.`,
    [
      section(
        "5-7",
        "```npm test``` fails in this order.",
        "before line 9, **Deliverables:**",
      ),
    ],
  ],
  // A fence behind a list marker or indentation is text, with its label.
  [
    "917",
    `- \`\`\`md\n  ${KI} example one.\n  \`\`\`\n\n${KI}\n\n- real carry-in.\n\n- \`\`\`md\n  **Design:** example two.\n  \`\`\``,
    [
      UNREAD(917, "6"),
      section(
        "9-15",
        "- real carry-in.\n\n- ```md\n  **Design:** example two.\n  ```",
      ),
    ],
  ],
  // A fence indented up to three spaces is a fence, so a field label at the
  // start of a line inside it is its text and the section runs on. Any
  // heading under a bold label ends it, and the header names that line.
  [
    "918",
    `${KI}\n\n- carry-in:\n\n \`\`\`md\n\n**Design:** at the start of a line.\n \`\`\`\n\n- printed too.`,
    [
      section(
        "5-14",
        "- carry-in:\n\n ```md\n\n**Design:** at the start of a line.\n ```\n\n- printed too.",
      ),
    ],
  ],
  [
    "936",
    `${KI}\n\n- first.\n\n#### Carried from WO-150\n\n- not printed.`,
    [section("5-7", "- first.", "before line 9, #### Carried from WO-150")],
  ],
  [
    "938",
    `${KI} kept.\n\n## ${"x".repeat(80)}`,
    [section("5", "kept.", `before line 7, ## ${"x".repeat(57)}…`)],
  ],
  // A field ends the section only after a blank line, in each exact form.
  [
    "919",
    `${KI} kept.\n**Design:** the same paragraph, kept.\n\n**Design**: after sentinel.`,
    [
      section(
        "5-6",
        "kept.\n**Design:** the same paragraph, kept.",
        "before line 8, **Design**:",
      ),
    ],
  ],
  [
    "920",
    `${KI} kept.\n\n**Operator-review assumptions**\n\nafter.`,
    [section("5", "kept.", "before line 7, **Operator-review assumptions**")],
  ],
  [
    "921",
    `${KI} kept.\n\n**Acceptance criteria (all required)**  \n\nafter.`,
    [
      section(
        "5",
        "kept.",
        "before line 7, **Acceptance criteria (all required)**",
      ),
    ],
  ],
  [
    "922",
    `${KI} kept.\n\n**Design (scope discipline):** after.`,
    [section("5", "kept.", "before line 7, **Design (scope discipline):**")],
  ],
  [
    "923",
    `${KI} kept.\n\n# Later\n\nafter.`,
    [section("5", "kept.", "before line 7, # Later")],
  ],
  // No field: an unlisted label, a word after the bold name, and a colon
  // after a space.
  [
    "924",
    `${KI}\n\n**Design note:** unlisted.\n\n**Cost** continues.\n\n**Cost :** spaced.`,
    [
      section(
        "5-11",
        "**Design note:** unlisted.\n\n**Cost** continues.\n\n**Cost :** spaced.",
      ),
    ],
  ],
  // A field label in underscores, or indented up to three spaces, is the
  // field label the order format's reader reads, and ends the section.
  [
    "941",
    `${KI} kept.\n\n__Cost:__ underscores.`,
    [section("5", "kept.", "before line 7, __Cost:__")],
  ],
  [
    "942",
    `${KI} kept.\n\n  **Cost:** indented.`,
    [section("5", "kept.", "before line 7, **Cost:**")],
  ],
  // The label's other exact forms.
  [
    "925",
    "**Known issues and carry-ins**\n\n- bare sentinel.",
    [section("5-7", "- bare sentinel.")],
  ],
  [
    "926",
    "**Known issues and carry-ins (receipt 038):** parenthetical sentinel.",
    [section("5", "parenthetical sentinel.")],
  ],
  [
    "927",
    "### Known issues and carry-ins: Investigate **critical failure**",
    [section("5", "Investigate **critical failure**")],
  ],
  [
    "928",
    `${KI} first\u2028second sentinel.`,
    [section("5", "first\u2028second sentinel.")],
  ],
  ["929", KI, [EMPTY(5)]],
  [
    "930",
    `${KI}\n\n\n**Design:** after.`,
    [EMPTY(5, "before line 8, **Design:**")],
  ],
  // A label directly under a label leaves the first one empty, and says so.
  [
    "940",
    `## Known issues and carry-ins\n${KI}\n\n- under the second label.`,
    [
      EMPTY(5, `before line 6, ${KI}`),
      section("6-8", "- under the second label."),
    ],
  ],
  // Every other layout whose first letters are `Known issue(s)` advises
  // with its line, behind any marker and however the words are joined.
  [
    "931",
    `- ${KI} bulleted.\n\n> - > 1. ${KI} nested.\n\n**Known issues and carry-ins: none**\n\n**Known issue and carry-in:** singular.\n\nKnown issue, operator override: prose.\n\n## Known issues and carry-ins for this order\n\n**Known issues and carry-ins** follow.`,
    [UNREAD(931, "5, 7, 9, 11, 13, 15, 17")],
  ],
  // A label in underscores, or indented up to three spaces, is a label.
  [
    "943",
    `__Known issues and carry-ins:__ underscores.\n\n  ${KI} indented.`,
    [
      section("5", "underscores.", `before line 7, ${KI}`),
      section("7", "indented."),
    ],
  ],
  [
    "937",
    `##Known issues and carry-ins\n\n\u00a0${KI} no-break space.\n\n**Known  issues and carry-ins:** two spaces.\n\nKnown-issues: hyphen.\n\n| Known issues | in a table |\n\nUnknown issues are not flagged.\n\nKnowns issues neither.`,
    [UNREAD(937, "5, 7, 9, 11, 13")],
  ],
  // Inside a section such a line is its text and advises nothing.
  [
    "932",
    `${KI}\n\n- Known issues from receipt 038: kept.\n- ${KI} kept too.`,
    [
      section(
        "5-8",
        `- Known issues from receipt 038: kept.\n- ${KI} kept too.`,
      ),
    ],
  ],
  ["933", "No carry-ins are known for this order.", []],
]) {
  write(
    layout(n),
    `# WO-${n} — layout\n\n**Objective:** fixture.\n\n${text}\n\n**Non-goals:** after sentinel.\n`,
  );
  const tail = `before line ${6 + text.split("\n").length}, **Non-goals:**`;
  assert.equal(
    verificationKnownIssues(root, {
      workOrderId: `WO-${n}`,
      workOrderPath: layout(n),
    }),
    printed
      .map((row) =>
        typeof row === "string"
          ? row
          : row.empty
            ? `Advisory: ${layout(n)}:${row.empty} labels Known issues and carry-ins but holds no text; it ends ${row.end ?? tail}, and nothing is printed from it.`
            : `Known issues and carry-ins (${layout(n)}:${row.lines}; ends ${row.end ?? tail}):\n${row.body}`,
      )
      .map((row) => `\n\n${row}`)
      .join(""),
    n,
  );
}
// CRLF and bare carriage-return line ends read as LF ones.
for (const [n, eol] of [
  [934, "\r\n"],
  [939, "\r"],
]) {
  write(
    layout(n),
    [
      `# WO-${n}`,
      "",
      KI,
      "",
      "- first.",
      "- second.",
      "",
      "**Non-goals:** after.",
      "",
    ].join(eol),
  );
  assert.equal(
    verificationKnownIssues(root, {
      workOrderId: `WO-${n}`,
      workOrderPath: layout(n),
    }),
    `\n\nKnown issues and carry-ins (${layout(n)}:3-6; ends before line 8, **Non-goals:**):\n- first.\n- second.`,
  );
}
// The layout fixtures above carry deliberate trailing whitespace; a
// completion's whitespace check reads untracked files too, so they are
// committed before any completion that follows.
for (const args of [
  ["add", "--", "docs/work-orders"],
  ["-c", "maintenance.auto=false", "commit", "-q", "-m", "layout fixtures"],
])
  assert.equal(spawnGit(["-C", root, ...args], { env }).status, 0);
// A handoff's selfReview field, one row per form: [the field, whether the
// record is refused]. It holds the review ladder's five counts and the
// reason any lines went unreviewed, and no other key.
const readied = JSON.parse(ready);
const ladder = {
  found: 4,
  fixed: 4,
  recorded: 0,
  rounds: 2,
  unreviewedLines: 0,
  reason: "",
};
for (const [selfReview, refused] of [
  [ladder, false],
  // No review ran: every count is zero.
  [{ ...ladder, found: 0, fixed: 0, rounds: 0 }, false],
  [
    {
      found: 19,
      fixed: 18,
      recorded: 1,
      rounds: 3,
      unreviewedLines: 12,
      reason: "comments and a test name",
    },
    false,
  ],
  // A reason may stand where no line went unreviewed, a skipped round's.
  [{ ...ladder, reason: "round 3 skipped: documentation only" }, false],
  // Unreviewed lines need their reason, on one line.
  [{ ...ladder, unreviewedLines: 3 }, true],
  [{ ...ladder, unreviewedLines: 3, reason: "  " }, true],
  [{ ...ladder, unreviewedLines: 3, reason: "comments\nand a name" }, true],
  // Each key is required.
  ...Object.keys(ladder).map((key) => [
    Object.fromEntries(Object.entries(ladder).filter(([name]) => name !== key)),
    true,
  ]),
  // A count is a whole number, zero or more.
  ...["4", -1, 1.5, null, 2 ** 53, true].map((found) => [
    { ...ladder, found },
    true,
  ]),
  [{ ...ladder, rounds: "two" }, true],
  [{ ...ladder, reason: 5 }, true],
  [{ ...ladder, reason: null }, true],
  [{ ...ladder, reports: ["round-1-criteria.md"] }, true],
  [null, true],
  [[], true],
  // The line an earlier handoff carried is no record of the counts.
  ["found 4; fixed 4; recorded 0; rounds 2", true],
]) {
  const validate = () =>
    validatePhaseResult(
      { ...readied, selfReview },
      {
        path: handoff(1),
        kind: readied.kind,
        workOrderId: readied.workOrderId,
        id: readied.id,
        verdict: readied.verdict,
        subject: readied.subject,
        actor: readied.actor,
        criteria: criteria187,
        state: order187,
        evidenceRoot: "docs/evidence/WO-187",
        exists: () => true,
      },
    );
  if (refused)
    assert.throws(
      validate,
      { message: `${handoff(1)}: ${SELF_REVIEW}` },
      JSON.stringify(selfReview),
    );
  else assert.deepEqual(validate().unmet, [], JSON.stringify(selfReview));
}
// The real lifecycle counts every review's findings from its record, from
// the nested docs directory and from the root, and a refused record records
// nothing: [order, verdict, the record's findings, the counts recorded or
// the refusal, the report's text where the case writes its own].
for (const [n, verdict, findings, outcome, text] of [
  ["811", "pass", [], zero],
  ["812", "fail", [], literal(NO_BLOCKING_FAIL)],
  [
    "813",
    "pass",
    [
      entry("F1", "follow-up", "integration"),
      entry("F2", "operator", "new-scope"),
    ],
    { ...zero, integration: 1, "new-scope": 1 },
  ],
  [
    "814",
    "fail",
    entry("F1", "blocking", "escape"),
    /FINAL-001\.json: findings is not a list/u,
  ],
  [
    "815",
    "pass",
    [entry("F1", "follow-up", "escape"), entry("F1", "follow-up", "escape")],
    /FINAL-001\.json: finding F1 is listed twice/u,
  ],
  // A partly valid list records nothing, never the valid part's count.
  [
    "816",
    "fail",
    [grounded("F1", "escape", "WO-816"), entry("R1", "blocking", "escape")],
    /FINAL-001\.json: findings\[1\] needs an id F<n>/u,
  ],
  [
    "817",
    "pass",
    [entry("F1", "follow-up"), entry("F2", "operator", "typo")],
    literal(NEEDS_CLASS("F1")),
  ],
  // Finding-shaped prose in the report is no finding: a pass beside it
  // counts none, and a fail that lists only a follow-up names no finding.
  ["818", "pass", [], zero, prose],
  ["819", "fail", real, literal(NO_BLOCKING_FAIL), prose],
  // A grounded blocking finding fails the review and is counted.
  ["820", "fail", [grounded("F1", "escape", "WO-820")], { ...zero, escape: 1 }],
]) {
  const workOrderId = `WO-${n}`;
  const workOrderPath = `docs/work-orders/${workOrderId}-block.md`;
  write(
    workOrderPath,
    `# ${workOrderId} — block\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n\n**Acceptance criteria (all required)**\n\n1. Read.\n\n${KI} lifecycle-issue.\n\n**Non-goals:** after.\n`,
  );
  const cwd = Number(n) % 2 ? join(root, "docs") : root;
  const selected = (args) => [...args, "--work-order", workOrderId];
  const selectedCall = (args) => call(selected(args), cwd);
  // The role writes its record, then completes, in the same directory.
  const completed = (args, choices) => {
    record(selected(args), choices, cwd);
    return selectedCall(args);
  };
  const reportPath = `docs/final-reviews/${workOrderId}/FINAL-001.md`;
  selectedCall(["activate", workOrderId, workOrderPath]);
  completed(["implementation-ready", ...flags], {
    selfReview: { ...ladder, found: 2, fixed: 2, rounds: 1 },
  });
  assert.ok(
    selectedCall(["verify"]).stdout.includes(
      `Known issues and carry-ins (${workOrderPath}:10; ends before line 12, **Non-goals:**):\nlifecycle-issue.`,
    ),
  );
  report(`docs/verifications/${workOrderId}/VER-001.md`);
  completed(["verification-result", "pass", ...flags]);
  selectedCall(["final-review"]);
  report(reportPath, text);
  const result = ["final-review-result", verdict, ...flags];
  record(selected(result), { fields: { findings } }, cwd);
  if (outcome instanceof RegExp) {
    refusedResult(selected(result), outcome, workOrderId);
    continue;
  }
  recorded(selectedCall(result), reportPath, outcome, verdict, workOrderId);
}
console.log(
  "WO-187 verification briefing, handoff review counts, finding classes and planning counts passed",
);
