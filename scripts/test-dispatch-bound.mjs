import { execFile, spawnSync } from "node:child_process";
import { makeRepo, commit } from "./test-plan-order-fixture.mjs";
import { installLaunchpadForge } from "./test-target-publication-fixture.mjs";
import { runGit } from "./lib/git.mjs";
import {
  emitHarness,
  harnessInstallation,
  preserveHarnessRuntime,
} from "./lib/harness.mjs";
import { admitCodexLaunch } from "./lib/review-worker.mjs";

import {
  admitSubagentTool,
  subagentUsage,
} from "../packages/skeleton/dist/src/subagent-budget.js";
import { readJournalRows } from "../packages/skeleton/src/dispatch-journal.mjs";

import {
  beginHarnessSessionOnce,
  bindDispatchBound,
  recordCodexDispatch,
  recordOperatorMessage,
  seedHarnessWriter,
} from "../packages/skeleton/dist/src/harness-host.js";
import { operationalFailures, failureWindow } from "./lib/plan-failures.mjs";
import {
  harnessPromptIntent,
  operatorMessageClass,
} from "../packages/compiler/dist/src/index.js";
import { fold } from "./lib/control.mjs";
import { LIFECYCLE_ROUTES } from "./lib/lifecycle-actions.mjs";
import { phaseEnvironment } from "./lib/drive-session.mjs";
import { recordGateChecks } from "./lib/gate-evidence.mjs";
import {
  fixtureRegression,
  phaseRecordFixture,
} from "./lib/phase-result-fixture.mjs";
import test from "./lib/test-shards.mjs";
import assert from "node:assert/strict";
import {
  cpSync,
  readFileSync,
  statSync,
  realpathSync,
  renameSync,
  symlinkSync,
  appendFileSync,
  mkdirSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "./lib/temporary-roots.mjs";
import { write } from "./lib/helpers.mjs";
import {
  dispatchStanding,
  requireRedispatchBound,
  dispatchBoundActivity,
  dispatchBoundMessage,
  dispatchStandingLine,
  dispatchJournals,
  dispatchEvents,
  dispatchBoundResult,
  recordBoundStop,
  activationSubagentCap,
  dispatchSubagentCap,
  effectiveDispatchLimits,
  idleTime,
} from "./lib/dispatch-bound.mjs";
import { readBudgets } from "./lib/process-budget.mjs";
import { boundedCommand } from "./lib/bounded-command.mjs";
import { formatDuration } from "./lib/duration.mjs";
import { captureTiming, recordingSession } from "./lib/off-ramps.mjs";

const source = resolve(import.meta.dirname, "..");
const id = "dispatch-bound-fixture";
const key = createHash("sha256").update(id).digest("hex");
const start = "2030-01-01T00:00:00.000Z";
const journal = {
  role: "executor",
  intent: "resume: next",
  startedAt: start,
  workOrder: "WO-999",
};
function fixture(t) {
  const root = createFixtureRoot(join(tmpdir(), "dotln-dispatch-bound-"));
  t.after(() => removeTemporaryPath(root, { recursive: true, force: true }));
  const budgets = JSON.parse(
    readFileSync(join(source, "scripts/kit/budgets.template.json"), "utf8"),
  );
  budgets.dispatches.executor.wallClockMs = 1000;
  budgets.dispatches.executor.completeRuns = 3;
  write(root, "docs/control/budgets.json", JSON.stringify(budgets));
  write(
    root,
    `docs/control/local/harness/${key}.json`,
    JSON.stringify(journal),
  );
  return { root, budgets };
}

test("WO-281: the budgets loader leaves the long-paragraph figure to the document check, so a mistyped figure stops no dispatch", (t) => {
  const { root, budgets } = fixture(t);
  for (const documents of [
    { paragraphWords: "many" },
    { paragraphWords: 0 },
    { paragraphWords: 120.5 },
    { paragraphWord: 200 },
    "none",
  ]) {
    write(
      root,
      "docs/control/budgets.json",
      JSON.stringify({ ...budgets, documents }),
    );
    assert.equal(
      readBudgets(root).dispatches.executor.completeRuns,
      3,
      JSON.stringify(documents),
    );
  }
});

test("each consumer derives time bounds from its own history, with an eight-hour floor and stable dispatch cutoff", (t) => {
  const hour = 60 * 60 * 1000;
  const template = JSON.parse(
    readFileSync(join(source, "scripts/kit/budgets.template.json"), "utf8"),
  );
  assert.equal(template.dispatches.executor.wallClockMs, "local-median");
  assert.equal(template.dispatches.executor.repair.wallClockMs, "local-median");
  const first = fixture(t).root;
  const second = fixture(t).root;
  for (const root of [first, second])
    write(root, "docs/control/budgets.json", JSON.stringify(template));
  const history = (root, samples) =>
    samples.forEach((hours, index) => {
      const workOrderId = `WO-${900 + index}`;
      const from = Date.parse("2029-01-01T00:00:00.000Z") + index * 24 * hour;
      write(
        root,
        `docs/control/orders/${workOrderId}.jsonl`,
        [
          {
            type: "WorkOrderActivated",
            workOrderId,
            workOrderPath: `docs/work-orders/${workOrderId}.md`,
            recordedAt: new Date(from).toISOString(),
          },
          {
            type: "ImplementationReady",
            workOrderId,
            recordedAt: new Date(from + hours * hour).toISOString(),
          },
        ]
          .map(JSON.stringify)
          .join("\n") + "\n",
      );
    });
  assert.equal(
    readBudgets(first).dispatches.executor.wallClockMs,
    8 * hour,
    "a new consumer has an eight-hour fallback",
  );
  history(first, [1, 3, 5]);
  history(second, [0.5]);
  const firstBudget = readBudgets(first).dispatches.executor;
  assert.equal(firstBudget.wallClockMs, 12 * hour);
  assert.equal(firstBudget.wallClockBasis.medianMs, 3 * hour);
  assert.equal(firstBudget.wallClockBasis.sampleCount, 3);
  assert.equal(
    readBudgets(second).dispatches.executor.wallClockMs,
    8 * hour,
    "a different consumer does not inherit the first consumer's median",
  );
  assert.equal(
    readBudgets(first).dispatches.verifier.wallClockMs,
    8 * hour,
    "another phase does not borrow implementation history",
  );
  const cutoff = "2028-12-31T23:59:59.000Z";
  assert.equal(
    readBudgets(first, { cutoff }).dispatches.executor.wallClockMs,
    8 * hour,
    "later completions cannot change a running dispatch's bound",
  );
  const standing = dispatchStanding(first, {
    session: id,
    now: Date.parse(start),
    events: [],
    gates: [],
  });
  assert.equal(standing.wallClockMs, 12 * hour);
  assert.equal(standing.wallClockBasis.cutoff, start);
});

test("as-needed authorization removes both bounds early, preserves counters, and expires at phase completion", (t) => {
  const { root } = fixture(t);
  const events = ["wallClockMs", "completeRuns"].map((metric) => ({
    type: "DispatchBoundAccepted",
    workOrderId: "WO-999",
    phase: "active",
    metric,
    ceiling: null,
  }));
  const gates = Array.from({ length: 7 }, () => ({
    checkId: "npm test",
    executed: true,
    gateSelection: "review",
    recordedAt: start,
  }));
  const standing = (extra = {}) =>
    dispatchStanding(root, {
      session: id,
      now: Date.parse(start) + 1e9,
      events,
      gates,
      ...extra,
    });
  const allowed = standing();
  assert.notEqual(allowed.state, "exceeded");
  assert.equal(allowed.wallClockMs, null);
  assert.equal(allowed.bound, null);
  assert.equal(
    allowed.completeRuns,
    7,
    "unrestricted permission does not reset consumed runs",
  );
  assert.equal(allowed.startedAt, start);
  assert.match(dispatchStandingLine(allowed), /as needed/);
  assert.equal(
    standing({ events: [...events, { type: "ImplementationReady" }] }).state,
    "exceeded",
  );
  assert.equal(
    standing({
      events: events.map((event) => ({ ...event, phase: "verifying" })),
    }).state,
    "exceeded",
  );
});

test("an accepted subagent cap reaches its own dispatch alone, never falls below the budgets file's value and leaves the wall-clock standing as it was", (t) => {
  const { root, budgets } = fixture(t);
  const accepted = (ceiling, extra = {}) => ({
    type: "DispatchBoundAccepted",
    workOrderId: "WO-999",
    phase: "active",
    metric: "subagentCap",
    ceiling,
    ...extra,
  });
  const cap = (events, base = 20, session = id) =>
    dispatchSubagentCap(root, base, { session, events });
  assert.equal(cap([]), 20);
  assert.equal(cap([accepted(40)]), 40);
  assert.equal(cap([accepted(40), accepted(30)]), 40);
  assert.equal(cap([accepted(40), accepted(null)]), null, "unlimited");
  assert.equal(cap([accepted(5)]), 20, "an acceptance never lowers the cap");
  assert.equal(cap([accepted(40)], null), null, "a disabled cap stays so");
  // The acceptance is the dispatch's: another phase's, or one made before
  // this phase last completed, does not reach it.
  assert.equal(cap([accepted(40, { phase: "verifying" })]), 20);
  assert.equal(cap([accepted(40), { type: "ImplementationReady" }]), 20);
  // A session that dispatched no order reads the base, whatever is recorded.
  assert.equal(cap([accepted(40)], 20, "a-session-with-no-journal"), 20);
  // The same fold answers the lifecycle, from the budgets file's top-level
  // value and not from a role's row.
  assert.equal(
    effectiveDispatchLimits(
      { ...budgets, subagentCap: 7 },
      "executor",
      "active",
      [accepted(9)],
    ).subagentCap,
    9,
  );
  assert.equal(
    effectiveDispatchLimits(budgets, "verifier", "active", []).subagentCap,
    budgets.subagentCap === undefined ? 20 : budgets.subagentCap,
  );
  // A drive spans an order's phases, so it reads every acceptance of the
  // activation.
  assert.equal(
    activationSubagentCap(20, [accepted(40, { phase: "verifying" })]),
    40,
  );
  assert.equal(activationSubagentCap(20, [accepted(null)]), null);
  assert.equal(activationSubagentCap(20, []), 20);
  // The standing is the two bounds': its rows, its state and its line read
  // as they did before the cap was accepted.
  const standing = (events) =>
    dispatchStanding(root, {
      session: id,
      now: Date.parse(start) + 500,
      events,
      gates: [],
    });
  for (const events of [[accepted(40)], [accepted(null)]]) {
    assert.deepEqual(standing(events), standing([]));
    assert.equal(
      dispatchStandingLine(standing(events)),
      dispatchStandingLine(standing([])),
    );
  }
  // With no bound set, an unlimited cap does not make the standing read as
  // an unlimited bound.
  const unset = JSON.parse(JSON.stringify(budgets));
  unset.dispatches.executor.wallClockMs = null;
  unset.dispatches.executor.completeRuns = null;
  write(root, "docs/control/budgets.json", JSON.stringify(unset));
  assert.equal(standing([accepted(null)]).state, "unset");
  assert.match(
    standing([]).routes,
    /accept-overrun <wallClockMs\|completeRuns\|subagentCap>/u,
  );
});

test("real Codex redispatch preserves a prior thread's consumed budget and renews only on reactivation", (t) => {
  const { root } = fixture(t);
  const file = "docs/control/orders/WO-999.jsonl";
  const actor = {
    harness: "codex-cli",
    harnessVersion: "fixture",
    model: "fixture",
    effort: "max",
    source: "self-reported",
  };
  const activation = {
    type: "WorkOrderActivated",
    workOrderId: "WO-999",
    workOrderPath: "docs/work-orders/WO-999.md",
    recordedAt: start,
  };
  const accepted = (metric) => ({
    type: "DispatchBoundAccepted",
    workOrderId: "WO-999",
    phase: "active",
    metric,
    ceiling: metric === "completeRuns" ? 4 : 3000,
    reason: "operator authorizes one more review",
    capture: "docs/intake/operator.md",
    captureHash: `sha256:${"a".repeat(64)}`,
    actor,
  });
  let events = [activation, accepted("wallClockMs"), accepted("completeRuns")];
  const persist = () =>
    write(root, file, events.map(JSON.stringify).join("\n") + "\n");
  persist();
  const resetKey = createHash("sha256")
    .update("legacy-reset-thread")
    .digest("hex");
  write(
    root,
    `docs/control/local/harness/${resetKey}.json`,
    JSON.stringify({ ...journal, startedAt: "2030-01-01T00:00:02.000Z" }),
  );
  assert.equal(
    requireRedispatchBound(root, {
      workOrder: "WO-999",
      intent: "resume: next",
      now: Date.parse(start) + 2500,
    }).startedAt,
    start,
  );
  assert.throws(
    () =>
      requireRedispatchBound(root, {
        workOrder: "WO-999",
        intent: "resume: next",
        now: Date.parse(start) + 3500,
      }),
    { code: "DOTLN_DISPATCH_BOUND" },
  );
  write(
    root,
    "scripts/resume.mjs",
    'console.log(JSON.stringify({workOrder:"WO-999",phase:"active"}));\n',
  );
  const gates = Array.from({ length: 3 }, () => ({
    checkId: "npm test",
    executed: true,
    gateSelection: "review",
    recordedAt: start,
  }));
  for (const session of ["second-thread", "third-thread"]) {
    const key = createHash("sha256").update(session).digest("hex");
    const file = `docs/control/local/harness/${key}.json`;
    const ownStart = "2030-01-01T00:00:02.000Z";
    write(
      root,
      file,
      JSON.stringify({
        role: "executor",
        startedAt: ownStart,
        startingEventCount: 1,
        reads: [],
      }),
    );
    recordCodexDispatch(root, session, "next", "WO-999");
    const recorded = JSON.parse(readFileSync(join(root, file), "utf8"));
    assert.equal(
      recorded.startedAt,
      ownStart,
      "usage retains its own session start",
    );
    assert.equal(recorded.boundDispatch.startedAt, start);
    const standing = (extra) =>
      dispatchStanding(root, {
        session,
        now: Date.parse(start) + 2000,
        gates,
        ...extra,
      });
    assert.equal(standing().completeRuns, 3);
    assert.equal(standing().elapsedMs, 2000);
    assert.equal(standing().bound, 4);
    assert.equal(standing().state, "within");
    assert.equal(
      standing({ gates: [...gates, gates[0]] }).state,
      "exceeded",
      "only one additional run is admitted",
    );
  }
  const renewed = "2031-01-01T00:00:00.000Z";
  events = [
    ...events,
    {
      type: "ImplementationReady",
      workOrderId: "WO-999",
      recordedAt: "2030-01-01T00:00:03.000Z",
    },
    { ...activation, recordedAt: renewed },
  ];
  persist();
  const session = { role: "executor", startingEventCount: 0, reads: [] };
  bindDispatchBound(
    root,
    session,
    "executor",
    "resume: next",
    "WO-999",
    renewed,
  );
  assert.equal(session.boundDispatch.startedAt, renewed);
  const result = dispatchStanding(root, {
    journal: session,
    events: [events.at(-1)],
    gates,
    now: Date.parse(renewed),
  });
  assert.equal(result.completeRuns, 0);
  assert.equal(result.bound, 3);
});

test("configured lifecycle roots share the installed journal lane and preserve their request boundary", (t) => {
  const { root, budgets } = fixture(t);
  write(
    root,
    "dotln.config.json",
    JSON.stringify({
      version: 1,
      roots: { control: "records/state", orders: "records/state/segments" },
    }),
  );
  for (const file of [
    "scripts/lib/config.mjs",
    "scripts/lib/feature-registry.mjs",
    "scripts/lib/features.mjs",
    "scripts/lib/build-overlay.mjs",
    "scripts/lib/validation.mjs",
    "scripts/lib/paths.mjs",
    "scripts/lib/git.mjs",
    "scripts/lib/temporary-roots.mjs",
    "packages/skeleton/src/temporary-root-records.mjs",
    // The configuration reader validates its `workers` section against the
    // worker table, so a copied reader needs the table's two modules.
    "packages/skeleton/src/worker-catalog.mjs",
    "packages/skeleton/src/worker-models.mjs",
    // It reads a `stops` section against the table of stops, and the bound's
    // admission reads its own stop's level there; whether the root is an
    // exported instance is the runtime inputs' question.
    "packages/skeleton/src/stops.mjs",
    "packages/skeleton/src/runtime-inputs.mjs",
  ])
    write(root, file, readFileSync(join(source, file)));
  write(root, "records/state/budgets.json", JSON.stringify(budgets));
  write(
    root,
    "records/state/segments/WO-999.jsonl",
    JSON.stringify({
      type: "WorkOrderActivated",
      workOrderId: "WO-999",
      workOrderPath: "docs/work-orders/WO-999.md",
      recordedAt: start,
    }) + "\n",
  );
  write(
    root,
    "scripts/resume.mjs",
    'console.log(JSON.stringify({workOrder:"WO-999",phase:"active"}));\n',
  );
  const session = "configured-root-thread";
  recordCodexDispatch(root, session, "next", "WO-999");
  const standing = dispatchStanding(root, {
    session,
    now: Date.parse(start) + 2000,
    gates: [],
  });
  assert.equal(standing.startedAt, start);
  assert.equal(
    standing.state,
    "exceeded",
    "configured roots do not turn a known exhausted budget into no-journal/unset",
  );
  assert.equal(
    recordingSession(root, { CODEX_THREAD_ID: session }).role,
    "executor",
  );
  const currentKey = createHash("sha256").update(session).digest("hex");
  const recorded = JSON.parse(
    readFileSync(
      join(root, `docs/control/local/harness/${currentKey}.json`),
      "utf8",
    ),
  );
  assert.equal(
    recorded.boundDispatch.phaseBoundary,
    "WO-999:WorkOrderActivated:0",
  );
});

test("a damaged journal names its file while refusing the read", (t) => {
  const { root } = fixture(t);
  const name = `${"b".repeat(64)}.json`;
  write(root, `docs/control/local/harness/${name}`, "not JSON");
  assert.throws(
    () => dispatchJournals(root),
    (error) =>
      error.message.includes(name) &&
      error.message.includes("Invalid dispatch journal"),
  );
});

test("capture provenance retains session birth after the dispatch anchor renews", (t) => {
  const { root } = fixture(t);
  const capture = "docs/intake/operator.md";
  write(root, capture, "Operator-authored capture fixture.\n");
  const born = statSync(join(root, capture)).birthtimeMs;
  const startedAt = new Date(born - 60_000).toISOString();
  write(
    root,
    `docs/control/local/harness/${key}.json`,
    JSON.stringify({
      ...journal,
      startedAt,
      boundDispatch: {
        ...journal,
        role: "verifier",
        startedAt: new Date(born + 60_000).toISOString(),
      },
    }),
  );
  const observed = recordingSession(root, { CODEX_THREAD_ID: id });
  assert.equal(observed.role, "verifier");
  assert.equal(observed.startedAt, startedAt);
  assert.equal(
    captureTiming(root, capture, observed),
    "created-during-session",
  );
});

test("dispatch standing covers both bounds, unset and absent journals, repair limits and phase-local acceptance", (t) => {
  const { root, budgets } = fixture(t);
  const standing = (options = {}) =>
    dispatchStanding(root, {
      session: id,
      now: Date.parse(start) + 500,
      gates: [],
      events: [],
      ...options,
    });
  assert.equal(standing().state, "within");
  assert.equal(
    standing({ now: Date.parse(start) + 1000 }).exceeded[0].metric,
    "wallClockMs",
  );
  const gate = {
    checkId: "npm test",
    executed: true,
    gateSelection: "review",
    recordedAt: start,
  };
  assert.equal(
    standing({ gates: [gate, gate, gate] }).exceeded[0].metric,
    "completeRuns",
  );
  const counted = standing({
    gates: [
      gate,
      { ...gate, gateSelection: "single" },
      { ...gate, boundStop: {} },
      { ...gate, recordedAt: "2029-12-31T23:59:59.000Z" },
    ],
  });
  assert.equal(counted.completeRuns, 1);
  const events = [
    {
      type: "DispatchBoundAccepted",
      workOrderId: "WO-999",
      phase: "active",
      metric: "wallClockMs",
      ceiling: 3000,
    },
  ];
  assert.equal(
    standing({ now: Date.parse(start) + 2000, events }).state,
    "within",
  );
  assert.equal(
    standing({
      now: Date.parse(start) + 2000,
      events: events.map((event) => ({ ...event, phase: "verifying" })),
    }).state,
    "exceeded",
  );
  assert.equal(
    standing({
      journal: { ...journal, intent: "resume: fix" },
      now: Date.parse(start) + 2000,
    }).state,
    "within",
  );
  budgets.dispatches.executor.wallClockMs = null;
  budgets.dispatches.executor.completeRuns = null;
  write(root, "docs/control/budgets.json", JSON.stringify(budgets));
  assert.equal(standing({ now: Date.parse(start) + 1e9 }).state, "unset");
  assert.equal(
    dispatchStanding(root, { session: "absent" }).cause,
    "no-journal",
  );
});

test("same-phase redispatch cannot reset an exhausted dispatch and operator acceptance extends it", (t) => {
  const { root } = fixture(t);
  const activation = {
    type: "WorkOrderActivated",
    workOrderId: "WO-999",
    recordedAt: start,
  };
  const file = "docs/control/orders/WO-999.jsonl";
  write(root, file, JSON.stringify(activation) + "\n");
  assert.throws(
    () =>
      requireRedispatchBound(root, {
        workOrder: "WO-999",
        intent: "resume: next",
        now: Date.parse(start) + 2000,
      }),
    { code: "DOTLN_DISPATCH_BOUND" },
  );
  write(
    root,
    file,
    [
      activation,
      {
        type: "DispatchBoundAccepted",
        workOrderId: "WO-999",
        phase: "active",
        metric: "wallClockMs",
        ceiling: 3000,
        reason: "fixture",
        capture: "docs/intake/fixture.md",
        captureHash: `sha256:${"a".repeat(64)}`,
        actor: {
          harness: "human",
          harnessVersion: "fixture",
          model: "human",
          effort: "unknown",
          source: "operator-attested",
        },
      },
    ]
      .map(JSON.stringify)
      .join("\n") + "\n",
  );
  assert.equal(
    requireRedispatchBound(root, {
      workOrder: "WO-999",
      intent: "resume: next",
      now: Date.parse(start) + 2000,
    }).state,
    "within",
  );
});

test("probe refusal precedes launching the command; an in-bound probe retains its exit", async (t) => {
  const { root, budgets } = fixture(t);
  const envName = "CODEX_THREAD_ID",
    previous = process.env[envName];
  process.env[envName] = id;
  write(
    root,
    `docs/control/local/harness/${key}.json`,
    JSON.stringify({ ...journal, startedAt: "2000-01-01T00:00:00.000Z" }),
  );
  t.after(() =>
    previous === undefined
      ? delete process.env[envName]
      : (process.env[envName] = previous),
  );
  await assert.rejects(
    boundedCommand(["--", "nonexistent-dispatch-bound-probe"], root),
    /DOTLN_DISPATCH_BOUND.*accept-overrun.*analysis:/u,
  );
  budgets.dispatches.executor.wallClockMs = 60000;
  budgets.dispatches.executor.completeRuns = 3;
  write(
    root,
    `docs/control/local/harness/${key}.json`,
    JSON.stringify({ ...journal, startedAt: new Date().toISOString() }),
  );
  write(root, "docs/control/budgets.json", JSON.stringify(budgets));
  const result = await boundedCommand(
    ["--", process.execPath, "-e", "process.exit(7)"],
    root,
    { report: () => {}, output: () => {} },
  );
  assert.equal(result.exitCode, 7);
});

test("bound activity records the next same-order lifecycle event and its delay", () => {
  const at = "2030-01-01T00:01:00.000Z";
  const events = [
    {
      type: "RepairRequested",
      recordedAt: "2030-01-01T00:03:00.000Z",
      workOrderId: "WO-999",
    },
  ];
  const result = dispatchBoundActivity(events, [
    {
      metric: "wallClockMs",
      value: 1,
      bound: 0,
      at,
      workOrder: "WO-999",
      role: "executor",
    },
  ]);
  assert.equal(result.boundStops.count, 1);
  assert.equal(result.afterStop[0].nextEvent, "RepairRequested");
  assert.equal(result.afterStop[0].delayMs, 120000);
});

test("WO-293 activation ceilings stay out of dispatch bound activity", () => {
  const events = ["failedJudgments", "completeRuns"].map((metric) => ({
    type: "DispatchBoundAccepted",
    workOrderId: "WO-999",
    phase: "needs-fix",
    metric,
    ceiling: 4,
  }));
  for (const role of [undefined, "executor"]) {
    const { boundAcceptances } = dispatchBoundActivity(events, [], role);
    assert.deepEqual(
      boundAcceptances.map((row) => row.metric),
      ["completeRuns"],
    );
  }
});

test("operator-facing duration messages use hours and minutes", () => {
  assert.equal(formatDuration(5_000_000), "1 h 23 min");
  assert.equal(formatDuration(null), "unknown");
  assert.equal(formatDuration(-3_600_000), "-1 h 0 min");
  const message = dispatchBoundMessage({
    elapsedMs: 5_000_000,
    wallClockMs: 3_600_000,
    completeRuns: 0,
    bound: 3,
    state: "exceeded",
    exceeded: [{ metric: "wallClockMs", value: 5_000_000, bound: 3_600_000 }],
    routes: "analysis:; accept-overrun",
  });
  assert.match(message, /1 h 23 min/u);
  assert.doesNotMatch(message, /5000000|3600000| ms/u);
});

test("planning reports the next same-order event despite other-order chronology", (t) => {
  const { root } = fixture(t);
  const stopAt = "2030-01-01T00:01:00.000Z";
  write(
    root,
    `docs/control/local/harness/${key}.jsonl`,
    JSON.stringify({
      at: stopAt,
      workOrder: "WO-999",
      role: "executor",
      phase: "active",
      source: "probe",
      boundStop: { metric: "wallClockMs", value: 1000, bound: 1000 },
    }) + "\n",
  );
  const events = [
    {
      type: "RepairRequested",
      workOrderId: "WO-998",
      recordedAt: "2030-01-01T00:02:00.000Z",
    },
    {
      type: "RepairCompleted",
      workOrderId: "WO-999",
      recordedAt: "2030-01-01T00:05:00.000Z",
    },
    {
      type: "RepairRequested",
      workOrderId: "WO-999",
      recordedAt: "2030-01-01T00:03:00.000Z",
    },
  ];
  events.push({
    type: "DispatchBoundAccepted",
    workOrderId: "WO-999",
    phase: "active",
    metric: "wallClockMs",
    ceiling: 3000,
    recordedAt: "2030-01-01T00:04:00.000Z",
  });
  const result = operationalFailures(
    root,
    { eventSegments: new Map([["fixture", events]]), orders: new Map() },
    failureWindow(root, { all: true }).includes,
  );
  assert.equal(result.boundStops.count, 1);
  assert.equal(result.boundStops.stops[0].phase, "implementation");
  assert.equal(result.boundStops.afterStop[0].nextEvent, "RepairRequested");
  assert.equal(result.boundStops.afterStop[0].delayMs, 120000);
});

test("planning retains readable stop snapshots when historical meters are damaged", (t) => {
  const { root } = fixture(t);
  const stop = {
    metric: "completeRuns",
    value: 3,
    bound: 3,
    role: "executor",
    phase: "repairing",
    at: start,
  };
  const bodies = [
    "{",
    JSON.stringify({ orders: {} }),
    JSON.stringify({
      orders: [{ workOrder: "WO-902", boundStops: { stops: {} } }],
    }),
    JSON.stringify({
      orders: [{ workOrder: "WO-903", boundStops: { stops: [null] } }],
    }),
    JSON.stringify({
      orders: [{ workOrder: "WO-904", boundStops: { stops: [stop] } }],
    }),
  ];
  const orders = new Map();
  bodies.forEach((body, index) => {
    const order = `WO-${900 + index}`;
    write(root, `docs/evidence/${order}/meta.json`, body);
    orders.set(order, { state: { phase: "closed" } });
  });
  const result = operationalFailures(
    root,
    { orders, eventSegments: new Map() },
    () => true,
  );
  assert.equal(result.boundStops.unreadableSnapshots, 4);
  assert.equal(result.boundStops.count, 1);
  assert.equal(result.boundStops.stops[0].workOrder, "WO-904");
  assert.equal(result.boundStops.stops[0].phase, "repair");
});

test("dispatch anchors renew on new phase attempts and preserve session observations", (t) => {
  const { root } = fixture(t);
  const session = {
    ...journal,
    startingEventCount: 1,
    reads: [],
    authoredPaths: ["kept.txt"],
  };
  const file = "docs/control/orders/WO-999.jsonl";
  const events = [
    { type: "WorkOrderActivated", workOrderId: "WO-999", recordedAt: start },
  ];
  const persist = () =>
    write(root, file, events.map(JSON.stringify).join("\n") + "\n");
  persist();
  bindDispatchBound(root, session, "executor", "resume: next", "WO-999", start);
  bindDispatchBound(
    root,
    session,
    "executor",
    "resume: next",
    "WO-999",
    "2030-01-01T00:01:00.000Z",
  );
  assert.equal(session.boundDispatch.startedAt, start);
  events.push({
    type: "RepairRequested",
    workOrderId: "WO-999",
    recordedAt: "2030-01-01T00:02:00.000Z",
  });
  persist();
  bindDispatchBound(
    root,
    session,
    "executor",
    "resume: fix",
    "WO-999",
    "2030-01-01T00:02:00.000Z",
  );
  let result = dispatchStanding(root, {
    journal: session,
    events: [],
    gates: [
      {
        checkId: "npm test",
        executed: true,
        gateSelection: "review",
        recordedAt: start,
      },
    ],
    now: Date.parse("2030-01-01T00:02:01.000Z"),
  });
  assert.equal(result.phase, "repairing");
  assert.equal(result.completeRuns, 0);
  assert.equal(result.elapsedMs, 1000);
  events.push(
    { type: "RepairCompleted", workOrderId: "WO-999" },
    { type: "RepairRequested", workOrderId: "WO-999" },
  );
  persist();
  bindDispatchBound(
    root,
    session,
    "executor",
    "resume: fix",
    "WO-999",
    "2030-01-01T00:03:00.000Z",
  );
  assert.equal(session.boundDispatch.startedAt, "2030-01-01T00:03:00.000Z");
  events.push({ type: "VerificationRequested", workOrderId: "WO-999" });
  persist();
  bindDispatchBound(
    root,
    session,
    "verifier",
    "resume: verify",
    "WO-999",
    "2030-01-01T00:04:00.000Z",
  );
  result = dispatchStanding(root, {
    journal: session,
    events: [],
    gates: [],
    now: Date.parse("2030-01-01T00:04:01.000Z"),
  });
  assert.equal(result.role, "verifier");
  assert.equal(result.phase, "verifying");
  assert.equal(result.elapsedMs, 1000);
  assert.equal(session.startedAt, start);
  assert.deepEqual(session.authoredPaths, ["kept.txt"]);
});

test("phase acceptances expire with completion while needs-fix covers the upcoming repair", (t) => {
  const { root, budgets } = fixture(t);
  budgets.dispatches.executor.repair = { wallClockMs: 1000, completeRuns: 3 };
  write(root, "docs/control/budgets.json", JSON.stringify(budgets));
  const repair = { ...journal, intent: "resume: fix" };
  const acceptance = {
    type: "DispatchBoundAccepted",
    phase: "repairing",
    metric: "wallClockMs",
    ceiling: 5000,
  };
  const current = (events) =>
    dispatchStanding(root, {
      journal: repair,
      events,
      gates: [],
      now: Date.parse(start) + 2000,
    });
  assert.equal(current([acceptance]).state, "within");
  assert.equal(
    current([
      acceptance,
      { type: "RepairCompleted" },
      { type: "RepairRequested" },
    ]).state,
    "exceeded",
  );
  assert.equal(
    current([
      acceptance,
      { type: "RepairCompleted" },
      { ...acceptance, phase: "needs-fix" },
      { type: "RepairRequested" },
    ]).state,
    "within",
  );
});

test("standing names its own damaged journal for malformed JSON and invalid anchors", (t) => {
  const { root } = fixture(t);
  const file = `docs/control/local/harness/${key}.json`;
  for (const contents of [
    "{ truncated",
    JSON.stringify({ ...journal, boundDispatch: {} }),
  ]) {
    write(root, file, contents);
    assert.throws(
      () => dispatchStanding(root, { session: id }),
      (error) =>
        error.message.includes(file) &&
        error.message.includes("Invalid dispatch journal"),
    );
  }
});

test("Codex binds a fresh role beside damaged history and recovers the original anchor after repair", (t) => {
  const { root } = fixture(t);
  const start = "2020-01-01T00:00:00.000Z";
  const prior = { ...journal, startedAt: start };
  write(root, `docs/control/local/harness/${key}.json`, JSON.stringify(prior));
  write(
    root,
    "docs/control/orders/WO-999.jsonl",
    JSON.stringify({
      type: "WorkOrderActivated",
      workOrderId: "WO-999",
      workOrderPath: "docs/work-orders/WO-999.md",
      recordedAt: start,
    }) + "\n",
  );
  write(
    root,
    "scripts/resume.mjs",
    'console.log(JSON.stringify({workOrder:"WO-999",phase:"active"}));\n',
  );
  const broken = `docs/control/local/harness/${"b".repeat(64)}.json`;
  const session = "fresh-damaged-codex";
  write(root, broken, "{ truncated");
  recordCodexDispatch(root, session, "next", "WO-999");
  const file = `docs/control/local/harness/${createHash("sha256").update(session).digest("hex")}.json`;
  const saved = JSON.parse(readFileSync(join(root, file), "utf8"));
  assert.equal(saved.role, "executor");
  assert.equal(saved.intent, "resume: next");
  assert.equal(saved.workOrder, "WO-999");
  assert.throws(
    () => dispatchStanding(root, { session }),
    (error) => error.message.includes(broken),
  );
  // Restoring readable history makes the earlier consumed anchor observable;
  // the failed binding must neither poison later scans nor reset the clock.
  write(root, broken, JSON.stringify(prior));
  recordCodexDispatch(root, session, "next", "WO-999");
  const standing = dispatchStanding(root, {
    session,
    now: Date.parse(start) + 2000,
    gates: [],
  });
  assert.equal(standing.startedAt, start);
  assert.equal(standing.state, "exceeded");
});

test("one stop retains both exceeded measurements through the log, meter projection and planning", (t) => {
  const { root, budgets } = fixture(t);
  budgets.dispatches.executor.completeRuns = 0;
  write(root, "docs/control/budgets.json", JSON.stringify(budgets));
  const at = "2030-01-01T00:01:00.000Z";
  const standing = dispatchStanding(root, {
    session: id,
    now: Date.parse(at),
    gates: [],
  });
  const expected = [
    { metric: "wallClockMs", value: 60000, bound: 1000 },
    { metric: "completeRuns", value: 0, bound: 0 },
  ];
  assert.deepEqual(dispatchBoundResult(standing).boundStop.exceeded, expected);
  recordBoundStop(root, standing, "probe", at);
  const rows = readFileSync(
    join(root, `docs/control/local/harness/${key}.jsonl`),
    "utf8",
  )
    .trim()
    .split("\n")
    .map(JSON.parse);
  assert.equal(rows.length, 1);
  assert.deepEqual(rows[0].boundStop.exceeded, expected);
  const activity = dispatchBoundActivity(
    [],
    [{ ...rows[0].boundStop, at, workOrder: "WO-999" }],
  );
  assert.equal(activity.boundStops.count, 1);
  assert.deepEqual(activity.boundStops.stops[0].exceeded, expected);
  assert.deepEqual(activity.afterStop[0].exceeded, expected);
  const observe = (control) =>
    operationalFailures(
      root,
      control,
      failureWindow(root, { all: true }).includes,
    );
  const control = { eventSegments: new Map(), orders: new Map() };
  const result = observe(control);
  assert.equal(result.boundStops.count, 1);
  assert.deepEqual(result.boundStops.stops[0].exceeded, expected);
  // A closed order is read from its filed snapshot after the local lane goes.
  removeTemporaryPath(join(root, `docs/control/local/harness/${key}.jsonl`));
  write(
    root,
    "docs/evidence/WO-999/meta.json",
    JSON.stringify({
      orders: [{ workOrder: "WO-999", boundStops: activity.boundStops }],
    }),
  );
  control.orders.set("WO-999", { state: { phase: "closed" } });
  assert.deepEqual(observe(control).boundStops.stops[0].exceeded, expected);
});

test("redispatch recovers a marked earliest anchor from repaired history without an internal rebind", (t) => {
  const { root } = fixture(t);
  const other = {
    ...journal,
    role: "reviewer",
    intent: "resume: final review",
  };
  write(root, `docs/control/local/harness/${key}.json`, JSON.stringify(other));
  write(
    root,
    "scripts/resume.mjs",
    'console.log(JSON.stringify({workOrder:"WO-999",phase:"active"}));\n',
  );
  write(
    root,
    "docs/control/orders/WO-999.jsonl",
    JSON.stringify({
      type: "WorkOrderActivated",
      workOrderId: "WO-999",
      workOrderPath: "docs/work-orders/WO-999.md",
      recordedAt: "2020-01-01T00:00:00.000Z",
    }) + "\n",
  );
  const damaged = `docs/control/local/harness/${"b".repeat(64)}.json`;
  write(root, damaged, "{ truncated");
  const session = "marked-earliest-anchor";
  recordCodexDispatch(root, session, "next", "WO-999");
  const file = join(
    root,
    `docs/control/local/harness/${createHash("sha256").update(session).digest("hex")}.json`,
  );
  const before = readFileSync(file, "utf8");
  const startedAt = JSON.parse(before).boundDispatch.startedAt;
  const options = {
    workOrder: "WO-999",
    intent: "resume: next",
    now: Date.parse(startedAt) + 500,
  };
  assert.throws(
    () => requireRedispatchBound(root, options),
    (error) => error.message.includes(damaged),
  );
  write(root, damaged, JSON.stringify(other));
  const recovered = requireRedispatchBound(root, options);
  assert.equal(recovered.startedAt, startedAt);
  assert.equal(recovered.elapsedMs, 500);
  assert.equal(recovered.state, "within");
  assert.throws(
    () =>
      requireRedispatchBound(root, {
        ...options,
        now: Date.parse(startedAt) + 1000,
      }),
    { code: "DOTLN_DISPATCH_BOUND" },
  );
  const consumed = dispatchStanding(root, {
    session,
    now: options.now,
    gates: Array.from({ length: 3 }, () => ({
      checkId: "npm test",
      executed: true,
      gateSelection: "review",
      recordedAt: startedAt,
    })),
  });
  assert.equal(consumed.completeRuns, 3);
  assert.equal(consumed.state, "exceeded");
  assert.equal(
    readFileSync(file, "utf8"),
    before,
    "read-only recovery does not rewrite the journal",
  );
  const earlier = new Date(Date.parse(startedAt) - 1000).toISOString();
  write(root, damaged, JSON.stringify({ ...journal, startedAt: earlier }));
  const restored = dispatchStanding(root, {
    session,
    now: options.now,
    gates: [],
  });
  assert.equal(restored.startedAt, earlier);
  assert.equal(restored.elapsedMs, 1500);
  assert.equal(restored.state, "exceeded");
  assert.equal(readFileSync(file, "utf8"), before);
});

test("marked standing recovers its original attempt after completion and reactivation", (t) => {
  const { root } = fixture(t);
  const marked = {
    ...journal,
    startedAt: "2030-01-01T00:00:00.500Z",
    phaseBoundary: "WO-999:WorkOrderActivated:0",
    unavailable: "previously damaged history",
  };
  const damaged = `docs/control/local/harness/${"b".repeat(64)}.json`;
  const future = `docs/control/local/harness/${"c".repeat(64)}.json`;
  const events = [
    {
      type: "WorkOrderActivated",
      workOrderId: "WO-999",
      recordedAt: "2029-01-01T00:00:00.000Z",
    },
    {
      type: "ImplementationReady",
      workOrderId: "WO-999",
      recordedAt: "2030-01-01T00:00:01.000Z",
    },
    {
      type: "WorkOrderActivated",
      workOrderId: "WO-999",
      recordedAt: "2030-01-01T00:00:02.000Z",
    },
  ];
  write(
    root,
    "docs/control/orders/WO-999.jsonl",
    events.map(JSON.stringify).join("\n") + "\n",
  );
  write(root, damaged, "{ truncated");
  const observe = () =>
    dispatchStanding(root, {
      journal: marked,
      now: Date.parse(start) + 6000,
      gates: [
        {
          checkId: "npm test",
          executed: true,
          gateSelection: "review",
          recordedAt: start,
        },
      ],
    });
  assert.throws(observe, (error) => error.message.includes(damaged));
  write(root, damaged, JSON.stringify(journal));
  write(
    root,
    future,
    JSON.stringify({ ...journal, startedAt: "2030-01-01T00:00:05.000Z" }),
  );
  const recovered = observe();
  assert.equal(recovered.startedAt, start);
  assert.equal(recovered.elapsedMs, 6000);
  assert.equal(recovered.completeRuns, 1);
  assert.equal(recovered.state, "exceeded");
  assert.equal(
    marked.unavailable,
    "previously damaged history",
    "a read does not rewrite the stored marker",
  );
  // Without an earlier readable anchor, retain this dispatch's own start.
  removeTemporaryPath(join(root, damaged));
  removeTemporaryPath(join(root, `docs/control/local/harness/${key}.json`));
  assert.equal(observe().startedAt, marked.startedAt);
  assert.equal(observe().elapsedMs, 5500);
});

test("complete-run counts distinguish host refusals from admitted failures and interruptions", (t) => {
  const { root } = fixture(t);
  const gate = {
    checkId: "npm test",
    executed: true,
    gateSelection: "review",
    recordedAt: start,
    exitCode: 1,
  };
  const host = { name: "host", executed: true, exitCode: 0 };
  for (const [label, extra, count] of [
    ["legacy without host evidence", {}, 1],
    ["admitted failure", { taskTimeline: [host] }, 1],
    ["admitted interruption", { stopped: true, taskTimeline: [host] }, 1],
    ["refused host", { taskTimeline: [{ ...host, exitCode: 1 }] }, 0],
    ["unexecuted host", { taskTimeline: [{ ...host, executed: false }] }, 0],
    [
      "stopped before host",
      { stopped: true, taskTimeline: [], unrunSuites: ["host"] },
      0,
    ],
    ["legacy refusal in cases", { cases: [{ ...host, exitCode: 1 }] }, 0],
    [
      "focused admitted selection",
      { gateSelection: "single", taskTimeline: [host] },
      0,
    ],
  ]) {
    const standing = dispatchStanding(root, {
      session: id,
      now: Date.parse(start),
      events: [],
      gates: [{ ...gate, ...extra }],
    });
    assert.equal(standing.completeRuns, count, label);
  }
});

test("a completion at the marked dispatch timestamp cannot reset its recovered anchor", (t) => {
  const { root } = fixture(t);
  for (const prefix of [
    [],
    [
      {
        type: "WorkOrderActivated",
        workOrderId: "WO-999",
        recordedAt: "2028-01-01T00:00:00.000Z",
      },
      {
        type: "ImplementationReady",
        workOrderId: "WO-999",
        recordedAt: "2028-02-01T00:00:00.000Z",
      },
    ],
  ]) {
    const marked = {
      ...journal,
      startedAt: "2030-01-01T00:00:01.000Z",
      phaseBoundary: `WO-999:WorkOrderActivated:${prefix.length}`,
      unavailable: "history was damaged",
    };
    const events = [
      ...prefix,
      {
        type: "WorkOrderActivated",
        workOrderId: "WO-999",
        recordedAt: "2029-01-01T00:00:00.000Z",
      },
      {
        type: "ImplementationReady",
        workOrderId: "WO-999",
        recordedAt: marked.startedAt,
      },
    ];
    write(
      root,
      "docs/control/orders/WO-999.jsonl",
      events.map(JSON.stringify).join("\n") + "\n",
    );
    const standing = dispatchStanding(root, {
      journal: marked,
      events: dispatchEvents(root, "WO-999"),
      gates: [],
      now: Date.parse(start) + 1500,
    });
    assert.equal(standing.startedAt, start);
    assert.equal(standing.elapsedMs, 1500);
    assert.equal(standing.state, "exceeded");
  }
});

// A session journal's rows as the hooks write them: a tool call's rows, a
// turn's end, at offsets in minutes from a start.
const minutes = (count) => count * 60 * 1000;
// An entry is an offset, an event, a tool, where the row names its call as the
// hooks now write it the call, and whatever else the row holds.
const journalLines = (startMs, entries) =>
  entries
    .map(([offset, event, tool, call, extra]) =>
      JSON.stringify({
        recordedAt: new Date(startMs + minutes(offset)).toISOString(),
        event,
        ...(tool ? { tool } : {}),
        ...(call ? { call } : {}),
        ...extra,
      }),
    )
    .join("\n") + "\n";
// Half an hour of tool calls from an offset, a call every five minutes.
const halfHourOfCalls = (from) =>
  [0, 5, 10, 15, 20, 25].flatMap((offset) => [
    [from + offset, "PreToolUse", "Bash"],
    [from + offset + 4, "PostToolUse", "Bash"],
  ]);
function workedFixture(t, entries, hours) {
  const { root, budgets } = fixture(t);
  budgets.dispatches.executor.wallClockMs = minutes(8 * 60);
  write(root, "docs/control/budgets.json", JSON.stringify(budgets));
  const startMs = Date.now() - minutes(hours * 60);
  const started = new Date(startMs).toISOString();
  write(
    root,
    `docs/control/local/harness/${key}.json`,
    JSON.stringify({ ...journal, startedAt: started }),
  );
  if (entries)
    write(
      root,
      `docs/control/local/harness/${key}.jsonl`,
      journalLines(startMs, entries),
    );
  return {
    root,
    startMs,
    standing: (now = startMs + minutes(hours * 60)) =>
      dispatchStanding(root, { session: id, now, gates: [], events: [] }),
  };
}

test("WO-276 criterion P1: two half-hours of activity twenty hours apart, the gap beginning at a turn's end row, read as one hour worked, and a bounded probe is admitted under an eight-hour bound", async (t) => {
  const { root, standing } = workedFixture(
    t,
    [
      [0, "UserPromptSubmit"],
      ...halfHourOfCalls(0),
      [30, "Stop"],
      [20 * 60 + 30, "UserPromptSubmit"],
      ...halfHourOfCalls(20 * 60 + 30),
    ],
    21,
  );
  const read = standing();
  assert.equal(read.workedMs, minutes(60));
  assert.equal(read.elapsedMs, minutes(21 * 60));
  assert.equal(read.state, "within");
  assert.equal(
    dispatchStandingLine(read),
    "dispatch standing: 1 h 0 min worked (21 h 0 min elapsed) of 8 h 0 min; complete runs 0 of 3; within",
  );
  const envName = "CODEX_THREAD_ID",
    previous = process.env[envName];
  process.env[envName] = id;
  t.after(() =>
    previous === undefined
      ? delete process.env[envName]
      : (process.env[envName] = previous),
  );
  const result = await boundedCommand(
    ["--", process.execPath, "-e", "process.exit(7)"],
    root,
    { report: () => {}, output: () => {} },
  );
  assert.equal(result.exitCode, 7);
});

test("WO-276 criterion P1: nine hours of unbroken activity are refused in the words the bound gave before, and the standing reports the elapsed time", async (t) => {
  // A call every five minutes for nine hours, and turns that end and begin
  // again within the idle interval: no gap is idle.
  const entries = [[0, "UserPromptSubmit"]];
  for (let hour = 0; hour < 9; hour += 1) {
    entries.push(...halfHourOfCalls(hour * 60), [hour * 60 + 30, "Stop"]);
    entries.push(
      [hour * 60 + 35, "UserPromptSubmit"],
      ...[35, 40, 45, 50, 55].flatMap((offset) => [
        [hour * 60 + offset, "PreToolUse", "Read"],
        [hour * 60 + offset + 4, "PostToolUse", "Read"],
      ]),
    );
  }
  const { root, standing } = workedFixture(t, entries, 9);
  const read = standing();
  assert.equal(read.workedMs, minutes(9 * 60));
  assert.equal(read.elapsedMs, minutes(9 * 60));
  assert.equal(read.state, "exceeded");
  // The message as the bound gave it before worked time was read: the value,
  // the bound and a standing line with one figure.
  assert.equal(
    dispatchBoundMessage(read),
    `DOTLN_DISPATCH_BOUND: wall clock=9 h 0 min, bound=8 h 0 min. dispatch standing: 9 h 0 min of 8 h 0 min; complete runs 0 of 3; exceeded. ${read.routes}`,
  );
  const envName = "CODEX_THREAD_ID",
    previous = process.env[envName];
  process.env[envName] = id;
  t.after(() =>
    previous === undefined
      ? delete process.env[envName]
      : (process.env[envName] = previous),
  );
  await assert.rejects(
    boundedCommand(["--", "nonexistent-dispatch-bound-probe"], root),
    /DOTLN_DISPATCH_BOUND: wall clock=9 h \d+ min, bound=8 h 0 min\. dispatch standing: 9 h \d+ min of 8 h 0 min;/u,
  );
});

test("WO-276 criterion P1: a tool call whose start and end rows are fifty minutes apart counts whole, also where a turn ends while a worker's call runs", (t) => {
  // The call alone, and the turn's end a minute after it: within the idle
  // interval the nine minutes after the turn's end still count.
  const alone = workedFixture(
    t,
    [
      [0, "UserPromptSubmit"],
      [0, "PreToolUse", "Bash"],
      [50, "PostToolUse", "Bash"],
      [51, "Stop"],
    ],
    1,
  );
  assert.equal(alone.standing().workedMs, minutes(60));
  // Past the idle interval the wait after the turn's end drops out, and the
  // call's fifty minutes stay with the minute that led to the turn's end.
  assert.equal(
    alone.standing(alone.startMs + minutes(10 * 60)).workedMs,
    minutes(51),
  );
  // A worker's call that runs across the root's stop: the gap begins at a
  // turn's end row and is fifty minutes long, and the call's two rows lie on
  // either side of it, so it is worked.
  const across = workedFixture(
    t,
    [
      [0, "UserPromptSubmit"],
      [1, "PreToolUse", "Agent"],
      [2, "PostToolUse", "Agent"],
      [3, "PreToolUse", "Bash"],
      [4, "Stop"],
      [54, "PostToolUse", "Bash"],
      [55, "SubagentStop"],
      [56, "UserPromptSubmit"],
      [60, "Stop"],
    ],
    1,
  );
  assert.equal(across.standing().workedMs, minutes(60));
  // The same rows without the call's end row: a start row alone proves
  // nothing after it, and the fifty minutes after the stop are idle.
  const interrupted = workedFixture(
    t,
    [
      [0, "UserPromptSubmit"],
      [3, "PreToolUse", "Bash"],
      [4, "Stop"],
      [56, "UserPromptSubmit"],
      [60, "Stop"],
    ],
    1,
  );
  assert.equal(interrupted.standing().workedMs, minutes(8));
  // The interrupted call's tool is used again after the pause. Rows that
  // name their call pair exactly: the later call's end row belongs to its
  // own start row, the call that never ended has no span, and the pause
  // stays idle.
  const resumedRows = (first, second) => [
    [0, "UserPromptSubmit"],
    [3, "PreToolUse", "Bash", first],
    [4, "Stop"],
    [56, "UserPromptSubmit"],
    [57, "PreToolUse", "Bash", second],
    [58, "PostToolUse", "Bash", second],
    [60, "Stop"],
  ];
  assert.equal(
    workedFixture(t, resumedRows("call-1", "call-2"), 1).standing().workedMs,
    minutes(8),
  );
  // The same rows with no call named, as an earlier kit wrote them, cannot
  // tell that history from a long call that ended at the last row: the end
  // row closes the earliest start still open and the pause reads as worked,
  // which is the reading the bound gave before.
  assert.equal(
    workedFixture(t, resumedRows(), 1).standing().workedMs,
    minutes(60),
  );
  // Two calls of one tool side by side, one of them across the root's stop,
  // with and without their calls named: the wait is worked.
  const sideBySide = (first, second) => [
    [0, "UserPromptSubmit"],
    [1, "PreToolUse", "Bash", first],
    [2, "PreToolUse", "Bash", second],
    [3, "PostToolUse", "Bash", first],
    [4, "Stop"],
    [54, "PostToolUse", "Bash", second],
    [56, "UserPromptSubmit"],
    [60, "Stop"],
  ];
  for (const calls of [["call-1", "call-2"], []])
    assert.equal(
      workedFixture(t, sideBySide(...calls), 1).standing().workedMs,
      minutes(60),
    );
  // The hooks are replaced while a worker's call runs: its start row names
  // no call and its end row names one. The end row pairs by tool, and the
  // wait across the root's stop stays worked.
  assert.equal(
    workedFixture(
      t,
      [
        [0, "UserPromptSubmit"],
        [2, "PreToolUse", "Bash"],
        [3, "Stop"],
        [59, "PostToolUse", "Bash", "call-after-upgrade"],
        [60, "Stop"],
      ],
      1,
    ).standing().workedMs,
    minutes(60),
  );
});

test("a worker's call that runs across the operator's absence keeps the absence worked while the root runs calls of the same tool, and a phase past its bound is refused as elapsed time refused it", (t) => {
  // The root starts a worker, the worker starts a long call, the root's
  // turn ends; four hours later the operator returns and the root runs the
  // same tool every five minutes; the worker's call ends at 8 h 50 min.
  const history = (worker, root) => {
    const entries = [
      [0, "UserPromptSubmit"],
      [1, "PreToolUse", "Agent", root && "agent-1"],
      [1, "PostToolUse", "Agent", root && "agent-1"],
      [2, "PreToolUse", "Bash", worker],
      [3, "Stop"],
      [240, "UserPromptSubmit"],
    ];
    for (let offset = 241; offset < 525; offset += 5)
      entries.push(
        [offset, "PreToolUse", "Bash", root && `root-${offset}`],
        [offset + 1, "PostToolUse", "Bash", root && `root-${offset}`],
      );
    entries.push([530, "PostToolUse", "Bash", worker]);
    return entries;
  };
  for (const [worker, root] of [
    ["worker-call", true],
    [undefined, false],
  ]) {
    const read = workedFixture(t, history(worker, root), 9).standing();
    assert.equal(read.workedMs, minutes(9 * 60), String(worker));
    assert.equal(read.state, "exceeded");
  }
});

test("a host whose tool calls write no rows reads elapsed time, whatever turn's end rows its journal holds", (t) => {
  // A Codex session as its adapter writes it: a prompt, and a stop row on a
  // stop the adapter then continues. Its tool calls reach no hook, so the
  // work after that row leaves nothing in the journal.
  const { root, startMs, standing } = workedFixture(t, null, 8.5);
  write(
    root,
    `docs/control/local/harness/${key}.jsonl`,
    journalLines(startMs, [[0, "UserPromptSubmit"]]) +
      JSON.stringify({
        recordedAt: new Date(startMs + minutes(120)).toISOString(),
        event: "Stop",
        compactionProbe: { continued: true },
      }) +
      "\n",
  );
  const read = standing();
  assert.equal(read.workedMs, minutes(8.5 * 60));
  assert.equal(read.state, "exceeded");
});

test("a phase with no journal rows reads elapsed time, derived rows and a damaged line are passed over, and a wait inside one long turn is idle", (t) => {
  // No rows at all: nothing shows that the phase waited.
  const none = workedFixture(t, null, 20);
  assert.equal(none.standing().workedMs, minutes(20 * 60));
  assert.equal(
    dispatchStandingLine(none.standing()),
    "dispatch standing: 20 h 0 min of 8 h 0 min; complete runs 0 of 3; exceeded",
  );
  // One long turn: rows hours apart and no turn's end between them. What the
  // host waited there is idle, as after a turn's end, and one minute of work
  // led to it.
  const longTurn = workedFixture(
    t,
    [
      [0, "UserPromptSubmit"],
      [1, "PreToolUse", "Read"],
      [1, "PostToolUse", "Read"],
      [9 * 60, "PreToolUse", "Write"],
      [9 * 60, "PostToolUse", "Write"],
    ],
    20,
  );
  assert.equal(longTurn.standing().workedMs, minutes(1));
  // Rows a hook derives while it handles a stop carry no event: they follow
  // the turn's end row and do not hide it.
  const derived = workedFixture(t, null, 20);
  write(
    derived.root,
    `docs/control/local/harness/${key}.jsonl`,
    journalLines(derived.startMs, [
      [0, "UserPromptSubmit"],
      ...halfHourOfCalls(0),
      [30, "Stop"],
    ]) +
      JSON.stringify({
        recordedAt: new Date(derived.startMs + minutes(30) + 5).toISOString(),
        eventId: "background-task",
        backgroundTask: { key: "a", state: "completed" },
      }) +
      "\n",
  );
  assert.equal(derived.standing().workedMs, minutes(30));
  // A damaged line is passed over and the rows around it stand.
  const damaged = workedFixture(t, null, 20);
  write(
    damaged.root,
    `docs/control/local/harness/${key}.jsonl`,
    journalLines(damaged.startMs, [
      [0, "UserPromptSubmit"],
      ...halfHourOfCalls(0),
    ]) +
      '{"recordedAt":"20\n' +
      journalLines(damaged.startMs, [[30, "Stop"]]),
  );
  assert.equal(damaged.standing().workedMs, minutes(30));
});

test("the sessions that hold one order's dispatch anchor are read together, so one session's stop while another works is no gap", (t) => {
  const { root, startMs, standing } = workedFixture(
    t,
    [[0, "UserPromptSubmit"], ...halfHourOfCalls(0), [30, "Stop"]],
    3,
  );
  const second = createHash("sha256").update("second-session").digest("hex");
  write(
    root,
    `docs/control/local/harness/${second}.json`,
    JSON.stringify({
      ...journal,
      startedAt: new Date(startMs).toISOString(),
    }),
  );
  // The second session works from the first one's stop to the third hour.
  const calls = [];
  for (let offset = 31; offset < 180; offset += 5)
    calls.push(
      [offset, "PreToolUse", "Bash"],
      [offset + 4, "PostToolUse", "Bash"],
    );
  write(
    root,
    `docs/control/local/harness/${second}.jsonl`,
    journalLines(startMs, calls),
  );
  assert.equal(standing().workedMs, minutes(180));
  // A session bound while the lane could not be read keeps a start of its
  // own, later than the anchor's: it is a session of the same attempt and
  // its work is read with the anchor's.
  write(
    root,
    `docs/control/local/harness/${second}.json`,
    JSON.stringify({
      role: "executor",
      boundDispatch: {
        ...journal,
        startedAt: new Date(startMs + minutes(31)).toISOString(),
        phaseBoundary: "WO-999:WorkOrderActivated:0",
        unavailable: "Invalid dispatch journal docs/control/local/harness/x",
      },
    }),
  );
  assert.equal(standing().workedMs, minutes(180));
  // A session of another order's dispatch is no session of this phase.
  write(
    root,
    `docs/control/local/harness/${second}.json`,
    JSON.stringify({
      ...journal,
      workOrder: "WO-998",
      startedAt: new Date(startMs).toISOString(),
    }),
  );
  assert.equal(standing().workedMs, minutes(30));
});

// The rows of one session's journal, as the hooks write them, at offsets in
// minutes from the phase's start.
const sessionRows = (...entries) =>
  journalLines(Date.parse(start), entries).trim().split("\n").map(JSON.parse);
const callRows = (from, to, call) => [
  [from, "PreToolUse", "Bash", call],
  [to, "PostToolUse", "Bash", call],
];
const idleMinutes = (journals, to) =>
  idleTime(
    journals,
    Date.parse(start),
    Date.parse(start) + minutes(to),
    minutes(10),
  ) / minutes(1);
// A one-second call every five minutes between two rows five hours apart.
const shortCalls = Array.from({ length: 59 }, (_, index) => 5 * (index + 1));
for (const [title, journals, to, idle] of [
  [
    "1: a helper's end after the turn's own leaves the operator's wait idle",
    [
      sessionRows(
        ...callRows(0, 1, "a"),
        [2, "Stop"],
        [5, "SubagentStop"],
        [302, "UserPromptSubmit"],
      ),
    ],
    302,
    297,
  ],
  [
    "2: a pause between two calls of one turn is idle",
    [sessionRows(...callRows(0, 1, "a"), ...callRows(361, 362, "b"))],
    362,
    360,
  ],
  [
    "3: a call open for forty minutes is worked",
    [sessionRows(...callRows(0, 40, "a"))],
    40,
    0,
  ],
  [
    "4: nine minutes between two calls are worked",
    [sessionRows(...callRows(0, 1, "a"), ...callRows(10, 11, "b"))],
    11,
    0,
  ],
  [
    "5: a session that shows no tool call has no idle time",
    [
      sessionRows(
        [0, "UserPromptSubmit"],
        [1, "Stop"],
        [301, "UserPromptSubmit"],
      ),
    ],
    301,
    0,
  ],
  [
    "6: a call another session holds open keeps the gap worked",
    [
      sessionRows(
        ...callRows(0, 1, "a"),
        [2, "Stop"],
        [302, "UserPromptSubmit"],
      ),
      sessionRows(...callRows(1.5, 303, "b")),
    ],
    303,
    0,
  ],
  [
    "7: a turn's end and the next prompt leave the wait idle",
    [
      sessionRows(
        ...callRows(0, 1, "a"),
        [2, "Stop"],
        [302, "UserPromptSubmit"],
      ),
    ],
    302,
    300,
  ],
  [
    "8: another session's calls break one session's quiet span",
    [
      sessionRows(...callRows(-1, 0, "a"), [300, "UserPromptSubmit"]),
      sessionRows(
        ...shortCalls.flatMap((from) =>
          callRows(from, from + 1 / 60, `short-${from}`),
        ),
      ),
    ],
    300,
    0,
  ],
])
  test(`WO-345 criterion 1, row ${title}`, () => {
    assert.equal(idleMinutes(journals, to), idle);
  });

// A call has no end row while it runs, and a refused, interrupted or killed one
// never gets it. Each history is read at its last minute.
const workerRows = (from, to, call, worker) => [
  [from, "PreToolUse", "Bash", call, { workerCall: true, worker }],
  [to, "PostToolUse", "Bash", call, { worker }],
];
const opened = (at, call = "x", extra) => [
  at,
  "PreToolUse",
  "Agent",
  call,
  extra,
];
for (const [title, journals, to, idle] of [
  ["runs with nothing after its start", [sessionRows(opened(0))], 40, 0],
  [
    "runs while a helper of its session ends",
    [sessionRows(opened(0), [1, "SubagentStop"])],
    30,
    0,
  ],
  [
    "runs while its worker's own calls come and go",
    [sessionRows(opened(0), ...workerRows(1, 2, "w"))],
    17,
    0,
  ],
  [
    "runs after a call beside it has ended",
    [sessionRows(opened(0), ...callRows(0.1, 0.2, "r"))],
    40,
    0,
  ],
  [
    "runs while the operator types a message",
    [sessionRows(opened(0), [15, "UserPromptSubmit"])],
    40,
    0,
  ],
  [
    "runs in one session across the wait of another",
    [
      sessionRows(
        ...callRows(0, 1, "a"),
        [2, "SubagentStop"],
        [302, "UserPromptSubmit"],
      ),
      sessionRows(opened(1.5)),
    ],
    303,
    0,
  ],
  [
    "is a worker's no row names, and outlives the turn that launched it",
    [
      sessionRows(
        ...callRows(0, 1, "a"),
        opened(3, "w", { workerCall: true }),
        [4, "Stop"],
        [5, "SubagentStop"],
      ),
    ],
    35,
    0,
  ],
  [
    "is a worker's and is over, as that worker's next step shows",
    [
      sessionRows(
        opened(1, "w", { workerCall: true, worker: "one" }),
        ...workerRows(1, 2, "b", "one"),
        ...workerRows(3, 4, "c", "one"),
        [5, "Stop"],
        [8, "SubagentStop", undefined, undefined, { worker: "two" }],
        [308, "UserPromptSubmit"],
      ),
    ],
    308,
    300,
  ],
  [
    "is a worker's and is over, as that worker's end shows",
    [
      sessionRows(
        opened(1, "w", { workerCall: true, worker: "one" }),
        [2, "Stop"],
        [5, "SubagentStop", undefined, undefined, { worker: "one" }],
        [305, "UserPromptSubmit"],
      ),
    ],
    305,
    300,
  ],
  [
    "is a worker's and runs while another worker steps on and ends",
    [
      sessionRows(
        opened(0, "w", { workerCall: true, worker: "one" }),
        ...workerRows(1, 2, "b", "two"),
        ...workerRows(3, 4, "c", "two"),
        [5, "SubagentStop", undefined, undefined, { worker: "two" }],
      ),
    ],
    35,
    0,
  ],
  [
    "was refused by a hook before a pause of the host's",
    [
      sessionRows(
        opened(1),
        opened(1, "x", { refusal: { reasonClass: "authority" } }),
        opened(1),
      ),
    ],
    361,
    360,
  ],
  [
    "is over, as its turn's next step shows, before a pause of the host's",
    [
      sessionRows(
        opened(1),
        ...callRows(2, 3, "b"),
        ...callRows(4, 5, "c"),
        ...callRows(365, 366, "d"),
      ),
    ],
    366,
    360,
  ],
  [
    "may have run on beside one that ended, since no row before the next step says otherwise",
    [
      sessionRows(
        opened(1),
        ...callRows(2, 3, "b"),
        ...callRows(363, 364, "c"),
      ),
    ],
    364,
    0,
  ],
  [
    "was interrupted after a long run, as its turn's end shows",
    [
      sessionRows(
        opened(1),
        [42, "UserPromptSubmit"],
        ...callRows(43, 44, "b"),
        [45, "Stop"],
      ),
    ],
    45,
    0,
  ],
  [
    "was interrupted after a long run, as its turn's next steps show",
    [
      sessionRows(
        opened(1),
        [42, "UserPromptSubmit"],
        ...callRows(43, 44, "b"),
        ...callRows(45, 46, "c"),
      ),
    ],
    46,
    0,
  ],
  [
    "was interrupted after a long run beside a call that had ended",
    [
      sessionRows(
        opened(1),
        opened(1.01),
        ...callRows(1, 2, "b"),
        opened(1.02),
        [42, "UserPromptSubmit"],
        ...callRows(43, 44, "c"),
        [45, "Stop"],
      ),
    ],
    45,
    0,
  ],
  [
    "has one under another tool's name, as an earlier kit's Codex rows do",
    [
      sessionRows(
        [1, "PreToolUse", "exec_command"],
        [37, "PostToolUse", "Bash"],
        [38, "Stop"],
      ),
    ],
    38,
    0,
  ],
  [
    "never ended before its turn did",
    [
      sessionRows(
        opened(0),
        [2, "Stop"],
        [5, "SubagentStop"],
        [302, "UserPromptSubmit"],
      ),
    ],
    302,
    297,
  ],
  [
    "runs through a compaction of its session",
    [
      sessionRows(
        opened(0),
        ...workerRows(1, 2, "w"),
        [10, "SessionStart"],
        [11, "SubagentStop"],
      ),
    ],
    30,
    0,
  ],
  [
    "runs while another session of the phase starts",
    [
      sessionRows(opened(0)),
      sessionRows(
        [5, "SessionStart", undefined, undefined, { turnReset: true }],
        ...callRows(6, 7, "b"),
      ),
    ],
    22,
    0,
  ],
  [
    "is a worker's that died with its session, as that session starting anew shows",
    [
      sessionRows(
        opened(1, "w", { workerCall: true }),
        [41, "SessionStart", undefined, undefined, { turnReset: true }],
        [42, "UserPromptSubmit"],
        ...callRows(43, 44, "b"),
        [45, "Stop"],
        [48, "SubagentStop"],
        [348, "UserPromptSubmit"],
      ),
    ],
    348,
    300,
  ],
  [
    "died with its session while another took the phase up, which no row shows",
    [
      sessionRows(opened(1)),
      sessionRows(
        [301, "SessionStart", undefined, undefined, { turnReset: true }],
        ...callRows(302, 303, "b"),
        [304, "Stop"],
        [604, "UserPromptSubmit"],
      ),
    ],
    604,
    300,
  ],
  [
    "is open at a turn's end, after which its start alone proves nothing",
    [
      sessionRows(opened(0)),
      sessionRows(
        ...callRows(1, 2, "b"),
        [3, "Stop"],
        [303, "UserPromptSubmit"],
      ),
    ],
    303,
    300,
  ],
])
  test(`a call with no end row ${title}: ${idle} min idle`, () => {
    assert.equal(idleMinutes(journals, to), idle);
  });

test("a wait that no row ends yet is idle, as a dispatch sent after it reads the phase", () => {
  for (const last of [
    [],
    [[2, "Stop"]],
    [
      [2, "Stop"],
      [5, "SubagentStop"],
    ],
  ]) {
    const journal = sessionRows(...callRows(0, 1, "a"), ...last);
    assert.equal(idleMinutes([journal], 361), 361 - (last.at(-1)?.[0] ?? 1));
  }
});

test("WO-276 criterion P7: a planner session starts at its own dispatch beside an earlier planner session's journal on the same dispatch line and counts none of its complete runs; an executor redispatched in one order's phase keeps the earlier start", (t) => {
  const { root } = fixture(t);
  const earlier = "2030-01-01T00:00:00.000Z";
  const later = "2030-01-03T00:00:00.000Z";
  const session = (role) => ({
    role,
    startingEventCount: 0,
    reads: [],
  });
  const keyOf = (name) => createHash("sha256").update(name).digest("hex");
  const store = (name, state) =>
    write(
      root,
      `docs/control/local/harness/${keyOf(name)}.json`,
      JSON.stringify(state),
    );
  // An earlier planner session, two days old, on the same dispatch line.
  const first = session("planner");
  bindDispatchBound(root, first, "planner", "planning: refute", null, earlier);
  store("planner-first", first);
  const second = session("planner");
  bindDispatchBound(root, second, "planner", "planning: refute", null, later);
  store("planner-second", second);
  assert.equal(second.boundDispatch.startedAt, later);
  const gate = {
    checkId: "npm test",
    executed: true,
    gateSelection: "review",
    recordedAt: "2030-01-01T01:00:00.000Z",
  };
  const planning = dispatchStanding(root, {
    session: "planner-second",
    now: Date.parse(later) + 1000,
    gates: [gate],
    events: [],
  });
  assert.equal(planning.startedAt, later);
  assert.equal(planning.elapsedMs, 1000);
  assert.equal(planning.completeRuns, 0);
  // The same session, dispatched again on its line, keeps its own start.
  bindDispatchBound(
    root,
    second,
    "planner",
    "planning: refute",
    null,
    "2030-01-03T02:00:00.000Z",
  );
  assert.equal(second.boundDispatch.startedAt, later);
  // An executor redispatched in the same phase of one order: the earlier
  // start stands, as before.
  write(
    root,
    "docs/control/orders/WO-999.jsonl",
    JSON.stringify({
      type: "WorkOrderActivated",
      workOrderId: "WO-999",
      recordedAt: "2029-12-31T23:00:00.000Z",
    }) + "\n",
  );
  const executorFirst = session("executor");
  bindDispatchBound(
    root,
    executorFirst,
    "executor",
    "resume: next",
    "WO-999",
    earlier,
  );
  store("executor-first", executorFirst);
  const executorSecond = session("executor");
  bindDispatchBound(
    root,
    executorSecond,
    "executor",
    "resume: next",
    "WO-999",
    later,
  );
  assert.equal(executorSecond.boundDispatch.startedAt, earlier);
  // The line decides, not the order the control record selects: a planner
  // begun by the command is bound with the checkout's latest order and
  // still starts at its own session.
  const begunFirst = session("planner");
  bindDispatchBound(root, begunFirst, "planner", "planner", "WO-999", earlier);
  store("planner-begun-first", begunFirst);
  const begunSecond = session("planner");
  bindDispatchBound(root, begunSecond, "planner", "planner", "WO-999", later);
  assert.equal(begunSecond.boundDispatch.startedAt, later);
  // A drive of one order names it in its line: a second router session on
  // that line keeps the earlier start, as before.
  const driveFirst = session("router");
  bindDispatchBound(root, driveFirst, "router", "drive: WO-999", null, earlier);
  store("router-first", driveFirst);
  const driveSecond = session("router");
  bindDispatchBound(root, driveSecond, "router", "drive: WO-999", null, later);
  assert.equal(driveSecond.boundDispatch.startedAt, earlier);
});

test("WO-287 criterion A4: with the dispatch bound spent, the probe wrapper and a re-dispatch start their work in an instance root and print the bound's advisory; at refuse, and in core, each is withheld as before", async (t) => {
  const { root } = fixture(t);
  const envName = "CODEX_THREAD_ID",
    previous = process.env[envName];
  process.env[envName] = id;
  t.after(() =>
    previous === undefined
      ? delete process.env[envName]
      : (process.env[envName] = previous),
  );
  write(
    root,
    `docs/control/local/harness/${key}.json`,
    JSON.stringify({ ...journal, startedAt: "2000-01-01T00:00:00.000Z" }),
  );
  // What the wrapper wrote to standard error while it ran.
  const run = async (command) => {
    const lines = [];
    const error = console.error;
    console.error = (line) => lines.push(String(line));
    try {
      return {
        result: await boundedCommand(["--", ...command], root, {
          report: () => {},
          output: () => {},
        }),
        lines,
      };
    } finally {
      console.error = error;
    }
  };
  const exits = [process.execPath, "-e", "process.exit(7)"];
  const refusal =
    /DOTLN_DISPATCH_BOUND: wall clock=.*accept-overrun.*analysis:.* This is stop dispatch-bound, which protects a dispatch's wall clock and its number of complete runs\. Its level is this root's owner's to set: "stops": \{ "dispatch-bound": "advise" \} in dotln\.config\.json, then node scripts\/harness\.mjs emit; a session changes it only when its owner asks\.$/u;
  // Core: the child is never started.
  await assert.rejects(run(exits), refusal);
  assert.throws(
    () =>
      requireRedispatchBound(root, {
        workOrder: "WO-999",
        intent: journal.intent,
      }),
    refusal,
  );
  // The same root as an exported instance: the child starts and keeps its
  // exit, and the advisory names the stop and what it protects.
  write(root, "KIT-MANIFEST.json", "{}\n");
  const advised = await run(exits);
  assert.equal(advised.result.exitCode, 7);
  const advisory = advised.lines.filter((line) =>
    line.startsWith("DotLn advisory: "),
  );
  assert.equal(advisory.length, 1, advised.lines.join("\n"));
  assert.match(
    advisory[0],
    /^DotLn advisory: wall clock=.*\. Stop dispatch-bound advises in this root and the work goes on; it protects a dispatch's wall clock and its number of complete runs\. "stops": \{ "dispatch-bound": "refuse" \} in dotln\.config\.json makes it refuse and "off" silences it\.$/u,
  );
  // Nothing was stopped, so the journal holds no stop for the advised run.
  const stops = () =>
    readFileSync(join(root, `docs/control/local/harness/${key}.jsonl`), "utf8")
      .split("\n")
      .filter(Boolean).length;
  const before = stops();
  await run(exits);
  assert.equal(stops(), before);
  assert.equal(
    requireRedispatchBound(root, {
      workOrder: "WO-999",
      intent: journal.intent,
      advise: () => {},
    })?.state ?? "exceeded",
    "exceeded",
  );
  // The owner's line: refused again, or silent.
  write(
    root,
    "dotln.config.json",
    JSON.stringify({ version: 1, stops: { "dispatch-bound": "refuse" } }),
  );
  await assert.rejects(run(exits), refusal);
  write(
    root,
    "dotln.config.json",
    JSON.stringify({ version: 1, stops: { "dispatch-bound": "off" } }),
  );
  const silent = await run(exits);
  assert.equal(silent.result.exitCode, 7);
  assert.deepEqual(
    silent.lines.filter((line) => line.startsWith("DotLn advisory: ")),
    [],
  );
});

const sha = (value) => createHash("sha256").update(value).digest("hex");
// A dispatch stopped at its bound, driven by the kit's own commands and its
// installed hooks in a root of its own. A preload moves a process's clock
// back, so each row and event is written by its own program at a true time.
const hours = (count) => minutes(count * 60);
const sentAs = {
  claude: (session) => ({ CLAUDE_CODE_SESSION_ID: session }),
  codex: (session) => ({ CODEX_THREAD_ID: session }),
};
const lifecycleActor = [
  "--harness",
  "codex-cli",
  "--harness-version",
  "fixture",
  "--model",
  "fixture",
  "--effort",
  "high",
  "--source",
  "self-reported",
];
// The root before any session: one filed order, bounds of an hour and three
// complete runs for every role, and the hooks of Claude Code and Codex.
function lifecycleRoot(t) {
  const parent = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-stopped-")),
  );
  t.after(() => removeTemporaryPath(parent, { recursive: true, force: true }));
  const root = join(parent, "root");
  for (const name of ["compiler", "skeleton", "kernel"])
    for (const path of ["dist/src", "package.json"])
      cpSync(
        join(source, `packages/${name}`, path),
        join(root, `packages/${name}`, path),
        { recursive: true },
      );
  cpSync(join(source, "packages/beacons"), join(root, "packages/beacons"), {
    recursive: true,
  });
  for (const path of [
    "node_modules",
    "scripts/lib",
    "scripts/resume.mjs",
    "scripts/harness.mjs",
    "scripts/work-orders.mjs",
  ]) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    symlinkSync(join(source, path), join(root, path));
  }
  write(
    root,
    ".gitignore",
    "/node_modules\n/packages\n/scripts\n/.runtime/\n/clock.mjs\ndocs/control/local/\ndocs/intake/\n",
  );
  write(root, "CLAUDE.md", "# Fixture\n");
  write(
    root,
    "package.json",
    JSON.stringify({
      private: true,
      scripts: { resume: "node scripts/resume.mjs" },
    }),
  );
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — Fixture\n\n**Model:** any capable model.\n**Effort:** executor any; verifier any; reviewer any.\n\n**Objective:** Fixture.\n\n**Acceptance criteria (all required)**\n\n1. One.\n",
  );
  write(
    root,
    "docs/planning/sequence.md",
    "<!-- dotln-work-order-sequence:start -->\n- WO-999 — Fixture\n<!-- dotln-work-order-sequence:end -->\n",
  );
  const budgets = JSON.parse(
    readFileSync(join(source, "scripts/kit/budgets.template.json"), "utf8"),
  );
  const bound = { wallClockMs: hours(1), completeRuns: 3 };
  Object.assign(budgets.dispatches.executor, bound);
  Object.assign(budgets.dispatches.executor.repair, bound);
  Object.assign(budgets.dispatches.verifier, bound);
  Object.assign(budgets.dispatches.reviewer, bound);
  write(root, "docs/control/budgets.json", JSON.stringify(budgets));
  write(
    root,
    "dotln.config.json",
    JSON.stringify({ version: 1, features: { "host-codex": true } }),
  );
  write(
    root,
    "clock.mjs",
    `const back = Number(process.env.FIXTURE_CLOCK_BACK_MS ?? 0), Real = Date;
  if (back)
    globalThis.Date = class extends Real {
      constructor(...args) { args.length ? super(...args) : super(Real.now() - back); }
      static now() { return Real.now() - back; }
    };
  `,
  );
  runGit(root, ["init", "-q", "-b", "wo-999"]);
  commit(root, "fixture");
  emitHarness(root);
  const inherited = Object.fromEntries(
    Object.entries(process.env).filter(
      ([name]) =>
        !/^(?:CLAUDE|CODEX|COPILOT|DOTLN_DRIVEN|NODE_TEST_CONTEXT)/u.test(name),
    ),
  );
  const run = (command, args, { back = 0, env = {}, input } = {}) =>
    spawnSync(command, args, {
      cwd: root,
      encoding: "utf8",
      input,
      env: {
        ...inherited,
        DOTLN_LAUNCHPAD: root,
        ...(back
          ? {
              FIXTURE_CLOCK_BACK_MS: String(back),
              NODE_OPTIONS: `--import=${pathToFileURL(join(root, "clock.mjs"))}`,
            }
          : {}),
        ...env,
      },
    });
  const f = {
    root,
    /** `npm run resume -- <args>` as a session of a host types it. */
    typed: (args, options = {}) =>
      run("npm", ["run", "--silent", "resume", "--", ...args], options),
    /** The same command without npm, for the steps that lead to a case. */
    step: (args, options = {}) =>
      run("node", ["scripts/resume.mjs", ...args], options),
    /** A phase's completion, its record written first as a role writes it. */
    complete(args, options = {}) {
      const argv = [...args, ...lifecycleActor];
      phaseRecordFixture(argv, {
        resume: join(root, "scripts/resume.mjs"),
        cwd: root,
        env: { ...inherited, DOTLN_LAUNCHPAD: root },
        choices: args[1] === "fail" ? fixtureRegression(root, "WO-999") : {},
      });
      return f.step(argv, options);
    },
    /** A message the operator types, through the host's installed hook. The
     * hook's environment names no session, as the host may leave it. */
    message(host, session, prompt, options = {}) {
      const hook =
        host === "codex"
          ? ".codex/hooks/continuation.mjs"
          : ".claude/hooks/session.mjs";
      const result = run("node", [join(root, hook)], {
        ...options,
        input: JSON.stringify({
          cwd: root,
          session_id: session,
          hook_event_name: "UserPromptSubmit",
          prompt,
        }),
      });
      assert.equal(result.status, 0, result.stderr);
      return JSON.parse(result.stdout);
    },
    /** A probe the bound withholds, which records its stop. */
    stopped(session, { host = "claude", ...options } = {}) {
      const result = run(
        "node",
        ["scripts/harness.mjs", "bounded", "--", "node", "-e", "0"],
        { ...options, env: sentAs[host](session) },
      );
      assert.notEqual(result.status, 0, "the probe is past the bound");
      return result.stderr;
    },
    rows: (session) =>
      readJournalRows(
        join(root, `docs/control/local/harness/${sha(session)}.jsonl`),
      ),
    log: () => readJournalRows(join(root, "docs/control/orders/WO-999.jsonl")),
    accepted: () =>
      f.log().filter((event) => event.type === "DispatchBoundAccepted"),
    status: () => JSON.parse(ok(f.step(["status", "--json"]))),
  };
  const activated = f.step(
    ["activate", "WO-999", "docs/work-orders/WO-999-fixture.md"],
    { back: hours(8) },
  );
  assert.equal(activated.status, 0, activated.stderr);
  return f;
}
const ok = (result) => {
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
};
const refusedAtBound = (result) => {
  assert.notEqual(result.status, 0, result.stdout);
  assert.match(result.stderr, /^error: DOTLN_DISPATCH_BOUND: /u);
};
/** An order dispatched two hours ago under a bound of one, whose session
 * met the bound a minute ago. */
function stoppedDispatch(t) {
  const f = lifecycleRoot(t);
  f.message("claude", "first", "resume: next", { back: hours(2) });
  f.stopped("first", { back: minutes(1) });
  return f;
}
/** The same, with a session that the operator then paused by `analysis:`. */
function pausedAfterStop(t, host, session) {
  const f = stoppedDispatch(t);
  // The hooks keep a pause in the system's temporary directory, by session.
  const env = { TMPDIR: join(f.root, "docs/control/local/tmp") };
  const { message } = f;
  f.message = (...sent) => message(...sent, { env });
  f.message(host, session, "analysis: why did it stop?");
  return f;
}
/** The same for a phase that a Codex thread dispatched itself, once `reach`
 * has brought the order to it. */
function codexStopped(t, action, reach) {
  const f = lifecycleRoot(t);
  reach(f, hours(3));
  const back = hours(2);
  f.message("codex", "thread", LIFECYCLE_ROUTES[action].phrase, { back });
  ok(f.step([action], { env: sentAs.codex("thread"), back }));
  f.stopped("thread", { host: "codex", back: minutes(1) });
  return f;
}

test("WO-345 criterion 2, rows 1 to 5: the operator's phrase after a recorded stop continues the dispatch once, by one more allotment, and names its own journal row", (t) => {
  const f = stoppedDispatch(t);
  // A fresh Codex thread: its prompt hook journals the phrase and the session
  // runs the command itself.
  f.message("codex", "thread", "resume: next");
  assert.equal(f.accepted().length, 0, "the hook runs no command");
  const env = sentAs.codex("thread");
  const [before, briefing, afterwards] = [
    Date.now(),
    ok(f.typed(["next"], { env })),
    Date.now(),
  ];
  assert.match(
    briefing,
    /^The operator's resume: next answers the stop at the dispatch bound .*wallClockMs=3 h 0 min at ordinal 2\. The dispatch goes on/u,
  );
  assert.match(briefing, /\nExecute docs\/work-orders\/WO-999-fixture\.md\./u);
  const [event, ...others] = f.accepted();
  assert.equal(others.length, 0);
  assert.equal(event.metric, "wallClockMs");
  assert.equal(event.phase, "active");
  // No session of the phase journaled a tool call, so its worked time is the
  // time since the dispatch began.
  const began = Date.parse(
    dispatchJournals(f.root).find(({ key }) => key === sha("first")).journal
      .startedAt,
  );
  const worked = event.ceiling - hours(1);
  assert.ok(worked >= before - began && worked <= afterwards - began, worked);
  const row = f.rows("thread").find(({ phrase }) => phrase === "resume: next");
  assert.deepEqual(event.phrase, {
    sessionKey: sha("thread"),
    recordedAt: row.recordedAt,
    digest: sha("resume: next"),
  });
  assert.equal(event.capture, undefined);
  assert.equal(f.status().boundAcceptances[0].phrase.digest, row.digest);
  ok(f.typed(["next"], { env }));
  assert.equal(f.accepted().length, 1, "a second run records nothing");
});

test("WO-345: the installed Claude prompt hook journals the phrase before the command it runs, so the operator's phrase continues and the one that met the refusal never does", (t) => {
  const f = lifecycleRoot(t);
  f.message("claude", "first", "resume: next", { back: hours(2) });
  // No stop is on record: the first phrase past the bound is refused, and the
  // stop it records is what the operator is told.
  const refused = f.message("claude", "fresh", "resume: next");
  assert.match(
    refused.systemMessage,
    /dispatch next failed: .*DOTLN_DISPATCH_BOUND/u,
  );
  refusedAtBound(f.typed(["next"], { env: sentAs.claude("fresh") }));
  assert.equal(f.accepted().length, 0, "the session's own run is no phrase");
  // The next phrase continues, with direction attached or without.
  const told = f.message("claude", "fresh", "resume: next; finish the tests");
  assert.match(told.systemMessage, /recorded npm run resume -- next/u);
  assert.match(
    told.hookSpecificOutput.additionalContext,
    /answers the stop at the dispatch bound/u,
  );
  const [event, ...others] = f.accepted();
  assert.equal(others.length, 0);
  const row = f
    .rows("fresh")
    .find(({ recordedAt }) => recordedAt === event.phrase.recordedAt);
  assert.equal(row.phrase, "resume: next");
  assert.equal(row.digest, sha("resume: next; finish the tests"));
  // One message is one row of the operator's, which names the moment the
  // phrase was journaled.
  const messages = f
    .rows("fresh")
    .filter(({ typedEvent }) => typedEvent === "OperatorMessageObserved");
  assert.equal(messages.length, 2);
  assert.equal(messages.at(-1).phraseAt, row.recordedAt);
});

test("WO-345: the Codex thread that met the bound is continued by its phrase with direction attached", (t) => {
  const f = lifecycleRoot(t);
  const env = sentAs.codex("thread");
  f.message("codex", "thread", "resume: next", { back: hours(2) });
  ok(f.step(["next"], { env, back: hours(2) }));
  f.stopped("thread", { host: "codex", back: minutes(1) });
  refusedAtBound(f.typed(["next"], { env, back: minutes(0.5) }));
  const words = "resume: next; finish the tests";
  f.message("codex", "thread", words);
  ok(f.typed(["next"], { env }));
  assert.deepEqual(
    f.accepted().map((event) => event.phrase.digest),
    [sha(words)],
  );
});

// The dispatch reader lets the instance's worker and model names close a phrase, and no other word.
for (const { place, host, action, words, prose, stopped } of [
  {
    place: "a fresh Codex thread",
    host: "codex",
    action: "next",
    words: "resume: next astra; keep it short",
    prose: ["resume: next astra later", "resume: next gemini"],
    stopped: stoppedDispatch,
  },
  {
    place: "the Codex thread that stopped",
    host: "codex",
    action: "next",
    words: "resume: next Fable 5.2 and opus",
    prose: ["resume: next Fable 5.2 and"],
    stopped: (t) => codexStopped(t, "next", () => {}),
  },
  {
    place: "a Codex verification under way",
    host: "codex",
    action: "verify",
    words: "resume: verify fable 5.2",
    prose: ["resume: verify fable 5.2 again"],
    stopped: (t) =>
      codexStopped(t, "verify", (f, back) =>
        ok(f.complete(["implementation-ready"], { back })),
      ),
  },
  ...["codex", "claude"].map((host) => ({
    place: `a ${host} session paused by analysis:`,
    host,
    action: "next",
    words: "resume: next astra; keep it short",
    prose: ["resume: next astra later"],
    stopped: (t) => pausedAfterStop(t, host, "thread"),
  })),
])
  test(`WO-345 criterion 2: only a line that dispatches continues ${place}`, (t) => {
    const f = stopped(t);
    const env = sentAs[host]("thread");
    for (const line of prose) {
      f.message(host, "thread", line);
      refusedAtBound(f.typed([action], { env }));
    }
    assert.equal(f.accepted().length, 0);
    f.message(host, "thread", words);
    const row = f.rows("thread").at(-1);
    ok(f.typed([action], { env }));
    assert.equal(row.phrase, LIFECYCLE_ROUTES[action].phrase);
    const { recordedAt } = row;
    assert.deepEqual(
      f.accepted().map((event) => [event.metric, event.phrase]),
      [
        [
          "wallClockMs",
          { sessionKey: sha("thread"), recordedAt, digest: sha(words) },
        ],
      ],
    );
    f.typed([action], { env });
    assert.equal(f.accepted().length, 1, "a second run records nothing");
  });

test("WO-345 criterion 2: the message reader names a phrase when the dispatch reader takes it", () => {
  const names = ["default", "fable", "night-review"];
  const phrases = Object.values(LIFECYCLE_ROUTES).map(({ phrase }) => phrase);
  assert.ok(phrases.length >= 5);
  for (const phrase of phrases)
    for (const [line, named] of [
      [phrase, true],
      [`${phrase}; and finish the tests`, true],
      [`\n${phrase}\n\nThen finish the tests.`, true],
      [`${phrase} night-review`, true],
      [`${phrase} Fable 5.2 and default; keep it short`, true],
      [`${phrase} please`, false],
      [`${phrase} fable please`, false],
    ]) {
      const expected = named ? phrase : undefined;
      assert.equal(operatorMessageClass(line, names).phrase, expected, line);
      assert.equal(harnessPromptIntent(line, names) === phrase, named, line);
    }
  // With no names given, a name is a word like any other.
  assert.equal(operatorMessageClass("resume: next fable").phrase, undefined);
  for (const text of ["resume: status fable", "resume: times", "go on", ""])
    assert.equal(operatorMessageClass(text, names).phrase, undefined, text);
});

test("WO-345: a phrase that an earlier kit journaled by its digest alone continues the dispatch", (t) => {
  const f = stoppedDispatch(t);
  recordOperatorMessage(f.root, {
    cwd: f.root,
    session_id: "earlier",
    hook_event_name: "UserPromptSubmit",
    prompt: "resume: next",
  });
  const file = join(
    f.root,
    `docs/control/local/harness/${sha("earlier")}.jsonl`,
  );
  const [{ phrase, ...row }] = f.rows("earlier");
  assert.equal(phrase, "resume: next");
  writeFileSync(file, JSON.stringify(row) + "\n");
  ok(f.typed(["next"], { env: sentAs.claude("earlier") }));
  assert.equal(f.accepted()[0].phrase.recordedAt, row.recordedAt);
});

test("WO-345 criterion 2, row 6: each metric the stop names is accepted, and no other", (t) => {
  const f = lifecycleRoot(t);
  const file = "docs/control/budgets.json";
  const budgets = JSON.parse(readFileSync(join(f.root, file), "utf8"));
  const bound = (executor) => {
    Object.assign(budgets.dispatches.executor, executor);
    write(f.root, file, JSON.stringify(budgets));
  };
  bound({ wallClockMs: null, completeRuns: 2 });
  f.message("claude", "first", "resume: next", { back: hours(2) });
  recordGateChecks(
    f.root,
    [1, 2].map((run) => ({
      checkId: "npm test",
      executed: true,
      exitCode: 0,
      gateSelection: "review",
      treeHash: "a".repeat(40),
      durationMs: 1,
      recordedAt: new Date(Date.now() - minutes(20 + run)).toISOString(),
    })),
  );
  assert.match(f.stopped("first", { back: minutes(1) }), /complete runs=2/u);
  f.message("claude", "first", "resume: next");
  assert.deepEqual(
    f.accepted().map(({ metric, ceiling }) => [metric, ceiling]),
    [["completeRuns", 4]],
  );
});

// A repair, a verification and a review record their dispatch as an event, so
// the phrase sent again finds the phase under way. Each reaches its phase by
// the kit's commands, is stopped 90 minutes later and continued by its phrase:
// a repair as typed, once the message is journaled, and the others by the hook.
for (const { action, phrase, phase, request, reach } of [
  {
    action: "fix",
    phrase: "resume: fix",
    phase: "repairing",
    request: "RepairRequested",
    reach: (f, back) => {
      ok(f.step(["verify"], { back }));
      ok(f.complete(["verification-result", "fail"], { back }));
    },
  },
  {
    action: "verify",
    phrase: "resume: verify",
    phase: "verifying",
    request: "VerificationRequested",
    reach: () => {},
  },
  {
    action: "final-review",
    phrase: "resume: final review",
    phase: "final-review",
    request: "FinalReviewRequested",
    reach: (f, back) => {
      ok(f.step(["verify"], { back }));
      ok(f.complete(["verification-result", "pass"], { back }));
    },
  },
])
  test(`WO-345 criterion 2, row 7: ${phrase} after a stop in ${phase} continues the phase and requests nothing twice`, (t) => {
    const f = lifecycleRoot(t);
    ok(f.complete(["implementation-ready"], { back: hours(4) }));
    reach(f, hours(3));
    const env = sentAs.claude("session");
    const legal = () => f.status().legalNextActions.includes(action);
    f.message("claude", "session", phrase, { back: hours(2) });
    assert.equal(f.status().phase, phase);
    assert.equal(legal(), false, "nothing waits for the operator yet");
    f.stopped("session", { back: minutes(30) });
    assert.equal(legal(), true);
    refusedAtBound(f.typed([action], { env, back: minutes(20) }));
    assert.equal(f.accepted().length, 0, "the session's own run is no phrase");
    let briefing;
    if (action === "fix") {
      recordOperatorMessage(f.root, {
        cwd: f.root,
        session_id: "session",
        hook_event_name: "UserPromptSubmit",
        prompt: phrase,
      });
      briefing = ok(f.typed([action], { env }));
    } else
      briefing = f.message("claude", "session", phrase).hookSpecificOutput
        .additionalContext;
    assert.match(
      briefing,
      new RegExp(`(?:^|\\n)The operator's ${phrase} answers the stop`, "u"),
    );
    assert.deepEqual(
      f.accepted().map((event) => [event.phase, event.metric]),
      [[phase, "wallClockMs"]],
    );
    assert.equal(
      f.log().filter((event) => event.type === request).length,
      1,
      "no second request",
    );
    assert.equal(f.status().phase, phase);
    assert.equal(legal(), false);
    // With no stop waiting, the command is what it was: not a legal dispatch.
    const twice = f.typed([action], { env });
    assert.match(twice.stderr, /cannot perform action in phase/u);
    assert.equal(f.accepted().length, 1);
  });

for (const [row, title, steps] of [
  [
    8,
    "no stop is on record for the attempt",
    (f) => {
      f.message("claude", "first", "resume: next", { back: hours(2) });
      f.message("codex", "thread", "resume: next");
    },
  ],
  [
    9,
    "the operator's phrase was recorded before the stop",
    (f) => {
      f.message("claude", "first", "resume: next", { back: hours(2) });
      f.message("codex", "thread", "resume: next", { back: minutes(2) });
      f.stopped("first", { back: minutes(1) });
    },
  ],
  [
    10,
    "the only row after the stop is the host's task notification",
    "<task-notification>\n<task-id>resume</task-id>\n<status>completed</status>\n<summary>resume: next</summary>\n</task-notification>",
  ],
  [
    11,
    "the only row after the stop is a worker's hand-back",
    '<agent-message from="worker">\n[Subagent hand-back] The worker has finished.\n  resume: next\n</agent-message>',
  ],
  [
    12,
    "the only row after the stop is a message that is no lifecycle phrase",
    "please go on with resume: next",
  ],
])
  test(`WO-345 criterion 2, rows ${row} and 14: ${title}, and the stop stands`, (t) => {
    const f = typeof steps === "string" ? stoppedDispatch(t) : lifecycleRoot(t);
    if (typeof steps === "string") f.message("claude", "thread", steps);
    else steps(f);
    const host = typeof steps === "string" ? "claude" : "codex";
    assert.ok(f.rows("thread").length, "the message is journaled");
    refusedAtBound(f.typed(["next"], { env: sentAs[host]("thread") }));
    assert.equal(f.accepted().length, 0);
  });

test("WO-345 criterion 2, rows 13 and 14: the phrase a drive launches its session with is the driver's, and the stop stands", (t) => {
  const f = stoppedDispatch(t);
  const directory = join(f.root, "docs/control/local/drives/WO-999");
  write(
    f.root,
    "docs/control/local/drives/WO-999/context.json",
    JSON.stringify({
      schemaVersion: 1,
      root: f.root,
      directory,
      session: "drive",
      worker: "driven",
      role: "executor",
      workOrder: "WO-999",
      cap: 20,
      ceiling: 80,
    }),
  );
  const { env } = phaseEnvironment({
    contextEnv: {},
    launchpad: f.root,
    context: join(directory, "context.json"),
    worker: "driven",
    host: "claude",
  });
  const launched = f.message("claude", "driven", "resume: next", { env });
  assert.match(launched.systemMessage, /DOTLN_DISPATCH_BOUND/u);
  assert.ok(
    f
      .rows("driven")
      .some(
        (row) =>
          row.typedEvent === "OperatorMessageObserved" &&
          row.digest === sha("resume: next"),
      ),
    "its journal holds the launch's phrase",
  );
  refusedAtBound(f.typed(["next"], { env }));
  assert.equal(f.accepted().length, 0);
});

test("WO-345 criterion 2, row 15: where the stop advises, the phrase records nothing and the dispatch goes on as before", (t) => {
  const f = stoppedDispatch(t);
  write(
    f.root,
    "dotln.config.json",
    JSON.stringify({ version: 1, stops: { "dispatch-bound": "advise" } }),
  );
  f.message("codex", "thread", "resume: next");
  const result = f.typed(["next"], { env: sentAs.codex("thread") });
  assert.doesNotMatch(ok(result), /answers the stop/u);
  assert.match(result.stderr, /Stop dispatch-bound advises in this root/u);
  assert.equal(f.accepted().length, 0);
});

test("WO-345: a stop answered with a captured acceptance is no longer open, and the next stop waits for a phrase of its own", (t) => {
  const f = lifecycleRoot(t);
  f.message("claude", "first", "resume: next", { back: hours(2) });
  f.stopped("first", { back: minutes(50) });
  const words = "Go on for a while longer.\n";
  write(f.root, "docs/intake/words.md", words);
  ok(
    f.step(
      [
        "accept-overrun",
        "wallClockMs",
        "--ceiling",
        String(minutes(110)),
        "--reason",
        "the operator's words",
        "--capture",
        "docs/intake/words.md",
        "--capture-hash",
        `sha256:${sha(words)}`,
        ...lifecycleActor,
      ],
      { env: sentAs.claude("first"), back: minutes(30) },
    ),
  );
  // Past that ceiling with no new stop, the phrase is refused once.
  const again = () => {
    f.message("codex", "thread", "resume: next");
    return f.typed(["next"], { env: sentAs.codex("thread") });
  };
  refusedAtBound(again());
  assert.equal(f.accepted().length, 1);
  ok(again());
  assert.equal(f.accepted().length, 2);
});

test("WO-345: an acceptance names a captured message or a journaled phrase, never both and never a phrase for another metric", () => {
  const phrase = {
    sessionKey: "a".repeat(64),
    recordedAt: start,
    digest: "b".repeat(64),
  };
  const event = {
    type: "DispatchBoundAccepted",
    workOrderId: "WO-999",
    phase: "active",
    metric: "wallClockMs",
    ceiling: 1,
    reason: "fixture",
    actor: {
      harness: "claude-code",
      harnessVersion: "unknown",
      model: "unknown",
      effort: "unknown",
      source: "unobserved",
    },
    phrase,
  };
  const activation = {
    type: "WorkOrderActivated",
    workOrderId: "WO-999",
    workOrderPath: "docs/work-orders/WO-999-fixture.md",
  };
  const folded = (change) => fold([activation, { ...event, ...change }]);
  assert.deepEqual(folded({}).boundAcceptances[0].phrase, phrase);
  for (const change of [
    { phrase: undefined },
    { phrase: null },
    { phrase: { ...phrase, sessionKey: "short" } },
    { phrase: { ...phrase, digest: `sha256:${"b".repeat(64)}` } },
    { phrase: { ...phrase, recordedAt: "yesterday" } },
    { metric: "subagentCap" },
    {
      capture: "docs/intake/words.md",
      captureHash: `sha256:${"c".repeat(64)}`,
    },
  ])
    assert.throws(
      () => folded(change),
      /invalid DispatchBoundAccepted (?:operator phrase|operator capture)/u,
      JSON.stringify(change),
    );
});

test("WO-345 criterion 3, rows 1 to 3: the stop names the continuation first, and a dispatch of no order is offered no phrase", (t) => {
  const f = stoppedDispatch(t);
  const refusal = f.stopped("first");
  const phrase = refusal.indexOf("sending its lifecycle phrase again");
  assert.ok(phrase > 0);
  assert.equal(refusal.slice(0, phrase).includes("analysis:"), false);
  assert.ok(refusal.includes("accept-overrun"));
  assert.ok(refusal.indexOf("analysis:") > phrase);
  const { root } = fixture(t);
  const planner = dispatchStanding(root, {
    journal: { role: "planner", intent: "planning: refute", startedAt: start },
    events: [],
    gates: [],
  });
  assert.doesNotMatch(planner.routes, /lifecycle phrase/u);
  assert.match(planner.routes, /accept-overrun/u);
});

// The commands run in an isolated pass with no work order selected. Shells
// see only the synthetic session and the review transport is always a fake.
function planningFixture(t, extra = []) {
  const parent = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-plan-cap-")),
  );
  t.after(() => removeTemporaryPath(parent, { recursive: true, force: true }));
  const root = makeRepo(parent, "launchpad");
  const git = (...args) => runGit(root, args);
  git("branch", "-M", "main");
  const directory = join(root, "docs/control/local/harness");
  const original = "planner-original";
  const session = "planner-fixture";
  const log = (name = original) => join(directory, sha(name) + ".jsonl");
  const rows = () => readJournalRows(log());
  const budgets = "docs/control/budgets.json";
  const read = (p) => readFileSync(join(root, p), "utf8");
  const digest = () => sha(read(budgets));
  const budget = JSON.parse(
    readFileSync(join(source, "scripts/kit/budgets.template.json")),
  );
  write(root, budgets, JSON.stringify({ ...budget, subagentCap: 20 }));
  write(
    root,
    "dotln.config.json",
    JSON.stringify({ version: 1, stops: { "worker-cap": "refuse" } }),
  );
  write(
    root,
    ".gitignore",
    read(".gitignore") +
      "/packages\n/scripts/lib\n/scripts/resume.mjs\n.runtime/\n/cli\n",
  );
  write(
    root,
    "package.json",
    JSON.stringify({
      private: true,
      scripts: {
        plan: "node cli/refute-plan.mjs",
        resume: "node cli/resume.mjs",
        worker: "node cli/worker.mjs",
      },
    }),
  );
  commit(root, "fixture budget");
  for (const [to, from] of [
    ["packages", "packages"],
    ["cli", "scripts"],
    ["scripts/resume.mjs", "scripts/resume.mjs"],
    ["scripts/lib", "scripts/lib"],
  ])
    symlinkSync(join(source, from), join(root, to));
  const env = {
    ...process.env,
    DOTLN_LAUNCHPAD: root,
    DOTLN_PRUNE_SCOPE: "repository",
    DOTLN_WORKER_FIXTURE: "none",
    CODEX_THREAD_ID: original,
  };
  for (const name of [
    "CLAUDE_EFFORT",
    "CLAUDE_SESSION_ID",
    "CLAUDE_CODE_SESSION_ID",
    "COPILOT_AGENT_SESSION_ID",
    "DOTLN_DRIVEN_WORKER",
    "DOTLN_ACCOUNT_LABEL",
    "DOTLN_WORKER_FIXTURE_TOUCH",
    "NODE_TEST_CONTEXT",
  ])
    delete env[name];
  const call = (args, failure) => {
    const r = spawnSync(args[0], args.slice(1), {
      cwd: root,
      encoding: "utf8",
      env,
    });
    const output = r.stdout + r.stderr;
    if (failure) {
      assert.notEqual(r.status, 0, "expected refusal " + failure);
      assert.match(output, failure);
    } else assert.equal(r.status, 0, output);
    return failure ? output : r.stdout;
  };
  const plan = (args, failure) =>
    call(["npm", "run", "plan", "--silent", "--", ...args], failure);
  plan(["start", "fixture", ...extra]);
  const branch = git("branch", "--show-current");
  const capture = "docs/intake/fixture.txt";
  const prompt = (words, worker = false) => {
    write(root, capture, words);
    const transcript = join(parent, "prompt.jsonl");
    write(
      parent,
      "prompt.jsonl",
      JSON.stringify({
        type: "user",
        message: { role: "user", content: words },
      }) + "\n",
    );
    recordOperatorMessage(root, {
      session_id: env.CODEX_THREAD_ID,
      hook_event_name: "UserPromptSubmit",
      cwd: root,
      prompt: words,
      transcript_path: transcript,
      ...(worker ? { agent_id: "worker" } : {}),
    });
  };
  const grant = (n) =>
    "I authorize " + n + " workers for this planning dispatch.";
  const acceptArgs = (n) => [
    "npm",
    "run",
    "resume",
    "--silent",
    "--",
    "accept-overrun",
    "subagentCap",
    "--planning",
    "--ceiling",
    String(n),
    "--reason",
    "Review the remaining criteria",
    "--capture",
    capture,
    "--capture-hash",
    "sha256:" + sha(read(capture)),
    "--harness",
    "claude-code",
    "--harness-version",
    "unknown",
    "--model",
    "unknown",
    "--effort",
    "unknown",
    "--source",
    "terminal",
  ];
  const accept = (n, failure) => call(acceptArgs(n), failure);
  const usage = () => subagentUsage(root, directory, env.CODEX_THREAD_ID);
  const resume = (failure) => plan(["start", "fixture", "--resume"], failure);
  const admit = (id, options = {}) =>
    admitSubagentTool(
      root,
      directory,
      { session_id: env.CODEX_THREAD_ID, tool_use_id: id },
      !options.kit && !options.retask,
      options,
    );
  const reenter = () => {
    for (let i = 0; i < 19; i++)
      assert.equal(admit("use-" + i).usage.count, i + 1);
    assert.equal(admit("again", { retask: true }).usage.count, 20);
    const before = digest();
    prompt(grant(23));
    assert.match(accept(23), /Recorded DispatchBoundAccepted/);
    assert.match(accept(23), /Already recorded/);
    assert.equal(
      rows().filter((row) => row.type === "DispatchBoundAccepted").length,
      1,
      "one acceptance",
    );
    assert.equal(digest(), before, "unchanged budgets");
    env.CODEX_THREAD_ID = session;
    const reply = resume();
    assert.doesNotMatch(reply, /^Prune:|^census:/mu);
    assert.match(reply, /"resumed":\s*true/);
    const observed = JSON.parse(
      call(["node", "cli/harness.mjs", "usage", session]),
    ).subagents;
    assert.equal(observed.count, 20, "recovered uses");
    assert.equal(observed.retasked, 1);
    assert.equal(observed.cap, 23, "accepted cap");
    assert.equal(
      subagentUsage(root, directory, original).cap,
      20,
      "detached planner",
    );
    console.log(
      JSON.stringify({
        branch,
        before,
        after: digest(),
        observed,
        acceptance: rows().find((row) => row.type === "DispatchBoundAccepted"),
      }),
    );
  };
  return {
    parent,
    root,
    env,
    branch,
    log,
    rows,
    plan,
    git,
    call,
    usage,
    prompt,
    grant,
    accept,
    acceptArgs,
    admit,
    resume,
    reenter,
    session,
  };
}

test("WO-318 planning cap startup after another role", (t) => {
  const f = planningFixture(t);
  f.plan(["cancel", "fixture"]);
  commit(f.root, "finished pass");
  f.git("switch", "-q", "main");
  f.env.CODEX_THREAD_ID = f.session;
  beginHarnessSessionOnce(f.root, f.session, "verifier");
  f.admit("earlier-use");
  const state = () => readFileSync(f.log(f.session).slice(0, -1), "utf8");
  const before = state();
  const allowance = () =>
    dispatchSubagentCap(f.root, 20, {
      session: f.session,
      journal: { ...JSON.parse(before).boundDispatch, workOrder: "WO-999" },
      events: [
        {
          type: "DispatchBoundAccepted",
          phase: "verifying",
          metric: "subagentCap",
          ceiling: 30,
        },
      ],
    });
  assert.equal(allowance(), 30);
  f.plan(["start", "next"]);
  assert.match(
    f.git("branch", "--show-current"),
    /^planning\/\d{4}-\d\d-\d\d-next$/u,
  );
  assert.equal(
    state(),
    before,
    "opening preserves the earlier role and observations",
  );
  assert.equal(f.usage().count, 1);
  assert.equal(f.usage().cap, 20);
  assert.equal(
    allowance(),
    20,
    "a grant for verification stays with that order",
  );
  assert.equal(
    readJournalRows(f.log(f.session)).some(
      (row) => row.type === "PlanningDispatchStarted",
    ),
    false,
  );
  f.env.CODEX_THREAD_ID = "another-planner";
  f.plan(["start", "next", "--resume"], /no planning dispatch/);
});

test("WO-318 planning cap startup preserves another open pass", (t) => {
  const f = planningFixture(t);
  f.prompt(f.grant(23));
  f.accept(23);
  commit(f.root, "open pass");
  f.git("switch", "-q", "main");
  f.plan(["start", "second"]);
  assert.equal(f.usage().cap, 20);
  f.plan(["start", "second", "--resume"], /no planning dispatch/);
  commit(f.root, "second pass");
  f.git("switch", "-q", f.branch);
  assert.equal(f.usage().cap, 23);
});

test("WO-318 planning cap native admission", async (t) => {
  const f = planningFixture(t);
  f.reenter();
  const installation = harnessInstallation();
  preserveHarnessRuntime(f.root, installation);
  const hook = installation.files.find(
    (row) => row.path === ".claude/hooks/permissions.mjs",
  );
  write(f.root, hook.path, hook.contents);
  const permission = (name, id, tool_input) => {
    const input = {
      cwd: f.root,
      session_id: f.session,
      hook_event_name: "PreToolUse",
      tool_name: name,
      tool_use_id: id,
      tool_input,
    };
    const out = spawnSync(process.execPath, [hook.path], {
      cwd: f.root,
      env: { ...f.env, CODEX_THREAD_ID: "" },
      input: JSON.stringify(input),
      encoding: "utf8",
    });
    assert.equal(out.status, 0, out.stderr);
    return JSON.parse(out.stdout);
  };
  const launch = permission("Agent", "use-21", {
    subagent_type: "dotln-worker",
    prompt: "Review.",
  });
  assert.notEqual(launch.hookSpecificOutput?.permissionDecision, "deny");
  assert.equal(f.usage().count, 21, "native launch");
  console.log(JSON.stringify({ native: launch, usage: f.usage() }));
  const command =
    "npm run worker -- review --kind criteria --host codex --subject planning";
  permission("Bash", "shared", { command });
  assert.equal(f.usage().count, 22);
  const helper = (id) =>
    admitCodexLaunch(f.root, "codex", {
      session_id: f.session,
      tool_use_id: id,
    });
  assert.equal((await helper("shared")).usage.count, 22, "same invocation");
  assert.equal((await helper("distinct")).usage.count, 23);
  assert.match(
    f.admit("use-24").refusal,
    /count 23, cap 23.*accept-overrun subagentCap --planning --ceiling/u,
  );
  const missing = f.admit(undefined);
  assert.match(missing.advisory, /cannot attribute/);
  assert.equal(f.usage().uncountedRemainder, "unknown", "unknown remainder");
  f.prompt(f.grant("unlimited"));
  f.accept("unlimited");
  assert.equal(f.usage().cap, null, "unlimited grant");
  assert.equal(f.admit("use-24").usage.count, 24);
});

test("WO-318 planning cap helper admission", (t) => {
  const f = planningFixture(t);
  f.reenter();
  commit(f.root, "fixture pass");
  write(
    f.parent,
    "review.json",
    JSON.stringify({
      answerAssignments: true,
      result: {
        schemaVersion: 2,
        requestId: "fixture-request",
        items: [],
        tracedConsumers: [],
        findings: [],
        rechecks: [],
        filesRead: ["docs/planning/work-order-map.md"],
        report: "Reviewed the fixture pass.",
      },
    }),
  );
  f.env.DOTLN_WORKER_FIXTURE = join(f.parent, "review.json");
  const review = (kind, failure) =>
    f.call(
      [
        "npm",
        "run",
        "worker",
        "--",
        "review",
        "--kind",
        kind,
        "--host",
        "codex",
        "--subject",
        "planning",
      ],
      failure,
    );
  const launches = () =>
    readJournalRows(f.log(f.session)).filter(
      (row) => row.event === "WorkerLaunched",
    ).length;
  review("criteria");
  assert.equal(launches(), 1, "launcher at 21");
  assert.equal(f.usage().count, 21);
  console.log(
    JSON.stringify({ helper: 21, calls: launches(), usage: f.usage() }),
  );
  for (const name of ["next", "last"]) f.admit(name);
  const before = launches();
  let output;
  try {
    output = review("design", /DOTLN_SUBAGENT_CAP_REFUSED: count 23, cap 23/);
  } finally {
    assert.equal(launches() - before, 0, "launcher at 24");
  }
  console.log(
    JSON.stringify({
      helper: 24,
      calls: launches() - before,
      output: output.match(/DOTLN_SUBAGENT_CAP_REFUSED: [^;]+/u)?.[0],
    }),
  );
});

test("WO-318 planning cap owner and scope", (t) => {
  const f = planningFixture(t);
  const refused = /host-attributed owner message/;
  f.prompt(f.grant(23), true);
  try {
    f.accept(23, refused);
  } finally {
    assert.equal(
      f.rows().filter((row) => row.type === "DispatchBoundAccepted").length,
      0,
      "worker return",
    );
  }
  f.prompt(f.grant(22));
  f.accept(23, refused);
  f.prompt("I authorize 23 workers for planning/2030-01-02-other.");
  f.accept(23, refused);
  f.prompt("Do not authorize 23 workers for this planning dispatch.");
  f.accept(23, refused);
  f.prompt("I authorize 23 for this planning dispatch.");
  f.accept(23, refused);
  f.prompt("I authorize 23 workers for Planning/2030-01-02-other.");
  f.accept(23, refused);
  f.prompt(f.grant(20));
  f.accept(20, /must extend/);
  f.prompt(f.grant(23));
  f.accept(23);
  assert.equal(f.usage().cap, 23);
  const acceptance = f
    .rows()
    .find((row) => row.type === "DispatchBoundAccepted");
  f.git("switch", "-q", "-c", "planning/2030-01-02-other");
  assert.equal(f.usage().cap, 20, "different branch");
  f.resume(/original planning branch/);
  f.git("switch", "-q", f.branch);
  f.plan(["cancel", "fixture"]);
  f.resume(/planning dispatch ended/);
  assert.equal(f.usage().cap, 20);
  commit(f.root, "cancelled pass");
  f.git("switch", "-q", "main");
  f.env.CODEX_THREAD_ID = "later-planner";
  f.plan(["start", "other"]);
  appendFileSync(f.log("later-planner"), JSON.stringify(acceptance) + "\n");
  assert.equal(f.usage().cap, 20, "foreign acceptance");
  f.accept(23, refused);
});

// A prompt and its delivery are separate host actions. Exercise the installed
// session hook so the saved file identity and offset come from the real reader.
function claudePlanningFixture(t) {
  const f = planningFixture(t);
  const installation = harnessInstallation();
  preserveHarnessRuntime(f.root, installation);
  const hook = installation.files.find(
    (file) => file.path === ".claude/hooks/session.mjs",
  );
  write(f.root, hook.path, hook.contents);
  const transcript = join(f.parent, "private-transcript.jsonl");
  const append = (row) =>
    appendFileSync(transcript, JSON.stringify(row) + "\n");
  const user = (content, extra = {}) =>
    append({ type: "user", message: { role: "user", content }, ...extra });
  const reply = () =>
    append({
      type: "assistant",
      message: { role: "assistant", content: "OK" },
    });
  const submit = (prompt, extra = {}) => {
    write(f.root, "docs/intake/fixture.txt", prompt);
    const r = spawnSync(process.execPath, [hook.path], {
      cwd: f.root,
      env: { ...f.env, CODEX_THREAD_ID: "" },
      input: JSON.stringify({
        hook_event_name: "UserPromptSubmit",
        session_id: f.env.CODEX_THREAD_ID,
        cwd: f.root,
        prompt,
        transcript_path: transcript,
        ...extra,
      }),
      encoding: "utf8",
    });
    assert.equal(r.status, 0, r.stderr);
  };
  const grants = () =>
    f.rows().filter((r) => r.type === "DispatchBoundAccepted");
  const refused = (n) => {
    f.accept(n, /host-attributed owner message/);
    assert.equal(grants().length, 0);
    assert.equal(f.usage().cap, 20);
  };
  reply();
  return { ...f, transcript, append, user, reply, submit, grants, refused };
}

test("WO-318 planning cap typed grant after the hook", (t) => {
  const f = claudePlanningFixture(t);
  const words = f.grant(23);
  // An old copy, even in the same transcript, cannot prove a new submission.
  f.user(words);
  f.reply();
  f.submit(words);
  f.refused(23);
  f.append({ type: "progress" });
  f.user(words, { promptSource: "typed" });
  f.reply();
  assert.match(f.accept(23), /Recorded DispatchBoundAccepted/);
  assert.match(f.accept(23), /Already recorded/);
  assert.equal(f.grants().length, 1);
  assert.equal(f.usage().cap, 23);
  const observed = f
    .rows()
    .findLast((r) => r.typedEvent === "OperatorMessageObserved");
  assert.equal(
    observed.attribution,
    "unattributed",
    "hook observation is immutable",
  );
  const journal = readFileSync(f.log(), "utf8");
  assert.ok(!journal.includes(words) && !journal.includes(f.transcript));
});

test("WO-318 planning cap queued grant needs delivery", (t) => {
  const f = claudePlanningFixture(t);
  const words = f.grant(23);
  f.append({ type: "queue-operation", operation: "enqueue", content: words });
  f.submit(words);
  f.refused(23);
  f.append({ type: "queue-operation", operation: "dequeue" });
  f.user([{ type: "text", text: words }], { promptSource: "queued" });
  f.accept(23);
  assert.equal(f.usage().cap, 23);
  assert.equal(f.grants().length, 1);
  const next = f.grant(25);
  f.append({ type: "queue-operation", operation: "enqueue", content: next });
  f.submit(next);
  f.append({
    type: "attachment",
    attachment: { type: "queued_command", commandMode: "prompt", prompt: next },
  });
  f.accept(25);
  assert.equal(f.usage().cap, 25);
  assert.deepEqual(
    f.grants().map((row) => row.delivery),
    ["transcript-user", "transcript-queued-command"],
  );
});

test("WO-318 planning cap a pending repeat preserves a delivered grant", (t) => {
  const f = claudePlanningFixture(t);
  const words = f.grant(23);
  f.submit(words);
  f.user(words, { promptSource: "typed" });
  f.reply();
  f.append({ type: "queue-operation", operation: "enqueue", content: words });
  f.submit(words);
  const prompts = f
    .rows()
    .filter((row) => row.typedEvent === "OperatorMessageObserved");
  assert.equal(prompts.length, 2);
  f.accept(23);
  assert.equal(f.grants()[0].messageAt, prompts[0].recordedAt);
  assert.equal(f.usage().cap, 23);
  f.user(words, { promptSource: "queued" });
  assert.match(f.accept(23), /Already recorded/);
  assert.equal(f.grants().length, 1);
});

test("WO-318 planning cap correlates two queued deliveries", (t) => {
  const f = claudePlanningFixture(t);
  const direction = "Please read the plan.";
  const words = f.grant(23);
  for (const content of [direction, words]) {
    f.append({ type: "queue-operation", operation: "enqueue", content });
    f.submit(content);
  }
  f.append({ type: "queue-operation", operation: "dequeue" });
  f.append({ type: "queue-operation", operation: "dequeue" });
  f.user(direction, { promptSource: "queued" });
  f.refused(23);
  f.user(words, { promptSource: "queued" });
  f.accept(23);
  assert.equal(f.usage().cap, 23);
});

test("WO-318 planning cap compares all typed words beside attachments", (t) => {
  const f = claudePlanningFixture(t);
  const words = f.grant(23);
  const mixed = [
    { type: "text", text: words },
    {
      type: "image",
      source: { type: "base64", media_type: "image/png", data: "AA==" },
    },
  ];
  f.submit(words);
  f.user([...mixed, { type: "text", text: "Only after the review." }]);
  f.refused(23);
  f.reply();
  f.submit(words);
  f.user(mixed);
  f.accept(23);
  assert.equal(f.usage().cap, 23);
  const next = f.grant(25);
  f.reply();
  f.user([
    { type: "text", text: next },
    { type: "document", source: {} },
  ]);
  f.submit(next);
  f.accept(25);
  assert.equal(f.usage().cap, 25);
});

test("WO-318 planning cap needs a complete delivery in an intact interval", (t) => {
  const f = claudePlanningFixture(t);
  const words = f.grant(23);
  f.submit(words);
  appendFileSync(f.transcript, "{\n");
  f.user(words);
  f.refused(23);
  f.reply();
  f.submit(words);
  f.append({ type: "queue-operation", operation: "enqueue", content: words });
  const content = [
    { type: "text", text: words },
    { type: "image", source: { data: "A".repeat(1024 * 1024) } },
  ];
  const row = {
    type: "user",
    promptSource: "queued",
    message: { role: "user", content },
  };
  appendFileSync(f.transcript, JSON.stringify(row));
  f.refused(23);
  appendFileSync(f.transcript, "\n");
  f.accept(23);
  assert.equal(f.grants().length, 1);
  assert.equal(f.usage().cap, 23);
});

test("WO-318 planning cap excludes host deliveries already visible at the hook", (t) => {
  const f = claudePlanningFixture(t);
  const words = f.grant(23);
  f.user(words, {
    promptSource: "system",
    origin: { kind: "task-notification" },
  });
  f.submit(words);
  f.refused(23);
  f.user(words, { isSidechain: true });
  f.submit(words);
  f.refused(23);
});

test("WO-318 planning cap delayed worker and host copies grant nothing", (t) => {
  const f = claudePlanningFixture(t);
  const words = f.grant(23);
  f.submit(words, { agent_id: "worker" });
  f.user(words);
  f.refused(23);
  for (const extra of [
    { isMeta: true },
    { isSidechain: true },
    { sessionId: "different-session" },
    { promptSource: "system", origin: { kind: "task-notification" } },
  ]) {
    f.reply();
    f.submit(words);
    f.user(words, extra);
    f.refused(23);
  }
  f.reply();
  f.submit(words);
  f.append({
    type: "attachment",
    attachment: {
      type: "queued_command",
      commandMode: "task-notification",
      prompt: words,
    },
  });
  f.refused(23);
});

test("WO-318 planning cap rejects a different occurrence or file", (t) => {
  const f = claudePlanningFixture(t);
  const words = f.grant(23);
  f.submit(words);
  f.user(f.grant(24));
  f.user(words);
  f.refused(23);
  f.reply();
  f.submit(words);
  const old = f.transcript + ".old";
  renameSync(f.transcript, old);
  writeFileSync(f.transcript, readFileSync(old));
  f.user(words);
  f.refused(23);
});

test("WO-318 planning cap Codex attribution", (t) => {
  const f = planningFixture(t);
  const hook = harnessInstallation().files.find(
    (file) => file.path === ".codex/hooks/continuation.mjs",
  );
  write(f.root, hook.path, hook.contents);
  const prompt = "I approve a worker cap of 25 for " + f.branch + ".";
  write(f.root, "docs/intake/fixture.txt", prompt);
  const submit = (extra) => {
    const r = spawnSync(process.execPath, [hook.path], {
      cwd: f.root,
      env: f.env,
      input: JSON.stringify({
        hook_event_name: "UserPromptSubmit",
        session_id: f.env.CODEX_THREAD_ID,
        cwd: f.root,
        prompt,
        ...extra,
      }),
      encoding: "utf8",
    });
    assert.equal(r.status, 0, r.stderr);
  };
  submit({ subagent: true });
  f.accept(25, /host-attributed owner message/);
  submit({});
  f.accept(25);
  assert.equal(f.usage().cap, 25);
  assert.equal(readFileSync(f.log(), "utf8").includes(prompt), false);
});

test("WO-318 planning cap cutoff", (t) => {
  const cutoff = new Date(Date.now() + 3600000).toISOString();
  const f = planningFixture(t, ["--cutoff", cutoff]);
  assert.equal(
    f.rows().find((row) => row.type === "PlanningDispatchStarted").cutoff,
    cutoff,
  );
  f.prompt(f.grant(23));
  f.accept(23);
  assert.equal(f.usage().cap, 23);
  const old = f
    .rows()
    .map((row) =>
      row.type === "PlanningDispatchStarted"
        ? { ...row, cutoff: "2000-01-01T00:00:00.000Z" }
        : row,
    );
  writeFileSync(
    f.log(),
    old.map((row) => JSON.stringify(row)).join("\n") + "\n",
  );
  assert.equal(f.usage().cap, 20, "expired grant");
  f.resume(/planning dispatch ended/);
  commit(f.root, "expired pass");
  f.git("switch", "-q", "main");
  f.plan(["start", "later"]);
  assert.equal(f.usage().cap, 20, "same session, new dispatch");
  assert.notEqual(
    f.rows().findLast((row) => row.type === "PlanningDispatchStarted")
      .phaseBoundary,
    old.find((row) => row.type === "PlanningDispatchStarted").phaseBoundary,
  );
});

test("WO-318 planning cap publication", (t) => checkPublication(t));
test("WO-318 planning cap publication after a torn append", (t) =>
  checkPublication(t, "torn"));
test("WO-318 planning cap publication after a missing newline", (t) =>
  checkPublication(t, "unterminated"));

function checkPublication(t, tail) {
  const f = planningFixture(t);
  const url = "https://github.invalid/dotln-fixture/launchpad.git";
  const forge = installLaunchpadForge(f.parent, f.env, url);
  write(
    f.root,
    "scripts/refute-plan.mjs",
    readFileSync(join(source, "scripts/refute-plan.mjs")),
  );
  f.git("remote", "add", "origin", url);
  write(f.root, "docs/control/local/terms.txt", "");
  write(f.parent, "body.md", "## The pass\n\nReview the planning fixture.\n");
  commit(f.root, "pass");
  f.prompt(f.grant(23));
  f.accept(23);
  const publish = [
    "node",
    "scripts/refute-plan.mjs",
    "publish",
    "--title",
    ":memo: Plan the fixture pass",
    "--body-file",
    join(f.parent, "body.md"),
  ];
  forge.script({ createFails: true });
  f.call(publish, /no pull request was opened/);
  assert.equal(f.usage().cap, 23, "failed publish keeps grant");
  f.resume();
  const session = f.env.CODEX_THREAD_ID;
  if (tail === "torn") {
    appendFileSync(f.log(), "{torn");
    assert.equal(f.usage().cap, 20, "a damaged journal grants nothing");
    f.resume(/incomplete planning journal/);
  } else if (tail === "unterminated") {
    const original = readFileSync(f.log(), "utf8");
    assert.ok(original.endsWith("\n"));
    writeFileSync(f.log(), original.slice(0, -1));
    assert.equal(f.usage().cap, 23, "the last grant is still readable");
    // A terminal publish has no session hook to append another row first.
    delete f.env.CODEX_THREAD_ID;
  }
  forge.script({});
  f.call(publish);
  f.env.CODEX_THREAD_ID = session;
  const completed = f
    .rows()
    .find((row) => row.type === "PlanningDispatchPublished");
  assert.ok(completed, "successful publication has a scoped result row");
  assert.equal(completed.branch, f.branch);
  assert.equal(completed.commit, f.git("rev-parse", "HEAD"));
  f.resume(/planning dispatch ended/);
  assert.equal(f.usage().cap, 20);
}

test("WO-318 planning cap command remedies", (t) => {
  const f = planningFixture(t);
  f.env.CODEX_THREAD_ID = f.session;
  beginHarnessSessionOnce(f.root, f.session, "reviewer");
  f.prompt(f.grant(23));
  f.accept(
    23,
    /accept-overrun subagentCap --planning.*attached planner session/,
  );
  f.plan(["cancel", "fixture"], /plan cancel.*attached planner session/);
  f.resume(/plan start .*--resume.*fresh planner session/);
  assert.deepEqual(
    f
      .rows()
      .filter(
        (row) =>
          row.type === "DispatchBoundAccepted" ||
          row.type === "PlanningDispatchCancelled",
      ),
    [],
  );
});

test("WO-318 planning cap attached reads use only the original journal", (t) => {
  const f = planningFixture(t);
  f.reenter();
  // Scanning this unrelated journal would trip the regular-file check.
  symlinkSync(f.log(), f.log("unrelated"));
  assert.equal(f.usage().cap, 23);
  assert.equal(f.admit("use-21").usage.count, 21);
  assert.equal(f.usage().count, 21);
});

test("WO-318 planning cap re-entry checks all origins", (t) => {
  const f = planningFixture(t);
  const opening = f
    .rows()
    .find((row) => row.type === "PlanningDispatchStarted");
  writeFileSync(
    f.log("conflict"),
    JSON.stringify({
      ...opening,
      sessionKey: sha("conflict"),
      phaseBoundary: "planning:conflict",
    }) + "\n",
  );
  f.env.CODEX_THREAD_ID = f.session;
  f.resume(/ambiguous planning dispatch/);
  assert.equal(f.usage().cap, 20);
});

test("WO-318 planning cap overlapping recordings", async (t) => {
  const f = planningFixture(t);
  f.call(
    [
      "npm",
      "run",
      "resume",
      "--silent",
      "--",
      "accept-overrun",
      "subagentCap",
      "--planning",
      "--ceiling",
      "23",
    ],
    /usage: npm run resume -- accept-overrun subagentCap --planning/,
  );
  f.prompt(f.grant(23) + " Please finish the remaining review.");
  const [command, ...args] = f.acceptArgs(23);
  const record = () =>
    new Promise((resolve) =>
      execFile(
        command,
        args,
        { cwd: f.root, env: f.env },
        (error, stdout, stderr) => resolve({ error, stdout, stderr }),
      ),
    );
  const replies = await Promise.all([record(), record()]);
  assert.equal(
    f.rows().filter((row) => row.type === "DispatchBoundAccepted").length,
    1,
    "one concurrent recording",
  );
  for (const { error, stdout, stderr } of replies) {
    assert.equal(error, null, stderr);
    assert.match(stdout, /Recorded|Already recorded/);
  }
  assert.match(f.accept(23), /Already recorded/);
  f.prompt(f.grant(25) + " Actually, use 22 workers.");
  f.accept(25, /host-attributed owner message/);
  f.prompt("For this planning pass, I approve unlimited worker uses.");
  f.accept("unlimited");
  assert.equal(f.usage().cap, null);
});

test("WO-318 planning cap live writer", (t) => {
  const f = planningFixture(t);
  f.prompt(f.grant(23));
  f.accept(23);
  const first = f.env.CODEX_THREAD_ID;
  seedHarnessWriter(f.root, {
    actorId: sha(first),
    worktree: f.root,
    owner: { pid: process.pid, source: "parent" },
    reservedAt: new Date().toISOString(),
  });
  f.env.CODEX_THREAD_ID = f.session;
  f.resume(/writer --show/);
  assert.equal(
    f.rows().some((row) => row.type === "PlanningDispatchResumed"),
    false,
  );
  assert.equal(f.usage().cap, 20);
  f.env.CODEX_THREAD_ID = first;
  assert.equal(f.usage().cap, 23);
});

test("WO-318 planning cap durable opening", (t) => {
  const f = planningFixture(t);
  const stateFile = f.log().slice(0, -1);
  const state = JSON.parse(readFileSync(stateFile, "utf8"));
  // A branch switch completed, but the opening command never wrote the
  // matching binding into its session snapshot.
  delete state.boundDispatch.planning;
  writeFileSync(stateFile, JSON.stringify(state));
  f.resume();
  f.reenter();
  const original = JSON.parse(readFileSync(stateFile, "utf8"));
  bindDispatchBound(f.root, original, "executor", "resume: next", "WO-999");
  original.role = "executor";
  writeFileSync(stateFile, JSON.stringify(original));
  assert.equal(f.usage().count, 20);
  assert.equal(f.usage().cap, 23);
  f.resume();
  const opening = f
    .rows()
    .find((row) => row.type === "PlanningDispatchStarted");
  appendFileSync(
    f.log(),
    JSON.stringify({ ...opening, phaseBoundary: "planning:conflict" }) + "\n",
  );
  assert.equal(f.usage().cap, 20, "ambiguous dispatch");
  f.resume(/ambiguous planning dispatch/);
});

test("WO-318 planning cap retry before the switch", (t) => {
  const f = planningFixture(t);
  f.plan(["cancel", "fixture"]);
  commit(f.root, "finished pass");
  f.git("switch", "-q", "main");
  const opening = f
    .rows()
    .find((row) => row.type === "PlanningDispatchStarted");
  const branch = f.branch.replace(/-fixture$/u, "-retry");
  const phaseBoundary = "planning:interrupted";
  appendFileSync(
    f.log(),
    JSON.stringify({ ...opening, branch, phaseBoundary }) + "\n",
  );
  f.env.CODEX_THREAD_ID = f.session;
  f.plan(["start", "retry"]);
  assert.equal(f.git("branch", "--show-current"), branch);
  const last = f.rows().at(-1);
  assert.equal(last.type, "PlanningDispatchCancelled");
  assert.equal(last.phaseBoundary, phaseBoundary);
  f.plan(["start", "retry", "--resume"]);
  f.prompt(f.grant(23));
  f.accept(23);
  assert.equal(f.usage().cap, 23);
  commit(f.root, "open pass");
  f.git("switch", "-q", "main");
  f.plan(["start", "retry"], /planning dispatch already open/);
  f.git("switch", "-q", branch);
  assert.equal(f.usage().cap, 23);
});

test("WO-318 planning cap interrupted switch", (t) => {
  const f = planningFixture(t);
  f.plan(["cancel", "fixture"]);
  commit(f.root, "finished pass");
  f.git("switch", "-q", "main");
  // End the opening process immediately after its switch, before it can
  // attach the session or run any finally handlers.
  write(
    f.parent,
    "interrupt.mjs",
    `
 import {startPlanning} from "./launchpad/cli/lib/dispatch-bound.mjs";
 import {runGit} from "./launchpad/cli/lib/git.mjs";
 const root=process.cwd(),branch="planning/2030-01-02-interrupted";
 await startPlanning(root,branch,{},()=>{
   runGit(root,["switch","-c",branch]);
   process.exit(17);
 });
 `,
  );
  f.env.CODEX_THREAD_ID = "interrupted";
  const out = spawnSync(process.execPath, [join(f.parent, "interrupt.mjs")], {
    cwd: f.root,
    encoding: "utf8",
    env: f.env,
  });
  assert.equal(out.status, 17, out.stderr);
  f.env.CODEX_THREAD_ID = "replacement";
  assert.match(
    f.plan(["start", "interrupted", "--resume"]),
    /"resumed":\s*true/,
  );
  f.prompt(f.grant(23));
  f.accept(23);
  assert.equal(f.usage().cap, 23);
});

test("WO-318 planning cap qualified directions", (t) => {
  const f = planningFixture(t);
  for (const tail of [
    "Please proceed with that authorization contingent on verification passing.",
    "Please proceed with the previous limit. Read my approval above as withdrawn.",
    "Continue with a ceiling of twenty.",
    "Please proceed with at most twenty.",
  ]) {
    f.prompt(f.grant(23) + " " + tail);
    f.accept(23, /host-attributed owner message/);
  }
  assert.equal(
    f.rows().filter((row) => row.type === "DispatchBoundAccepted").length,
    0,
  );
  f.prompt(f.grant(23) + " Please finish reviewing criteria 1 and 2.");
  f.accept(23);
  assert.equal(f.usage().cap, 23);
  f.prompt(f.grant(24) + " Please review the revised plan.");
  f.accept(24);
  assert.equal(f.usage().cap, 24);
});
