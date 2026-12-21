// A phase ends with one versioned record that its completion command
// validates; the Markdown report beside it is for people. Each case builds
// the lifecycle in a checkout it owns and runs the real commands there.
import test, { after } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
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
const evidenceRoot = `docs/evidence/${order}`;
const actor = {
  harness: "human",
  harnessVersion: "not-applicable",
  model: "human",
  effort: "unknown",
  source: "operator-attested",
};
const actorFlags = Object.entries(actor).flatMap(([key, value]) => [
  `--${key === "harnessVersion" ? "harness-version" : key}`,
  value,
]);
const orderText = (second = "The fixture keeps its record.") =>
  [
    `# ${order} — record fixture`,
    "",
    "**Model:** any.",
    "**Effort:** executor any; verifier any; reviewer any.",
    "**Objective:** exercise a phase's record.",
    "",
    "**Acceptance criteria (all required)**",
    "",
    "1. The fixture records its result.",
    `2. ${second}`,
    "",
  ].join("\n");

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
const ready = (unmetCriteria = []) =>
  event("ImplementationReady", { actor, unmetCriteria });

const reportPath = (id) =>
  `docs/${id.startsWith("VER-") ? "verifications" : "final-reviews"}/${order}/${id}.md`;
/** Where a dispatch's record lives: beside its report, or in the order's
 * evidence for a handoff. */
const recordPath = (id) =>
  id.startsWith("handoff-")
    ? `${evidenceRoot}/${id}.json`
    : reportPath(id).replace(/\.md$/u, ".json");

const reproduction = `${evidenceRoot}/prior-result.txt`;
const blocking = (fields = {}) => ({
  id: "F1",
  route: "blocking",
  class: "escape",
  summary: "A prior result disappeared.",
  reproduction,
  ...fields,
});
const metLines = [
  "**Criterion 1:** met. The fixture recorded its result.",
  "**Criterion 2:** met. The fixture kept its record.",
];
const findingsBlock = (entries) => [
  "<!-- dotln-findings:start -->",
  JSON.stringify(entries),
  "<!-- dotln-findings:end -->",
];
/** A report in the line forms the result commands read before records: the
 * attestation, the cost line, one line for each criterion and, unless
 * `block` is false, the findings block. */
const lineReport = ({ lines = metLines, findings = [], block = true } = {}) =>
  [
    "# Fixture judgment",
    "",
    `**Actor attestation:** ${JSON.stringify(actor)}`,
    "",
    "**Process cost:** unknown; cause no-session",
    "",
    ...lines,
    ...(block ? ["", ...findingsBlock(findings)] : []),
    "",
  ].join("\n");
/** A report that holds nothing a program ever read. */
const proseReport = "# Fixture judgment\n\nA person reads this report.\n";

const judged = (id, judgment = "met", fields = {}) => ({
  id,
  judgment,
  evidence: [`Criterion ${id} was observed in the fixture.`],
  receipts: [],
  ...fields,
});

function ownedRoot(t) {
  const root = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-phase-result-")),
  );
  t.after(() => removeTemporaryPath(root, { recursive: true, force: true }));
  return root;
}

// The subject a record names is read in a child process with the fixture's
// own Git environment, as the command under test reads it.
const subjectScript = `
import { gateCodeIdentity, gateTreeHash } from ${JSON.stringify(pathToFileURL(join(source, "scripts/lib/gate-evidence.mjs")).href)};
import { docRelative } from ${JSON.stringify(pathToFileURL(join(source, "scripts/lib/config.mjs")).href)};
const root = process.cwd();
const exclude = ["evidence", "verifications", "finalReviews"].map((key) =>
  docRelative(root, key, process.argv[1]),
);
console.log(
  JSON.stringify({
    tree: gateTreeHash(root, { exclude }),
    codeIdentity: gateCodeIdentity(root, undefined, { exclude }),
  }),
);
`;
// The subject as the product's own reader gives it, for a root of any shape.
const phaseSubjectScript = `
import { phaseSubject } from ${JSON.stringify(pathToFileURL(join(source, "scripts/lib/phase-result.mjs")).href)};
console.log(JSON.stringify(await phaseSubject(process.cwd(), process.argv[1])));
`;

/** The build-free lifecycle in an owned checkout: `history` is the log the
 * case starts from, `config` the root's dotln.config.json, and `files` what
 * else the root holds before its first commit. */
function checkout(
  t,
  { history = [activation], config, text = orderText(), files = {} } = {},
) {
  const parent = ownedRoot(t);
  const root = join(parent, "repo");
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
  const write = (file, bytes) => {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), bytes);
  };
  if (config) write("dotln.config.json", JSON.stringify(config) + "\n");
  write(orderPath, text);
  write(reproduction, "Fixture observed the prior result.\n");
  for (const [file, bytes] of Object.entries(files)) write(file, bytes);
  if (history.length)
    write(segment, history.map((row) => JSON.stringify(row)).join("\n") + "\n");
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
  const node = (script, args) =>
    spawnSync(process.execPath, [script, ...args], {
      cwd: root,
      env: { ...env, DOTLN_LAUNCHPAD: root },
      encoding: "utf8",
      maxBuffer: 8 * 1024 * 1024,
    });
  const run = (...args) => node(join(root, "scripts/resume.mjs"), args);
  const call = (...args) => {
    const result = run(...args);
    assert.equal(result.status, 0, `${args[0]}: ${result.stderr}`);
    return result;
  };
  const events = () =>
    parseControlEvents(readFileSync(join(root, segment), "utf8"));
  const subject = () => {
    const result = spawnSync(
      process.execPath,
      ["--input-type=module", "-e", subjectScript, order],
      { cwd: root, env, encoding: "utf8" },
    );
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  /** A record that is valid for the dispatch `id` names as the root stands,
   * with `fields` laid over it. */
  const record = (kind, id, fields = {}) => {
    const judgment = kind === "verification" || kind === "final-review";
    return {
      schemaVersion: "phase-result-v1",
      kind,
      workOrderId: order,
      id,
      verdict: judgment ? "pass" : "ready",
      subject: subject(),
      actor,
      cost: { unknown: true, cause: "no-session" },
      criteria: [judged("1"), judged("2")],
      ...(judgment
        ? { findings: [], unread: [], report: reportPath(id) }
        : {
            selfReview: {
              found: 0,
              fixed: 0,
              recorded: 0,
              rounds: 0,
              unreviewedLines: 0,
              reason: "The fixture ran no review.",
            },
          }),
      ...fields,
    };
  };
  const writeRecord = (id, value) => {
    const bytes = JSON.stringify(value, null, 2) + "\n";
    write(recordPath(id), bytes);
    return bytes;
  };
  /** Write a handoff's record and run its completion. */
  const handoff = (n, fields = {}) => {
    const repair = events().at(-1).type === "RepairRequested";
    writeRecord(
      `handoff-${n}`,
      record(repair ? "repair" : "implementation", `handoff-${n}`, fields),
    );
    return run(
      repair ? "repair-complete" : "implementation-ready",
      ...actorFlags,
    );
  };
  /** Dispatch a judgment, write its report and its record, and run its
   * result command. `fields` lay over a record that is valid for `verdict`;
   * `recorded: false` writes no record. */
  const judge = (
    id,
    verdict,
    {
      report = lineReport(),
      fields = {},
      dispatch = true,
      recorded = true,
    } = {},
  ) => {
    const verification = id.startsWith("VER-");
    if (dispatch) call(verification ? "verify" : "final-review");
    write(reportPath(id), report);
    if (recorded)
      writeRecord(
        id,
        record(verification ? "verification" : "final-review", id, {
          verdict,
          ...fields,
        }),
      );
    return run(
      verification ? "verification-result" : "final-review-result",
      verdict,
      ...actorFlags,
    );
  };
  return {
    root,
    env,
    node,
    run,
    call,
    events,
    write,
    record,
    writeRecord,
    handoff,
    judge,
    read: (file) => readFileSync(join(root, file)),
    status: () => JSON.parse(call("status", "--json").stdout),
  };
}

const ok = (result) => {
  assert.equal(result.status, 0, result.stderr + result.stdout);
  return result;
};
function refused(result, ...patterns) {
  assert.notEqual(result.status, 0, "the command admitted the input");
  for (const pattern of patterns)
    if (typeof pattern === "string")
      assert.ok(
        (result.stderr + result.stdout).includes(pattern),
        `the refusal does not name ${pattern}: ${result.stderr}`,
      );
    else assert.match(result.stderr + result.stdout, pattern);
}
const completed = (f, type = "VerificationCompleted") =>
  f.events().filter((row) => row.type === type);

const verifying = (t, options) =>
  checkout(t, { history: [activation, ready()], ...options });
// A fail whose report judges both criteria met and blocks on a regression,
// which the line forms admit, beside a record that judges criterion 1 unmet.
const regressionReport = lineReport({
  findings: [
    blocking({ basis: { regression: "The fixture kept the prior result." } }),
  ],
});
const unmetFirst = { criteria: [judged("1", "unmet"), judged("2")] };

const row = (criterion, number, title, run) =>
  test(`WO-301 criterion ${criterion} row ${number}: ${title}`, run);

row(1, 1, "a fail returns the criterion its record judges unmet", (t) => {
  const f = verifying(t);
  ok(
    f.judge("VER-001", "fail", {
      report: regressionReport,
      fields: unmetFirst,
    }),
  );
  assert.deepEqual(completed(f).at(-1).returned?.criteria, ["1"]);
});
row(1, 2, "a pass records beside a report no program can read", (t) => {
  const f = verifying(t);
  ok(f.judge("VER-001", "pass", { report: proseReport }));
  assert.equal(completed(f).at(-1)?.verdict, "pass");
});
row(1, 3, "the event names the record and its digest", (t) => {
  const f = verifying(t);
  f.judge("VER-001", "pass", { report: proseReport });
  const recorded = completed(f).at(-1);
  assert.equal(recorded?.resultPath, recordPath("VER-001"));
  assert.equal(
    recorded?.resultHash,
    sha256Bytes(f.read(recordPath("VER-001"))),
  );
});
row(1, 4, "the returned field names its report", (t) => {
  const f = verifying(t);
  ok(
    f.judge("VER-001", "fail", {
      report: regressionReport,
      fields: unmetFirst,
    }),
  );
  assert.equal(completed(f).at(-1).returned?.report, "VER-001");
});
row(1, 5, "a finding's basis is the ground its record gives", (t) => {
  const f = verifying(t);
  ok(
    f.judge("VER-001", "fail", {
      report: regressionReport,
      fields: { findings: [blocking({ ground: { suite: "resume" } })] },
    }),
  );
  assert.deepEqual(completed(f).at(-1).returned?.findings?.[0]?.basis, {
    suite: "resume",
  });
});
row(1, 6, "the same command with the same record appends nothing", (t) => {
  const f = verifying(t);
  ok(f.judge("VER-001", "pass"));
  const before = f.events();
  ok(f.run("verification-result", "pass", ...actorFlags));
  assert.deepEqual(f.events(), before);
});
row(1, 7, "a record of other bytes is refused by the accepted digest", (t) => {
  const f = verifying(t);
  ok(f.judge("VER-001", "pass"));
  const before = f.events();
  const accepted = before.at(-1).resultHash;
  f.writeRecord(
    "VER-001",
    f.record("verification", "VER-001", {
      unread: ["A line added after the completion."],
    }),
  );
  const retry = f.run("verification-result", "pass", ...actorFlags);
  refused(retry);
  assert.ok(accepted, "the completion recorded no digest of its record");
  refused(retry, accepted);
  assert.deepEqual(f.events(), before);
});
row(1, 8, "a re-cut request assigns a record's finding to its report", (t) => {
  const f = checkout(t, { history: [] });
  f.call("activate", order, orderPath);
  // Both forms of a handoff stand here, so the lifecycle reaches the second
  // failure whichever one the command reads.
  f.write(`${evidenceRoot}/handoff.md`, metLines.join("\n") + "\n");
  ok(f.handoff(1));
  ok(
    f.judge("VER-001", "fail", {
      report: lineReport({
        lines: [
          "**Criterion 1:** unmet. The fixture lost its result.",
          metLines[1],
        ],
      }),
      fields: unmetFirst,
    }),
  );
  f.call("fix");
  ok(f.handoff(2));
  const ground = { suite: "resume" };
  ok(
    f.judge("VER-002", "fail", {
      report: lineReport({ findings: [blocking({ basis: ground })] }),
      fields: { findings: [blocking({ ground })] },
    }),
  );
  f.call("fix");
  const prepared = f.node(join(source, "scripts/worker.mjs"), [
    "review",
    "--kind",
    "criteria",
    "--host",
    "claude",
    "--order",
    order,
    "--recut",
    "--prepare",
  ]);
  ok(prepared);
  const assigned = JSON.parse(prepared.stdout).requests[0].recut.assignments;
  assert.deepEqual(
    assigned
      .filter((item) => item.key.endsWith(":F1"))
      .map((item) => [item.key, item.reports.map((report) => report.id)]),
    [["VER-002:F1", ["VER-002"]]],
  );
});

// Each fault stands alone in a record beside a report the line forms admit.
for (const [number, title, fields, named] of [
  [
    1,
    "an actor other than the flags'",
    { actor: { ...actor, effort: "high" } },
    /\bactor\b/u,
  ],
  [
    2,
    "a declared criterion left out",
    { criteria: [judged("1")] },
    /criterion 2\b/iu,
  ],
  [
    3,
    "a criterion the order does not declare",
    { criteria: [judged("1"), judged("2"), judged("9")] },
    /criterion 9\b/iu,
  ],
  [
    4,
    "a criterion judged twice",
    { criteria: [judged("1"), judged("1"), judged("2")] },
    /criterion 1\b/iu,
  ],
  [
    5,
    "a pass over a criterion nothing waives",
    { criteria: [judged("1", "unmet"), judged("2")] },
    /criterion 1\b/iu,
  ],
  [
    6,
    "a pass that holds a blocking finding",
    { findings: [blocking({ ground: { suite: "resume" } })] },
    /\bF1\b/u,
  ],
  [
    7,
    "a waiver the log does not hold",
    { criteria: [judged("1", "waived", { ordinal: 42 }), judged("2")] },
    /\b42\b/u,
  ],
  [
    8,
    "a cost with no counters and no cause",
    { cost: { unknown: true } },
    /\bcost\b/u,
  ],
  [
    "8b",
    "a cost with a one-element array in place of a cause code",
    { cost: { unknown: true, cause: ["no-session"] } },
    /\bcost\b.*\bwithout one cause code\b/u,
  ],
  [
    9,
    "a tree the command does not read",
    (valid) => ({ subject: { ...valid.subject, tree: "0".repeat(40) } }),
    /subject\.tree/u,
  ],
  [10, "another order's record", { workOrderId: "WO-998" }, /workOrderId/u],
])
  row(2, number, `${title} is refused by name`, (t) => {
    const f = verifying(t);
    const result = f.judge("VER-001", "pass", {
      fields:
        typeof fields === "function"
          ? fields(f.record("verification", "VER-001"))
          : fields,
    });
    refused(result, named);
    assert.equal(completed(f).length, 0);
  });
row(2, 11, "an earlier allocation's id is refused by the allocation", (t) => {
  const f = verifying(t);
  ok(
    f.judge("VER-001", "fail", {
      report: regressionReport,
      fields: unmetFirst,
    }),
  );
  f.write(`${evidenceRoot}/handoff.md`, metLines.join("\n") + "\n");
  f.call("fix");
  ok(f.handoff(2));
  f.call("verify");
  f.write(reportPath("VER-002"), lineReport());
  f.writeRecord("VER-002", f.record("verification", "VER-001"));
  const result = f.run("verification-result", "pass", ...actorFlags);
  refused(result, /allocation[^\n]*VER-002/u);
  assert.equal(completed(f).length, 1);
});

// A fail whose one blocking finding the report's block holds too.
const groundCase = (t, finding, config) => {
  const f = verifying(t, {
    config,
    files: { "docs/elsewhere/prior-result.txt": "Observed elsewhere.\n" },
  });
  const { ground, ...entry } = finding;
  const result = f.judge("VER-001", "fail", {
    report: lineReport({
      findings: [{ ...entry, ...(ground ? { basis: ground } : {}) }],
    }),
    fields: { findings: [finding] },
  });
  return { f, result };
};
const regression = { regression: "The fixture kept the prior result." };
row(3, 1, "a finding without its ground is refused by the stop", (t) => {
  const { f, result } = groundCase(t, blocking());
  refused(result, "finding-ground");
  assert.equal(completed(f).length, 0);
});
row(
  3,
  2,
  "a reproduction outside the order's evidence is refused by its path",
  (t) => {
    const outside = "docs/elsewhere/prior-result.txt";
    const { f, result } = groundCase(
      t,
      blocking({ ground: regression, reproduction: outside }),
    );
    refused(result, outside);
    assert.equal(completed(f).length, 0);
  },
);
row(3, 3, "a finding without a reproduction is refused by that field", (t) => {
  const { reproduction: _, ...finding } = blocking({ ground: regression });
  const { f, result } = groundCase(t, finding);
  // Require the diagnostic for this finding. The field list alone also
  // contains the word "reproduction".
  refused(
    result,
    "finding-ground",
    /blocking finding F1 has no reproduction \(a file under docs\/evidence\/WO-999\/\)/u,
  );
  assert.equal(completed(f).length, 0);
});
row(3, 4, "the stop set to advise records and says so", (t) => {
  const { f, result } = groundCase(t, blocking(), {
    version: 1,
    stops: { "finding-ground": "advise" },
  });
  ok(result);
  assert.equal(completed(f).at(-1)?.verdict, "fail");
  const advisory = (line) =>
    line.includes("finding-ground") && line.includes("F1");
  assert.ok(
    (result.stdout + result.stderr).split("\n").some(advisory),
    "no line of the output names the stop and the finding",
  );
  assert.ok(completed(f).at(-1).evidence.advisories.some(advisory));
});

row(4, 1, "a dispatch allocated before records asks for its record", (t) => {
  const f = checkout(t, {
    history: [
      activation,
      ready(),
      event("VerificationRequested", {
        verificationId: "VER-001",
        reportPath: reportPath("VER-001"),
        costLine: "required",
      }),
    ],
  });
  const result = f.judge("VER-001", "pass", {
    dispatch: false,
    recorded: false,
  });
  refused(result, "VER-001.json");
  assert.equal(completed(f).length, 0);
});

// The handoff after a second failed verification asks for no re-cut here.
const unbounded = { version: 1, stops: { "judgment-bound": "off" } };
const failedVerification = (id) => {
  const identity = { verificationId: id, reportPath: reportPath(id) };
  return [
    event("VerificationRequested", identity),
    event("VerificationCompleted", {
      ...identity,
      verdict: "fail",
      actor,
      reportHash: sha256Bytes(lineReport()),
    }),
  ];
};
const repairOf = (id) =>
  event("RepairRequested", {
    sourceFindingId: id,
    sourceReportPath: reportPath(id),
  });
const repaired = event("RepairCompleted", { actor, unmetCriteria: [] });
/** A log that waits on the handoff of its `repairs`-th repair. */
const repairing = (repairs) => {
  const rows = [activation, ready()];
  for (let n = 1; n <= repairs; n++) {
    const id = `VER-${String(n).padStart(3, "0")}`;
    rows.push(...failedVerification(id), repairOf(id));
    if (n < repairs) rows.push(repaired);
  }
  return rows;
};
const reports = (repairs) =>
  Object.fromEntries(
    Array.from({ length: repairs }, (_, n) => [
      reportPath(`VER-${String(n + 1).padStart(3, "0")}`),
      lineReport(),
    ]),
  );
/** Run the lifecycle through `repairs` repairs with the real commands, each
 * handoff ending with its own record. */
function handedOff(t, repairs) {
  const f = checkout(t, { config: unbounded });
  ok(f.handoff(1));
  for (let n = 1; n <= repairs; n++) {
    ok(
      f.judge(`VER-${String(n).padStart(3, "0")}`, "fail", {
        report: regressionReport,
        fields: unmetFirst,
      }),
    );
    f.call("fix");
    ok(f.handoff(n + 1));
  }
  return f;
}
const handoffEvents = (f) =>
  f
    .events()
    .filter((item) =>
      ["ImplementationReady", "RepairCompleted"].includes(item.type),
    );

row(
  5,
  1,
  "an implementation's handoff records its unmet criteria from its record",
  (t) => {
    const f = checkout(t, { config: unbounded });
    ok(f.handoff(1, { criteria: [judged("1"), judged("2", "unmet")] }));
    assert.deepEqual(f.events().at(-1).unmetCriteria, ["2"]);
  },
);
row(5, 2, "a repair's handoff records with its own record", (t) => {
  const f = checkout(t, {
    config: unbounded,
    history: repairing(1),
    files: reports(1),
  });
  f.writeRecord("handoff-1", f.record("implementation", "handoff-1"));
  ok(f.handoff(2));
  assert.equal(f.events().at(-1).type, "RepairCompleted");
});
row(
  5,
  3,
  "the implementation's record still hashes to its event after a repair",
  (t) => {
    const f = handedOff(t, 1);
    const [first] = handoffEvents(f);
    assert.equal(first.resultPath, recordPath("handoff-1"));
    assert.equal(
      first.resultHash,
      sha256Bytes(f.read(recordPath("handoff-1"))),
    );
  },
);
row(
  5,
  4,
  "a repair given only the implementation's record is refused by its own path",
  (t) => {
    const f = checkout(t, {
      config: unbounded,
      history: repairing(1),
      files: reports(1),
    });
    f.writeRecord("handoff-1", f.record("implementation", "handoff-1"));
    refused(f.run("repair-complete", ...actorFlags), "handoff-2.json");
    assert.equal(f.events().at(-1).type, "RepairRequested");
  },
);
row(5, 5, "a second repair's handoff records with a third record", (t) => {
  const f = checkout(t, {
    config: unbounded,
    history: repairing(2),
    files: reports(2),
  });
  ok(f.handoff(3));
  assert.equal(f.events().at(-1).type, "RepairCompleted");
});
row(5, 6, "a replay reads three records, each hashing to its event", (t) => {
  const f = handedOff(t, 2);
  assert.equal(fold(f.events()).phase, f.status().phase);
  assert.deepEqual(
    handoffEvents(f).map((item) => [
      item.resultPath,
      item.resultHash === sha256Bytes(f.read(item.resultPath)),
    ]),
    [1, 2, 3].map((n) => [recordPath(`handoff-${n}`), true]),
  );
});
row(
  5,
  7,
  "an accepted record whose bytes change is refused by its digest",
  (t) => {
    const accepted = sha256Bytes("the bytes the completion accepted\n");
    const history = [
      ...repairing(2),
      {
        ...repaired,
        resultPath: recordPath("handoff-3"),
        resultHash: accepted,
      },
    ];
    const f = checkout(t, { config: unbounded, history, files: reports(2) });
    f.writeRecord("handoff-3", f.record("repair", "handoff-3"));
    refused(f.run("repair-complete", ...actorFlags), accepted);
    assert.deepEqual(
      f.events(),
      parseControlEvents(history.map(JSON.stringify).join("\n")),
    );
  },
);
row(
  5,
  8,
  "a met criterion's live receipt of another code identity is refused by name",
  (t) => {
    const receipt = (identity) =>
      JSON.stringify({ codeIdentity: { source: { codeIdentity: identity } } }) +
      "\n";
    const f = checkout(t, {
      text: orderText("A live drive records its receipt."),
      files: {
        [`${evidenceRoot}/live-drive-attempt-1.json`]: receipt("0".repeat(64)),
      },
    });
    const { codeIdentity } = f.record("implementation", "handoff-1").subject;
    // The ledger cites a receipt of this code, so the line forms admit it.
    f.write(`${evidenceRoot}/live-drive-attempt-2.json`, receipt(codeIdentity));
    f.write(
      `${evidenceRoot}/handoff.md`,
      [
        metLines[0],
        "**Criterion 2:** met. See live-drive-attempt-2.json.",
      ].join("\n") + "\n",
    );
    const result = f.handoff(1, {
      criteria: [
        judged("1"),
        judged("2", "met", {
          receipts: [`${evidenceRoot}/live-drive-attempt-1.json`],
        }),
      ],
    });
    refused(result, "live-drive-attempt-1.json");
    assert.equal(f.events().at(-1).type, "WorkOrderActivated");
  },
);

test("a handoff the operator reopened ends with a record of its own, and the accepted one stays", (t) => {
  const f = checkout(t, { config: unbounded });
  ok(f.handoff(1));
  const accepted = f.read(recordPath("handoff-1"));
  const words =
    "Operator: I widened the fixture order after its handoff; reopen it.\n";
  f.write("docs/intake/notes/reopen.md", words);
  f.call(
    "reopen-handoff",
    "--reason",
    "the operator widened the order after its handoff",
    "--capture",
    "docs/intake/notes/reopen.md",
    "--capture-hash",
    sha256Bytes(words),
    ...actorFlags,
  );
  assert.equal(f.status().phase, "active");
  assert.match(f.call("briefing").stdout, /handoff-2\.json/u);
  // The first handoff's record is no record of the second.
  refused(f.run("implementation-ready", ...actorFlags), "handoff-2.json");
  ok(f.handoff(2));
  const [first, second] = handoffEvents(f);
  assert.equal(first.resultPath, recordPath("handoff-1"));
  assert.equal(second.resultPath, recordPath("handoff-2"));
  assert.deepEqual(f.read(recordPath("handoff-1")), accepted);
  assert.equal(sha256Bytes(accepted), first.resultHash);
});

// The path a role takes. The cases above give a record the subject the
// product's reader computes; a role has the two values its briefing printed.
test("a record that states the Subject line its briefing printed is accepted, for a handoff and for a judgment", (t) => {
  const f = checkout(t);
  const printed = (command) => {
    const line =
      /^Subject: tree (?<tree>\S+); codeIdentity (?<codeIdentity>\S+)$/mu.exec(
        f.call(command).stdout,
      );
    assert.ok(line, `${command} printed no Subject line`);
    return { tree: line.groups.tree, codeIdentity: line.groups.codeIdentity };
  };
  ok(f.handoff(1, { subject: printed("briefing") }));
  // The verifier's dispatch prints its own, read once the dispatch is
  // recorded; the report and the record written after it change neither.
  ok(
    f.judge("VER-001", "pass", {
      dispatch: false,
      fields: { subject: printed("verify") },
    }),
  );
  const [handoff] = handoffEvents(f);
  assert.ok(handoff.resultHash, "the handoff's completion bound no record");
  assert.ok(
    completed(f).at(-1)?.resultHash,
    "the verification's completion bound no record",
  );
});

test("a record's subject leaves out the order's record directories in a root that keeps its documents elsewhere", (t) => {
  const parent = ownedRoot(t);
  const root = join(parent, "repo");
  const write = (file, bytes) => {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), bytes);
  };
  write(
    "dotln.config.json",
    JSON.stringify({ version: 1, roots: { docs: "records" } }) + "\n",
  );
  write("records/work-orders/WO-999-fixture.md", orderText());
  write("src/subject.mjs", "export const subject = 1;\n");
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
  ]) {
    const git = spawnGit(args, { cwd: root, env, encoding: "utf8" });
    assert.equal(git.status, 0, git.stderr);
  }
  const subject = () => {
    const result = spawnSync(
      process.execPath,
      ["--input-type=module", "-e", phaseSubjectScript, order],
      { cwd: root, env, encoding: "utf8" },
    );
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  const before = subject();
  // The three directories a phase writes its record, report and evidence in.
  write("records/evidence/WO-999/handoff-1.json", "{}\n");
  write("records/verifications/WO-999/VER-001.json", "{}\n");
  write("records/final-reviews/WO-999/FINAL-001.md", "# A report\n");
  assert.deepEqual(subject(), before);
  // Another order's evidence is part of the candidate, in both values: this
  // root's documents are not under docs/, so the code identity reads them.
  write("records/evidence/WO-998/note.md", "Another order's note.\n");
  const moved = subject();
  assert.notEqual(moved.tree, before.tree);
  assert.notEqual(moved.codeIdentity, before.codeIdentity);
});

/** The fixture order at final review, its record counting one escape and
 * one integration finding and its report holding no findings block. */
function reviewed(t) {
  const f = verifying(t);
  ok(f.judge("VER-001", "pass"));
  const finding = (id, kind) => ({
    id,
    route: "follow-up",
    class: kind,
    summary: `A ${kind} finding of the fixture.`,
  });
  ok(
    f.judge("FINAL-001", "pass", {
      report: lineReport({ block: false }),
      fields: {
        findings: [finding("F1", "escape"), finding("F2", "integration")],
      },
    }),
  );
  return completed(f, "FinalReviewCompleted").at(-1);
}
for (const [number, kind] of [
  [1, "escape"],
  [2, "integration"],
])
  row(
    6,
    number,
    `a final review counts its ${kind} finding from its record`,
    (t) => {
      assert.equal(reviewed(t)?.findingCounts?.[kind], 1);
    },
  );

row(
  7,
  4,
  "the meter's check passes a completed verification whose report has no cost line",
  (t) => {
    const f = checkout(t, {
      history: [
        activation,
        ready(),
        event("VerificationRequested", {
          verificationId: "VER-001",
          reportPath: reportPath("VER-001"),
          costLine: "required",
        }),
        event("VerificationCompleted", {
          verificationId: "VER-001",
          reportPath: reportPath("VER-001"),
          verdict: "pass",
          actor,
          reportHash: sha256Bytes(proseReport),
        }),
      ],
      files: { [reportPath("VER-001")]: proseReport },
    });
    const meta = (...args) => f.node(join(source, "scripts/meta.mjs"), args);
    // The pages the check compares are written first, so only what it judges
    // of this order's records can refuse.
    ok(meta());
    ok(meta("--check"));
  },
);

/** A registered target order carried through its records filing, built once
 * for the rows that read it: the verification's completion, the row the
 * filing listed for its record, and a reader of the log as it stands. */
let filing;
// The fixture outlives the row that built it, so the file removes it.
let filingBase;
after(() => {
  if (filingBase)
    removeTemporaryPath(filingBase, { recursive: true, force: true });
});
const filedTargetOrder = () =>
  (filing ??= (async () => {
    const { actorArgs, fixture, reviewedRecordsOrder } =
      await import("./lib/target-worktree-fixture.mjs");
    const { eventsForOrder, readControl } =
      await import("./lib/control-store.mjs");
    const { targetRecordSources } = await import("./lib/target-worktrees.mjs");
    const base = realpathSync(
      createFixtureRoot(join(tmpdir(), "dotln-phase-result-target-")),
    );
    filingBase = base;
    const f = fixture(base);
    reviewedRecordsOrder(f);
    const read = () => {
      const control = readControl(f.orderRoot);
      return {
        state: control.orders.get(order).state,
        events: eventsForOrder(control, order),
      };
    };
    const reviewed = read();
    const completion = reviewed.events.find(
      (item) => item.type === "VerificationCompleted",
    );
    const listed = targetRecordSources(
      f.orderRoot,
      reviewed.state,
      reviewed.events,
    ).find((item) => item.path.endsWith("/VER-001.json"));
    f.ok(f.resume(["target-records", ...actorArgs]));
    return { f, read, completion, listed };
  })());
row(7, 5, "the filing lists the record with its event's digest", async () => {
  const { completion, listed } = await filedTargetOrder();
  assert.ok(completion.resultHash, "the completion recorded no digest");
  assert.equal(listed?.expectedHash, completion.resultHash);
});
row(7, 6, "the copy in the target hashes to the event's digest", async () => {
  const { f, completion, listed } = await filedTargetOrder();
  assert.ok(listed, "the filing listed no record");
  assert.equal(
    sha256Bytes(readFileSync(join(f.target, listed.path))),
    completion.resultHash,
  );
});
row(7, 7, "a replay of the target's records reads the copy", async () => {
  const { readTargetRecord, targetRecordReference } =
    await import("./lib/target-record-reader.mjs");
  const { f, read, completion } = await filedTargetOrder();
  const filed = read();
  const reference = targetRecordReference(
    f.orderRoot,
    filed.state,
    completion.resultPath,
    filed.events,
  );
  assert.ok(reference, "the filing bound no copy of the record");
  assert.equal(
    JSON.parse(readTargetRecord(f.orderRoot, filed.state, reference)).id,
    "VER-001",
  );
});

row(8, 1, "the verify briefing names the record's path", (t) => {
  assert.ok(verifying(t).call("verify").stdout.includes("VER-001.json"));
});
row(8, 2, "the verify briefing teaches no cost line", (t) => {
  assert.ok(!verifying(t).call("verify").stdout.includes("**Process cost:**"));
});
row(
  8,
  11,
  "the verify briefing names the handoff record of an unmet criterion",
  (t) => {
    // The executor's record judges criterion 1 unmet, and the handoff's
    // completion binds that record: the sentence names the path it bound.
    const f = checkout(t);
    ok(f.handoff(1, unmetFirst));
    assert.ok(f.call("verify").stdout.includes("handoff-1.json"));
  },
);
test("the verify briefing names no record for a handoff that bound none", (t) => {
  // A handoff recorded before a handoff ended with a record: its event holds
  // the unmet criterion and no record, and nothing was written at the path a
  // record would have. The sentence names the handoff and no file.
  const f = checkout(t, { history: [activation, ready(["1"])] });
  const briefing = f.call("verify").stdout;
  assert.ok(briefing.includes("1 unmet in its handoff"), briefing);
  assert.ok(!briefing.includes("handoff-1.json"), briefing);
});

import { publicationFixture } from "./lib/phase-result-fixture.mjs";
import { PUBLICATION_VERSION } from "./lib/phase-result.mjs";
import {
  disposeFollowup,
  planningFollowups,
  syncFollowups,
} from "./lib/planning-followups.mjs";
import { followupIds } from "./lib/review-publication.mjs";

test("a settled follow-up returns when its decision reopens", (t) => {
  const f = verifying(t);
  const id = "WO-999-D001";
  const base = {
    date: "2026-12-20",
    dispatch: "resume: fix",
    evidence: ["Observed."],
    rejected: [],
    reopenWhen: "The screen changes.",
  };
  const entry = (row) =>
    `## ${row.id}\n\n\`\`\`json\n${JSON.stringify({ ...base, ...row })}\n\`\`\`\n`;
  const first = entry({
    id,
    decision: "Keep the message.",
    followup: "Check it.",
  });
  const file = `${evidenceRoot}/decisions.md`;
  f.write(file, first);
  assert.deepEqual(followupIds(f.root, order), [id]);
  syncFollowups(f.root);
  const {
    revision,
    rows: [row],
  } = planningFollowups(f.root);
  disposeFollowup(f.root, {
    id: row.id,
    expectedRevision: revision,
    sourceRevision: row.sourceRevision,
    status: "settled",
    reason: "The test passes.",
    reopenWhen: base.reopenWhen,
    targets: [],
  });
  assert.deepEqual(followupIds(f.root, order), []);
  f.write(
    file,
    `${first}\n${entry({ id: "WO-999-D002", decision: "Check the new text.", reopens: { decisionId: id, observation: "New wording." } })}`,
  );
  assert.deepEqual(followupIds(f.root, order), [id]);
  syncFollowups(f.root);
  assert.deepEqual(followupIds(f.root, order), [id]);
  const settle = () => {
    const {
      revision,
      rows: [row],
    } = planningFollowups(f.root);
    disposeFollowup(f.root, {
      id: row.id,
      expectedRevision: revision,
      sourceRevision: row.sourceRevision,
      status: "settled",
      reason: "Checked again.",
      reopenWhen: base.reopenWhen,
      targets: [],
    });
    assert.deepEqual(followupIds(f.root, order), []);
  };
  settle();
  f.write(
    "docs/evidence/WO-998/decisions.md",
    entry({
      id: "WO-998-D001",
      decision: "Review it again.",
      reopens: {
        decisionId: id,
        observation: "Another order changed the screen.",
      },
    }),
  );
  assert.deepEqual(followupIds(f.root, order), [id]);
  syncFollowups(f.root);
  settle();
  const commit = (args) => {
    const result = spawnGit(args, { cwd: f.root, encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
  };
  commit(["add", "-A"]);
  commit([
    "-c",
    "user.name=Fixture",
    "-c",
    "user.email=fixture@example.invalid",
    "commit",
    "-qm",
    "Settle observations",
  ]);
  assert.deepEqual(followupIds(f.root, order, "HEAD"), []);
  f.write(
    "docs/evidence/WO-997/decisions.md",
    entry({
      id: "WO-997-D001",
      decision: "Check the third order.",
      reopens: { decisionId: id, observation: "A new observation." },
    }),
  );
  assert.deepEqual(followupIds(f.root, order), [id]);
  assert.deepEqual(followupIds(f.root, order, "HEAD"), []);
});

test("WO-354 criterion 1: completion names every publication fault", (t) => {
  const form = "docs/control/document-forms.json";
  const f = verifying(t, {
    files: { [form]: readFileSync(join(source, form)) },
  });
  ok(f.judge("VER-001", "pass"));
  assert.match(f.call("final-review").stdout, /phase-result-v2/);
  assert.equal(f.events().at(-1).resultVersion, PUBLICATION_VERSION);
  assert.equal(fold(f.events()).finalReviewVersion, PUBLICATION_VERSION);
  const attempt = (publication, unread = []) =>
    f.judge("FINAL-001", "pass", {
      dispatch: false,
      fields: { schemaVersion: PUBLICATION_VERSION, publication, unread },
    });
  const valid = publicationFixture();
  const before = "b".repeat(201),
    check = Array(6).fill(valid.check[0]);
  refused(attempt(undefined), "publication");
  refused(attempt({ ...valid, before }), "publication.before", "200");
  refused(attempt({ ...valid, now: "Two\nlines" }), "publication.now");
  refused(attempt({ ...valid, check }), "publication.check", "5");
  refused(
    attempt({ ...valid, before, check }),
    "publication.before",
    "publication.check",
  );
  refused(
    attempt({ ...valid, other: 1 }, [{ what: "unread" }]),
    "publication.other",
    "unread[0].risk",
  );
  const id = "WO-999-D001";
  const entry = {
    id,
    date: "2026-12-19",
    dispatch: "resume: next",
    decision: "Wait.",
    evidence: ["Observed."],
    rejected: [],
    reopenWhen: "Later.",
    followup: "Look.",
  };
  f.write(
    `${evidenceRoot}/decisions.md`,
    `# Decisions\n\n## ${id}\n\n\`\`\`json\n${JSON.stringify(entry)}\n\`\`\`\n`,
  );
  refused(attempt(valid), id);
  assert.equal(f.events().at(-1).type, "FinalReviewRequested");
  const publication = {
    ...valid,
    open: [{ id, what: "Wait.", reopen: "Later." }],
  };
  f.writeRecord(
    "FINAL-001",
    f.record("final-review", "FINAL-001", {
      schemaVersion: PUBLICATION_VERSION,
      publication,
    }),
  );
  ok(f.node(join(source, "scripts/release.mjs"), ["render", order]));
  ok(f.run("final-review-result", "pass", ...actorFlags));
  assert.equal(f.events().at(-1).verdict, "pass");
});

test("WO-354 criterion 1: an older dispatch keeps its first version", (t) => {
  const f = verifying(t);
  ok(f.judge("VER-001", "pass"));
  f.call("final-review");
  const history = f.events();
  delete history.at(-1).resultVersion;
  assert.equal(Object.hasOwn(fold(history), "finalReviewVersion"), false);
  f.write(segment, history.map(JSON.stringify).join("\n") + "\n");
  const form = "docs/control/document-forms.json";
  f.write(form, readFileSync(join(source, form)));
  assert.match(f.call("briefing").stdout, /phase-result-v1/);
  ok(f.judge("FINAL-001", "pass", { dispatch: false }));
  assert.equal(f.events().at(-1).verdict, "pass");
});
