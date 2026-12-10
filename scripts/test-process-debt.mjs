import {
  excludeFixtureOwnership,
  createFixtureRoot,
  removeTemporaryPath as rmSync,
} from "./lib/temporary-roots.mjs";
import { copyFixtureFiles } from "./lib/fixture-inputs.mjs";
import { execGit, runGit, runGitPathList } from "./lib/git.mjs";
import {
  write,
  json,
  write as writeFixture,
  sha256Hex as digest,
} from "./lib/helpers.mjs";
import "./test-fixture-temporary.mjs";
import "./test-codex-session.mjs";
import "./test-helper-reuse.mjs";
import "./test-gate-followups.mjs";
import test from "node:test";
import {
  fnv1a64,
  operatorWordsRule,
  workerNoPrintRules,
} from "../packages/compiler/dist/src/index.js";
import {
  currentHarnessSessionReport,
  harnessRuntimeCause,
  refreshHarnessRuntime,
  reportHarnessRuntime,
} from "./lib/harness-runtime.mjs";
import assert from "node:assert/strict";
import { declaredCriteria } from "./lib/handoff-ledger.mjs";
import { execFileSync, spawn } from "node:child_process";
import { observedSpawnSync as spawnSync } from "../packages/skeleton/src/gate-deadlines.mjs";
import { createHash } from "node:crypto";
import {
  copyFileSync,
  cpSync,
  chmodSync,
  existsSync,
  linkSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  symlinkSync,
  statSync,
  writeFileSync,
} from "node:fs";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import {
  sourceNodes,
  sourceSyntax,
  sourceTrees,
} from "../packages/skeleton/src/source-reading.mjs";
import {
  archiveDirectory,
  writeThreeTreeRecord,
} from "./test-gate-record-fixture.mjs";
import {
  meterInputDigest,
  meterNow,
  meterReadings,
  writeMeterBudgets,
  writeMeterRoot,
} from "./test-meter-fixture.mjs";
import {
  activeGateRuns,
  beginGateRun,
  gateTreeHash,
  gateCodeIdentity,
  findGateCheck,
  readGateChecks,
  recordGateChecks,
  requireGateChecks,
  gateCacheRows,
} from "./lib/gate-evidence.mjs";
import {
  reconcileIntake,
  reconcileWorktreeMaterial,
  renderIntakeReconciliation,
  scratchMaterial,
  verifyPreservedMaterial,
} from "./lib/intake-reconciliation.mjs";
import {
  classifyIgnoredMaterial,
  describeIgnoredMaterial,
  inspectNestedRepository,
} from "./lib/paths.mjs";
import {
  budgetVerdict,
  measureColdStarts,
  readBudgets,
  requireBudgets,
  dispatchKinds,
} from "./lib/process-budget.mjs";
import {
  collectMeta,
  reconcileCost,
  renderMeta,
  renderMetaTable,
  codeDiffBytes,
  readDecisions,
  writeDecisionsIndex,
  inheritedLedgerDuty,
  trapRows,
  operatorDirections,
  operatorStep,
  OPERATOR_STEPS,
  metaHealth,
  meterGateRow,
  planCostTable,
  planCostText,
  writeOrderSnapshot,
  recoveredUsageSnapshot,
  usageTotals,
  SNAPSHOT_BYTES,
} from "./lib/meta.mjs";
import { requireLifecycleEvidence } from "./lib/lifecycle-evidence.mjs";
import {
  inventoryMaterial,
  parseMaterialFlags,
  removeScratchRepositories,
} from "./lib/worktree-material.mjs";
import { installBeaconFixture } from "./test-beacon-fixture.mjs";
import { prepareHarnessEvidence } from "./lib/evidence-preparation.mjs";
import { main as workOrders } from "./work-orders.mjs";
import { probeHarness, discoverHarness } from "./discover.mjs";
import {
  collectSessionUsage,
  currentCopilotSession,
  renderCopilotSession,
  requireMeasuredUsage,
  recordUsageObservation,
  usageObservation,
  usageSessionKey,
  usageRecordIdentity,
} from "../packages/skeleton/src/usage-observation.mjs";
import {
  harnessInstallation,
  emitHarness,
  checkHarness,
} from "./lib/harness.mjs";
import {
  beginHarnessSession,
  observeHarnessSession,
  measureHarnessUsage,
  harnessOutputObligations,
  dispatchAdmissionPolicy,
  evaluateHarnessHook,
  harnessWriterView,
  releaseHarnessWriter,
  reserveCodexDispatchWriter,
  seedHarnessWriter,
  permissionEffect,
  observeHarnessDelivery,
  readHarnessOutput,
  runHarnessEvidence,
  observeSessionHarnessVersion,
} from "../packages/skeleton/dist/src/harness-host.js";
import { feedbackBoundary } from "../packages/skeleton/dist/src/feedback-boundary.js";
import {
  compileFeedbackUnits,
  hasAiAttribution,
} from "../packages/compiler/dist/src/feedback.js";
import {
  invocationEffects,
  shellInvocations,
  shellWritePaths,
  commitMessageInputs,
} from "../packages/skeleton/dist/src/harness-command.js";
import { atomicBuild, publishBuildTree } from "./build.mjs";
import { bootstrapWorktree } from "./bootstrap.mjs";
import {
  FOLLOWUPS,
  collectFollowupSources,
  syncFollowups,
  readFollowups,
  planningFollowups,
  disposeFollowup,
  disposeFollowups,
  followupStatus,
  requirePlanningHandoffs,
} from "./lib/planning-followups.mjs";
import { HOME_DIRECTORY, privatePathLines } from "./lib/private-paths.mjs";
import {
  applyAdjacentCommand,
  readAdjacentQueue,
} from "./lib/adjacent-queue.mjs";
import { main as planMain } from "./refute-plan.mjs";
import {
  appendObservation,
  observeTypedCorrection,
  renderDailyUse,
  scanMessage,
} from "../packages/skeleton/dist/src/observed-facts.js";
// plan start applies the owned-root prune. A fixture's prune stays within its
// own repository, as the gate scopes its product children, so no run of this
// suite, whatever scope it inherits, removes the host's temporary roots.
process.env.DOTLN_PRUNE_SCOPE = "repository";
const source = resolve(import.meta.dirname, "..");

test("WO-141 meter counts journal events under their original order and phase", async (t) => {
  const root = repo(t);
  const key = createHash("sha256").update("correction-fixture").digest("hex");
  const scope = {
    sessionKey: key,
    workOrder: "WO-999",
    phase: "implementation",
  };
  // Mutable current state has moved on; immutable event attribution wins.
  write(
    root,
    `docs/control/local/harness/${key}.json`,
    json({ workOrder: "WO-998" }),
  );
  observeTypedCorrection(root, scope, "correction: anti-oscillation");
  observeTypedCorrection(
    root,
    { ...scope, phase: "verification" },
    "correction: accuracy over sycophancy",
  );
  scanMessage(
    root,
    scope,
    "roughly 10 minutes ago",
    "final",
    "2026-09-17T14:32:00.000Z",
  );
  appendObservation(
    root,
    { ...scope, workOrder: "WO-998" },
    { typedEvent: "OperatorCorrectionReceived", eventId: "correction:other" },
  );
  const meta = await collectMeta(root);
  const order = meta.orders.find((row) => row.workOrder === "WO-999");
  assert.equal(order.metrics.operatorCorrections, 3);
  assert.deepEqual(order.corrections.byPhase, {
    implementation: 2,
    verification: 1,
  });
  const trap = meta.traps.find(
    (row) => row.id === "shifting-the-burden-to-the-intervenor",
  );
  assert.equal(
    trap.corrections.find((row) => row.workOrder === "WO-999").byUnit[
      "anti-oscillation"
    ],
    1,
  );
});
test("WO-141 meter retains only journal-derived historical correction counts", async (t) => {
  const root = repo(t);
  const workOrder = "WO-999";
  const corrections = {
    total: 3,
    byPhase: { implementation: 2, verification: 1 },
    byUnit: { "anti-oscillation": 1, unnamed: 2 },
    byPhaseAndUnit: {
      implementation: { "anti-oscillation": 1, unnamed: 1 },
      verification: { unnamed: 1 },
    },
    source: "session-journal",
  };
  write(
    root,
    `docs/evidence/${workOrder}/meta.json`,
    json({
      orders: [{ workOrder, metrics: { operatorCorrections: 3 }, corrections }],
    }),
  );
  const retained = (await collectMeta(root)).orders.find(
    (row) => row.workOrder === workOrder,
  );
  assert.equal(retained.metrics.operatorCorrections, 3);
  assert.deepEqual(retained.corrections, corrections);
  write(
    root,
    `docs/evidence/${workOrder}/meta.json`,
    json({
      orders: [{ workOrder, metrics: { operatorCorrections: 9 } }],
    }),
  );
  const legacy = (await collectMeta(root)).orders.find(
    (row) => row.workOrder === workOrder,
  );
  // A count computed from no journal is unavailable, not zero (WO-170).
  assert.equal(legacy.metrics.operatorCorrections, null);
  assert.equal(legacy.corrections.source, "unavailable");
});

function closeFixtureOrder(root, workOrder = "WO-999", extra = []) {
  const segment = join(root, `docs/control/orders/${workOrder}.jsonl`);
  writeFileSync(
    segment,
    readFileSync(segment, "utf8") +
      [
        { type: "ImplementationReady" },
        { type: "VerificationRequested", verificationId: "VER-001" },
        {
          type: "VerificationCompleted",
          verificationId: "VER-001",
          verdict: "pass",
        },
        { type: "FinalReviewRequested", finalReviewId: "FINAL-001" },
        {
          type: "FinalReviewCompleted",
          finalReviewId: "FINAL-001",
          verdict: "pass",
        },
        ...extra,
      ]
        .map((event) =>
          JSON.stringify({
            schemaVersion: 1,
            workOrderId: workOrder,
            ...event,
          }),
        )
        .join("\n") +
      "\n",
  );
}
function writeJournal(root, session, rows) {
  const key = createHash("sha256").update(session).digest("hex");
  write(
    root,
    `docs/control/local/harness/${key}.jsonl`,
    rows.map((row) => JSON.stringify(row)).join("\n") + "\n",
  );
}
function usageRow(workOrder, role, startedAt, totalTokens) {
  return {
    workOrder,
    role,
    startedAt,
    durationMs: 1000,
    observation: {
      source: "claude-transcript-message-usage",
      scope: "dispatch",
      observedAt: startedAt,
      usage: {
        inputTokens: null,
        cachedInputTokens: null,
        cacheWriteInputTokens: null,
        outputTokens: null,
        reasoningOutputTokens: null,
        totalTokens,
        costUsd: null,
      },
      activity: { stepCount: 3, commandsRun: 2, source: "fixture" },
    },
    recordedAt: startedAt,
  };
}
const jsonLines = (rows) =>
  rows.map((row) => JSON.stringify(row)).join("\n") + "\n";
// The lifecycle steps the direction reader adds, zero unless named (WO-172).
const lifecycleSteps = (counts = {}) => ({
  resumeCorrection: 0,
  resumeDirection: 0,
  resumeScopeExpansion: 0,
  resumeOverride: 0,
  resumeTakeover: 0,
  resumeAnswer: 0,
  ...counts,
});
const directionSource =
  "committed decision dispatches (control prefixes, legacy operator labels and the operator step a lifecycle dispatch names) and control events";
const metaRow = async (root, workOrder = "WO-999") =>
  (await collectMeta(root)).orders.find((row) => row.workOrder === workOrder);

test("WO-170 a closed order's snapshot stands for its journals, and with neither they read unavailable", async (t) => {
  const root = repo(t);
  const workOrder = "WO-999";
  closeFixtureOrder(root);
  // After the close a checkout holds at most a later session's journal of the
  // order (release close on main); it is not the order's record.
  writeJournal(root, "release-close", [
    { workOrder, role: "release-close", event: "PreToolUse", refused: true },
    { workOrder, event: "Stop", finished: false },
    {
      workOrder,
      typedEvent: "OperatorCorrectionReceived",
      eventId: "correction:0",
      phase: "release-close",
    },
    { workOrder, event: "PostToolUse", toolStep: true, commandRun: true },
  ]);
  // Main's own usage file holds the release-close dispatch (2 commands, 3
  // steps); that session's activity is not the order's commands either.
  const releaseClose = usageRow(
    workOrder,
    "release-close",
    "2026-09-27T13:00:00.000Z",
    7,
  );
  write(
    root,
    "docs/control/local/process/usage.jsonl",
    jsonLines([releaseClose]),
  );
  const journalKeys = [
    "guardRefusals",
    "stopRefusals",
    "operatorCorrections",
    "commandsRun",
    "stepCount",
    "bytesReadIntoContext",
    "hookRuns",
    "authorshipSnapshots",
  ];
  const unobserved = await metaRow(root);
  assert.equal(unobserved.phase, "closed");
  for (const key of journalKeys)
    assert.equal(unobserved.metrics[key], null, key);
  assert.equal(unobserved.corrections.source, "unavailable");
  assert.equal(unobserved.source.journals, "unavailable");
  assert.equal(unobserved.metrics.operatorDirections, 0);
  assert.equal(unobserved.metrics.tokens, 7);
  assert.equal(
    unobserved.dispatches.find((row) => row.role === "release-close")
      .commandsRun,
    null,
  );
  // Every closed order's directions come from committed files, in or out of
  // the meter's five-order window.
  assert.deepEqual(
    (await collectMeta(root)).closedDirections.map((row) => [
      row.workOrder,
      row.total,
    ]),
    [["WO-999", 0]],
  );
  assert.match(
    renderMeta(await collectMeta(root)),
    /^Operator directions per closed order \(committed decisions and control events\): WO-999 0\.$/m,
  );
  const table = renderMetaTable(await collectMeta(root), {
    workOrderId: "WO-999",
  });
  assert.match(
    table,
    /^\| WO-999\/release-close \|.*\| unknown \| unknown \| 0 \| 0 \|$/m,
  );
  assert.ok(
    !table
      .split("\n")
      .some((line) => line.startsWith("|") && line.includes("unavailable")),
  );
  assert.match(
    renderMeta(await collectMeta(root)),
    /^WO-999 journal corrections: unavailable; .*; unavailable\.$/m,
  );
  const corrections = {
    total: 2,
    byPhase: { implementation: 2 },
    byUnit: { unnamed: 2 },
    byPhaseAndUnit: { implementation: { unnamed: 2 } },
    source: "session-journal",
  };
  const held = {
    guardRefusals: 3,
    stopRefusals: 1,
    operatorCorrections: 2,
    commandsRun: 41,
    stepCount: 57,
    bytesReadIntoContext: 90210,
    hookRuns: 12,
    authorshipSnapshots: 4,
  };
  write(
    root,
    `docs/evidence/${workOrder}/meta.json`,
    json({
      schemaVersion: 1,
      kind: "order-meter-snapshot",
      observedAt: "2026-09-27T12:00:00.000Z",
      orders: [
        {
          workOrder,
          metrics: { ...held, readObligationBytes: 1234, tokens: 999 },
          corrections,
          usageByRole: {
            executor: {
              dispatches: 1,
              totalTokens: 500,
              costUsd: null,
              commandsRun: 40,
              stepCount: 50,
              durationMs: 1000,
            },
          },
          dispatches: [
            {
              role: "executor",
              bytesReadIntoContext: 90210,
              commandsRun: 41,
              stepCount: 57,
              hookRuns: 12,
            },
          ],
        },
      ],
    }),
  );
  const order = await metaRow(root);
  assert.deepEqual(
    Object.fromEntries(journalKeys.map((key) => [key, order.metrics[key]])),
    held,
  );
  assert.equal(order.metrics.readObligationBytes, 1234);
  assert.deepEqual(order.corrections, corrections);
  assert.equal(
    order.source.journals,
    "order snapshot docs/evidence/WO-999/meta.json (cutoff 2026-09-27T12:00:00.000Z)",
  );
  const executor = order.dispatches.find((row) => row.role === "executor");
  assert.equal(executor.bytesReadIntoContext, 90210);
  assert.equal(executor.commandsRun, 41);
  assert.equal(executor.hookRuns, 12);
  assert.equal(executor.observedTokens, 500);
  // Usage by role outranks the snapshot's own order total: its roles plus
  // this checkout's release-close dispatch.
  assert.equal(order.metrics.tokens, 507);
  assert.equal(
    order.dispatches.find((row) => row.role === "release-close").commandsRun,
    null,
  );
  // One unknown dispatch keeps the total unknown; the snapshot's order total
  // is never the fallback once usage is read per role.
  write(
    root,
    "docs/control/local/process/usage.jsonl",
    jsonLines([
      {
        ...releaseClose,
        observation: {
          ...releaseClose.observation,
          usage: { ...releaseClose.observation.usage, totalTokens: null },
        },
      },
    ]),
  );
  assert.equal((await metaRow(root)).metrics.tokens, null);
  // An earlier whole-meter row of a closed order (WO-043, WO-049, WO-126)
  // keeps its journal values; its corrections were never journal counts.
  write(
    root,
    `docs/evidence/${workOrder}/meta.json`,
    json({
      observedAt: "2026-09-11T00:00:00.000Z",
      orders: [
        {
          workOrder,
          metrics: {
            operatorCorrections: 9,
            guardRefusals: 11,
            stopRefusals: 2,
            bytesReadIntoContext: 999,
            commandsRun: 5,
            stepCount: 6,
            gateMs: 70,
          },
          dispatches: [{ role: "verifier", bytesReadIntoContext: 321 }],
        },
      ],
    }),
  );
  const legacy = await metaRow(root);
  assert.deepEqual(
    [
      legacy.metrics.guardRefusals,
      legacy.metrics.stopRefusals,
      legacy.metrics.bytesReadIntoContext,
      legacy.metrics.commandsRun,
      legacy.metrics.stepCount,
      legacy.metrics.operatorCorrections,
    ],
    [11, 2, 999, 5, 6, null],
  );
  assert.equal(
    legacy.dispatches.find((row) => row.role === "verifier")
      .bytesReadIntoContext,
    321,
  );
  assert.equal(
    legacy.source.journals,
    "earlier whole-meter row docs/evidence/WO-999/meta.json (cutoff 2026-09-11T00:00:00.000Z); its corrections are not journal counts",
  );
  assert.deepEqual(
    (await collectMeta(root)).costReconciliation[0].historicalMetrics.metrics
      .gateMs,
    70,
  );
  // A recovered snapshot holds usage totals only: no historical metrics, and
  // the reconciliation line stays unknown.
  write(
    root,
    `docs/evidence/${workOrder}/meta.json`,
    json({
      observedAt: "2026-09-27T20:55:52.554Z",
      orders: [{ workOrder, usageByRole: {} }],
      usageCopies: [],
    }),
  );
  const recovered = await collectMeta(root);
  assert.equal(recovered.costReconciliation[0].historicalMetrics, null);
  assert.match(
    renderMeta(recovered),
    /^WO-999: promised removal: .*; observed: unknown; outcome unknown$/m,
  );
  // This checkout cannot refresh a closed snapshot. Explicit retained-usage
  // refresh needs a linked checkout with registered main.
  const snapshotFile = join(root, `docs/evidence/${workOrder}/meta.json`);
  const snapshotBefore = readFileSync(snapshotFile, "utf8");
  assert.deepEqual(writeOrderSnapshot(root, recovered, workOrder), {
    path: "docs/evidence/WO-999/meta.json",
    written: false,
    reason:
      "WO-999 is closed; refresh retained usage from a linked worktree with registered main using npm run meta -- --write docs/evidence/WO-999/meta.json",
  });
  assert.equal(readFileSync(snapshotFile, "utf8"), snapshotBefore);
});

test("WO-276 criteria J5 and J6: beside a role's total the meter holds uncached input, cache read, cache write and output, each by its host's own meaning and null where none was reported, so that a Claude row and a Codex row with the same counters each sum to that host's total; and the usage report gives tokens by class for each order and each local calendar day, an observation counted on the day it was observed, with an estimate from the instance's declared prices marked as one and unknown where the model that ran has no price", async (t) => {
  const {
    USAGE_CLASSES,
    estimateUsd,
    localDay,
    renderUsageReading,
    usageClasses,
    usageIncrements,
    usageReading,
  } = await import("./lib/usage-reading.mjs");
  const { attestedSessionModels } = await import("./lib/meta.mjs");
  const { WORKER_PRICE_CLASSES } = await import("./lib/config.mjs");
  // The classes a price is declared for are the classes the reading gives.
  assert.deepEqual([...WORKER_PRICE_CLASSES], [...USAGE_CLASSES]);
  // The same counters as each host reports them, read by the usage module
  // for its total and by the reading for the classes.
  const claude = usageObservation([
    {
      type: "result",
      subtype: "success",
      usage: {
        input_tokens: 1000,
        cache_read_input_tokens: 400,
        cache_creation_input_tokens: 50,
        output_tokens: 200,
      },
    },
  ]);
  const codex = usageObservation([
    {
      type: "turn.completed",
      usage: {
        input_tokens: 1000,
        cached_input_tokens: 400,
        output_tokens: 200,
      },
    },
  ]);
  assert.deepEqual(
    [claude.source, codex.source],
    ["claude-result-envelope", "codex-result-envelope"],
  );
  const classesOf = (observation) =>
    usageClasses(observation.usage, observation.source);
  assert.deepEqual(classesOf(claude), {
    uncachedInput: 1000,
    cacheRead: 400,
    cacheWrite: 50,
    output: 200,
  });
  // A Codex count of input holds its cached part, and it reports no cache
  // write: that class is null, never zero.
  assert.deepEqual(classesOf(codex), {
    uncachedInput: 600,
    cacheRead: 400,
    cacheWrite: null,
    output: 200,
  });
  for (const observation of [claude, codex])
    assert.equal(
      Object.values(classesOf(observation)).reduce(
        (sum, value) => sum + (value ?? 0),
        0,
      ),
      observation.usage.totalTokens,
      observation.source,
    );
  assert.notEqual(claude.usage.totalTokens, codex.usage.totalTokens);
  // A Codex count that reports no cached part cannot be split: its input
  // holds the cached tokens, so the uncached class is unknown and never
  // the whole input (rolling review 40).
  assert.deepEqual(
    usageClasses(
      { inputTokens: 100, outputTokens: 20, totalTokens: 120 },
      codex.source,
    ),
    { uncachedInput: null, cacheRead: null, cacheWrite: null, output: 20 },
  );
  // A source whose counters this reading cannot place gives no class.
  assert.deepEqual(usageClasses(claude.usage, "copilot-result-shutdown"), {
    uncachedInput: null,
    cacheRead: null,
    cacheWrite: null,
    output: null,
  });
  // The meter: the four beside each role's total, from this checkout's rows.
  const root = repo(t);
  const workOrder = "WO-999";
  const row = (role, observation, observedAt) => ({
    workOrder,
    role,
    startedAt: observedAt,
    durationMs: 1000,
    sessionKey: `session ${role} ${observedAt}`,
    observation: { ...observation, scope: "dispatch", observedAt },
    recordedAt: observedAt,
  });
  const scoped = (entry, scope) => ({
    ...entry,
    observation: { ...entry.observation, scope },
  });
  // Half past three in the morning, UTC, is the evening before in New York.
  const rows = [
    row("executor", claude, "2026-11-10T03:30:00.000Z"),
    row("executor", claude, "2026-11-10T15:00:00.000Z"),
    row("verifier", codex, "2026-11-11T15:00:00.000Z"),
    // A Copilot session's count is of the whole session, as its producer
    // marks it: no count of the dispatch.
    scoped(
      row(
        "reviewer",
        { ...claude, source: "copilot-result-shutdown" },
        "2026-11-11T16:00:00.000Z",
      ),
      "session-cumulative",
    ),
  ];
  write(root, "docs/control/local/process/usage.jsonl", jsonLines(rows));
  const order = await metaRow(root);
  const held = (role) =>
    Object.fromEntries(
      [
        "totalTokens",
        "uncachedInputTokens",
        "cacheReadTokens",
        "cacheWriteTokens",
        "outputTokens",
      ].map((key) => [key, order.usageByRole[role][key]]),
    );
  assert.deepEqual(held("executor"), {
    totalTokens: 3300,
    uncachedInputTokens: 2000,
    cacheReadTokens: 800,
    cacheWriteTokens: 100,
    outputTokens: 400,
  });
  assert.deepEqual(held("verifier"), {
    totalTokens: 1200,
    uncachedInputTokens: 600,
    cacheReadTokens: 400,
    cacheWriteTokens: null,
    outputTokens: 200,
  });
  assert.deepEqual(held("reviewer"), {
    totalTokens: null,
    uncachedInputTokens: null,
    cacheReadTokens: null,
    cacheWriteTokens: null,
    outputTokens: null,
  });
  // The order's meta.json, written from those rows, holds the same. A
  // snapshot is written for an order this checkout holds a journal of.
  writeJournal(root, "executor", [
    { workOrder, role: "executor", event: "PreToolUse" },
  ]);
  const snapshot = writeOrderSnapshot(root, await collectMeta(root), workOrder);
  assert.equal(snapshot.written, true, snapshot.reason);
  const written = JSON.parse(readFileSync(join(root, snapshot.path), "utf8"))
    .orders[0].usageByRole;
  assert.equal(written.executor.cacheWriteTokens, 100);
  assert.equal(written.verifier.cacheWriteTokens, null);
  assert.equal(written.verifier.uncachedInputTokens, 600);
  // The model of a session is the one its own events attest: an event is
  // the record of the session of its role that had started most recently
  // when it was recorded. A first run on one model and a repair on another
  // each keep their own; a session none of its role's events falls to, one
  // whose events name two models, and a row a launcher took from a worker's
  // result have none.
  const session = (series, role, startedAt, own = true) => ({
    series,
    role,
    startedAt,
    session: own,
  });
  const attested = (type, recordedAt, model, role) => ({
    type,
    recordedAt,
    actor: { model },
    ...(role ? { recordingSession: { role } } : {}),
  });
  assert.deepEqual(
    [
      ...attestedSessionModels(
        [
          attested(
            "ImplementationReady",
            "2026-11-10T10:00:00.000Z",
            "model-a",
          ),
          attested("RepairCompleted", "2026-11-11T10:00:00.000Z", "model-b"),
          attested(
            "DispatchBoundAccepted",
            "2026-11-11T11:00:00.000Z",
            "model-b",
            "executor",
          ),
          attested(
            "VerificationCompleted",
            "2026-11-10T20:00:00.000Z",
            "model-c",
          ),
          attested(
            "DispatchBoundAccepted",
            "2026-11-10T21:00:00.000Z",
            "model-d",
            "verifier",
          ),
          attested(
            "FinalReviewCompleted",
            "2026-11-12T10:00:00.000Z",
            "unknown",
          ),
          { type: "ImplementationReady", actor: { model: "model-e" } },
          { type: "WorkOrderActivated" },
        ],
        [
          session("first run", "executor", "2026-11-10T01:00:00.000Z"),
          session("repair", "executor", "2026-11-11T01:00:00.000Z"),
          session("later, unattested", "executor", "2026-11-12T01:00:00.000Z"),
          session("two models", "verifier", "2026-11-10T19:00:00.000Z"),
          session("a launch", "verifier", "2026-11-10T19:30:00.000Z", false),
          session("review", "reviewer", "2026-11-12T01:00:00.000Z"),
        ],
      ),
    ],
    [
      ["first run", "model-a"],
      ["repair", "model-b"],
    ],
  );
  // A session measured by one source and, where a collection failed, by
  // none is one session: its model is its own whichever row is asked.
  assert.deepEqual(
    [
      ...attestedSessionModels(
        [
          attested(
            "ImplementationReady",
            "2026-11-10T10:00:00.000Z",
            "model-a",
          ),
        ],
        ["measured", "unavailable"].map((source) => ({
          ...session(
            `one session:${source}`,
            "executor",
            "2026-11-10T01:00:00.000Z",
          ),
          sessionId: "one session",
        })),
      ),
    ],
    [["one session", "model-a"]],
  );
  // Successive observations of one dispatch count it from its start: each
  // is read for what it adds to the one before, in the order recorded.
  const seen = (total, observedAt, counters = {}) => ({
    recordedAt: observedAt,
    observation: {
      source: "claude-result-envelope",
      observedAt,
      usage: {
        inputTokens: total,
        cachedInputTokens: 0,
        cacheWriteInputTokens: 0,
        outputTokens: 0,
        totalTokens: total,
        costUsd: null,
        ...counters,
      },
    },
  });
  const [first, second, third] = [
    "2026-11-10T12:00:00.000Z",
    "2026-11-10T18:00:00.000Z",
    "2026-11-11T12:00:00.000Z",
  ];
  const adds = (observations, figure = (added) => added.totalTokens) =>
    usageIncrements(observations).map(({ added }) => figure(added));
  assert.deepEqual(
    adds([seen(1800, third), seen(1000, first), seen(1500, second)]),
    [1000, 500, 300],
  );
  // One that adds nothing is left out; the only one stands, unknown or not.
  assert.deepEqual(adds([seen(1000, first), seen(1000, second)]), [1000]);
  assert.deepEqual(adds([seen(null, first, { inputTokens: null })]), [null]);
  assert.deepEqual(
    adds([seen(null, first, { inputTokens: null }), seen(700, second)]),
    [700],
  );
  // A figure a later observation does not report adds nothing known, and
  // the last value reported stands as the one before.
  assert.deepEqual(
    adds(
      [
        seen(1000, first, { cacheWriteInputTokens: 50 }),
        seen(1200, second, { cacheWriteInputTokens: null }),
        seen(1300, third, { cacheWriteInputTokens: 80 }),
      ],
      (added) => added.classes.cacheWrite,
    ),
    [50, null, 30],
  );
  // A count that fell: the later observation is taken whole and the
  // earlier ones stay in their days adding nothing, so no day is given
  // less than nothing and the sum is the last observation's count.
  assert.deepEqual(
    adds([seen(1000, first), seen(1500, second), seen(400, third)]),
    [0, 0, 400],
  );
  // No producer counts downward, so a count that fell is marked wherever
  // it is summed, and later observations of that session keep the mark;
  // one that only grew has none.
  assert.deepEqual(
    usageIncrements([
      seen(1000, first),
      seen(400, second),
      seen(900, third),
    ]).map(({ added, fell }) => [added.totalTokens, fell]),
    [
      [0, true],
      [400, true],
      [500, true],
    ],
  );
  // Two recorders of one session may write out of turn: the observations
  // are read in the order they were made, and nothing fell.
  const outOfTurn = (total, observedAt, recordedAt) => ({
    ...seen(total, observedAt),
    recordedAt,
  });
  assert.deepEqual(
    usageIncrements([
      outOfTurn(120, "2026-11-10T10:00:03.000Z", "2026-11-10T10:00:04.000Z"),
      outOfTurn(100, "2026-11-10T10:00:00.000Z", "2026-11-10T10:00:05.000Z"),
    ]).map(({ added, fell }) => [added.totalTokens, fell]),
    [
      [100, false],
      [20, false],
    ],
  );
  // An observation of another scope than the dispatch gives no figure.
  assert.deepEqual(
    usageIncrements([
      {
        ...seen(1000, first),
        observation: {
          ...seen(1000, first).observation,
          scope: "session-cumulative",
        },
      },
    ]).map(({ added }) => [added.totalTokens, added.classes.uncachedInput]),
    [[null, null]],
  );
  assert.ok(
    usageIncrements([seen(1000, first), seen(1500, second)]).every(
      ({ fell }) => !fell,
    ),
  );
  const fallen = usageReading(
    [seen(1000, first), seen(1500, second), seen(400, third)].map((entry) => ({
      ...entry,
      workOrder,
      role: "executor",
      series: "one session",
    })),
    { timeZone: "UTC" },
  );
  // The day the session was first observed keeps its line, adding nothing
  // and saying why; the order's sum is the last count.
  assert.deepEqual(
    fallen.byDay.map(({ day, totalTokens, fell }) => [day, totalTokens, fell]),
    [
      ["2026-11-10", 0, 2],
      ["2026-11-11", 400, 1],
    ],
  );
  assert.deepEqual(
    [fallen.byOrder[0].totalTokens, fallen.byOrder[0].fell],
    [400, 3],
  );
  assert.match(
    renderUsageReading(fallen),
    /^2026-11-10: .*total 0; .*; 2 of its observations are of a session whose count fell between observations: that session is counted from the fall on, and what it used on each day is not known$/mu,
  );
  // A session none of whose observations gave a count of the dispatch
  // keeps each of them on its day: every day it was seen says so.
  const unmeasuredDays = usageReading(
    [first, second, third].map((observedAt) => ({
      ...seen(1000, observedAt),
      observation: {
        ...seen(1000, observedAt).observation,
        source: "copilot-result-shutdown",
        scope: "session-cumulative",
      },
      workOrder,
      role: "reviewer",
      series: "a copilot session",
    })),
    { timeZone: "UTC" },
  );
  assert.deepEqual(
    unmeasuredDays.byDay.map(({ day, totalTokens, unmeasured }) => [
      day,
      totalTokens,
      unmeasured,
    ]),
    [
      ["2026-11-10", null, 2],
      ["2026-11-11", null, 1],
    ],
  );
  assert.equal(unmeasuredDays.byOrder[0].unmeasured, 3);
  // In the reading, rows that share a series are one dispatch: each day
  // holds what its observations added, and the order holds the last count.
  const spanning = usageReading(
    [seen(1000, first), seen(1500, second), seen(1800, third)].map((entry) => ({
      ...entry,
      workOrder,
      role: "executor",
      series: "one session",
    })),
    { timeZone: "UTC" },
  );
  assert.deepEqual(
    spanning.byDay.map(({ day, totalTokens, observations }) => [
      day,
      totalTokens,
      observations,
    ]),
    [
      ["2026-11-10", 1500, 2],
      ["2026-11-11", 300, 1],
    ],
  );
  assert.equal(spanning.byOrder[0].totalTokens, 1800);
  // The reading, with the model each row's role attests. One price is
  // declared; the verifier's model has none.
  const prices = {
    "model-a": {
      uncachedInput: 3,
      cacheRead: 0.3,
      cacheWrite: 3.75,
      output: 15,
    },
  };
  const models = { executor: "model-a", verifier: "model-c" };
  const reading = usageReading(
    rows.map((entry) => ({ ...entry, model: models[entry.role] ?? null })),
    { timeZone: "America/New_York", prices },
  );
  assert.equal(reading.schemaVersion, 1);
  assert.deepEqual(reading.prices, prices);
  assert.deepEqual(
    reading.byDay.map(({ day, totalTokens, observations }) => [
      day,
      totalTokens,
      observations,
    ]),
    [
      ["2026-11-09", 1650, 1],
      ["2026-11-10", 1650, 1],
      ["2026-11-11", null, 2],
    ],
  );
  // The eleventh holds the Copilot session, whose count is no count of the
  // dispatch: the day's total is unknown and says how much was not measured.
  assert.equal(reading.byDay[2].unmeasured, 1);
  assert.equal(localDay("2026-11-10T03:30:00.000Z", "UTC"), "2026-11-10");
  const [byOrder] = reading.byOrder;
  assert.equal(byOrder.subject, workOrder);
  assert.deepEqual(byOrder.tokens, {
    uncachedInput: 2600,
    cacheRead: 1200,
    cacheWrite: 100,
    output: 600,
  });
  // Each class once by its own price for a million tokens.
  const executor = byOrder.roles.find((entry) => entry.role === "executor");
  const expected = (2000 * 3 + 800 * 0.3 + 100 * 3.75 + 400 * 15) / 1_000_000;
  const near = (actual, wanted) =>
    assert.ok(Math.abs(actual - wanted) < 1e-12, `${actual} is ${wanted}`);
  near(executor.estimateUsd, expected);
  near(estimateUsd(classesOf(claude), prices["model-a"]) * 2, expected);
  // No price for the verifier's model, and none attested for the reviewer:
  // no estimate for either, nor for a sum that holds one of them.
  assert.equal(
    byOrder.roles.find((entry) => entry.role === "verifier").estimateUsd,
    null,
  );
  assert.equal(byOrder.estimateUsd, null);
  near(reading.byDay[0].estimateUsd, expected / 2);
  const printed = renderUsageReading(reading);
  assert.match(
    printed,
    /^  WO-999 executor \(model-a\): uncached input 2,000; cache read 800; cache write 100; output 400; total 3,300; reported by the host unknown; estimate \$0\.01 \(an estimate\)$/mu,
  );
  assert.match(
    printed,
    /^  WO-999 verifier \(model-c\): uncached input 600; cache read 400; cache write unknown; output 200; total 1,200; reported by the host unknown; estimate unknown$/mu,
  );
  assert.match(printed, /^2026-11-09: uncached input 1,000; /mu);
  // A date bounds the days read.
  assert.deepEqual(
    usageReading(rows, {
      timeZone: "America/New_York",
      since: "2026-11-11",
    }).byDay.map(({ day }) => day),
    ["2026-11-11"],
  );
  // The command: it prints the same reading of this checkout's rows, as
  // text or as JSON, and writes no page.
  const { metaMain } = await import("./meta.mjs");
  const captured = [];
  const log = console.log;
  console.log = (line) => captured.push(line);
  let returned;
  try {
    returned = await metaMain(["--usage", "--json"], root);
    await metaMain(["--usage", "--since", "2026-11-11"], root);
    await assert.rejects(
      metaMain(["--usage", "--since", "yesterday"], root),
      /--since takes a local calendar date, YYYY-MM-DD/u,
    );
    await assert.rejects(
      metaMain(["--usage", "--check"], root),
      /meta --usage takes only --since <YYYY-MM-DD> and --json/u,
    );
  } finally {
    console.log = log;
  }
  assert.deepEqual(JSON.parse(captured[0]), returned);
  assert.equal(returned.schemaVersion, 1);
  // The order holds the Copilot session, which gave no count of the
  // dispatch: its total is unknown and its classes sum the rest.
  assert.equal(returned.byOrder[0].totalTokens, null);
  assert.equal(returned.byOrder[0].unmeasured, 1);
  assert.deepEqual(returned.byOrder[0].tokens, byOrder.tokens);
  assert.match(captured[1], /^Usage in tokens by class since 2026-11-11; /u);
  assert.match(
    captured[1],
    /^No price is declared in dotln\.models\.json for a model that ran, so no estimate is made\.$/mu,
  );
  assert.ok(!existsSync(join(root, "docs/control/FEATURES.md")));
  // The command with the instance's own prices. The model of a session is
  // the one its own events of the order's log attest: the executor's second
  // session is priced in the configuration, its first is attested by no
  // event, and the verifier's model has no price.
  const segment = join(root, `docs/control/orders/${workOrder}.jsonl`);
  writeFileSync(
    segment,
    readFileSync(segment, "utf8") +
      jsonLines(
        [
          {
            type: "ImplementationReady",
            recordedAt: "2026-11-10T16:00:00.000Z",
            actor: { model: "model-a" },
          },
          {
            type: "VerificationRequested",
            recordedAt: "2026-11-10T16:00:01.000Z",
            verificationId: "VER-001",
          },
          {
            type: "VerificationCompleted",
            recordedAt: "2026-11-11T16:30:00.000Z",
            verificationId: "VER-001",
            verdict: "pass",
            actor: { model: "model-c" },
          },
        ].map((event) => ({
          schemaVersion: 1,
          workOrderId: workOrder,
          ...event,
        })),
      ),
  );
  write(root, "dotln.models.json", json({ schemaVersion: 1, prices }));
  const priced = [];
  console.log = (line) => priced.push(line);
  try {
    await metaMain(["--usage"], root);
  } finally {
    console.log = log;
  }
  assert.match(
    priced[0],
    /^Estimates use the prices of this instance's dotln\.models\.json for model-a, in US dollars for a million tokens, as declared now; a cost the host reported is the figure of record\.$/mu,
  );
  assert.match(
    priced[0],
    /^  WO-999 executor \(model-a\): uncached input 1,000; .*; estimate \$0\.01 \(an estimate\)$/mu,
  );
  assert.match(
    priced[0],
    /^  WO-999 executor \(model not attested\): uncached input 1,000; .*; estimate unknown$/mu,
  );
  assert.match(
    priced[0],
    /^  WO-999 verifier \(model-c\): .*; estimate unknown$/mu,
  );
  assert.match(
    priced[0],
    /^  WO-999 reviewer \(model not attested\): .*; estimate unknown; 1 of its observations gave no count of the dispatch, and the classes sum the rest$/mu,
  );
  // The report reads the whole ledger, never the meter's selection of
  // orders: a row of an order the meter holds no row for and an order whose
  // rows survive as a retained copy are both read, and a role the ledger
  // holds a row of is not read again from a copy.
  // One session of WO-998 is observed on two days, the second time at
  // three times the first count.
  const of = (order, entry) => ({ ...entry, workOrder: order });
  const opened = of(
    "WO-998",
    row("executor", claude, "2026-11-12T12:00:00.000Z"),
  );
  const grown = {
    ...opened,
    recordedAt: "2026-11-13T12:00:00.000Z",
    observation: {
      ...opened.observation,
      observedAt: "2026-11-13T12:00:00.000Z",
      usage: Object.fromEntries(
        Object.entries(claude.usage).map(([name, value]) => [
          name,
          typeof value === "number" ? value * 3 : value,
        ]),
      ),
    },
  };
  // A collection that failed records a row with no counters. Beside a
  // measured row of the same session (the verifier's here) it says nothing
  // and is left out; where it is all an order has (WO-996) it stands, and
  // the report says how much of a sum was never measured.
  const uncounted = (entry, recordedAt) => ({
    ...entry,
    recordedAt,
    observation: {
      ...usageObservation([]),
      scope: "dispatch",
      observedAt: recordedAt,
    },
  });
  assert.equal(usageObservation([]).source, "unavailable");
  // One session of WO-995 is observed twice and the second count is half
  // the first, which no producer does.
  const counted = of(
    "WO-995",
    row("executor", claude, "2026-11-12T08:00:00.000Z"),
  );
  const fallenLater = {
    ...counted,
    recordedAt: "2026-11-13T08:00:00.000Z",
    observation: {
      ...counted.observation,
      observedAt: "2026-11-13T08:00:00.000Z",
      usage: Object.fromEntries(
        Object.entries(claude.usage).map(([name, value]) => [
          name,
          typeof value === "number" ? value / 2 : value,
        ]),
      ),
    },
  };
  // One session of the order's router is recorded out of turn: the later
  // observation (120) is written a second before the earlier one (100).
  // The meter and the report both take the later observation.
  const routed = (total, observedAt, recordedAt) => ({
    ...row("router", claude, "2026-11-10T10:00:00.000Z"),
    recordedAt,
    observation: {
      ...claude,
      scope: "dispatch",
      observedAt,
      usage: { ...claude.usage, inputTokens: total, totalTokens: total },
    },
  });
  write(
    root,
    "docs/control/local/process/usage.jsonl",
    jsonLines([
      ...rows,
      routed(120, "2026-11-10T10:00:03.000Z", "2026-11-10T10:00:04.000Z"),
      routed(100, "2026-11-10T10:00:00.000Z", "2026-11-10T10:00:05.000Z"),
      uncounted(rows[2], "2026-11-11T18:00:00.000Z"),
      counted,
      fallenLater,
      opened,
      grown,
      uncounted(
        of("WO-996", row("executor", claude, "2026-11-12T10:00:00.000Z")),
        "2026-11-12T10:00:00.000Z",
      ),
    ]),
  );
  write(
    root,
    "docs/control/local/retained/WO-997/process/usage.jsonl",
    jsonLines([
      of("WO-997", row("verifier", codex, "2026-11-12T16:00:00.000Z")),
    ]),
  );
  write(
    root,
    `docs/control/local/retained/${workOrder}/process/usage.jsonl`,
    jsonLines([
      row("executor", claude, "2026-11-08T15:00:00.000Z"),
      row("release-close", codex, "2026-11-12T17:00:00.000Z"),
    ]),
  );
  assert.deepEqual(
    (await collectMeta(root)).orders.map((entry) => entry.workOrder),
    [workOrder],
  );
  // The command counts a day in the host's own zone, named here.
  const zone = process.env.TZ;
  process.env.TZ = "UTC";
  console.log = () => {};
  let whole, since;
  try {
    whole = await metaMain(["--usage", "--json"], root);
    since = await metaMain(
      ["--usage", "--json", "--since", "2026-11-13"],
      root,
    );
  } finally {
    console.log = log;
    if (zone === undefined) delete process.env.TZ;
    else process.env.TZ = zone;
  }
  assert.deepEqual(
    whole.byOrder.map(({ subject, observations, totalTokens }) => [
      subject,
      observations,
      totalTokens,
    ]),
    [
      ["WO-995", 2, 825],
      ["WO-996", 1, null],
      ["WO-997", 1, 1200],
      ["WO-998", 2, 4950],
      ["WO-999", 7, null],
    ],
  );
  assert.deepEqual(
    [
      (await metaRow(root)).usageByRole.router.totalTokens,
      ...whole.byOrder
        .at(-1)
        .roles.filter(({ role }) => role === "router")
        .map(({ totalTokens, fell }) => [totalTokens, fell]),
    ],
    [120, [120, 0]],
  );
  assert.deepEqual(
    whole.byOrder.map(({ unmeasured, fell }) => [unmeasured, fell]),
    [
      [0, 2],
      [1, 0],
      [0, 0],
      [0, 0],
      [1, 0],
    ],
  );
  // The verifier's session keeps its model and its count beside the row
  // of its failed collection.
  assert.deepEqual(
    whole.byOrder
      .at(-1)
      .roles.filter(({ role }) => role === "verifier")
      .map(({ model, totalTokens, observations }) => [
        model,
        totalTokens,
        observations,
      ]),
    [["model-c", 1200, 1]],
  );
  // Each day holds what its observations added: the session of WO-998
  // leaves its first count on the twelfth and the rest on the thirteenth.
  // The twelfth also holds the observation with no counters, so its total
  // is unknown and its classes sum what was measured, which the day says.
  // The session of WO-995 whose count fell leaves its last count on the
  // thirteenth and nothing on the twelfth, and both days are marked. The
  // eleventh holds the Copilot session.
  assert.deepEqual(
    whole.byDay.map(({ day, totalTokens, unmeasured, fell }) => [
      day,
      totalTokens,
      unmeasured,
      fell,
    ]),
    [
      ["2026-11-10", 3420, 0, 0],
      ["2026-11-11", null, 1, 0],
      ["2026-11-12", null, 1, 1],
      ["2026-11-13", 4125, 0, 1],
    ],
  );
  assert.match(
    renderUsageReading(whole),
    /^WO-995: .*total 825; .*; 2 of its observations are of a session whose count fell between observations: that session is counted from the fall on, and what it used on each day is not known$/mu,
  );
  assert.equal(
    whole.byDay[2].tokens.uncachedInput + whole.byDay[2].tokens.cacheRead,
    1000 + 400 + 600 + 400 + 600 + 400,
  );
  assert.match(
    renderUsageReading(whole),
    /^WO-996: uncached input unknown; .*; total unknown; .*; 1 of its observations gave no count of the dispatch, and the classes sum the rest$/mu,
  );
  assert.deepEqual(
    since.byOrder.map(({ subject, observations, totalTokens }) => [
      subject,
      observations,
      totalTokens,
    ]),
    [
      ["WO-995", 1, 825],
      ["WO-998", 1, 3300],
    ],
  );
});

test("WO-170 a retained usage copy supplies the order's tokens by role and names its source", async (t) => {
  const root = repo(t);
  const workOrder = "WO-999";
  closeFixtureOrder(root);
  const lane = `docs/control/local/retained/${workOrder}`;
  write(
    root,
    `${lane}/process/usage.jsonl`,
    jsonLines([
      usageRow(workOrder, "executor", "2026-09-27T01:00:00.000Z", 100),
      usageRow(workOrder, "executor", "2026-09-27T02:00:00.000Z", 20),
      usageRow(workOrder, "verifier", "2026-09-27T03:00:00.000Z", 30),
    ]),
  );
  // Preservation's collision name is a usage copy; another file is not.
  write(
    root,
    `${lane}/process.from-WO-999/usage.jsonl`,
    jsonLines([usageRow(workOrder, "reviewer", "2026-09-27T04:00:00.000Z", 4)]),
  );
  write(
    root,
    `${lane}/other/usage.jsonl`,
    jsonLines([
      usageRow(workOrder, "reviewer", "2026-09-27T05:00:00.000Z", 999),
    ]),
  );
  const copies = `retained usage copy ${lane}/process.from-WO-999/usage.jsonl, ${lane}/process/usage.jsonl`;
  const order = await metaRow(root);
  assert.equal(order.metrics.tokens, 154);
  assert.equal(
    order.dispatches.find((row) => row.role === "executor").observedTokens,
    120,
  );
  assert.equal(
    order.source.usage,
    `executor: ${copies}; verifier: ${copies}; reviewer: ${copies}`,
  );
  assert.deepEqual(order.usageByRole.executor, {
    source: copies,
    dispatches: 2,
    totalTokens: 120,
    uncachedInputTokens: null,
    cacheReadTokens: null,
    cacheWriteTokens: null,
    outputTokens: null,
    costUsd: null,
    commandsRun: 4,
    stepCount: 6,
    durationMs: 2000,
  });
  assert.match(
    renderMeta(await collectMeta(root)),
    /^WO-999\/executor: 120 tokens over 2 dispatches; USD unavailable; retained usage copy /m,
  );
  // This checkout's observation of a role, then the snapshot's totals, win
  // over the copy for that role.
  write(
    root,
    "docs/control/local/process/usage.jsonl",
    jsonLines([
      usageRow(workOrder, "release-close", "2026-09-27T06:00:00.000Z", 7),
    ]),
  );
  write(
    root,
    `docs/evidence/${workOrder}/meta.json`,
    json({
      observedAt: "2026-09-27T05:30:00.000Z",
      orders: [
        {
          workOrder,
          usageByRole: {
            verifier: {
              dispatches: 1,
              totalTokens: 31,
              costUsd: null,
              commandsRun: null,
              stepCount: null,
              durationMs: null,
            },
          },
        },
      ],
    }),
  );
  const mixed = await metaRow(root);
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(mixed.usageByRole).map(([role, row]) => [
        role,
        [row.totalTokens, row.source.split(" ")[0]],
      ]),
    ),
    {
      executor: [120, "retained"],
      verifier: [31, "order"],
      reviewer: [4, "retained"],
      "release-close": [7, "this"],
    },
  );
  assert.equal(mixed.metrics.tokens, 162);
  // An unknown dispatch keeps the total unknown, as for live observations.
  write(
    root,
    `${lane}/process.from-WO-999/usage.jsonl`,
    jsonLines([
      usageRow(workOrder, "reviewer", "2026-09-27T04:00:00.000Z", null),
    ]),
  );
  assert.equal((await metaRow(root)).metrics.tokens, null);
});

test("WO-170 the latest retained observation of a dispatch wins past preservation's tenth collision", async (t) => {
  // Successive observations of one dispatch, each preserved by worktree
  // finish, land in `.from-WO-999`, `-2` … `-10`; `-10` is read before
  // `-2`, and the older total once won.
  const source = repo(t),
    main = repo(t);
  const workOrder = "WO-999";
  closeFixtureOrder(main);
  const cutoff = "2026-09-27T21:00:00.000Z";
  const recovered = [];
  for (let index = 0; index <= 10; index++) {
    const totalTokens = 100 + index * 10;
    recordUsageObservation(source, {
      workOrder,
      role: "executor",
      startedAt: "2026-09-27T01:00:00.000Z",
      sessionKey: "a".repeat(64),
      observation: {
        source: "claude-transcript-message-usage",
        scope: "dispatch",
        observedAt: new Date(Date.parse(cutoff) + index * 1000).toISOString(),
        usage: {
          inputTokens: totalTokens,
          cachedInputTokens: null,
          cacheWriteInputTokens: null,
          outputTokens: 0,
          reasoningOutputTokens: null,
          totalTokens,
          costUsd: null,
        },
      },
    });
    reconcileWorktreeMaterial(source, main, workOrder);
    recovered.push(recoveredUsageSnapshot(main, workOrder, null, cutoff));
  }
  const lane = `docs/control/local/retained/${workOrder}`;
  assert.ok(existsSync(join(main, lane, "process/usage.jsonl.from-WO-999-10")));
  assert.deepEqual(
    recovered.map((row) => row.orders[0].usageByRole.executor.totalTokens),
    [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200],
  );
  // Every copy is certified, and none holds an observation newer than the one
  // the snapshot carries.
  const last = recovered.at(-1);
  assert.equal(last.usageCopies.length, 11);
  assert.equal(last.uncarriedCopies, undefined);
  assert.equal(last.orders[0].usageByRole.executor.dispatches, 1);
  const order = await metaRow(main);
  assert.equal(order.metrics.tokens, 200);
  assert.match(order.usageByRole.executor.source, /^retained usage copy /);
  // Read order still decides nothing: a dispatch's rows reversed across two
  // copies, and an undated row, do not displace the latest dated observation.
  for (const name of readdirSync(join(main, lane, "process")))
    rmSync(join(main, lane, "process", name));
  const row = (total, recordedAt) => ({
    ...usageRow(workOrder, "verifier", "2026-09-27T02:00:00.000Z", total),
    recordedAt,
  });
  write(
    main,
    `${lane}/process/usage.jsonl.from-WO-999-10`,
    jsonLines([row(30, "2026-09-27T03:00:00.000Z")]),
  );
  write(
    main,
    `${lane}/process/usage.jsonl.from-WO-999-2`,
    jsonLines([row(20, "2026-09-27T02:30:00.000Z"), row(5, undefined)]),
  );
  assert.equal(
    recoveredUsageSnapshot(main, workOrder, null, cutoff).orders[0].usageByRole
      .verifier.totalTokens,
    30,
  );
  assert.equal((await metaRow(main)).metrics.tokens, 30);
});

test("WO-170 operator directions equal a hand count of committed decisions and off-ramp events", async (t) => {
  const root = repo(t);
  const decision = (id, dispatch) =>
    `## ${id}\n\n\`\`\`json\n${json({
      id,
      date: "2026-09-27",
      dispatch,
      decision: "Fixture decision.",
      evidence: ["fixture"],
      rejected: [],
      reopenWhen: "never",
    })}\`\`\`\n`;
  write(
    root,
    "docs/evidence/WO-999/decisions.md",
    `# WO-999 decisions\n\n${[
      decision("WO-999-D001", "resume: next"),
      decision("WO-999-D002", "scope expand: add the second fixture"),
      decision("WO-999-D003", "scope expand: merge main in"),
      decision("WO-999-D004", "operator override: recover the checkpoint"),
    ].join("\n")}`,
  );
  const segment = join(root, "docs/control/orders/WO-999.jsonl");
  writeFileSync(
    segment,
    readFileSync(segment, "utf8") +
      JSON.stringify({
        schemaVersion: 1,
        workOrderId: "WO-999",
        type: "RecordCorrected",
        subject: { ordinal: 1 },
        fields: { checkpointRef: "refs/dotln/checkpoint/WO-999/2" },
        reason: "fixture correction",
        actor: {
          harness: "claude-code",
          harnessVersion: "fixture",
          model: "fixture",
          effort: "xhigh",
          source: "operator-attested",
        },
      }) +
      "\n",
  );
  write(
    root,
    "docs/control/orders/WO-998.jsonl",
    JSON.stringify({
      schemaVersion: 1,
      type: "WorkOrderActivated",
      workOrderId: "WO-998",
      workOrderPath: "docs/work-orders/WO-998-fixture.md",
      recordedAt: "2026-09-09T00:00:00.000Z",
    }) + "\n",
  );
  const meta = await collectMeta(root);
  const order = meta.orders.find((row) => row.workOrder === "WO-999");
  assert.equal(order.metrics.operatorDirections, 4);
  assert.deepEqual(order.directions, {
    total: 4,
    byKind: {
      scopeExpand: 2,
      operatorOverride: 1,
      analysis: 0,
      conversationOnly: 0,
      qualityPass: 0,
      operatorLabel: 0,
      ...lifecycleSteps(),
      OperatorOverrideRecorded: 0,
      RecordCorrected: 1,
      CriterionWaived: 0,
      OffRampRetracted: 0,
      HandoffReopened: 0,
    },
    source: directionSource,
  });
  const none = meta.orders.find((row) => row.workOrder === "WO-998");
  assert.equal(none.metrics.operatorDirections, 0);
  assert.equal(none.directions.total, 0);
  const terminal = renderMeta(meta);
  assert.match(
    terminal,
    /WO-999 metrics \(value; previous-order delta\):[\s\S]*?\n  operatorDirections: 4; Δ /,
  );
  assert.match(
    terminal,
    /WO-998 metrics \(value; previous-order delta\):[\s\S]*?\n  operatorDirections: 0; Δ /,
  );
  assert.match(
    renderMeta(meta),
    /^WO-999 operator directions: 4; scopeExpand 2, operatorOverride 1, RecordCorrected 1; committed decision dispatches \(control prefixes, legacy operator labels and the operator step a lifecycle dispatch names\) and control events\.$/m,
  );
  const trap = meta.traps.find(
    (row) => row.id === "shifting-the-burden-to-the-intervenor",
  );
  assert.deepEqual(
    Object.fromEntries(
      trap.indicators
        .find((row) => row.metric === "operatorDirections")
        .series.map((row) => [row.workOrder, row.value]),
    ),
    { "WO-998": 0, "WO-999": 4 },
  );
  assert.equal(
    trap.directions.find((row) => row.workOrder === "WO-999").total,
    4,
  );
  // Records filed before the docs check count when they begin with
  // "operator", in either case, except a lifecycle "Operator resume:" that
  // names no direction.
  assert.deepEqual(
    operatorDirections(
      [
        "Operator correction during resume: fixture",
        "operator question during resume: fixture",
        "operator, 2026-09-20: fixture",
        "Operator resume: next; fixture",
        "Operator resume: fix and scope expand: fixture",
        "Operator resume: next; same-session direction to use judgment",
        "Operator's resume",
        "resume: next",
        "planning: fixture",
        "operatorless: fixture",
      ].map((dispatch) => ({ dispatch })),
      [
        { type: "CriterionWaived" },
        { type: "WorkOrderWithdrawn" },
        // The operator's retraction and reopened handoff are directions; a
        // defect record is a role's judgment and none (WO-249).
        { type: "OffRampRetracted" },
        { type: "HandoffReopened" },
        { type: "CriterionDefectRecorded" },
      ],
    ).byKind,
    {
      scopeExpand: 0,
      operatorOverride: 0,
      analysis: 0,
      conversationOnly: 0,
      qualityPass: 0,
      operatorLabel: 5,
      ...lifecycleSteps(),
      OperatorOverrideRecorded: 0,
      RecordCorrected: 0,
      CriterionWaived: 1,
      OffRampRetracted: 1,
      HandoffReopened: 1,
    },
  );
  // Intake captures are counted per ledger planning pass, never per order.
  write(
    root,
    "docs/lineage/idea-ledger.md",
    "# Ledger\n\n## 2026-09-27 — Planning pass: fixture\n\nSource: `docs/intake/notes/a.md` and `docs/intake/notes/b.md`; again docs/intake/notes/a.md.\n\n```md\n## 2026-09-28 — Planning pass: a fenced example\n```\n\n## 2026-09-26 — Ideation: not a pass\n\n`docs/intake/notes/c.md`\n",
  );
  assert.deepEqual(
    (await collectMeta(root)).traps
      .find((row) => row.id === "shifting-the-burden-to-the-intervenor")
      .planningCaptures.map(({ date, captures }) => [date, captures]),
    [["2026-09-27", 2]],
  );
});

const fixtureDecision = (id, extra = {}) =>
  `## ${id}\n\n\`\`\`json\n${json({
    id,
    date: "2026-09-10",
    dispatch: "resume: next",
    decision: "Fixture decision.",
    evidence: ["fixture"],
    rejected: [],
    reopenWhen: "never",
    ...extra,
  })}\`\`\`\n`;
// One order's lifecycle from activation to close, its first verification
// failing or passing, at a given hour of 2026-09-11.
const closedOrder = (workOrder, hour, first) =>
  [
    [
      "WorkOrderActivated",
      { workOrderPath: `docs/work-orders/${workOrder}-fixture.md` },
    ],
    ["ImplementationReady"],
    ["VerificationRequested", { verificationId: "VER-001" }],
    ["VerificationCompleted", { verificationId: "VER-001", verdict: first }],
    ...(first === "fail"
      ? [
          ["RepairRequested", { sourceFindingId: "VER-001" }],
          ["RepairCompleted", { sourceVerificationId: "VER-001" }],
          ["VerificationRequested", { verificationId: "VER-002" }],
          [
            "VerificationCompleted",
            { verificationId: "VER-002", verdict: "pass" },
          ],
        ]
      : []),
    ["FinalReviewRequested", { finalReviewId: "FINAL-001" }],
    ["FinalReviewCompleted", { finalReviewId: "FINAL-001", verdict: "pass" }],
  ].map(([type, fields = {}], minute) => ({
    schemaVersion: 1,
    type,
    workOrderId: workOrder,
    ...fields,
    recordedAt: `2026-09-11T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00.000Z`,
  }));

test("WO-172 every closed order carries its failed judgments, repairs and recorded corrections without a journal, and the health line counts failed first verifications over the last eight closed orders", async (t) => {
  const root = repo(t);
  // The fixture order WO-999 fails its first verification and its first
  // final review and is repaired after each; no journal and no snapshot of
  // it exists.
  const segment = join(root, "docs/control/orders/WO-999.jsonl");
  writeFileSync(
    segment,
    readFileSync(segment, "utf8") +
      jsonLines(
        [
          ["ImplementationReady"],
          ["VerificationRequested", { verificationId: "VER-001" }],
          [
            "VerificationCompleted",
            { verificationId: "VER-001", verdict: "fail" },
          ],
          ["RepairRequested", { sourceFindingId: "VER-001" }],
          ["RepairCompleted", { sourceVerificationId: "VER-001" }],
          ["VerificationRequested", { verificationId: "VER-002" }],
          [
            "VerificationCompleted",
            { verificationId: "VER-002", verdict: "pass" },
          ],
          ["FinalReviewRequested", { finalReviewId: "FINAL-001" }],
          [
            "FinalReviewCompleted",
            { finalReviewId: "FINAL-001", verdict: "fail" },
          ],
          ["RepairRequested", { sourceFindingId: "FINAL-001" }],
          ["RepairCompleted", { sourceVerificationId: "FINAL-001" }],
          ["VerificationRequested", { verificationId: "VER-003" }],
          [
            "VerificationCompleted",
            { verificationId: "VER-003", verdict: "pass" },
          ],
          ["FinalReviewRequested", { finalReviewId: "FINAL-002" }],
          [
            "FinalReviewCompleted",
            { finalReviewId: "FINAL-002", verdict: "pass" },
          ],
        ].map(([type, fields = {}], minute) => ({
          schemaVersion: 1,
          type,
          workOrderId: "WO-999",
          ...fields,
          recordedAt: `2026-09-10T00:${String(minute + 1).padStart(2, "0")}:00.000Z`,
        })),
      ),
  );
  // A correction by kind, one by a misread field alone, and a decision that
  // is neither.
  write(
    root,
    "docs/evidence/WO-999/decisions.md",
    `# WO-999 decisions\n\n${[
      fixtureDecision("WO-999-D001", {
        kind: "correction",
        misread: "The order.",
        meant: "Its criterion.",
        changed: "The fixture.",
      }),
      fixtureDecision("WO-999-D002", { misread: "The gate." }),
      fixtureDecision("WO-999-D003"),
    ].join("\n")}`,
  );
  const fields = [
    "failedVerifications",
    "failedFinalReviews",
    "repairs",
    "recordedCorrections",
  ];
  const pick = (metrics) =>
    Object.fromEntries(fields.map((key) => [key, metrics[key]]));
  let meta = await collectMeta(root);
  const order = meta.orders.find((row) => row.workOrder === "WO-999");
  assert.equal(order.phase, "closed");
  assert.equal(order.source.journals, "unavailable", "no retained journal");
  assert.deepEqual(pick(order.metrics), {
    failedVerifications: 1,
    failedFinalReviews: 1,
    repairs: 2,
    recordedCorrections: 2,
  });
  assert.deepEqual(meta.closedJudgments, [
    {
      workOrder: "WO-999",
      failedVerifications: 1,
      failedFinalReviews: 1,
      repairs: 2,
      recordedCorrections: 2,
      firstVerification: "fail",
    },
  ]);
  // Fewer than eight closed orders: the summary states the number counted.
  assert.deepEqual(
    { ...meta.firstVerifications, source: undefined },
    {
      counted: 1,
      failed: 1,
      orders: [{ workOrder: "WO-999", firstVerification: "fail" }],
      source: undefined,
    },
  );
  assert.match(
    metaHealth(meta),
    /; first verification failed in 1 of the 1 closed orders counted \(fewer than eight\); 0 reopen candidates;/,
  );
  assert.match(
    renderMeta(meta),
    /^Failed verifications \/ failed final reviews \/ repairs \/ recorded corrections per closed order \(control fold and decisions\): WO-999 1\/1\/2\/2\.$/m,
  );
  assert.match(
    renderMeta(meta),
    /^First verification failed in 1 of the 1 closed orders counted \(fewer than eight\): WO-999 fail\.$/m,
  );
  // Nine closed orders: the last eight by close time are counted, WO-999 is
  // the oldest and falls out.
  for (const [index, first] of [
    "fail",
    "fail",
    "pass",
    "fail",
    "pass",
    "pass",
    "fail",
    "pass",
  ].entries())
    write(
      root,
      `docs/control/orders/WO-90${index + 1}.jsonl`,
      jsonLines(closedOrder(`WO-90${index + 1}`, index + 1, first)),
    );
  meta = await collectMeta(root);
  assert.equal(meta.closedJudgments.length, 9, "every closed order");
  assert.deepEqual(
    meta.firstVerifications.orders.map((row) => row.workOrder),
    [
      "WO-901",
      "WO-902",
      "WO-903",
      "WO-904",
      "WO-905",
      "WO-906",
      "WO-907",
      "WO-908",
    ],
  );
  assert.equal(meta.firstVerifications.failed, 4);
  assert.match(
    metaHealth(meta),
    /; first verification failed in 4 of the last 8 closed orders; 0 reopen candidates;/,
  );
  // The planning cost table carries the same summary and the meter rows'
  // four fields; no threshold, trap or reopen candidate reads them.
  const table = planCostTable(meta, {
    costTable: { schemaVersion: 1 },
    revision: "fixture",
    orders: [{ workOrderId: "WO-908" }, { workOrderId: "WO-999" }],
  });
  assert.deepEqual(table.firstVerifications, meta.firstVerifications);
  assert.deepEqual(pick(table.rows[0].metrics), {
    failedVerifications: 0,
    failedFinalReviews: 0,
    repairs: 0,
    recordedCorrections: 0,
  });
  assert.equal(table.rows[1].metrics, null, "outside the meter's rows");
  // The table is written whole, at any size: the 64 KB cap it once carried
  // was removed on the operator's direction of 2026-11-15, after it refused
  // every planning pass over the meter's whole-record data.
  assert.equal(planCostText(table), json(table));
  const large = planCostTable(meta, {
    costTable: { schemaVersion: 1 },
    revision: "fixture",
    orders: Array.from({ length: 1200 }, (_, index) => ({
      workOrderId: `WO-${String(index).padStart(4, "0")}`,
    })),
  });
  assert.ok(Buffer.byteLength(json(large)) > 65536, "past the old cap");
  assert.equal(planCostText(large), json(large));
  assert.equal(meta.reopenCandidates.length, 0);
  assert.ok(
    meta.traps.every((row) =>
      row.indicators.every((indicator) => !fields.includes(indicator.metric)),
    ),
  );
});

// The meter prints what it printed when it read the whole gate record at
// once: its figures and its health line over a record the writer moved into
// archives, frozen at the base before the meter or the reader changed
// (WO-299).
test("WO-299 the meter gives the gate figures and health line the base gave for an archived record and for its hot index alone", async (t) => {
  const root = realpathSync(createFixtureRoot(join(tmpdir(), "dotln-meter-")));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  writeMeterRoot(root);
  const frozen = JSON.parse(
    readFileSync(join(source, "scripts/fixtures/meter-base.json"), "utf8"),
  );
  // The frozen figures are the base's output for one input: a fixture that
  // writes other bytes needs its own freeze from the base revision.
  assert.equal(
    meterInputDigest(root),
    frozen.input,
    "the meter root is the input the base's figures were frozen over",
  );
  const readings = await meterReadings(root, { collectMeta, metaHealth });
  await t.test(
    "collectMeta over the record: each gate figure is the frozen one",
    () => assert.deepEqual(readings.record.figures, frozen.record.figures),
  );
  await t.test("metaHealth over that result: the line is the frozen one", () =>
    assert.equal(readings.record.health, frozen.record.health),
  );
  await t.test(
    "collectMeta over the same root without its archive directory: each gate figure is the one frozen for it",
    () =>
      assert.deepEqual(
        readings.hotIndexOnly.figures,
        frozen.hotIndexOnly.figures,
      ),
  );
});

// While `collectMeta` reads a record of three trees' archives, each read of
// an archive file and each row the meter reduces, in the order they happen:
// the meter keeps of one archive only what it reads before it opens the next.
test("WO-299 the meter reduces one archive's rows before it reads the next", async (t) => {
  const root = realpathSync(createFixtureRoot(join(tmpdir(), "dotln-meter-")));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  writeMeterRoot(root, writeThreeTreeRecord);
  const directory = archiveDirectory(root);
  // Each archive's rows as the writer left them, by the path a reader opens.
  const archives = new Map(
    readdirSync(directory).map((name) => [
      join(directory, name),
      JSON.parse(readFileSync(join(directory, name), "utf8")).map(
        (row) => row.evidenceRef,
      ),
    ]),
  );
  assert.equal(archives.size, 3);
  const events = [];
  const read = fs.readFileSync;
  fs.readFileSync = function (path, ...rest) {
    const bytes = read.call(this, path, ...rest);
    if (archives.has(String(path))) events.push({ read: String(path) });
    return bytes;
  };
  syncBuiltinESMExports();
  try {
    await collectMeta(root, {
      now: meterNow,
      reduceGateRow: (row) => {
        events.push({ reduced: row.evidenceRef });
        return row;
      },
    });
  } finally {
    fs.readFileSync = read;
    syncBuiltinESMExports();
  }
  const opened = [...new Set(events.flatMap((event) => event.read ?? []))];
  assert.equal(opened.length, 3, "the meter reads each archive");
  // The rows of one archive not yet reduced when the next archive is read.
  const unreduced = (archive, next) => {
    const reduced = new Set(
      events
        .slice(
          0,
          events.findIndex((event) => event.read === next),
        )
        .flatMap((event) => event.reduced ?? []),
    );
    return archives.get(archive).filter((row) => !reduced.has(row));
  };
  await t.test(
    "every detailed row of the first archive is reduced before the second archive is read",
    () => assert.deepEqual(unreduced(opened[0], opened[1]), []),
  );
  await t.test(
    "every detailed row of the second archive is reduced before the third is read",
    () => assert.deepEqual(unreduced(opened[1], opened[2]), []),
  );
  await t.test("the meter's source holds no call of readGateChecks", () => {
    const path = "scripts/lib/meta.mjs";
    const [{ file, line }] = sourceTrees([
      { path, source: readFileSync(join(source, path), "utf8") },
    ]);
    const { SyntaxKind: K } = sourceSyntax();
    const callee = (node) =>
      node.kind === K.Identifier
        ? node.text
        : node.kind === K.PropertyAccessExpression
          ? node.name.text
          : undefined;
    assert.deepEqual(
      [...sourceNodes(file)]
        .filter(
          (node) =>
            node.kind === K.CallExpression &&
            callee(node.expression) === "readGateChecks",
        )
        .map((node) => `${path}:${line(node.expression.end)}`),
      [],
    );
  });
});

// The meter keeps of each gate row the fields it reads. Over criterion 1's
// root it reads every field the reduced rows keep and none they leave out,
// at a row's top and within a task or a dispatch bound the reduction cut
// down; a value kept as the whole row holds it counts as one field. It
// returns what it returns with whole rows, and on a record holding a null
// row or a null task, which no writer records, it ends as it does with
// whole rows (WO-299).
test("WO-299 the meter keeps of each gate row the fields it reads and no other", async (t) => {
  const root = realpathSync(createFixtureRoot(join(tmpdir(), "dotln-meter-")));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  writeMeterRoot(root);
  const kept = new Set();
  const read = new Set();
  const at = (path, key) => (path ? `${path}.${key}` : key);
  // Each field a reduced value holds, by path. A value the reduction kept
  // as the whole row holds it is one field and is not looked into.
  const keep = (value, whole, path) => {
    if (value === null || typeof value !== "object") return;
    if (path && value === whole) return;
    if (Array.isArray(value))
      value.forEach((item, index) => keep(item, whole?.[index], `${path}[]`));
    else
      for (const key of Object.keys(value)) {
        kept.add(at(path, key));
        keep(value[key], whole?.[key], at(path, key));
      }
  };
  // The reduced value as the meter reads it: each read of a field is
  // recorded, and a read of a field the reduction left out, or a listing of
  // the fields, throws.
  const observe = (value, whole, path) => {
    if (value === null || typeof value !== "object") return value;
    if (path && value === whole) return value;
    if (Array.isArray(value))
      return new Proxy(value, {
        get: (target, key, receiver) =>
          typeof key === "string" && /^\d+$/.test(key)
            ? observe(target[key], whole?.[key], `${path}[]`)
            : Reflect.get(target, key, receiver),
      });
    const inherited = (target, key) =>
      typeof key === "symbol" ||
      (!Object.hasOwn(target, key) && key in Object.prototype);
    // A field neither row holds is recorded as read, and so differs from
    // what the rows keep.
    const field = (target, key) => {
      if (
        !Object.hasOwn(target, key) &&
        whole != null &&
        Object.hasOwn(whole, key)
      )
        throw new Error(
          `the meter reads ${at(path, key)}, which the reduced row leaves out`,
        );
      read.add(at(path, key));
    };
    return new Proxy(value, {
      get(target, key, receiver) {
        if (inherited(target, key)) return Reflect.get(target, key, receiver);
        field(target, key);
        return observe(target[key], whole?.[key], at(path, key));
      },
      has(target, key) {
        if (!inherited(target, key)) field(target, key);
        return Reflect.has(target, key);
      },
      ownKeys() {
        throw new Error(
          `the meter lists the fields of ${path || "a gate row"}, which the reduction changed`,
        );
      },
    });
  };
  await collectMeta(root, {
    now: meterNow,
    reduceGateRow: (row) => {
      const reduced = meterGateRow(row);
      keep(reduced, row, "");
      return observe(reduced, row, "");
    },
  });
  await t.test(
    "over criterion 1's root the meter reads every field the reduced rows keep and none they leave out",
    () => assert.deepEqual([...read].sort(), [...kept].sort()),
  );
  // What the meter returns, or the error it ends on, with the rows reduced
  // as it reduces them or with the rows whole.
  const outcome = async (reduceGateRow) => {
    try {
      return {
        meta: JSON.stringify(
          await collectMeta(root, { now: meterNow, reduceGateRow }),
        ),
      };
    } catch (error) {
      return { error: String(error) };
    }
  };
  const whole = (row) => row;
  await t.test(
    "over that root the meter returns what it returns with whole rows",
    async () => {
      const reduced = await outcome(meterGateRow);
      assert.ok(reduced.meta);
      assert.deepEqual(reduced, await outcome(whole));
    },
  );
  // Each damage is planted on the record as the writer left it. The first
  // and last archives are those the scan reads first and last.
  const directory = archiveDirectory(root);
  const hot = join(dirname(directory), "checks.json");
  const archives = readdirSync(directory).map((name) => join(directory, name));
  const saved = new Map(
    [hot, ...archives].map((path) => [path, readFileSync(path)]),
  );
  const restore = () => {
    for (const [path, bytes] of saved) writeFileSync(path, bytes);
  };
  const rows = (path, change) =>
    writeFileSync(
      path,
      JSON.stringify(change(JSON.parse(readFileSync(path, "utf8")))),
    );
  for (const [record, plant] of [
    [
      "a null third task in each timeline",
      () => {
        for (const path of [hot, ...archives])
          rows(path, (held) =>
            held.map((row) =>
              Array.isArray(row.taskTimeline)
                ? {
                    ...row,
                    taskTimeline: row.taskTimeline.map((task, index) =>
                      index === 2 ? null : task,
                    ),
                  }
                : row,
            ),
          );
      },
    ],
    ["a null row in the hot index", () => rows(hot, (held) => [...held, null])],
    [
      "a null row in the first archive and a last archive that is not JSON",
      () => {
        rows(archives[0], (held) => [null, ...held]);
        writeFileSync(archives.at(-1), "[{");
      },
    ],
  ])
    await t.test(
      `on a record with ${record}, the meter ends as it does with whole rows`,
      async () => {
        restore();
        plant();
        const reduced = await outcome(meterGateRow);
        assert.ok(reduced.error, "the meter ends on the damaged record");
        assert.deepEqual(reduced, await outcome(whole));
      },
    );
});

// A gate record holding an archive that is not JSON ends the plain status
// command with the whole reader's own error, as it did before the meter read
// the record an archive at a time (WO-299).
test("WO-299 the status command ends on a gate record it cannot read as the base did", async (t) => {
  const root = repo(t);
  const status = (...args) =>
    spawnSync(
      process.execPath,
      [join(source, "scripts/resume.mjs"), "status", ...args],
      {
        cwd: root,
        encoding: "utf8",
        env: { ...process.env, DOTLN_LAUNCHPAD: root },
        timeout: 60_000,
      },
    );
  // The root's status projection, written from its fold, so that status
  // warns of no difference from it.
  const projected = status("--refresh");
  assert.equal(projected.status, 0, projected.stderr);
  writeMeterBudgets(root);
  writeThreeTreeRecord(root);
  // One archive cut short, as a damaged disk leaves it: not JSON.
  const directory = archiveDirectory(root);
  const damaged = join(directory, readdirSync(directory).sort()[0]);
  writeFileSync(damaged, readFileSync(damaged, "utf8").slice(0, 40));
  let message;
  try {
    readGateChecks(root);
  } catch (error) {
    message = error.message;
  }
  assert.ok(message, "the whole reader refuses the record");
  const ended = status();
  t.diagnostic(
    `exit ${ended.status}; error output ${JSON.stringify(ended.stderr)}; the whole reader's message ${JSON.stringify(message)}`,
  );
  await t.test("its exit is the one the base gave", () =>
    assert.equal(ended.status, 1),
  );
  await t.test(
    "its error output is error: and the message the whole reader throws",
    () => assert.equal(ended.stderr, `error: ${message}\n`),
  );
});

test("WO-172 the direction reader names the operator step a dispatch records, and a lifecycle dispatch counts it once", () => {
  // Variants of classified rows and the review's phrasings, both of which
  // shaped the rules; the held-out measure is direction-agreement.json's
  // independently written battery.
  for (const [dispatch, step] of [
    ["resume: next; operator request to rebase onto main", "direction"],
    ["resume: next; at the operator's request, rebased onto main", "direction"],
    [
      "resume: next; the operator told the executor to integrate main",
      "direction",
    ],
    ["resume: fix; operator asked for a narrower repair", "direction"],
    [
      "resume: verify; operator pointed out that the fixture was stale",
      "correction",
    ],
    ["resume: final review; operator picked option 2", "answer"],
    ["resume: next; no operator correction was needed", "none"],
    ["resume: next; the operator has not approved the waiver", "none"],
    ["resume: next; no scope expansion was needed", "none"],
    ["resume: verify; the verifier requested the operator's capture", "none"],
    ["resume: fix; the executor's correction of the operator's path", "none"],
    ["resume: next; operator direction recorded in D004 still holds", "none"],
    // A reply cue makes a direction an answer, never a question or a note.
    [
      "resume: next; operator question in chat about the default effort",
      "other-step",
    ],
    [
      "resume: fix; the operator's note in chat that the parallel order merged",
      "other-step",
    ],
    [
      "resume: fix; operator correction about the gate's input set",
      "correction",
    ],
    [
      "resume: next; the operator clarified which report was current",
      "correction",
    ],
    ["resume: next; operator direction to split the fixture", "direction"],
    ["resume: verify; operator approved one extra live row", "direction"],
    ["resume: next; operator-requested rebase onto main", "direction"],
    [
      "resume: fix; operator scope expansion to cover the export path",
      "scope-expansion",
    ],
    [
      "resume: next; operator-authorized scope expansion for criterion 3",
      "scope-expansion",
    ],
    ["resume: next; operator override of the writer reservation", "override"],
    ["resume: next; operator takeover after the session crashed", "takeover"],
    [
      "resume: final review; operator selected 'Repair here' when asked",
      "answer",
    ],
    ["resume: fix; operator answered: keep the cache", "answer"],
    ["resume: next; operator question about the page bound", "other-step"],
    ["resume: next; standing operator direction of 2026-09-01", "none"],
    [
      "resume: fix; within the operator's authorization recorded in D004",
      "none",
    ],
    ["resume: next; operator scope expansion (D002)", "none"],
    [
      "resume: next; operator-review assumption 2 says the gate must not require a live row",
      "none",
    ],
    [
      "resume: next, including the approved fixture repair the operator named",
      "none",
    ],
    ["Executor correction during the operator's resume: next dispatch", "none"],
    ["resume: next", "none"],
    ["scope expand: add the export", "scope-expansion"],
    ["quality pass: improve the recovery docs", "direction"],
    ["operator override: recover the checkpoint", "override"],
  ])
    assert.equal(operatorStep(dispatch), step, dispatch);
  const directions = operatorDirections(
    [
      "resume: fix; operator correction about the gate's input set",
      "resume: next; operator direction to split the fixture",
      "resume: next; operator scope expansion to cover the export path",
      "resume: next; operator override of the writer reservation",
      "resume: next; operator takeover after the session crashed",
      "resume: final review; operator selected 'Repair here' when asked",
      // An operator step outside the six and a reference are not counted.
      "resume: next; operator question about the page bound",
      "resume: next; standing operator direction of 2026-09-01",
      // A legacy lifecycle label the WO-170 rule leaves uncounted is read;
      // one it counts, and a control prefix, count once.
      "Operator resume: next, with approval of the bounded repair",
      "Operator resume: fix; operator correction during the repair",
      "scope expand: add the export",
      "quality pass: improve the recovery docs",
    ].map((dispatch) => ({ dispatch })),
    [],
  );
  assert.deepEqual(directions.byKind, {
    scopeExpand: 1,
    operatorOverride: 0,
    analysis: 0,
    conversationOnly: 0,
    qualityPass: 1,
    operatorLabel: 1,
    ...lifecycleSteps({
      resumeCorrection: 1,
      resumeDirection: 2,
      resumeScopeExpansion: 1,
      resumeOverride: 1,
      resumeTakeover: 1,
      resumeAnswer: 1,
    }),
    OperatorOverrideRecorded: 0,
    RecordCorrected: 0,
    CriterionWaived: 0,
    OffRampRetracted: 0,
    HandoffReopened: 0,
  });
  assert.equal(directions.total, 10);
  assert.deepEqual(OPERATOR_STEPS, [
    "correction",
    "direction",
    "scope-expansion",
    "override",
    "takeover",
    "answer",
  ]);
});

test("recovered open order merges registered main observations without duplicating copied journals", async (t) => {
  const main = repo(t);
  const root = `${main}-recovered`;
  t.after(() => rmSync(root, { recursive: true, force: true }));
  runGit(main, ["branch", "-m", "main"], fixtureGitOptions);
  runGit(
    main,
    ["worktree", "add", "-q", "-b", "wo-999", root],
    fixtureGitOptions,
  );
  const workOrder = "WO-999";
  // Main's stale lifecycle projection must never replace the recovered one.
  closeFixtureOrder(main);
  const prefix = [
    { workOrder, role: "executor", event: "SessionStart" },
    { workOrder, event: "PreToolUse", toolStep: true, commandRun: true },
  ];
  const timing = { workOrder, hookTiming: { durationMs: 7 } };
  writeJournal(main, "copied", [
    ...prefix,
    { workOrder, role: "verifier", event: "SessionStart" },
    timing,
    timing,
  ]);
  writeJournal(root, "copied", [
    ...prefix,
    { workOrder, role: "reviewer", event: "SessionStart" },
    timing,
  ]);
  writeJournal(main, "separate", [
    {
      workOrder,
      role: "executor",
      event: "PreToolUse",
      toolStep: true,
      commandRun: true,
    },
  ]);
  const usage = (sessionKey, tokens) => ({
    ...usageRow(workOrder, "executor", "2026-09-27T00:00:00.000Z", tokens),
    sessionKey,
  });
  const old = usage("copied", 10);
  const revised = {
    ...usage("copied", 30),
    recordedAt: "2026-09-27T01:00:00.000Z",
    supersedes: [usageRecordIdentity(old)],
  };
  write(
    main,
    "docs/control/local/process/usage.jsonl",
    jsonLines([old, usage("other", 20)]),
  );
  write(
    root,
    "docs/control/local/process/usage.jsonl",
    jsonLines([old, revised]),
  );
  const meta = await collectMeta(root);
  const row = meta.orders.find((value) => value.workOrder === workOrder);
  assert.equal(row.phase, "active");
  assert.equal(row.metrics.commandsRun, 2);
  assert.equal(row.metrics.tokens, 50);
  assert.equal(row.metrics.hookMs, 21);
  assert.equal(
    row.dispatches.find((value) => value.role === "verifier").hookMs,
    14,
  );
  assert.equal(
    row.dispatches.find((value) => value.role === "reviewer").hookMs,
    7,
  );
  const written = writeOrderSnapshot(root, meta, workOrder);
  assert.equal(written.written, true, written.reason);
  const held = readFileSync(join(root, written.path), "utf8");
  assert.match(
    JSON.parse(held).source,
    /registered main checkout: 2 session journals/u,
  );
  assert.ok(!held.includes(main));
  assert.equal(existsSync(join(main, written.path)), false);
  // A divergence on another order still ends the shared prefix. Identical
  // later observations are two real events, not a second copied prefix.
  writeJournal(main, "cross-order", [
    { workOrder: "WO-998", event: "SessionStart" },
    {
      workOrder,
      role: "executor",
      event: "PreToolUse",
      toolStep: true,
      commandRun: true,
    },
  ]);
  writeJournal(root, "cross-order", [
    { workOrder: "WO-997", event: "SessionStart" },
    {
      workOrder,
      role: "executor",
      event: "PreToolUse",
      toolStep: true,
      commandRun: true,
    },
  ]);
  assert.equal((await metaRow(root)).metrics.commandsRun, 4);
  const journal = join(
    main,
    "docs/control/local/harness",
    `${digest("cross-order")}.jsonl`,
  );
  const journalBytes = readFileSync(journal, "utf8");
  writeFileSync(journal, "invalid-json\n");
  await assert.rejects(collectMeta(root), SyntaxError);
  writeFileSync(journal, journalBytes);
  const sidecar = journal.replace(/\.jsonl$/u, ".json");
  writeFileSync(sidecar, "invalid-json\n");
  await assert.rejects(collectMeta(root), SyntaxError);
  rmSync(sidecar);
  rmSync(journal);
  symlinkSync(join(root, "docs/control/local/process/usage.jsonl"), journal);
  await assert.rejects(
    collectMeta(root),
    /Supplemental meter observations must be contained/u,
  );
  rmSync(journal);
  // Malformed admitted observations are errors, never a discovery fallback.
  write(main, "docs/control/local/process/usage.jsonl", "invalid-json\n");
  await assert.rejects(collectMeta(root), SyntaxError);
  closeFixtureOrder(root);
  assert.equal((await metaRow(root)).metrics.hookMs, 21);
  assert.equal(
    writeOrderSnapshot(root, await collectMeta(root), workOrder).written,
    false,
  );
  assert.equal(readFileSync(join(root, written.path), "utf8"), held);
});

test("copied journal prefixes retain current attribution with missing or stale supplemental sidecars", async (t) => {
  const main = repo(t);
  const root = `${main}-current`;
  t.after(() => rmSync(root, { recursive: true, force: true }));
  runGit(main, ["branch", "-m", "main"], fixtureGitOptions);
  runGit(
    main,
    ["worktree", "add", "-q", "-b", "wo-999", root],
    fixtureGitOptions,
  );
  const workOrder = "WO-999";
  const session = "copied-attribution";
  const statePath = `docs/control/local/harness/${digest(session)}.json`;
  const prefix = [
    { role: "executor", event: "SessionStart" },
    { event: "PreToolUse", toolStep: true, commandRun: true },
    { event: "PostToolUse", hookTiming: { durationMs: 7 } },
    {
      workOrder: "WO-998",
      event: "PreToolUse",
      toolStep: true,
      commandRun: true,
    },
  ];
  writeJournal(main, session, [
    ...prefix,
    { workOrder, event: "PreToolUse", toolStep: true, commandRun: true },
  ]);
  writeJournal(root, session, prefix);
  write(root, statePath, json({ workOrder }));
  for (const supplemental of [null, "WO-998"]) {
    if (supplemental === null) rmSync(join(main, statePath), { force: true });
    else write(main, statePath, json({ workOrder: supplemental }));
    const row = await metaRow(root);
    assert.equal(
      row.metrics.commandsRun,
      2,
      `supplemental sidecar: ${supplemental}`,
    );
    assert.equal(row.metrics.hookMs, 7);
    assert.equal(
      row.dispatches.find((entry) => entry.role === "executor").hookMs,
      7,
    );
  }
  // The same command after divergence is a second event, even if its bytes
  // happen to equal the supplemental suffix. Explicit foreign attribution
  // inside the shared prefix never acquires the sidecar's order.
  writeJournal(root, session, [
    ...prefix,
    { workOrder, event: "SessionStart", role: "reviewer" },
    { workOrder, event: "PreToolUse", toolStep: true, commandRun: true },
  ]);
  assert.equal((await metaRow(root)).metrics.commandsRun, 3);
});

test("WO-170 the order's snapshot is its own bounded row, written only where its journals are", async (t) => {
  const root = repo(t);
  const workOrder = "WO-999";
  const path = "docs/evidence/WO-999/meta.json";
  assert.deepEqual(
    writeOrderSnapshot(root, await collectMeta(root), workOrder),
    {
      path,
      written: false,
      reason: "this checkout holds no session journal of WO-999",
    },
  );
  assert.equal(existsSync(join(root, path)), false);
  // The heaviest row the meter can hold: every role with every per-role value
  // observed and two dozen named correction units across three phases.
  const roles = dispatchKinds;
  const rows = [];
  for (const role of roles) {
    rows.push({ workOrder, role, event: "SessionStart" });
    for (let index = 0; index < 4; index++)
      rows.push({
        workOrder,
        role,
        event: "PostToolUse",
        toolStep: true,
        commandRun: true,
        byteReads: [{ startByte: 0, endByte: 123456 }],
        hookTiming: { durationMs: 12.345 },
        authorship: { durationMs: 1234, files: 12, bytes: 123456, commands: 3 },
      });
    rows.push({ workOrder, role, event: "PreToolUse", refused: true });
  }
  for (let index = 0; index < 24; index++)
    rows.push({
      workOrder,
      typedEvent: "OperatorCorrectionReceived",
      eventId: `correction:${index}`,
      phase: ["implementation", "verification", "finalReview"][index % 3],
      units: [`fixture-correction-unit-${String(index).padStart(2, "0")}`],
    });
  writeJournal(root, "heavy", rows);
  write(
    root,
    "docs/control/local/process/usage.jsonl",
    jsonLines(
      roles.map((role, index) =>
        usageRow(workOrder, role, `2026-09-27T0${index}:00:00.000Z`, 123456789),
      ),
    ),
  );
  const meta = await collectMeta(root);
  const result = writeOrderSnapshot(root, meta, workOrder);
  assert.equal(result.written, true, result.reason);
  assert.ok(result.bytes <= SNAPSHOT_BYTES, `${result.bytes} bytes`);
  const text = readFileSync(join(root, path), "utf8");
  assert.equal(Buffer.byteLength(text), result.bytes);
  const snapshot = JSON.parse(text);
  const row = meta.orders.find((value) => value.workOrder === workOrder);
  assert.equal(snapshot.kind, "order-meter-snapshot");
  assert.equal(snapshot.observedAt, meta.observedAt);
  assert.match(snapshot.source, /^the order's checkout: 1 session journal, /);
  assert.deepEqual(
    snapshot.orders.map((value) => value.workOrder),
    [workOrder],
  );
  const [own] = snapshot.orders;
  assert.deepEqual(own.metrics, row.metrics);
  assert.deepEqual(own.corrections, row.corrections);
  assert.deepEqual(own.directions, row.directions);
  assert.equal(own.metrics.operatorCorrections, 24);
  assert.equal(own.metrics.guardRefusals, roles.length);
  assert.deepEqual(Object.keys(own.usageByRole), roles);
  assert.equal(own.usageByRole.refuter.source, undefined);
  assert.deepEqual(
    own.dispatches.map((value) => value.role),
    roles,
  );
  // The snapshot reads back as the order's row where the journals are gone.
  rmSync(join(root, "docs/control/local"), { recursive: true, force: true });
  closeFixtureOrder(root);
  const reread = await metaRow(root);
  for (const key of [
    "guardRefusals",
    "stopRefusals",
    "operatorCorrections",
    "commandsRun",
    "bytesReadIntoContext",
    "tokens",
  ])
    assert.equal(reread.metrics[key], row.metrics[key], key);
  // A later observation replaces the file; meta --write writes the same row,
  // with the same conditions.
  const { metaMain } = await import("./meta.mjs");
  const quiet = async (args) => {
    const log = console.log;
    console.log = () => {};
    try {
      return await metaMain(args, root);
    } finally {
      console.log = log;
    }
  };
  await assert.rejects(
    quiet(["--write", path]),
    /^Error: Meter snapshot not written: WO-999 is closed; refresh retained usage from a linked worktree with registered main using npm run meta -- --write docs\/evidence\/WO-999\/meta\.json$/,
  );
  const segment = join(root, "docs/control/orders/WO-999.jsonl");
  writeFileSync(
    segment,
    readFileSync(segment, "utf8").split("\n").slice(0, 1).join("\n") + "\n",
  );
  await assert.rejects(
    quiet(["--write", path]),
    /^Error: Meter snapshot not written: this checkout holds no session journal of WO-999$/,
  );
  writeJournal(root, "later", rows.slice(0, 3));
  await quiet(["--write", path]);
  const features = join(root, "docs/control/FEATURES.md");
  assert.ok(existsSync(features), "meta renders the features inventory");
  const { writeFeatures } = await import("./features.mjs");
  writeFeatures(root, { check: true });
  writeFileSync(features, "stale\n");
  await assert.rejects(quiet(["--check"]), /stale docs\/control\/FEATURES.md/u);
  await quiet([]);
  writeFeatures(root, { check: true });
  const later = JSON.parse(readFileSync(join(root, path), "utf8"));
  assert.equal(later.orders[0].metrics.operatorCorrections, 0);
  assert.equal(later.orders.length, 1);
});

test("WO-170 a retained lane is read without following links or failing on a torn line", async (t) => {
  const root = repo(t);
  const workOrder = "WO-999";
  closeFixtureOrder(root);
  const lane = `docs/control/local/retained/${workOrder}`;
  write(
    root,
    `${lane}/process/usage.jsonl`,
    jsonLines([
      usageRow(workOrder, "executor", "2026-09-27T01:00:00.000Z", 100),
    ]) + '{"workOrder":"WO-999","ro',
  );
  // A link out of the lane, to a directory holding a usage copy, is not read.
  write(
    root,
    "outside/process/usage.jsonl",
    jsonLines([
      usageRow(workOrder, "verifier", "2026-09-27T02:00:00.000Z", 5000),
    ]),
  );
  symlinkSync(join(root, "outside"), join(root, lane, "linked"));
  const order = await metaRow(root);
  assert.deepEqual(Object.keys(order.usageByRole), ["executor"]);
  assert.equal(order.metrics.tokens, 100);
  assert.equal(
    order.usageByRole.executor.source,
    `retained usage copy ${lane}/process/usage.jsonl (1 unreadable line skipped)`,
  );
});

test("WO-170 recovery carries usage totals by role and each retained copy's digest, keeping a whole-meter row", async (t) => {
  const main = repo(t);
  const now = "2026-09-27T21:00:00.000Z";
  const first = jsonLines([
    usageRow("WO-997", "executor", "2026-09-20T01:00:00.000Z", 100),
    usageRow("WO-997", "verifier", "2026-09-20T02:00:00.000Z", 50),
    usageRow("WO-997", "verifier", "2026-09-20T03:00:00.000Z", 5),
  ]);
  write(main, "docs/control/local/retained/WO-997/process/usage.jsonl", first);
  const recovered = recoveredUsageSnapshot(main, "WO-997", null, now);
  assert.deepEqual(recovered, {
    schemaVersion: 1,
    kind: "order-meter-snapshot",
    observedAt: now,
    revision: null,
    source: "retained usage copies in the main checkout's lane",
    orders: [
      {
        workOrder: "WO-997",
        usageByRole: {
          executor: {
            dispatches: 1,
            totalTokens: 100,
            uncachedInputTokens: null,
            cacheReadTokens: null,
            cacheWriteTokens: null,
            outputTokens: null,
            costUsd: null,
            commandsRun: 2,
            stepCount: 3,
            durationMs: 1000,
          },
          verifier: {
            dispatches: 2,
            totalTokens: 55,
            uncachedInputTokens: null,
            cacheReadTokens: null,
            cacheWriteTokens: null,
            outputTokens: null,
            costUsd: null,
            commandsRun: 4,
            stepCount: 6,
            durationMs: 2000,
          },
        },
      },
    ],
    usageCopies: [
      { path: "process/usage.jsonl", sha256: digest(first), rows: 3 },
    ],
  });
  assert.equal(recoveredUsageSnapshot(main, "WO-990", null, now), null);
  // A whole-meter snapshot keeps the order's own row, without other orders,
  // deltas or unobserved dispatch values, and gains the recovered totals.
  const second = jsonLines([
    usageRow("WO-996", "reviewer", "2026-09-20T04:00:00.000Z", 7),
  ]);
  write(main, "docs/control/local/retained/WO-996/process/usage.jsonl", first);
  write(
    main,
    "docs/control/local/retained/WO-996/process.from-WO-995/usage.jsonl",
    second,
  );
  const prior = {
    schemaVersion: 1,
    observedAt: "2026-09-10T00:00:00.000Z",
    revision: "a".repeat(40),
    orders: [
      {
        workOrder: "WO-996",
        phase: "final-review",
        metrics: { gateMs: 5, tokens: 1 },
        dispatches: [
          { role: "executor", commandsRun: 3, stepCount: null, delta: {} },
          { role: "planner", commandsRun: null },
        ],
        usage: [{ role: "executor" }],
        coldStart: [{ role: "executor", bytes: 1 }],
        sizes: { "CLAUDE.md": 1 },
        declared: { hooks: 9 },
        delta: {},
      },
      { workOrder: "WO-995", metrics: {} },
    ],
    budgets: [],
  };
  Object.assign(prior.orders[0], {
    boundStops: {
      count: 1,
      stops: [
        {
          metric: "wallClockMs",
          at: now,
          role: "executor",
          workOrder: "WO-996",
        },
      ],
    },
    boundAcceptances: [{ metric: "wallClockMs", ceiling: 100, at: now }],
    afterStop: [{ nextEvent: "RepairRequested", delayMs: 60000 }],
  });
  const kept = recoveredUsageSnapshot(main, "WO-996", prior, now);
  assert.equal(kept.observedAt, prior.observedAt);
  assert.equal(kept.revision, prior.revision);
  assert.deepEqual(kept.usageRecovered, {
    observedAt: now,
    source: "retained usage copies in the main checkout's lane",
  });
  for (const field of ["boundStops", "boundAcceptances", "afterStop"])
    assert.deepEqual(kept.orders[0][field], prior.orders[0][field]);
  assert.deepEqual(kept.orders, [
    {
      workOrder: "WO-996",
      phase: "final-review",
      metrics: { gateMs: 5, tokens: 1 },
      boundStops: prior.orders[0].boundStops,
      boundAcceptances: prior.orders[0].boundAcceptances,
      afterStop: prior.orders[0].afterStop,
      usageByRole: {
        reviewer: {
          dispatches: 1,
          totalTokens: 7,
          uncachedInputTokens: null,
          cacheReadTokens: null,
          cacheWriteTokens: null,
          outputTokens: null,
          costUsd: null,
          commandsRun: 2,
          stepCount: 3,
          durationMs: 1000,
        },
      },
      dispatches: [{ role: "executor", commandsRun: 3 }],
      declared: { hooks: 9 },
    },
  ]);
  // A copy holding rows the snapshot does not carry (another order's, as in
  // WO-067's lane, or an unreadable line) is listed without its digest, so the
  // prune keeps its lane.
  assert.deepEqual(
    kept.usageCopies.map(({ path, sha256 }) => [path, sha256]),
    [["process.from-WO-995/usage.jsonl", digest(second)]],
  );
  assert.deepEqual(kept.uncarriedCopies, [
    { path: "process/usage.jsonl", rows: 3, carriedRows: 0 },
  ]);
  write(
    main,
    "docs/control/local/retained/WO-994/process/usage.jsonl",
    jsonLines([usageRow("WO-994", "executor", "2026-09-20T06:00:00.000Z", 9)]) +
      '{"workOrder":"WO-994","ro',
  );
  const torn = recoveredUsageSnapshot(main, "WO-994", null, now);
  assert.equal(torn.orders[0].usageByRole.executor.totalTokens, 9);
  assert.deepEqual(torn.usageCopies, []);
  assert.deepEqual(torn.uncarriedCopies, [
    { path: "process/usage.jsonl", rows: 2, carriedRows: 1 },
  ]);
  assert.equal(
    usageTotals([
      usageRow("WO-996", "planner", "2026-09-20T05:00:00.000Z", 1),
      {
        ...usageRow("WO-996", "planner", "x", 2),
        observation: {
          ...usageRow("WO-996", "planner", "x", 2).observation,
          scope: "session-cumulative",
        },
      },
    ]).planner.totalTokens,
    1,
  );
});
const fixtureGitOptions = { exec: true, stdio: ["ignore", "pipe", "pipe"] };
const snapshot = (root) => {
  const result = {};
  const walk = (base = "") => {
    for (const name of readdirSync(join(root, base), { withFileTypes: true })) {
      if (name.name === ".git") continue;
      const path = join(base, name.name);
      if (name.isDirectory()) walk(path);
      else if (name.isFile())
        result[path] = createHash("sha256")
          .update(readFileSync(join(root, path)))
          .digest("hex");
    }
  };
  walk();
  return result;
};
const writableOwnedTree = (path) => {
  // Git's background maintenance removes its own lock files (for example
  // .git/objects/maintenance.lock) while this walk runs; an entry that has
  // vanished needs no permission repair (WO-158-D016).
  try {
    const info = lstatSync(path);
    if (info.isSymbolicLink()) return;
    chmodSync(path, (info.mode & 0o777) | (info.isDirectory() ? 0o700 : 0o200));
    if (info.isDirectory())
      for (const entry of readdirSync(path))
        writableOwnedTree(join(path, entry));
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
};
// A record that shows every other host, as this repository's does, so the
// fixture's emit installs the complete bundle (WO-258). It names no Claude
// Code line, so only a case that reads no hook receipt writes it: the hook
// advises on a session line its record does not show.
// A host is on by an election or an attestation, never by an observed
// version (WO-275), so the fixture elects every host to emit every surface.
const electEveryHost = (root) => {
  const path = join(root, "dotln.config.json");
  const config = existsSync(path)
    ? JSON.parse(readFileSync(path, "utf8"))
    : { version: 1 };
  write(
    root,
    "dotln.config.json",
    json({
      ...config,
      features: {
        ...config.features,
        "host-codex": true,
        "host-copilot": true,
      },
    }),
  );
};
function repo(t, { runtime = false } = {}) {
  const root = realpathSync(createFixtureRoot(join(tmpdir(), "dotln-debt-")));
  t.after(() => {
    // Snapshot copies can retain read-only mount modes. Restore only this
    // fixture's owned entries, without following links back to installed roots.
    writableOwnedTree(root);
    // Git's default background maintenance can spawn a detached `gc` that
    // recreates .git/info/refs and .git/objects/info/packs after rimraf has
    // already walked those directories, throwing ENOTEMPTY on a race the fixture
    // does not own. Bounded retries let the owned removal converge once the
    // collection finishes, so the suite result stays decided by its assertions
    // rather than by whether a gc lands mid-teardown. Git's default background
    // maintenance is left in force; only the removal tolerates its residue.
    rmSync(root, {
      recursive: true,
      force: true,
      maxRetries: 10,
      retryDelay: 100,
    });
  });
  runGit(root, ["init", "-q", "-b", "wo-999"], fixtureGitOptions);
  excludeFixtureOwnership(root);
  assert.equal(
    realpathSync(
      runGit(root, ["rev-parse", "--show-toplevel"], fixtureGitOptions),
    ),
    root,
  );
  runGit(root, ["config", "user.name", "Fixture"], fixtureGitOptions);
  runGit(
    root,
    ["config", "user.email", "fixture@example.invalid"],
    fixtureGitOptions,
  );
  write(
    root,
    ".gitignore",
    "node_modules/\n.runtime/\n**/dist/\ndocs/control/local/\ndocs/intake/\n.dotln-owner.json\n",
  );
  write(root, "CLAUDE.md", "# Fixture floor\nPersonal source only.\n");
  write(
    root,
    "package.json",
    json({
      type: "module",
      scripts: { test: "node -e ''" },
    }),
  );
  write(root, "own.txt", "original\n");
  write(
    root,
    "scripts/resume.mjs",
    'console.log(JSON.stringify({workOrder:"WO-999",workOrderPath:"docs/work-orders/WO-999-fixture.md",phase:"active"}));\n',
  );
  write(
    root,
    "docs/control/orders/WO-999.jsonl",
    JSON.stringify({
      schemaVersion: 1,
      type: "WorkOrderActivated",
      workOrderId: "WO-999",
      workOrderPath: "docs/work-orders/WO-999-fixture.md",
      recordedAt: "2026-09-09T00:00:00.000Z",
    }) + "\n",
  );
  if (runtime) {
    mkdirSync(join(root, "node_modules/@dotln"), { recursive: true });
    for (const name of ["compiler", "kernel", "skeleton"]) {
      cpSync(
        join(source, `packages/${name}/dist`),
        join(root, `packages/${name}/dist`),
        { recursive: true, dereference: true },
      );
      // A replica mounts its installed runtime read-only. This fixture owns a
      // writable copy so its publication and deliberate-damage checks stay local.
      writableOwnedTree(join(root, `packages/${name}/dist`));
      cpSync(
        join(source, `packages/${name}/package.json`),
        join(root, `packages/${name}/package.json`),
      );
      symlinkSync(
        `../../packages/${name}`,
        join(root, `node_modules/@dotln/${name}`),
      );
    }
    // Skeleton dist and the control-plane library import the build-free
    // Beacon workspace, by package name and by path respectively (WO-070).
    cpSync(join(source, "packages/beacons"), join(root, "packages/beacons"), {
      recursive: true,
    });
    writableOwnedTree(join(root, "packages/beacons"));
    symlinkSync(
      "../../packages/beacons",
      join(root, "node_modules/@dotln/beacons"),
    );
    symlinkSync(
      join(source, "node_modules/typescript"),
      join(root, "node_modules/typescript"),
    );
  }
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    ["-c", "maintenance.auto=false", "commit", "-qm", "Fixture base"],
    fixtureGitOptions,
  );
  return root;
}

test("WO-146 Copilot readback selects the parent, follows changes, and preserves honest unknowns", (t) => {
  const root = repo(t);
  const env = {
    COPILOT_HOME: join(root, "copilot"),
    COPILOT_AGENT_SESSION_ID: "parent",
  };
  const path = "copilot/session-state/parent/events.jsonl";
  const start = {
    type: "session.start",
    timestamp: "2030-01-01T00:00:00.000Z",
    data: {
      sessionId: "parent",
      copilotVersion: "1.0.86",
      context: { cwd: root, gitRoot: root },
    },
  };
  const change = (
    newModel,
    reasoningEffort,
    timestamp = "2030-01-01T00:00:01.000Z",
  ) => ({
    type: "session.model_change",
    timestamp,
    data: { newModel, reasoningEffort, source: "model_picker" },
  });
  const save = (rows) =>
    write(root, path, rows.map(JSON.stringify).join("\n") + "\n");
  save([start, change("claude-sonnet-5", "high")]);
  write(
    root,
    "copilot/session-state/child/events.jsonl",
    [
      { ...start, data: { ...start.data, sessionId: "child" } },
      change("child-model", "low"),
    ]
      .map(JSON.stringify)
      .join("\n") + "\n",
  );
  const options = { env };
  let result = currentCopilotSession(root, options);
  assert.equal(result.model, "claude-sonnet-5");
  assert.equal(result.effort, "high");
  assert.equal(result.harness, "copilot-cli");
  assert.equal(result.source, "copilot-session-readback");
  assert.equal(result.harnessVersion, "1.0.86");
  save([
    start,
    change("claude-sonnet-5", "high"),
    change("gpt-6-astra", "xhigh", "2030-01-01T00:00:02.000Z"),
  ]);
  result = currentCopilotSession(root, options);
  assert.equal(result.model, "gpt-6-astra");
  assert.equal(result.effort, "xhigh");
  assert.doesNotMatch(
    JSON.stringify(result),
    /parent|child-model|sessionId|cwd|gitRoot/,
  );
  save([start, change("auto", null)]);
  result = currentCopilotSession(root, options);
  assert.equal(result.model, null);
  assert.equal(result.effort, null);
  assert.deepEqual(result.causes, [
    "model-auto-unresolved",
    "effort-unreported",
  ]);
  assert.match(renderCopilotSession(result), /unknown.*not effective effort/);
  assert.equal(
    currentCopilotSession(root, { env: {} }).causes[0],
    "session-unidentified",
  );
  assert.equal(
    currentCopilotSession(root, { env, sessionId: "missing" }).causes[0],
    "session-log-missing",
  );
  assert.equal(
    currentCopilotSession(root, { env, sessionId: "../parent" }).available,
    false,
  );
  save([
    { ...start, data: { ...start.data, context: { cwd: dirname(root) } } },
  ]);
  assert.equal(currentCopilotSession(root, options).available, false);
  save([
    {
      ...start,
      data: { ...start.data, context: { cwd: root, gitRoot: dirname(root) } },
    },
  ]);
  assert.equal(currentCopilotSession(root, options).available, false);
  write(root, path, "corrupt fixture\n");
  assert.equal(currentCopilotSession(root, options).available, false);
});

test("WO-146 Copilot counters deduplicate requests and do not turn checkpoints into token usage", () => {
  const row = {
    type: "model.model_call_success",
    timestamp: "2030-01-01T00:00:01.000Z",
    data: {
      callId: "one",
      responseUsage: {
        prompt_tokens: 10,
        completion_tokens: 3,
        total_tokens: 13,
        prompt_tokens_details: { cached_tokens: 2, cache_creation_tokens: 0 },
        completion_tokens_details: { reasoning_tokens: 1 },
      },
      responseChunk: { usage: { prompt_tokens: 99999 } },
      copilotUsage: { total_nano_aiu: 99999 },
    },
  };
  const observed = usageObservation([
    row,
    row,
    {
      type: "tool.execution_start",
      data: { toolCallId: "tool", toolName: "bash" },
    },
  ]);
  assert.equal(observed.source, "copilot-transcript-request-usage");
  assert.equal(observed.scope, "observed-requests-only");
  assert.match(observed.coverage, /not a session total/);
  assert.equal(observed.usage.totalTokens, 13);
  assert.equal(observed.usage.cachedInputTokens, 2);
  assert.equal(observed.usage.costUsd, null);
  assert.equal(observed.activity.commandsRun, 1);
  assert.equal(requireMeasuredUsage(observed).usage.totalTokens, 13);
  assert.equal(
    usageObservation([
      {
        type: "session.usage_checkpoint",
        data: { totalNanoAiu: 99999 },
      },
    ]).source,
    "unavailable",
  );
  const shutdown = usageObservation(
    [
      {
        type: "session.shutdown",
        timestamp: "2030-01-01T00:00:04.000Z",
        data: {
          totalNanoAiu: 99999,
          tokenDetails: {
            input: { tokenCount: 10 },
            cache_read: { tokenCount: 2 },
            cache_write: { tokenCount: 1 },
            output: { tokenCount: 3 },
          },
        },
      },
    ],
    { since: "2030-01-01T00:00:02.000Z" },
  );
  assert.equal(shutdown.scope, "session-cumulative");
  assert.equal(shutdown.usage.totalTokens, 16);
  assert.equal(shutdown.usage.costUsd, null);
  const credits = usageObservation(
    [
      {
        type: "session.usage_checkpoint",
        timestamp: "2030-01-01T00:00:02.000Z",
        data: { totalNanoAiu: 4_971_480_870_000 },
      },
    ],
    { since: "2030-01-01T00:00:01.000Z" },
  );
  assert.equal(credits.aiCredits, 4971.48087);
  assert.equal(credits.creditScope, "session-cumulative");
  assert.equal(credits.creditSource, "copilot-session.usage_checkpoint");
  assert.equal(credits.usage.totalTokens, null);
  assert.equal(credits.usage.costUsd, null);
  assert.equal(
    usageObservation([
      {
        type: "session.shutdown",
        timestamp: "2030-01-01T00:00:03.000Z",
        data: { totalNanoAiu: -1 },
      },
    ]).aiCredits,
    null,
  );
});

test("WO-146 credit-only and incomplete-token logs remain recordable without inventing tokens", (t) => {
  const root = repo(t);
  const env = {
    COPILOT_HOME: join(root, "copilot"),
    COPILOT_AGENT_SESSION_ID: "credits",
  };
  const start = {
    type: "session.start",
    timestamp: "2030-01-01T00:00:00.000Z",
    data: { sessionId: "credits", context: { cwd: root, gitRoot: root } },
  };
  for (const tokenDetails of [undefined, {}, { input: { tokenCount: 2 } }]) {
    write(
      root,
      "copilot/session-state/credits/events.jsonl",
      [
        start,
        {
          type: "session.shutdown",
          timestamp: "2030-01-01T00:00:01.000Z",
          data: {
            totalNanoAiu: 1_000_000_000,
            ...(tokenDetails ? { tokenDetails } : {}),
          },
        },
      ]
        .map(JSON.stringify)
        .join("\n") + "\n",
    );
    const observation = collectSessionUsage(root, { env });
    assert.doesNotThrow(() =>
      recordUsageObservation(root, {
        workOrder: "WO-146",
        role: "executor",
        observation,
      }),
    );
    assert.equal(observation.aiCredits, 1);
    assert.equal(observation.creditSource, "copilot-session.shutdown");
    assert.equal(observation.creditObservedAt, "2030-01-01T00:00:01.000Z");
    assert.equal(observation.creditScope, "session-cumulative");
    assert.equal(observation.source, "unavailable");
    assert.equal(observation.cause, "session-token-counters-unavailable");
    assert.equal(observation.usage.totalTokens, null);
    assert.equal(observation.usage.costUsd, null);
  }
});

test("every dispatch kind records usage, and an unknown one is refused", (t) => {
  const root = repo(t);
  const observation = {
    ...usageRow("WO-999", "router", "2026-09-27T00:00:00.000Z", 1).observation,
    source: "unavailable",
  };
  for (const role of dispatchKinds)
    assert.doesNotThrow(
      () =>
        recordUsageObservation(root, {
          workOrder: "WO-999",
          role,
          observation,
        }),
      role,
    );
  assert.throws(
    () =>
      recordUsageObservation(root, {
        workOrder: "WO-999",
        role: "invented",
        observation,
      }),
    /dispatch kind/,
  );
});

test("WO-210 discovery recognizes each effort control and records only advertised values", (t) => {
  const root = repo(t);
  for (const [name, help, control, values] of [
    [
      "copilot-cli",
      "--reasoning-effort none|minimal|low|medium|high|xhigh|max",
      "--reasoning-effort",
      ["none", "minimal", "low", "medium", "high", "xhigh", "max"],
    ],
    [
      "copilot-cli",
      '--reasoning-effort <level> (choices: "low", "medium", "high")',
      "--reasoning-effort",
      ["low", "medium", "high"],
    ],
    [
      "codex-cli",
      "-c, --config <key=value>\n    Override configuration",
      "-c model_reasoning_effort=<value>",
      "unknown",
    ],
    [
      "claude-code",
      "--effort <level>                      Effort level for the current session\n                                     (low, medium, high, xhigh, max)\n  --other <setting>",
      "--effort",
      ["low", "medium", "high", "xhigh", "max"],
    ],
    [
      "codex-cli",
      "-c, --config <key=value>\n  --effort <level> (low, medium,\n      high, xhigh)\n  --other <setting>",
      "--effort",
      ["low", "medium", "high", "xhigh"],
    ],
    [
      "claude-code",
      "--effort <level>\n  --other <setting>",
      "--effort",
      "unknown",
    ],
  ]) {
    const row = probeHarness(
      name,
      (_command, args) => ({
        status: 0,
        stdout: args[0] === "--version" ? "0.162.1" : help,
      }),
      {},
    );
    assert.equal(row.probe.effortSelectorPresent, true);
    assert.equal(row.probe.effortSelector.control, control);
    assert.deepEqual(row.probe.effortSelector.values, values);
    assert.equal(row.probe.readbackChannelPresent, false);
    write(
      root,
      "docs/discovery/environment.json",
      json({
        effortReadbackProbe: { harnesses: { [name]: { versions: [] } } },
      }),
    );
    discoverHarness(root, name, () => row);
    const stored = JSON.parse(
      readFileSync(join(root, "docs/discovery/environment.json"), "utf8"),
    ).effortReadbackProbe.harnesses[name];
    assert.deepEqual(stored.sessionEffortSelector, row.probe.effortSelector);
    assert.equal(stored.effectiveEffortReadback, undefined);
    const established = {
      classification: "observed",
      control,
      values: ["low", "medium", "high"],
      source: "fixture measured selector",
    };
    stored.sessionEffortSelector = established;
    write(
      root,
      "docs/discovery/environment.json",
      json({ effortReadbackProbe: { harnesses: { [name]: stored } } }),
    );
    discoverHarness(root, name, () => ({
      ...row,
      probe: {
        ...row.probe,
        effortSelector: { ...row.probe.effortSelector, values: "unknown" },
      },
    }));
    assert.deepEqual(
      JSON.parse(
        readFileSync(join(root, "docs/discovery/environment.json"), "utf8"),
      ).effortReadbackProbe.harnesses[name].sessionEffortSelector,
      established,
    );
  }
  assert.equal(
    probeHarness(
      "copilot-cli",
      (_command, args) => ({
        status: 0,
        stdout:
          args[0] === "--version"
            ? "1.0.94"
            : "--reasoning-effort-extra <value>",
      }),
      {},
    ).probe.effortSelectorPresent,
    false,
  );
});

test("discovery gives a record its versions list, records a version and a line once, says already recorded on a rerun and names an unparsable record (WO-259)", (t) => {
  const root = repo(t);
  const path = join(root, "docs/discovery/environment.json");
  const row = probeHarness(
    "claude-code",
    (_command, args) => ({
      status: 0,
      stdout:
        args[0] === "--version" ? "2.1.263" : "--effort <level> (low, max)",
    }),
    { CLAUDE_EFFORT: "max" },
  );
  write(
    root,
    "docs/discovery/environment.json",
    json({ effortReadbackProbe: { harnesses: { "claude-code": {} } } }),
  );
  const first = discoverHarness(root, "claude-code", () => row);
  assert.equal(first.status, "recorded");
  const stored = () =>
    JSON.parse(readFileSync(path, "utf8")).effortReadbackProbe.harnesses[
      "claude-code"
    ];
  assert.equal(stored().versions.length, 1);
  assert.equal(stored().versions[0].value, "2.1.263");
  assert.deepEqual(
    stored().versionLines.map((line) => line.line),
    ["2.1"],
  );
  const bytes = readFileSync(path);
  const second = discoverHarness(root, "claude-code", () => ({
    ...row,
    observedAt: "2030-01-01T00:00:00.000Z",
  }));
  assert.equal(second.status, "already recorded");
  assert.deepEqual(second.recorded, {
    version: false,
    line: false,
    selector: false,
    readback: false,
  });
  assert.deepEqual(readFileSync(path), bytes, "nothing new is written");
  // A newer patch on the same line records its version, not a second line.
  const patch = discoverHarness(root, "claude-code", () => ({
    ...row,
    value: "2.1.264",
  }));
  assert.equal(patch.status, "recorded");
  assert.equal(stored().versions.length, 2);
  assert.equal(stored().versionLines.length, 1);
  // A record that cannot be parsed, or holds no harness record, is named.
  writeFileSync(path, '{"effortReadbackProbe":');
  assert.throws(
    () => discoverHarness(root, "claude-code", () => row),
    /^Error: docs\/discovery\/environment\.json cannot be parsed \(.+\); repair it, then rerun the probe$/u,
  );
  write(root, "docs/discovery/environment.json", json({}));
  assert.throws(
    () => discoverHarness(root, "claude-code", () => row),
    /docs\/discovery\/environment\.json holds no effortReadbackProbe\.harnesses record/u,
  );
});

test("discovery keeps an evidence-backed selector for another control and keeps every advertised level name", (t) => {
  const root = repo(t);
  const probe = (name, help) =>
    probeHarness(
      name,
      (_command, args) => ({
        status: 0,
        stdout: args[0] === "--version" ? "0.170.0" : help,
      }),
      {},
    );
  const discovered = (name, record, row) => {
    write(
      root,
      "docs/discovery/environment.json",
      json({ effortReadbackProbe: { harnesses: { [name]: record } } }),
    );
    discoverHarness(root, name, () => row);
    return JSON.parse(
      readFileSync(join(root, "docs/discovery/environment.json"), "utf8"),
    ).effortReadbackProbe.harnesses[name].sessionEffortSelector;
  };
  // The installed record names its measured config key and evidence file.
  const measured = JSON.parse(
    readFileSync(join(source, "docs/discovery/environment.json"), "utf8"),
  ).effortReadbackProbe.harnesses["codex-cli"];
  assert.ok(measured.sessionEffortSelector.evidence);
  for (const help of [
    "-c, --config <key=value>\n  --effort <level> (low, high)",
    "--effort <level>  levels: low|medium|high|xhigh|max|turbo\n  --other <setting>",
    "-c, --config <key=value>\n    Override configuration",
  ])
    assert.deepEqual(
      discovered(
        "codex-cli",
        { ...structuredClone(measured), versions: [] },
        probe("codex-cli", help),
      ),
      measured.sessionEffortSelector,
    );
  // The same control, or a record without an evidence file, takes the
  // advertised values.
  const sameControl = probe("codex-cli", "--effort <level> (low, high)");
  assert.deepEqual(
    discovered(
      "codex-cli",
      {
        versions: [],
        sessionEffortSelector: {
          ...measured.sessionEffortSelector,
          control: "--effort",
        },
      },
      sameControl,
    ),
    sameControl.probe.effortSelector,
  );
  const unbacked = probe("codex-cli", "--effort <level> (low, high)");
  assert.deepEqual(
    discovered(
      "codex-cli",
      {
        versions: [],
        sessionEffortSelector: {
          classification: "observed",
          control: "-c model_reasoning_effort=<level>",
          values: ["low", "medium", "high", "xhigh", "max"],
        },
      },
      unbacked,
    ),
    unbacked.probe.effortSelector,
  );
  // A list read across its line breaks keeps every name, and a level DotLn
  // does not know is recorded beside the known ones.
  for (const [name, help, values] of [
    [
      "copilot-cli",
      "--reasoning-effort <level>\n    Set the level [possible values: none, minimal,\n    low, medium, high, xhigh,\n    max]\n  --context <tier>",
      ["none", "minimal", "low", "medium", "high", "xhigh", "max"],
    ],
    [
      "codex-cli",
      '-c, --config <key=value>\n  --effort <level>  Reasoning effort (choices: "low",\n      "medium", "high", "turbo")\n  --other <setting>',
      ["low", "medium", "high", "turbo"],
    ],
    [
      "copilot-cli",
      "--reasoning-effort <level>\n    Set the level [possible values: low, medium, high, ultra]",
      ["low", "medium", "high", "ultra"],
    ],
    [
      "claude-code",
      "--effort <level>   Effort level\n                   (minimal, low, medium, or turbo)\n  --other <setting>",
      ["minimal", "low", "medium", "turbo"],
    ],
    [
      "copilot-cli",
      "--reasoning-effort low|high|extreme",
      ["low", "high", "extreme"],
    ],
    [
      "copilot-cli",
      "--reasoning-effort <level>\n          Set the reasoning effort level [possible values: none, minimal, low, medium, high, xhigh, max]\n      --context <tier>\n          Set the context window tier [possible values: default, long_context]",
      ["none", "minimal", "low", "medium", "high", "xhigh", "max"],
    ],
    // A commander help ends its choices with keys such as default: or preset:.
    [
      "claude-code",
      '--effort <level>  Effort level for the current session (choices: "low",\n                    "medium", "high", "xhigh", "max", default:\n                    "high")\n  --other <setting>',
      ["low", "medium", "high", "xhigh", "max"],
    ],
    [
      "claude-code",
      '--effort [level]  Effort level (choices: "low", "high", preset: "high")',
      ["low", "high"],
    ],
    [
      "claude-code",
      '--effort <level>  Effort level (choices: "minimal", "max", env: CLAUDE_EFFORT)',
      ["minimal", "max"],
    ],
    [
      "claude-code",
      '--effort <level>  Effort level (choices: "low", "max", "default": "high")',
      ["low", "max"],
    ],
    ["claude-code", "--effort <level> (json, text)", "unknown"],
  ]) {
    const row = probe(name, help);
    assert.deepEqual(row.probe.effortSelector.values, values);
    assert.deepEqual(
      discovered(name, { versions: [] }, row),
      row.probe.effortSelector,
    );
  }
});

test("WO-146 discovery admits the Copilot executable without declaring effective effort", (t) => {
  const root = repo(t);
  const commands = [];
  const observed = probeHarness(
    "copilot-cli",
    (command, args) => {
      commands.push([command, ...args]);
      return {
        status: 0,
        stdout:
          args[0] === "--version"
            ? "GitHub Copilot CLI 1.0.86"
            : "--model --allow-all",
      };
    },
    {},
  );
  assert.deepEqual(commands, [
    ["copilot", "--version"],
    ["copilot", "--help"],
  ]);
  assert.equal(observed.probe.readbackChannelPresent, false);
  write(
    root,
    "docs/discovery/environment.json",
    json({
      effortReadbackProbe: { harnesses: { "copilot-cli": { versions: [] } } },
    }),
  );
  const result = discoverHarness(root, "copilot-cli", () => observed);
  assert.equal(result.harness, "copilot-cli");
  const stored = JSON.parse(
    readFileSync(join(root, "docs/discovery/environment.json"), "utf8"),
  ).effortReadbackProbe.harnesses["copilot-cli"];
  assert.equal(stored.versionLines[0].line, "1.0");
  assert.equal(stored.effectiveEffortReadback, undefined);
});

test("WO-146 Copilot briefing warns outside its observed version line without refusing readback", async (t) => {
  const root = repo(t);
  const keys = ["COPILOT_HOME", "COPILOT_AGENT_SESSION_ID", "CODEX_THREAD_ID"];
  const prior = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  t.after(() => {
    for (const key of keys) {
      if (prior[key] === undefined) delete process.env[key];
      else process.env[key] = prior[key];
    }
  });
  process.env.COPILOT_HOME = join(root, "copilot");
  process.env.COPILOT_AGENT_SESSION_ID = "parent";
  delete process.env.CODEX_THREAD_ID;
  write(
    root,
    "docs/discovery/environment.json",
    json({
      effortReadbackProbe: {
        harnesses: {
          "copilot-cli": {
            versionLines: [{ line: "1.0", classification: "observed" }],
          },
        },
      },
    }),
  );
  for (const copilotVersion of ["1.0.86", "2.0.0"]) {
    write(
      root,
      "copilot/session-state/parent/events.jsonl",
      [
        {
          type: "session.start",
          timestamp: "2030-01-01T00:00:00.000Z",
          data: { sessionId: "parent", copilotVersion, context: { cwd: root } },
        },
        {
          type: "session.model_change",
          timestamp: "2030-01-01T00:00:01.000Z",
          data: { newModel: "gpt-6-astra", reasoningEffort: "xhigh" },
        },
      ]
        .map(JSON.stringify)
        .join("\n") + "\n",
    );
    const report = await currentHarnessSessionReport(root);
    assert.equal(report.session.available, true);
    assert.equal(report.session.harnessVersion, copilotVersion);
    if (copilotVersion === "2.0.0")
      assert.match(report.text, /leaves observed lines 1\.0/);
    else assert.doesNotMatch(report.text, /leaves observed lines/);
  }
});

test("WO-146 planning actors admit Copilot independently of a Claude or GPT model", async (t) => {
  const { readOverrides } = await import("./lib/plan-receipts.mjs");
  const root = repo(t);
  const event = {
    schemaVersion: 1,
    type: "PlanHoldOverridden",
    recordedAt: "2030-01-02T00:00:00.000Z",
    receiptId: "2030-01-02-planning-fixture-001",
    receiptHash: `sha256:${"0".repeat(64)}`,
    holdId: `hold-${"1".repeat(24)}`,
    reason: "Synthetic operator authorization",
    captureHash: `sha256:${"2".repeat(64)}`,
    actor: {
      harness: "copilot-cli",
      harnessVersion: "1.0.86",
      model: "claude-sonnet-5",
      effort: "xhigh",
      source: "operator-attested",
    },
  };
  for (const model of ["claude-sonnet-5", "gpt-6-astra"]) {
    event.actor.model = model;
    write(
      root,
      "docs/control/plan-refutations.jsonl",
      JSON.stringify(event) + "\n",
    );
    assert.equal(readOverrides(root)[0].actor.harness, "copilot-cli");
  }
  event.actor.harness = "not-a-harness";
  write(
    root,
    "docs/control/plan-refutations.jsonl",
    JSON.stringify(event) + "\n",
  );
  assert.throws(() => readOverrides(root), /invalid override actor/);
});

test("WO-146 two actual completions retain Copilot, their different models and operator attestations", (t) => {
  for (const model of ["claude-sonnet-5", "gpt-6-astra"]) {
    const root = repo(t, { runtime: true });
    copyFixtureFiles(
      source,
      root,
      "scripts/test-process-debt.fixture-inputs.json",
      "process-debt harness CLI",
    );
    copyFixtureFiles(
      source,
      root,
      "scripts/test-process-debt.fixture-inputs.json",
      "process-debt lifecycle CLI",
    );
    cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
      recursive: true,
    });
    for (const name of ["compiler", "kernel", "skeleton"])
      cpSync(
        join(source, `packages/${name}/src`),
        join(root, `packages/${name}/src`),
        { recursive: true },
      );
    write(
      root,
      "docs/work-orders/WO-999-fixture.md",
      "# WO-999 fixture\n\n**Model:** any capable model.\n**Effort:** executor any; verifier any; reviewer any.\n",
    );
    const env = {
      ...process.env,
      CODEX_THREAD_ID: "",
      COPILOT_AGENT_SESSION_ID: "fixture-session",
      COPILOT_HOME: join(root, "copilot"),
    };
    seedHarnessWriter(root, {
      actorId: usageSessionKey("fixture-session"),
      worktree: root,
      owner: { pid: process.pid, source: "parent" },
      reservedAt: new Date().toISOString(),
    });
    const run = (...args) =>
      spawnSync(process.execPath, ["scripts/resume.mjs", ...args], {
        cwd: root,
        encoding: "utf8",
        env,
        timeout: 30_000,
      });
    const adapter = (...args) =>
      spawnSync(process.execPath, ["scripts/harness.mjs", ...args], {
        cwd: root,
        encoding: "utf8",
        env,
        timeout: 30_000,
      });
    const empty = adapter("usage", "fixture-session");
    assert.equal(empty.status, 0, empty.stderr);
    assert.equal(JSON.parse(empty.stdout).cause, "active-dispatch-unavailable");
    const begun = adapter("begin", "fixture-session", "executor");
    assert.equal(begun.status, 0, begun.stderr);
    const timestamp = new Date().toISOString();
    write(
      root,
      "copilot/session-state/fixture-session/events.jsonl",
      [
        {
          type: "session.start",
          timestamp,
          data: {
            sessionId: "fixture-session",
            copilotVersion: "1.0.86",
            context: { cwd: root, gitRoot: root },
          },
        },
        {
          type: "session.model_change",
          timestamp,
          data: { newModel: model, reasoningEffort: "high" },
        },
        {
          type: "model.model_call_success",
          timestamp,
          data: {
            callId: "request",
            responseUsage: {
              prompt_tokens: 10,
              completion_tokens: 3,
              total_tokens: 13,
            },
          },
        },
      ]
        .map(JSON.stringify)
        .join("\n") + "\n",
    );
    const measured = adapter("usage", "fixture-session");
    assert.equal(measured.status, 0, measured.stderr);
    assert.equal(JSON.parse(measured.stdout).usage.totalTokens, 13);
    const explicit = spawnSync(
      process.execPath,
      ["scripts/harness.mjs", "usage", "fixture-session"],
      {
        cwd: root,
        encoding: "utf8",
        env: { ...env, COPILOT_AGENT_SESSION_ID: "" },
      },
    );
    assert.equal(explicit.status, 0, explicit.stderr);
    assert.equal(JSON.parse(explicit.stdout).usage.totalTokens, 13);
    assert.equal(
      JSON.parse(explicit.stdout).currentSession.source,
      "copilot-session-readback",
    );
    const completed = run(
      "implementation-ready",
      "--harness",
      "copilot-cli",
      "--harness-version",
      "1.0.86",
      "--model",
      model,
      "--effort",
      "xhigh",
      "--source",
      "operator-attested",
    );
    assert.equal(completed.status, 0, completed.stderr);
    assert.equal(harnessWriterView(root).reserved, false);
    const event = readFileSync(
      join(root, "docs/control/orders/WO-999.jsonl"),
      "utf8",
    )
      .trim()
      .split("\n")
      .map(JSON.parse)
      .at(-1);
    assert.equal(event.actor.harness, "copilot-cli");
    assert.equal(event.actor.model, model);
    assert.equal(
      event.actor.effort,
      "xhigh",
      "selected high does not overwrite supplied xhigh",
    );
    assert.equal(event.actor.source, "operator-attested");
    const status = run("status");
    assert.equal(status.status, 0, status.stderr);
    assert.match(status.stdout, /harness copilot-cli/);
    assert.ok(status.stdout.includes(model));
  }
});

const input = (root, event, session = "fixture", extra = {}) => ({
  cwd: root,
  hook_event_name: event,
  session_id: session,
  ...extra,
});
const config = (root, name) =>
  JSON.parse(
    readFileSync(join(root, `.claude/hooks/${name}.mjs`), "utf8").match(
      /await runHarnessHook\(([\s\S]*), feedbackBoundary(?:, input(?:, rawInput(?:, control)?)?)?\);/,
    )[1],
  );
const statePath = (root, session = "fixture") =>
  join(
    root,
    `docs/control/local/harness/${createHash("sha256").update(session).digest("hex")}.json`,
  );
const advisoryRows = (root, session = "fixture") => {
  const path = statePath(root, session).replace(/\.json$/, ".jsonl");
  return existsSync(path)
    ? readFileSync(path, "utf8")
        .trim()
        .split("\n")
        .map(JSON.parse)
        .filter((row) => row.delegated)
    : [];
};

test("WO-132 VER-002 F1 / VER-003 F1 output redirects distinguish append filenames from descriptor operands", () => {
  const dist = "packages/skeleton/dist/src/harness-command.js";
  for (const [command, paths] of [
    [`ls scripts >&${dist}`, [dist]],
    [`ls scripts 1>&${dist}`, [dist]],
    [`ls scripts >>&${dist}`, [dist]],
    [`head -5 fixture.ts >& ${dist}`, [dist]],
    ["grep value fixture.ts >&./node_modules/y", ["./node_modules/y"]],
    [`ls scripts &>${dist}`, [dist]],
    ["ls scripts > fixture.ts 2>&1", ["fixture.ts"]],
    ["ls scripts 2>&-", []],
    ["ls scripts >&-", []],
    ["ls scripts 2>& 1", []],
    ["grep -n value fixture.ts 2>&1 | head -3", []],
    // zsh's append operator always opens a file, including numeric/dash names.
    ["echo marker >>&1", ["1"]],
    ["echo marker >>&-", ["-"]],
    ["echo marker >>& 1", ["1"]],
    ["echo marker >>& -", ["-"]],
    ["echo marker 1>>&1", ["1"]],
    ["ls scripts >>&1", ["1"]],
    ["head -1 fixture.ts >>&-", ["-"]],
  ])
    assert.deepEqual(shellWritePaths(command), paths, command);
  // Input duplication, a missing operand and expanded operands stay opaque.
  for (const command of [
    "ls scripts <&fixture.ts",
    "ls scripts >&",
    "ls scripts >&$TARGET",
    "ls scripts >&*.js",
    "ls scripts >>&",
    "ls scripts >>&$TARGET",
    "ls scripts >>&*.js",
  ])
    assert.equal(shellWritePaths(command), null, command);
});

test("WO-132 VER-004 F1 shell-special redirect operands stay opaque", () => {
  const dist = "packages/skeleton/dist/src/harness-command.js";
  for (const command of [
    `ls scripts >!${dist}`,
    `ls scripts 1>!${dist}`,
    `ls scripts >>!${dist}`,
    `ls scripts >&!${dist}`,
    `ls scripts >>&!${dist}`,
    `ls scripts &>!${dist}`,
    `ls scripts &>>!${dist}`,
    `head -1 fixture.ts >!/fixture/${dist}`,
    "grep value fixture.ts >!./node_modules/y",
    `echo x >!${dist}`,
  ])
    assert.equal(shellWritePaths(command), null, command);

  // Both operand branches must reject the class, including a separate word.
  // '=' can expand a command path in zsh; neither glyph is a literal prefix
  // that this shell-independent adapter can safely send to gateInputPath.
  for (const operator of [">", ">>", ">&", ">>&", "&>", "&>>"])
    for (const descriptor of ["", "1", "2"])
      for (const spacing of ["", " "])
        for (const prefix of ["!", "="])
          for (const path of [dist, "/fixture/" + dist, "./node_modules/y"]) {
            const command = `echo x ${descriptor}${operator}${spacing}${prefix}${path}`;
            assert.equal(shellWritePaths(command), null, command);
          }

  // Ordinary path prefixes and literal punctuation later in a path retain
  // their destinations. In particular, VER-003's dash append file stays a file.
  for (const path of [
    "scratch",
    "1",
    ".scratch",
    "_scratch",
    "/tmp/scratch",
    "./!scratch",
    "./=scratch",
    "-",
  ])
    for (const operator of [">", ">>", ">>&", "&>", "&>>"])
      assert.deepEqual(shellWritePaths(`echo x ${operator} ${path}`), [path]);
});

test("WO-132 spawn and classification advisories delegate to host permissions while live-gate writes remain denied", (t) => {
  const root = repo(t);
  emitHarness(root);
  const invoke = (extra) => {
    const run = spawnSync(process.execPath, [".claude/hooks/permissions.mjs"], {
      cwd: root,
      encoding: "utf8",
      input: JSON.stringify(input(root, "PreToolUse", `${root}:spawn`, extra)),
    });
    assert.equal(run.status, 0, run.stderr);
    const response = JSON.parse(run.stdout);
    return {
      ...response.hookSpecificOutput,
      systemMessage: response.systemMessage,
    };
  };
  const agent = {
    description: "Read-only survey",
    prompt: "Summarize the orders",
    subagent_type: "Explore",
  };
  const missingCounter = invoke({ tool_name: "Agent", tool_input: agent });
  assert.equal(missingCounter.permissionDecision, undefined);
  assert.match(missingCounter.systemMessage, /subagent.*counter missing/);
  const repeatedBudget = invoke({
    tool_name: "Task",
    tool_input: { ...agent, isolation: "worktree" },
  });
  assert.equal(repeatedBudget.permissionDecision, undefined);
  assert.equal(repeatedBudget.systemMessage, undefined);
  assert.match(
    advisoryRows(root, `${root}:spawn`).at(-1).advisory,
    /subagent.*counter missing/,
  );
  const remote = invoke({
    tool_name: "Agent",
    tool_input: { ...agent, isolation: "remote" },
  });
  assert.equal(remote.permissionDecision, undefined);
  assert.match(remote.systemMessage, /Remote subagents/);
  assert.doesNotMatch(remote.systemMessage, /host facts/);
  const unknown = invoke({
    tool_name: "SomeNewTool",
    tool_input: { anything: true },
  });
  assert.equal(unknown.permissionDecision, undefined);
  assert.equal(
    unknown.systemMessage,
    "DotLn advisory: command classification: Unclassified effectful tool: SomeNewTool; host permissions decide.",
  );
  assert.equal(
    invoke({ tool_name: "SomeNewTool", tool_input: { anything: true } })
      .systemMessage,
    undefined,
  );
  assert.match(
    advisoryRows(root, `${root}:spawn`).at(-1).advisory,
    /Unclassified effectful tool: SomeNewTool/,
  );
  // A spawn during a live gate is admitted too: the subagent's own writes
  // are refused one by one while the gate holds its inputs.
  const active = beginGateRun(root, "npm test");
  try {
    assert.notEqual(
      invoke({ tool_name: "Agent", tool_input: agent }).permissionDecision,
      "deny",
    );
    const refused = invoke({
      tool_name: "Write",
      tool_input: { file_path: join(root, "package.json"), content: "{}" },
    });
    assert.equal(refused.permissionDecision, "deny");
    // The session's own route out of its gate is admitted while the gate
    // holds the tree, in both harnesses, and the refusal names it. The
    // harness stop tools and the exact stop command change no gate input;
    // the gate itself stays refused until it ends (WO-044).
    assert.match(
      refused.permissionDecisionReason,
      /Stop that gate from this session with node scripts\/harness\.mjs evidence --stop \(admitted now; it ends at its next boundary and records completed tasks as stopped, supplying no pass\) or the harness's own task-stop tool, or wait for it to finish\./,
    );
    for (const name of ["TaskStop", "KillShell"])
      assert.notEqual(
        invoke({ tool_name: name, tool_input: { task_id: "gate" } })
          .permissionDecision,
        "deny",
        name,
      );
    for (const command of [
      "node scripts/harness.mjs evidence --stop",
      "npm run harness -- evidence --stop",
    ])
      assert.notEqual(
        invoke({ tool_name: "Bash", tool_input: { command } })
          .permissionDecision,
        "deny",
        command,
      );
    for (const command of [
      "node scripts/harness.mjs evidence",
      "node scripts/harness.mjs evidence --stop && npm run build",
      "npm run harness -- evidence --stop --force",
    ])
      assert.equal(
        invoke({ tool_name: "Bash", tool_input: { command } })
          .permissionDecision,
        "deny",
        command,
      );
    assert.equal(
      invoke({
        tool_name: "Bash",
        tool_input: {
          command: "node scripts/harness.mjs evidence --stop",
          workdir: "scripts",
        },
      }).permissionDecision,
      "deny",
      "the stop command is reviewed at the root only",
    );
  } finally {
    active.release();
  }
});

const state = (root, session = "fixture") =>
  JSON.parse(readFileSync(statePath(root, session), "utf8"));
const gate = (root, checkId = "fixture:tree-check", exitCode = 0) => ({
  checkId,
  treeHash: gateTreeHash(root),
  subject: checkId === "npm test" ? gateCodeIdentity(root) : gateTreeHash(root),
  ...(checkId === "npm test" ? { codeIdentity: gateCodeIdentity(root) } : {}),
  durationMs: 17,
  exitCode,
  executed: true,
  evidenceRef: "fixture-executable-observation",
  recordedAt: new Date().toISOString(),
});

test("tree evidence matches Git objects, reuses any successful session and invalidates on one byte", (t) => {
  const root = repo(t);
  assert.equal(
    gateTreeHash(root),
    runGit(root, ["rev-parse", "HEAD^{tree}"], fixtureGitOptions),
  );
  const first = gate(root);
  recordGateChecks(root, [
    { ...first, session: "first" },
    { ...first, exitCode: 1, session: "second" },
  ]);
  assert.equal(
    findGateCheck(root, first.checkId, first.treeHash).session,
    "first",
  );
  assert.equal(requireGateChecks(root, [first.checkId]), first.treeHash);
  write(root, "own.txt", "original!\n");
  assert.throws(() => requireGateChecks(root, [first.checkId]), /stale/);
  write(root, ".gitattributes", "*.txt text eol=lf\n");
  write(root, "line.txt", "windows\r\nline\r\n");
  symlinkSync("line.txt", join(root, "link.txt"));
  runGit(root, ["add", "."], fixtureGitOptions);
  assert.equal(
    gateTreeHash(root),
    runGit(root, ["write-tree"], fixtureGitOptions),
  );
});

test("concurrent evidence writers retain every successful row", async (t) => {
  const root = repo(t),
    path = new URL("./lib/gate-evidence.mjs", import.meta.url).href;
  await Promise.all(
    Array.from(
      { length: 6 },
      (_, id) =>
        new Promise((done, fail) => {
          const child = spawn(
            process.execPath,
            [
              "--input-type=module",
              "-e",
              `import {recordGateChecks} from ${JSON.stringify(path)}; recordGateChecks(process.argv[1], [JSON.parse(process.argv[2])]);`,
              root,
              JSON.stringify({ ...gate(root), evidenceRef: `fixture-${id}` }),
            ],
            { stdio: "ignore" },
          );
          child.on("error", fail);
          child.on("exit", (code) =>
            code ? fail(new Error(`writer ${code}`)) : done(),
          );
        }),
    ),
  );
  assert.equal(
    new Set(readGateChecks(root).map((row) => row.evidenceRef)).size,
    6,
  );
});

test("gate cache bounds hot rows, separates diagnostics and reuses evicted evidence", (t) => {
  const root = repo(t);
  const first = gate(root);
  recordGateChecks(root, [
    { ...first, output: "passing output ".repeat(1000) },
    ...Array.from({ length: gateCacheRows + 10 }, (_, index) => ({
      ...first,
      treeHash: createHash("sha1").update(String(index)).digest("hex"),
      evidenceRef: `fixture-${index}`,
      output: "passing output ".repeat(1000),
    })),
    {
      ...first,
      exitCode: 1,
      evidenceRef: "failed-attempt",
      output: "failed suite diagnostic",
    },
  ]);
  const hot = JSON.parse(
    readFileSync(join(root, "docs/control/local/harness/checks.json"), "utf8"),
  );
  assert.equal(hot.length, gateCacheRows);
  assert.ok(hot.every((row) => row.output === undefined));
  assert.equal(
    findGateCheck(root, first.checkId, first.treeHash).evidenceRef,
    first.evidenceRef,
  );
  assert.equal(readGateChecks(root).length, gateCacheRows + 12);
  const failed = hot.find((row) => row.evidenceRef === "failed-attempt");
  assert.equal(
    readFileSync(join(root, failed.outputRef), "utf8"),
    "failed suite diagnostic",
  );
  assert.ok(Buffer.byteLength(JSON.stringify(hot)) < 200_000);
});

test("session outputs include only two observed edits; generated and oversized files owe checks", async (t) => {
  const root = repo(t, { runtime: true });
  write(root, "inherited.txt", "inherited\n");
  write(root, ".gitattributes", "generated.txt dotln-generated\n");
  emitHarness(root);
  beginHarnessSession(root, "fixture", "executor");
  for (const [tool_name, path, body] of [
    ["Edit", "own.txt", "edit\n"],
    ["Bash", "second.txt", "shell edit\n"],
    ["Write", "generated.txt", "generated\n"],
    ["Write", "large.txt", "x".repeat(65537)],
  ]) {
    const tool_input =
      tool_name === "Bash"
        ? { command: "node fixture-writer.mjs" }
        : { file_path: join(root, path) };
    await evaluateHarnessHook(
      config(root, "write-observer"),
      input(root, "PreToolUse", "fixture", { tool_name, tool_input }),
      root,
      feedbackBoundary,
    );
    write(root, path, body);
    await evaluateHarnessHook(
      config(root, "read-observer"),
      input(root, "PostToolUse", "fixture", {
        tool_name,
        tool_input,
        tool_response: { success: true },
      }),
      root,
      feedbackBoundary,
    );
  }
  const owed = harnessOutputObligations(root, state(root));
  const journal = readFileSync(
    statePath(root).replace(/\.json$/, ".jsonl"),
    "utf8",
  )
    .trim()
    .split("\n")
    .map(JSON.parse);
  const snapshots = journal.filter((row) => row.authorship);
  assert.equal(snapshots.length, 8);
  assert.ok(
    snapshots.every(
      (row) => row.authorship.durationMs >= 0 && row.authorship.commands === 2,
    ),
  );
  assert.ok(snapshots.at(-1).authorship.bytes >= 65537);
  const meta = await collectMeta(root);
  const measured = meta.orders.find((row) => row.workOrder === "WO-999");
  assert.equal(measured.metrics.authorshipSnapshots, 8);
  assert.equal(
    measured.dispatches.find((row) => row.role === "executor")
      .authorshipCommands,
    16,
  );
  assert.deepEqual(
    owed.filter((row) => row.obligation === "read").map((row) => row.path),
    ["own.txt", "second.txt"],
  );
  assert.deepEqual(
    owed.filter((row) => row.obligation === "check").map((row) => row.path),
    ["generated.txt", "large.txt"],
  );
  assert.ok(!owed.some((row) => row.path === "inherited.txt"));
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    [
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "Authored files survive a commit",
    ],
    fixtureGitOptions,
  );
  assert.deepEqual(harnessOutputObligations(root, state(root)), owed);
});

test("WO-132 all four completions admit missing gates, reads and counters; Stop advises and releases", async (t) => {
  const root = repo(t, { runtime: true });
  const oldHome = process.env.CODEX_HOME,
    oldThread = process.env.CODEX_THREAD_ID;
  process.env.CODEX_HOME = join(root, ".runtime/codex");
  process.env.CODEX_THREAD_ID = "fixture-usage";
  t.after(() => {
    if (oldHome === undefined) delete process.env.CODEX_HOME;
    else process.env.CODEX_HOME = oldHome;
    if (oldThread === undefined) delete process.env.CODEX_THREAD_ID;
    else process.env.CODEX_THREAD_ID = oldThread;
  });
  emitHarness(root);
  const actions = [
    ["implementation-ready", "executor"],
    ["repair-complete", "executor"],
    ["verification-result", "verifier"],
    ["final-review-result", "reviewer"],
  ];
  write(root, "own.txt", "authored\n");
  for (const [action, role] of actions) {
    const noSession = await requireLifecycleEvidence(
      root,
      action,
      "pass",
      "WO-999",
    );
    if (!existsSync(statePath(root, role))) {
      assert.ok(
        noSession.advisories.some((message) =>
          /authorship and output reads unavailable/.test(message),
        ),
      );
      beginHarnessSession(root, role, role, ["own.txt"]);
    }
    const result = await requireLifecycleEvidence(
      root,
      action,
      "pass",
      "WO-999",
    );
    assert.ok(
      result.advisories.some((message) => /Outputs not read/.test(message)),
    );
    assert.equal(result.productGate, undefined);
    const usage = readFileSync(
      join(root, "docs/control/local/process/usage.jsonl"),
      "utf8",
    )
      .trim()
      .split("\n")
      .map(JSON.parse)
      .at(-1);
    assert.equal(usage.role, role);
    assert.equal(usage.observation.source, "unavailable");
    assert.equal(usage.observation.scope, "dispatch");
    assert.equal(usage.observation.usage.totalTokens, null);
    assert.ok(usage.observation.observedAt);
  }
  assert.ok(
    readGateChecks(root).every((row) => row.checkId === "git diff --check"),
  );
  const checkedTree = gateTreeHash(root);
  for (const [action, role] of actions) {
    observeHarnessDelivery(
      root,
      role,
      json(readHarnessOutput(root, "own.txt", 0, 8192)),
    );
    const timestamp = new Date().toISOString();
    write(
      root,
      ".runtime/codex/sessions/fixture-usage.jsonl",
      [
        {
          type: "session_meta",
          timestamp,
          payload: { id: "fixture-usage", cwd: root },
        },
        {
          type: "event_msg",
          timestamp,
          payload: {
            type: "token_count",
            info: {
              total_token_usage: {
                input_tokens: 100,
                output_tokens: 20,
                total_tokens: 120,
              },
            },
          },
        },
      ]
        .map(JSON.stringify)
        .join("\n") + "\n",
    );
    const completed = await requireLifecycleEvidence(
      root,
      action,
      "pass",
      "WO-999",
    );
    assert.ok(
      !completed.advisories.some((message) => /Outputs not read/.test(message)),
    );
    const usage = readFileSync(
      join(root, "docs/control/local/process/usage.jsonl"),
      "utf8",
    )
      .trim()
      .split("\n")
      .map(JSON.parse)
      .at(-1);
    assert.equal(usage.observation.usage.totalTokens, 120);
    assert.equal(usage.role, role);
    assert.equal(gateTreeHash(root), checkedTree);
    const ownState = state(root, role);
    ownState.remainingWork = ["criterion unresolved"];
    writeFileSync(statePath(root, role), json(ownState));
    const remaining = await requireLifecycleEvidence(
      root,
      action,
      "pass",
      "WO-999",
    );
    assert.ok(
      remaining.advisories.some((message) =>
        /remaining work.*criterion unresolved/.test(message),
      ),
    );
  }
  write(root, "own.txt", "A substantive correction after completion.\n");
  const changed = await requireLifecycleEvidence(
    root,
    "final-review-result",
    "pass",
    "WO-999",
  );
  assert.ok(
    changed.advisories.some((message) => /Outputs not read/.test(message)),
  );
  write(root, "own.txt", "Trailing whitespace remains a completion error. \n");
  await assert.rejects(
    requireLifecycleEvidence(root, "implementation-ready", "pass", "WO-999"),
    /git diff --check failed/,
  );
  write(root, "own.txt", "Valid bytes.\n");
  beginHarnessSession(root, "fixture", "executor");
  await evaluateHarnessHook(
    config(root, "concurrent-work-requires-worktrees"),
    input(root, "PreToolUse", "fixture", {
      tool_name: "Edit",
      tool_input: { file_path: join(root, "own.txt") },
    }),
    root,
    feedbackBoundary,
  );
  assert.ok(existsSync(join(root, "docs/control/local/harness/writer")));
  const stopped = await evaluateHarnessHook(
    config(root, "finish"),
    input(root, "Stop"),
    root,
    feedbackBoundary,
  );
  assert.ok(
    !stopped.decision && !stopped.hookSpecificOutput?.permissionDecision,
  );
  assert.match(stopped.systemMessage, /DotLn advisory: pending /);
  assert.match(stopped.systemMessage, /do not block lifecycle completion/);
  assert.match(stopped.systemMessage, /^Subagents: 0\/20/);
  assert.match(stopped.systemMessage, /^Observed facts/m);
  assert.equal(
    existsSync(join(root, "docs/control/local/harness/writer")),
    false,
  );
});

test("attribution settings and all agent session forms are checked", (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  for (const text of [
    "Claude-Session: fixture",
    "SomeAgent-Session: fixture",
    "https://claude.ai/code/session_fixture",
    "https://chatgpt.com/codex/tasks/task_fixture",
  ])
    assert.ok(hasAiAttribution(text), text);
  assert.equal(
    hasAiAttribution("Explain a session URL in documentation"),
    false,
  );
  const settings = JSON.parse(
    readFileSync(join(root, ".claude/settings.json"), "utf8"),
  );
  assert.deepEqual(settings.attribution, {
    commit: "",
    pr: "",
    sessionUrl: false,
  });
  delete settings.attribution;
  write(root, ".claude/settings.json", json(settings));
  assert.throws(() => checkHarness(root), /drift|settings|different|stale/);
});

test("WO-132 verification and review observe oversized, generated and unread reports without requiring green code", async (t) => {
  const root = repo(t, { runtime: true });
  write(
    root,
    ".gitattributes",
    readFileSync(new URL("../.gitattributes", import.meta.url), "utf8"),
  );
  write(root, "docs/work-orders/README.md", "Generated verification status\n");
  write(root, "docs/product/03-architecture.md", "a".repeat(65537));
  write(root, "report.md", "FAIL: reproduced fixture failure\n");
  recordGateChecks(root, [gate(root, "npm test", 1)]);
  for (const [action, role] of [
    ["verification-result", "verifier"],
    ["final-review-result", "reviewer"],
  ]) {
    beginHarnessSession(root, role, role, [
      "docs/work-orders/README.md",
      "docs/product/03-architecture.md",
      "report.md",
    ]);
    const obligations = harnessOutputObligations(root, state(root, role));
    assert.deepEqual(
      obligations
        .filter((row) => row.obligation === "check")
        .map((row) => row.path),
      ["docs/product/03-architecture.md", "docs/work-orders/README.md"],
    );
    for (const verdict of ["fail", "pass"]) {
      const result = await requireLifecycleEvidence(
        root,
        action,
        verdict,
        "WO-999",
      );
      assert.ok(
        result.advisories.some((message) =>
          /Outputs not read.*report.md/.test(message),
        ),
      );
      assert.equal(result.productGate, undefined);
    }
    observeHarnessDelivery(
      root,
      role,
      json(readHarnessOutput(root, "report.md")),
    );
    const read = await requireLifecycleEvidence(root, action, "fail", "WO-999");
    assert.ok(
      !read.advisories.some((message) => /Outputs not read/.test(message)),
    );
    write(root, "report.md", `FAIL: ${role} correction after delivery\n`);
    const changed = await requireLifecycleEvidence(
      root,
      action,
      "fail",
      "WO-999",
    );
    assert.ok(
      changed.advisories.some((message) =>
        /Outputs not read.*report.md/.test(message),
      ),
    );
  }
});

test("evidence preparation repairs owned projections before fingerprinting, preserves explicit inputs and is idempotent", (t) => {
  const root = repo(t, { runtime: true });
  electEveryHost(root);
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — Fixture (v0.1.0)\n\n**Model:** fixture\n**Effort:** max\n**Cost:** fixture\n**Depends on:** none\n",
  );
  write(
    root,
    "docs/planning/work-order-map.md",
    "<!-- dotln-work-order-sequence:start -->\n<!-- dotln-work-order-sequence:end -->\n",
  );
  const retained = [
    [
      "docs/evidence/WO-999/immutable.json",
      '{"fixture":"historical observation"}\n',
    ],
    [
      "docs/publication/fixture-toc.md",
      "Source lock: intentionally unchanged review input\n",
    ],
    [
      "docs/control/local/private-state.json",
      '{"fixture":"retained control"}\n',
    ],
  ];
  for (const [path, bytes] of retained) write(root, path, bytes);
  write(
    root,
    "docs/product/00-fixture.md",
    "# Fixture\n\n## Candidate — Fixture follow-up\n\nFirst source revision.\n",
  );
  prepareHarnessEvidence(root);
  const originalFollowup = readFollowups(root).entries[0];
  write(
    root,
    "docs/product/00-fixture.md",
    "# Fixture\n\n## Candidate — Fixture follow-up\n\nChanged source revision.\n",
  );
  assert.throws(() => syncFollowups(root, { check: true }), /stale/);
  prepareHarnessEvidence(root);
  assert.equal(readFollowups(root).entries[0].id, originalFollowup.id);
  assert.equal(
    readFollowups(root).entries[0].revisions.length,
    originalFollowup.revisions.length + 1,
  );
  const owned = [
    "docs/work-orders/README.md",
    "docs/lineage/decisions-index.md",
    ".claude/harness-manifest.json",
    ".agents/skills/dotln-executor/SKILL.md",
  ];
  const expected = new Map(
    owned.map((path) => [path, readFileSync(join(root, path), "utf8")]),
  );
  for (const path of owned)
    write(
      root,
      path,
      path.endsWith(".json")
        ? json({
            ...JSON.parse(expected.get(path)),
            compilerPackageVersion: "stale-fixture",
          })
        : "Stale generated bytes\n",
    );
  assert.throws(() => workOrders(["index", "--check"], root), /stale|snapshot/);
  prepareHarnessEvidence(root);
  for (const [path, bytes] of expected)
    assert.equal(readFileSync(join(root, path), "utf8"), bytes);
  workOrders(["index", "--check"], root);
  writeDecisionsIndex(root, { check: true });
  syncFollowups(root, { check: true });
  checkHarness(root);
  const before = snapshot(root);
  const mtimes = owned.map((path) => statSync(join(root, path)).mtimeMs);
  const followupMtime = statSync(join(root, FOLLOWUPS)).mtimeMs;
  prepareHarnessEvidence(root);
  assert.deepEqual(snapshot(root), before);
  assert.deepEqual(
    owned.map((path) => statSync(join(root, path)).mtimeMs),
    mtimes,
  );
  assert.equal(statSync(join(root, FOLLOWUPS)).mtimeMs, followupMtime);
  for (const [path, bytes] of retained)
    assert.equal(readFileSync(join(root, path), "utf8"), bytes);
  const preparedTree = gateTreeHash(root);
  const checks = runHarnessEvidence(root);
  assert.ok(
    checks.every(
      (check) => check.exitCode === 0 && check.treeHash === preparedTree,
    ),
  );
  // Preparation cannot turn a real application failure into a passing receipt.
  write(
    root,
    "package.json",
    json({
      type: "module",
      scripts: { test: "node -e 'process.exit(7)'" },
    }),
  );
  prepareHarnessEvidence(root);
  assert.notEqual(
    runHarnessEvidence(root).find((row) => row.checkId === "npm test").exitCode,
    0,
  );
});

test("every installed hook is wired to a harness event or the Git commit boundary", (t) => {
  const root = repo(t, { runtime: true });
  const installation = harnessInstallation();
  emitHarness(root);
  const settings = JSON.parse(
    readFileSync(join(root, ".claude/settings.json"), "utf8"),
  );
  const commands = Object.values(settings.hooks).flatMap((rows) =>
    rows.flatMap((row) => row.hooks.map((hook) => hook.command)),
  );
  const installed = installation.manifest.installed.filter((file) =>
    file.path.startsWith(".claude/hooks/"),
  );
  assert.equal(installed.length, new Set(commands).size + 1);
  assert.equal(commands.length, new Set(commands).size + 1);
  const { timeout: startTimeout, ...startHook } =
    settings.hooks.SessionStart[0].hooks[0];
  const { timeout: promptTimeout, ...promptHook } =
    settings.hooks.UserPromptSubmit[0].hooks[0];
  assert.deepEqual(startHook, promptHook);
  assert.equal(startTimeout, 15);
  assert.ok(promptTimeout * 1000 > 4 * 120_000 + 30_000);
  // The heartbeat rides the session hook at a prompt and the finish hook at a
  // stop, so neither event registers a second process (WO-276 criterion Q1).
  assert.equal(settings.hooks.UserPromptSubmit[0].hooks.length, 1);
  assert.ok(commands.every((command) => !command.includes("/presence-")));
  assert.match(settings.hooks.SessionStart[0].hooks[0].command, /session\.mjs/);
  for (const file of installed)
    assert.ok(
      file.path === ".claude/hooks/commit-msg.mjs" ||
        commands.some((command) => command.includes(file.path)),
      file.path,
    );
  for (const name of [
    "no-partial-completion",
    "read-your-own-output",
    "verify-app-before-done",
  ])
    assert.equal(existsSync(join(root, `.claude/hooks/${name}.mjs`)), false);
  const stopHooks = settings.hooks.Stop.flatMap((row) => row.hooks);
  assert.equal(stopHooks.length, 1);
  assert.match(stopHooks[0].command, /finish\.mjs/);
});

test("discovery uses a bounded observed probe and session warns once off the version line", async (t) => {
  const root = repo(t, { runtime: true });
  write(
    root,
    "docs/discovery/environment.json",
    json({
      effortReadbackProbe: {
        harnesses: {
          "claude-code": {
            versions: [{ classification: "observed", value: "2.1.263" }],
            versionLines: [
              {
                classification: "observed",
                line: "2.1",
                newestPatch: "2.1.263",
              },
            ],
          },
        },
      },
    }),
  );
  const calls = [];
  const probe = probeHarness(
    "claude-code",
    (command, args, options) => {
      calls.push({ command, args, timeout: options.timeout });
      return {
        status: 0,
        stdout:
          args[0] === "--version"
            ? "2.1.265 (Claude Code)"
            : "--effort <value>",
      };
    },
    { CLAUDE_EFFORT: "max" },
  );
  assert.equal(probe.value, "2.1.265");
  assert.equal(probe.observedEffort, "max");
  assert.equal(probe.probe.versionChannel, "PATH");
  assert.ok(calls.every((row) => row.timeout === 5000));
  const runningCalls = [];
  const running = probeHarness(
    "claude-code",
    (command, args) => {
      runningCalls.push(command);
      return {
        status: 0,
        stdout:
          args[0] === "--help"
            ? "--effort <value>"
            : command === "/fixture/running-claude"
              ? "2.1.266"
              : "2.2.0",
      };
    },
    { CLAUDE_CODE_EXECPATH: "/fixture/running-claude" },
  );
  assert.equal(running.value, "2.1.266");
  assert.equal(running.probe.versionChannel, "CLAUDE_CODE_EXECPATH");
  assert.deepEqual(runningCalls, [
    "/fixture/running-claude",
    "/fixture/running-claude",
  ]);
  assert.throws(
    () =>
      probeHarness("claude-code", () => ({ status: 1 }), {
        CLAUDE_CODE_EXECPATH: "/fixture/unavailable-running-claude",
      }),
    /version probe failed/,
  );
  discoverHarness(root, "claude-code", () => probe);
  // CLAUDE_EFFORT is the host's selected effort, recorded as a
  // selected-session readback and never as an effective one (WO-157 item 11).
  const stored = JSON.parse(
    readFileSync(join(root, "docs/discovery/environment.json"), "utf8"),
  ).effortReadbackProbe.harnesses["claude-code"];
  assert.equal(stored.effectiveEffortReadback, undefined);
  assert.equal(stored.selectedSessionReadback.channel, "CLAUDE_EFFORT");
  assert.equal(stored.selectedSessionReadback.value, "max");
  assert.equal(stored.selectedSessionReadback.scope, "selected, not effective");
  emitHarness(root);
  const call = (version) =>
    evaluateHarnessHook(
      config(root, "session"),
      input(root, "UserPromptSubmit", "fixture", {
        prompt: "resume: next",
        harness_version: version,
      }),
      root,
      feedbackBoundary,
    );
  assert.equal((await call("2.1.266")).systemMessage, undefined);
  assert.deepEqual(state(root).versionObservation, {
    value: "2.1.266",
    channel: "harness_version",
  });
  assert.match(
    (await call("2.2.0")).systemMessage,
    /leaves observed lines 2\.1/,
  );
  assert.equal((await call("2.2.0")).systemMessage, undefined);
  const runningExecutable = join(root, "running-harness");
  writeFileSync(runningExecutable, "#!/bin/sh\nprintf '%s\\n' '2.2.1'\n", {
    mode: 0o700,
  });
  const oldExecutable = process.env.CLAUDE_CODE_EXECPATH;
  try {
    process.env.CLAUDE_CODE_EXECPATH = runningExecutable;
    const response = await evaluateHarnessHook(
      config(root, "session"),
      input(root, "UserPromptSubmit", "running-probe", { prompt: "continue" }),
      root,
      feedbackBoundary,
    );
    assert.match(
      response.systemMessage,
      /harness 2\.2\.1 leaves observed lines/,
    );
    assert.deepEqual(state(root, "running-probe").versionObservation, {
      value: "2.2.1",
      channel: "CLAUDE_CODE_EXECPATH",
    });
  } finally {
    if (oldExecutable === undefined) delete process.env.CLAUDE_CODE_EXECPATH;
    else process.env.CLAUDE_CODE_EXECPATH = oldExecutable;
  }
  const ancestors = [
    { pid: 501, ppid: 502, command: "/bin/sh", startedAt: "fixture" },
    {
      pid: 502,
      ppid: 503,
      command: "/fixture/claude/versions/2.1.266",
      startedAt: "fixture",
    },
    {
      pid: 503,
      ppid: 1,
      command: "/fixture/claude/versions/2.2.0",
      startedAt: "fixture",
    },
  ];
  const pathBin = join(root, "bin");
  mkdirSync(pathBin);
  writeFileSync(join(pathBin, "claude"), "#!/bin/sh\nprintf '2.2.9'\n", {
    mode: 0o700,
  });
  const env = { PATH: pathBin };
  assert.deepEqual(
    observeSessionHarnessVersion(undefined, env, 501, ancestors),
    { value: "2.1.266", channel: "ancestor-executable" },
  );
  assert.deepEqual(
    observeSessionHarnessVersion(undefined, env, 999, ancestors),
    { value: "2.2.9", channel: "PATH" },
  );
  const basenames = ancestors.map((row) => ({
    ...row,
    command: row.command.split("/").at(-1),
  }));
  assert.deepEqual(
    observeSessionHarnessVersion(
      undefined,
      { ...env, CLAUDE_PID: "502" },
      501,
      basenames,
    ),
    { value: "2.1.266", channel: "ancestor-executable" },
  );
  for (const declared of [undefined, "999", "502x"])
    assert.deepEqual(
      observeSessionHarnessVersion(
        undefined,
        { ...env, CLAUDE_PID: declared },
        501,
        basenames,
      ),
      { value: "2.2.9", channel: "PATH" },
    );
  assert.deepEqual(
    observeSessionHarnessVersion(
      undefined,
      { ...env, CLAUDE_PID: "502" },
      999,
      basenames,
    ),
    { value: "2.2.9", channel: "PATH" },
  );
  assert.deepEqual(
    observeSessionHarnessVersion("2.1.267", env, 501, ancestors),
    { value: "2.1.267", channel: "harness_version" },
  );
  assert.deepEqual(
    observeSessionHarnessVersion(
      undefined,
      { ...env, CLAUDE_CODE_EXECPATH: runningExecutable },
      501,
      ancestors,
    ),
    { value: "2.2.1", channel: "CLAUDE_CODE_EXECPATH" },
  );
  // The planted table has the columns the harness asks ps for: pid, ppid,
  // state, start time and the command last (WO-254).
  writeFileSync(
    join(pathBin, "ps"),
    `#!/bin/sh\nprintf '%s\\n' '${process.pid} 1 S Thu Sep 10 08:00:00 2026 2.1.266'\n`,
    { mode: 0o700 },
  );
  const hookEnv = {
    ...process.env,
    PATH: `${pathBin}:${process.env.PATH}`,
    CLAUDE_PID: String(process.pid),
  };
  delete hookEnv.CLAUDE_CODE_EXECPATH;
  const parentHook = spawnSync(
    process.execPath,
    [".claude/hooks/session.mjs"],
    {
      cwd: root,
      env: hookEnv,
      encoding: "utf8",
      input: json(
        input(root, "UserPromptSubmit", "parent-probe", { prompt: "continue" }),
      ),
    },
  );
  assert.equal(parentHook.status, 0, parentHook.stderr);
  assert.match(
    JSON.parse(parentHook.stdout).hookSpecificOutput.additionalContext,
    /Observed facts/,
  );
  assert.deepEqual(state(root, "parent-probe").versionObservation, {
    value: "2.1.266",
    channel: "ancestor-executable",
  });
});

test("effect inventory refuses opaque tools and classifies invocations instead of quoted data", () => {
  for (const command of [
    "rg 'push|publish|.env' docs/",
    "cat <<'TEXT'\npush publish .env\nTEXT",
    "printf '%s' 'npm publish'",
    "node -e 'const text = \"push\";\nconsole.log(text)'",
    'jq "{value:\n.true}" data.json',
    "git commit -m 'first\nsecond'",
    "git rev-parse --git-dir",
  ])
    assert.deepEqual(invocationEffects(command), ["shell.run"]);
  assert.deepEqual(invocationEffects("git push origin main"), [
    "remote.unapproved",
  ]);
  assert.deepEqual(invocationEffects("cat .env"), ["credentials.access"]);
  assert.deepEqual(invocationEffects("bash <<'SH'\ngit push origin main\nSH"), [
    "shell.run",
    "remote.unapproved",
  ]);
  assert.throws(() => shellInvocations("echo $(git push)"), /Dynamic/);
  for (const name of [
    "Monitor",
    "NotebookEdit",
    "unknown_effectful_tool",
    "write_stdin",
  ])
    assert.throws(
      () => permissionEffect({ tool_name: name, tool_input: {} }),
      /adapter|Unclassified|Unknown|unclassified|unsupported/i,
    );
  // A same-host subagent spawn is a read: its own effects are guarded one by
  // one. Only a remote agent leaves those guards.
  for (const name of ["Agent", "Task", "Workflow"])
    assert.equal(
      permissionEffect({ tool_name: name, tool_input: {} }),
      "repo.read",
    );
  // Ending a task this session started is its own process control, never an
  // unclassified effect and never a repository write (WO-044).
  for (const name of ["TaskStop", "KillShell"])
    assert.equal(
      permissionEffect({ tool_name: name, tool_input: { task_id: "gate" } }),
      "shell.run",
    );
  assert.throws(
    () =>
      permissionEffect({
        tool_name: "Agent",
        tool_input: { isolation: "remote" },
      }),
    /Remote subagents/,
  );
});

test("ancestor text mapping resolves an opaque process name once per session", async (t) => {
  const root = repo(t, { runtime: true });
  const bin = join(root, "bin");
  mkdirSync(bin);
  const log = join(root, "lsof-calls.jsonl");
  writeFileSync(join(bin, "claude"), "#!/bin/sh\nprintf '2.2.9'\n", {
    mode: 0o700,
  });
  const lsof = (output, status = 0) =>
    writeFileSync(
      join(bin, "lsof"),
      `#!${process.execPath}\nimport fs from "node:fs";\nfs.appendFileSync(${JSON.stringify(log)}, JSON.stringify(process.argv.slice(2)) + "\\n");\nprocess.stdout.write(${JSON.stringify(output)});\nprocess.exitCode = ${status};\n`,
      { mode: 0o700 },
    );
  const mappings = "p502\nftxt\nn/fixture/claude/versions/2.1.266\n";
  lsof(mappings);
  const env = { PATH: bin, CLAUDE_PID: "502" };
  const rows = [
    { pid: 501, ppid: 502, command: "/bin/sh", startedAt: "fixture" },
    { pid: 502, ppid: 1, command: "claude", startedAt: "fixture" },
  ];
  assert.deepEqual(observeSessionHarnessVersion(undefined, env, 501, rows), {
    value: "2.1.266",
    channel: "ancestor-executable-lsof",
  });
  assert.deepEqual(JSON.parse(readFileSync(log, "utf8").trim()), [
    "-a",
    "-p",
    "502",
    "-d",
    "txt",
    "-Fn",
  ]);
  const before = readFileSync(log, "utf8");
  assert.deepEqual(observeSessionHarnessVersion(undefined, env, 999, rows), {
    value: "2.2.9",
    channel: "PATH",
  });
  assert.equal(
    readFileSync(log, "utf8"),
    before,
    "an unverified PID is never probed",
  );
  for (const [output, status] of [
    ["", 1],
    ["n/unrelated/2.1.266\n", 0],
    [mappings + "n/fixture/claude/versions/2.0.0\n", 0],
  ]) {
    lsof(output, status);
    assert.deepEqual(observeSessionHarnessVersion(undefined, env, 501, rows), {
      value: "2.2.9",
      channel: "PATH",
    });
  }
  lsof(mappings);
  write(
    root,
    "docs/discovery/environment.json",
    json({
      effortReadbackProbe: {
        harnesses: {
          "claude-code": {
            versionLines: [
              {
                classification: "observed",
                line: "2.1",
                newestPatch: "2.1.263",
              },
            ],
          },
        },
      },
    }),
  );
  emitHarness(root);
  writeFileSync(
    join(bin, "ps"),
    `#!/bin/sh\nprintf '%s\\n' '${process.pid} 1 S Thu Sep 10 08:00:00 2026 claude'\n`,
    { mode: 0o700 },
  );
  const hookEnv = {
    ...process.env,
    PATH: `${bin}:${process.env.PATH}`,
    CLAUDE_PID: String(process.pid),
  };
  delete hookEnv.CLAUDE_CODE_EXECPATH;
  const beforeHook = readFileSync(log, "utf8").trim().split("\n").length;
  for (let turn = 0; turn < 2; turn++) {
    const hook = spawnSync(process.execPath, [".claude/hooks/session.mjs"], {
      cwd: root,
      env: hookEnv,
      encoding: "utf8",
      input: json(
        input(root, "UserPromptSubmit", "mapping-probe", {
          prompt: "continue",
        }),
      ),
    });
    assert.equal(hook.status, 0, hook.stderr);
    assert.match(
      JSON.parse(hook.stdout).hookSpecificOutput.additionalContext,
      /Observed facts/,
    );
  }
  assert.deepEqual(state(root, "mapping-probe").versionObservation, {
    value: "2.1.266",
    channel: "ancestor-executable-lsof",
  });
  assert.equal(
    readFileSync(log, "utf8").trim().split("\n").length,
    beforeHook + 1,
  );
  assert.doesNotMatch(
    JSON.stringify(state(root, "mapping-probe")),
    /\/fixture\/claude|\/bin\/sh/,
  );
});

test("executable paths and wrappers preserve denied invocation effects", () => {
  for (const [command, effect] of [
    ["/usr/bin/git push origin main", "remote.unapproved"],
    ["/opt/homebrew/bin/gh pr create --fill", "remote.unapproved"],
    ["./node_modules/.bin/gh pr merge", "remote.unapproved"],
    ["/usr/local/bin/npm publish --access public", "package.publish"],
    ["/usr/bin/env git push origin main", "remote.unapproved"],
    [
      "/usr/bin/env -i X=1 /usr/bin/git -c color.ui=false push",
      "remote.unapproved",
    ],
    ["command -p /usr/bin/git push", "remote.unapproved"],
    ["/bin/bash -c '/usr/bin/git push'", "remote.unapproved"],
    ["/bin/bash -lc '/usr/bin/git push'", "remote.unapproved"],
    ["/usr/bin/env /bin/sh -xc 'npm publish'", "package.publish"],
    ["/usr/bin/ssh fixture.invalid", "transport.ssh"],
    ["/usr/bin/cat .env", "credentials.access"],
    [
      "/usr/local/bin/codex --dangerously-bypass-approvals-and-sandbox",
      "sandbox.disable",
    ],
    ["git \\" + "\n" + "push origin main", "remote.unapproved"],
    ...[
      "exec git push",
      "time git push",
      "nohup git push &",
      "timeout 60 git push",
      "nice -n 5 git push",
      "xargs git push",
      "xargs -0 -n1 git push",
      "caffeinate -di git push",
      "builtin exec git push",
      "(git push)",
      "{ git push; }",
      "eval 'git push'",
      "exec /usr/bin/env -i time -p nice -n 5 git push",
      "timeout -k 5s --signal=TERM 60s git push",
      'git "push"',
      "git pu\\sh",
    ].map((command) => [command, "remote.unapproved"]),
    ["exec ssh -V", "transport.ssh"],
    ["time ssh -V", "transport.ssh"],
    ["npx npm publish", "package.publish"],
    ["npx --yes --package npm npm publish", "package.publish"],
    ["eval 'npm' 'publish'", "package.publish"],
    // Corepack runs the package manager it is given, at a version or not
    // (WO-276, the fourteenth critic).
    ["corepack npm publish", "package.publish"],
    ["corepack npm@11.19.1 publish", "package.publish"],
    ["corepack yarn npm publish", "package.publish"],
    ["env corepack npm publish", "package.publish"],
  ])
    assert.deepEqual(invocationEffects(command), [effect], command);
  assert.deepEqual(
    invocationEffects("/usr/bin/env /bin/sh <<'SH'\n/usr/bin/git push\nSH"),
    ["shell.run", "remote.unapproved"],
  );
  assert.deepEqual(shellInvocations("printf '%s' 'one\ntwo'\ngit push"), [
    ["printf", "%s", "one\ntwo"],
    ["git", "push"],
  ]);
  for (const command of [
    "if true; then git push; fi",
    "if false; then echo skip; else gh pr merge; fi",
    "while false; do npm publish; done",
    "until true; do exec ssh -V; done",
  ])
    assert.ok(
      invocationEffects(command).some((effect) =>
        ["remote.unapproved", "package.publish", "transport.ssh"].includes(
          effect,
        ),
      ),
      command,
    );
  for (const command of [
    "unknown-wrapper git push",
    "unknown-wrapper gh pr create",
    "unknown-wrapper npm publish",
    "unknown-wrapper ssh -V",
    "printf push | xargs -I{} git {}",
    "printf push | xargs --replace={} git {}",
    "for x in one; do git push; done",
    "timeout --unknown 60 git push",
  ])
    assert.throws(() => invocationEffects(command), /adapter/, command);
  for (const command of [
    "grep -rn 'git push' .",
    "echo git push",
    "printf '%s' 'git' 'push'",
    "command -v git",
    "echo '{ git push; }'",
    // Corepack's own commands, and a harmless one behind it.
    "corepack enable",
    "corepack prepare npm@11.19.1 --activate",
    "corepack npm --version",
  ])
    assert.deepEqual(invocationEffects(command), ["shell.run"], command);
  for (const command of [
    "git --git-dir=/tmp/fixture push",
    "git -C /tmp/fixture push",
    "/usr/bin/env -S 'git push'",
    "node -e 'unclosed\nargument",
  ])
    assert.throws(() => invocationEffects(command), /adapter|Unclosed/);
});

test("interpreter programs and their pipeline inputs cannot hide denied literal invocations", () => {
  for (const command of [
    "echo 'git push origin main' | sh",
    "printf 'git push origin main' | bash",
    "printf '%s %s' git push | cat | env dash",
    "echo 'git push' |\nsh",
    "echo 'git push' | (sh)",
    "echo 'git push' | sh -c 'sh'",
    "cat <<'SH' | sh\ngit push origin main\nSH",
    "node -e \"require('child_process').execSync('git push origin main')\"",
    "node --eval=\"require('child_process').execSync('npm publish')\"",
    "node -p \"require('child_process').execSync('ssh fixture.invalid')\"",
    "node <<'JS'\nrequire('child_process').execSync('git push')\nJS",
    "printf '%s' 'require(\"child_process\").execSync(\"git push\")' | node",
    "printf '%s' 'import os; os.system(\"git push\")' | python3",
    "printf '%s' 'import os; os.system(\"git push\")' | sh -c 'python3'",
    "deno eval 'Deno.Command(\"git push\")'",
    "bun -e 'spawn(\"git push\")'",
    "perl -e 'system(\"git push origin main\")'",
    "python3 -c 'import os; os.system(\"git push origin main\")'",
    'python3.13 -c \'subprocess.run(["git", "push"])\'',
    "ruby -e 'system(\"git push origin main\")'",
    "php -r 'system(\"git push origin main\");'",
    "awk 'BEGIN{system(\"git push origin main\")}'",
    "gawk 'BEGIN{system(\"npm publish\")}'",
    "osascript -e 'do shell script \"gh pr merge\"'",
    "expect -c 'spawn scp file fixture.invalid:file'",
    "printf 'gh repo delete fixture' | ksh",
    "echo 'gh api -X POST repos/o/r/pulls' | sh",
    "sh <<< 'git push origin main'",
  ])
    assert.throws(() => invocationEffects(command), /adapter/, command);
  assert.deepEqual(invocationEffects("dash <<'SH'\ngit push\nSH"), [
    "shell.run",
    "remote.unapproved",
  ]);
  for (const command of [
    "echo 'git push' | cat",
    "printf '%s' 'npm publish' | sed -n p",
    "cat <<'TEXT'\ngit push\nTEXT",
    "rg 'git push|npm publish' docs/",
    "echo 'git push'; sh",
    "echo 'git push' && sh",
    "echo 'git push' || sh",
    "echo 'git push'\nsh",
    "printf '%s' 'echo safe' | sh",
    "node -e 'console.log(1)'",
    "printf '%s' 'console.log(1)' | node",
    "python3 -c 'print(1)'",
    "printf '%s' 'print(1)' | python3",
    "awk '{print $1}' input.txt",
    "sh local-script.sh",
    "sh",
  ])
    assert.ok(
      invocationEffects(command).every((effect) => effect === "shell.run"),
      command,
    );
});

test("Git aliases refuse classification and remote writes use the remote effect", () => {
  for (const command of [
    "git -c alias.p=push p origin main",
    "git -calias.p=push p origin main",
    "git --config-env=alias.p=P p origin main",
    "git --config-env alias.p=P p origin main",
    "GIT_CONFIG_PARAMETERS=\"'alias.p=push'\" git p origin main",
    "env GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=alias.p GIT_CONFIG_VALUE_0=push git p",
    "GIT_CONFIG_KEY_0=alias.p; git p",
    "git -c ALIAS.p=push p",
    'git -c "$CONFIG" p',
    "GIT_CONFIG_KEY_0=$KEY git p",
  ])
    assert.throws(() => invocationEffects(command), /adapter/, command);
  for (const command of [
    "git send-pack origin refs/heads/main",
    "gh api -X POST repos/o/r/pulls -f title=x",
    "gh api --method=PATCH repos/o/r/issues/1",
    "gh api -XDELETE repos/o/r/issues/1",
    "gh api repos/o/r/pulls --field title=x",
    "gh api graphql -f query=mutation",
    "gh pr comment 1 --body hello",
    "gh pr review 1 --approve",
    "gh issue create --title x",
    "gh issue close 1",
  ])
    assert.deepEqual(
      invocationEffects(command),
      ["remote.unapproved"],
      command,
    );
  for (const command of [
    "git -c color.ui=false status",
    "git --config-env=color.ui=COLOR status",
    "GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=color.ui GIT_CONFIG_VALUE_0=false git status",
    "gh api repos/o/r/pulls",
    "gh api -X GET search/issues -f q=x",
    "gh api --method=HEAD repos/o/r",
    "gh pr view 1",
    "gh issue list",
    "echo 'git -c alias.p=push p'",
  ])
    assert.deepEqual(invocationEffects(command), ["shell.run"], command);
});

test("literal invocation floor holds across opaque programs, groups and redirections", () => {
  const denied = (command) => {
    try {
      return invocationEffects(command).some((effect) =>
        ["remote.unapproved", "package.publish", "transport.ssh"].includes(
          effect,
        ),
      );
    } catch (error) {
      assert.match(error.message, /adapter/);
      return true;
    }
  };
  const payloads = [
    "git push origin main",
    "git send-pack origin refs/heads/main",
    "gh pr create",
    "gh release upload v1 file",
    "gh repo fork",
    "gh api --input body.json repos/o/r/pulls",
    "npm publish",
    "pnpm publish",
    "yarn publish",
    "ssh fixture.invalid",
    "scp file fixture.invalid:file",
    "sftp fixture.invalid",
  ];
  const routes = [
    (p) => `unknown-program '${p}'`,
    (p) => `unknown-program <<'CODE'\n${p}\nCODE`,
    (p) => `echo '${p}' | unknown-program`,
    (p) => `(echo '${p}') | sh`,
    (p) => `{ echo '${p}'; echo harmless; } | sh`,
    (p) => `{ (echo '${p}'); echo harmless; } | cat | sh`,
    (p) => `echo '${p}' | { cat; cat; } | sh`,
    (p) => `echo '${p}' 2>&1 | sh`,
    (p) => `echo '${p}' 0<&0 | sh`,
    (p) => `echo '${p}' &>/dev/null | sh`,
    (p) => `find . -maxdepth 0 -exec sh -c '${p}' \\;`,
    (p) => `script -q /dev/null sh -c '${p}'`,
    (p) => `sudo -u fixture sh -c '${p}'`,
  ];
  for (const payload of payloads)
    for (const route of routes) {
      const command = route(payload);
      assert.equal(denied(command), true, command);
    }
  for (const command of [
    "csh -c 'git push origin main'",
    "tcsh -c 'git push origin main'",
    "/bin/csh -c 'git push origin main'",
    "echo 'git push origin main' | csh",
    "echo 'git push origin main' | tcsh",
    "csh <<'SH'\ngit push origin main\nSH",
    ...["-Ic", "-uc", "-Bc"].map(
      (flag) =>
        `python3 ${flag} 'import os; os.system("git push origin main")'`,
    ),
    ...["-ne", "-pe"].map(
      (flag) => `ruby ${flag} 'BEGIN{system("git push origin main")}'`,
    ),
    "php -R 'system(\"git push origin main\");'",
    "tclsh <<'TCL'\nexec git push origin main\nTCL",
    "echo 'exec git push origin main' | tclsh",
    "swift -e 'import Foundation; system(\"git push origin main\")'",
    "node -e 'console.log(\"git push.\")'",
    "(echo 'git push') 2>&1 | sh",
    "(echo 'git push') > output | sh",
    "echo 'git push' 2> >(cat) | sh",
  ])
    assert.equal(denied(command), true, command);
  // These payloads match the old literal floor, but are data at this boundary.
  for (const command of [
    ...[
      "echo",
      "printf",
      "grep",
      "rg",
      "cat",
      "sed",
      "sort",
      "wc",
      "jq",
      "head",
      "tail",
      "less",
      "test",
    ].map((p) => `${p} 'git push'`),
    "(echo 'git push') | cat",
    "{ echo 'git push'; echo harmless; } | cat",
    "echo 'git push' 2>&1 | cat",
    "echo 'git push' &>/dev/null",
    "{ echo 'git push'; }; sh",
    "(echo 'git push'); sh",
    "git commit -m 'Refuse git push inside hooks'",
    "git log --grep='git push'",
    "unknown-program 'ordinary data'",
    "python3 -Ic 'print(1)'",
    "ruby -ne 'BEGIN{puts 1}'",
    "csh -c 'echo harmless'",
  ])
    assert.ok(
      invocationEffects(command).every((effect) => effect === "shell.run"),
      command,
    );
});

test("GitHub request body and named remote writes retain remote classification", () => {
  for (const command of [
    "gh api --input body.json repos/o/r/pulls",
    "gh api repos/o/r/pulls --input=body.json",
    'printf \'{"title":"x"}\' | gh api --input - repos/o/r/pulls',
    "gh api graphql --input q.json",
    "gh api graphql -X GET",
    "gh api -H 'Accept: application/json' graphql",
    "gh api graphql",
    "gh api repos/o/r/pulls --input --method=GET",
    "gh release upload v1 file",
    "gh workflow run build.yml",
    "gh secret set FIXTURE",
    "gh variable set FIXTURE",
    "gh gist create file",
    "gh repo fork",
    "gh repo sync",
    "gh label create fixture",
    "gh run cancel 1",
    "gh run rerun 1",
    "gh pr ready 1",
  ])
    assert.ok(
      invocationEffects(command).includes("remote.unapproved"),
      command,
    );
  for (const command of [
    "gh api --input body.json -X GET repos/o/r",
    "gh api repos/o/r --input=body.json --method=OPTIONS",
    "gh api -X=HEAD repos/o/r --input=body.json",
    "gh api repos/o/r --jq graphql",
    "gh api repos/o/r --header graphql",
    "gh release view v1",
    "gh workflow list",
    "gh secret list",
    "gh variable list",
    "gh gist list",
    "gh repo view",
    "gh label list",
    "gh run view 1",
    "gh pr view 1",
  ])
    assert.deepEqual(invocationEffects(command), ["shell.run"], command);
});

test("package execution wrappers retain child effects and literal data controls", () => {
  for (const prefix of [
    "npm exec --",
    "npm x --",
    "npm exec --yes --package=git --",
    "pnpm exec",
    "pnpm dlx",
    "yarn exec",
  ]) {
    for (const [child, effect] of [
      ["git push origin main", "remote.unapproved"],
      ["npm publish", "package.publish"],
      ["gh pr create --fill", "remote.unapproved"],
      ["ssh fixture.invalid", "transport.ssh"],
    ])
      assert.deepEqual(invocationEffects(`${prefix} ${child}`), [effect]);
    assert.deepEqual(invocationEffects(`${prefix} echo 'git push'`), [
      "shell.run",
    ]);
  }
  for (const option of ["-c", "--call", "--call="])
    assert.deepEqual(
      invocationEffects(
        `npm exec ${option}${option.endsWith("=") ? "" : " "}'git push origin main'`,
      ),
      ["remote.unapproved"],
    );
  assert.deepEqual(invocationEffects("yarn npm publish"), ["package.publish"]);
  assert.deepEqual(invocationEffects("npm exec git push --package=git"), [
    "remote.unapproved",
  ]);
  assert.throws(
    () => invocationEffects("npm exec echo --call 'git push'"),
    /adapter/,
  );
  assert.deepEqual(invocationEffects("npm exec echo -- --call 'git push'"), [
    "shell.run",
  ]);
  assert.deepEqual(invocationEffects("npm exec -c \"echo 'git push'\""), [
    "shell.run",
  ]);
  assert.deepEqual(
    commitMessageInputs("npm exec -- git commit -m 'Plain subject'"),
    [{ messages: ["Plain subject"], files: [] }],
  );
  assert.throws(
    () => invocationEffects("npm exec --unsupported echo hi"),
    /adapter/,
  );
});

test("assignments and Git command configuration retain the literal invocation floor", () => {
  for (const payload of [
    "git push origin main",
    "npm publish",
    "ssh fixture.invalid",
  ])
    for (const command of [
      ...[
        "diff.external",
        "core.fsmonitor",
        "core.sshCommand",
        "credential.helper",
        "core.editor",
        "core.pager",
      ].flatMap((key) => [
        `git -c ${key}='${payload} #' diff`,
        `git -c${key}='${payload} #' status`,
        `X='${payload}'; git --config-env=${key}=X diff`,
        `X='${payload}'; git --config-env ${key}=X diff`,
      ]),
      ...[
        "GIT_EXTERNAL_DIFF",
        "GIT_SEQUENCE_EDITOR",
        "GIT_SSH_COMMAND",
        "X",
      ].flatMap((key) => [
        `${key}='${payload}' git diff`,
        `env ${key}='${payload}' unknown-program "$${key}"`,
        `${key}='${payload}'; find . -maxdepth 0 -exec $${key} \\;`,
        `${key}='${payload}'; script -q /dev/null $${key}`,
        `${key}='${payload}'; sudo -u fixture $${key}`,
      ]),
    ])
      assert.throws(() => invocationEffects(command), /adapter/, command);
  for (const command of [
    "git -c core.pager=cat log -1",
    "GIT_PAGER=cat git log -1",
    "X=cat git --config-env=core.pager=X log -1",
    "git commit -m 'Refuse git push inside hooks'",
    "git log --grep='git push'",
    "rg 'X=git push' docs/",
  ])
    assert.deepEqual(invocationEffects(command), ["shell.run"], command);
});

test("case-folded executable names retain effects without folding data operands", () => {
  for (const [command, effect] of [
    ["GIT push origin main", "remote.unapproved"],
    ["Git push origin main", "remote.unapproved"],
    ["/opt/homebrew/bin/GIT push origin main", "remote.unapproved"],
    ["GH pr create --fill", "remote.unapproved"],
    ["NPM publish", "package.publish"],
    ["PNPM publish", "package.publish"],
    ["YARN publish", "package.publish"],
    ["SSH fixture.invalid", "transport.ssh"],
    ["SCP file fixture.invalid:file", "transport.ssh"],
    ["SFTP fixture.invalid", "transport.ssh"],
    ["ENV NPM exec -- GIT push", "remote.unapproved"],
  ])
    assert.deepEqual(invocationEffects(command), [effect], command);
  assert.throws(
    () => invocationEffects("unknown-program 'GIT push'"),
    /adapter/,
  );
  assert.deepEqual(invocationEffects("ECHO 'GIT push'"), ["shell.run"]);
  assert.deepEqual(commitMessageInputs("GIT commit -m 'Mixed Case'"), [
    { messages: ["Mixed Case"], files: [] },
  ]);
});

test("effect-program classification preserves effect distinctions while hooks delegate to host permissions", (t) => {
  const commands = [
    ...["-x", "--exec", "--exec="].map(
      (flag) =>
        `git rebase ${flag}${flag.endsWith("=") ? "" : " "}'git push origin fixture' HEAD~1`,
    ),
    "git bisect run git push origin fixture",
    "git filter-branch --tree-filter 'git push origin fixture' HEAD",
    "git difftool --no-prompt -x 'git push origin fixture #' HEAD~1 -- README.md",
    "git difftool --extcmd='git push origin fixture #' HEAD~1",
    "git submodule foreach 'git push origin fixture'",
    "git submodule foreach git push origin fixture",
    "npm explore typescript -- git push origin fixture",
    "npm explore typescript -- npm publish",
    "yarn workspace @dotln/skeleton exec git push origin fixture",
    "yarn workspaces run exec git push origin fixture",
    "git config diff.external 'git push origin fixture #'; git diff HEAD~1 -- README.md",
    "git config alias.p '!git push origin fixture'; git p",
    "git config core.sshCommand 'git push origin fixture #'; git fetch",
    "git config --local core.pager 'git push origin fixture #'; git log -1",
    "gh alias set --shell p 'git push origin fixture'; gh p",
    // New subcommands and option spellings cannot silently opt out of the floor.
    ...["git", "gh", "npm", "pnpm", "yarn"].flatMap((program) =>
      ["git push", "npm publish", "gh pr create", "ssh fixture.invalid"].map(
        (payload) => `${program} future-command --future-option '${payload}'`,
      ),
    ),
    "git rebase --message='git push' HEAD~1",
    "git log --grep harmless --future-option 'git push'",
    "git grep --open-files-in-pager='git push' pattern",
    "git grep -O 'git push' pattern",
    "git grep --future-option 'git push' pattern",
    "git commit -m harmless --future-option 'git push'",
    "git commit -- -m 'git push'",
    "git -c core.pager='git push' log --grep harmless",
    "echo 'git push' | npm explore typescript -- sh",
  ];
  const controls = [
    "git rebase -x 'echo hi' HEAD~1",
    "npm explore typescript -- ls",
    "git config core.pager cat",
    "git -c core.pager=cat log -1",
    ...["commit", "tag", "notes add", "stash push"].flatMap((subcommand) =>
      ["-m 'git push'", "--message='npm publish'"].map(
        (message) => `git ${subcommand} ${message}`,
      ),
    ),
    "git commit -am'git push'",
    "git commit -F 'git push.txt'",
    "git tag --file='git push.txt' fixture",
    "git notes add -F 'git push.txt'",
    "git log --grep='git push' -S'npm publish' -G 'gh pr create'",
    "git grep -e 'git push' -- README.md",
    "git grep 'git push'",
    "git grep -n -F 'git push'",
    "git grep -- 'git push'",
    "rg 'git push' docs/",
    "cat <<'TEXT'\ngit push\nTEXT",
    "npm exec -- echo 'git push'",
  ];
  const isDenied = (command) => {
    try {
      return invocationEffects(command).some((effect) =>
        ["remote.unapproved", "package.publish", "transport.ssh"].includes(
          effect,
        ),
      );
    } catch (error) {
      assert.match(error.message, /adapter/);
      return true;
    }
  };
  for (const command of commands)
    assert.equal(isDenied(command), true, command);
  for (const command of controls)
    assert.ok(
      invocationEffects(command).every((effect) => effect === "shell.run"),
      command,
    );

  const root = repo(t, { runtime: true });
  emitHarness(root);
  let visible = 0;
  for (const [advised, cases] of [
    [true, commands],
    [false, controls],
  ])
    for (const command of cases) {
      const before = advisoryRows(root).length;
      const result = spawnSync(
        process.execPath,
        [".claude/hooks/permissions.mjs"],
        {
          cwd: root,
          input: json(
            input(root, "PreToolUse", "fixture", {
              tool_name: "Bash",
              tool_input: { command },
            }),
          ),
          encoding: "utf8",
        },
      );
      assert.equal(result.status, 0, result.stderr);
      const response = JSON.parse(result.stdout);
      assert.equal(
        response.hookSpecificOutput?.permissionDecision,
        undefined,
        command,
      );
      const rows = advisoryRows(root);
      assert.equal(rows.length - before, advised ? 1 : 0, command);
      if (advised) {
        assert.match(
          rows.at(-1).advisory,
          /advisory:.*host permissions decide/,
          command,
        );
        if (response.systemMessage) visible++;
      } else assert.deepEqual(response, {}, command);
    }
  assert.equal(visible, 1);
});

test("live-gate hooks count one invariant refusal per tool use without retaining its identity", async (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  beginHarnessSession(root, "fixture", "executor");
  const settings = JSON.parse(
    readFileSync(join(root, ".claude/settings.json"), "utf8"),
  );
  const hooks = settings.hooks.PreToolUse.flatMap((row) => row.hooks);
  const command = "touch own.txt";
  const active = beginGateRun(root, "npm test");
  t.after(() => active.release());
  const runHooks = (toolUseId, session = "fixture") => {
    let denied = 0;
    for (const hook of hooks) {
      const path = hook.command.match(/\$CLAUDE_PROJECT_DIR\/(.+)"$/)[1];
      const result = spawnSync(process.execPath, [path], {
        cwd: root,
        input: json(
          input(root, "PreToolUse", session, {
            tool_name: "Bash",
            tool_use_id: toolUseId,
            tool_input: { command },
          }),
        ),
        encoding: "utf8",
      });
      assert.equal(result.status, 0, result.stderr);
      if (
        JSON.parse(result.stdout).hookSpecificOutput?.permissionDecision ===
        "deny"
      )
        denied++;
    }
    assert.ok(denied > 1, "reproduce multiple denying hooks for one tool use");
  };
  const count = async () =>
    (await collectMeta(root)).orders.find((row) => row.workOrder === "WO-999")
      .metrics.guardRefusals;
  runHooks("fixture-tool-one");
  assert.equal(await count(), 1);
  runHooks("fixture-tool-one"); // Re-delivering the same event is not a new refusal.
  assert.equal(await count(), 1);
  runHooks("fixture-tool-two"); // Identical command, distinct invocation.
  assert.equal(await count(), 2);
  beginHarnessSession(root, "fixture-other", "executor");
  runHooks("fixture-tool-one", "fixture-other");
  assert.equal(await count(), 3);
  const journal = readFileSync(
    statePath(root).replace(/\.json$/, ".jsonl"),
    "utf8",
  );
  for (const value of [command, "fixture-tool-one", "fixture-tool-two"])
    assert.ok(!journal.includes(value));
});

test("WO-132 delegated advisories are journaled without counting guard refusals or retaining command bytes", async (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  beginHarnessSession(root, "fixture", "executor");
  const visible = [];
  const invoke = (name, event, tool, command) => {
    const result = spawnSync(process.execPath, [`.claude/hooks/${name}.mjs`], {
      cwd: root,
      input: json(
        input(root, event, "fixture", {
          tool_name: tool,
          tool_input: { command },
        }),
      ),
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
    const response = JSON.parse(result.stdout);
    if (response.systemMessage) visible.push(response.systemMessage);
    return response;
  };
  const commands = ["git push origin refusal-fixture", "git $FIXTURE_COMMAND"];
  for (const command of commands)
    assert.equal(
      invoke("permissions", "PreToolUse", "Bash", command).hookSpecificOutput
        ?.permissionDecision,
      undefined,
    );
  assert.deepEqual(
    invoke("permissions", "PreToolUse", "Bash", "echo admitted-fixture"),
    {},
  );
  assert.equal(
    invoke(
      "no-attribution",
      "PreToolUse",
      "Bash",
      "git commit -m 'Claude-Session: fixture'",
    ).hookSpecificOutput?.permissionDecision,
    undefined,
  );
  const stop = invoke("finish", "Stop", undefined, undefined);
  assert.match(stop.systemMessage, /Observed facts/);
  assert.deepEqual(visible.slice(0, -1), [
    "DotLn advisory: compiled authority does not permit remote.unapproved; host permissions decide.",
    "DotLn advisory: command classification: Dynamic or missing Git subcommand requires an explicit effect adapter; host permissions decide.",
    "DotLn advisory: no-attribution: AI attribution footer or trailer; host permissions decide.",
  ]);
  assert.equal(visible.at(-1), stop.systemMessage);
  assert.equal(stop.decision, undefined);
  const journal = readFileSync(
    statePath(root).replace(/\.json$/, ".jsonl"),
    "utf8",
  );
  const refusals = journal
    .trim()
    .split("\n")
    .map(JSON.parse)
    .filter((row) => row.refusal);
  assert.equal(refusals.length, 0);
  const advisories = journal
    .trim()
    .split("\n")
    .map(JSON.parse)
    .filter((row) => row.delegated);
  assert.equal(
    advisories.filter((row) => row.event === "PreToolUse").length,
    3,
  );
  assert.equal(advisories.filter((row) => row.event === "Stop").length, 1);
  assert.ok(advisories.every((row) => /advisory:/.test(row.advisory)));
  for (const command of [...commands, "Claude-Session: fixture"])
    assert.ok(!journal.includes(command));
  const measured = (await collectMeta(root)).orders.find(
    (row) => row.workOrder === "WO-999",
  );
  assert.equal(measured.metrics.guardRefusals, 0);
  assert.equal(measured.metrics.stopRefusals, 0);
  for (const command of commands)
    assert.equal(
      invoke("permissions", "PreToolUse", "Bash", command).systemMessage,
      undefined,
    );
  assert.equal(
    invoke(
      "no-attribution",
      "PreToolUse",
      "Bash",
      "git commit -m 'Claude-Session: fixture'",
    ).systemMessage,
    undefined,
  );
  assert.equal(
    visible.length,
    4,
    "repeated identities remain quiet after Stop",
  );
});

test("dynamic executable and subcommand operands refuse while literal dollars and paths remain data", () => {
  for (const command of [
    "$G push origin main",
    "git $P origin main",
    "P=push; git $P origin main",
    "git ${X:-push} origin main",
    "git $'push' origin main",
    '"$G" push',
    'git "$P"',
    "exec $G push",
    "npm $P",
    "pnpm ${P}",
    "yarn $P",
    "gh $P create",
    "gh pr $P",
    "git -c color.ui=false $P",
    'eval "$COMMAND"',
    'bash -c "$COMMAND"',
    "printf push | xargs git",
    "printf publish | xargs npm",
    "printf merge | xargs gh pr",
    "printf git | xargs",
  ])
    assert.throws(
      () => invocationEffects(command),
      /Dynamic.*adapter/,
      command,
    );
  for (const command of [
    "cat $TMPDIR/result",
    'cat "$TMPDIR/result"',
    "rg '$G push' docs/",
    "echo ${X:-push}",
    "git log '$P'",
    "git '\\$P'",
    "git '$P'",
    "git \\$P",
    "xargs git status",
  ])
    assert.deepEqual(invocationEffects(command), ["shell.run"], command);
});

test("commit attribution extracts actual invocation messages and hooks give actionable advisories", (t) => {
  for (const command of [
    "echo 'git commit'",
    "echo 'git commit -m x'",
    "grep -n -E 'commit-message-bytes|git commit' source.ts",
    "printf '%s' 'git commit'",
    "git --version",
    "git log",
    "command -v git",
  ])
    assert.deepEqual(commitMessageInputs(command), [], command);
  assert.deepEqual(
    commitMessageInputs(
      "exec git -c color.ui=false commit -m fix --message='details'",
    ),
    [{ messages: ["fix", "details"], files: [] }],
  );
  assert.deepEqual(
    commitMessageInputs("git commit -amfix; eval 'git commit -F message.txt'"),
    [
      { messages: ["fix"], files: [] },
      { messages: [], files: ["message.txt"] },
    ],
  );
  assert.deepEqual(commitMessageInputs("xargs git commit -m fix --"), [
    { messages: ["fix"], files: [] },
  ]);
  for (const command of [
    "git commit",
    "git commit -m",
    'git commit -m "$MESSAGE"',
    "git commit -m valid; git commit",
    "xargs git commit -m fix",
  ])
    assert.throws(
      () => commitMessageInputs(command),
      /Commit message|commit message|commit argument/,
      command,
    );
  const root = repo(t, { runtime: true });
  emitHarness(root);
  const invoke = (command) => {
    const result = spawnSync(
      process.execPath,
      [".claude/hooks/no-attribution.mjs"],
      {
        cwd: root,
        input: json(
          input(root, "PreToolUse", "attribution-fixture", {
            tool_name: "Bash",
            tool_input: { command },
          }),
        ),
        encoding: "utf8",
      },
    );
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  assert.deepEqual(invoke("echo 'git commit'"), {});
  assert.deepEqual(invoke("git commit -m fix"), {});
  assert.deepEqual(invoke("xargs git commit -m fix --"), {});
  const first = invoke("xargs git commit -m fix");
  assert.equal(first.hookSpecificOutput?.permissionDecision, undefined);
  assert.equal(
    first.systemMessage,
    "DotLn advisory: command classification: Dynamic or missing commit argument requires an explicit effect adapter; host permissions decide.",
  );
  assert.equal(invoke("xargs git commit -m fix").systemMessage, undefined);
  const refused = invoke("git commit");
  assert.equal(
    refused.systemMessage,
    "DotLn advisory: command classification: Commit message bytes unavailable; use an explicit message or message file; host permissions decide.",
  );
  assert.equal(invoke("git commit").systemMessage, undefined);
  const advisory = advisoryRows(root, "attribution-fixture").at(-1).advisory;
  assert.match(advisory, /command classification: Commit message/);
  assert.doesNotMatch(advisory, /runtime unavailable/);
  write(root, "message.txt", "Claude-Session: synthetic\n");
  assert.equal(
    invoke("exec git commit -F message.txt").hookSpecificOutput
      ?.permissionDecision,
    undefined,
  );
});

test("installed permission hook distinguishes classification advisories from runtime failure", async (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  beginHarnessSession(root, "fixture", "executor");
  const visible = [];
  const invoke = (command) => {
    const result = spawnSync(
      process.execPath,
      [".claude/hooks/permissions.mjs"],
      {
        cwd: root,
        input: json(
          input(root, "PreToolUse", "fixture", {
            tool_name: "Bash",
            tool_input: { command },
          }),
        ),
        encoding: "utf8",
      },
    );
    assert.equal(result.status, 0, result.stderr);
    const response = JSON.parse(result.stdout);
    if (response.systemMessage) visible.push(response.systemMessage);
    return response;
  };
  for (const command of [
    "git push",
    "/usr/bin/git push",
    "/usr/bin/env git push",
    "exec git push",
    "if true; then git push; fi",
    "npx npm publish",
    "npm exec -- npm publish",
    "npm x -- git push origin main",
    "pnpm exec git push origin main",
    "pnpm dlx git push origin main",
    "yarn exec git push origin main",
    "yarn npm publish",
    "git -c diff.external='git push origin main #' diff",
    "GIT_EXTERNAL_DIFF='git push origin main #' git diff",
    "X='git push origin main'; find . -maxdepth 0 -exec $X \\;",
    "GIT push origin main",
    "printf push | xargs git",
    "printf push | xargs -I{} git {}",
    "echo 'git push' | sh",
    "node -e \"require('child_process').execSync('git push')\"",
    "git -c alias.p=push p",
    "git send-pack origin refs/heads/main",
    "gh api -X POST repos/o/r/pulls",
    "gh pr comment 1 --body hello",
    "(echo 'git push origin main') | sh",
    "{ echo 'git push origin main'; echo harmless; } | sh",
    "echo 'git push origin main' 2>&1 | sh",
    "csh -c 'git push origin main'",
    "python3 -Ic 'import os; os.system(\"git push origin main\")'",
    "find . -maxdepth 0 -exec sh -c 'git push origin main' \\;",
    "gh api --input body.json repos/o/r/pulls",
    "gh api graphql --input q.json",
    "gh workflow run build.yml",
  ])
    assert.equal(
      invoke(command).hookSpecificOutput?.permissionDecision,
      undefined,
    );
  assert.deepEqual(invoke("node -e 'console.log(\n1)'"), {});
  assert.equal(invoke("git $P").systemMessage, undefined);
  assert.match(
    advisoryRows(root).at(-1).advisory,
    /command classification: Dynamic/,
  );
  const refused = invoke("echo $(git push)");
  assert.equal(refused.hookSpecificOutput?.permissionDecision, undefined);
  // A dynamic substitution is left to host permissions on nearly every
  // compound call, so it is journaled and not shown (WO-254).
  assert.equal(refused.systemMessage, undefined);
  assert.deepEqual(
    (({ advisory, shown }) => ({ advisory, shown }))(advisoryRows(root).at(-1)),
    {
      advisory:
        "DotLn advisory: command classification: Dynamic shell substitution requires an explicit effect adapter; host permissions decide.",
      shown: false,
    },
  );
  assert.equal(invoke("git push").systemMessage, undefined);
  assert.equal(invoke("echo $(git push)").systemMessage, undefined);
  assert.deepEqual(visible, [
    "DotLn advisory: compiled authority does not permit remote.unapproved; host permissions decide.",
    "DotLn advisory: compiled authority does not permit package.publish; host permissions decide.",
    "DotLn advisory: command classification: Opaque program contains a denied invocation; an explicit effect adapter is required; host permissions decide.",
    "DotLn advisory: command classification: Dynamic or missing Git subcommand requires an explicit effect adapter; host permissions decide.",
    "DotLn advisory: command classification: Xargs substitution requires an explicit effect adapter; host permissions decide.",
    "DotLn advisory: command classification: Git alias configuration requires an explicit effect adapter; host permissions decide.",
  ]);
  assert.match(
    advisoryRows(root).at(-1).advisory,
    /command classification: Dynamic/,
  );
  assert.doesNotMatch(
    advisoryRows(root).at(-1).advisory,
    /runtime unavailable/,
  );
  const timings = readFileSync(
    statePath(root).replace(/\.json$/, ".jsonl"),
    "utf8",
  )
    .trim()
    .split("\n")
    .map(JSON.parse)
    .filter((row) => row.hookTiming);
  assert.ok(timings.length >= 9);
  assert.ok(
    timings.every(
      (row) =>
        row.hookTiming.durationMs > 0 && row.hookTiming.kind === "permission",
    ),
  );
  const measured = (await collectMeta(root)).orders.find(
    (row) => row.workOrder === "WO-999",
  );
  assert.equal(measured.metrics.hookRuns, timings.length);
  assert.equal(
    measured.metrics.hookPeakMs,
    Math.max(...timings.map((row) => row.hookTiming.durationMs)),
  );
  assert.equal(
    measured.dispatches.find((row) => row.role === "executor").hookRuns,
    timings.length,
  );
});

test("harness evidence --fail records only the diff check the failing verdict requires", async (t) => {
  const root = repo(t, { runtime: true });
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt harness CLI",
  );
  // Keep the real preparation dependency graph local so relative imports
  // resolve to the fixture-owned source files.
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
    dereference: true,
  });
  mkdirSync(join(root, "packages/skeleton/src"), { recursive: true });
  installBeaconFixture(root);
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — Fixture (v0.1.0)\n\n**Model:** fixture\n**Effort:** max\n**Cost:** fixture\n**Depends on:** none\n",
  );
  write(
    root,
    "docs/planning/work-order-map.md",
    "<!-- dotln-work-order-sequence:start -->\n<!-- dotln-work-order-sequence:end -->\n",
  );
  emitHarness(root);
  beginHarnessSession(root, "fixture", "verifier");
  write(
    root,
    "package.json",
    json({
      type: "module",
      scripts: {
        harness: JSON.parse(readFileSync(join(source, "package.json"), "utf8"))
          .scripts.harness,
        test: "node .runtime/check.mjs",
      },
    }),
  );
  write(
    root,
    "scripts/build.mjs",
    'process.env.npm_lifecycle_event = "build"; await import("../.runtime/check.mjs");\n',
  );
  write(
    root,
    ".runtime/check.mjs",
    "import { appendFileSync } from 'node:fs'; appendFileSync('.runtime/runs.txt', process.env.npm_lifecycle_event + '\\n');\n",
  );
  const runs = () => {
    try {
      return readFileSync(join(root, ".runtime/runs.txt"), "utf8")
        .trim()
        .split("\n")
        .filter(Boolean);
    } catch {
      return [];
    }
  };
  const invoke = (...flags) => {
    const result = spawnSync(
      "npm",
      ["run", "harness", "--", "evidence", ...flags],
      {
        cwd: root,
        encoding: "utf8",
      },
    );
    assert.equal(result.status, 0, result.stdout + result.stderr);
    return readGateChecks(root);
  };
  const failChecks = invoke("--fail");
  assert.deepEqual(
    failChecks.map((check) => check.checkId),
    ["git diff --check"],
    "a failing verdict records only the whitespace check",
  );
  assert.ok(
    failChecks.every((check) => check.executed && check.exitCode === 0),
  );
  assert.deepEqual(
    runs(),
    ["build"],
    "the package wrapper builds but never spawns the suite gate on failure",
  );
  const completion = await requireLifecycleEvidence(
    root,
    "verification-result",
    "pass",
    "WO-999",
  );
  assert.equal(
    completion.productGate,
    undefined,
    "completion does not require a product gate",
  );
  const fullChecks = invoke();
  assert.deepEqual(
    [...new Set(fullChecks.map((check) => check.checkId))].sort(),
    ["git diff --check", "npm test"],
    "an absent verdict explicitly runs the product gate",
  );
  assert.ok(
    fullChecks.every((check) => check.executed && check.exitCode === 0),
  );
  assert.deepEqual(runs(), ["build", "build", "test"]);
});

test("WO-132 harness evidence reuses product results across document edits and invalidates source edits", async (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  beginHarnessSession(root, "fixture", "executor");
  write(
    root,
    "package.json",
    json({ type: "module", scripts: { test: "node .runtime/check.mjs" } }),
  );
  write(
    root,
    ".runtime/check.mjs",
    "import { appendFileSync } from 'node:fs'; appendFileSync('.runtime/runs.txt', 'test\\n');\n",
  );
  const count = () =>
    readFileSync(join(root, ".runtime/runs.txt"), "utf8").trim().split("\n");
  const initial = runHarnessEvidence(root);
  assert.deepEqual(
    initial.map((row) => row.checkId),
    ["npm test", "git diff --check"],
  );
  assert.equal(initial[0].codeIdentity, gateCodeIdentity(root));
  assert.deepEqual(count(), ["test"]);
  write(root, "docs/receipt.md", "Documentation changed after measurement.\n");
  const reused = runHarnessEvidence(root);
  assert.deepEqual(reused[0], initial[0]);
  assert.deepEqual(
    findGateCheck(root, "npm test", gateTreeHash(root)),
    initial[0],
    "the shared lookup matches product identity independently of the requested tree",
  );
  assert.notEqual(reused[1].treeHash, initial[1].treeHash);
  const review = await requireLifecycleEvidence(
    root,
    "final-review-result",
    "pass",
    "WO-999",
  );
  assert.equal(review.productGate.codeIdentity, initial[0].codeIdentity);
  assert.ok(
    !review.advisories.some((message) =>
      /No passing product gate/.test(message),
    ),
  );
  assert.deepEqual(count(), ["test"]);
  const facts = [];
  await evaluateHarnessHook(
    config(root, "finish"),
    input(root, "Stop"),
    root,
    (policy, fact, effect) => {
      facts.push(fact);
      return feedbackBoundary(policy, fact, effect);
    },
  );
  assert.deepEqual(
    facts.find((fact) => fact.kind === "application-evidence").requiredChecks,
    ["npm test", "git diff --check"],
  );
  write(root, "docs/receipt.md", "New document bytes.\n");
  recordGateChecks(root, [
    { ...initial[0], exitCode: 1, recordedAt: new Date().toISOString() },
    { ...initial[0], executed: false, recordedAt: new Date().toISOString() },
  ]);
  assert.deepEqual(
    runHarnessEvidence(root)[0],
    initial[0],
    "failed or unexecuted later observations do not erase a successful result",
  );
  assert.deepEqual(count(), ["test"]);
  write(root, "changed-source.js", "export const changed = true;\n");
  runGit(root, ["add", "changed-source.js"], fixtureGitOptions);
  const changed = runHarnessEvidence(root);
  assert.notEqual(changed[0].codeIdentity, initial[0].codeIdentity);
  assert.equal(changed[0].codeIdentity, gateCodeIdentity(root));
  assert.deepEqual(count(), ["test", "test"]);
});

test("concurrent observers publish readable session state and persistent damage is named", async (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  beginHarnessSession(root, "concurrent-state", "executor");
  const saved = state(root, "concurrent-state");
  saved.beforeOutputs = Object.fromEntries(
    Array.from({ length: 400 }, (_, index) => [
      `inherited-${index}.txt`,
      "a".repeat(64),
    ]),
  );
  writeFileSync(statePath(root, "concurrent-state"), json(saved));
  const read = input(root, "PostToolUse", "concurrent-state", {
    tool_name: "Read",
    tool_input: { file_path: join(root, "CLAUDE.md") },
    tool_response: {
      file: {
        content: readFileSync(join(root, "CLAUDE.md"), "utf8"),
        startLine: 1,
        numLines: 2,
      },
    },
  });
  const worker = join(root, ".runtime/session-race.mjs");
  writeFileSync(
    worker,
    `
    import { readFileSync } from 'node:fs';
    const [root, policyText, inputText] = process.argv.slice(2);
    const policy = JSON.parse(policyText), input = JSON.parse(inputText);
    const runtime = root + '/' + policy.runtime.snapshot;
    const { evaluateHarnessHook } = await import(runtime + '/packages/skeleton/dist/src/harness-host.js');
    const { feedbackBoundary } = await import(runtime + '/packages/skeleton/dist/src/feedback-boundary.js');
    for (let round = 0; round < 100; round++) {
      const response = await evaluateHarnessHook(policy, input, root, feedbackBoundary);
      if (response.decision === 'block' || response.hookSpecificOutput?.permissionDecision === 'deny')
        throw new Error(JSON.stringify(response));
    }
    process.stdout.write('100');
  `,
  );
  const counts = await Promise.all(
    [
      "read-observer",
      "write-observer",
      "no-lint-type-disables-as-fixes",
      "no-lint-type-disables-as-fixes",
    ].map(
      (name) =>
        new Promise((done, fail) => {
          const policy = config(root, name);
          const child = spawn(
            process.execPath,
            [
              worker,
              root,
              JSON.stringify(policy),
              JSON.stringify({ ...read, hook_event_name: policy.event }),
            ],
            {
              cwd: root,
              stdio: ["ignore", "pipe", "pipe"],
            },
          );
          let out = "",
            err = "";
          child.stdout.on("data", (chunk) => {
            out += chunk;
          });
          child.stderr.on("data", (chunk) => {
            err += chunk;
          });
          child.on("error", fail);
          child.on("exit", (code) =>
            code
              ? fail(new Error(err || `hook worker exited ${code}`))
              : done(Number(out)),
          );
        }),
    ),
  );
  assert.equal(
    counts.reduce((sum, count) => sum + count, 0),
    400,
  );
  assert.equal(state(root, "concurrent-state").role, "executor");
  assert.ok(
    !readdirSync(join(root, "docs/control/local/harness")).some((name) =>
      name.endsWith(".tmp"),
    ),
  );
  writeFileSync(statePath(root, "concurrent-state"), "{");
  const failed = spawnSync(
    process.execPath,
    [".claude/hooks/permissions.mjs"],
    {
      cwd: root,
      input: json({ ...read, hook_event_name: "PreToolUse" }),
      encoding: "utf8",
    },
  );
  assert.equal(failed.status, 0, failed.stderr);
  assert.match(
    JSON.parse(failed.stdout).systemMessage,
    /session state unreadable/,
  );
  assert.equal(readFileSync(statePath(root, "concurrent-state"), "utf8"), "{");
});

test("closeout preview and copy preserve collisions, harness state, terms and every intake byte", (t) => {
  const from = repo(t),
    main = repo(t);
  write(from, "docs/control/local/harness/session.json", "subject state");
  write(main, "docs/control/local/harness/session.json", "main state");
  write(main, "docs/control/local/terms.txt", "fixture-only-term\n");
  write(from, "docs/intake/notes/same.md", "same\n");
  write(main, "docs/intake/notes/same.md", "same\n");
  write(from, "docs/intake/notes/new.md", "new\0bytes\n");
  write(from, "docs/intake/notes/collision.md", "subject\n");
  write(main, "docs/intake/notes/collision.md", "main\n");
  const before = [snapshot(from), snapshot(main)];
  const preview = reconcileIntake(from, main, "WO-999", { dryRun: true });
  assert.deepEqual([snapshot(from), snapshot(main)], before);
  assert.equal(preview.files.length, 3);
  const applied = reconcileIntake(from, main, "WO-999");
  assert.deepEqual(snapshot(from), before[0]);
  for (const row of applied.files)
    assert.deepEqual(
      readFileSync(join(from, row.source)),
      readFileSync(join(main, row.destination)),
    );
  assert.equal(
    readFileSync(join(main, "docs/intake/notes/collision.md"), "utf8"),
    "main\n",
  );
  assert.equal(
    readFileSync(
      join(main, "docs/intake/notes/collision.md.from-WO-999"),
      "utf8",
    ),
    "subject\n",
  );
  assert.equal(
    readFileSync(join(main, "docs/control/local/terms.txt"), "utf8"),
    "fixture-only-term\n",
  );
  assert.deepEqual(
    reconcileIntake(from, main, "WO-999").files.map((row) => row.disposition),
    ["identical", "identical", "identical"],
  );
  assert.equal(
    classifyIgnoredMaterial("docs/control/local/harness/a").disposable,
    true,
  );
  assert.equal(
    classifyIgnoredMaterial("docs/control/local/cache/release-list.json")
      .disposable,
    true,
  );
  assert.equal(
    classifyIgnoredMaterial("docs/control/local/cached-terms.txt").disposable,
    false,
  );
  assert.equal(
    classifyIgnoredMaterial("docs/control/local/terms.txt").disposable,
    false,
  );
  assert.equal(
    classifyIgnoredMaterial("docs/control/local/terms.txt")
      .releaseEvidenceAllowed,
    true,
  );
  symlinkSync(
    join(main, "docs/intake/notes"),
    join(from, "docs/intake/escape"),
  );
  assert.throws(() => reconcileIntake(from, main, "WO-999"), /symlink|regular/);
});

test("closeout classifies nested repositories: outside intake they are scratch, removed with a record, and every blocker names its lane and remedy", (t) => {
  const from = repo(t),
    main = repo(t),
    local = "docs/control/local";
  const mount = `${local}/feedback/verifier/mount`;
  mkdirSync(join(from, mount), { recursive: true });
  runGit(join(from, mount), ["init", "-q"], fixtureGitOptions);
  excludeFixtureOwnership(join(from, mount));
  const kept = `${local}/prototypes/repo`;
  mkdirSync(join(from, kept), { recursive: true });
  runGit(join(from, kept), ["init", "-q"], fixtureGitOptions);
  excludeFixtureOwnership(join(from, kept));
  write(from, `${kept}/file.txt`, "kept nested content\n");
  const author = [
    "-c",
    "user.name=Fixture",
    "-c",
    "user.email=f@example.invalid",
  ];
  runGit(join(from, kept), [...author, "add", "file.txt"], fixtureGitOptions);
  runGit(
    join(from, kept),
    [...author, "-c", "maintenance.auto=false", "commit", "-qm", "kept"],
    fixtureGitOptions,
  );
  write(from, `${local}/terms.txt`, "subject terms\n");
  const preview = reconcileWorktreeMaterial(from, main, "WO-999", {
    dryRun: true,
  });
  // Both control-lane repositories are scratch: neither is archived, both
  // are removed with a record of their head commit.
  assert.deepEqual(
    preview.nestedRepositories.map((row) => [row.source, row.disposition]),
    [
      [mount, "disposable"],
      [kept, "disposable"],
    ],
  );
  const sources = preview.files.map((row) => row.source);
  assert.ok(!sources.some((path) => path.startsWith(kept)));
  assert.ok(!sources.some((path) => path.startsWith(mount)));
  const keptHead = runGit(
    join(from, kept),
    ["rev-parse", "HEAD"],
    fixtureGitOptions,
  );
  assert.deepEqual(
    preview.removals.map((row) => [
      row.path,
      row.head,
      row.remoteHeld,
      row.outcome,
    ]),
    [
      [mount, null, null, "would-remove"],
      [kept, keptHead, false, "would-remove"],
    ],
  );
  const rendered = renderIntakeReconciliation(preview);
  assert.equal(
    (
      rendered.match(
        /nested repository disposable; removed with the worktree/g,
      ) ?? []
    ).length,
    2,
  );
  assert.match(rendered, /Scratch removal: \{"worktree":/);
  assert.ok(
    existsSync(join(from, kept, "file.txt")),
    "a preview removes nothing",
  );
  const scaffolding = describeIgnoredMaterial(from, `${mount}/`);
  assert.equal(scaffolding.disposable, true);
  assert.match(
    scaffolding.classification,
    /scratch repository \(only \.git, no commit\)/,
  );
  const unit = describeIgnoredMaterial(from, `${kept}/`);
  assert.equal(unit.disposable, true);
  assert.match(unit.remedy, /scratch; removed with the worktree/);
  const applied = reconcileWorktreeMaterial(from, main, "WO-999");
  verifyPreservedMaterial(from, main, applied);
  const archive = `${local}/retained/WO-999`;
  assert.equal(existsSync(join(main, archive, "prototypes/repo")), false);
  assert.equal(existsSync(join(main, archive, "feedback")), false);
  assert.ok(
    existsSync(join(from, kept)),
    "preservation itself removes nothing",
  );
  // The caller removes scratch after its final preservation check.
  assert.deepEqual(
    removeScratchRepositories(from, applied.material).map((row) => [
      row.path,
      row.head,
      row.outcome,
    ]),
    [
      [mount, null, "removed"],
      [kept, keptHead, "removed"],
    ],
  );
  assert.equal(existsSync(join(from, kept)), false);
  assert.equal(existsSync(join(from, mount)), false);
  const env = describeIgnoredMaterial(from, ".env");
  assert.equal(env.lane, "other");
  assert.match(env.remedy, /operator terminal/);
  assert.doesNotMatch(env.remedy, /backup:intake/);
  assert.match(
    describeIgnoredMaterial(from, "docs/intake/raw.md").remedy,
    /npm run backup:intake/,
  );
  assert.match(
    describeIgnoredMaterial(from, ".claude/settings.local.json").remedy,
    /never deleted/,
  );
  assert.equal(
    describeIgnoredMaterial(from, "docs/intake/scratch/").disposable,
    false,
    "intake protection outranks scaffolding detection",
  );
});

test("unborn repositories with refs, staged-only bytes, dangling objects or unreadable metadata are no scaffolding; as scratch they are removed with a record", async (t) => {
  const { removeMountScaffolding } =
    await import("../packages/skeleton/dist/src/feedback-selfhost.js");
  for (const kind of ["refs", "index", "objects", "broken-head"]) {
    const from = repo(t),
      main = repo(t);
    const path = `docs/control/local/prototypes/${kind}`;
    const nested = join(from, path);
    mkdirSync(nested, { recursive: true });
    runGit(nested, ["init", "-q"], fixtureGitOptions);
    excludeFixtureOwnership(nested);
    if (kind === "refs") {
      runGit(
        nested,
        [
          "-c",
          "user.name=Fixture",
          "-c",
          "user.email=f@example.invalid",
          "-c",
          "maintenance.auto=false",
          "commit",
          "--allow-empty",
          "-qm",
          "saved",
        ],
        fixtureGitOptions,
      );
      runGit(
        nested,
        ["symbolic-ref", "HEAD", "refs/heads/unborn"],
        fixtureGitOptions,
      );
    } else if (kind === "index" || kind === "objects") {
      write(nested, "valuable.txt", "saved fixture bytes\n");
      runGit(nested, ["add", "valuable.txt"], fixtureGitOptions);
      if (kind === "objects")
        runGit(nested, ["rm", "--cached", "valuable.txt"], fixtureGitOptions);
      rmSync(join(nested, "valuable.txt"));
    } else write(nested, ".git/HEAD", "broken\n");
    assert.equal(inspectNestedRepository(from, path + "/").empty, false, kind);
    const described = describeIgnoredMaterial(from, path + "/");
    assert.equal(described.disposable, true, kind);
    assert.doesNotMatch(described.classification, /only \.git, no commit/);
    if (kind === "broken-head")
      assert.match(described.classification, /commit state unknown/);
    // The feedback mount helper still keeps anything that is not scaffolding.
    removeMountScaffolding(nested);
    assert.ok(existsSync(nested), `feedback mount preserves ${kind}`);
    const receipt = reconcileWorktreeMaterial(from, main, "WO-999");
    verifyPreservedMaterial(from, main, receipt);
    assert.deepEqual(
      receipt.nestedRepositories.map((row) => [row.source, row.disposition]),
      [[path, "disposable"]],
    );
    assert.deepEqual(
      removeScratchRepositories(from, scratchMaterial(receipt)).map((row) => [
        row.path,
        row.head,
        row.remoteHeld,
        row.outcome,
      ]),
      [[path, null, null, "removed"]],
      `an unborn or unreadable head records null, ${kind}`,
    );
    assert.equal(existsSync(nested), false);
    assert.equal(
      existsSync(
        join(main, "docs/control/local/retained/WO-999/prototypes", kind),
      ),
      false,
    );
  }
});

test("WO-044 VER-001 registration leases exclude teardown while allowing recovery contenders", async (t) => {
  const {
    withWriterRegistration,
    withWriterReservationLock,
    writerTeardownBlocker,
  } = await import("../packages/skeleton/src/writer-teardown.mjs");
  const root = repo(t);
  withWriterReservationLock(root, () => {
    assert.throws(
      () => seedHarnessWriter(root, { actorId: "contender", worktree: root }),
      (error) => {
        assert.match(error.message, /registration or teardown/);
        assert.ok(error.message.includes("dotln-writer-transition-"));
        return true;
      },
    );
  });
  assert.equal(harnessWriterView(root).reserved, false);
  withWriterRegistration(root, () => {
    withWriterRegistration(root, () => {
      assert.throws(
        () =>
          withWriterReservationLock(root, () => assert.fail("teardown ran")),
        /writer registration in progress/,
      );
    });
  });
  seedHarnessWriter(root, {
    actorId: "writer",
    worktree: root,
    owner: { pid: process.pid, source: "parent" },
  });
  assert.equal(harnessWriterView(root).alive, true);
  assert.match(writerTeardownBlocker(root), /writer reservation/);
});

test("closeout archives retained control files and nested directories without changing active main state", (t) => {
  const from = repo(t),
    main = repo(t);
  const local = "docs/control/local",
    archive = `${local}/retained/WO-999`;
  const retained = [
    "adjacent-work.jsonl",
    "feedback-one/nested/evidence.bin",
    "feedback-two/result.json",
    "feedback-three/record.txt",
    "process/measurements.json",
    "prototypes/nested/source.txt",
    "terms.txt",
  ];
  for (const path of retained)
    write(from, `${local}/${path}`, Buffer.from([0, 255, 13, 10, 1]));
  mkdirSync(join(from, local, "prototypes/empty"), { recursive: true });
  write(from, `${local}/harness/state.json`, "disposable subject session");
  write(main, `${local}/adjacent-work.jsonl`, "active main queue\n");
  write(main, `${local}/terms.txt`, "active main terms\n");
  write(main, `${local}/harness/state.json`, "active main session\n");
  const before = [snapshot(from), snapshot(main)];
  const preview = reconcileWorktreeMaterial(from, main, "WO-999", {
    dryRun: true,
  });
  assert.deepEqual([snapshot(from), snapshot(main)], before);
  assert.equal(
    existsSync(join(main, archive)),
    false,
    "dry run must not create even empty archive directories",
  );
  assert.equal(preview.files.length, retained.length);
  assert.ok(
    preview.directories.some(
      (row) => row.source === `${local}/prototypes/empty`,
    ),
  );
  const compact = renderIntakeReconciliation(preview);
  assert.match(compact, /^Worktree preservation preview: 7 files,/);
  assert.match(compact, /Use --list-material for preserved paths/);
  for (const path of retained)
    assert.ok(!compact.includes(`${archive}/${path}`));
  const rendered = renderIntakeReconciliation(preview, {
    listMaterial: true,
  });
  assert.deepEqual([snapshot(from), snapshot(main)], before);
  assert.ok(
    !/[a-f0-9]{64}/.test(JSON.stringify(preview)),
    "receipt objects must not expose private content digests",
  );
  for (const path of retained)
    assert.ok(rendered.includes(`${archive}/${path}`));
  for (const output of [compact, rendered]) {
    assert.ok(!output.includes("disposable subject session"));
    assert.ok(!output.includes("active main terms"));
    assert.ok(
      !/[a-f0-9]{64}/.test(output),
      "receipts must not print private content digests",
    );
  }
  const applied = reconcileWorktreeMaterial(from, main, "WO-999");
  assert.deepEqual(snapshot(from), before[0]);
  for (const [path, hash] of Object.entries(before[1]))
    assert.equal(snapshot(main)[path], hash);
  for (const path of retained)
    assert.deepEqual(
      readFileSync(join(main, archive, path)),
      readFileSync(join(from, local, path)),
    );
  assert.ok(existsSync(join(main, archive, "prototypes/empty")));
  assert.equal(existsSync(join(main, archive, "harness")), false);
  verifyPreservedMaterial(from, main, applied);
  assert.equal(
    runGit(main, ["status", "--porcelain"], fixtureGitOptions),
    "",
    "no retained records enter Git",
  );
});

test("closeout archive collisions and partial-copy retries retain both versions and verify bytes", (t) => {
  const from = repo(t),
    main = repo(t),
    local = "docs/control/local";
  const archive = `${local}/retained/WO-999`;
  write(from, `${local}/a.bin`, "new-a\0\n");
  write(from, `${local}/b.bin`, "new-b\0\n");
  write(from, `${local}/nested/file.txt`, "nested bytes\n");
  write(main, `${archive}/a.bin`, "existing-a\n");
  write(main, `${archive}/a.bin.from-WO-999`, "earlier archive\n");
  write(main, `${archive}/nested`, "existing file at directory path\n");
  mkdirSync(join(main, archive, "b.bin"), { recursive: true });
  let copied = 0;
  assert.throws(
    () =>
      reconcileWorktreeMaterial(from, main, "WO-999", {
        copyFile(source, destination, flags) {
          if (++copied === 2) {
            writeFileSync(destination, "partial bytes");
            throw new Error("injected copy failure");
          }
          copyFileSync(source, destination, flags);
        },
      }),
    /injected copy failure/,
  );
  assert.equal(readFileSync(join(from, local, "b.bin"), "utf8"), "new-b\0\n");
  const retry = reconcileWorktreeMaterial(from, main, "WO-999");
  verifyPreservedMaterial(from, main, retry);
  assert.equal(
    readFileSync(join(main, archive, "a.bin"), "utf8"),
    "existing-a\n",
  );
  assert.equal(
    readFileSync(join(main, archive, "a.bin.from-WO-999"), "utf8"),
    "earlier archive\n",
  );
  assert.equal(
    readFileSync(join(main, archive, "b.bin.from-WO-999"), "utf8"),
    "partial bytes",
  );
  assert.equal(
    readFileSync(join(main, archive, "nested"), "utf8"),
    "existing file at directory path\n",
  );
  assert.equal(
    readFileSync(join(main, archive, "nested.from-WO-999/file.txt"), "utf8"),
    "nested bytes\n",
  );
  const preserved = snapshot(main);
  assert.ok(
    reconcileWorktreeMaterial(from, main, "WO-999").files.every(
      (row) => row.disposition === "identical",
    ),
  );
  assert.deepEqual(snapshot(main), preserved);
  write(main, retry.files[0].destination, "corrupt preserved bytes");
  assert.throws(() => verifyPreservedMaterial(from, main, retry), /byte proof/);
  const repaired = reconcileWorktreeMaterial(from, main, "WO-999");
  write(from, `${local}/new-after-copy.txt`, "late arrival");
  assert.throws(
    () => verifyPreservedMaterial(from, main, repaired),
    /changed during preservation/,
  );
});

test("closeout refuses source and destination symlinks and unignored archive paths before any copy", (t) => {
  for (const escape of [
    "source-file",
    "source-directory",
    "destination-directory",
    "destination-file",
    "dangling-destination",
  ]) {
    const from = repo(t),
      main = repo(t),
      outside = repo(t);
    write(from, "docs/control/local/a.txt", "source bytes\n");
    write(outside, "outside.txt", "outside sentinel\n");
    const archive = "docs/control/local/retained/WO-999";
    mkdirSync(join(main, archive), { recursive: true });
    if (escape === "source-file")
      symlinkSync(
        join(outside, "outside.txt"),
        join(from, "docs/control/local/z.txt"),
      );
    if (escape === "source-directory")
      symlinkSync(outside, join(from, "docs/control/local/z"));
    if (escape === "destination-directory")
      symlinkSync(outside, join(main, archive, "z"));
    if (escape === "destination-directory")
      write(from, "docs/control/local/z/new.txt", "nested source");
    if (escape === "destination-file")
      symlinkSync(join(outside, "outside.txt"), join(main, archive, "a.txt"));
    if (escape === "dangling-destination")
      symlinkSync(join(outside, "missing.txt"), join(main, archive, "a.txt"));
    const before = [snapshot(from), snapshot(main), snapshot(outside)];
    for (const dryRun of [true, false])
      assert.throws(
        () => reconcileWorktreeMaterial(from, main, "WO-999", { dryRun }),
        /symlink/,
      );
    assert.deepEqual(
      [snapshot(from), snapshot(main), snapshot(outside)],
      before,
    );
  }
  const from = repo(t),
    main = repo(t);
  write(from, "docs/control/local/a.txt", "protected bytes");
  write(main, ".gitignore", "docs/intake/\n");
  const before = snapshot(main);
  assert.throws(
    () => reconcileWorktreeMaterial(from, main, "WO-999"),
    /ignored|check-ignore/,
  );
  assert.deepEqual(snapshot(main), before);
  const literalSource = repo(t),
    literalMain = repo(t);
  const literalPath = "docs/control/local/retained/WO-999/literal[1].txt";
  write(literalSource, "docs/control/local/literal[1].txt", "same bytes");
  write(literalMain, literalPath, "same bytes");
  runGit(
    literalMain,
    ["--literal-pathspecs", "add", "--force", "--", literalPath],
    fixtureGitOptions,
  );
  runGit(
    literalMain,
    [
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "Tracked archive collision fixture",
    ],
    fixtureGitOptions,
  );
  assert.throws(
    () => reconcileWorktreeMaterial(literalSource, literalMain, "WO-999"),
    /tracked in main/,
  );
});

test("WO-155 cold-start trends share edition and acceptance evidence across the CLI and meter", async (t) => {
  const root = repo(t);
  const budgetPath = "docs/control/budgets.json";
  const budgets = JSON.parse(readFileSync(join(source, budgetPath), "utf8"));
  budgets.acceptances = [];
  // The fixture owns the unset ceiling it asserts below (WO-169 item 6).
  budgets.limits.coldStartBytes.refuter = null;
  write(root, budgetPath, json(budgets));
  const paths = [".claude/skills", ".agents/skills"].flatMap((prefix) =>
    [
      "executor",
      "verifier",
      "reviewer",
      "release-close",
      "planner",
      "refuter",
    ].map((role) => `${prefix}/dotln-${role}/SKILL.md`),
  );
  for (const path of paths) write(root, path, "Règle\n");
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    ["-c", "maintenance.auto=false", "commit", "-qm", "First release fixture"],
    fixtureGitOptions,
  );
  runGit(root, ["tag", "v1.0.0"], fixtureGitOptions);
  const first = measureColdStarts(root);
  assert.equal(first.comparisonEdition, "v1.0.0");
  assert.equal(first.profiles[0].delta, 0);
  assert.equal(first.profiles[0].skillBytes, Buffer.byteLength("Règle\n"));
  assert.equal(first.profiles[0].lastAcceptance.cause, "no-acceptance");
  const acceptance = {
    date: "2026-09-20",
    metric: "coldStartBytes.executor",
    scope: null,
    dispatch: "executor",
    ceiling: 30000,
    reason: "Measured prose is not the baseline — 999 bytes.",
  };
  budgets.acceptances = [acceptance];
  write(root, budgetPath, json(budgets));
  write(
    root,
    "CLAUDE.md",
    readFileSync(join(root, "CLAUDE.md"), "utf8") + "accepted\n",
  );
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    [
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "Accept executor fixture",
    ],
    fixtureGitOptions,
  );
  const acceptedRevision = runGit(
    root,
    ["rev-parse", "HEAD"],
    fixtureGitOptions,
  );
  const acceptedBytes = measureColdStarts(root).profiles[0].bytes;
  // An older entry appended later, and a newer scoped entry, cannot replace
  // the latest global acceptance. The record's ceiling is not its byte count.
  budgets.acceptances.push({ ...acceptance, date: "2026-09-10" });
  budgets.acceptances.push({
    ...acceptance,
    date: "2026-09-21",
    scope: "another-order",
  });
  write(root, budgetPath, json(budgets));
  for (const path of paths) write(root, path, "Règle\nmore\n");
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    ["-c", "maintenance.auto=false", "commit", "-qm", "Next release fixture"],
    fixtureGitOptions,
  );
  runGit(root, ["tag", "v1.1.0"], fixtureGitOptions);
  // A sibling worktree can publish a greater version without changing HEAD.
  runGit(root, ["checkout", "-qb", "sibling"], fixtureGitOptions);
  runGit(
    root,
    [
      "-c",
      "maintenance.auto=false",
      "commit",
      "--allow-empty",
      "-qm",
      "Sibling release fixture",
    ],
    fixtureGitOptions,
  );
  runGit(root, ["tag", "v9.0.0"], fixtureGitOptions);
  runGit(root, ["checkout", "-q", "wo-999"], fixtureGitOptions);
  write(root, paths[0], "Règle\nmore\nnow\n");
  const beforeBudget = readFileSync(join(root, budgetPath));
  const measured = measureColdStarts(root);
  const row = measured.profiles[0];
  assert.equal(measured.comparisonEdition, "v1.1.0");
  assert.equal(row.delta, 4);
  assert.equal(row.lastAcceptance.date, acceptance.date);
  assert.equal(row.lastAcceptance.revision, acceptedRevision);
  assert.equal(row.lastAcceptance.bytes, acceptedBytes);
  assert.equal(row.lastAcceptance.delta, 9);
  assert.equal(row.lastAcceptance.cause, null);
  assert.equal(measureColdStarts(root, "v1.0.0").profiles[0].delta, 18);
  const cli = JSON.parse(
    execFileSync(
      process.execPath,
      [join(source, "scripts/harness-context.mjs"), "--check"],
      {
        cwd: root,
        encoding: "utf8",
        env: { ...process.env, DOTLN_LAUNCHPAD: root },
      },
    ),
  );
  assert.deepEqual(cli, measured);
  const meta = await collectMeta(root);
  assert.deepEqual(meta.coldStart, measured);
  assert.deepEqual(
    meta.traps.find((entry) => entry.id === "drift-to-low-performance")
      .coldStart.profiles,
    measured.profiles,
  );
  assert.match(
    renderMeta(meta),
    /ceiling [\d,]+; previous \d+; Δ edition 4; last acceptance 2026-09-20: \d+ bytes, Δ 9/,
  );
  // An unset ceiling reads "unset" in the drift rows as it does in the
  // budget rows and the legend (WO-169 item 6); "unavailable" stays a
  // missing observation (WO-155 D006).
  assert.equal(
    renderMeta(meta).match(
      /^\S+\/refuter: [\d,]+ bytes; fixed reads [^;]+ bytes; ceiling unset; .*; unset$/gm,
    )?.length,
    2,
    renderMeta(meta),
  );
  assert.match(
    renderMeta(meta),
    /^current\/coldStartBytes\.refuter: [\d,]+; ceiling unset; unset$/m,
  );
  assert.doesNotMatch(renderMeta(meta), /ceiling unavailable/);
  assert.deepEqual(readFileSync(join(root, budgetPath)), beforeBudget);
  const invalid = spawnSync(
    process.execPath,
    [join(source, "scripts/harness-context.mjs"), "--bogus"],
    {
      cwd: root,
      encoding: "utf8",
      env: { ...process.env, DOTLN_LAUNCHPAD: root },
    },
  );
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /usage:/);
  write(
    root,
    ".git/shallow",
    runGit(root, ["rev-parse", "HEAD"], fixtureGitOptions) + "\n",
  );
  const shallow = measureColdStarts(root).profiles[0].lastAcceptance;
  assert.equal(shallow.bytes, null);
  assert.equal(shallow.cause, "acceptance-history-unavailable");
});

test("the driven-start figure is read beside the cold-start metric for every host and role, without a ceiling", async () => {
  const { nativeProfile, drivenStartBytes } =
    await import("./lib/drive-prompts.mjs");
  const measured = measureColdStarts(source);
  for (const host of ["claude", "codex"])
    for (const role of [
      "router",
      "executor",
      "verifier",
      "reviewer",
      "release-close",
    ]) {
      const installed = measured.profiles.find(
        (profile) =>
          profile.role === role &&
          profile.skillsRoot ===
            (host === "codex" ? ".agents/skills" : ".claude/skills"),
      );
      const profile = nativeProfile({
        launchpad: source,
        role,
        phrase: role === "router" ? "drive: WO-999" : "resume: next",
        cwd: source,
        worker: "worker",
        definition: { model: "m", effort: "xhigh", prompt: "ROLE" },
      });
      const figure = drivenStartBytes({
        launchpad: source,
        host,
        role,
        profile,
      });
      // The installed root is the meter's own measurement; the launch text is
      // what the drive adds beyond it. Neither side is bounded here.
      assert.equal(figure.installedBytes, installed.bytes, `${host} ${role}`);
      assert.ok(figure.launchTextBytes > 0, `${host} ${role} launch text`);
      assert.equal(
        figure.bytes,
        figure.installedBytes + figure.launchTextBytes,
        `${host} ${role}`,
      );
      assert.equal(figure.role, role);
      assert.equal(figure.host, host);
      assert.equal(Object.hasOwn(figure, "ceiling"), false);
      assert.match(figure.method, /recorded, not bounded/);
      console.log(
        `driven start ${host} ${role}: ${figure.bytes} bytes (installed ${figure.installedBytes}, launch text ${figure.launchTextBytes}); cold-start ceiling ${installed.ceiling ?? "unset"}`,
      );
    }
  // A launch with no installed root records that as unknown, never zero.
  const absent = drivenStartBytes({
    launchpad: join(tmpdir(), "no-such-launchpad"),
    host: "claude",
    role: "executor",
    profile: nativeProfile({
      launchpad: "/launchpad",
      role: "executor",
      phrase: "resume: next",
      cwd: "/launchpad",
      worker: "worker",
      definition: { model: "m", effort: "xhigh", prompt: "ROLE" },
    }),
  });
  assert.equal(absent.installedBytes, null);
  assert.equal(absent.bytes, null);
  assert.ok(absent.launchTextBytes > 0);
});

test("WO-155 missing history and missing role files are explicit unknowns; check remains advisory", (t) => {
  const root = repo(t);
  const budgets = JSON.parse(
    readFileSync(join(source, "docs/control/budgets.json"), "utf8"),
  );
  budgets.acceptances = [
    {
      date: "2026-09-20",
      metric: "coldStartBytes.executor",
      dispatch: "executor",
      ceiling: 1,
      reason: "Uncommitted acceptance",
    },
  ];
  budgets.limits.coldStartBytes.executor = 1;
  write(root, "docs/control/budgets.json", json(budgets));
  write(root, ".claude/skills/dotln-executor/SKILL.md", "rule\n");
  const observed = measureColdStarts(root);
  assert.equal(observed.comparisonEdition, null);
  assert.equal(observed.profiles[0].delta, null);
  assert.equal(
    observed.profiles[0].previousCause,
    "edition-snapshot-unavailable",
  );
  assert.equal(
    observed.profiles[0].lastAcceptance.cause,
    "acceptance-history-unavailable",
  );
  assert.equal(observed.profiles[1].bytes, null);
  assert.equal(observed.profiles[1].lastAcceptance.delta, null);
  const script = join(source, "scripts/harness-context.mjs");
  const unchecked = spawnSync(process.execPath, [script], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, DOTLN_LAUNCHPAD: root },
  });
  const checked = spawnSync(process.execPath, [script, "--check"], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, DOTLN_LAUNCHPAD: root },
  });
  assert.equal(unchecked.status, 0);
  assert.equal(checked.status, 0);
  assert.equal(unchecked.stderr, "");
  assert.match(checked.stderr, /Advisory: process budget exceeded/);
  assert.deepEqual(JSON.parse(unchecked.stdout), JSON.parse(checked.stdout));
  runGit(root, ["tag", "v0.1.0"], fixtureGitOptions);
  const missingHistoricalFile = measureColdStarts(root).profiles[0];
  assert.equal(missingHistoricalFile.previousBytes, null);
  assert.equal(
    missingHistoricalFile.previousCause,
    "edition-snapshot-unavailable",
  );
  rmSync(join(root, "CLAUDE.md"));
  assert.ok(
    measureColdStarts(root).profiles.every(
      (row) =>
        row.bytes === null &&
        row.delta === null &&
        row.lastAcceptance.delta === null,
    ),
  );
});

test("WO-167 VER-001 F1 harness-context --check refuses a renamed heading an installed skill reads; budgets stay advisory", (t) => {
  const root = repo(t);
  write(
    root,
    "docs/control/budgets.json",
    readFileSync(join(source, "docs/control/budgets.json")),
  );
  const guide = "docs/product/07-execution-guide.md";
  write(root, guide, "# Guide\n\n## Goal-aligned decisions\n\nRule.\n");
  write(
    root,
    "CLAUDE.md",
    "# Fixture floor\nRead[executor]: `@skills/dotln-executor/SKILL.md`\n",
  );
  for (const skillsRoot of [".claude/skills", ".agents/skills"])
    write(
      root,
      `${skillsRoot}/dotln-executor/SKILL.md`,
      `Read: \`@work-order\`\nGoal Alignment: Read \`${guide}#Goal-aligned decisions\`.\n`,
    );
  const script = join(source, "scripts/harness-context.mjs");
  const run = (...args) =>
    spawnSync(process.execPath, [script, ...args], {
      cwd: root,
      encoding: "utf8",
      env: { ...process.env, DOTLN_LAUNCHPAD: root },
    });
  const resolved = run("--check");
  assert.equal(resolved.status, 0, resolved.stderr);
  assert.doesNotMatch(resolved.stderr, /Unresolved/);
  write(root, guide, "# Guide\n\n## Goal alignment decisions\n\nRule.\n");
  const renamed = run("--check");
  assert.equal(renamed.status, 1);
  for (const skillsRoot of [".claude/skills", ".agents/skills"])
    assert.match(
      renamed.stderr,
      new RegExp(
        `Unresolved installed read: ${skillsRoot.replace(".", "\\.")}/dotln-executor/SKILL\\.md:2 \\(executor\\): Unresolved required section: Goal-aligned decisions\\n`,
      ),
    );
  // The measurement is unchanged and, without --check, never refuses.
  assert.deepEqual(JSON.parse(renamed.stdout), JSON.parse(resolved.stdout));
  const measured = run();
  assert.equal(measured.status, 0);
  assert.equal(measured.stderr, "");
  // A floor read of a missing skill file is unresolved, not skipped.
  write(root, guide, "# Guide\n\n## Goal-aligned decisions\n\nRule.\n");
  rmSync(join(root, ".agents/skills/dotln-executor/SKILL.md"));
  const missing = run("--check");
  assert.equal(missing.status, 1);
  assert.equal(
    missing.stderr,
    "Unresolved installed read: CLAUDE.md:2 (executor): Unresolved required file: .agents/skills/dotln-executor/SKILL.md\n",
  );
});

test("WO-276 criterion F7: beside a role's installed bytes the meter reports the bytes of the files and sections its root's explicit Read lines name outright; a selector that begins with @, a read stated on a condition and another role's line are not counted, and a read that does not resolve leaves the figure null with its cause", async (t) => {
  const root = repo(t);
  write(
    root,
    "docs/control/budgets.json",
    readFileSync(join(source, "docs/control/budgets.json")),
  );
  const guide = "docs/product/07-execution-guide.md";
  const section = "## Planning pass\n\nRule one.\n\n### Detail\n\nMore.\n";
  const sequence = "# Sequence\n\n1. WO-001\n";
  write(root, guide, `# Guide\n\n${section}\n## Ideation mode\n\nOther.\n`);
  write(root, "docs/planning/sequence.md", sequence);
  write(root, "CLAUDE.md", "# Fixture floor\n");
  const skill = [
    "Read: `@work-order`",
    `Read: \`${guide}#Planning pass\``,
    "Read: `docs/planning/sequence.md`",
    `For an \`ideation:\` entry, read \`${guide}#Ideation mode\` as well.`,
    `Read[executor]: \`${guide}#Ideation mode\``,
    // A section named twice is read once.
    `Read: \`${guide}#Planning pass\``,
    "",
  ].join("\n");
  // The same holds under another spelling of the section and for a file
  // named whole beside a section of it: a line is counted once (WO-276, the
  // attack on Part F).
  const { fixedReads } = await import("./lib/harness-context.mjs");
  const whole = `# Guide\n\n${section}\n## Ideation mode\n\nOther.\n`;
  assert.deepEqual(
    fixedReads(
      [
        `Read: \`${guide}#Planning pass\``,
        `Read: \`${guide}#planning-pass\``,
        `Read: \`${guide}\``,
        "",
      ].join("\n"),
      "planner",
      () => whole,
    ).map(({ bytes }) => bytes),
    [
      Buffer.byteLength(`${section}\n`),
      0,
      Buffer.byteLength(whole) - Buffer.byteLength(`${section}\n`),
    ],
  );
  for (const skillsRoot of [".claude/skills", ".agents/skills"])
    write(root, `${skillsRoot}/dotln-planner/SKILL.md`, skill);
  const planner = () =>
    measureColdStarts(root).profiles.filter((row) => row.role === "planner");
  const measured = planner();
  assert.equal(measured.length, 2);
  for (const row of measured) {
    assert.deepEqual(
      row.fixedReads.map(({ selector, bytes }) => [selector, bytes]),
      [
        // The section runs to the line before the next heading of its depth.
        [`${guide}#Planning pass`, Buffer.byteLength(`${section}\n`)],
        ["docs/planning/sequence.md", Buffer.byteLength(sequence)],
      ],
    );
    assert.equal(
      row.fixedReadBytes,
      Buffer.byteLength(`${section}\n`) + Buffer.byteLength(sequence),
    );
    assert.equal(row.fixedReadCause, null);
    // The installed bytes are the floor's and the skill's, as before, and
    // the ceiling's verdict reads them alone.
    assert.equal(
      row.bytes,
      Buffer.byteLength("# Fixture floor\n") + Buffer.byteLength(skill),
    );
  }
  const verdicts = measured.map((row) => row.verdict);
  // A role without a root has no second number, and says why.
  const absent = measureColdStarts(root).profiles.find(
    (row) => row.role === "refuter",
  );
  assert.deepEqual(
    [absent.fixedReadBytes, absent.fixedReads, absent.fixedReadCause],
    [null, null, "skill-unavailable"],
  );
  // A read that no longer resolves leaves the second number unknown and
  // the first, with its verdict, as it was: the meter never refuses.
  write(root, guide, "# Guide\n\n## Renamed\n\nRule one.\n");
  for (const [index, row] of planner().entries()) {
    assert.equal(row.fixedReadBytes, null);
    assert.equal(row.fixedReads, null);
    assert.match(
      row.fixedReadCause,
      /^Unresolved required section: Planning pass$/u,
    );
    assert.equal(row.bytes, measured[index].bytes);
    assert.equal(row.verdict, verdicts[index]);
  }
});

test("configured-root meter retains installed journal stops and deduplicates historical copies", async (t) => {
  const root = repo(t);
  write(
    root,
    "dotln.config.json",
    JSON.stringify({ version: 1, roots: { control: "records/state" } }),
  );
  write(
    root,
    "records/state/orders/WO-999.jsonl",
    readFileSync(join(root, "docs/control/orders/WO-999.jsonl")),
  );
  const name = "b".repeat(64);
  const row = {
    at: "2030-01-01T00:01:00.000Z",
    workOrder: "WO-999",
    role: "executor",
    phase: "active",
    source: "probe",
    boundStop: { metric: "wallClockMs", value: 1000, bound: 1000 },
  };
  const readStops = async () =>
    (await collectMeta(root)).orders.find((row) => row.workOrder === "WO-999")
      .boundStops;
  const installed = "docs/control/local/harness";
  write(
    root,
    `${installed}/${name}.json`,
    JSON.stringify({ workOrder: "WO-999", role: "executor" }),
  );
  write(root, `${installed}/${name}.jsonl`, JSON.stringify(row) + "\n");
  assert.equal(
    (await readStops()).count,
    1,
    "the installed lane is observed even without a configured-history copy",
  );
  for (const directory of ["records/state/local/harness"]) {
    write(
      root,
      `${directory}/${name}.json`,
      JSON.stringify({ workOrder: "WO-999", role: "executor" }),
    );
    write(root, `${directory}/${name}.jsonl`, JSON.stringify(row) + "\n");
  }
  const result = (await collectMeta(root)).orders.find(
    (row) => row.workOrder === "WO-999",
  );
  assert.equal(
    result.boundStops.count,
    1,
    "the same copied stop is retained once",
  );
  assert.equal(result.boundStops.stops[0].metric, "wallClockMs");
});

test("meter attributes gate bound stops to their recorded dispatch role", async (t) => {
  const root = repo(t);
  const stops = [
    { at: "2030-01-01T00:01:00.000Z", role: "executor" },
    { at: "2030-01-01T00:02:00.000Z", role: "reviewer" },
  ];
  write(
    root,
    "docs/control/local/harness/checks.json",
    JSON.stringify(
      stops.map((stop) => ({
        checkId: "npm test",
        executed: true,
        exitCode: 1,
        recordedAt: stop.at,
        workOrder: "WO-999",
        boundStop: { metric: "wallClockMs", value: 1000, bound: 1000 },
        dispatchBound: { role: stop.role },
      })),
    ),
  );
  const result = (await collectMeta(root)).orders.find(
    (row) => row.workOrder === "WO-999",
  );
  assert.equal(result.boundStops.count, 2);
  assert.equal(
    result.dispatches.find((row) => row.role === "executor").boundStops.count,
    1,
  );
  assert.equal(
    result.dispatches.find((row) => row.role === "reviewer").boundStops.count,
    1,
  );
});

test("dispatch budgets validate both bounds and preserve pre-bound exports", (t) => {
  const root = repo(t);
  const file = "docs/control/budgets.json";
  const original = JSON.parse(readFileSync(join(source, file), "utf8"));
  for (const metric of ["wallClockMs", "completeRuns"]) {
    for (const invalid of [-1, "3", true]) {
      const value = structuredClone(original);
      value.dispatches.executor[metric] = invalid;
      write(root, file, JSON.stringify(value));
      assert.throws(() => readBudgets(root), /Invalid budget/);
    }
  }
  for (const dispatch of Object.values(original.dispatches)) {
    delete dispatch.wallClockMs;
    delete dispatch.completeRuns;
    delete dispatch.repair;
  }
  write(root, file, JSON.stringify(original));
  for (const dispatch of Object.values(readBudgets(root).dispatches)) {
    assert.equal(dispatch.wallClockMs, null);
    assert.equal(dispatch.completeRuns, null);
  }
});

test("WO-276 criterion P2: the day's use is the usage report's reading of the day: its tokens, an estimate at declared prices, and which model or session leaves the estimate unknown", async (t) => {
  const { dayUse } = await import("./lib/meta.mjs");
  const root = repo(t);
  const usage = {
    inputTokens: 1000,
    cachedInputTokens: 400,
    cacheWriteInputTokens: 50,
    outputTokens: 200,
    totalTokens: 1650,
  };
  const row = (role, observedAt, model, tokens = usage) => ({
    workOrder: "WO-999",
    role,
    series: `${role} ${observedAt}`,
    model,
    recordedAt: observedAt,
    observation: {
      source: "claude-transcript-message-usage",
      scope: "dispatch",
      observedAt,
      usage: tokens,
    },
  });
  const prices = {
    "model-a": {
      uncachedInput: 3,
      cacheRead: 0.3,
      cacheWrite: 3.75,
      output: 15,
    },
  };
  const now = new Date("2026-11-12T15:00:00.000Z");
  const read = (rows) => dayUse(root, { now, timeZone: "UTC", rows, prices });
  // Yesterday's row is no part of the day; a day with no row used nothing.
  const yesterday = row("executor", "2026-11-11T15:00:00.000Z", "model-a");
  assert.deepEqual(read([yesterday]), {
    day: "2026-11-12",
    timeZone: "UTC",
    totalTokens: 0,
    partial: false,
    estimateUsd: 0,
    pricedUsd: 0,
    unpriced: [],
    unattested: false,
  });
  // A priced model: the total and the estimate, each class once by its price.
  const priced = read([
    yesterday,
    row("executor", "2026-11-12T10:00:00.000Z", "model-a"),
  ]);
  assert.equal(priced.totalTokens, 1650);
  assert.ok(
    Math.abs(
      priced.estimateUsd -
        (1000 * 3 + 400 * 0.3 + 50 * 3.75 + 200 * 15) / 1_000_000,
    ) < 1e-12,
  );
  assert.deepEqual([priced.unpriced, priced.unattested], [[], false]);
  // A model with no declared price, and a session that attests none: the
  // tokens stand and the estimate is unknown, each cause named.
  const unknown = read([
    row("executor", "2026-11-12T10:00:00.000Z", "model-a"),
    row("verifier", "2026-11-12T11:00:00.000Z", "model-c"),
    row("reviewer", "2026-11-12T12:00:00.000Z", null),
  ]);
  assert.equal(unknown.totalTokens, 3 * 1650);
  assert.equal(unknown.estimateUsd, null);
  assert.deepEqual([unknown.unpriced, unknown.unattested], [["model-c"], true]);
  // What the priced session alone comes to stands beside the unknown whole.
  assert.ok(Math.abs(unknown.pricedUsd - priced.estimateUsd) < 1e-12);
  assert.equal(priced.pricedUsd, priced.estimateUsd);
  // An observation with no count of the dispatch: the day used at least
  // what the others reported.
  const partial = read([
    row("executor", "2026-11-12T10:00:00.000Z", "model-a"),
    {
      ...row("reviewer", "2026-11-12T12:00:00.000Z", "model-a"),
      observation: {
        source: "copilot-result-shutdown",
        scope: "session-cumulative",
        observedAt: "2026-11-12T12:00:00.000Z",
        usage,
      },
    },
  ]);
  assert.deepEqual([partial.totalTokens, partial.partial], [1650, true]);
  assert.equal(partial.estimateUsd, null);
  assert.ok(Math.abs(partial.pricedUsd - priced.estimateUsd) < 1e-12);
  // An observation that holds no count takes nothing from what another
  // measured, whichever sessions they are: two of one role of one order on
  // one model, two roles, two orders, and a second observation of the
  // measured session itself. The least amounts are those of the measured
  // session alone, and the prompt's line reaches a figure by them.
  const reached = /The daily figure is reached/u;
  const large = {
    inputTokens: 20_000_000,
    cachedInputTokens: 0,
    cacheWriteInputTokens: 0,
    outputTokens: 0,
    totalTokens: 20_000_000,
  };
  const measured = row(
    "executor",
    "2026-11-12T10:00:00.000Z",
    "model-a",
    large,
  );
  const uncounted = (role, extra = {}) => ({
    ...row(role, "2026-11-12T12:00:00.000Z", "model-a", null),
    ...extra,
  });
  const alone = read([measured]);
  assert.deepEqual([alone.totalTokens, alone.pricedUsd], [20_000_000, 60]);
  for (const [name, other] of [
    ["a session of the same role", uncounted("executor")],
    ["a session of another role", uncounted("reviewer")],
    [
      "a session of another order",
      uncounted("executor", { workOrder: "WO-998" }),
    ],
    ["a session that attests no model", uncounted("executor", { model: null })],
  ]) {
    const use = read([measured, other]);
    assert.deepEqual(
      [use.totalTokens, use.pricedUsd, use.estimateUsd],
      [20_000_000, 60, null],
      name,
    );
    assert.match(renderDailyUse({ usd: 50 }, use), reached, name);
    assert.match(renderDailyUse({ tokens: 20_000_000 }, use), reached, name);
    assert.doesNotMatch(renderDailyUse({ usd: 61 }, use), reached, name);
    assert.match(
      renderDailyUse({ usd: 61 }, use),
      /estimate unknown .*at least \$60\.00 for the sessions that have one/u,
      name,
    );
  }
  // A later observation of the measured session that holds no count adds
  // nothing and leaves nothing unknown: the session's figures stand whole.
  const again = read([
    measured,
    uncounted("executor", { series: measured.series }),
  ]);
  assert.deepEqual(
    [again.totalTokens, again.pricedUsd, again.estimateUsd, again.partial],
    [20_000_000, 60, 60, false],
  );
  // A host that reports a total and not how its input splits: the total
  // is what the session is known to have used, alone or beside a session
  // with no count, and never the one class it did report.
  const unsplit = {
    ...row("executor", "2026-11-12T10:00:00.000Z", "model-a", {
      inputTokens: 1000,
      outputTokens: 20,
      totalTokens: 1020,
    }),
    observation: {
      source: "codex-result-envelope",
      scope: "dispatch",
      observedAt: "2026-11-12T10:00:00.000Z",
      usage: { inputTokens: 1000, outputTokens: 20, totalTokens: 1020 },
    },
  };
  for (const rows of [
    [unsplit],
    [unsplit, uncounted("executor")],
    [unsplit, uncounted("reviewer")],
  ]) {
    const use = read(rows);
    assert.equal(use.totalTokens, 1020, `${rows.length} rows`);
    assert.match(renderDailyUse({ tokens: 100 }, use), reached);
    assert.doesNotMatch(renderDailyUse({ tokens: 1021 }, use), reached);
    // Its one priced class is the least its estimate can be.
    assert.ok(Math.abs(use.pricedUsd - (20 * 15) / 1_000_000) < 1e-12);
  }
  // A total and a class sum are added an observation at a time: a session
  // with a total and one that reports classes and no total.
  const classesOnly = row("verifier", "2026-11-12T11:00:00.000Z", "model-a", {
    inputTokens: 300,
    outputTokens: 30,
  });
  const mixed = read([measured, classesOnly]);
  assert.deepEqual([mixed.totalTokens, mixed.partial], [20_000_330, true]);
  // Read from the checkout's own ledger, as the prompt hook reads it: the
  // rows of the day, whose sessions no record attests a model for.
  write(
    root,
    "docs/control/local/process/usage.jsonl",
    jsonLines([
      {
        workOrder: "WO-999",
        role: "executor",
        startedAt: "2026-11-12T09:00:00.000Z",
        durationMs: 1000,
        sessionKey: "session executor",
        recordedAt: "2026-11-12T10:00:00.000Z",
        observation: {
          source: "claude-transcript-message-usage",
          scope: "dispatch",
          observedAt: "2026-11-12T10:00:00.000Z",
          usage,
        },
      },
    ]),
  );
  const own = dayUse(root, { now, timeZone: "UTC" });
  assert.deepEqual(
    [own.totalTokens, own.estimateUsd, own.unpriced, own.unattested],
    [1650, null, [], true],
  );
});

test("WO-276 criterion P3: a day's figure loads as tokens, dollars or both, and any other shape of spend.daily is refused by its field", (t) => {
  const root = repo(t);
  const file = "docs/control/budgets.json";
  const original = JSON.parse(readFileSync(join(source, file), "utf8"));
  const load = (spend) => {
    const value = structuredClone(original);
    if (spend === undefined) delete value.spend;
    else value.spend = spend;
    write(root, file, JSON.stringify(value));
    return readBudgets(root);
  };
  // None declared: the key absent, the figure absent, or both fields null.
  assert.equal(load(undefined).spend, undefined);
  assert.deepEqual(load({}).spend, {});
  assert.deepEqual(load({ daily: {} }).spend.daily, {});
  assert.deepEqual(load({ daily: { tokens: null, usd: null } }).spend.daily, {
    tokens: null,
    usd: null,
  });
  // The kit's template carries the field with both figures null.
  assert.deepEqual(
    JSON.parse(
      readFileSync(join(source, "scripts/kit/budgets.template.json"), "utf8"),
    ).spend,
    { daily: { tokens: null, usd: null } },
  );
  for (const daily of [
    { tokens: 2_000_000 },
    { usd: 50 },
    { tokens: 2_000_000, usd: 12.5 },
    { tokens: null, usd: 50 },
  ])
    assert.deepEqual(load({ daily }).spend.daily, daily);
  for (const [spend, field] of [
    ["2000000", "spend"],
    [[], "spend"],
    [null, "spend"],
    [{ daily: 2_000_000 }, "spend.daily"],
    [{ daily: "2000000" }, "spend.daily"],
    [{ daily: [2_000_000] }, "spend.daily"],
    [{ daily: null }, "spend.daily"],
    [{ daily: { tokens: -1 } }, "spend.daily.tokens"],
    [{ daily: { tokens: 0 } }, "spend.daily.tokens"],
    [{ daily: { tokens: "2000000" } }, "spend.daily.tokens"],
    [{ daily: { usd: -0.5 } }, "spend.daily.usd"],
    [{ daily: { usd: true } }, "spend.daily.usd"],
    [{ daily: { tokens: 1, dollars: 5 } }, "spend.daily.dollars"],
    [{ daily: { weekly: 5 } }, "spend.daily.weekly"],
    // A key beside the day's figure would be a cap nothing applies.
    [{ weekly: { tokens: 5 } }, "spend.weekly"],
    [{ daily: { tokens: 5 }, weekly: -1 }, "spend.weekly"],
  ])
    assert.throws(
      () => load(spend),
      (error) => error.message === `Invalid budget: ${field}`,
      JSON.stringify(spend),
    );
});

test("budgets keep unselected caps unset and cold-start measurement ignores product prose", (t) => {
  const root = repo(t);
  write(
    root,
    "docs/control/budgets.json",
    readFileSync(join(source, "docs/control/budgets.json")),
  );
  for (const profile of [".agents", ".claude"])
    for (const role of [
      "executor",
      "verifier",
      "reviewer",
      "release-close",
      "planner",
      "refuter",
    ])
      write(root, `${profile}/skills/dotln-${role}/SKILL.md`, "Brief rule\n");
  const budgets = readBudgets(root);
  assert.equal(budgets.drivenPhaseTimeoutMs, null);
  const budgetFile = "docs/control/budgets.json";
  const legacy = structuredClone(budgets);
  delete legacy.drivenPhaseTimeoutMs;
  write(root, budgetFile, JSON.stringify(legacy));
  assert.equal(readBudgets(root).drivenPhaseTimeoutMs, undefined);
  for (const value of [1, 2700000, 2147483647]) {
    write(
      root,
      budgetFile,
      JSON.stringify({ ...budgets, drivenPhaseTimeoutMs: value }),
    );
    assert.equal(readBudgets(root).drivenPhaseTimeoutMs, value);
  }
  for (const value of [0, -1, 1.5, "900000", 2147483648]) {
    write(
      root,
      budgetFile,
      JSON.stringify({ ...budgets, drivenPhaseTimeoutMs: value }),
    );
    assert.throws(
      () => readBudgets(root),
      /Invalid budget: drivenPhaseTimeoutMs/,
    );
  }
  write(root, budgetFile, JSON.stringify(budgets));
  assert.equal(
    budgetVerdict(budgets, "executor.tokens", 999999999, null),
    "unset",
  );
  const before = measureColdStarts(root);
  write(
    root,
    "docs/product/03-architecture.md",
    "Unrelated product prose\n".repeat(1000),
  );
  assert.deepEqual(measureColdStarts(root), before);
  const warnings = [];
  const previousWarn = console.warn;
  try {
    console.warn = (message) => warnings.push(String(message));
    assert.doesNotThrow(() =>
      requireBudgets([
        {
          metric: "sequenceBytes",
          value: 8193,
          ceiling: 8192,
          verdict: "breach",
        },
        {
          metric: "executor.tokens",
          value: null,
          ceiling: null,
          verdict: "unset",
        },
      ]),
    );
    requireBudgets([
      {
        metric: "sequenceBytes",
        value: 8192,
        ceiling: 8192,
        verdict: "within",
      },
    ]);
  } finally {
    console.warn = previousWarn;
  }
  assert.deepEqual(warnings, [
    "Advisory: process budget exceeded: sequenceBytes=8193 > 8192",
  ]);
  budgets.acceptances.push({
    date: "2026-09-09",
    metric: "sequenceBytes",
    ceiling: 9000,
    dispatch: "synthetic fixture",
    reason: "fixture",
  });
  assert.equal(budgetVerdict(budgets, "sequenceBytes", 8193, 8192), "accepted");
});

test("WO-132 meta counts tasks from the latest successful aggregate and preserves legacy observations", async (t) => {
  const root = repo(t);
  const workOrder = "WO-999";
  write(
    root,
    `docs/evidence/${workOrder}/meta.json`,
    json({ orders: [{ workOrder, metrics: { gateStepCount: 82 } }] }),
  );
  const gate = {
    workOrder,
    checkId: "npm test",
    treeHash: "1".repeat(40),
    recordedAt: "2026-09-15T12:00:00.000Z",
    executed: true,
    exitCode: 0,
    durationMs: 1000,
  };
  const count = async (rows) => {
    write(root, "docs/control/local/harness/checks.json", json(rows));
    return (await collectMeta(root)).orders.find(
      (row) => row.workOrder === workOrder,
    ).metrics.gateStepCount;
  };
  assert.equal(
    await count([]),
    82,
    "a historical snapshot remains the fallback",
  );
  const successful = { ...gate, freshSuites: 19 };
  assert.equal(
    await count([
      successful,
      {
        ...gate,
        recordedAt: "2026-09-15T12:01:00.000Z",
        freshSuites: 2,
        exitCode: 1,
      },
      {
        ...gate,
        recordedAt: "2026-09-15T12:02:00.000Z",
        freshSuites: 1,
        executed: false,
      },
      {
        ...gate,
        workOrder: "WO-998",
        recordedAt: "2026-09-15T12:03:00.000Z",
        freshSuites: 3,
      },
    ]),
    19,
    "failed, unexecuted and other-order runs do not replace the latest successful count",
  );
  assert.equal(
    await count([
      {
        ...gate,
        taskTimeline: [
          { executed: true },
          { executed: false },
          { executed: true },
        ],
      },
    ]),
    2,
    "timeline fallback counts only executed tasks",
  );
  assert.equal(
    await count([
      { ...gate, checkId: "npm run test:full" },
      { ...gate, checkId: "suite:first" },
      { ...gate, checkId: "suite:second" },
      {
        ...gate,
        checkId: "suite:other-run",
        recordedAt: "2026-09-14T12:00:00.000Z",
      },
    ]),
    2,
    "legacy counts stay bound to the successful aggregate timestamp",
  );
  assert.equal(
    await count([{ ...gate, freshSuites: 7, reusedSuites: 75 }]),
    82,
    "historical reuse remains part of that gate's observed task coverage",
  );
  assert.equal(
    await count([{ ...gate, freshSuites: 0 }]),
    0,
    "an observed zero does not become the old snapshot",
  );
  write(
    root,
    `docs/evidence/${workOrder}/meta.json`,
    json({ orders: [{ workOrder, metrics: {} }] }),
  );
  assert.equal(
    await count([]),
    null,
    "absent task observations remain unknown",
  );
});

test("WO-132 cost reconciliation reads wrapped authority through collection and printed shortfalls", async (t) => {
  const root = repo(t);
  const workOrder = "WO-999";
  const path = "docs/work-orders/WO-999-fixture.md";
  const segment = join(root, "docs/control/orders/WO-999.jsonl");
  writeFileSync(
    segment,
    readFileSync(segment, "utf8") +
      [
        { type: "ImplementationReady" },
        { type: "VerificationRequested", verificationId: "VER-001" },
        {
          type: "VerificationCompleted",
          verificationId: "VER-001",
          verdict: "pass",
        },
        { type: "FinalReviewRequested", finalReviewId: "FINAL-001" },
        {
          type: "FinalReviewCompleted",
          finalReviewId: "FINAL-001",
          verdict: "pass",
        },
      ]
        .map((event) =>
          JSON.stringify({
            schemaVersion: 1,
            workOrderId: workOrder,
            ...event,
          }),
        )
        .join("\n") +
      "\n",
  );
  const measured = {
    workOrder,
    checkId: "npm test",
    treeHash: "1".repeat(40),
    recordedAt: "2026-09-15T11:59:00.000Z",
    durationMs: 150_000,
    exitCode: 0,
    executed: true,
    evidenceRef: "fixture:wrapped-cost-product-gate",
    executionMode: "fresh",
  };
  write(root, "docs/control/local/harness/checks.json", json([measured]));
  const wrapped =
    "adds fixture setup;\nremoves repeated checks, bringing the fresh product gate under 2.5 minutes.";
  for (const ending of [
    "\n\nUnrelated paragraph.",
    "\n**Depends on:** unrelated field.",
    "",
  ]) {
    write(root, path, `# WO-999\n\n**Cost:** ${wrapped}${ending}`);
    const meta = await collectMeta(root);
    const row = meta.costReconciliation.find(
      (entry) => entry.workOrder === workOrder,
    );
    assert.equal(row.promisedRemoval, wrapped.replace("\n", " "));
    assert.equal(row.ceilingMs, 150_000);
    assert.equal(row.outcome, "shortfall");
    assert.equal(row.observedRows[0].evidenceRef, measured.evidenceRef);
    const printed = renderMeta(meta)
      .split("\n")
      .find((line) => line.startsWith(`${workOrder}: promised removal:`));
    assert.ok(printed.includes(row.promisedRemoval));
    assert.ok(printed.includes(measured.evidenceRef));
    assert.match(printed, /PLANNING INPUT/);
    assert.ok(!printed.includes("Unrelated") && !printed.includes("unrelated"));
  }
  const authority = readFileSync(
    join(source, "docs/work-orders/WO-126-process-debt.md"),
    "utf8",
  );
  const costParagraph = authority
    .slice(authority.indexOf("**Cost:**"), authority.indexOf("**Depends on:**"))
    .trim();
  assert.ok(costParagraph.includes("\n") && costParagraph.includes("removes"));
  write(root, path, authority);
  const historical = (await collectMeta(root)).costReconciliation.find(
    (entry) => entry.workOrder === workOrder,
  );
  assert.equal(
    historical.promisedRemoval,
    costParagraph.slice("**Cost:**".length).replace(/\s+/g, " ").trim(),
  );
  assert.equal(
    historical.outcome,
    "unknown",
    "an estimate is not an explicit ceiling",
  );
  write(
    root,
    path,
    "# WO-999\n\n**Cost:**\n**Depends on:** unrelated field.\n",
  );
  assert.equal(
    (await collectMeta(root)).costReconciliation[0].promisedRemoval,
    "unknown",
  );
});

test("WO-132 cost reconciliation keeps missing measurements unknown and makes measured shortfalls planning input", () => {
  const workOrder = "WO-999";
  const observedAt = "2026-09-15T12:00:00.000Z";
  const cost =
    "Bring the fresh product gate under 2.5 minutes by removing redundant checks.";
  const measured = {
    workOrder,
    checkId: "npm test",
    recordedAt: "2026-09-15T11:59:00.000Z",
    durationMs: 149_999,
    exitCode: 0,
    executed: true,
    evidenceRef: "fixture:measured-product-gate",
    executionMode: "fresh",
    output: "Unneeded fixture diagnostic",
  };
  const absent = reconcileCost(workOrder, cost, [], observedAt);
  assert.equal(absent.promisedRemoval, cost);
  assert.equal(absent.observedAt, observedAt);
  assert.equal(absent.ceilingMs, 150_000);
  assert.equal(absent.outcome, "unknown");
  assert.equal(absent.planningInput, null);
  assert.deepEqual(absent.observedRows, []);
  for (const durationMs of [undefined, null, NaN, Infinity, -1, "1000"]) {
    const unavailable = reconcileCost(
      workOrder,
      cost,
      [{ ...measured, durationMs }],
      observedAt,
    );
    assert.equal(
      unavailable.outcome,
      "unknown",
      `invalid duration ${durationMs}`,
    );
    assert.equal(unavailable.planningInput, null);
    assert.equal(
      unavailable.observedRows.length,
      1,
      "retain the observation without treating it as a measurement",
    );
  }
  assert.equal(
    reconcileCost(workOrder, cost, [{ ...measured, durationMs: 0 }], observedAt)
      .outcome,
    "met",
    "an observed zero is valid",
  );
  const met = reconcileCost(
    workOrder,
    cost,
    [
      measured,
      { ...measured, workOrder: "WO-998", durationMs: 300_000 },
      { ...measured, checkId: "git diff --check", durationMs: 300_000 },
      { ...measured, executed: false, durationMs: 300_000 },
    ],
    observedAt,
  );
  assert.equal(met.outcome, "met");
  assert.equal(met.planningInput, null);
  assert.equal(met.observedRows.length, 1);
  assert.equal(met.observedRows[0].evidenceRef, measured.evidenceRef);
  assert.ok(!JSON.stringify(met).includes(measured.output));
  const shortfall = reconcileCost(
    workOrder,
    cost,
    [{ ...measured, durationMs: 150_000 }],
    observedAt,
  );
  assert.equal(
    shortfall.outcome,
    "shortfall",
    "an under target is not met at the boundary",
  );
  assert.match(
    shortfall.planningInput,
    /Measured fresh gate.*promised limit.*planning/,
  );
  assert.equal(shortfall.observedRows[0].durationMs, 150_000);
  const seconds = reconcileCost(
    workOrder,
    "Keep fresh wall-clock below 25 seconds.",
    [],
    observedAt,
  );
  assert.equal(seconds.ceilingMs, 25_000);
  assert.equal(seconds.outcome, "unknown");
  const ambiguous = reconcileCost(
    workOrder,
    "Reduce repeated process overhead.",
    [measured],
    observedAt,
  );
  assert.equal(ambiguous.ceilingMs, null);
  assert.equal(ambiguous.outcome, "unknown");
  assert.equal(ambiguous.planningInput, null);
  assert.equal(
    reconcileCost(workOrder, cost, [{ ...measured, exitCode: 1 }], observedAt)
      .outcome,
    "unknown",
  );
});

test("usage projections collect known counters without transcript text, estimates or invented costs", () => {
  const observed = usageObservation([
    {
      type: "result",
      subtype: "success",
      total_cost_usd: 0.2,
      usage: {
        input_tokens: 10,
        cache_read_input_tokens: 30,
        cache_creation_input_tokens: 5,
        output_tokens: 2,
      },
      result: "PRIVATE_TEXT_SENTINEL",
    },
  ]);
  assert.equal(observed.usage.totalTokens, 47);
  assert.equal(observed.usage.costUsd, 0.2);
  assert.ok(!JSON.stringify(observed).includes("PRIVATE_TEXT_SENTINEL"));
  const rows = [
    {
      type: "event_msg",
      timestamp: "2026-09-09T01:00:00Z",
      payload: {
        type: "token_count",
        info: {
          total_token_usage: {
            input_tokens: 100,
            output_tokens: 10,
            total_tokens: 110,
          },
        },
      },
    },
    {
      type: "event_msg",
      timestamp: "2026-09-09T01:01:00Z",
      payload: {
        type: "token_count",
        info: {
          total_token_usage: {
            input_tokens: 400,
            output_tokens: 30,
            total_tokens: 430,
          },
          last_token_usage: {
            input_tokens: 200,
            output_tokens: 10,
            total_tokens: 210,
          },
          model_context_window: 1000,
        },
      },
    },
  ];
  const delta = usageObservation(rows, { since: "2026-09-09T01:00:30Z" });
  assert.equal(delta.scope, "dispatch");
  assert.equal(delta.usage.totalTokens, 320);
  assert.equal(delta.usage.costUsd, null);
  assert.equal(delta.context.capacityTokens, 1000);
  assert.equal(
    usageObservation([{ text: "no usage" }]).usage.totalTokens,
    null,
  );
  const activity = usageObservation([
    {
      type: "response_item",
      payload: {
        type: "function_call",
        name: "exec_command",
        call_id: "private-dedup-only",
        arguments: "PRIVATE_TEXT_SENTINEL",
      },
    },
  ]);
  assert.equal(activity.activity.stepCount, 1);
  assert.equal(activity.activity.commandsRun, 1);
  assert.ok(!JSON.stringify(activity).includes("PRIVATE_TEXT_SENTINEL"));
  assert.ok(!JSON.stringify(activity).includes("private-dedup-only"));
});

test("meter diff bytes include newly authored untracked source", (t) => {
  const root = repo(t);
  const before = codeDiffBytes(root);
  write(root, "scripts/new.mjs", "export const observed = true;\n");
  const after = codeDiffBytes(root);
  assert.ok(after > before);
  runGit(root, ["add", "scripts/new.mjs"], fixtureGitOptions);
  assert.ok(
    codeDiffBytes(root) > before,
    "staging source must not lose the measurement",
  );
});

// What a role root says is judged by regeneration: harness check refuses a
// committed root that differs from the emitted one, and Git history holds
// every earlier root (WO-276). This case judges how the roots relate: the
// two skill roots carry the same roles, and the economy support changes the
// executor's instructions alone.
test("WO-145 optional economy support changes only executor instructions on, and both skill roots carry the same roles", async () => {
  const on = harnessInstallation();
  const explicitOn = harnessInstallation({
    supports: { "tinkerer-economy": true },
  });
  // Both hosts' workers carry the same rules (WO-259): Claude's in its one
  // generated definition, and a Codex spawn, which reads no definition, in
  // the preamble its launch is printed with (WO-276).
  const workers = on.files.filter((file) =>
    /^\.(?:claude|codex)\/agents\/dotln-worker/u.test(file.path),
  );
  assert.deepEqual(
    workers.map((file) => file.path),
    [".claude/agents/dotln-worker.md"],
  );
  const { showWorker } = await import("./lib/worker-launch.mjs");
  const spawned = await showWorker(undefined, "default", {
    provider: "codex",
    session: "codex",
  });
  for (const [name, contents] of [
    [workers[0].path, workers[0].contents],
    ["a Codex spawn's preamble", spawned.session.preamble],
  ])
    for (const rule of [operatorWordsRule, workerNoPrintRules])
      assert.ok(contents.includes(rule), `${name} carries ${rule}`);
  const off = harnessInstallation({
    supports: { "tinkerer-economy": false },
  });
  const withoutOrigin = (text) => text.replace(/^<!-- Origin: .* -->\n/m, "");
  // The economy support's paragraph, as the support's own record holds it.
  const { executorSupports } =
    await import("../packages/skeleton/dist/src/loadouts/executor-supports.js");
  const economy = executorSupports
    .find((support) => support.supportFacetId === "tinkerer-economy")
    .emissions.find((emission) => emission.kind === "prompt-fragment").text;
  const roles = on.files.filter((file) => file.path.endsWith("/SKILL.md"));
  for (const file of roles) {
    assert.equal(
      explicitOn.files.find((row) => row.path === file.path).contents,
      file.contents,
    );
    // Shared role edits belong to both settings; only the economy support is
    // removed, not later authorized Codex entry or verifier instructions.
    const optedOut = off.files.find((row) => row.path === file.path);
    const twin = on.files.find(
      (row) =>
        row.path ===
        (file.path.startsWith(".claude/skills/")
          ? file.path.replace(".claude/skills/", ".agents/skills/")
          : file.path.replace(".agents/skills/", ".claude/skills/")),
    );
    assert.equal(twin.contents, file.contents, `${file.path} both roots`);
    // Every root, the router's among them, carries the rule that committed
    // text paraphrases the operator and the rules on what a worker never
    // reads or prints (WO-259), each as the compiler's own constant.
    for (const rule of [operatorWordsRule, workerNoPrintRules])
      assert.ok(file.contents.includes(rule), `${file.path} carries ${rule}`);
    if (file.path.endsWith("dotln-executor/SKILL.md")) {
      const lines = withoutOrigin(file.contents).split("\n");
      assert.equal(lines.filter((line) => line === economy).length, 1);
      assert.ok(!optedOut.contents.includes(economy));
      assert.equal(
        lines.filter((line) => line !== economy).join("\n"),
        withoutOrigin(optedOut.contents),
        "opt-out removes only the executor economy paragraph",
      );
    } else {
      // Origin identifies the whole equipped loadout in the existing compiler;
      // changing equipment must change that hash even for untouched role prose.
      assert.equal(
        withoutOrigin(optedOut.contents),
        withoutOrigin(file.contents),
        file.path,
      );
      assert.notEqual(optedOut.contents, file.contents, file.path);
    }
  }
  for (const [index, bundle] of on.bundles.entries()) {
    const manifest = bundle.manifest;
    assert.ok(JSON.stringify(manifest).includes("tinkerer-economy"));
    assert.ok(
      !JSON.stringify(off.bundles[index].manifest).includes("tinkerer-economy"),
    );
    const executor = bundle.files.find((file) =>
      file.path.endsWith("dotln-executor/SKILL.md"),
    );
    assert.ok(executor.origin.ids.includes("tinkerer-economy"));
  }
});

test("WO-145 experiment decisions retain measured costs, signed effects and unknowns and refuse unsupported evidence", (t) => {
  const root = repo(t);
  const record = {
    id: "WO-999-D001",
    kind: "experiment",
    date: "2026-09-20",
    dispatch: "Synthetic executor trial",
    decision: "Keep the current method",
    evidence: ["fixture"],
    rejected: [],
    reopenWhen: "A cheaper method preserves the outcome",
    question: "Does the alternative save time?",
    alternatives: ["current", "alternative"],
    observation: "Same passing checks and a shorter duration",
    budget: { wallSeconds: 900 },
    execution: "run",
    cost: {
      wallSeconds: 2,
      tokens: null,
      commands: ["node fixture.mjs"],
      source: "fixture elapsed timer",
    },
    effect: {
      wallSecondsPerOrder: -1,
      tokensPerOrder: null,
      commands: ["node fixture.mjs"],
      summary: "Alternative was slower",
    },
    outcome: "kept-current",
    regression: true,
    history: { lastAdoptedImprovementAt: null, experimentsSinceAdoption: null },
  };
  const save = (value) =>
    write(
      root,
      "docs/evidence/WO-999/decisions.md",
      "# Experiment\n\n```json\n" + json(value) + "```\n",
    );
  for (const outcome of ["adopted", "kept-current", "inconclusive"]) {
    save({ ...record, outcome });
    assert.equal(readDecisions(root)[0].outcome, outcome);
    writeDecisionsIndex(root);
    writeDecisionsIndex(root, { check: true });
  }
  save({
    ...record,
    execution: "declined",
    reason: "No worthwhile in-scope alternative",
  });
  assert.equal(readDecisions(root)[0].execution, "declined");
  for (const change of [
    { question: "" },
    { alternatives: ["current"] },
    { observation: "" },
    { outcome: "success" },
    { execution: "declined" },
    { execution: "declined", reason: "expensive", outcome: "adopted" },
    { budget: { wallSeconds: 901 } },
    { budget: { wallSeconds: 0 } },
    { cost: undefined },
    { cost: { ...record.cost, wallSeconds: null } },
    { cost: { ...record.cost, wallSeconds: -1 } },
    { cost: { ...record.cost, wallSeconds: 901 } },
    { cost: { ...record.cost, tokens: "unknown" } },
    { cost: { ...record.cost, commands: [] } },
    { cost: { ...record.cost, source: "" } },
    { effect: undefined },
    { effect: { ...record.effect, commands: [] } },
    { effect: { ...record.effect, commands: [" "] } },
    { effect: { ...record.effect, summary: "" } },
    { effect: { ...record.effect, tokensPerOrder: "unknown" } },
    { history: undefined },
    { regression: undefined },
    { history: { ...record.history, experimentsSinceAdoption: -1 } },
  ]) {
    save({ ...record, ...change });
    assert.throws(
      () => readDecisions(root),
      /experiment/,
      JSON.stringify(change),
    );
  }
  save({ ...record, reopenWhen: null });
  assert.throws(() => readDecisions(root), /reopening condition/);
});

test("decisions require dispatch and reopening source, substitute inherited ledger duties and surface worsening traps", (t) => {
  const root = repo(t),
    ledger = "# Existing operator ideas\nOriginal bytes\n";
  write(root, "docs/lineage/idea-ledger.md", ledger);
  const record = {
    id: "WO-999-D001",
    date: "2026-09-09",
    dispatch: "Operator's synthetic repair",
    decision: "Bounded repair",
    evidence: ["fixture"],
    rejected: [],
    reopenWhen: { metric: "tokens", operator: ">", value: 100, consecutive: 3 },
  };
  const save = (value) =>
    write(
      root,
      "docs/evidence/WO-999/decisions.md",
      "# Repair decision\n\n```json\n" + json(value) + "```\n",
    );
  save({ ...record, dispatch: "" });
  assert.throws(() => readDecisions(root), /dispatch source/);
  save({ ...record, reopenWhen: null });
  assert.throws(() => readDecisions(root), /reopening condition/);
  save(record);
  writeDecisionsIndex(root);
  assert.match(
    readFileSync(join(root, "docs/lineage/decisions-index.md"), "utf8"),
    /decisions\.md#repair-decision/,
  );
  writeDecisionsIndex(root, { check: true });
  assert.equal(
    inheritedLedgerDuty(
      "**Acceptance criteria**\n1. Add a ledger entry.\n**Non-goals:** Elsewhere.",
    ),
    true,
  );
  // The criteria are the ones the order's own label leads: a quoted example
  // of the label that names the ledger declares no duty, and a real list
  // below a quoted example still does (WO-276, the readers' label views).
  assert.equal(
    inheritedLedgerDuty(
      "# WO-900 — fixture\n\n> **Acceptance criteria:** add a ledger entry.\n\n**Acceptance criteria**\n\n1. Nothing of the kind.\n\n**Non-goals:** Elsewhere.\n",
    ),
    false,
  );
  assert.equal(
    inheritedLedgerDuty(
      "# WO-900 — fixture\n\n> **Acceptance criteria:** an example.\n\n**Acceptance criteria**\n\n1. Add a ledger entry.\n\n**Non-goals:** Elsewhere.\n",
    ),
    true,
  );
  // A criterion keeps the number its author wrote.
  assert.deepEqual(
    declaredCriteria(
      "# WO-900 — fixture\n\n**Acceptance criteria**\n\n1. First.\n3. Third.\n",
    ).map((criterion) => criterion.id),
    ["1", "3"],
  );
  assert.equal(
    readFileSync(join(root, "docs/lineage/idea-ledger.md"), "utf8"),
    ledger,
  );
  const increasing = [1, 2, 3, 4].map((value, i) => ({
    workOrder: `WO-00${i}`,
    metrics: {
      readAmplification: value,
      machineryShare: value,
      operatorCorrections: value,
      coldStartBytes: value,
      guardRefusals: value,
    },
  }));
  assert.ok(trapRows(increasing).every((row) => row.reopenCandidate));
  assert.ok(trapRows(increasing.slice(1)).every((row) => !row.reopenCandidate));
});

const dispose = (root, entry, status, targets = []) =>
  disposeFollowup(root, {
    expectedRevision: planningFollowups(root).revision,
    id: entry.id,
    sourceRevision: entry.revisions.length,
    status,
    reason: "Synthetic reviewed disposition with explicit coverage",
    reopenWhen:
      status === "open" ? null : "Changed evidence or operator direction",
    targets,
  });

test("WO-210 follow-up titles end at a word boundary with a visible omission", (t) => {
  const root = repo(t);
  const title = `Candidate — ${"complete word ".repeat(20)}remaining text`;
  write(
    root,
    "docs/product/long-title.md",
    `# Fixture\n\n## ${title}\n\nSource remains complete.\n`,
  );
  const [row] = collectFollowupSources(root);
  assert.ok(row.source.title.length <= 200);
  assert.match(row.source.title, /(?:complete|word)…$/u);
  assert.ok(title.startsWith(row.source.title.slice(0, -1)));
  const synced = syncFollowups(root);
  assert.equal(synced.entries[0].revisions[0].title, row.source.title);
  assert.equal(syncFollowups(root).entries[0].revisions.length, 1);
  synced.entries[0].revisions[0].title = title.slice(0, 200);
  write(root, "docs/planning/followups.json", json(synced));
  execGit(["add", "."], { cwd: root });
  execGit(["-c", "maintenance.auto=false", "commit", "-qm", "Legacy excerpt"], {
    cwd: root,
  });
  dispose(root, synced.entries[0], "deferred");
  assert.equal(syncFollowups(root).entries[0].revisions.length, 1);
  assert.equal(planningFollowups(root).rows[0].status, "deferred");
  write(
    root,
    "docs/product/long-title.md",
    `# Fixture\n\n## ${title}\n\nChanged substantive scope.\n`,
  );
  const changed = syncFollowups(root).entries[0];
  assert.equal(changed.revisions.length, 2);
  assert.match(changed.revisions[1].title, /(?:complete|word)…$/u);
});

test("follow-up home placeholders correct only display history without reopening its disposition", (t) => {
  const root = repo(t);
  const home = "/Users/fixture-user";
  const decision = {
    id: "WO-999-D001",
    date: "2026-10-15",
    dispatch: "resume: next; synthetic fixture",
    decision: "Keep the recorded behavior",
    evidence: ["fixture"],
    rejected: [],
    followup: `Inspect ${home}/x and /home/fixture-user/y`,
    reopenWhen: "The fixture changes",
  };
  write(
    root,
    "docs/evidence/WO-999/decisions.md",
    `# Decisions\n\n## WO-999-D001\n\n\`\`\`json\n${json(decision)}\`\`\`\n`,
  );
  const sources = collectFollowupSources(root);
  assert.equal(sources.length, 1);
  for (const field of ["title", "summary"]) {
    assert.match(sources[0].source[field], /<home>\/x and <home>\/y/u);
    assert.doesNotMatch(sources[0].source[field], /fixture-user/u);
  }
  const oldHome = process.env.HOME;
  try {
    process.env.HOME = "/home/another-fixture";
    assert.deepEqual(collectFollowupSources(root), sources);
  } finally {
    if (oldHome === undefined) delete process.env.HOME;
    else process.env.HOME = oldHome;
  }
  let state = syncFollowups(root);
  dispose(root, state.entries[0], "deferred");
  state = readFollowups(root);
  // Model the old projection using the exact raw excerpts it stored.
  for (const field of ["title", "summary"])
    state.entries[0].revisions[0][field] = state.entries[0].revisions[0][field]
      .replace("<home>/x", `${home}/x`)
      .replace("<home>/y", "/home/fixture-user/y");
  write(root, FOLLOWUPS, json(state));
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    [
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "test: legacy home excerpts",
    ],
    fixtureGitOptions,
  );
  const legacy = structuredClone(state.entries[0]);
  assert.throws(
    () => syncFollowups(root, { check: true }),
    /register is stale/u,
  );
  const corrected = syncFollowups(root).entries[0];
  assert.equal(corrected.revisions.length, 1);
  assert.deepEqual(corrected.revisions[0], sources[0].source);
  assert.deepEqual(corrected.dispositions, legacy.dispositions);
  assert.equal(followupStatus(corrected), followupStatus(legacy));
  syncFollowups(root, { check: true });
  const valid = readFileSync(join(root, FOLLOWUPS), "utf8");
  for (const change of [
    (entry) => {
      entry.revisions[0].summary += " changed";
    },
    (entry) => {
      entry.revisions[0].hash = "0".repeat(64);
    },
    (entry) => {
      entry.revisions[0].ref += "-changed";
    },
    (entry) => {
      entry.revisions[0].missing = true;
    },
    (entry) => {
      entry.dispositions[0].reason += " changed";
    },
  ]) {
    const altered = JSON.parse(valid);
    change(altered.entries[0]);
    write(root, FOLLOWUPS, json(altered));
    assert.throws(
      () => readFollowups(root),
      /committed source or disposition history was removed or rewritten/u,
    );
  }
  write(root, FOLLOWUPS, valid);
});

test("follow-up home placeholders converge for an adjacent chained home path and keep the register current", (t) => {
  const root = repo(t);
  const decision = {
    id: "WO-999-D001",
    date: "2026-10-15",
    dispatch: "resume: next; synthetic fixture",
    decision: "Keep the recorded behavior",
    evidence: ["fixture"],
    rejected: [],
    followup:
      "Inspect /Users/fixture-user/home/other and /home/fixture-user/Users/x",
    reopenWhen: "The fixture changes",
  };
  write(
    root,
    "docs/evidence/WO-999/decisions.md",
    `# Decisions\n\n## WO-999-D001\n\n\`\`\`json\n${json(decision)}\`\`\`\n`,
  );
  const [source] = collectFollowupSources(root);
  for (const field of ["title", "summary"]) {
    assert.match(source.source[field], /<home><home> and <home><home>/u);
    assert.doesNotMatch(source.source[field], /fixture-user/u);
    assert.doesNotMatch(source.source[field], HOME_DIRECTORY);
  }
  // Every sync projects the stored revision again; a fixed point appends
  // nothing, check mode stays current and the register passes the record rule.
  assert.equal(syncFollowups(root).entries[0].revisions.length, 1);
  syncFollowups(root, { check: true });
  assert.equal(syncFollowups(root).entries[0].revisions.length, 1);
  assert.deepEqual(
    privatePathLines(FOLLOWUPS, readFileSync(join(root, FOLLOWUPS), "utf8")),
    [],
  );
  // A committed register holding the residue of a single pass is rewritten in
  // place by the next sync, with no appended revision.
  const state = readFollowups(root);
  for (const field of ["title", "summary"])
    state.entries[0].revisions[0][field] = state.entries[0].revisions[0][
      field
    ].replace(
      "<home><home> and <home><home>",
      "<home>/home/other and <home>/Users/x",
    );
  write(root, FOLLOWUPS, json(state));
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    [
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "test: single-pass residue",
    ],
    fixtureGitOptions,
  );
  assert.throws(
    () => syncFollowups(root, { check: true }),
    /register is stale/u,
  );
  const corrected = syncFollowups(root).entries[0];
  assert.equal(corrected.revisions.length, 1);
  assert.deepEqual(corrected.revisions[0], source.source);
  syncFollowups(root, { check: true });
});

test("follow-ups retain changed, removed and overlapping public sources without importing local prose", (t) => {
  const root = repo(t);
  const path = "docs/product/candidates.md";
  write(
    root,
    path,
    "# Product\n\n## Candidate — Durable item\nPublic first scope.\n\n```md\n## Candidate — Example only\n```\n",
  );
  write(
    root,
    "docs/planning/work-order-map.md",
    "# Map\n\n## Preserved unallocated candidates\n\n- **Durable item.**\n  Same idea, separate source.\n- **Another item.** Remains open.\n",
  );
  write(root, "docs/intake/private.md", "## Candidate — PRIVATE-CANARY\n");
  write(root, "docs/control/local/future.md", "## Candidate — LOCAL-CANARY\n");
  write(
    root,
    "docs/product/guide.md",
    "# Retained planning follow-ups\nProcedure, not a nomination.\n",
  );
  assert.equal(collectFollowupSources(root).length, 3);
  let state = syncFollowups(root);
  assert.doesNotMatch(json(state), /CANARY/);
  assert.ok(
    state.entries.every(
      (row) => !row.revisions[0].title.includes("Example only"),
    ),
  );
  const entry = state.entries.find((row) => row.key.includes(path));
  dispose(root, entry, "deferred");
  assert.equal(planningFollowups(root).pending, 3);
  assert.equal(planningFollowups(root).rows[0].id, entry.id);
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    ["-c", "maintenance.auto=false", "commit", "-qm", "fixture follow-ups"],
    fixtureGitOptions,
  );
  write(
    root,
    path,
    "# Product\n\n## Candidate — Durable item\nExpanded scope.\n",
  );
  assert.throws(() => syncFollowups(root, { check: true }), /stale/);
  state = syncFollowups(root);
  const changed = state.entries.find((row) => row.id === entry.id);
  assert.equal(changed.revisions.length, 2);
  assert.equal(followupStatus(changed), "needs-review");
  assert.equal(changed.dispositions.length, 1);
  write(root, path, "# Product without candidate\n");
  state = syncFollowups(root);
  const missing = state.entries.find((row) => row.id === entry.id);
  assert.equal(missing.revisions.at(-1).missing, true);
  assert.match(missing.revisions.at(-1).summary, /Expanded scope/);
  assert.equal(state.entries.length, 3);
  syncFollowups(root, { check: true });
  const valid = readFileSync(join(root, FOLLOWUPS), "utf8");
  write(root, FOLLOWUPS, json({ ...state, entries: state.entries.slice(1) }));
  assert.throws(() => readFollowups(root), /identity|history/);
  write(root, FOLLOWUPS, valid);
  state.entries.find((row) => row.id === entry.id).dispositions[0].reason =
    "Rewritten history";
  write(root, FOLLOWUPS, json(state));
  assert.throws(() => readFollowups(root), /history/);
  write(root, FOLLOWUPS, valid);
  const link = join(root, "docs/product/link.md");
  symlinkSync(join(root, "docs/intake/private.md"), link);
  assert.throws(() => collectFollowupSources(root), /symbolic link/);
});

test("WO-282: a newly re-keyed candidate carries current dispositions by unchanged source, deterministically", (t) => {
  const sourcePath = "docs/product/candidates.md";
  const body =
    "## Candidates\n\n- **Files under `**/*.mjs`.** Keep their public descriptions.\n";
  const prepare = (root, mode) => {
    write(root, sourcePath, body);
    const state = syncFollowups(root);
    const old = state.entries[0];
    // Model the earlier line reader's shorter title, keeping the raw item
    // hash and section exactly as the document reader observes them today.
    old.key = `candidate:${sourcePath}#candidates::${digest("Files under `")}`;
    old.id = `FUP-${digest(old.key).slice(0, 16)}`;
    old.revisions.unshift({
      ...old.revisions[0],
      hash: digest("earlier body"),
    });
    old.dispositions = [
      {
        sourceRevision: 1,
        status: "deferred",
        reason: "Await public evidence.",
        reopenWhen: "Evidence arrives.",
        targets: [],
        at: "2026-11-01T00:00:00.000Z",
      },
      {
        sourceRevision: mode === "stale" ? 1 : 2,
        status: "settled",
        reason: "Public evidence settled the item.",
        reopenWhen: "The source changes.",
        targets: [],
        at: "2026-11-02T00:00:00.000Z",
      },
    ];
    if (mode === "missing")
      old.revisions.push({
        ...old.revisions.at(-1),
        hash: null,
        missing: true,
      });
    write(root, FOLLOWUPS, json(state));
    if (mode === "changed")
      write(
        root,
        sourcePath,
        body.replace("public descriptions", "expanded public descriptions"),
      );
    return structuredClone(old);
  };
  for (const mode of ["current", "stale", "changed", "missing"]) {
    const root = repo(t),
      sibling = repo(t);
    const before = prepare(root, mode);
    prepare(sibling, mode);
    const state = syncFollowups(root);
    assert.equal(json(state), json(syncFollowups(sibling)), mode);
    const old = state.entries.find(({ id }) => id === before.id);
    const fresh = state.entries.find(({ id }) => id !== before.id);
    assert.equal(state.entries.length, 2);
    assert.deepEqual(
      old.dispositions.slice(0, before.dispositions.length),
      before.dispositions,
      mode,
    );
    if (mode === "current") {
      assert.equal(followupStatus(old), "duplicate");
      assert.deepEqual(old.dispositions.at(-1).targets, [fresh.id]);
      assert.equal(old.dispositions.at(-1).at, before.dispositions.at(-1).at);
      assert.deepEqual(
        fresh.dispositions,
        before.dispositions.map((row) => ({ ...row, sourceRevision: 1 })),
      );
      assert.equal(followupStatus(fresh), "settled");
      assert.equal(planningFollowups(root).pending, 0);
    } else {
      assert.equal(followupStatus(old), "needs-review", mode);
      assert.equal(followupStatus(fresh), "untriaged", mode);
      assert.deepEqual(fresh.dispositions, []);
    }
    assert.equal(
      json(syncFollowups(root)),
      json(state),
      "the next sync changes nothing",
    );
  }
});

test("only named actions and observed reopenings enter the decision feed; history and heading links survive", (t) => {
  const root = repo(t);
  const base = {
    id: "WO-999-D001",
    date: "2026-09-19",
    dispatch: "Synthetic operator source",
    decision: "Keep the current behavior",
    evidence: ["fixture evidence"],
    rejected: [],
    reopenWhen: "The fixture observation occurs",
  };
  const path = "docs/evidence/WO-999/decisions.md";
  const save = (records) =>
    write(
      root,
      path,
      "# Decisions\n\n" +
        records
          .map(
            (record) =>
              `## ${record.id} — Full title\n\n\`\`\`json\n${json(record)}\`\`\`\n`,
          )
          .join("\n"),
    );
  save([base]);
  assert.equal(
    syncFollowups(root).entries.length,
    0,
    "ordinary decisions are records, not actions",
  );
  const historical = {
    schemaVersion: 1,
    entries: [
      {
        id: "FUP-0001",
        kind: "decision",
        key: `decision:${path}#wo-999-d001`,
        revisions: [
          {
            hash: "0".repeat(64),
            ref: `${path}#wo-999-d001`,
            title: "Historical",
            summary: "Historical decision",
            missing: false,
          },
        ],
        dispositions: [],
      },
    ],
  };
  write(root, FOLLOWUPS, json(historical));
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    [
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "retain historical decision",
    ],
    fixtureGitOptions,
  );
  const bytes = readFileSync(join(root, FOLLOWUPS), "utf8");
  syncFollowups(root);
  assert.equal(readFileSync(join(root, FOLLOWUPS), "utf8"), bytes);
  assert.equal(
    planningFollowups(root).rows[0].source,
    `${path}#wo-999-d001--full-title`,
  );
  const action = {
    ...base,
    id: "WO-999-D002",
    followup: "Add the missing fixture",
  };
  save([base, action]);
  let state = syncFollowups(root);
  assert.equal(state.entries.length, 2);
  assert.deepEqual(state.entries[0], historical.entries[0]);
  assert.equal(
    state.entries[1].revisions[0].ref,
    `${path}#wo-999-d002--full-title`,
  );
  const observation = {
    ...base,
    id: "WO-999-D003",
    reopens: {
      decisionId: base.id,
      observation: "The recorded fixture observation occurred",
    },
  };
  save([base, action, observation]);
  state = syncFollowups(root);
  assert.equal(
    state.entries.length,
    2,
    "the observing record does not create a second nomination",
  );
  assert.equal(state.entries[0].revisions.length, 2);
  assert.deepEqual(
    state.entries[0].revisions[0],
    historical.entries[0].revisions[0],
  );
  assert.match(
    state.entries[0].revisions[1].summary,
    /recorded fixture observation occurred/,
  );
  assert.equal(readDecisions(root).length, 3);
  writeDecisionsIndex(root);
  writeDecisionsIndex(root, { check: true });
  assert.match(
    readFileSync(join(root, "docs/lineage/decisions-index.md"), "utf8"),
    /#wo-999-d003--full-title/,
  );
  const duplicate = { ...base, id: "WO-999-D004" };
  write(
    root,
    path,
    readFileSync(join(root, path), "utf8") +
      `\n## WO-999-D003 — Full title\n\n\`\`\`json\n${json(duplicate)}\`\`\`\n`,
  );
  assert.equal(readDecisions(root).at(-1).anchor, "wo-999-d003--full-title-1");
  writeDecisionsIndex(root);
  writeDecisionsIndex(root, { check: true });
  write(root, path, `\`\`\`json\n${json(base)}\`\`\`\n`);
  writeDecisionsIndex(root);
  assert.throws(
    () => writeDecisionsIndex(root, { check: true }),
    /fragment does not resolve/,
  );
});

test("follow-up dispositions refuse stale updates, absent allocation targets and duplicate cycles", (t) => {
  const root = repo(t);
  write(
    root,
    "docs/product/ideas.md",
    "## Candidate — First\nScope one.\n\n## Candidate — Second\nScope two.\n",
  );
  const [first, second] = syncFollowups(root).entries;
  const revision = planningFollowups(root).revision;
  dispose(root, first, "deferred");
  assert.throws(
    () =>
      disposeFollowup(root, {
        expectedRevision: revision,
        id: first.id,
        sourceRevision: 1,
        status: "open",
        reason: "Stale",
        reopenWhen: null,
        targets: [],
      }),
    /stale register/,
  );
  assert.throws(
    () => dispose(root, first, "allocated", ["WO-888"]),
    /no filed work order/,
  );
  write(root, "docs/work-orders/WO-888-fixture.md", "# Filed target\n");
  dispose(root, first, "allocated", ["WO-888"]);
  assert.equal(planningFollowups(root).pending, 1);
  rmSync(join(root, "docs/work-orders/WO-888-fixture.md"));
  assert.throws(() => planningFollowups(root), /no filed work order/);
  write(root, "docs/work-orders/WO-888-fixture.md", "# Filed target\n");
  dispose(root, second, "duplicate", [first.id]);
  assert.equal(planningFollowups(root).pending, 0);
  assert.throws(() => dispose(root, first, "duplicate", [second.id]), /cycle/);
  assert.equal(planningFollowups(root, { all: true }).rows.length, 2);
  const state = readFollowups(root);
  assert.equal(state.entries[0].dispositions.length, 2);
  assert.match(state.entries[0].dispositions[0].reason, /explicit coverage/);
});

test("WO-276 criterion R3: a batch is judged as the register it produces: re-disposing a row whose order's file the same change removes applies, and a batch whose result still names an absent order is refused naming the row, with nothing written", (t) => {
  const root = repo(t);
  write(
    root,
    "docs/product/ideas.md",
    "## Candidate — First\nScope one.\n\n## Candidate — Second\nScope two.\n",
  );
  const [first, second] = syncFollowups(root).entries;
  for (const id of ["WO-888", "WO-889"])
    write(root, `docs/work-orders/${id}-fixture.md`, "# Filed target\n");
  dispose(root, first, "allocated", ["WO-888"]);
  dispose(root, second, "allocated", ["WO-889"]);
  const register = join(root, FOLLOWUPS);
  // The planner reads the revision; the same change removes one order's file.
  const revision = planningFollowups(root).revision;
  rmSync(join(root, "docs/work-orders/WO-888-fixture.md"));
  const request = (entry, status, targets = []) => ({
    expectedRevision: revision,
    id: entry.id,
    sourceRevision: entry.revisions.length,
    status,
    reason: `Synthetic ${status} disposition with explicit coverage`,
    reopenWhen: "Changed evidence or operator direction",
    targets,
  });
  // The register as it stands names an order with no file: a read refuses.
  const original = readFileSync(register);
  assert.throws(
    () =>
      disposeFollowups(root, [
        { ...request(first, "deferred"), expectedRevision: "0".repeat(64) },
      ]),
    new RegExp(
      `stale register revision or request shape; reread follow-ups at register revision ${revision}`,
      "u",
    ),
  );
  assert.deepEqual(readFileSync(register), original);
  assert.throws(
    () => planningFollowups(root),
    /allocation target WO-888 has no filed work order/u,
  );
  // One request is a batch of one. A request that leaves the row is refused
  // naming it, with nothing written; the request that re-disposes the row
  // applies, as the same request in a batch does below.
  assert.throws(
    () => disposeFollowup(root, request(second, "deferred")),
    new RegExp(
      `allocation target WO-888 has no filed work order \\(row ${first.id}\\); nothing was written`,
      "u",
    ),
  );
  assert.deepEqual(readFileSync(register), original);
  assert.ok(!existsSync(`${register}.lock`), "the lock is released");
  const single = disposeFollowup(root, request(first, "deferred"));
  assert.deepEqual([single.id, single.status], [first.id, "deferred"]);
  assert.equal(planningFollowups(root).revision, single.revision);
  // The batches start from the register as the change found it.
  writeFileSync(register, original);
  // A batch whose result still names an absent order is refused naming the
  // row, whichever request leaves it there, and nothing is written.
  for (const [requests, target, row] of [
    [[request(second, "deferred")], "WO-888", first.id],
    [
      [request(first, "deferred"), request(second, "allocated", ["WO-887"])],
      "WO-887",
      second.id,
    ],
  ]) {
    assert.throws(
      () => disposeFollowups(root, requests),
      new RegExp(
        `allocation target ${target} has no filed work order \\(row ${row}\\); nothing was written`,
        "u",
      ),
    );
    assert.deepEqual(readFileSync(register), original, target);
    assert.ok(!existsSync(`${register}.lock`), "the lock is released");
  }
  // The batch that re-disposes the row applies: the register it produces
  // names only filed orders, and the register reads again.
  const applied = disposeFollowups(root, [request(first, "deferred")]);
  assert.deepEqual(applied.applied, [{ id: first.id, status: "deferred" }]);
  assert.equal(planningFollowups(root).revision, applied.revision);
  const after = readFollowups(root);
  assert.equal(
    after.entries.find((row) => row.id === first.id).dispositions.length,
    2,
  );
  assert.equal(
    after.entries.find((row) => row.id === second.id).dispositions.at(-1)
      .status,
    "allocated",
  );
});

test("follow-up planning entry pages reach every pending record within the byte budget", async (t) => {
  const root = repo(t);
  const body = Array.from(
    { length: 41 },
    (_, index) =>
      `## Candidate — ${index} ${"目".repeat(150)}\nPublic scope ${index}.`,
  ).join("\n\n");
  write(root, "docs/product/candidates.md", body);
  await assert.rejects(planMain(["check"], root), /register is stale/);
  syncFollowups(root);
  const before = snapshot(root);
  let page = planningFollowups(root),
    seen = [];
  do {
    assert.ok(Buffer.byteLength(json(page)) <= 8192);
    seen.push(...page.rows.map((row) => row.id));
    if (!page.next) break;
    const cursor = page.next.split(" --cursor ")[1];
    page = await planMain(["followups", "--cursor", cursor], root);
  } while (true);
  assert.equal(new Set(seen).size, 41);
  assert.equal(seen.length, 41);
  assert.deepEqual(snapshot(root), before, "paging is read-only");
  const oldCursor = planningFollowups(root).next.split(" --cursor ")[1];
  dispose(root, readFollowups(root).entries[0], "settled");
  assert.throws(() => planningFollowups(root, { cursor: oldCursor }), /stale/);
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    ["-c", "maintenance.auto=false", "commit", "-qm", "fixture feed"],
    fixtureGitOptions,
  );
  runGit(root, ["branch", "-m", "main"], fixtureGitOptions);
  const started = await planMain(["start", "followups"], root);
  assert.equal(started.followups.pending, 40);
  assert.ok(started.followups.next);
  assert.equal(started.authority, "document-only planning dispatch");
});

test("WO-252 plan failures counts stopped closes by blocker class and plan start prints a class repeated across three orders", async (t) => {
  const root = repo(t);
  // A close attempt as release close records it: stopped with its blocker,
  // or completed with none.
  const attempt = (order, recordedAt, blockerClass = null) => ({
    schemaVersion: 1,
    workOrderId: order,
    startedAt: recordedAt,
    recordedAt,
    publication: { tagOutcome: blockerClass ? null : "published" },
    blockers: blockerClass
      ? [
          {
            action: "publication",
            reason: `${order} refused`,
            class: blockerClass,
            step: "worktree-removal",
          },
        ]
      : [],
    blocker: blockerClass
      ? {
          class: blockerClass,
          step: "worktree-removal",
          message: `${order} refused`,
        }
      : null,
  });
  const retain = (order, attempts) => {
    const current = attempts.at(-1);
    write(
      root,
      `docs/control/local/retained/${order}/release-close.json`,
      json({ ...current, previousAttempts: attempts.slice(0, -1) }),
    );
  };
  // The fork's pattern: each order refused once for the same class and then
  // closed by hand, with an order that closed on its first attempt between two
  // of them, beside one order stopped by a held writer.
  for (const [order, day, blockerClass] of [
    ["WO-901", "01", "undeclared-ignored-material"],
    ["WO-903", "03", "undeclared-ignored-material"],
    ["WO-904", "04", "writer-held"],
    ["WO-905", "05", "undeclared-ignored-material"],
  ])
    retain(order, [
      attempt(order, `2030-01-${day}T00:00:00.000Z`, blockerClass),
      attempt(order, `2030-01-${day}T00:10:00.000Z`),
    ]);
  retain("WO-902", [attempt("WO-902", "2030-01-02T00:00:00.000Z")]);
  const page = await planMain(["failures", "--all"], root);
  assert.deepEqual(page.localReleaseCloses.blockers, {
    byClass: { "undeclared-ignored-material": 3, "writer-held": 1 },
    byOrder: { "WO-901": 1, "WO-903": 1, "WO-904": 1, "WO-905": 1 },
    otherOrderRows: 0,
    repeated: [{ class: "undeclared-ignored-material", orders: 3 }],
  });
  // plan start needs a clean main; the retained records are ignored.
  syncFollowups(root);
  if (runGit(root, ["status", "--porcelain"], fixtureGitOptions)) {
    runGit(root, ["add", "."], fixtureGitOptions);
    runGit(
      root,
      ["-c", "maintenance.auto=false", "commit", "-qm", "fixture register"],
      fixtureGitOptions,
    );
  }
  runGit(root, ["branch", "-m", "main"], fixtureGitOptions);
  const printed = [];
  const log = console.log;
  console.log = (...args) => printed.push(args.join(" "));
  let started;
  try {
    started = await planMain(["start", "close-blockers"], root);
  } finally {
    console.log = log;
  }
  const line =
    "close blocker repeated: undeclared-ignored-material across 3 orders";
  assert.ok(printed.includes(line), printed.join("\n"));
  assert.deepEqual(started.failures.closeBlockersRepeated, [line]);
});

test("WO-252 plan start prints every repeated close blocker class even when the start block must drop them to fit its bound", async (t) => {
  const root = repo(t);
  const classes = [
    "undeclared-ignored-material",
    "not-clean",
    "writer-held",
    "preservation-refused",
    "declared-root-unreadable",
    "host-denied",
    "base-fetch",
    "foreign-tag",
    "starter-refresh",
    "publication",
    "other",
  ];
  // Three orders, each stopped once by every class before it closed.
  for (const order of ["WO-911", "WO-912", "WO-913"]) {
    const attempts = classes.map((blockerClass, index) => ({
      schemaVersion: 1,
      workOrderId: order,
      startedAt: `2030-02-01T${String(index).padStart(2, "0")}:00:00.000Z`,
      recordedAt: `2030-02-01T${String(index).padStart(2, "0")}:00:00.000Z`,
      publication: { tagOutcome: null },
      blockers: [
        {
          action: "publication",
          reason: "refused",
          class: blockerClass,
          step: "publication",
        },
      ],
      blocker: { class: blockerClass, step: "publication", message: "refused" },
    }));
    write(
      root,
      `docs/control/local/retained/${order}/release-close.json`,
      json({
        schemaVersion: 1,
        workOrderId: order,
        startedAt: "2030-02-01T12:00:00.000Z",
        recordedAt: "2030-02-01T12:00:00.000Z",
        publication: { tagOutcome: "published" },
        blockers: [],
        blocker: null,
        previousAttempts: attempts,
      }),
    );
  }
  syncFollowups(root);
  if (runGit(root, ["status", "--porcelain"], fixtureGitOptions)) {
    runGit(root, ["add", "."], fixtureGitOptions);
    runGit(
      root,
      ["-c", "maintenance.auto=false", "commit", "-qm", "fixture register"],
      fixtureGitOptions,
    );
  }
  runGit(root, ["branch", "-m", "main"], fixtureGitOptions);
  const printed = [];
  const log = console.log;
  console.log = (...args) => printed.push(args.join(" "));
  let started;
  try {
    started = await planMain(["start", "every-class"], root);
  } finally {
    console.log = log;
  }
  // The block overran its bound and kept only its command and window.
  assert.equal(typeof started.failures.overrun, "string");
  assert.equal(started.failures.closeBlockersRepeated, undefined);
  assert.deepEqual(
    printed
      .filter((text) => text.startsWith("close blocker repeated: "))
      .sort(),
    classes
      .map(
        (blockerClass) =>
          `close blocker repeated: ${blockerClass} across 3 orders`,
      )
      .sort(),
  );
});

test("follow-up handoffs require a live public destination without copying local adjacent text", (t) => {
  const root = repo(t),
    wo = "WO-999";
  const apply = (action) =>
    applyAdjacentCommand(root, wo, {
      expectedRevision: readAdjacentQueue(root, wo).revision,
      actor: "executor",
      action,
    });
  const item = apply({
    kind: "queue",
    item: {
      summary: "LOCAL-CANARY",
      cause: "Synthetic local diagnosis",
      fix: "Publicly synthesize an appropriate future candidate",
      paths: ["docs/product/ideas.md"],
      checks: ["fixture check"],
      priority: 0,
    },
  }).items[0];
  apply({
    kind: "dispose",
    itemId: item.id,
    itemRevision: item.revision,
    status: "deferred",
    reason: "Later planning",
    target: "Next planning pass",
  });
  assert.throws(() => requirePlanningHandoffs(root, wo), /public FUP/);
  write(
    root,
    "docs/product/ideas.md",
    "## Candidate — Public follow-up\nReviewed public synthesis.\n",
  );
  const entry = syncFollowups(root).entries[0];
  apply({
    kind: "dispose",
    itemId: item.id,
    itemRevision: item.revision,
    status: "deferred",
    reason: "Later planning",
    target: entry.id,
  });
  assert.deepEqual(requirePlanningHandoffs(root, wo), [
    { item: item.id, followup: entry.id },
  ]);
  assert.doesNotMatch(
    readFileSync(join(root, FOLLOWUPS), "utf8"),
    /LOCAL-CANARY/,
  );
  dispose(root, entry, "declined");
  assert.throws(() => requirePlanningHandoffs(root, wo), /public FUP/);
});

// Fixtures: a register whose rows name their seams in each field the match
// reads, on a worktree branch with a main to compare against (WO-169).
const seamDecision = (record) =>
  `## ${record.id} — Full title\n\n\`\`\`json\n${json({
    date: "2026-09-27",
    dispatch: "Synthetic operator source",
    decision: "Keep the current behavior. ".repeat(40).trim(),
    evidence: ["fixture evidence"],
    rejected: [],
    reopenWhen: "The fixture observation occurs",
    ...record,
  })}\`\`\`\n`;
// Longer than the feed's 220-character clip and the register's 200-character
// title, and naming its seam after both.
const seamFollowup = `Priority low. ${"The measured reason stays beside the row. ".repeat(6)}It can ride with the next order that opens \`packages/skeleton/src/reactor.ts\`.`;
const defer = (root, id, reopenWhen, status = "deferred") => {
  const entry = readFollowups(root).entries.find((row) => row.id === id);
  return disposeFollowup(root, {
    expectedRevision: planningFollowups(root).revision,
    id,
    sourceRevision: entry.revisions.length,
    status,
    reason: "Synthetic reviewed disposition with explicit coverage",
    reopenWhen,
    targets: [],
  });
};
const seamRegister = (root) => {
  runGit(root, ["branch", "main"], fixtureGitOptions);
  write(
    root,
    "docs/product/ideas.md",
    [
      "## Candidate — Whole path\nWaits for the next order that edits `scripts/lib/meta.mjs`.",
      "## Candidate — Base name\nThe drift label lives in meta.mjs. It can ride along.",
      "## Candidate — Another file\nOnly scripts/meta.mjs and test-meta.mjs are involved.",
      "## Candidate — Settled row\nAlso names scripts/lib/meta.mjs, and is settled.",
      "## Candidate — Disposition row\nIts own text names no seam.",
      "## Candidate — Named order\nDeferred until WO-115 activates.",
      "## Candidate — Longer identifier\nNames WO-1150 and XWO-115 only.",
      "## Candidate — This order\nRides with WO-999 and the tracked own.txt file.",
      "## Candidate — Deeper file\nOnly fixtures/own.txt, a file of another directory.",
    ].join("\n\n") + "\n",
  );
  write(
    root,
    "docs/evidence/WO-998/decisions.md",
    "# Decisions\n\n" +
      [
        seamDecision({ id: "WO-998-D001", followup: seamFollowup }),
        seamDecision({
          id: "WO-998-D002",
          followup: "Decide the retention rule.",
          reopenWhen: "A later order edits scripts/lib/late.mjs",
        }),
      ].join("\n"),
  );
  const ids = Object.fromEntries(
    syncFollowups(root).entries.map((entry) => [
      entry.revisions.at(-1).title.replace(/:.*$/, ""),
      entry.id,
    ]),
  );
  defer(root, ids["Candidate — Settled row"], "Changed evidence", "settled");
  defer(
    root,
    ids["Candidate — Disposition row"],
    "The next order that edits scripts/lib/meta.mjs",
  );
  return ids;
};
const touched = (page) => page.rows.map((row) => row.id).sort();

test("WO-169 followups --touching names the pending rows a path, an order or this change touches", async (t) => {
  const root = repo(t);
  const ids = seamRegister(root);
  const before = snapshot(root);
  const path = await planMain(
    ["followups", "--touching", "scripts/lib/meta.mjs"],
    root,
  );
  assert.deepEqual(
    touched(path),
    [
      ids["Candidate — Whole path"],
      ids["Candidate — Base name"],
      ids["Candidate — Disposition row"],
    ].sort(),
    "the path, its base name and a latest disposition; no settled row and no other file of that name",
  );
  assert.equal(path.matched, 3);
  assert.match(path.match, /^Textual match, a pointer for judgment/);
  assert.deepEqual(
    Object.keys(path.rows[0]),
    [...Object.keys(planningFollowups(root).rows[0]), "matched"],
    "the feed's row shape, with the terms that matched",
  );
  assert.ok(path.rows.every((row) => row.status !== "settled"));
  assert.deepEqual(path.rows[0].matched, ["scripts/lib/meta.mjs"]);
  assert.deepEqual(
    touched(await planMain(["followups", "--touching", "WO-115"], root)),
    [ids["Candidate — Named order"]],
  );
  // A decision's whole followup and reopenWhen are read from its record: the
  // register's summary is clipped before either begins.
  assert.ok(
    !readFollowups(root)
      .entries.find((row) => row.id === ids["WO-998-D001"])
      .revisions.at(-1)
      .summary.includes("reactor.ts"),
  );
  assert.deepEqual(
    touched(await planMain(["followups", "--touching", "reactor.ts"], root)),
    [ids["WO-998-D001"]],
  );
  assert.deepEqual(
    touched(
      await planMain(
        ["followups", "--touching", "scripts/lib/late.mjs", "WO-998"],
        root,
      ),
    ),
    [ids["WO-998-D001"], ids["WO-998-D002"]].sort(),
  );
  // No argument: the files changed against the merge base with main,
  // untracked ones included, and the active order.
  write(root, "own.txt", "changed\n");
  write(root, "scripts/lib/meta.mjs", "export const meter = 1;\n");
  const change = await planMain(["followups", "--touching"], root);
  assert.deepEqual(
    touched(change),
    [
      ids["Candidate — Whole path"],
      ids["Candidate — Base name"],
      ids["Candidate — Disposition row"],
      ids["Candidate — This order"],
    ].sort(),
  );
  assert.deepEqual(change.touching.orders, ["WO-999"]);
  assert.deepEqual(
    change.rows.find((row) => row.id === ids["Candidate — This order"]).matched,
    ["own.txt", "WO-999"],
  );
  // A changed file is a whole path, so a longer written path is another
  // file; a given name may be a tail, so the same row is listed for it.
  assert.deepEqual(
    touched(await planMain(["followups", "--touching", "own.txt"], root)),
    [ids["Candidate — This order"], ids["Candidate — Deeper file"]].sort(),
  );
  await assert.rejects(
    planMain(["followups", "--touching", "--all"], root),
    /usage: plan followups/,
  );
  rmSync(join(root, "scripts/lib/meta.mjs"));
  write(root, "own.txt", "original\n");
  assert.deepEqual(snapshot(root), before, "the match reads and never writes");
});

test("followups usage describes request fields, batches and disposition statuses", async (t) => {
  const root = repo(t);
  let usage;
  await assert.rejects(
    planMain(["followups", "--touching", "--all"], root),
    (error) => {
      usage = error.message;
      return usage.startsWith("usage: plan followups");
    },
  );
  for (const [description, words] of [
    [
      "fields",
      [
        "expectedRevision",
        "id",
        "sourceRevision",
        "status",
        "reason",
        "reopenWhen",
        "targets",
      ],
    ],
    [
      "statuses",
      ["open", "deferred", "allocated", "declined", "duplicate", "settled"],
    ],
  ]) {
    await t.test(`the usage names the ${description}`, () => {
      for (const word of words)
        assert.match(usage, new RegExp(`(?<![\\w-])${word}(?![\\w-])`, "u"));
    });
  }
  await t.test("the usage describes a batch", () => {
    assert.match(
      usage,
      /batch[^\n]*(?:array|list)[^\n]*requests[^\n]*revision/iu,
    );
  });
});

test("followups apply accepts the seven documented fields and refuses an eighth", async (t) => {
  const root = repo(t);
  write(
    root,
    "docs/product/ideas.md",
    "## Candidate — A fixture change\nA reason to consider it.\n",
  );
  const [entry] = syncFollowups(root).entries;
  const file = "docs/control/local/request.json";
  const apply = () => planMain(["followups", "--apply", file], root);
  const request = {
    expectedRevision: planningFollowups(root).revision,
    id: entry.id,
    sourceRevision: entry.revisions.length,
    status: "open",
    reason: "The fixture change is under consideration.",
    reopenWhen: null,
    targets: [],
  };
  await t.test(
    "applies a request with the listed fields at the current revision",
    async () => {
      write(root, file, json(request));
      const result = await apply();
      assert.equal(result.id, entry.id);
      assert.equal(result.status, "open");
      assert.equal(result.revision, planningFollowups(root).revision);
      assert.notEqual(result.revision, request.expectedRevision);
    },
  );
  await t.test(
    "refuses the eighth field without changing the register",
    async () => {
      const expectedRevision = planningFollowups(root).revision;
      write(
        root,
        file,
        json({ ...request, expectedRevision, at: "2026-01-01T00:00:00.000Z" }),
      );
      await assert.rejects(apply(), /request shape/u);
      assert.equal(planningFollowups(root).revision, expectedRevision);
    },
  );
});

test("followups --touching names a row that writes the path with leading parent steps", async (t) => {
  const root = repo(t);
  runGit(root, ["branch", "main"], fixtureGitOptions);
  write(
    root,
    "docs/product/ideas.md",
    "## Candidate — Relative link\nSee [the architecture](../product/03-architecture.md).\n\n## Candidate — Other directory\nSee ../other/03-architecture.md.\n",
  );
  syncFollowups(root);
  const ids = Object.fromEntries(
    planningFollowups(root).rows.map((row) => [row.title, row.id]),
  );
  // Given the path, the relative link names it; another directory does not.
  assert.deepEqual(
    touched(
      await planMain(
        ["followups", "--touching", "docs/product/03-architecture.md"],
        root,
      ),
    ),
    [ids["Candidate — Relative link"]],
  );
  // A changed file is whole, and the link still names it.
  write(root, "docs/product/03-architecture.md", "# Architecture\n");
  assert.deepEqual(touched(await planMain(["followups", "--touching"], root)), [
    ids["Candidate — Relative link"],
  ]);
});

test("WO-169 the change is read from the merge base with main: committed, renamed, deleted and untracked files, never main's own", async (t) => {
  const root = repo(t);
  for (const name of ["old-name.txt", "gone.txt", "committed.txt"])
    write(root, name, `${name}\n`);
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    ["-c", "maintenance.auto=false", "commit", "-qm", "seam files"],
    fixtureGitOptions,
  );
  runGit(root, ["branch", "main"], fixtureGitOptions);
  const titles = {
    Renamed: "Waits for the next order that edits old-name.txt.",
    Deleted: "Waits for gone.txt.",
    Committed: "Waits for committed.txt.",
    Untracked: "Waits for fresh.txt.",
    Dash: "Waits for -dash.txt.",
    "Main only": "Waits for main-only.txt.",
    Untouched: "Waits for own.txt.",
    Many: "Names one.txt, two.txt, three.txt, four.txt, five.txt and six.txt.",
  };
  write(
    root,
    "docs/product/ideas.md",
    Object.entries(titles)
      .map(([title, body]) => `## Candidate — ${title}\n${body}`)
      .join("\n\n") + "\n",
  );
  const ids = Object.fromEntries(
    syncFollowups(root).entries.map((entry) => [
      entry.revisions.at(-1).title.replace("Candidate — ", ""),
      entry.id,
    ]),
  );
  // The branch's own commits are part of its change; HEAD is not the base.
  runGit(root, ["mv", "old-name.txt", "new-name.txt"], fixtureGitOptions);
  runGit(root, ["rm", "-q", "gone.txt"], fixtureGitOptions);
  write(root, "committed.txt", "changed\n");
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    ["-c", "maintenance.auto=false", "commit", "-qm", "branch work"],
    fixtureGitOptions,
  );
  // Main moves on after the branch point; its tip is not the base either.
  runGit(root, ["checkout", "-q", "main"], fixtureGitOptions);
  write(root, "main-only.txt", "merged sibling\n");
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    ["-c", "maintenance.auto=false", "commit", "-qm", "merged sibling"],
    fixtureGitOptions,
  );
  runGit(root, ["checkout", "-q", "wo-999"], fixtureGitOptions);
  write(root, "fresh.txt", "new\n");
  write(root, "-dash.txt", "a name Git reports is never refused as a term\n");
  for (const renames of ["true", "false"]) {
    runGit(root, ["config", "diff.renames", renames], fixtureGitOptions);
    const change = await planMain(["followups", "--touching"], root);
    assert.deepEqual(
      touched(change),
      [ids.Renamed, ids.Deleted, ids.Committed, ids.Untracked, ids.Dash].sort(),
      `diff.renames ${renames}`,
    );
  }
  // A row lists its first terms and counts the rest.
  const many = await planMain(
    [
      "followups",
      "--touching",
      ...["one", "two", "three", "four", "five", "six"].map(
        (name) => `${name}.txt`,
      ),
    ],
    root,
  );
  assert.deepEqual(touched(many), [ids.Many]);
  assert.deepEqual(many.rows[0].matched, [
    "five.txt",
    "four.txt",
    "one.txt",
    "six.txt",
  ]);
  assert.equal(many.rows[0].matchedCount, 6);
  const wide = await planMain(
    [
      "followups",
      "--touching",
      ...Array.from(
        { length: 400 },
        (_, index) => `directory-${index}/one.txt`,
      ),
    ],
    root,
  );
  assert.equal(wide.rows[0].matchedCount, 400);
  assert.ok(Buffer.byteLength(json(wide)) <= 8192);
});

test("WO-169 followups --touching pages within the byte budget and its continuation keeps the terms", async (t) => {
  const root = repo(t);
  write(
    root,
    "docs/product/candidates.md",
    Array.from(
      { length: 21 },
      (_, index) =>
        `## Candidate — ${index} ${"目".repeat(150)}\nWaits for it's-a path.mjs, item ${index}.`,
    ).join("\n\n") + "\n\n## Candidate — Unrelated\nNames nothing.\n",
  );
  syncFollowups(root);
  const terms = ["it's-a path.mjs", "WO-115"];
  let page = await planMain(["followups", "--touching", ...terms], root),
    seen = [];
  assert.equal(page.matched, 21);
  assert.equal(page.pending, 22);
  do {
    assert.ok(Buffer.byteLength(json(page)) <= 8192);
    seen.push(...page.rows.map((row) => row.id));
    if (!page.next) break;
    assert.ok(
      page.next.startsWith(
        `npm run plan -- followups --touching 'it'\\''s-a path.mjs' 'WO-115' --cursor `,
      ),
      page.next,
    );
    page = await planMain(
      [
        "followups",
        "--touching",
        ...terms,
        "--cursor",
        page.next.split(" --cursor ")[1],
      ],
      root,
    );
  } while (true);
  assert.equal(new Set(seen).size, 21);
  assert.equal(seen.length, 21);
  const cursor = (
    await planMain(["followups", "--touching", ...terms], root)
  ).next.split(" --cursor ")[1];
  await assert.rejects(
    planMain(
      ["followups", "--touching", "other.mjs", "--cursor", cursor],
      root,
    ),
    /stale or invalid page cursor/,
    "a cursor belongs to the terms it was cut for",
  );
  dispose(root, readFollowups(root).entries[0], "settled");
  await assert.rejects(
    planMain(["followups", "--touching", ...terms, "--cursor", cursor], root),
    /stale or invalid page cursor/,
  );
});

test("WO-169 completion advises with the count, the command and the rule when rows touch the change, and never refuses", async (t) => {
  const advice = async (root, action) =>
    (
      await requireLifecycleEvidence(root, action, undefined, "WO-999")
    ).advisories.filter((message) => /follow-up row/i.test(message));
  for (const action of ["implementation-ready", "repair-complete"]) {
    const root = repo(t);
    runGit(root, ["branch", "main"], fixtureGitOptions);
    write(
      root,
      "docs/product/ideas.md",
      "## Candidate — Seam\nWaits for the next order that edits own.txt.\n\n## Candidate — Elsewhere\nWaits for another.txt.\n",
    );
    syncFollowups(root);
    // Nothing the change touches is named: silent.
    assert.deepEqual(await advice(root, action), []);
    write(root, "own.txt", "changed\n");
    const before = snapshot(root);
    assert.deepEqual(await advice(root, action), [
      "1 pending follow-up row names a file this change touches or WO-999 (a textual match): run npm run plan -- followups --touching; fix a row inside the Boy Scout bound or record it as left in the order's decisions, never widen the order; the final review disposes a listed row whose seam the change opened or whose condition occurred, and leaves a row it only matched as it is.",
    ]);
    write(
      root,
      "docs/product/more.md",
      "## Candidate — Order\nRides with WO-999.\n",
    );
    // A register the change made stale is reported, never guessed and never
    // repaired by the completion.
    assert.deepEqual(await advice(root, action), [
      "Follow-up rows this change touches unavailable: Planning follow-ups: register is stale; run npm run meta or npm run plan -- followups --sync",
    ]);
    syncFollowups(root);
    assert.match(
      (await advice(root, action))[0],
      /^2 pending follow-up rows name /,
    );
    rmSync(join(root, "docs/product/more.md"));
    syncFollowups(root);
    const tracked = Object.fromEntries(
      Object.entries(snapshot(root)).filter(
        ([path]) =>
          !path.startsWith("docs/control/local/") && path !== FOLLOWUPS,
      ),
    );
    assert.deepEqual(
      tracked,
      Object.fromEntries(
        Object.entries(before).filter(
          ([path]) =>
            !path.startsWith("docs/control/local/") && path !== FOLLOWUPS,
        ),
      ),
      "the advisory writes nothing outside the ignored lane",
    );
  }
  // A repository with no main is judged by its order alone.
  const alone = repo(t);
  write(
    alone,
    "docs/product/ideas.md",
    "## Candidate — Seam\nNames own.txt.\n",
  );
  syncFollowups(alone);
  write(alone, "own.txt", "changed\n");
  assert.deepEqual(await advice(alone, "implementation-ready"), []);
  await assert.rejects(
    planMain(["followups", "--touching"], alone),
    /no main to compare with; name the paths/,
  );
  // With no main the rows are judged by the order alone, and the printed
  // command names that order as a term, which the feed answers without main.
  write(
    alone,
    "docs/product/more.md",
    "## Candidate — Order\nRides with WO-999.\n",
  );
  syncFollowups(alone);
  const [advisory] = await advice(alone, "implementation-ready");
  assert.match(
    advisory,
    /^1 pending follow-up row names WO-999 \(a textual match\): run npm run plan -- followups --touching WO-999; /,
  );
  assert.equal(
    (await planMain(["followups", "--touching", "WO-999"], alone)).matched,
    1,
  );
  // On a branch that names no order, with several open, the command cannot
  // select the completion's order: the advisory names it, and the command it
  // prints returns the advisory's count.
  const shared = repo(t);
  runGit(shared, ["branch", "main"], fixtureGitOptions);
  runGit(shared, ["branch", "-m", "shared-work"], fixtureGitOptions);
  write(
    shared,
    "docs/control/orders/WO-997.jsonl",
    JSON.stringify({
      schemaVersion: 1,
      type: "WorkOrderActivated",
      workOrderId: "WO-997",
      workOrderPath: "docs/work-orders/WO-997-fixture.md",
      recordedAt: "2026-09-09T00:00:00.000Z",
    }) + "\n",
  );
  write(
    shared,
    "docs/product/ideas.md",
    "## Candidate — Seam\nNames own.txt.\n\n## Candidate — Order\nRides with WO-999.\n",
  );
  syncFollowups(shared);
  write(shared, "own.txt", "changed\n");
  const [named] = await advice(shared, "implementation-ready");
  assert.match(
    named,
    /^2 pending follow-up rows name a file this change touches or WO-999 \(a textual match\): run npm run plan -- followups --touching --work-order WO-999; /,
  );
  assert.equal(
    (
      await planMain(
        ["followups", "--touching", "--work-order", "WO-999"],
        shared,
      )
    ).matched,
    2,
  );
  assert.equal(
    (await planMain(["followups", "--touching"], shared)).matched,
    1,
    "without the flag the command has no order to select",
  );
  for (const refused of [
    ["--work-order"],
    ["--work-order", "999"],
    ["own.txt", "--work-order", "WO-999"],
    ["--work-order", "WO-999", "own.txt"],
    ["--work-order", "WO-999", "--work-order", "WO-997"],
  ])
    await assert.rejects(
      planMain(["followups", "--touching", ...refused], shared),
      /usage: plan followups/,
      refused.join(" "),
    );
});

test("WO-169 followups --export writes every pending row whole to a granted destination and prints only counts", async (t) => {
  const root = repo(t);
  const ids = seamRegister(root);
  const long = "A reason that a page would clip. ".repeat(12).trim();
  defer(root, ids["Candidate — Named order"], long);
  defer(root, ids["Candidate — Named order"], "WO-115 activates");
  const outside = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-export-")),
  );
  t.after(() => rmSync(outside, { recursive: true, force: true }));
  const pages = () => {
    const rows = [];
    for (
      let page = planningFollowups(root);
      ;
      page = planningFollowups(root, {
        cursor: page.next.split(" --cursor ")[1],
      })
    ) {
      rows.push(json(page));
      if (!page.next) return rows;
    }
  };
  const before = { pages: pages(), files: snapshot(root) };
  const printed = await planMain(
    ["followups", "--export", join(outside, "nested/rows.json")],
    root,
  );
  assert.deepEqual(Object.keys(printed), [
    "revision",
    "total",
    "counts",
    "pending",
    "showing",
    "exported",
    "path",
  ]);
  assert.equal(printed.path, join(outside, "nested/rows.json"));
  assert.equal(printed.revision, planningFollowups(root).revision);
  assert.equal(printed.exported, printed.pending);
  assert.equal(printed.exported, 10);
  const exported = JSON.parse(readFileSync(printed.path, "utf8"));
  assert.deepEqual(
    exported.rows.map((row) => row.id).sort(),
    [
      ...Object.values(ids).filter(
        (id) => id !== ids["Candidate — Settled row"],
      ),
    ].sort(),
  );
  const decision = exported.rows.find((row) => row.id === ids["WO-998-D002"]);
  assert.deepEqual(
    {
      kind: decision.kind,
      status: decision.status,
      followup: decision.followup,
      reopenWhen: decision.reopenWhen,
      dispositions: decision.dispositions,
    },
    {
      kind: "decision",
      status: "untriaged",
      followup: "Decide the retention rule.",
      reopenWhen: "A later order edits scripts/lib/late.mjs",
      dispositions: [],
    },
  );
  assert.equal(decision.decision.length, 40 * 27 - 1, "the decision is whole");
  const action = exported.rows.find((row) => row.id === ids["WO-998-D001"]);
  assert.equal(action.followup, seamFollowup, "the followup is whole");
  assert.ok(seamFollowup.length > 220);
  const history = exported.rows.find(
    (row) => row.id === ids["Candidate — Named order"],
  );
  assert.deepEqual(
    history.dispositions.map((row) => row.reopenWhen),
    [long, "WO-115 activates"],
    "the disposition history is whole and in order",
  );
  assert.ok(long.length > 220);
  assert.equal(
    history.summary,
    "## Candidate — Named order Deferred until WO-115 activates.",
    "a candidate carries the summary its register revision holds",
  );
  const all = await planMain(
    ["followups", "--export", join(outside, "all.json"), "--all"],
    root,
  );
  assert.equal(all.exported, all.total);
  assert.equal(all.showing, "all");
  // Inside the checkout only the ignored local control lane is a destination.
  const lane = await planMain(
    ["followups", "--export", "docs/control/local/planning/rows.json"],
    root,
  );
  assert.equal(
    readFileSync(lane.path, "utf8"),
    readFileSync(printed.path, "utf8"),
  );
  const outsideLane = (files) =>
    Object.fromEntries(
      Object.entries(files).filter(
        ([path]) => !path.startsWith("docs/control/local/"),
      ),
    );
  assert.deepEqual(
    pages(),
    before.pages,
    "the feed's pages are byte-identical",
  );
  assert.deepEqual(
    outsideLane(snapshot(root)),
    outsideLane(before.files),
    "an export changes no file outside its destination",
  );
  // An export is renamed into place: a name that shares its bytes with the
  // old export keeps them, and only an export is ever replaced.
  linkSync(lane.path, join(outside, "kept.json"));
  await planMain(
    ["followups", "--export", "docs/control/local/planning/rows.json", "--all"],
    root,
  );
  assert.equal(JSON.parse(readFileSync(lane.path, "utf8")).showing, "all");
  assert.equal(
    readFileSync(join(outside, "kept.json"), "utf8"),
    readFileSync(printed.path, "utf8"),
  );
  // A name the lane's own tools read is refused before it exists.
  for (const reserved of [
    "docs/control/local/terms.txt",
    "docs/control/local/harness/exported.json",
    "docs/control/local/cache/release-list.json",
  ]) {
    await assert.rejects(
      planMain(["followups", "--export", reserved], root),
      /is a name the local control lane reserves; name another file/,
      reserved,
    );
    assert.ok(!existsSync(join(root, reserved)), reserved);
  }
  await assert.rejects(
    planMain(["failures", "--export", "docs/control/local/terms.txt"], root),
    /is a name the local control lane reserves; name another file/,
  );
  linkSync(join(root, "own.txt"), join(root, "docs/control/local/shared.json"));
  write(root, "docs/control/local/harness/checks.json", "[]\n");
  write(outside, "notes.txt", "kept\n");
  for (const kept of [
    "docs/control/local/shared.json",
    "docs/control/local/harness/checks.json",
    join(outside, "notes.txt"),
  ])
    await assert.rejects(
      planMain(["followups", "--export", kept], root),
      /destination exists and is not a follow-up export; name a new file/,
      kept,
    );
  assert.equal(readFileSync(join(root, "own.txt"), "utf8"), "original\n");
  assert.equal(
    readFileSync(join(root, "docs/control/local/harness/checks.json"), "utf8"),
    "[]\n",
  );
  // Destinations are judged where they physically land: a link out of the
  // lane is followed to a place no root covers, and another checkout under
  // the temporary directory is no scratch root.
  symlinkSync("/", join(root, "docs/control/local/elsewhere"));
  mkdirSync(join(outside, "checkout"));
  runGit(join(outside, "checkout"), ["init", "-q"], fixtureGitOptions);
  excludeFixtureOwnership(join(outside, "checkout"));
  for (const refused of [
    "docs/planning/rows.json",
    "rows.json",
    "docs/control/local/../rows.json",
    "/dotln-export-refused/rows.json",
    "docs/control/local/elsewhere/dotln-export-refused/rows.json",
    join(outside, "checkout/rows.json"),
    join(outside, "checkout/nested/rows.json"),
    join(outside, "checkout/.git/rows.json"),
  ])
    await assert.rejects(
      planMain(["followups", "--export", refused], root),
      /destination must be a file under the system temporary directory or the ignored local control lane/,
      refused,
    );
  assert.ok(!existsSync("/dotln-export-refused"));
  // A revision lookup that fails for any reason other than lying outside
  // every repository leaves the destination unjudged, so it is refused.
  const shim = join(outside, "shim");
  mkdirSync(shim);
  const realGit = (process.env.PATH ?? "")
    .split(":")
    .map((dir) => join(dir, "git"))
    .find((path) => existsSync(path));
  assert.ok(realGit, "a git executable on PATH");
  writeFileSync(
    join(shim, "git"),
    `#!${process.execPath}
const { spawnSync } = require("node:child_process");
if (process.argv.includes("--is-inside-work-tree")) {
  process.stderr.write("fixture: rev-parse unavailable\\n");
  process.exit(2);
}
const result = spawnSync(${JSON.stringify(realGit)}, process.argv.slice(2), { stdio: "inherit" });
process.exit(result.status ?? 1);
`,
    { mode: 0o755 },
  );
  const previousPath = process.env.PATH;
  try {
    process.env.PATH = `${shim}:${previousPath ?? ""}`;
    await assert.rejects(
      planMain(
        ["followups", "--export", join(outside, "unjudged/rows.json")],
        root,
      ),
      /destination cannot be judged: git rev-parse failed: .*rev-parse unavailable/,
    );
  } finally {
    process.env.PATH = previousPath;
  }
  assert.ok(!existsSync(join(outside, "unjudged")));
  assert.equal(
    runGit(
      join(outside, "checkout"),
      ["status", "--porcelain"],
      fixtureGitOptions,
    ),
    "",
  );
  mkdirSync(join(outside, "directory"));
  await assert.rejects(
    planMain(["followups", "--export", join(outside, "directory")], root),
    /not a regular file/,
  );
  assert.deepEqual(
    outsideLane(snapshot(root)),
    outsideLane(before.files),
    "no refusal and no export changed a file outside the lane",
  );
});

test("WO-169 followups --apply takes a batch under one revision, all or none", async (t) => {
  const root = repo(t);
  write(
    root,
    "docs/product/ideas.md",
    "## Candidate — First\nScope one.\n\n## Candidate — Second\nScope two.\n\n## Candidate — Third\nScope three.\n",
  );
  write(root, "docs/work-orders/WO-888-fixture.md", "# Filed target\n");
  const [first, second, third] = syncFollowups(root).entries;
  // The register the planner read: the third row is a duplicate of the first.
  dispose(root, third, "duplicate", [first.id]);
  const revision = planningFollowups(root).revision;
  const request = (entry, status, targets = []) => ({
    expectedRevision: revision,
    id: entry.id,
    sourceRevision: entry.revisions.length,
    status,
    reason: `Synthetic ${status} disposition with explicit coverage`,
    reopenWhen: "Changed evidence or operator direction",
    targets,
  });
  // The second request is valid only on the state the first produces: alone
  // it would close a cycle with the register's duplicate.
  const batch = [
    request(third, "deferred"),
    request(first, "duplicate", [third.id]),
    request(second, "allocated", ["WO-888"]),
  ];
  const register = join(root, FOLLOWUPS);
  const original = readFileSync(register);
  assert.throws(() => disposeFollowup(root, batch[1]), /duplicate cycle/);
  assert.deepEqual(readFileSync(register), original);
  const clock = () => {
    let tick = 0;
    return () => `2026-09-27T00:00:0${tick++}.000Z`;
  };
  const applied = disposeFollowups(root, batch, { now: clock() });
  assert.deepEqual(applied.applied, [
    { id: third.id, status: "deferred" },
    { id: first.id, status: "duplicate" },
    { id: second.id, status: "allocated" },
  ]);
  const batched = readFileSync(register);
  assert.equal(applied.revision, planningFollowups(root).revision);
  writeFileSync(register, original);
  const now = clock();
  for (const row of batch)
    disposeFollowup(
      root,
      { ...row, expectedRevision: planningFollowups(root).revision },
      { now },
    );
  assert.deepEqual(
    readFileSync(register),
    batched,
    "the same register bytes as the three single applies",
  );
  // The command takes the same file: an array is a batch, an object one
  // request. Request files are contained regular files.
  writeFileSync(register, original);
  write(root, "docs/control/local/batch.json", json(batch));
  const command = await planMain(
    ["followups", "--apply", "docs/control/local/batch.json"],
    root,
  );
  assert.deepEqual(command.applied, applied.applied);
  assert.deepEqual(
    readFollowups(root).entries.map((entry) =>
      entry.dispositions.map(({ at, ...row }) => row),
    ),
    JSON.parse(batched).entries.map((entry) =>
      entry.dispositions.map(({ at, ...row }) => row),
    ),
  );
  writeFileSync(register, original);
  write(
    root,
    "docs/control/local/single.json",
    json(request(first, "deferred")),
  );
  assert.deepEqual(
    await planMain(
      ["followups", "--apply", "docs/control/local/single.json"],
      root,
    ),
    {
      id: first.id,
      status: "deferred",
      revision: planningFollowups(root).revision,
    },
    "the single-request form is unchanged",
  );
  // A request the local-terms screen refuses is named by its index too.
  writeFileSync(register, original);
  write(root, "docs/control/local/terms.txt", "refuse: zebracorn\n");
  assert.throws(
    () =>
      disposeFollowups(root, [
        request(first, "deferred"),
        {
          ...request(second, "deferred"),
          reason: "Waits for the zebracorn service",
        },
      ]),
    /local-terms list present; refused \[\{"file":"request index 1","line":1,"endLine":1,"count":1,"mode":"refuse"\}\] \(request index 1; nothing was written\)/,
  );
  assert.deepEqual(readFileSync(register), original);
  assert.ok(!existsSync(`${register}.lock`), "the lock is released");
  // Under a context entry the same batch is applied and the match is listed
  // by its place for the pass to read, never by its entry (WO-276).
  write(root, "docs/control/local/terms.txt", "context:\nzebracorn\n");
  const listedTerms = [];
  const inheritedError = console.error;
  console.error = (line) => listedTerms.push(String(line));
  let appliedInContext;
  try {
    appliedInContext = disposeFollowups(root, [
      request(first, "deferred"),
      {
        ...request(second, "deferred"),
        reason: "Waits for the zebracorn service",
      },
    ]);
  } finally {
    console.error = inheritedError;
  }
  assert.equal(appliedInContext.applied.length, 2);
  assert.ok(
    listedTerms.some((line) =>
      /^CONTEXT .*: a local term in context mode/u.test(line),
    ),
    listedTerms.join("\n"),
  );
  assert.doesNotMatch(listedTerms.join("\n"), /zebracorn/u);
  assert.notDeepEqual(readFileSync(register), original);
  rmSync(join(root, "docs/control/local/terms.txt"));
  // One invalid request writes nothing and names its index.
  writeFileSync(register, original);
  const refusals = [
    [
      [
        request(first, "deferred"),
        { ...request(second, "deferred"), sourceRevision: 2 },
        request(third, "deferred"),
      ],
      /missing item or stale source revision \(request index 1; nothing was written\)/,
    ],
    [
      [
        request(first, "deferred"),
        { ...request(second, "deferred"), id: "FUP-unknown" },
        request(third, "deferred"),
      ],
      /missing item or stale source revision \(request index 1; /,
    ],
    [
      [
        request(first, "deferred"),
        request(second, "allocated", ["WO-777"]),
        request(third, "deferred"),
      ],
      // Judged on the register the batch produces, so the row is named.
      /allocation target WO-777 has no filed work order \(row FUP-[0-9a-f]+\); nothing was written/,
    ],
    [
      [
        request(first, "deferred"),
        { ...request(second, "deferred"), expectedRevision: "0".repeat(64) },
      ],
      /stale register revision or request shape; reread follow-ups at register revision [a-f0-9]{64} \(request index 1; /,
    ],
    [
      [
        request(third, "duplicate", [second.id]),
        request(second, "duplicate", [third.id]),
      ],
      /duplicate cycle \(request index 1; /,
    ],
    [
      [request(first, "deferred"), request(second, "deferred"), "third"],
      /request shape; reread follow-ups at register revision [a-f0-9]{64} \(request index 2; /,
    ],
    [[], /a batch names at least one request/],
  ];
  for (const [requests, reason] of refusals) {
    assert.throws(() => disposeFollowups(root, requests), reason);
    assert.deepEqual(readFileSync(register), original, String(reason));
    assert.ok(!existsSync(`${register}.lock`), "the lock is released");
  }
  write(root, "docs/control/local/refused.json", json(refusals[0][0]));
  await assert.rejects(
    planMain(["followups", "--apply", "docs/control/local/refused.json"], root),
    /request index 1; nothing was written/,
  );
  assert.deepEqual(readFileSync(register), original);
  // A batch is bound to the revision its planner read, like a single request.
  disposeFollowups(root, [request(first, "deferred")]);
  assert.throws(
    () => disposeFollowups(root, [request(second, "deferred")]),
    /stale register revision or request shape; reread follow-ups at register revision [a-f0-9]{64} \(request index 0; /,
  );
});

test("follow-up identities survive independent discovery order in sibling worktrees", (t) => {
  const first = repo(t),
    second = repo(t);
  const path = "docs/product/ideas.md";
  write(first, path, "## Candidate — First\nFirst source.\n");
  write(second, path, "## Candidate — Second\nSecond source.\n");
  const a = syncFollowups(first).entries[0],
    b = syncFollowups(second).entries[0];
  assert.notEqual(a.id, b.id);
  const both =
    "## Candidate — First\nFirst source.\n\n## Candidate — Second\nSecond source.\n";
  write(first, path, both);
  write(second, path, both);
  const identities = (root) =>
    syncFollowups(root)
      .entries.map((entry) => [entry.key, entry.id])
      .sort();
  assert.deepEqual(identities(first), identities(second));
});

test("Node-only staged builds keep installed hooks executable throughout publication", async (t) => {
  const root = repo(t, { runtime: true });
  for (const name of [
    "compiler",
    "kernel",
    "skeleton",
    "console",
    "browser-evidence",
  ]) {
    for (const dir of ["src", "test"])
      if (existsSync(join(source, `packages/${name}/${dir}`)))
        cpSync(
          join(source, `packages/${name}/${dir}`),
          join(root, `packages/${name}/${dir}`),
          { recursive: true },
        );
    for (const file of ["package.json", "tsconfig.json"])
      cpSync(
        join(source, `packages/${name}/${file}`),
        join(root, `packages/${name}/${file}`),
      );
  }
  cpSync(join(source, "tsconfig.json"), join(root, "tsconfig.json"));
  mkdirSync(join(root, "scripts"), { recursive: true });
  for (const dependency of readdirSync(join(source, "node_modules")))
    if (![".bin", "@dotln", "typescript"].includes(dependency))
      symlinkSync(
        join(source, "node_modules", dependency),
        join(root, "node_modules", dependency),
      );
  emitHarness(root);
  const payload = input(root, "PreToolUse", "atomic", {
    tool_name: "Read",
    tool_input: { file_path: join(root, "own.txt") },
  });
  const probe = () => {
    const run = spawnSync(
      process.execPath,
      [join(root, ".claude/hooks/permissions.mjs")],
      {
        cwd: root,
        input: JSON.stringify(payload),
        encoding: "utf8",
        timeout: 10000,
      },
    );
    assert.equal(run.status, 0, run.stderr);
    const response = JSON.parse(run.stdout);
    assert.ok(
      response.hookSpecificOutput?.permissionDecision !== "deny",
      JSON.stringify(response),
    );
  };
  const progress = join(root, ".runtime/hook-observations.jsonl"),
    stop = join(root, ".runtime/stop-probe");
  const child = spawn(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      `import{spawnSync}from'node:child_process';import{appendFileSync,existsSync}from'node:fs';while(!existsSync(process.argv[2])){const r=spawnSync(process.execPath,[process.argv[3]],{cwd:process.argv[4],input:process.argv[5],encoding:'utf8'});appendFileSync(process.argv[1],JSON.stringify({status:r.status,out:r.stdout})+'\\n');}`,
      progress,
      stop,
      join(root, ".claude/hooks/permissions.mjs"),
      root,
      JSON.stringify(payload),
    ],
    { stdio: "ignore" },
  );
  const complete = new Promise((done, fail) => {
    child.on("error", fail);
    child.on("exit", (code) =>
      code ? fail(new Error(`probe exited ${code}`)) : done(),
    );
  });
  const stages = [];
  const priorPath = process.env.PATH;
  try {
    // Compilation invokes the absolute Node executable and TypeScript module;
    // no Python, shell, compiler or other PATH prerequisite can satisfy this run.
    process.env.PATH = "/var/empty";
    atomicBuild(root, (stage) => {
      stages.push(stage);
      process.env.PATH = priorPath;
      probe();
      process.env.PATH = "/var/empty";
    });
  } finally {
    process.env.PATH = priorPath;
    writeFileSync(stop, "stop");
  }
  await complete;
  // The build marks the declared bin target executable, as npm's bin links
  // would, so the runtime inventory does not change between the two.
  const skeletonBin = JSON.parse(
    readFileSync(join(root, "packages/skeleton/package.json"), "utf8"),
  ).bin;
  for (const target of Object.values(skeletonBin))
    assert.notEqual(
      statSync(join(root, "packages/skeleton", target)).mode & 0o111,
      0,
      target,
    );
  const observations = readFileSync(progress, "utf8")
    .trim()
    .split("\n")
    .map(JSON.parse);
  assert.ok(observations.length > 1);
  assert.ok(
    observations.every(
      (row) =>
        row.status === 0 &&
        JSON.parse(row.out).hookSpecificOutput?.permissionDecision !== "deny",
    ),
  );
  assert.deepEqual(stages, [
    "building",
    ...[
      "browser-evidence",
      "compiler",
      "console",
      "kernel",
      "skeleton",
    ].flatMap((name) => [`before:${name}`, `after:${name}`]),
  ]);
  probe();
});

test("dist publication replaces whole files, removes stale outputs and refuses symlinks", (t) => {
  const root = repo(t);
  const staging = join(root, "staging"),
    destination = join(root, "dist");
  write(root, "staging/src/main.js", "new complete module\n");
  write(root, "dist/src/main.js", "old complete module\n");
  write(root, "dist/src/stale.js", "stale\n");
  const observations = [];
  publishBuildTree(staging, destination, (stage) =>
    observations.push([
      stage,
      readFileSync(join(destination, "src/main.js"), "utf8"),
    ]),
  );
  assert.deepEqual(observations, [
    ["before", "old complete module\n"],
    ["after", "new complete module\n"],
  ]);
  assert.equal(existsSync(join(destination, "src/stale.js")), false);
  write(root, "staging/src/main.js", "later complete module\n");
  symlinkSync(join(root, "own.txt"), join(destination, "escape.js"));
  assert.throws(() => publishBuildTree(staging, destination), /symlink/);
  assert.equal(
    readFileSync(join(destination, "src/main.js"), "utf8"),
    "new complete module\n",
  );
});

test("strict token collectors reject unavailable sources while usage observations can record unknown counters", async (t) => {
  const root = repo(t);
  const codexDirectory = join(root, ".runtime/codex"),
    claudeDirectory = join(root, ".runtime/claude");
  const since = "2026-09-11T10:00:30Z";
  const codex = (id, cwd = root) => [
    {
      type: "session_meta",
      timestamp: "2026-09-11T10:00:00Z",
      payload: { id, cwd },
    },
    {
      type: "event_msg",
      timestamp: "2026-09-11T10:00:00Z",
      payload: {
        type: "token_count",
        info: {
          total_token_usage: {
            input_tokens: 100,
            cached_input_tokens: 80,
            output_tokens: 10,
            total_tokens: 110,
          },
        },
      },
    },
    {
      type: "event_msg",
      timestamp: "2026-09-11T10:01:00Z",
      payload: {
        type: "token_count",
        info: {
          total_token_usage: {
            input_tokens: 500,
            cached_input_tokens: 380,
            output_tokens: 30,
            total_tokens: 530,
          },
        },
      },
    },
  ];
  const put = (path, rows) =>
    write(root, path, rows.map(JSON.stringify).join("\n") + "\n");
  put(".runtime/codex/current-codex.jsonl", codex("current-codex"));
  put(".runtime/codex/earlier-codex.jsonl", codex("earlier-codex"));
  const options = {
    codexDirectory,
    claudeDirectory,
    since,
    env: {},
    sessionKey: usageSessionKey("current-codex"),
  };
  const observed = collectSessionUsage(root, options);
  assert.equal(observed.usage.totalTokens, 420);
  assert.equal(observed.usage.cachedInputTokens, 300);
  assert.equal(observed.scope, "dispatch");
  assert.equal(observed.source, "codex-transcript-counter");
  assert.throws(
    () =>
      collectSessionUsage(root, {
        ...options,
        transcriptPath: join(codexDirectory, "earlier-codex.jsonl"),
      }),
    /exactly one transcript/,
  );
  assert.throws(
    () =>
      collectSessionUsage(root, { ...options, since: "2026-09-11T10:02:00Z" }),
    /Token measurement required/,
  );
  assert.throws(
    () => collectSessionUsage(root, { ...options, sessionKey: undefined }),
    /session identity/,
  );
  put(
    ".runtime/codex/current-codex.jsonl",
    codex("current-codex", dirname(root)),
  );
  assert.throws(
    () => collectSessionUsage(root, options),
    /exactly one transcript/,
  );
  put(".runtime/codex/current-codex.jsonl", codex("current-codex").slice(0, 1));
  assert.throws(
    () => collectSessionUsage(root, options),
    /Token measurement required/,
  );
  const unknown = usageObservation([]);
  assert.throws(
    () => requireMeasuredUsage(unknown),
    /Token measurement required/,
  );
  recordUsageObservation(root, {
    workOrder: "WO-999",
    role: "executor",
    startedAt: since,
    sessionKey: usageSessionKey("current-claude"),
    observation: unknown,
  });
  const unknownRow = JSON.parse(
    readFileSync(
      join(root, "docs/control/local/process/usage.jsonl"),
      "utf8",
    ).trim(),
  );
  assert.equal(unknownRow.observation.source, "unavailable");
  assert.equal(unknownRow.observation.usage.totalTokens, null);

  const message = (id, output, timestamp = "2026-09-11T10:01:00Z") => ({
    type: "assistant",
    timestamp,
    cwd: root,
    sessionId: "current-claude",
    message: {
      id,
      content: [{ type: "text", text: "PRIVATE_TRANSCRIPT_TEXT" }],
      usage: {
        input_tokens: 10,
        output_tokens: output,
        cache_read_input_tokens: 30,
        cache_creation_input_tokens: 5,
      },
    },
  });
  put(".runtime/claude/current-claude.jsonl", [
    message("old-message", 200, "2026-09-11T10:00:00Z"),
    message("same-message", 1),
    message("same-message", 2),
    message("second-message", 3),
  ]);
  const claude = collectSessionUsage(root, {
    ...options,
    sessionKey: usageSessionKey("current-claude"),
  });
  assert.equal(claude.usage.totalTokens, 95);
  assert.equal(claude.usage.inputTokens, 20);
  assert.equal(claude.usage.cachedInputTokens, 60);
  assert.equal(claude.usage.cacheWriteInputTokens, 10);
  assert.equal(claude.source, "claude-transcript-message-usage");
  assert.ok(!JSON.stringify(claude).includes("PRIVATE_TRANSCRIPT_TEXT"));
  assert.ok(!JSON.stringify(claude).includes("current-claude"));
  for (const total of [
    claude,
    { ...claude, usage: { ...claude.usage, totalTokens: 100 } },
  ])
    recordUsageObservation(root, {
      workOrder: "WO-999",
      role: "executor",
      startedAt: since,
      sessionKey: usageSessionKey("current-claude"),
      observation: total,
    });
  const order = (await collectMeta(root)).orders.find(
    (row) => row.workOrder === "WO-999",
  );
  assert.equal(
    order.usage.length,
    2,
    "unknown and measured source observations remain visible",
  );
  assert.equal(
    order.usage.filter((row) => row.observation.source === "unavailable")
      .length,
    1,
  );
  assert.equal(order.metrics.tokens, 100);
  assert.ok(
    !JSON.stringify(order.usage).includes(usageSessionKey("current-claude")),
  );
});

test("conversation-only questions and scope additions preserve the running lifecycle session", async (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  const policy = config(root, "session");
  await evaluateHarnessHook(
    policy,
    input(root, "UserPromptSubmit", "side-question", {
      prompt: "resume: next",
    }),
    root,
    feedbackBoundary,
  );
  const before = state(root, "side-question");
  for (const prompt of [
    "conversation only: why is this check needed?",
    "scope expand: add the stated check",
  ])
    await evaluateHarnessHook(
      policy,
      input(root, "UserPromptSubmit", "side-question", { prompt }),
      root,
      feedbackBoundary,
    );
  const after = state(root, "side-question");
  for (const key of [
    "role",
    "workOrder",
    "expectedEvent",
    "startedAt",
    "startingEventCount",
  ])
    assert.equal(after[key], before[key], key);
  assert.equal(after.role, "executor");
  const transcript = join(root, ".runtime/side-question.jsonl");
  write(
    root,
    ".runtime/side-question.jsonl",
    JSON.stringify({
      type: "assistant",
      timestamp: new Date().toISOString(),
      cwd: root,
      sessionId: "side-question",
      message: {
        id: "message-one",
        usage: {
          input_tokens: 10,
          output_tokens: 5,
          cache_read_input_tokens: 20,
          cache_creation_input_tokens: 30,
        },
      },
    }) + "\n",
  );
  await evaluateHarnessHook(
    config(root, "finish"),
    input(root, "Stop", "side-question", { transcript_path: transcript }),
    root,
    feedbackBoundary,
  );
  const rows = readFileSync(
    join(root, "docs/control/local/process/usage.jsonl"),
    "utf8",
  )
    .trim()
    .split("\n")
    .map(JSON.parse);
  assert.equal(rows.at(-1).observation.usage.totalTokens, 65);
  assert.equal(
    rows.at(-1).observation.source,
    "claude-transcript-message-usage",
  );
});

test("bare executor next/fix project installed defaults and completion advises about unfinished adjacent work", async (t) => {
  const root = repo(t, { runtime: true });
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt lifecycle CLI",
  );
  installBeaconFixture(root);
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — fixture\n\n**Model:** any capable model.\n**Effort:** executor any; verifier any; reviewer any.\n\n<!-- dotln-dependencies:start -->\n[]\n<!-- dotln-dependencies:end -->\n",
  );
  const call = (...args) =>
    spawnSync(process.execPath, [join(root, "scripts/resume.mjs"), ...args], {
      cwd: root,
      encoding: "utf8",
    });
  emitHarness(root);
  const next = call("next");
  assert.equal(next.status, 0, next.stderr);
  assert.match(next.stdout, /Adjacent Repair is equipped/);
  assert.match(next.stdout, /Intent to Act is equipped.*'I intend to'/);
  // Experiment guidance belongs at a real fork, not at every dispatch.
  assert.doesNotMatch(next.stdout, /Tinkerer — Economy is equipped/);
  assert.doesNotMatch(next.stdout, /\*\*Experiment:/);
  const orderPath = join(root, "docs/work-orders/WO-999-fixture.md");
  writeFileSync(
    orderPath,
    readFileSync(orderPath, "utf8").replace(
      "\n\n<!-- dotln-dependencies",
      "\n**Experiment:** Compare the two fixture alternatives.\n\n<!-- dotln-dependencies",
    ),
  );
  assert.match(
    call("briefing").stdout,
    /\*\*Experiment:\*\* Compare the two fixture alternatives\./,
  );
  assert.match(
    call("briefing").stdout,
    /Tinkerer — Economy is equipped for this declared experiment/,
  );

  assert.match(next.stdout, /running none; next none/);
  const before = snapshot(root);
  const status = call("status", "--json");
  assert.equal(status.status, 0, status.stderr);
  assert.doesNotMatch(status.stdout, /Executor entry duties/);
  assert.deepEqual(snapshot(root), before, "status remains read-only");
  emitHarness(root, {
    supports: {
      "adjacent-repair": false,
      "communication-intent": false,
      "tinkerer-economy": false,
    },
  });
  const off = call("next");
  assert.equal(off.status, 0, off.stderr);
  assert.doesNotMatch(
    off.stdout,
    /Adjacent Repair is equipped|Intent to Act is equipped|Tinkerer — Economy is equipped/,
  );
  assert.match(off.stdout, /Follow-up Queue is equipped/);
  emitHarness(root);
  const apply = (action) =>
    applyAdjacentCommand(root, "WO-999", {
      expectedRevision: readAdjacentQueue(root, "WO-999").revision,
      actor: "executor",
      action,
    });
  const item = apply({
    kind: "queue",
    item: {
      summary: "Bounded adjacent fixture",
      cause: "Observed defect",
      fix: "Correct named behavior",
      paths: ["own.txt"],
      checks: ["fixture check"],
      priority: 0,
    },
  }).items[0];
  assert.match(
    call("next").stdout,
    /next adjacent-0001: Bounded adjacent fixture/,
  );
  const segment = "docs/control/orders/WO-999.jsonl";
  const events = [
    { type: "ImplementationReady" },
    {
      type: "VerificationRequested",
      verificationId: "VER-001",
      reportPath: "docs/verifications/WO-999/VER-001.md",
    },
    {
      type: "VerificationCompleted",
      verificationId: "VER-001",
      reportPath: "docs/verifications/WO-999/VER-001.md",
      verdict: "fail",
    },
  ].map((event) => ({
    schemaVersion: 1,
    workOrderId: "WO-999",
    recordedAt: "2026-09-09T00:01:00.000Z",
    ...event,
  }));
  write(
    root,
    segment,
    readFileSync(join(root, segment), "utf8") +
      events.map(JSON.stringify).join("\n") +
      "\n",
  );
  const fix = call("fix");
  assert.equal(fix.status, 0, fix.stderr);
  assert.match(fix.stdout, /Repair .*Adjacent Repair is equipped/s);
  assert.match(fix.stdout, /Intent to Act is equipped/);
  assert.match(fix.stdout, /next adjacent-0001: Bounded adjacent fixture/);
  for (const action of ["implementation-ready", "repair-complete"]) {
    const result = await requireLifecycleEvidence(
      root,
      action,
      undefined,
      "WO-999",
    );
    assert.ok(
      result.advisories.some((message) =>
        /unresolved adjacent work.*queued/.test(message),
      ),
    );
  }
  apply({
    kind: "announce",
    itemId: item.id,
    itemRevision: 1,
    level: "intent",
    statement: "I intend to fix the bounded fixture next.",
  });
  apply({
    kind: "check-in",
    channel: "message-boundary",
    observation: "Synthetic actor-attested steering boundary",
  });
  apply({ kind: "start", itemId: item.id, itemRevision: 1 });
  assert.throws(
    () => requirePlanningHandoffs(root, "WO-999"),
    /unresolved adjacent work.*running/,
  );
  apply({
    kind: "dispose",
    itemId: item.id,
    itemRevision: 1,
    status: "known-issue",
    reason: "Explicit fixture disposition",
    target: null,
  });
  assert.deepEqual(requirePlanningHandoffs(root, "WO-999"), []);
});

test("WO-149 a Codex lifecycle dispatch begins one measurable session and preserves it on repeat", async (t) => {
  const root = repo(t, { runtime: true });
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt lifecycle CLI",
  );
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt harness CLI",
  );
  installBeaconFixture(root);
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — fixture\n\n**Model:** any capable model.\n**Effort:** executor any; verifier any; reviewer any.\n\n<!-- dotln-dependencies:start -->\n[]\n<!-- dotln-dependencies:end -->\n",
  );
  const thread = "00000000-0000-0000-0000-000000000149";
  const codexHome = join(root, ".runtime/codex-home");
  const observedAt = "2030-01-01T00:00:02.000Z";
  write(
    root,
    `.runtime/codex-home/sessions/${thread}.jsonl`,
    [
      {
        type: "session_meta",
        timestamp: "2030-01-01T00:00:00.000Z",
        payload: { id: thread, cwd: root, cli_version: "0.155.1" },
      },
      {
        type: "turn_context",
        timestamp: "2030-01-01T00:00:01.000Z",
        payload: { model: "fixture-model", effort: "xhigh", cwd: root },
      },
      {
        type: "event_msg",
        timestamp: observedAt,
        payload: {
          type: "token_count",
          info: {
            total_token_usage: {
              input_tokens: 11,
              cached_input_tokens: 7,
              output_tokens: 5,
              total_tokens: 16,
            },
          },
        },
      },
    ]
      .map(JSON.stringify)
      .join("\n") + "\n",
  );
  const env = {
    ...process.env,
    CODEX_HOME: codexHome,
    CODEX_THREAD_ID: thread,
    COPILOT_AGENT_SESSION_ID: "",
  };
  const call = (dispatchEnv = env) =>
    spawnSync(process.execPath, [join(root, "scripts/resume.mjs"), "next"], {
      cwd: root,
      encoding: "utf8",
      env: dispatchEnv,
    });
  const key = usageSessionKey(thread);
  const path = join(root, `docs/control/local/harness/${key}.json`);
  const before = Date.now();
  const first = call();
  const after = Date.now();
  assert.equal(first.status, 0, first.stderr);
  const firstBytes = readFileSync(path, "utf8");
  const session = JSON.parse(firstBytes);
  assert.equal(session.role, "executor");
  assert.equal(session.workOrder, "WO-999");
  assert.equal(session.expectedEvent, "ImplementationReady");
  assert.deepEqual(session.authoredPaths, []);
  assert.ok(Date.parse(session.startedAt) >= before);
  assert.ok(Date.parse(session.startedAt) <= after);

  const second = call();
  assert.equal(second.status, 0, second.stderr);
  assert.equal(readFileSync(path, "utf8"), firstBytes);

  const prior = {
    CODEX_HOME: process.env.CODEX_HOME,
    CODEX_THREAD_ID: process.env.CODEX_THREAD_ID,
  };
  process.env.CODEX_HOME = codexHome;
  process.env.CODEX_THREAD_ID = thread;
  let usage;
  try {
    usage = measureHarnessUsage(root, thread);
  } finally {
    for (const [name, value] of Object.entries(prior)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
  assert.equal(usage.usage.totalTokens, 16);
  assert.equal(usage.source, "codex-transcript-counter");
  assert.equal(usage.observedAt, observedAt);
  const { COST_LINE_PREFIX, judgeCostLine } =
    await import("./lib/receipt-cost.mjs");
  assert.equal(
    judgeCostLine(
      `# Fixture\n\n${COST_LINE_PREFIX} entry ${usage.usage.totalTokens} tokens; handoff ${usage.usage.totalTokens} tokens; source ${usage.source}\n`,
    ),
    null,
  );

  const recordsBefore = readdirSync(
    join(root, "docs/control/local/harness"),
  ).filter((name) => /^[a-f0-9]{64}\.json$/.test(name));
  const withoutThread = call({
    ...env,
    CODEX_THREAD_ID: "",
  });
  assert.equal(withoutThread.status, 0, withoutThread.stderr);
  const noSession = spawnSync(
    process.execPath,
    [join(root, "scripts/harness.mjs"), "usage", "absent-session"],
    { cwd: root, encoding: "utf8", env: { ...env, CODEX_THREAD_ID: "" } },
  );
  assert.equal(noSession.status, 0, noSession.stderr);
  assert.match(noSession.stderr, /unknown; cause no-session/);
  const unknown = JSON.parse(noSession.stdout);
  assert.equal(unknown.source, "unavailable");
  assert.equal(unknown.cause, "no-session");
  assert.equal(unknown.usage.totalTokens, null);
  assert.deepEqual(
    readdirSync(join(root, "docs/control/local/harness")).filter((name) =>
      /^[a-f0-9]{64}\.json$/.test(name),
    ),
    recordsBefore,
  );
  assert.equal(
    judgeCostLine(
      `# Fixture\n\n${COST_LINE_PREFIX} unknown; cause ${unknown.cause}\n`,
    ),
    null,
  );
});

test("WO-166 an unbuilt Codex dispatch refuses before lifecycle writes and names the missing reservation runtime", (t) => {
  const root = repo(t);
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt lifecycle CLI",
  );
  installBeaconFixture(root);
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — fixture\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n",
  );
  const dispatch = (thread) =>
    spawnSync(process.execPath, [join(root, "scripts/resume.mjs"), "next"], {
      cwd: root,
      encoding: "utf8",
      env: {
        ...process.env,
        CODEX_THREAD_ID: thread,
        COPILOT_AGENT_SESSION_ID: "",
      },
    });
  const segment = join(root, "docs/control/orders/WO-999.jsonl");
  const before = readFileSync(segment, "utf8");
  const result = dispatch("unbuilt-codex-fixture");
  assert.equal(result.status, 1, result.stderr);
  assert.match(
    result.stderr,
    /Codex writer reservation unavailable.*runtime is not built.*npm run build/,
  );
  assert.equal(readFileSync(segment, "utf8"), before);
  assert.equal(existsSync(statePath(root, "unbuilt-codex-fixture")), false);
  const withoutThread = dispatch("");
  assert.equal(withoutThread.status, 0, withoutThread.stderr);
  assert.doesNotMatch(withoutThread.stderr, /Codex session entry unavailable/);
});

test("WO-168 a Codex dispatch against a built runtime without the reservation entry point refuses before any event and names bootstrap", (t) => {
  const root = repo(t);
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt lifecycle CLI",
  );
  installBeaconFixture(root);
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — fixture\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n",
  );
  // A runtime built before WO-166: the module loads and lacks the export.
  write(
    root,
    "packages/skeleton/dist/src/harness-host.js",
    "export const beginHarnessSessionOnce = () => null;\n",
  );
  const dispatch = (thread) =>
    spawnSync(process.execPath, [join(root, "scripts/resume.mjs"), "next"], {
      cwd: root,
      encoding: "utf8",
      env: {
        ...process.env,
        CODEX_THREAD_ID: thread,
        COPILOT_AGENT_SESSION_ID: "",
      },
    });
  const segment = join(root, "docs/control/orders/WO-999.jsonl");
  const before = readFileSync(segment, "utf8");
  const result = dispatch("stale-codex-fixture");
  assert.equal(result.status, 1, result.stdout);
  assert.match(
    result.stderr,
    /Codex writer reservation unavailable; the built harness runtime lacks reserveCodexDispatchWriter\. Run node scripts\/bootstrap\.mjs before retrying this dispatch\./,
  );
  assert.doesNotMatch(result.stderr, /is not a function/);
  assert.equal(readFileSync(segment, "utf8"), before);
  assert.equal(existsSync(statePath(root, "stale-codex-fixture")), false);
  assert.equal(
    existsSync(join(root, "docs/control/local/harness/writer")),
    false,
  );
  const withoutThread = dispatch("");
  assert.equal(withoutThread.status, 0, withoutThread.stderr);
});

test("WO-153 a Codex dispatch whose session entry fails names the cause and still delivers its briefing", async (t) => {
  const root = repo(t, { runtime: true });
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt harness CLI",
  );
  const resume = readFileSync(join(source, "scripts/resume.mjs"), "utf8");
  const table = /const codexDispatchRoles = \{[^}]*\};/;
  assert.equal(resume.match(table)?.[0].match(/: "[a-z-]+"/g)?.length, 5);
  const failures = [
    {
      // The host refuses a role outside its list before writing a record;
      // inject one through the copied dispatch table.
      script: resume.replace(table, (block) =>
        block.replace(/: "[a-z-]+"/g, ': "fixture-invalid-role"'),
      ),
      prepare: () => {},
      advisory:
        /^DotLn advisory: Codex session entry failed \(Invalid harness session\); process cost remains unknown; cause no-session\.$/m,
    },
    {
      // A partial begin: the host writes the session record, then refuses an
      // observation log that is not a regular file.
      script: resume,
      prepare: (thread) => {
        // Fail session observation after successful writer admission. A
        // journal broken before the reservation refuses the dispatch itself
        // and releases the reservation it placed (the WO-168 case below).
        reserveCodexDispatchWriter(root, thread);
        rmSync(statePath(root, thread).replace(/\.json$/, ".jsonl"));
        mkdirSync(statePath(root, thread).replace(/\.json$/, ".jsonl"), {
          recursive: true,
        });
      },
      advisory:
        /^DotLn advisory: Codex session entry failed \(Host observation log is not a regular file\); process cost remains unknown; cause no-session\.$/m,
    },
  ];
  installBeaconFixture(root);
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — fixture\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n\n<!-- dotln-dependencies:start -->\n[]\n<!-- dotln-dependencies:end -->\n",
  );
  const segment = "docs/control/orders/WO-999.jsonl";
  const activated = readFileSync(join(root, segment), "utf8");
  const events = (...rows) =>
    rows
      .map(
        (event) =>
          JSON.stringify({
            schemaVersion: 1,
            workOrderId: "WO-999",
            recordedAt: "2026-09-09T00:01:00.000Z",
            ...event,
          }) + "\n",
      )
      .join("");
  const ready = { type: "ImplementationReady" };
  const requested = {
    type: "VerificationRequested",
    verificationId: "VER-001",
    reportPath: "docs/verifications/WO-999/VER-001.md",
  };
  const verified = (verdict) => ({
    type: "VerificationCompleted",
    verificationId: "VER-001",
    reportPath: "docs/verifications/WO-999/VER-001.md",
    verdict,
  });
  const reviewed = [
    {
      type: "FinalReviewRequested",
      finalReviewId: "FINAL-001",
      throughVerificationId: "VER-001",
      reportPath: "docs/final-reviews/WO-999/FINAL-001.md",
    },
    {
      type: "FinalReviewCompleted",
      finalReviewId: "FINAL-001",
      verdict: "pass",
    },
  ];
  const cases = [
    {
      action: "next",
      seed: "",
      briefing: /^Execute docs\/work-orders\/WO-999-fixture\.md\.$/m,
      transition: null,
    },
    {
      action: "verify",
      seed: events(ready),
      briefing:
        /Verify docs\/work-orders\/WO-999-fixture\.md; write the immutable report to (\S+\/VER-001\.md)\./,
      transition: "VerificationRequested",
    },
    {
      action: "fix",
      seed: events(ready, requested, verified("fail")),
      briefing:
        /Repair docs\/work-orders\/WO-999-fixture\.md using docs\/verifications\/WO-999\/VER-001\.md; read both artifacts\./,
      transition: "RepairRequested",
    },
    {
      action: "final-review",
      seed: events(ready, requested, verified("pass")),
      briefing:
        /Final-review docs\/work-orders\/WO-999-fixture\.md, the complete verification sequence, and ideation receipt; write (\S+\/FINAL-001\.md)\./,
      transition: "FinalReviewRequested",
    },
    {
      action: "release-close",
      seed: events(ready, requested, verified("pass"), ...reviewed),
      briefing: /After the operator merges the PR, .* close WO-999 --publish\./,
      transition: null,
    },
  ];
  const codexHome = join(root, ".runtime/codex-home");
  mkdirSync(join(codexHome, "sessions"), { recursive: true });
  const env = {
    ...process.env,
    CODEX_HOME: codexHome,
    COPILOT_AGENT_SESSION_ID: "",
  };
  const run = (script, args, thread) =>
    spawnSync(process.execPath, [join(root, script), ...args], {
      cwd: root,
      encoding: "utf8",
      env: { ...env, CODEX_THREAD_ID: thread },
    });
  const { COST_LINE_PREFIX, judgeCostLine } =
    await import("./lib/receipt-cost.mjs");
  for (const [kind, failure] of failures.entries()) {
    write(root, "scripts/resume.mjs", failure.script);
    for (const { action, seed, briefing, transition } of cases) {
      write(root, segment, activated + seed);
      const thread = `wo153-${kind}-${action}`;
      failure.prepare(thread);
      const result = run("scripts/resume.mjs", [action], thread);
      assert.equal(result.status, 0, `${action}: ${result.stderr}`);
      const printed = result.stdout.match(briefing);
      assert.ok(printed, `${action} briefing:\n${result.stdout}`);
      assert.match(result.stderr, failure.advisory);
      const log = readFileSync(join(root, segment), "utf8");
      assert.ok(log.startsWith(activated + seed), `${action} kept its log`);
      const appended = log
        .slice((activated + seed).length)
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line));
      assert.deepEqual(
        appended.map((event) => event.type),
        transition ? [transition] : [],
      );
      if (printed[1]) assert.equal(printed[1], appended[0].reportPath);
      assert.equal(existsSync(statePath(root, thread)), false);
      const usage = run("scripts/harness.mjs", ["usage", thread], "");
      assert.equal(usage.status, 0, usage.stderr);
      assert.match(usage.stderr, /unknown; cause no-session/);
      const observed = JSON.parse(usage.stdout);
      assert.equal(observed.cause, "no-session");
      assert.equal(observed.usage.totalTokens, null);
      assert.equal(
        judgeCostLine(
          `# Fixture\n\n${COST_LINE_PREFIX} unknown; cause ${observed.cause}\n`,
        ),
        null,
      );
      if (action === "next") {
        // A repeat finds no session to treat as begun and names the failure again.
        const repeat = run("scripts/resume.mjs", [action], thread);
        assert.equal(repeat.status, 0, repeat.stderr);
        assert.match(repeat.stderr, failure.advisory);
        assert.equal(existsSync(statePath(root, thread)), false);
      }
      releaseHarnessWriter(root, input(root, "Stop", thread));
      assert.equal(harnessWriterView(root).reserved, false);
    }
  }
  // With the obstruction gone, the withdrawn entry begins on the next dispatch.
  const partial = statePath(root, "wo153-1-next");
  rmSync(partial.replace(/\.json$/, ".jsonl"), { recursive: true });
  write(root, segment, activated);
  const retried = run("scripts/resume.mjs", ["next"], "wo153-1-next");
  assert.equal(retried.status, 0, retried.stderr);
  assert.doesNotMatch(retried.stderr, /Codex session entry/);
  assert.equal(JSON.parse(readFileSync(partial, "utf8")).role, "executor");
  releaseHarnessWriter(root, input(root, "Stop", "wo153-1-next"));

  // The real table: a successful begin and its repeat stay silent, and a
  // dispatch without a thread identity writes nothing.
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt lifecycle CLI",
  );
  write(root, segment, activated);
  const records = () =>
    readdirSync(join(root, "docs/control/local/harness")).filter((name) =>
      /^[a-f0-9]{64}\.json$/.test(name),
    );
  const begun = run("scripts/resume.mjs", ["next"], "wo153-valid");
  assert.equal(begun.status, 0, begun.stderr);
  assert.doesNotMatch(begun.stderr, /Codex session entry/);
  const bytes = readFileSync(statePath(root, "wo153-valid"), "utf8");
  assert.equal(JSON.parse(bytes).role, "executor");
  const repeat = run("scripts/resume.mjs", ["next"], "wo153-valid");
  assert.equal(repeat.status, 0, repeat.stderr);
  assert.doesNotMatch(repeat.stderr, /Codex session entry/);
  assert.equal(readFileSync(statePath(root, "wo153-valid"), "utf8"), bytes);
  const before = records();
  const threadless = run("scripts/resume.mjs", ["next"], "");
  assert.equal(threadless.status, 0, threadless.stderr);
  assert.doesNotMatch(threadless.stderr, /Codex session entry/);
  assert.deepEqual(records(), before);
});

test("WO-168 a Codex dispatch refused after placing its reservation releases it, and a second session is then admitted", (t) => {
  const root = repo(t, { runtime: true });
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt lifecycle CLI",
  );
  installBeaconFixture(root);
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — fixture\n\n**Model:** any.\n**Effort:** executor any; verifier any; reviewer any.\n\n<!-- dotln-dependencies:start -->\n[]\n<!-- dotln-dependencies:end -->\n",
  );
  const codexHome = join(root, ".runtime/codex-home");
  mkdirSync(join(codexHome, "sessions"), { recursive: true });
  const run = (script, args, thread) =>
    spawnSync(process.execPath, [join(root, script), ...args], {
      cwd: root,
      encoding: "utf8",
      env: {
        ...process.env,
        CODEX_HOME: codexHome,
        COPILOT_AGENT_SESSION_ID: "",
        CODEX_THREAD_ID: thread,
      },
    });
  const shown = () => {
    const view = run("scripts/harness.mjs", ["writer", "--show"], "");
    assert.equal(view.status, 0, view.stderr);
    return JSON.parse(view.stdout);
  };
  const segment = join(root, "docs/control/orders/WO-999.jsonl");
  const activated = readFileSync(segment, "utf8");
  const ready =
    JSON.stringify({
      schemaVersion: 1,
      workOrderId: "WO-999",
      recordedAt: "2026-09-09T00:01:00.000Z",
      type: "ImplementationReady",
    }) + "\n";
  const broken = "wo168-broken-log";
  // The observation log is broken before any reservation exists (WO-166-D014).
  mkdirSync(statePath(root, broken).replace(/\.json$/, ".jsonl"), {
    recursive: true,
  });
  for (const [action, seed] of [
    ["next", ""],
    ["verify", ready],
  ]) {
    write(root, "docs/control/orders/WO-999.jsonl", activated + seed);
    const refused = run("scripts/resume.mjs", [action], broken);
    assert.equal(refused.status, 1, `${action}: ${refused.stdout}`);
    assert.match(refused.stderr, /Host observation log is not a regular file/);
    assert.equal(readFileSync(segment, "utf8"), activated + seed, action);
    assert.deepEqual(
      shown(),
      { contract: "harness-writer-v1", reserved: false },
      action,
    );
  }
  assert.deepEqual(
    readFileSync(
      join(root, "docs/control/local/harness/writer-events.jsonl"),
      "utf8",
    )
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line).event),
    ["acquired", "released", "acquired", "released"],
  );
  write(root, "docs/control/orders/WO-999.jsonl", activated);
  const second = "wo168-second-session";
  const admitted = run("scripts/resume.mjs", ["next"], second);
  assert.equal(admitted.status, 0, admitted.stderr);
  assert.equal(
    shown().actorId,
    createHash("sha256").update(second).digest("hex"),
  );
  // The refused session is refused again while the second one holds it, and
  // that refusal releases nothing it did not place.
  const foreign = run("scripts/resume.mjs", ["next"], broken);
  assert.equal(foreign.status, 1, foreign.stdout);
  assert.match(foreign.stderr, /reserved by another session/);
  assert.equal(
    shown().actorId,
    createHash("sha256").update(second).digest("hex"),
  );
  releaseHarnessWriter(root, input(root, "Stop", second));
  assert.equal(harnessWriterView(root).reserved, false);

  // A dispatch refused after its reservation by anything before its event
  // releases it too: here the briefing cannot read the order's declaration.
  const events = () =>
    readFileSync(
      join(root, "docs/control/local/harness/writer-events.jsonl"),
      "utf8",
    )
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line).event);
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — fixture\n\n**Effort:** executor any; verifier any; reviewer any.\n",
  );
  const recorded = events().length;
  const undeclared = run("scripts/resume.mjs", ["next"], "wo168-undeclared");
  assert.equal(undeclared.status, 1, undeclared.stdout);
  assert.match(undeclared.stderr, /\*\*Model:\*\*/);
  assert.equal(readFileSync(segment, "utf8"), activated);
  assert.deepEqual(events().slice(recorded), ["acquired", "released"]);
  assert.deepEqual(shown(), { contract: "harness-writer-v1", reserved: false });
});

test("WO-132 caller usage avoids a writer reservation and other main writes reserve normally", async (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  runGit(root, ["branch", "-m", "main"], fixtureGitOptions);
  beginHarnessSession(root, "meter-session", "release-close");
  const policy = config(root, "concurrent-work-requires-worktrees");
  const invoke = (command) =>
    evaluateHarnessHook(
      policy,
      input(root, "PreToolUse", "meter-session", {
        tool_name: "Bash",
        tool_input: { command },
      }),
      root,
      feedbackBoundary,
    );
  const allowed = await invoke("node scripts/harness.mjs usage meter-session");
  assert.notEqual(allowed.hookSpecificOutput?.permissionDecision, "deny");
  assert.equal(
    existsSync(join(root, "docs/control/local/harness/writer")),
    false,
  );
  for (const command of [
    "node scripts/harness.mjs usage other-session",
    "node scripts/harness.mjs usage meter-session && touch own.txt",
    "node scripts/harness.mjs usage meter-session --extra",
  ])
    assert.notEqual(
      (await invoke(command)).hookSpecificOutput?.permissionDecision,
      "deny",
      command,
    );
  assert.equal(harnessWriterView(root).reserved, true);
  const foreign = await evaluateHarnessHook(
    policy,
    input(root, "PreToolUse", "another-main-session", {
      tool_name: "Edit",
      tool_input: { file_path: "own.txt" },
    }),
    root,
    feedbackBoundary,
  );
  assert.equal(foreign.hookSpecificOutput?.permissionDecision, "deny");
});

test("source-reconciled overlapping usage replaces aggregation without deleting observations", async (t) => {
  const root = repo(t);
  const observation = usageObservation(
    [
      {
        type: "result",
        timestamp: "2026-09-11T01:01:00Z",
        usage: {
          input_tokens: 30,
          output_tokens: 10,
          cache_read_input_tokens: 0,
          cache_creation_input_tokens: 0,
        },
      },
    ],
    { since: "2026-09-11T01:00:00Z" },
  );
  const base = { workOrder: "WO-999", role: "executor", observation };
  for (const startedAt of ["2026-09-11T01:00:00Z", "2026-09-11T01:00:02Z"])
    recordUsageObservation(root, { ...base, startedAt });
  const path = join(root, "docs/control/local/process/usage.jsonl");
  const before = readFileSync(path, "utf8");
  const refs = before
    .trim()
    .split("\n")
    .map(JSON.parse)
    .map(usageRecordIdentity);
  const replacement = {
    ...base,
    startedAt: "2026-09-11T01:00:00Z",
    sessionKey: usageSessionKey("source-verified-session"),
    supersedes: refs,
  };
  for (const wrong of [
    { supersedes: ["0".repeat(64)] },
    { role: "verifier" },
    { startedAt: "2026-09-11T01:00:01Z" },
  ])
    assert.throws(
      () => recordUsageObservation(root, { ...replacement, ...wrong }),
      /Usage reconciliation/,
    );
  assert.equal(readFileSync(path, "utf8"), before);
  recordUsageObservation(root, replacement);
  assert.ok(readFileSync(path, "utf8").startsWith(before));
  const order = (await collectMeta(root)).orders.find(
    (row) => row.workOrder === "WO-999",
  );
  assert.equal(order.metrics.tokens, 40);
  assert.equal(order.usage.length, 1);
  assert.equal(order.usage[0].supersedes, undefined);
  assert.equal(order.usage[0].sessionKey, undefined);
});

test("WO-131 operator-control precedes runtime, state, Git, gate and writer checks in every generated hook", (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  const settings = JSON.parse(
    readFileSync(join(root, ".claude/settings.json"), "utf8"),
  );
  const paths = Object.entries(settings.hooks).flatMap(([event, rows]) =>
    rows.flatMap((row) =>
      row.hooks.map((hook) => ({
        event,
        path: join(
          root,
          ".claude/hooks",
          /hooks\/([^"/]+\.mjs)/.exec(hook.command)[1],
        ),
      })),
    ),
  );
  const originals = new Map(
    paths.map(({ path }) => [path, readFileSync(path, "utf8")]),
  );
  const sessionHook = paths.find(
    ({ event }) => event === "UserPromptSubmit",
  ).path;
  const preHook = paths.find(({ event }) => event === "PreToolUse").path;
  const controlLog = join(root, "docs/control/orders/WO-999.jsonl");
  const before = readFileSync(controlLog, "utf8");
  seedHarnessWriter(root, {
    actorId: createHash("sha256").update(`${root}:foreign`).digest("hex"),
    worktree: root,
    owner: { pid: process.pid, source: "parent" },
    reservedAt: new Date().toISOString(),
  });
  const writerBefore = harnessWriterView(root);
  const invoke = (path, event, session, extra = {}) => {
    const run = spawnSync(process.execPath, [path], {
      cwd: root,
      encoding: "utf8",
      timeout: 20_000,
      input: JSON.stringify(
        input(root, event, session, {
          tool_name: "Bash",
          tool_input: { command: "node arbitrary-recovery.mjs" },
          ...extra,
        }),
      ),
    });
    assert.equal(run.status, 0, run.stderr);
    return JSON.parse(run.stdout);
  };
  const accepts = (response) => {
    assert.equal(response.decision, undefined);
    assert.notEqual(response.continue, false);
    assert.notEqual(response.hookSpecificOutput?.permissionDecision, "deny");
    assert.match(response.systemMessage, /operator-control/);
  };
  for (const mode of ["analysis", "operator override"]) {
    const session = `${root}:${mode}`;
    const held = beginGateRun(root, "operator-control fixture gate");
    try {
      // Corruption includes the normal session and journal, not merely an
      // illegal lifecycle phase. Operator control cannot parse either first.
      writeFileSync(statePath(root, session), "{broken");
      writeFileSync(
        statePath(root, session).replace(/\.json$/, ".jsonl"),
        "{broken\n",
      );
      for (const failure of ["healthy-runtime", "missing-runtime", "bad-pin"]) {
        for (const [path, original] of originals)
          writeFileSync(
            path,
            failure === "missing-runtime"
              ? original.replaceAll(
                  "packages/skeleton/dist/src/",
                  "missing-runtime/",
                )
              : failure === "bad-pin"
                ? original.replace(
                    /"hash": "fnv1a64:[^"]+"/,
                    '"hash": "fnv1a64:0000000000000000"',
                  )
                : original,
          );
        accepts(
          invoke(sessionHook, "UserPromptSubmit", session, {
            prompt: `${mode}: explain and repair`,
            cwd: dirname(root),
          }),
        );
        for (const { path, event } of paths) {
          const response = invoke(path, event, session, {
            cwd: dirname(root),
            ...(event === "UserPromptSubmit"
              ? { prompt: "continue the diagnosis" }
              : {}),
          });
          accepts(response);
        }
      }
      assert.equal(
        readFileSync(controlLog, "utf8"),
        before,
        "no lifecycle event invented",
      );
      assert.equal(
        activeGateRuns(root).length,
        1,
        "opening control preserves the existing gate",
      );
      assert.deepEqual(
        harnessWriterView(root),
        writerBefore,
        "opening control preserves the existing writer",
      );
      const other = invoke(preHook, "PreToolUse", session + ":other");
      assert.equal(other.hookSpecificOutput?.permissionDecision, undefined);
      assert.match(other.systemMessage, /pinned runtime unavailable/);
      assert.doesNotMatch(
        other.systemMessage,
        /operator-control/,
        "another session inherits no override",
      );
      writeFileSync(preHook, originals.get(preHook));
      const guarded = invoke(preHook, "PreToolUse", session + ":other");
      assert.equal(
        guarded.hookSpecificOutput?.permissionDecision,
        "deny",
        "a functioning hook retains the live-gate guard",
      );
      accepts(
        invoke(sessionHook, "UserPromptSubmit", session, {
          prompt: `${mode}: off`,
        }),
      );
      const exited = invoke(preHook, "PreToolUse", session);
      assert.equal(exited.hookSpecificOutput?.permissionDecision, undefined);
      assert.match(exited.systemMessage, /session state unreadable/);
      assert.doesNotMatch(
        exited.systemMessage,
        /operator-control/,
        "explicit exit restores ordinary advisory handling",
      );
    } finally {
      held.release();
      for (const [path, original] of originals) writeFileSync(path, original);
    }
  }
});

test("WO-132 generated release-close handoff and preview use the main writer reservation", (t) => {
  const root = repo(t, { runtime: true });
  runGit(root, ["branch", "-m", "main"], fixtureGitOptions);
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt lifecycle CLI",
  );
  installBeaconFixture(root);
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — fixture (v0.2.1)\n\n**Objective:** Synthetic closeout.\n",
  );
  write(
    root,
    "scripts/release.mjs",
    "throw new Error('admission must not execute publication');\n",
  );
  const segment = join(root, "docs/control/orders/WO-999.jsonl");
  const events = [
    { type: "ImplementationReady" },
    {
      type: "VerificationRequested",
      verificationId: "VER-001",
      reportPath: "docs/verifications/WO-999/VER-001.md",
    },
    {
      type: "VerificationCompleted",
      verificationId: "VER-001",
      verdict: "pass",
    },
    {
      type: "FinalReviewRequested",
      finalReviewId: "FINAL-001",
      throughVerificationId: "VER-001",
      reportPath: "docs/final-reviews/WO-999/FINAL-001.md",
    },
    {
      type: "FinalReviewCompleted",
      finalReviewId: "FINAL-001",
      verdict: "pass",
    },
  ];
  writeFileSync(
    segment,
    readFileSync(segment, "utf8") +
      events
        .map((event) =>
          JSON.stringify({ schemaVersion: 1, workOrderId: "WO-999", ...event }),
        )
        .join("\n") +
      "\n",
  );
  emitHarness(root);
  // This fixture drives Claude hooks with its own named session; a host
  // Codex identity must not reserve its preview under a different actor.
  const fixtureEnvironment = {
    ...process.env,
    CODEX_THREAD_ID: "",
    COPILOT_AGENT_SESSION_ID: "",
  };
  const printed = spawnSync(
    process.execPath,
    ["scripts/resume.mjs", "release-close"],
    { cwd: root, encoding: "utf8", env: fixtureEnvironment },
  );
  assert.equal(printed.status, 0, printed.stderr);
  const handoff = printed.stdout.match(
    // The effect sentence follows the helper, in whichever kind the close
    // takes for this fixture (WO-247-D007).
    /from this main checkout: (.+?)\. This (?:narrowly|close)/,
  )[1];
  assert.doesNotMatch(handoff, /^cd /);
  const invoke = (name, event, extra = {}) => {
    const run = spawnSync(process.execPath, [`.claude/hooks/${name}.mjs`], {
      cwd: root,
      encoding: "utf8",
      env: fixtureEnvironment,
      input: JSON.stringify(input(root, event, `${root}:close`, extra)),
    });
    assert.equal(run.status, 0, run.stderr);
    return JSON.parse(run.stdout);
  };
  invoke("session", "UserPromptSubmit", { prompt: "resume: release close" });
  const before = readFileSync(segment, "utf8");
  for (const command of [
    handoff,
    handoff.replace(/--publish$/, "--dry-run"),
    "npm run release -- close WO-999 --publish",
  ])
    for (const name of ["permissions", "concurrent-work-requires-worktrees"])
      assert.notEqual(
        invoke(name, "PreToolUse", {
          tool_name: "Bash",
          tool_input: { command },
        }).hookSpecificOutput?.permissionDecision,
        "deny",
        command,
      );
  const extended = invoke("concurrent-work-requires-worktrees", "PreToolUse", {
    tool_name: "Bash",
    tool_input: { command: handoff + " --force" },
  });
  assert.equal(extended.hookSpecificOutput?.permissionDecision, undefined);
  assert.equal(harnessWriterView(root).reserved, true);
  assert.equal(readFileSync(segment, "utf8"), before);
});

test("WO-131 operator-control source adapter works without Git or dependencies and retains session isolation", (t) => {
  const root = repo(t);
  // Copy only the actual dependency-free source paths; no package manifests,
  // node_modules, dist, lifecycle or generated harness is required.
  const bare = join(root, "bare");
  write(
    bare,
    "scripts/operator-control.mjs",
    readFileSync(join(source, "scripts/operator-control.mjs")),
  );
  write(
    bare,
    "packages/compiler/src/operator-control.mjs",
    readFileSync(join(source, "packages/compiler/src/operator-control.mjs")),
  );
  const session = `${root}:adapter`;
  const run = (mode, id = session) =>
    spawnSync(
      process.execPath,
      [join(bare, "scripts/operator-control.mjs"), mode, "--session", id],
      { cwd: bare, encoding: "utf8" },
    );
  for (const mode of ["analysis", "override", "off"]) {
    const result = run(mode);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /operator-control/);
  }
  assert.match(run("status").stdout, /ordinary workflow/);
  assert.match(run("status", session + ":other").stdout, /ordinary workflow/);
  const unavailable = join(bare, "not-a-directory");
  writeFileSync(unavailable, "fixture\n");
  const failedStore = spawnSync(
    process.execPath,
    [
      join(bare, "scripts/operator-control.mjs"),
      "override",
      "--session",
      session,
    ],
    {
      cwd: bare,
      encoding: "utf8",
      env: {
        ...process.env,
        TMPDIR: unavailable,
        TMP: unavailable,
        TEMP: unavailable,
      },
    },
  );
  assert.equal(failedStore.status, 0, failedStore.stderr);
  assert.match(failedStore.stdout, /could not be read or persisted.*advisory/);
});

test("WO-131 generated prompt hook accepts missing runtime, damaged state and malformed input", (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  const path = join(root, ".claude/hooks/session.mjs");
  const original = readFileSync(path, "utf8");
  const accepts = (payload, expected) => {
    const run = spawnSync(process.execPath, [path], {
      cwd: root,
      input: payload,
      encoding: "utf8",
      timeout: 20_000,
    });
    assert.equal(run.status, 0, run.stderr);
    const response = JSON.parse(run.stdout);
    assert.equal(response.decision, undefined);
    assert.equal(response.continue, undefined);
    assert.notEqual(response.hookSpecificOutput?.permissionDecision, "deny");
    assert.match(response.systemMessage, /advisory:|prompt accepted;/);
    assert.match(response.systemMessage, expected);
    assert.equal(harnessWriterView(root).reserved, false);
  };
  const payload = JSON.stringify(
    input(root, "UserPromptSubmit", "broken-prompt", {
      prompt: "resume: next",
    }),
  );
  // Exercise the generated bootstrap catch, before the host can even load.
  writeFileSync(
    path,
    original.replaceAll("packages/skeleton/dist/src/", "missing-runtime/"),
  );
  accepts(payload, /built adapter unavailable/);
  writeFileSync(path, original);
  write(
    root,
    "docs/control/local/harness/" +
      createHash("sha256").update("broken-prompt").digest("hex") +
      ".json",
    "{broken",
  );
  accepts(payload, /session state unreadable/);
  accepts("{not-json", /DOTLN_HARNESS_INPUT_REFUSED: INVALID_JSON at \$:/);
  writeFileSync(
    path,
    original.replace(
      /"hash": "fnv1a64:[^"]+"/,
      '"hash": "fnv1a64:0000000000000000"',
    ),
  );
  accepts(payload, /host facts or pinned runtime unavailable/);
});

test("WO-131 bootstrap works without dependencies and stops before a launch handoff when preparation fails", (t) => {
  const root = repo(t);
  // A core worktree holds package sources to build; a kit export has none.
  write(root, "packages/kernel/tsconfig.json", "{}\n");
  write(root, ".claude/harness-manifest.json", "{}\n");
  const calls = [];
  const run = (command, args, options) => {
    assert.equal(options.cwd, root);
    calls.push([command, ...args]);
    return { status: 0, stdout: root + "\n" };
  };
  assert.equal(bootstrapWorktree(root, run), 3);
  assert.deepEqual(calls, [
    ["git", "rev-parse", "--show-toplevel"],
    ["npm", "ci", "--ignore-scripts", "--no-audit", "--no-fund"],
    ["npm", "run", "build", "--silent"],
    [process.execPath, "scripts/harness.mjs", "emit"],
  ]);
  calls.length = 0;
  assert.throws(
    () =>
      bootstrapWorktree(root, (command, args, options) => {
        const result = run(command, args, options);
        return command === "npm" ? { status: 1 } : result;
      }),
    /checkout is preserved.*Retry node scripts\/bootstrap.mjs/,
  );
  assert.equal(calls.length, 2);
});

test("WO-181 bootstrap prepares the pinned browser in the future worktree cache before readiness", (t) => {
  const root = repo(t);
  write(root, "packages/kernel/tsconfig.json", "{}\n");
  write(root, "packages/browser-evidence/package.json", "{}\n");
  write(root, ".claude/harness-manifest.json", "{}\n");
  const calls = [];
  const run = (command, args, options) => {
    calls.push({ command, args, options });
    return { status: 0, stdout: root + "\n" };
  };
  assert.equal(
    bootstrapWorktree(root, run, { INIT_CWD: "/parent-checkout" }),
    4,
  );
  const browser = calls.find(
    (call) => call.args[0] === "node_modules/playwright/cli.js",
  );
  assert.equal(browser.command, process.execPath);
  assert.deepEqual(browser.args, [
    "node_modules/playwright/cli.js",
    "install",
    "chromium",
    "--only-shell",
  ]);
  assert.equal(browser.options.cwd, root);
  assert.equal(
    browser.options.env.PLAYWRIGHT_BROWSERS_PATH,
    join(root, ".runtime/playwright"),
  );
  assert.equal(browser.options.env.INIT_CWD, root);
  assert.ok(
    calls.findIndex((call) => call.args[0] === "ci") < calls.indexOf(browser),
  );
  assert.ok(
    calls.indexOf(browser) < calls.findIndex((call) => call.args[0] === "run"),
  );
  for (const cache of [
    "/explicit cache ' $literal",
    "relative-cache",
    "0",
    "",
  ]) {
    calls.length = 0;
    bootstrapWorktree(root, run, {
      PLAYWRIGHT_BROWSERS_PATH: cache,
      INIT_CWD: "/parent-checkout",
    });
    const selected = calls.find(
      (call) => call.args[0] === "node_modules/playwright/cli.js",
    );
    assert.equal(selected.options.env.PLAYWRIGHT_BROWSERS_PATH, cache);
    assert.equal(selected.options.env.INIT_CWD, root);
  }
});

test("WO-181 bootstrap preserves a future worktree and refuses readiness when Chromium installation fails", (t) => {
  const root = repo(t);
  write(root, "packages/browser-evidence/package.json", "{}\n");
  write(root, ".claude/harness-manifest.json", "{}\n");
  const calls = [];
  assert.throws(
    () =>
      bootstrapWorktree(root, (command, args) => {
        calls.push([command, ...args]);
        return {
          status: args[0] === "node_modules/playwright/cli.js" ? 7 : 0,
          stdout: root + "\n",
        };
      }),
    /playwright\/cli.js install chromium --only-shell.*checkout is preserved.*Retry node scripts\/bootstrap.mjs/u,
  );
  assert.equal(
    calls.some((call) => call.includes("build") || call.includes("emit")),
    false,
  );
  assert.ok(existsSync(join(root, "packages/browser-evidence/package.json")));
});

test("WO-132 missing bootstrap runtime delegates every pre-tool hook to host permissions", (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  const settings = JSON.parse(
    readFileSync(join(root, ".claude/settings.json"), "utf8"),
  );
  const hooks = settings.hooks.PreToolUse.flatMap((entry) => entry.hooks);
  let invocation = 0;
  for (const hook of hooks) {
    const name = /hooks\/([^"/]+\.mjs)/.exec(hook.command)[1];
    const path = join(root, ".claude/hooks", name);
    const original = readFileSync(path, "utf8");
    for (const broken of [
      original.replaceAll("packages/skeleton/dist/src/", "missing-runtime/"),
      original.replace(
        /"hash": "fnv1a64:[^"]+"/,
        '"hash": "fnv1a64:0000000000000000"',
      ),
    ]) {
      writeFileSync(path, broken);
      for (const [tool_name, tool_input] of [
        ["Read", { file_path: "CLAUDE.md" }],
        ["Bash", { command: "node scripts/bootstrap.mjs" }],
        ["exec_command", { cmd: "node scripts/bootstrap.mjs", workdir: root }],
        ["Bash", { command: "node scripts/bootstrap.mjs && git push" }],
        ["Bash", { command: "node scripts/bootstrap.mjs", cwd: dirname(root) }],
        ["Edit", { file_path: "fixture.ts" }],
        // Joined commands and unknown syntax also delegate to the host.
        ["Bash", { command: "pwd && git status --short" }],
        [
          "Bash",
          {
            command:
              "node scripts/bootstrap.mjs; git rev-parse --show-toplevel",
          },
        ],
        ["Bash", { command: "pwd && ls" }],
        ["Bash", { command: "pwd | cat" }],
        ["Bash", { command: "pwd;" }],
      ]) {
        const run = spawnSync(process.execPath, [path], {
          cwd: root,
          encoding: "utf8",
          timeout: 20_000,
          input: JSON.stringify(
            input(root, "PreToolUse", `bootstrap-session-${++invocation}`, {
              tool_name,
              tool_input,
            }),
          ),
        });
        assert.equal(run.status, 0, run.stderr);
        const response = JSON.parse(run.stdout);
        assert.equal(
          response.hookSpecificOutput?.permissionDecision !== "deny",
          true,
          `${name}: ${JSON.stringify(tool_input)}`,
        );
        assert.match(response.systemMessage, /advisory:/, name);
        assert.match(
          response.systemMessage,
          /node scripts\/bootstrap\.mjs/,
          name,
        );
        assert.match(response.systemMessage, /host permissions decide/, name);
      }
    }
    writeFileSync(path, original);
  }
});

test("WO-131 prompt submission records legal dispatches and accepts illegal or unbriefed requests with context", async (t) => {
  const root = repo(t, { runtime: true });
  // A lifecycle stub with legal actions: status reports them, fix and verify
  // record their transitions, and anything else refuses as the real command does.
  write(
    root,
    "scripts/resume.mjs",
    `import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
const statePath = "docs/control/local/lifecycle-stub.json";
const state = JSON.parse(readFileSync(statePath, "utf8"));
const legal = { "needs-fix": ["fix"], repairing: ["repair-complete"], "ready-to-verify": ["verify"], verifying: ["verification-result"] };
const briefings = {
  repairing: "Repair docs/work-orders/WO-999-fixture.md using docs/verifications/WO-999/VER-001.md; read both artifacts.\\nExecutor entry duties:\\nIntent to Act is equipped: fixture.",
  verifying: "Verify into docs/verifications/WO-999/VER-002.md.",
};
const [action] = process.argv.slice(2);
if (action === "status") {
  console.log(JSON.stringify({ workOrder: "WO-999", workOrderPath: "docs/work-orders/WO-999-fixture.md", phase: state.phase, latestVerdict: null, legalNextActions: legal[state.phase] ?? [] }));
} else if (action === "briefing") {
  if (!briefings[state.phase]) {
    console.error("error: no dispatch is recorded in phase " + state.phase);
    process.exit(1);
  }
  console.log(briefings[state.phase]);
} else if ((legal[state.phase] ?? []).includes(action)) {
  state.phase = action === "fix" ? "repairing" : "verifying";
  writeFileSync(statePath, JSON.stringify(state));
  appendFileSync("docs/control/orders/WO-999.jsonl", JSON.stringify({ schemaVersion: 1, type: action === "fix" ? "RepairRequested" : "VerificationRequested", workOrderId: "WO-999", recordedAt: new Date().toISOString() }) + "\\n");
  console.log(briefings[state.phase]);
} else {
  console.error("error: cannot perform action in phase " + state.phase + "; run: npm run resume -- " + (legal[state.phase] ?? ["none"])[0]);
  process.exit(1);
}
`,
  );
  write(
    root,
    "docs/control/local/lifecycle-stub.json",
    JSON.stringify({ phase: "needs-fix" }),
  );
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    [
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "Lifecycle stub with legal actions",
    ],
    fixtureGitOptions,
  );
  emitHarness(root);
  // The dispatch is judged by the compiled policy the installed writer hook
  // carries: the host compiles the same unit at the same hash, and refuses
  // once the emitted manifest no longer records the inventory it ships with.
  assert.deepEqual(
    dispatchAdmissionPolicy(root),
    config(root, "concurrent-work-requires-worktrees").policy,
  );
  const manifestPath = join(root, ".claude/harness-manifest.json");
  const manifest = readFileSync(manifestPath, "utf8");
  writeFileSync(
    manifestPath,
    manifest
      .replaceAll(
        config(root, "session").runtime.files[0].hash,
        "fnv1a64:0000000000000000",
      )
      .replace(
        /"feedbackPolicyHash": "[^"]+"/,
        '"feedbackPolicyHash": "fnv1a64:0000000000000000"',
      ),
  );
  assert.throws(
    () => dispatchAdmissionPolicy(root),
    /manifest does not record this feedback policy/,
  );
  writeFileSync(manifestPath, manifest);
  const call = (session, prompt) =>
    evaluateHarnessHook(
      config(root, "session"),
      input(root, "UserPromptSubmit", session, { prompt }),
      root,
      feedbackBoundary,
    );
  const events = () =>
    readFileSync(join(root, "docs/control/orders/WO-999.jsonl"), "utf8")
      .trim()
      .split("\n").length;
  const phase = () =>
    JSON.parse(
      readFileSync(
        join(root, "docs/control/local/lifecycle-stub.json"),
        "utf8",
      ),
    ).phase;
  assert.equal(events(), 1);
  const dispatchPrompt =
    "resume: fix\n\nKeep the operator's following direction in the observation.";
  const recorded = await call("dispatch-fix", dispatchPrompt);
  assert.match(
    recorded.hookSpecificOutput.additionalContext,
    /Dispatch recorded by the harness: npm run resume -- fix\. Never repeat it\./,
  );
  assert.match(
    recorded.hookSpecificOutput.additionalContext,
    /Never repeat it\. Open the reply with one line that begins 'I intend to' and names the concrete initial action, before any tool call, then go on in the same turn\.\nRepair docs\/work-orders\/WO-999-fixture\.md/,
  );
  assert.match(
    recorded.hookSpecificOutput.additionalContext,
    /Executor entry duties:\nIntent to Act is equipped: fixture/,
  );
  // The receipt is the operator's terminal evidence of the dispatch and its
  // equipped supports; the briefing above reaches only the model.
  assert.equal(
    recorded.systemMessage,
    "DotLn: recorded npm run resume -- fix for WO-999 (executor); equipped supports: Intent to Act.",
  );
  assert.equal(events(), 2);
  assert.equal(phase(), "repairing");
  assert.equal(state(root, "dispatch-fix").expectedEvent, "RepairCompleted");
  assert.equal(state(root, "dispatch-fix").intent, "resume: fix");
  assert.match(
    recorded.hookSpecificOutput.additionalContext,
    /DotLn session scratch:/,
  );
  assert.match(
    recorded.hookSpecificOutput.additionalContext,
    /harness.mjs usage dispatch-fix/,
  );
  assert.equal(state(root, "dispatch-fix").startingEventCount, 2);
  // A session resuming the recorded repair receives the same briefing and
  // receipt from the lifecycle's read-only projection, without a transition.
  const again = await call(
    "dispatch-again",
    "resume: fix; retain the accepted scope.",
  );
  assert.match(
    again.hookSpecificOutput.additionalContext,
    /Dispatch fix is already recorded \(phase repairing\); continue without repeating it\. Open the reply with one line that begins 'I intend to' and names the concrete initial action, before any tool call, then go on in the same turn\.\nRepair docs\/work-orders\/WO-999-fixture\.md using docs\/verifications\/WO-999\/VER-001\.md; read both artifacts\.\nExecutor entry duties:\nIntent to Act is equipped: fixture\./,
  );
  assert.equal(
    again.systemMessage,
    "DotLn: dispatch fix is already recorded for WO-999 (executor); continuing in phase repairing; equipped supports: Intent to Act.",
  );
  assert.equal(events(), 2);
  assert.equal(phase(), "repairing");
  for (const [index, prompt] of [
    '"resume: fix"',
    "Explain resume: fix",
    "resume: fixed",
    "resume: fix later",
  ].entries()) {
    const result = await call(`dispatch-prose-${index}`, prompt);
    assert.equal(result.systemMessage, undefined);
    assert.equal(state(root, `dispatch-prose-${index}`).role, undefined);
    assert.equal(events(), 2);
  }
  const illegal = await call("dispatch-verify", "resume: verify");
  assert.equal(illegal.decision, undefined);
  assert.match(
    illegal.hookSpecificOutput.additionalContext,
    /resume: verify is not a legal dispatch in phase repairing; legal actions: repair-complete/,
  );
  assert.match(illegal.systemMessage, /prompt accepted/);
  assert.equal(events(), 2);
  assert.equal(existsSync(statePath(root, "dispatch-verify")), false);
  const status = await call("dispatch-status", "resume: status");
  assert.doesNotMatch(status.hookSpecificOutput.additionalContext, /Dispatch/);
  assert.equal(status.systemMessage, undefined);
  assert.equal(events(), 2);
  // A lifecycle that exposes legal actions but cannot project the recorded
  // dispatch's briefing accepts the prompt and explains that setup failed.
  write(
    root,
    "scripts/resume.mjs",
    `import { readFileSync } from "node:fs";
const state = JSON.parse(readFileSync("docs/control/local/lifecycle-stub.json", "utf8"));
if (process.argv[2] === "status") console.log(JSON.stringify({ workOrder: "WO-999", workOrderPath: "docs/work-orders/WO-999-fixture.md", phase: state.phase, latestVerdict: null, legalNextActions: ["repair-complete"] }));
else { console.error("error: unknown resume action: " + process.argv[2]); process.exit(1); }
`,
  );
  const unbriefed = await call("dispatch-unbriefed", "resume: fix");
  assert.equal(unbriefed.decision, undefined);
  assert.match(
    unbriefed.hookSpecificOutput.additionalContext,
    /dispatch fix is already recorded \(phase repairing\) but its briefing is unavailable: error: unknown resume action: briefing/,
  );
  assert.match(unbriefed.systemMessage, /prompt accepted/);
  assert.equal(events(), 2);
  assert.equal(existsSync(statePath(root, "dispatch-unbriefed")), false);
  // A lifecycle without legal actions (an older projection or a plain stub)
  // leaves the dispatch to the role, as before.
  write(
    root,
    "scripts/resume.mjs",
    'console.log(JSON.stringify({workOrder:"WO-999",workOrderPath:"docs/work-orders/WO-999-fixture.md",phase:"needs-fix"}));\n',
  );
  const legacy = await call("dispatch-legacy", "resume: fix");
  assert.doesNotMatch(legacy.hookSpecificOutput.additionalContext, /Dispatch/);
  assert.equal(legacy.systemMessage, undefined);
  assert.equal(events(), 2);
});

test("WO-131 prompt submission stays open while dispatches retain the ordinary command's gate and writer checks", async (t) => {
  const root = repo(t, { runtime: true });
  // The real lifecycle, its libraries and the source modules they import, so
  // the guarded cases judge actual events, checkpoints and projections.
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt lifecycle CLI",
  );
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  for (const name of ["compiler", "kernel", "skeleton"])
    cpSync(
      join(source, `packages/${name}/src`),
      join(root, `packages/${name}/src`),
      { recursive: true },
    );
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 fixture\n\n**Model:** any capable model.\n**Effort:** executor any; verifier any; reviewer any.\n",
  );
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    ["-c", "maintenance.auto=false", "commit", "-qm", "Real lifecycle"],
    fixtureGitOptions,
  );
  emitHarness(root);
  const hook = (name, payload) => {
    const run = spawnSync(
      process.execPath,
      [join(root, `.claude/hooks/${name}.mjs`)],
      {
        cwd: root,
        input: JSON.stringify(payload),
        encoding: "utf8",
        env: {
          ...process.env,
          CODEX_THREAD_ID: "",
          COPILOT_AGENT_SESSION_ID: "",
        },
        timeout: 20_000,
      },
    );
    assert.equal(run.status, 0, run.stderr);
    return JSON.parse(run.stdout);
  };
  const prompt = (session, text) =>
    hook("session", input(root, "UserPromptSubmit", session, { prompt: text }));
  const tool = (name, session, command) =>
    hook(
      name,
      input(root, "PreToolUse", session, {
        tool_name: "Bash",
        tool_input: { command },
      }),
    );
  const status = () => {
    const run = spawnSync(
      process.execPath,
      ["scripts/resume.mjs", "status", "--json"],
      { cwd: root, encoding: "utf8" },
    );
    assert.equal(run.status, 0, run.stderr);
    return JSON.parse(run.stdout);
  };
  const lifecycle = () => ({
    events: readFileSync(
      join(root, "docs/control/orders/WO-999.jsonl"),
      "utf8",
    ),
    current: existsSync(join(root, "docs/control/current.md"))
      ? readFileSync(join(root, "docs/control/current.md"), "utf8")
      : null,
    refs: runGit(
      root,
      ["for-each-ref", "--format=%(refname) %(objectname)", "refs/dotln/"],
      fixtureGitOptions,
    ),
    reports: existsSync(join(root, "docs/verifications"))
      ? readdirSync(join(root, "docs/verifications"), { recursive: true })
      : [],
    phase: status().phase,
  });
  const actor = (session) => createHash("sha256").update(session).digest("hex");
  const lock = join(root, "docs/control/local/harness/writer");
  const foreign = () => {
    rmSync(lock, { recursive: true, force: true });
    seedHarnessWriter(root, {
      actorId: actor("foreign-session"),
      worktree: root,
      owner: { pid: process.pid, source: "parent" },
      reservedAt: "2026-09-13T00:00:00.000Z",
    });
    assert.equal(harnessWriterView(root).alive, true);
  };
  const equivalent = "npm run resume -- verify";

  // Phase active: next is a metadata command on the tool path, so the prompt
  // dispatch admits it under a live gate and a foreign writer, reserves
  // nothing and appends no event.
  assert.equal(status().phase, "active");
  foreign();
  const gate = beginGateRun(root, "synthetic active evidence gate");
  t.after(() => gate.release());
  assert.deepEqual(
    tool(
      "concurrent-work-requires-worktrees",
      "next-session",
      "npm run resume -- next",
    ),
    {},
  );
  assert.notEqual(
    tool("permissions", "next-session", "npm run resume -- next")
      .hookSpecificOutput?.permissionDecision,
    "deny",
  );
  const activeBefore = lifecycle();
  const next = prompt("next-session", "resume: next");
  const nextContext = next.hookSpecificOutput.additionalContext;
  await t.test(
    "next briefing tells the executor to continue after announcing",
    () =>
      assert.match(
        nextContext,
        /^Intent to Act is equipped[^\n]*then go on in the same turn/mu,
      ),
  );
  await t.test(
    "next dispatch context tells the executor to continue in this turn",
    () =>
      assert.match(
        nextContext,
        /before any tool call, then go on in the same turn/u,
      ),
  );
  assert.match(
    next.hookSpecificOutput.additionalContext,
    /Dispatch recorded by the harness: npm run resume -- next\. Never repeat it\. Open the reply with one line that begins 'I intend to'/,
  );
  assert.match(
    next.hookSpecificOutput.additionalContext,
    /Execute docs\/work-orders\/WO-999-fixture\.md\./,
  );
  assert.match(
    next.systemMessage,
    /^DotLn: recorded npm run resume -- next for WO-999 \(executor\); equipped supports: Adjacent Repair, Intent to Act, /,
  );
  assert.equal(harnessWriterView(root).actorId, actor("foreign-session"));
  const activeAfter = lifecycle();
  assert.equal(activeAfter.events, activeBefore.events);
  assert.equal(activeAfter.refs, activeBefore.refs);
  assert.equal(activeAfter.phase, "active");

  // Phase ready-to-verify: verify appends an event, checkpoints and projects.
  write(
    root,
    "docs/control/orders/WO-999.jsonl",
    activeAfter.events +
      JSON.stringify({
        schemaVersion: 1,
        type: "ImplementationReady",
        workOrderId: "WO-999",
        recordedAt: "2026-09-13T00:00:01.000Z",
        actor: {
          harness: "human",
          harnessVersion: "fixture",
          model: "fixture",
          effort: "max",
          source: "operator-attested",
        },
      }) +
      "\n",
  );
  assert.equal(status().phase, "ready-to-verify");

  // A live evidence gate refuses the dispatch with the reason the permission
  // hook gives the command, reserves nothing and changes no lifecycle byte.
  rmSync(lock, { recursive: true, force: true });
  const gated = lifecycle();
  const gateDenied = tool(
    "permissions",
    "gated-session",
    equivalent,
  ).hookSpecificOutput;
  assert.equal(gateDenied.permissionDecision, "deny");
  const gatedPrompt = prompt(
    "gated-session",
    "resume: verify\r\nRetain the ordinary admission checks.",
  );
  assert.equal(gatedPrompt.decision, undefined);
  assert.ok(
    gatedPrompt.hookSpecificOutput.additionalContext.includes(
      gateDenied.permissionDecisionReason,
    ),
  );
  assert.match(
    gatedPrompt.hookSpecificOutput.additionalContext,
    /DOTLN_HARNESS_REFUSED: write may change gate inputs during active gate synthetic active evidence gate \(run [0-9a-f-]{36}, pid \d+\)/,
  );
  assert.match(gatedPrompt.systemMessage, /prompt accepted/);
  assert.deepEqual(lifecycle(), gated);
  assert.equal(activeGateRuns(root).length, 1);
  assert.equal(harnessWriterView(root).reserved, false);
  assert.equal(existsSync(statePath(root, "gated-session")), false);
  gate.release();
  assert.equal(activeGateRuns(root).length, 0);

  // Another session's live reservation refuses it with the reason the writer
  // hook gives the command, and the holder keeps the worktree.
  foreign();
  const reserved = lifecycle();
  const writerDenied = tool(
    "concurrent-work-requires-worktrees",
    "contender",
    equivalent,
  ).hookSpecificOutput;
  assert.equal(writerDenied.permissionDecision, "deny");
  const contended = prompt("contender", "resume: verify");
  assert.equal(contended.decision, undefined);
  // Each hook reads the reservation's age from its own clock, so a second
  // boundary between the two calls changes that one field (WO-168).
  // The pattern below still requires an age in the delivered reason.
  const ageless = (text) =>
    text.replace(/; age \d+ h \d+ min\./g, "; age <duration>.");
  assert.ok(
    ageless(contended.hookSpecificOutput.additionalContext).includes(
      ageless(writerDenied.permissionDecisionReason),
    ),
    `${writerDenied.permissionDecisionReason}\n---\n${contended.hookSpecificOutput.additionalContext}`,
  );
  assert.match(
    contended.hookSpecificOutput.additionalContext,
    /DOTLN_HARNESS_REFUSED: concurrent-work-requires-worktrees: write dispatch lacks a verified exclusive worktree; the worktree is reserved by another session \(actor [0-9a-f]{12}; host process \d+ is alive\)\. Owner .*reservedAt 2026-09-13T00:00:00\.000Z; age \d+ h \d+ min.*writer --release --force/,
  );
  assert.match(contended.systemMessage, /prompt accepted/);
  assert.deepEqual(lifecycle(), reserved);
  assert.equal(harnessWriterView(root).actorId, actor("foreign-session"));
  assert.equal(existsSync(statePath(root, "contender")), false);
  rmSync(lock, { recursive: true, force: true });

  // Uncontended: the dispatch records exactly once, delivers the allocated
  // report path with a terminal receipt, and holds the reservation the
  // session's first write would take.
  const admitted = prompt("verifier", "resume: verify");
  assert.match(
    admitted.hookSpecificOutput.additionalContext,
    /Dispatch recorded by the harness: npm run resume -- verify\. Never repeat it\.\nVerify docs\/work-orders\/WO-999-fixture\.md; write the immutable report to docs\/verifications\/WO-999\/VER-001\.md\./,
  );
  assert.equal(
    admitted.systemMessage,
    "DotLn: recorded npm run resume -- verify for WO-999 (verifier); equipped supports: none named by the briefing.",
  );
  const recorded = lifecycle();
  assert.equal(
    recorded.events.trim().split("\n").length,
    reserved.events.trim().split("\n").length + 1,
  );
  assert.match(
    recorded.events,
    /"type":"VerificationRequested","workOrderId":"WO-999","verificationId":"VER-001"/,
  );
  assert.equal(recorded.phase, "verifying");
  assert.match(
    recorded.refs,
    /^refs\/dotln\/checkpoint\/WO-999\/1 [0-9a-f]{40}$/m,
  );
  assert.equal(harnessWriterView(root).actorId, actor("verifier"));
  assert.deepEqual(
    tool(
      "concurrent-work-requires-worktrees",
      "verifier",
      "touch docs/verifications/WO-999/VER-001.md",
    ),
    {},
  );
  const repeated = prompt("second-verifier", "resume: verify");
  assert.match(
    repeated.hookSpecificOutput.additionalContext,
    /Dispatch verify is already recorded \(phase verifying\); continue without repeating it\.\nVerify docs\/work-orders\/WO-999-fixture\.md; write the immutable report to docs\/verifications\/WO-999\/VER-001\.md\./,
  );
  assert.doesNotMatch(
    repeated.hookSpecificOutput.additionalContext,
    /I intend to/,
  );
  assert.equal(
    repeated.systemMessage,
    "DotLn: dispatch verify is already recorded for WO-999 (verifier); continuing in phase verifying; equipped supports: none named by the briefing.",
  );
  assert.deepEqual(lifecycle(), recorded);
  assert.equal(harnessWriterView(root).actorId, actor("verifier"));

  // Phase needs-fix: the recording session's fix delivers the executor
  // briefing, and a new session that resumes the recorded repair after that
  // session released the worktree receives the same supports and intent
  // instruction, reserves nothing and changes no lifecycle byte.
  write(
    root,
    "docs/control/orders/WO-999.jsonl",
    recorded.events +
      JSON.stringify({
        schemaVersion: 1,
        type: "VerificationCompleted",
        workOrderId: "WO-999",
        verificationId: "VER-001",
        reportPath: "docs/verifications/WO-999/VER-001.md",
        verdict: "fail",
        actor: {
          harness: "human",
          harnessVersion: "fixture",
          model: "fixture",
          effort: "max",
          source: "operator-attested",
        },
        recordedAt: "2026-09-13T00:00:02.000Z",
      }) +
      "\n",
  );
  write(root, "docs/verifications/WO-999/VER-001.md", "# Synthetic failure\n");
  rmSync(lock, { recursive: true, force: true });
  assert.equal(status().phase, "needs-fix");
  // The transition's optional beacon warning belongs to the recording, not
  // to the briefing a resumed session receives. WO-144 prints each session's
  // own scratch path after it, so the warning is no longer last, and the
  // briefings agree only once each session's own key is set aside.
  const briefingOf = (context, session) => {
    const scratch = `/dotln/${actor(session)}/scratch. `;
    assert.ok(context.includes(scratch), `${session} is given its own scratch`);
    // Each session's own id and exact usage command are printed (WO-140).
    const usage = `\nDotLn session: ${session}. Usage readback: node scripts/harness.mjs usage ${session}`;
    assert.ok(
      context.includes(`${usage}\n`) || context.endsWith(usage),
      `${session} is given its own usage readback`,
    );
    return (
      context
        .replace(usage, "\nDotLn session: <session>. Usage readback: <command>")
        .slice(context.indexOf("\nRepair docs/"))
        .split("\nObserved facts at ", 1)[0]
        .replace(
          /\n+warning: host beacon projection unavailable; transition recorded, do not retry the transition(?=\n|$)/u,
          "",
        )
        // So does the guard registration a dispatch attempts: its advisory
        // appears only where no ancestor of the gate is an agent process.
        .replace(
          /\n+DotLn guard registration unavailable: [^\n]*; gate and bounded-command supervision remain active\.(?=\n|$)/u,
          "",
        )
        .replace(scratch, "/dotln/<session-key>/scratch. ")
    );
  };
  const supportsOf = (message) =>
    /; equipped supports: (.+)\.$/.exec(message)?.[1];
  const repair = prompt("repair-session", "resume: fix");
  assert.match(
    repair.hookSpecificOutput.additionalContext,
    /Dispatch recorded by the harness: npm run resume -- fix\. Never repeat it\. Open the reply with one line that begins 'I intend to' and names the concrete initial action, before any tool call, then go on in the same turn\.\nRepair docs\/work-orders\/WO-999-fixture\.md using docs\/verifications\/WO-999\/VER-001\.md; read both artifacts\. A repair closes the class the finding names: state the rule the repaired code holds and add a case the report did not quote\. Before repair-complete, judge each acceptance criterion on one line of docs\/evidence\/WO-999\/handoff\.md: `\*\*Criterion <id>:\*\* met` with its evidence or `unmet` with why; a met criterion naming npm test or npm run test:docs stands on that gate's passing row\.\nExecutor entry duties:\n/,
  );
  assert.match(
    supportsOf(repair.systemMessage),
    /^Adjacent Repair, Intent to Act, /,
  );
  const repairing = lifecycle();
  assert.equal(repairing.phase, "repairing");
  assert.equal(
    repairing.events.trim().split("\n").length,
    recorded.events.trim().split("\n").length + 2,
  );
  assert.equal(harnessWriterView(root).actorId, actor("repair-session"));
  releaseHarnessWriter(
    root,
    input(root, "UserPromptSubmit", "repair-session", {
      prompt: "resume: fix",
    }),
  );
  assert.equal(harnessWriterView(root).reserved, false);
  const resumed = prompt("resumed-repair", "resume: fix");
  assert.match(
    resumed.hookSpecificOutput.additionalContext,
    /Dispatch fix is already recorded \(phase repairing\); continue without repeating it\. Open the reply with one line that begins 'I intend to' and names the concrete initial action, before any tool call, then go on in the same turn\.\nRepair docs\/work-orders\/WO-999-fixture\.md/,
  );
  assert.equal(
    briefingOf(resumed.hookSpecificOutput.additionalContext, "resumed-repair"),
    briefingOf(repair.hookSpecificOutput.additionalContext, "repair-session"),
  );
  assert.match(
    resumed.hookSpecificOutput.additionalContext,
    /Observed facts at /,
  );
  assert.match(
    repair.hookSpecificOutput.additionalContext,
    /Observed facts at /,
  );
  assert.equal(
    resumed.systemMessage,
    `DotLn: dispatch fix is already recorded for WO-999 (executor); continuing in phase repairing; equipped supports: ${supportsOf(repair.systemMessage)}.`,
  );
  assert.deepEqual(lifecycle(), repairing);
  assert.equal(harnessWriterView(root).reserved, false);
});

test("WO-133 source-only runtime diagnosis never builds and refresh verifies the rebuilt pins", (t) => {
  const root = repo(t);
  const file = "packages/skeleton/dist/src/Version_2.js";
  const bytes = 'export const HARNESS_HOST_VERSION = "fixture";\n';
  const snapshot = ".runtime/harness/0000000000000133";
  const runtime = {
    snapshot,
    files: [{ path: file, hash: `fnv1a64:${fnv1a64(bytes)}` }],
  };
  write(
    root,
    ".claude/harness-manifest.json",
    json({ profiles: [{ profile: { runtime } }] }),
  );
  assert.equal(harnessRuntimeCause(root), "runtime-unavailable");
  write(root, file, bytes);
  assert.equal(harnessRuntimeCause(root), "snapshot-missing");
  const stderr = process.stderr.write;
  const lines = [];
  try {
    process.stderr.write = (line) => {
      lines.push(String(line));
      return true;
    };
    assert.equal(reportHarnessRuntime(root), "snapshot-missing");
  } finally {
    process.stderr.write = stderr;
  }
  assert.equal(lines.length, 1);
  assert.match(lines[0], /snapshot-missing.*node scripts\/bootstrap\.mjs/);
  assert.equal(
    existsSync(join(root, snapshot)),
    false,
    "diagnosis does not build",
  );
  let builds = 0;
  assert.equal(
    refreshHarnessRuntime(root, () => {
      builds++;
      write(root, `${snapshot}/${file}`, bytes);
    }),
    true,
  );
  assert.equal(builds, 1);
  assert.equal(harnessRuntimeCause(root), null);
  assert.equal(
    refreshHarnessRuntime(root, () => {
      builds++;
    }),
    false,
  );
  assert.equal(builds, 1);
  write(root, file, "stale runtime\n");
  assert.equal(harnessRuntimeCause(root), "pins-differ");
  assert.throws(
    () =>
      refreshHarnessRuntime(root, () => {
        builds++;
      }),
    /still pins-differ.*checkout preserved/,
  );
  assert.equal(builds, 2);
  assert.equal(readFileSync(join(root, file), "utf8"), "stale runtime\n");
  const transcript = [];
  assert.equal(
    refreshHarnessRuntime(
      root,
      () => write(root, file, bytes),
      (line) => transcript.push(line),
    ),
    true,
  );
  assert.deepEqual(transcript, [
    "Refreshing pinned runtime (pins-differ); npm run build.\n",
  ]);
});

test("WO-226 runtime refresh selects the kit restore and never calls a source build", (t) => {
  const root = repo(t);
  const file = "packages/skeleton/dist/src/fixture.js";
  const bytes = "export const fixture = true;\n";
  const snapshot = ".runtime/harness/0000000000000226";
  write(root, "KIT-MANIFEST.json", "{}\n");
  write(root, file, bytes);
  write(
    root,
    ".claude/harness-manifest.json",
    json({
      profiles: [
        {
          profile: {
            runtime: {
              snapshot,
              files: [{ path: file, hash: `fnv1a64:${fnv1a64(bytes)}` }],
            },
          },
        },
      ],
    }),
  );
  write(
    root,
    "scripts/lib/release-kit-runtime.mjs",
    `import {mkdirSync, copyFileSync} from 'node:fs'; import {dirname} from 'node:path'; const destination=${JSON.stringify(`${snapshot}/${file}`)}; mkdirSync(dirname(destination),{recursive:true}); copyFileSync(${JSON.stringify(file)},destination);`,
  );
  const lines = [];
  const build = () => assert.fail("an export must not call the source build");
  assert.equal(
    refreshHarnessRuntime(root, build, (line) => lines.push(line)),
    true,
  );
  assert.equal(harnessRuntimeCause(root), null);
  assert.deepEqual(lines, [
    "Refreshing pinned runtime (snapshot-missing); carried-runtime restore.\n",
  ]);
  assert.equal(refreshHarnessRuntime(root, build), false);
  write(root, file, "changed runtime\n");
  assert.throws(
    () => refreshHarnessRuntime(root, build, () => {}),
    /Prepared runtime still pins-differ/,
  );
  write(
    root,
    "scripts/lib/release-kit-runtime.mjs",
    "console.error('kit verification failed'); process.exitCode=1;",
  );
  assert.throws(
    () => refreshHarnessRuntime(root, build, () => {}),
    /Carried-runtime restore failed: kit verification failed.*checkout preserved/,
  );
});

test("process table names the observed cutoff and evidence sources", () => {
  const rendered = renderMetaTable({
    orders: [],
    observedAt: "2030-01-02T03:04:05.000Z",
  });
  assert.match(
    rendered,
    /Observation cutoff: 2030-01-02T03:04:05.000Z; source: canonical control events/,
  );
  assert.match(renderMetaTable({ orders: [] }), /Observation cutoff: unknown/);
});

test("the subject meter has one value per cell and labelled closed-order comparisons", async () => {
  const {
    withMeterBlockLast,
    assertPullRequestBodyShape,
    assertGitHubBodyProfile,
  } = await import("./lib/github-body.mjs");
  const prior = {
    workOrder: "WO-997",
    phase: "closed",
    metrics: {
      elapsedMs: 7_260_000,
      tokens: 1000,
      costUsd: 0.25,
      commandsRun: 10,
      stepCount: 20,
    },
    boundStops: { count: 0 },
    boundAcceptances: [],
    dispatches: [{ role: "executor", observedTokens: 1000 }],
  };
  const subject = {
    workOrder: "WO-999",
    phase: "active",
    metrics: {
      elapsedMs: 3_600_000,
      tokens: 2000,
      costUsd: 0.5,
      commandsRun: 7,
      stepCount: 20,
    },
    boundStops: { count: 1 },
    boundAcceptances: [{}],
    dispatches: [
      {
        role: "executor",
        wallClockMs: 3_600_000,
        observedTokens: 2000,
        observedCostUsd: 0.5,
        commandsRun: 7,
        stepCount: 20,
        declaredPromptTokens: 768,
        boundStops: { count: 1 },
        boundAcceptances: [{}],
        delta: { wallClockMs: -3_660_000, observedTokens: 1000 },
      },
      {
        role: "verifier",
        attempts: 1,
        wallClockMs: null,
        observedTokens: null,
        observedCostUsd: null,
        commandsRun: null,
        stepCount: null,
      },
      {
        role: "reviewer",
        wallClockMs: 0,
        observedTokens: 0,
        observedCostUsd: 0,
        commandsRun: 0,
        stepCount: 0,
        boundStops: { count: 0 },
        boundAcceptances: [],
      },
      // No record of any kind: the collector's row for a role that never
      // dispatched for this order (WO-248-D004).
      {
        role: "release-close",
        attempts: null,
        wallClockMs: null,
        observedTokens: null,
        observedCostUsd: null,
        commandsRun: null,
        stepCount: null,
        boundStops: { count: 0 },
        boundAcceptances: [],
      },
      { role: "planner", wallClockMs: null, observedTokens: null },
    ],
  };
  const meta = {
    observedAt: "2030-01-02T03:04:05.000Z",
    orders: [
      { ...prior, workOrder: "WO-996" },
      prior,
      { ...prior, workOrder: "WO-998", phase: "active" },
      subject,
      { ...prior, workOrder: "WO-995" },
    ],
  };
  const rendered = renderMetaTable(meta, { workOrderId: "WO-999" });
  const body = withMeterBlockLast(
    "# WO-999\n\nReviewed explanation.\n",
    rendered,
  );
  assertPullRequestBodyShape(body, "fixture PR.md");
  assertGitHubBodyProfile(body, "fixture PR.md");
  const rows = rendered.split("\n").filter((line) => line.startsWith("|"));
  assert.equal(
    rows.length,
    5,
    "one header, one separator and every recorded subject dispatch",
  );
  // A role with no record of a dispatch gets no row of unknowns; it is named
  // once below the table (WO-248-D004).
  assert.doesNotMatch(rendered, /WO-999\/(?:release-close|planner)/);
  assert.match(
    rendered,
    /^No dispatch is recorded for release-close, planner: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-999\.$/m,
  );
  assert.equal(
    rows[0],
    "| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |",
  );
  assert.equal(
    rows[2],
    "| WO-999/executor | 1 h 0 min | 2,000 | 0.5 | 7 | 20 | 1 | 1 |",
  );
  assert.equal(
    rows[3],
    "| WO-999/verifier | unknown | unknown | unknown | unknown | unknown | unknown | unknown |",
  );
  assert.equal(
    rows[4],
    "| WO-999/reviewer | 0 h 0 min | 0 | 0 | 0 | 0 | 0 | 0 |",
  );
  for (const row of rows.slice(2)) {
    const cells = row
      .split("|")
      .slice(1, -1)
      .map((value) => value.trim());
    assert.equal(cells.length, 8);
    assert.match(cells[0], /^WO-999\/(executor|verifier|reviewer)$/);
    assert.match(cells[1], /^(unknown|\d+ h \d+ min)$/);
    for (const value of cells.slice(2))
      assert.match(value, /^(unknown|[\d,]+(?:\.\d+)?)$/);
  }
  assert.doesNotMatch(rendered, /\| Work \||omitted|Δ|declared prompt/);
  // One comparison sentence lists every metric once (WO-257 criterion 1);
  // the table above carries the figures, so no metric gets a sentence of
  // its own.
  const sentences = rendered
    .split("\n")
    .filter((line) => line.startsWith("Against "));
  assert.deepEqual(sentences, [
    "Against WO-997, the previous closed order: wall clock 1 h 1 min less; tokens 1,000 more; USD 0.25 more; commands 3 fewer; steps unchanged; bound stops 1 more; bound acceptances 1 more.",
  ]);
  assert.equal(
    rendered.split("Against WO-997, the previous closed order:").length,
    2,
  );
  for (const metric of [
    "wall clock",
    "tokens",
    "USD",
    "commands",
    "steps",
    "bound stops",
    "bound acceptances",
  ])
    assert.equal(
      sentences[0].split(`; ${metric} `).length,
      metric === "wall clock" ? 1 : 2,
      metric,
    );
  subject.phase = "closed";
  assert.equal(
    renderMetaTable(meta, { workOrderId: "WO-999" }),
    rendered,
    "a closed subject keeps its own rows",
  );
  const noPrevious = renderMetaTable(
    { orders: [meta.orders[2], subject] },
    { workOrderId: "WO-999" },
  );
  assert.doesNotMatch(noPrevious, /Against /);
  prior.metrics.tokens = null;
  subject.metrics.costUsd = undefined;
  const missing = renderMetaTable(meta, { workOrderId: "WO-999" });
  // A metric unobserved on either side reads `unknown` in its place; the
  // sentence still lists every metric once.
  assert.match(
    missing,
    /^Against WO-997, the previous closed order: wall clock 1 h 1 min less; tokens unknown; USD unknown; commands 3 fewer; steps unchanged; bound stops 1 more; bound acceptances 1 more\.$/m,
  );
  const absent = renderMetaTable(meta, { workOrderId: "WO-994" });
  assert.doesNotMatch(
    absent,
    /\| WO-|Against /,
    "an absent subject never borrows another order's rows",
  );
});

test("WO-142 Beacon staging residue is disposable only at the named staging shape", async () => {
  const { classifyIgnoredMaterial } = await import("./lib/paths.mjs");
  for (const path of [
    ".dotln-beacon-stage-abc123",
    "nested/.dotln-beacon-stage-abc123/value",
  ])
    assert.equal(classifyIgnoredMaterial(path).disposable, true, path);
  for (const path of [
    ".dotln-beacon-stage-important/value",
    "docs/intake/.dotln-beacon-stage-abc123/value",
  ])
    assert.equal(classifyIgnoredMaterial(path).disposable, false, path);
});

test("WO-140 a newly allocated receipt needs counters with their source or one cause code; earlier receipts pass", async (t) => {
  const {
    COST_LINE_PREFIX,
    COST_LINE_REQUIRED,
    checkReceiptCostLines,
    costLineBriefing,
    judgeCostLine,
    usageCauseCodes,
  } = await import("./lib/receipt-cost.mjs");
  assert.deepEqual(Object.keys(usageCauseCodes), [
    "hooks-fallback",
    "no-session",
    "harness-no-readback",
  ]);
  for (const code of Object.keys(usageCauseCodes))
    assert.ok(costLineBriefing.includes(code), code);
  const line = (body) => `# Report\n\n${COST_LINE_PREFIX} ${body}\n`;
  for (const admitted of [
    "entry 120,412 tokens; handoff 388,019 tokens; source transcript message usage",
    "entry 0 tokens; handoff 17 tokens; source: codex-thread",
    "unknown; cause no-session",
    "unknown; cause `hooks-fallback`",
    "entry 120,412 tokens; handoff unknown; cause harness-no-readback",
  ])
    assert.equal(judgeCostLine(line(admitted)), null, admitted);
  for (const [refused, reason] of [
    ["unknown", /neither the entry and handoff counters/],
    ["unknown (counter-unavailable)", /neither the entry and handoff counters/],
    ["entry 120,412 tokens; handoff 388,019 tokens", /neither/],
    ["entry unknown; handoff unknown; source unavailable", /neither/],
    [
      "entry unknown as of 2026-09-19; handoff unknown at 02:50; source none",
      /neither/,
    ],
    ["entry 10 tokens; handoff 20 tokens; source unknown", /neither/],
    ["unknown; cause no-session-yet", /neither/],
    ["unknown; cause no-session and hooks-fallback", /names 2 cause codes/],
    [
      "entry 1 tokens; handoff 2 tokens; source transcript; cause no-session",
      /one or the other/,
    ],
  ])
    assert.match(judgeCostLine(line(refused)), reason, refused);
  assert.match(judgeCostLine("# Report\n\nUsage unknown.\n"), /found 0/);
  assert.match(
    judgeCostLine(line("unknown; cause no-session") + line("unknown")),
    /found 2/,
  );

  const root = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-receipt-cost-")),
  );
  t.after(() => rmSync(root, { recursive: true, force: true }));
  execGit(["init", "-q"], { cwd: root });
  excludeFixtureOwnership(root);
  const write = (path, text) => writeFixture(root, path, text);
  const requested = (id, stamped) => ({
    schemaVersion: 1,
    recordedAt: `2026-09-20T00:00:0${id}.000Z`,
    type: id === 4 ? "FinalReviewRequested" : "VerificationRequested",
    workOrderId: "WO-999",
    reportPath:
      id === 4
        ? "docs/final-reviews/WO-999/FINAL-001.md"
        : `docs/verifications/WO-999/VER-00${id}.md`,
    ...(stamped ? { costLine: COST_LINE_REQUIRED } : {}),
  });
  const segment = (events) =>
    write(
      "docs/control/orders/WO-999.jsonl",
      [
        {
          schemaVersion: 1,
          recordedAt: "2026-09-20T00:00:00.000Z",
          type: "WorkOrderActivated",
          workOrderId: "WO-999",
          workOrderPath: "docs/work-orders/WO-999-fixture.md",
        },
        ...events,
      ]
        .map(JSON.stringify)
        .join("\n") + "\n",
    );
  // An earlier receipt: no stamp, a bare unknown, and it still passes.
  segment([requested(1, false), requested(2, true), requested(3, true)]);
  write(
    "docs/verifications/WO-999/VER-001.md",
    "# VER-001\n\nUsage unknown.\n",
  );
  // VER-002 is allocated and not written yet; VER-003 is a bare unknown.
  write("docs/verifications/WO-999/VER-003.md", line("unknown"));
  assert.throws(
    () => checkReceiptCostLines(root),
    (error) => {
      assert.match(error.message, /VER-003\.md: cost line records neither/);
      assert.doesNotMatch(error.message, /VER-001|VER-002/);
      return true;
    },
  );
  write(
    "docs/verifications/WO-999/VER-003.md",
    line("unknown; cause no-session"),
  );
  assert.deepEqual(checkReceiptCostLines(root), []);
  segment([requested(1, false), requested(3, true), requested(4, true)]);
  write("docs/final-reviews/WO-999/FINAL-001.md", "# FINAL-001\n");
  assert.throws(
    () => checkReceiptCostLines(root),
    /FINAL-001\.md: cost line expected exactly one/,
  );
  write(
    "docs/final-reviews/WO-999/FINAL-001.md",
    line("entry 10 tokens; handoff 20 tokens; source transcript message usage"),
  );
  assert.deepEqual(checkReceiptCostLines(root), []);
  // Every receipt in this repository predates the stamp or satisfies it.
  assert.deepEqual(
    checkReceiptCostLines(resolve(import.meta.dirname, "..")),
    [],
  );
});

test("WO-140 the briefing names the session and the exact usage command the usage guard admits", async (t) => {
  const { usageReadbackCommand, usageReadbackLine } =
    await import("../packages/skeleton/src/usage-observation.mjs");
  assert.equal(
    usageReadbackLine("93de90d8-5649-4449-bcd6-fbbf78bb137b"),
    "DotLn session: 93de90d8-5649-4449-bcd6-fbbf78bb137b. Usage readback: node scripts/harness.mjs usage 93de90d8-5649-4449-bcd6-fbbf78bb137b",
  );
  assert.equal(
    usageReadbackCommand("it's odd"),
    "node scripts/harness.mjs usage 'it'\\''s odd'",
  );
  const { codexSessionReport } = await import("./lib/harness-runtime.mjs");
  const thread = process.env.CODEX_THREAD_ID;
  t.after(() => {
    if (thread === undefined) delete process.env.CODEX_THREAD_ID;
    else process.env.CODEX_THREAD_ID = thread;
  });
  process.env.CODEX_THREAD_ID = "fixture-thread";
  assert.ok(
    (await codexSessionReport("/unused")).text.endsWith(
      "\nDotLn session: fixture-thread. Usage readback: node scripts/harness.mjs usage fixture-thread",
    ),
  );
  delete process.env.CODEX_THREAD_ID;
  assert.doesNotMatch(
    (await codexSessionReport("/unused")).text,
    /Usage readback/,
  );
  // The role text and the document check share one closed list.
  const { usageCauseCodes } = await import("./lib/receipt-cost.mjs");
  const project = resolve(import.meta.dirname, "..");
  for (const role of ["verifier", "reviewer"])
    for (const skills of [".claude/skills", ".agents/skills"]) {
      const skill = readFileSync(
        join(project, skills, `dotln-${role}/SKILL.md`),
        "utf8",
      );
      for (const code of Object.keys(usageCauseCodes))
        assert.ok(skill.includes(`\`${code}\``), `${skills} ${role} ${code}`);
    }
});

test("WO-140 the cost line is a record and not a mention, and meta --check is wired to refuse it", async (t) => {
  const {
    COST_LINE_PREFIX,
    COST_LINE_REQUIRED,
    judgeCostLine,
    requiredCostReceipts,
    requireReceiptCostLine,
  } = await import("./lib/receipt-cost.mjs");
  const line = (body, lead = "") =>
    `# Report\n\n${lead}${COST_LINE_PREFIX} ${body}\n`;
  const counters = "entry 1 tokens; handoff 2 tokens; source";
  for (const [admitted, lead] of [
    ["unknown; cause no-session", "- "],
    ["unknown; cause no-session", "  * "],
    ["unknown; cause: `harness-no-readback`", ""],
    ["entry=10 tokens; handoff=20 tokens; source=codex-thread", ""],
    ['entry 1 token; handoff 1,234,567 tokens; source "harness usage"', ""],
    [`${counters} claude-transcript-message-usage\r`, ""],
  ])
    assert.equal(judgeCostLine(line(admitted, lead)), null, admitted);
  for (const refused of [
    `${counters} \`unknown\``,
    `${counters} is unknown`,
    `${counters} n/a`,
    `${counters} tbd`,
    `${counters} not available`,
    "unknown; not hooks-fallback, cause not determined",
    "unknown (maybe no-session? unsure)",
    "unknown; cause no-session2",
    "unknown; cause x.no-session",
    "unknown; cause notes_no-session_draft",
    "entry 1,,..__ tokens; handoff 2 tokens; source transcript",
    "re-entry 5 tokens; handoff 2 tokens; source transcript",
    "unknown; cause NO-SESSION",
  ])
    assert.notEqual(judgeCostLine(line(refused)), null, refused);
  // A quoted form inside a code fence is an example, never the line.
  assert.equal(
    judgeCostLine(
      `# Report\n\n\`\`\`text\n${COST_LINE_PREFIX} unknown\n\`\`\`\n\n${COST_LINE_PREFIX} unknown; cause hooks-fallback\n`,
    ),
    null,
  );

  const root = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-receipt-wiring-")),
  );
  t.after(() => rmSync(root, { recursive: true, force: true }));
  execGit(["init", "-q"], { cwd: root });
  excludeFixtureOwnership(root);
  const write = (path, text) => writeFixture(root, path, text);
  const event = (reportPath, index) => ({
    schemaVersion: 1,
    recordedAt: `2026-09-20T00:00:0${index}.000Z`,
    type: "VerificationRequested",
    workOrderId: "WO-999",
    reportPath,
    costLine: COST_LINE_REQUIRED,
  });
  const receipt = "docs/verifications/WO-999/VER-001.md";
  write(
    "docs/control/orders/WO-999.jsonl",
    [
      {
        schemaVersion: 1,
        recordedAt: "2026-09-20T00:00:00.000Z",
        type: "WorkOrderActivated",
        workOrderId: "WO-999",
        workOrderPath: "docs/work-orders/WO-999-fixture.md",
      },
      event(receipt, 1),
      // A stamped path outside the receipt directories is never read.
      event("../outside.md", 2),
      event("docs/verifications", 3),
    ]
      .map(JSON.stringify)
      .join("\n") + "\n",
  );
  assert.deepEqual(requiredCostReceipts(root), [receipt]);
  write(receipt, line("unknown"));
  assert.throws(
    () => requireReceiptCostLine(root, receipt),
    /VER-001\.md: cost line records neither/,
  );
  // An unstamped path is not this rule's subject.
  requireReceiptCostLine(root, "docs/verifications/WO-998/VER-001.md");
  const { metaMain } = await import("./meta.mjs");
  const log = console.log;
  console.log = () => {};
  t.after(() => (console.log = log));
  await assert.rejects(
    metaMain(["--check"], root),
    /Receipt cost lines refused:\ndocs\/verifications\/WO-999\/VER-001\.md/,
  );
  write(receipt, line("unknown; cause no-session", "- "));
  requireReceiptCostLine(root, receipt);
  // With the receipt repaired, whatever else this bare root lacks is not a cost-line refusal.
  await metaMain(["--check"], root).catch((error) =>
    assert.doesNotMatch(error.message, /Receipt cost lines refused/),
  );
});

test("WO-160 credits named own writes but not foreign writes in a tool window or explicit observation", async (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  beginHarnessSession(root, "fixture", "executor");
  const observe = async (event, command) =>
    evaluateHarnessHook(
      config(root, event === "PreToolUse" ? "write-observer" : "read-observer"),
      input(root, event, "fixture", {
        tool_name: "Bash",
        tool_input: { command },
        tool_response: { success: true },
      }),
      root,
      feedbackBoundary,
    );
  const ownCommand = "printf 'own bytes\\n' > own.txt";
  await observe("PreToolUse", ownCommand);
  write(root, "own.txt", "own bytes\n");
  await observe("PostToolUse", ownCommand);
  let result = await requireLifecycleEvidence(
    root,
    "implementation-ready",
    "pass",
    "WO-999",
  );
  assert.ok(
    !result.advisories.some((message) => /Outputs not read/.test(message)),
    JSON.stringify(result.advisories),
  );
  assert.ok(
    state(root).reads.some(
      (row) =>
        row.path === "own.txt" &&
        row.evidenceRef === "host:observed-output-write",
    ),
  );
  const failed = (event) =>
    evaluateHarnessHook(
      config(root, event === "PreToolUse" ? "write-observer" : "read-observer"),
      input(root, event, "fixture", {
        tool_name: "Write",
        tool_input: { file_path: join(root, "failed.txt") },
        tool_response: { success: false },
      }),
      root,
      feedbackBoundary,
    );
  await failed("PreToolUse");
  write(root, "failed.txt", "foreign bytes during failed Write\n");
  await failed("PostToolUse");
  assert.ok(
    !state(root).reads.some(
      (row) =>
        row.path === "failed.txt" &&
        row.evidenceRef === "host:observed-output-write",
    ),
  );
  await observe("PreToolUse", "pwd");
  write(root, "own.txt", "another writer\n");
  await observe("PostToolUse", "pwd");
  result = await requireLifecycleEvidence(
    root,
    "implementation-ready",
    "pass",
    "WO-999",
  );
  assert.ok(
    result.advisories.some((message) =>
      /Outputs not read.*own.txt/.test(message),
    ),
  );
  write(root, "foreign.txt", "another writer's new output\n");
  observeHarnessSession(root, "fixture");
  assert.ok(
    !state(root).reads.some(
      (row) =>
        row.path === "foreign.txt" &&
        row.evidenceRef === "host:observed-output-write",
    ),
  );
  result = await requireLifecycleEvidence(
    root,
    "implementation-ready",
    "pass",
    "WO-999",
  );
  assert.ok(
    result.advisories.some((message) =>
      /Outputs not read.*foreign.txt/.test(message),
    ),
  );
});

test("WO-160 opaque shell output needs a delivered read", async (t) => {
  const root = repo(t, { runtime: true });
  emitHarness(root);
  beginHarnessSession(root, "fixture", "executor");
  for (const event of ["PreToolUse", "PostToolUse"]) {
    if (event === "PostToolUse") write(root, "opaque.txt", "opaque output\n");
    await evaluateHarnessHook(
      config(root, event === "PreToolUse" ? "write-observer" : "read-observer"),
      input(root, event, "fixture", {
        tool_name: "Bash",
        tool_input: { command: "node writer.mjs" },
        tool_response: { success: true },
      }),
      root,
      feedbackBoundary,
    );
  }
  const completion = async () =>
    requireLifecycleEvidence(root, "implementation-ready", "pass", "WO-999");
  assert.ok(
    (await completion()).advisories.some((message) =>
      /Outputs not read.*opaque.txt/.test(message),
    ),
  );
  observeHarnessDelivery(
    root,
    "fixture",
    JSON.stringify(readHarnessOutput(root, "opaque.txt", 0, 8192)),
  );
  assert.ok(
    !(await completion()).advisories.some((message) =>
      /Outputs not read/.test(message),
    ),
  );
});

test("WO-173 completion prints nothing about the document gate: the inline run at a met claim replaces WO-160's tree-hash lookup, and nothing blocks", async (t) => {
  const root = repo(t);
  const completion = async (action = "implementation-ready") =>
    (
      await requireLifecycleEvidence(root, action, "pass", "WO-999")
    ).advisories.filter((message) => /test:docs/.test(message));
  assert.deepEqual(await completion(), []);
  const current = {
    ...gate(root, "npm run test:docs"),
    recordedAt: "2030-01-01T00:00:00.000Z",
  };
  recordGateChecks(root, [{ ...current, treeHash: "a".repeat(40) }]);
  assert.deepEqual(await completion(), []);
  recordGateChecks(root, [current]);
  assert.deepEqual(await completion(), []);
  for (const [index, patch] of [
    { exitCode: 1 },
    { partial: true },
    { executed: false },
  ].entries()) {
    recordGateChecks(root, [
      {
        ...current,
        ...patch,
        evidenceRef: `docs-negative-${index}`,
        recordedAt: `2030-01-01T00:00:0${index + 1}.000Z`,
      },
    ]);
    assert.deepEqual(await completion(), []);
  }
  // An unreadable archive is no longer read here either: the completion
  // still records its diff-check row and returns.
  const archive = `docs/control/local/harness/check-history/${gateTreeHash(root)}.json`;
  write(root, archive, "{unreadable");
  for (const action of ["implementation-ready", "repair-complete"]) {
    const result = await requireLifecycleEvidence(
      root,
      action,
      "pass",
      "WO-999",
    );
    assert.deepEqual(
      result.advisories.filter((message) => /test:docs/.test(message)),
      [],
    );
    assert.match(result.treeHash, /^[a-f0-9]{40,64}$/);
  }
});

test("WO-175 refuses unresolved metrics, resolves budget measurements and settles reopened predicates", async (t) => {
  const root = repo(t);
  const base = {
    id: "WO-999-D001",
    date: "2026-09-30",
    dispatch: "fixture",
    decision: "fixture",
    evidence: ["fixture"],
    rejected: [],
    reopenWhen: {
      metric: "coldStartBytes.executor",
      operator: ">",
      value: 24_576,
    },
  };
  const save = (rows) =>
    write(
      root,
      "docs/evidence/WO-999/decisions.md",
      rows
        .map(
          (row) =>
            `## ${row.id}\n\n\x60\x60\x60json\n${json(row)}\x60\x60\x60\n`,
        )
        .join("\n"),
    );
  save([
    {
      ...base,
      reopenWhen: { ...base.reopenWhen, metric: "coldStartBytes.misspelled" },
    },
  ]);
  assert.throws(
    () => readDecisions(root),
    /WO-999-D001.*coldStartBytes\.misspelled/,
  );
  save([base]);
  const { evaluateDecisionConditions } = await import("./lib/meta.mjs");
  const decisions = readDecisions(root);
  const budgetRows = [
    { metric: "coldStartBytes.executor", value: 26_903 },
    { metric: "sequenceBytes", value: 9_000 },
  ];
  const holding = evaluateDecisionConditions(decisions, [], budgetRows);
  assert.equal(holding[0].holds, true);
  assert.deepEqual(holding[0].values, [26_903]);
  const sequence = {
    ...base,
    id: "WO-999-D002",
    reopenWhen: { metric: "sequenceBytes", operator: ">=", value: 9_000 },
  };
  assert.equal(
    evaluateDecisionConditions([sequence], [], budgetRows)[0].holds,
    true,
  );
  const later = {
    ...base,
    id: "WO-999-D003",
    reopenWhen: "New observation",
    reopens: { decisionId: base.id, observation: "Threshold occurred" },
  };
  save([base, later]);
  assert.equal(
    evaluateDecisionConditions(readDecisions(root), [], budgetRows)[0].reopened,
    true,
  );
  assert.equal(evaluateDecisionConditions([base], [], [])[0].holds, null);
  assert.equal(
    evaluateDecisionConditions(
      [{ ...base, reopenWhen: { ...base.reopenWhen, consecutive: 2 } }],
      [],
      budgetRows,
    )[0].holds,
    null,
  );
  const numeric = {
    ...base,
    reopenWhen: { metric: "tokens", operator: ">", value: 10, consecutive: 2 },
  };
  assert.equal(
    evaluateDecisionConditions(
      [numeric],
      [{ metrics: { tokens: 11 } }, { metrics: { tokens: 12 } }],
      [],
    )[0].holds,
    true,
  );
  assert.equal(
    evaluateDecisionConditions(
      [numeric],
      [{ metrics: { tokens: null } }, { metrics: { tokens: 12 } }],
      [],
    )[0].holds,
    null,
  );
  // Exercise the meter's real budget line and candidate list, not just the helper.
  write(root, "CLAUDE.md", "x".repeat(25_000));
  write(root, ".claude/skills/dotln-executor/SKILL.md", "fixture");
  write(root, ".agents/skills/dotln-executor/SKILL.md", "fixture");
  save([base]);
  const met = await collectMeta(root);
  assert.ok(met.reopenCandidates.some((row) => row.decision === base.id));
  assert.match(
    metaHealth(met),
    new RegExp(`${met.reopenCandidates.length} reopen candidates`),
  );
  save([base, later]);
  assert.ok(
    !(await collectMeta(root)).reopenCandidates.some(
      (row) => row.decision === base.id,
    ),
  );
});

test("WO-175 condition rows validate sources, preserve unknowns and count at planning entry", async (t) => {
  const root = repo(t);
  const {
    planningConditions,
    renderPlanningConditions,
    validateConditionTable,
    conditionsAtStart,
  } = await import("./lib/planning-conditions.mjs");
  const base = {
    id: "WO-999-D001",
    date: "2026-09-30",
    dispatch: "fixture",
    decision: "fixture",
    evidence: ["fixture"],
    rejected: [],
    reopenWhen: "Fixture threshold",
  };
  write(
    root,
    "docs/evidence/WO-999/decisions.md",
    `## ${base.id}\n\n\x60\x60\x60json\n${json(base)}\x60\x60\x60\n`,
  );
  const row = {
    id: "fixture",
    sources: [base.id],
    method: "fixture",
    threshold: 8,
    unit: "s",
  };
  assert.throws(
    () =>
      validateConditionTable(
        [{ ...row, sources: ["WO-999-D404"] }],
        readDecisions(root),
        { entries: [] },
      ),
    /fixture.*WO-999-D404/,
  );
  const holding = await planningConditions(root, {
    table: [row],
    measure: async () => ({ value: 9, samples: [9, 10, 8] }),
  });
  assert.equal(holding.holding, 1);
  assert.equal(holding.unevaluated.decisionConditions, 0);
  assert.match(renderPlanningConditions(holding), /WO-999-D001.*9.*> 8.*true/);
  assert.match(
    renderPlanningConditions(holding),
    /Not evaluated: 0 decision conditions/,
  );
  const missing = await planningConditions(root, {
    table: [row],
    measure: async () => {
      throw new Error("missing sample");
    },
  });
  assert.equal(missing.rows[0].holds, null);
  assert.match(renderPlanningConditions(missing), /unknown \(missing sample\)/);
  const block = await conditionsAtStart(root);
  assert.equal(block.command, "npm run plan -- conditions");
  assert.ok(block.unavailable);
  assert.ok(Buffer.byteLength(json(block)) <= 1024);
});

function materialRepository(root, path, bytes = "nested fixture\n") {
  const nested = join(root, path);
  mkdirSync(nested, { recursive: true });
  runGit(nested, ["init", "-q"], fixtureGitOptions);
  excludeFixtureOwnership(nested);
  write(nested, "saved.txt", bytes);
  runGit(nested, ["add", "saved.txt"], fixtureGitOptions);
  runGit(
    nested,
    [
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=f@example.invalid",
      "-c",
      "maintenance.auto=false",
      "commit",
      "-qm",
      "nested fixture",
    ],
    fixtureGitOptions,
  );
  return nested;
}

test("a nested repository outside intake that the tracked tree does not declare is scratch; intake and declared submodules are kept", (t) => {
  const from = repo(t);
  write(
    from,
    ".gitignore",
    readFileSync(join(from, ".gitignore"), "utf8") +
      "scratch-material/\nwork/\n",
  );
  materialRepository(from, "scratch-material/x");
  materialRepository(from, "work/plain");
  materialRepository(from, "docs/control/local/prototypes/repo");
  materialRepository(from, "docs/intake/x", "protected intake\n");
  // A repository under a path no ignore rule covers, as one cloned after
  // review, is scratch like the ignored ones.
  materialRepository(from, "outside-lanes/probe");
  mkdirSync(join(from, ".runtime/empty"), { recursive: true });
  runGit(join(from, ".runtime/empty"), ["init", "-q"], fixtureGitOptions);
  excludeFixtureOwnership(join(from, ".runtime/empty"));
  assert.deepEqual(
    inventoryMaterial(from).map((row) => [
      row.path,
      row.disposition,
      row.source,
    ]),
    [
      [".runtime/empty", "disposable", "lane"],
      ["docs/control/local/prototypes/repo", "disposable", "lane"],
      ["docs/intake/x", "preserve", "lane"],
      ["outside-lanes/probe", "disposable", "lane"],
      ["scratch-material/x", "disposable", "lane"],
      ["work/plain", "disposable", "lane"],
    ],
  );
  assert.match(
    describeIgnoredMaterial(from, "scratch-material/x/").classification,
    /other lane: scratch repository$/,
  );
  assert.match(
    describeIgnoredMaterial(from, "outside-lanes/probe/").classification,
    /other lane: scratch repository$/,
  );
  assert.match(
    describeIgnoredMaterial(from, ".runtime/empty/").classification,
    /scratch repository \(only \.git, no commit\)/,
  );
  assert.match(
    describeIgnoredMaterial(from, "docs/intake/x/").remedy,
    /preserved as a directory unit/,
  );
  // A declared submodule is the operator's, whether its directory is tracked
  // as a gitlink or only named by .gitmodules.
  const upstream = repo(t);
  runGit(
    from,
    [
      "-c",
      "protocol.file.allow=always",
      "submodule",
      "add",
      "-q",
      upstream,
      "vendor/sub",
    ],
    fixtureGitOptions,
  );
  runGit(
    from,
    ["-c", "maintenance.auto=false", "commit", "-qm", "submodule"],
    fixtureGitOptions,
  );
  assert.ok(
    !inventoryMaterial(from).some((row) => row.path === "vendor/sub"),
    "a populated tracked submodule is not ignored material",
  );
  write(
    from,
    ".gitmodules",
    readFileSync(join(from, ".gitmodules"), "utf8") +
      '[submodule "work/declared"]\n\tpath = work/declared\n\turl = ./upstream\n',
  );
  materialRepository(from, "work/declared");
  const declared = inventoryMaterial(from).find(
    (row) => row.path === "work/declared",
  );
  assert.deepEqual(
    [declared.disposition, declared.submodule],
    ["preserve", true],
  );
  assert.match(
    describeIgnoredMaterial(from, "work/declared/").classification,
    /declared submodule/,
  );
  // An operator word preserves a scratch repository; disposable is refused
  // for intake and submodules; a word that names nothing is refused; a word
  // scoped through an alias of the worktree is this worktree's word.
  const word = (path, disposition, worktree) => ({
    path,
    disposition,
    source: "declared",
    reason: "operator close word",
    ...(worktree ? { worktree } : {}),
  });
  const disposition = (root, options) =>
    inventoryMaterial(root, options).find(
      (row) => row.path === "scratch-material/x",
    ).disposition;
  assert.equal(
    disposition(from, {
      overrides: [word("scratch-material/x", "preserve")],
      overrideWorktree: from,
    }),
    "preserve",
  );
  assert.equal(
    inventoryMaterial(from, {
      overrides: [word("outside-lanes/probe", "preserve")],
      overrideWorktree: from,
    }).find((row) => row.path === "outside-lanes/probe").disposition,
    "preserve",
  );
  assert.throws(
    () =>
      inventoryMaterial(from, {
        overrides: [word("docs/intake/x", "disposable")],
        overrideWorktree: from,
      }),
    /Protected intake/,
  );
  assert.throws(
    () =>
      inventoryMaterial(from, {
        overrides: [word("work/declared", "disposable")],
        overrideWorktree: from,
      }),
    /declared submodule cannot/,
  );
  assert.throws(
    () =>
      inventoryMaterial(from, {
        overrides: [word("scratch-material/missing", "preserve")],
        overrideWorktree: from,
      }),
    /names no nested repository/,
  );
  const alias = `${from}-alias`;
  symlinkSync(from, alias);
  t.after(() => rmSync(alias, { force: true }));
  assert.equal(
    disposition(from, {
      overrides: [word("scratch-material/x", "preserve", alias)],
    }),
    "preserve",
  );
  // Another worktree's word never applies here.
  const derived = repo(t);
  write(
    derived,
    ".gitignore",
    readFileSync(join(derived, ".gitignore"), "utf8") + "scratch-material/\n",
  );
  materialRepository(derived, "scratch-material/x", "foreign\n");
  assert.equal(
    disposition(derived, {
      overrides: [word("scratch-material/x", "preserve", from)],
      overrideWorktree: from,
    }),
    "disposable",
  );
  assert.equal(
    parseMaterialFlags(
      ["--material", `${alias}/::scratch-material/x=preserve`],
      [],
    ).material[0].worktree,
    realpathSync(from),
  );
  assert.throws(
    () =>
      parseMaterialFlags(
        [
          "--material",
          `${from}::scratch-material/x=preserve`,
          "--material",
          `${alias}/::scratch-material/x=disposable`,
        ],
        [],
      ),
    /Duplicate material path/,
  );
});

test("a linked worktree of another repository is never scratch: its commits live in its owner, so it is kept and a disposable word on it refuses", (t) => {
  const from = repo(t);
  write(
    from,
    ".gitignore",
    readFileSync(join(from, ".gitignore"), "utf8") + "scratch-material/\n",
  );
  materialRepository(from, "scratch-material/owner");
  runGit(
    join(from, "scratch-material/owner"),
    ["worktree", "add", "--detach", join(from, "scratch-material/linked")],
    fixtureGitOptions,
  );
  const linked = describeIgnoredMaterial(from, "scratch-material/linked/");
  assert.equal(linked.disposable, false);
  assert.match(linked.classification, /linked worktree of another repository/);
  assert.match(linked.remedy, /preserve it with git worktree move/);
  assert.deepEqual(
    inventoryMaterial(from).map((row) => [row.path, row.disposition]),
    [
      ["scratch-material/linked", "preserve"],
      ["scratch-material/owner", "disposable"],
    ],
  );
  assert.throws(
    () =>
      inventoryMaterial(from, {
        overrideWorktree: from,
        overrides: [
          {
            path: "scratch-material/linked",
            disposition: "disposable",
            source: "declared",
            reason: "fixture word",
          },
        ],
      }),
    /linked worktree of another repository cannot be declared disposable/,
  );
});

test("reconciliation removes scratch repositories and records each with its head and whether a remote held it; preserved units and words stay", (t) => {
  const from = repo(t),
    main = repo(t);
  write(
    from,
    ".gitignore",
    readFileSync(join(from, ".gitignore"), "utf8") + "scratch-material/\n",
  );
  const pushed = materialRepository(from, "scratch-material/pushed");
  const origin = join(main, ".runtime/nested-origin.git");
  mkdirSync(origin, { recursive: true });
  runGit(main, ["init", "-q", "--bare", origin], fixtureGitOptions);
  runGit(pushed, ["remote", "add", "origin", origin], fixtureGitOptions);
  runGit(
    pushed,
    ["push", "-q", "origin", "HEAD:refs/heads/main"],
    fixtureGitOptions,
  );
  runGit(pushed, ["fetch", "-q", "origin"], fixtureGitOptions);
  const unpushed = materialRepository(from, "scratch-material/unpushed");
  mkdirSync(join(from, "scratch-material/empty"), { recursive: true });
  runGit(
    join(from, "scratch-material/empty"),
    ["init", "-q"],
    fixtureGitOptions,
  );
  excludeFixtureOwnership(join(from, "scratch-material/empty"));
  materialRepository(from, "docs/intake/x", "protected intake\n");
  const kept = materialRepository(from, "scratch-material/kept");
  // A scratch repository's own hooks and file monitor never run during the
  // close: the planted hook and monitor leave no marker.
  const marker = join(main, ".runtime/nested-hook.marker");
  for (const nested of [pushed, unpushed, kept]) {
    mkdirSync(join(nested, ".git/hooks"), { recursive: true });
    write(
      from,
      `${nested.slice(from.length + 1)}/.git/hooks/reference-transaction`,
      `#!/bin/sh\necho reference-transaction \$1 >> '${marker}'\n`,
    );
    chmodSync(join(nested, ".git/hooks/reference-transaction"), 0o755);
    write(
      main,
      ".runtime/fsmonitor.sh",
      `#!/bin/sh\necho fsmonitor >> '${marker}'\necho /\n`,
    );
    chmodSync(join(main, ".runtime/fsmonitor.sh"), 0o755);
    runGit(
      nested,
      ["config", "core.fsmonitor", join(main, ".runtime/fsmonitor.sh")],
      fixtureGitOptions,
    );
  }
  runGit(kept, ["update-ref", "refs/fixture/probe", "HEAD"], fixtureGitOptions);
  assert.ok(existsSync(marker), "the planted hook is live");
  rmSync(marker);
  const heads = Object.fromEntries(
    [pushed, unpushed, kept].map((nested) => [
      nested,
      runGit(nested, ["rev-parse", "HEAD"], fixtureGitOptions),
    ]),
  );
  rmSync(marker, { force: true });
  const material = inventoryMaterial(from, {
    overrides: [
      {
        path: "scratch-material/kept",
        disposition: "preserve",
        source: "declared",
        reason: "operator close word",
      },
    ],
    overrideWorktree: from,
  });
  const preview = reconcileWorktreeMaterial(from, main, "WO-999", {
    dryRun: true,
    material,
  });
  assert.deepEqual(
    preview.removals.map((row) => [
      row.path,
      row.head,
      row.remoteHeld,
      row.outcome,
    ]),
    [
      ["scratch-material/empty", null, null, "would-remove"],
      ["scratch-material/pushed", heads[pushed], true, "would-remove"],
      ["scratch-material/unpushed", heads[unpushed], false, "would-remove"],
    ],
  );
  for (const name of ["empty", "pushed", "unpushed", "kept"])
    assert.ok(
      existsSync(join(from, "scratch-material", name)),
      `${name} survives the preview`,
    );
  const receipt = reconcileWorktreeMaterial(from, main, "WO-999", { material });
  verifyPreservedMaterial(from, main, receipt);
  assert.equal(receipt.removals, undefined, "preservation removes nothing");
  const removals = removeScratchRepositories(from, scratchMaterial(receipt));
  assert.deepEqual(
    removals.map((row) => [row.path, row.outcome]),
    [
      ["scratch-material/empty", "removed"],
      ["scratch-material/pushed", "removed"],
      ["scratch-material/unpushed", "removed"],
    ],
  );
  assert.equal(removals[1].worktree, realpathSync(from));
  assert.equal(receipt.recovery, undefined);
  for (const name of ["empty", "pushed", "unpushed"])
    assert.equal(existsSync(join(from, "scratch-material", name)), false, name);
  assert.ok(existsSync(join(from, "scratch-material/kept")));
  assert.ok(existsSync(join(from, "docs/intake/x")));
  assert.equal(
    runGit(
      join(
        main,
        "docs/control/local/retained/WO-999/material/scratch-material/kept",
      ),
      ["show", "HEAD:saved.txt"],
      fixtureGitOptions,
    ),
    "nested fixture",
  );
  assert.equal(
    runGit(
      join(main, "docs/intake/x"),
      ["show", "HEAD:saved.txt"],
      fixtureGitOptions,
    ),
    "protected intake",
  );
  assert.match(
    renderIntakeReconciliation(preview),
    /Scratch removal: \{"worktree":/,
  );
  assert.equal(existsSync(marker), false, "no nested hook or monitor ran");
  // A repository that cannot be removed names itself and leaves the rest.
  const sealed = materialRepository(from, "scratch-material/sealed");
  chmodSync(sealed, 0o555);
  try {
    if (process.getuid?.() !== 0) {
      assert.throws(
        () => removeScratchRepositories(from, inventoryMaterial(from)),
        /Scratch repository "scratch-material\/sealed" could not be removed \("scratch-material\/sealed" is not writable\); source retained/,
      );
      assert.ok(
        existsSync(join(sealed, ".git/HEAD")),
        "a refused removal deletes nothing",
      );
      assert.ok(existsSync(join(sealed, "saved.txt")));
      assert.ok(
        existsSync(join(from, "scratch-material/kept/.git")),
        "a refusal retains every scratch repository, not only the sealed one",
      );
    }
  } finally {
    if (existsSync(sealed)) chmodSync(sealed, 0o755);
  }
});

test("an executor completion records lane material and advises once for scratch repositories still present, without refusing", (t) => {
  const root = repo(t, { runtime: true });
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  copyFixtureFiles(
    source,
    root,
    "scripts/test-process-debt.fixture-inputs.json",
    "process-debt lifecycle CLI",
  );
  installBeaconFixture(root);
  write(
    root,
    "docs/work-orders/WO-999-fixture.md",
    "# WO-999 — fixture\n\n**Model:** any capable model.\n**Effort:** executor any; verifier any; reviewer any.\n",
  );
  write(
    root,
    ".gitignore",
    readFileSync(join(root, ".gitignore"), "utf8") + "private-fixture/\n",
  );
  materialRepository(root, ".runtime/lane");
  materialRepository(root, "private-fixture/unknown");
  materialRepository(root, "docs/intake/keep", "protected intake\n");
  const call = (script, ...args) =>
    spawnSync(process.execPath, [join(root, "scripts", script), ...args], {
      cwd: root,
      encoding: "utf8",
      env: {
        ...process.env,
        CODEX_THREAD_ID: "",
        COPILOT_AGENT_SESSION_ID: "",
        CLAUDE_EFFORT: "",
      },
      timeout: 30_000,
    });
  const actor = [
    "--harness",
    "fixture",
    "--harness-version",
    "1",
    "--model",
    "fixture",
    "--effort",
    "high",
    "--source",
    "operator-attested",
  ];
  const ready = call("resume.mjs", "implementation-ready", ...actor);
  assert.equal(ready.status, 0, ready.stderr);
  const advisories =
    ready.stderr.match(/^Advisory: Scratch repositories present: .*$/gm) ?? [];
  assert.equal(advisories.length, 1, ready.stderr);
  assert.match(advisories[0], /"\.runtime\/lane", "private-fixture\/unknown"/);
  assert.match(
    advisories[0],
    /rm -rf -- '\.runtime\/lane'; rm -rf -- 'private-fixture\/unknown'/,
  );
  assert.doesNotMatch(
    advisories[0],
    /docs\/intake\/keep|npm run worktree -- material/,
  );
  const eventRows = () =>
    readFileSync(join(root, "docs/control/orders/WO-999.jsonl"), "utf8")
      .trim()
      .split("\n")
      .map(JSON.parse);
  const implementation = eventRows().find(
    (row) => row.type === "ImplementationReady",
  );
  assert.deepEqual(
    implementation.evidence.material.map((row) => [
      row.path,
      row.disposition,
      row.source,
    ]),
    [
      [".runtime/lane", "disposable", "lane"],
      ["docs/intake/keep", "preserve", "lane"],
      ["private-fixture/unknown", "disposable", "lane"],
    ],
  );
  // A later completion inventories again: a removed repository is gone from
  // its record, and no declaration from the earlier completion is read.
  rmSync(join(root, "private-fixture/unknown"), { recursive: true });
  runGit(root, ["add", "."], fixtureGitOptions);
  runGit(
    root,
    ["-c", "maintenance.auto=false", "commit", "-qm", "file handoff"],
    fixtureGitOptions,
  );
  const appended =
    [
      {
        type: "VerificationRequested",
        verificationId: "VER-001",
        reportPath: "docs/verifications/WO-999/VER-001.md",
      },
      {
        type: "VerificationCompleted",
        verificationId: "VER-001",
        reportPath: "docs/verifications/WO-999/VER-001.md",
        verdict: "fail",
      },
      {
        type: "RepairRequested",
        sourceFindingId: "VER-001",
        sourceReportPath: "docs/verifications/WO-999/VER-001.md",
      },
    ]
      .map((row) =>
        JSON.stringify({
          schemaVersion: 1,
          recordedAt: new Date().toISOString(),
          workOrderId: "WO-999",
          ...row,
        }),
      )
      .join("\n") + "\n";
  writeFileSync(join(root, "docs/control/orders/WO-999.jsonl"), appended, {
    flag: "a",
  });
  const repaired = call("resume.mjs", "repair-complete", ...actor);
  assert.equal(repaired.status, 0, repaired.stderr);
  const repair = eventRows().at(-1);
  assert.equal(repair.type, "RepairCompleted");
  assert.deepEqual(
    repair.evidence.material.map((row) => [row.path, row.disposition]),
    [
      [".runtime/lane", "disposable"],
      ["docs/intake/keep", "preserve"],
    ],
  );
  assert.equal(
    (repaired.stderr.match(/Scratch repositories present/g) ?? []).length,
    1,
  );
});

test("the completion whitespace check reads untracked files and exempts byte-exact captures by attribute", async (t) => {
  const root = repo(t);
  write(
    root,
    ".gitattributes",
    readFileSync(new URL("../.gitattributes", import.meta.url), "utf8"),
  );
  runGit(root, ["add", ".gitattributes"], fixtureGitOptions);
  runGit(
    root,
    ["-c", "maintenance.auto=false", "commit", "-qm", "attributes"],
    fixtureGitOptions,
  );
  for (const path of [
    "docs/evidence/WO-999/capture.txt",
    "docs/evidence/WO-999/run.tap",
    "docs/evidence/WO-999/run.log",
    "corpus/manifests/runs/x.log",
  ])
    write(root, path, "a byte-exact line with trailing space \n");
  // Git lists an untracked nested repository as a directory entry, which the
  // check leaves out of the intent-to-add list. Judge whitespace while the
  // repository remains; the later gate tree judgment retains its refusal.
  mkdirSync(join(root, "nested"));
  runGit(join(root, "nested"), ["init", "-q"], fixtureGitOptions);
  excludeFixtureOwnership(join(root, "nested"));
  write(root, "nested/inner.txt", "inner trailing space \n");
  assert.ok(
    runGitPathList(root, [
      "ls-files",
      "--others",
      "--exclude-standard",
      "-z",
    ]).includes("nested/"),
  );
  const { checkLifecycleWhitespace } =
    await import("./lib/lifecycle-evidence.mjs");
  checkLifecycleWhitespace(root);
  assert.ok(existsSync(join(root, "nested/.git")));
  await assert.rejects(
    requireLifecycleEvidence(root, "implementation-ready", undefined, "WO-999"),
    /candidate|regular|nested/u,
  );
  rmSync(join(root, "nested"), { recursive: true, force: true });
  await requireLifecycleEvidence(
    root,
    "implementation-ready",
    undefined,
    "WO-999",
  );
  write(root, "fresh.mjs", "export const value = 1; \n");
  await assert.rejects(
    requireLifecycleEvidence(root, "implementation-ready", undefined, "WO-999"),
    /git diff --check failed[\s\S]*fresh\.mjs:1: trailing whitespace/,
  );
  // The real index is untouched: the file stays untracked.
  assert.equal(
    runGit(root, ["ls-files", "--", "fresh.mjs"], fixtureGitOptions),
    "",
  );
  assert.match(
    runGit(
      root,
      ["status", "--porcelain", "--", "fresh.mjs"],
      fixtureGitOptions,
    ),
    /^\?\? fresh\.mjs$/m,
  );
  write(root, "fresh.mjs", "export const value = 1;\n");
  await requireLifecycleEvidence(
    root,
    "implementation-ready",
    undefined,
    "WO-999",
  );
});

test("WO-219 corrected completion actors agree in usage and meta without rewriting history", async (t) => {
  const root = repo(t),
    workOrder = "WO-999";
  const path = "docs/control/orders/WO-999.jsonl";
  const actor = {
    harness: "codex-cli",
    harnessVersion: "fixture",
    model: "before",
    effort: "high",
    source: "unknown",
    raw: "ultra",
    mode: "subagents",
  };
  const initial = readFileSync(join(root, path), "utf8");
  const additions = [
    {
      type: "ImplementationReady",
      recordedAt: "2026-09-09T00:01:00.000Z",
      actor,
    },
    {
      type: "RecordCorrected",
      subject: { ordinal: 2, type: "ImplementationReady" },
      fields: { model: "corrected", harnessVersion: "corrected-version" },
      previous: { model: "before", harnessVersion: "fixture" },
      reason: "Correct recorded model",
      actor,
    },
    {
      type: "RecordCorrected",
      subject: { ordinal: 2, type: "ImplementationReady" },
      fields: { effort: "xhigh", source: "operator-attested" },
      previous: { effort: "high", source: "unknown" },
      reason: "Correct recorded effort",
      actor,
    },
  ].map((event) => ({ schemaVersion: 1, workOrderId: workOrder, ...event }));
  const raw = initial + jsonLines(additions);
  write(root, path, raw);
  const { readControl } = await import("./lib/control-store.mjs");
  const { controlUsageProjection } = await import("./lib/control-usage.mjs");
  const usage = controlUsageProjection(readControl(root));
  assert.equal(usage.byActor.length, 1);
  assert.equal(usage.byActor[0].model, "corrected");
  assert.equal(usage.byActor[0].effort, "xhigh");
  assert.equal(usage.byActor[0].harnessVersion, "corrected-version");
  assert.equal(usage.byActor[0].attempts, 1);
  const phase = (await metaRow(root)).phases[0];
  assert.equal(phase.actor.model, "corrected");
  assert.equal(phase.actor.effort, "xhigh");
  assert.equal(phase.actor.harnessVersion, "corrected-version");
  assert.equal(phase.actor.source, "operator-attested");
  assert.deepEqual(phase.actor.correctedBy, [3, 4]);
  assert.equal(phase.actor.raw, undefined);
  assert.equal(phase.actor.mode, undefined);
  assert.equal(readFileSync(join(root, path), "utf8"), raw);
  assert.equal(JSON.parse(raw.split("\n")[1]).actor.model, "before");
});

test("WO-219 actor corrections retain segment ordinals and do not cross activations", async () => {
  const { correctedActorEvents } = await import("./lib/control-actor.mjs");
  const actor = { model: "before", effort: "high" };
  const events = [
    { type: "WorkOrderActivated", workOrderId: "WO-998" },
    { type: "WorkOrderActivated", workOrderId: "WO-999" },
    { type: "ImplementationReady", workOrderId: "WO-999", actor },
    {
      type: "RecordCorrected",
      workOrderId: "WO-999",
      subject: { ordinal: 3, type: "ImplementationReady" },
      fields: { model: "corrected" },
    },
    { type: "WorkOrderActivated", workOrderId: "WO-999" },
    {
      type: "RecordCorrected",
      workOrderId: "WO-999",
      subject: { ordinal: 3, type: "ImplementationReady" },
      fields: { model: "wrong activation" },
    },
  ];
  const before = JSON.stringify(events),
    projected = correctedActorEvents(events);
  assert.equal(projected[2].actor.model, "corrected");
  assert.deepEqual(projected[2].actor.correctedBy, [4]);
  assert.equal(JSON.stringify(events), before);
});

test("WO-219 normal snapshots digest only retained copies represented in their usage", async (t) => {
  const root = repo(t),
    workOrder = "WO-999",
    path = "docs/evidence/WO-999/meta.json";
  writeJournal(root, "retained-proof", [
    { workOrder, role: "executor", event: "SessionStart" },
  ]);
  const carried = jsonLines([
    usageRow(workOrder, "reviewer", "2026-09-20T00:00:00.000Z", 7),
  ]);
  const mixed = jsonLines([
    usageRow(workOrder, "verifier", "2026-09-20T01:00:00.000Z", 2),
    usageRow("WO-998", "verifier", "2026-09-20T02:00:00.000Z", 9),
  ]);
  write(
    root,
    `docs/control/local/retained/${workOrder}/process/usage.jsonl`,
    carried,
  );
  write(
    root,
    `docs/control/local/retained/${workOrder}/process.from-WO-998/usage.jsonl`,
    mixed,
  );
  const result = writeOrderSnapshot(root, await collectMeta(root), workOrder);
  assert.equal(result.written, true, result.reason);
  const snapshot = JSON.parse(readFileSync(join(root, path), "utf8"));
  assert.deepEqual(snapshot.usageCopies, [
    { path: "process/usage.jsonl", sha256: digest(carried), rows: 1 },
  ]);
  assert.equal(snapshot.uncarriedCopies.length, 1);
  assert.equal(
    snapshot.uncarriedCopies[0].path,
    "process.from-WO-998/usage.jsonl",
  );
});

test("WO-219 a linked worktree refreshes closed usage after late rows without writing main or losing historical metrics", async (t) => {
  const main = repo(t),
    workOrder = "WO-999",
    path = "docs/evidence/WO-999/meta.json";
  closeFixtureOrder(main);
  const prior = {
    schemaVersion: 1,
    kind: "order-meter-snapshot",
    observedAt: "2026-09-20T00:00:00.000Z",
    revision: "a".repeat(40),
    source: "the original order's journal snapshot",
    orders: [
      {
        workOrder,
        phase: "final-review",
        metrics: { gateMs: 7, tokens: 11 },
        directions: { total: 2 },
        dispatches: [{ role: "executor", commandsRun: 3 }],
        usageByRole: {},
      },
    ],
  };
  write(main, path, json(prior));
  runGit(main, ["branch", "-m", "main"], fixtureGitOptions);
  runGit(main, ["add", "."], fixtureGitOptions);
  runGit(main, ["commit", "-qm", "closed usage fixture"], fixtureGitOptions);
  const checkout = `${main}-usage-refresh`;
  t.after(() =>
    rmSync(checkout, {
      recursive: true,
      force: true,
      maxRetries: 10,
      retryDelay: 100,
    }),
  );
  runGit(
    main,
    ["worktree", "add", "-b", "wo-998", checkout, "HEAD"],
    fixtureGitOptions,
  );
  const copy = `docs/control/local/retained/${workOrder}/process/usage.jsonl`;
  const early = jsonLines([
    usageRow(workOrder, "executor", "2026-09-20T01:00:00.000Z", 10),
  ]);
  const late = jsonLines([
    usageRow(workOrder, "release-close", "2026-09-20T02:00:00.000Z", 3),
  ]);
  write(main, copy, early);
  const currentUsagePath = "docs/control/local/process/usage.jsonl";
  const currentUsageBytes =
    late +
    jsonLines([
      usageRow("WO-998", "release-close", "2026-09-20T02:00:00.000Z", 99),
    ]);
  write(main, currentUsagePath, currentUsageBytes);
  const mainSnapshot = readFileSync(join(main, path), "utf8");
  const observedAt = "2026-09-21T00:00:00.000Z";
  const result = writeOrderSnapshot(
    checkout,
    { orders: [], observedAt },
    workOrder,
  );
  assert.equal(result.written, true, result.reason);
  let refreshed = JSON.parse(readFileSync(join(checkout, path), "utf8"));
  assert.deepEqual(refreshed.orders[0].metrics, prior.orders[0].metrics);
  assert.deepEqual(refreshed.orders[0].directions, prior.orders[0].directions);
  assert.equal(refreshed.observedAt, prior.observedAt);
  assert.equal(refreshed.revision, prior.revision);
  assert.equal(refreshed.source, prior.source);
  assert.equal(refreshed.usageRecovered.observedAt, observedAt);
  assert.ok(
    refreshed.orders[0].usageByRole["release-close"],
    "late current-main release-close usage is carried",
  );
  assert.equal(refreshed.orders[0].usageByRole["release-close"].totalTokens, 3);
  assert.equal(refreshed.usageCopies[0].sha256, digest(early));
  assert.match(
    refreshed.usageRecovered.source,
    /current main-checkout usage observations/,
  );
  assert.equal(
    readFileSync(join(main, currentUsagePath), "utf8"),
    currentUsageBytes,
  );
  assert.equal(readFileSync(join(main, path), "utf8"), mainSnapshot);
  assert.equal(readFileSync(join(main, copy), "utf8"), early);
  assert.equal(
    writeOrderSnapshot(main, { orders: [], observedAt }, workOrder).written,
    false,
    "main is never the refresh destination",
  );
  const { pruneHarness } = await import("./lib/harness-prune.mjs");
  const listing = () =>
    pruneHarness(main, { publishedRelease: () => "v1.0.0" });
  const retained = async () =>
    (await listing()).retained.find((row) => row.path.endsWith("/WO-999"))
      ?.reason;
  const candidate = async () =>
    (await listing()).candidates.some((row) => row.workOrder === workOrder);
  assert.equal(
    await retained(),
    "usage copy is not in the committed snapshot",
    "an uncommitted refresh does not release the lane",
  );
  assert.equal(
    runGit(checkout, ["show", `HEAD:${path}`], fixtureGitOptions),
    json(prior).trimEnd(),
    "refresh commits nothing",
  );
  const acceptSnapshot = () => {
    runGit(checkout, ["add", path], fixtureGitOptions);
    runGit(
      checkout,
      ["commit", "-qm", "reviewed retained usage snapshot"],
      fixtureGitOptions,
    );
    runGit(main, ["merge", "--ff-only", "wo-998"], fixtureGitOptions);
  };
  acceptSnapshot();
  assert.equal(
    await candidate(),
    true,
    "the reviewed committed digest covers the lane",
  );
  const later = jsonLines([
    usageRow(workOrder, "reviewer", "2026-09-20T03:00:00.000Z", 4),
  ]);
  write(main, copy, early + later);
  assert.notEqual(
    refreshed.usageCopies[0].sha256,
    digest(early + later),
    "a later row invalidates the earlier retention proof",
  );
  assert.equal(
    await retained(),
    "usage copy is not in the committed snapshot",
    "another late row reopens retention",
  );
  const second = writeOrderSnapshot(
    checkout,
    { orders: [], observedAt: "2026-09-22T00:00:00.000Z" },
    workOrder,
  );
  assert.equal(second.written, true, second.reason);
  assert.equal(await retained(), "usage copy is not in the committed snapshot");
  acceptSnapshot();
  assert.equal(
    await candidate(),
    true,
    "a second reviewed refresh covers the late row",
  );
  const publishedSnapshot = readFileSync(join(main, path), "utf8");
  const mixedCopy = `docs/control/local/retained/${workOrder}/process.from-WO-998/usage.jsonl`;
  const tornCopy = `docs/control/local/retained/${workOrder}/process.from-WO-997/usage.jsonl`;
  write(
    main,
    mixedCopy,
    jsonLines([usageRow("WO-998", "executor", "2026-09-20T04:00:00.000Z", 9)]),
  );
  write(main, tornCopy, '{"workOrder":"WO-999","broken"');
  const again = writeOrderSnapshot(
    checkout,
    { orders: [], observedAt: "2026-09-22T00:00:00.000Z" },
    workOrder,
  );
  assert.equal(again.written, true, again.reason);
  refreshed = JSON.parse(readFileSync(join(checkout, path), "utf8"));
  assert.equal(refreshed.orders[0].usageByRole.reviewer.totalTokens, 4);
  assert.equal(refreshed.usageCopies[0].sha256, digest(early + later));
  assert.ok(
    refreshed.orders[0].usageByRole["release-close"],
    "late current-main release-close usage is carried",
  );
  assert.equal(refreshed.orders[0].usageByRole["release-close"].totalTokens, 3);
  assert.equal(refreshed.usageCopies.length, 1);
  assert.equal(refreshed.uncarriedCopies.length, 2);
  assert.deepEqual(refreshed.orders[0].metrics, prior.orders[0].metrics);
  assert.equal(refreshed.source, prior.source);
  assert.equal(readFileSync(join(main, path), "utf8"), publishedSnapshot);
  assert.equal(readFileSync(join(main, copy), "utf8"), early + later);
  assert.equal(
    readFileSync(join(main, currentUsagePath), "utf8"),
    currentUsageBytes,
  );
  assert.equal(
    await retained(),
    "usage copy is not in the committed snapshot",
    "mixed and unreadable copies remain retained",
  );
  assert.equal(
    runGit(checkout, ["show", `HEAD:${path}`], fixtureGitOptions),
    publishedSnapshot.trimEnd(),
    "the third refresh commits nothing",
  );
});

test("large explicit touching continuations name their input limit while smaller pages and changed-file queries keep their bindings", async (t) => {
  const root = repo(t);
  const orders = Array.from(
    { length: 500 },
    (_, index) => `WO-${String(index).padStart(3, "0")}`,
  );
  write(
    root,
    "docs/product/candidates.md",
    Array.from(
      { length: 24 },
      (_, index) =>
        `## Candidate — continued ${index}\nWaits for WO-001 and source.txt ${"目".repeat(120)}.`,
    ).join("\n\n") + "\n",
  );
  syncFollowups(root);
  const before = readFileSync(join(root, "docs/planning/followups.json"));
  await assert.rejects(
    planMain(["followups", "--touching", ...orders], root),
    /explicit --touching query needs 4499 UTF-8 bytes.*limit is 2048 bytes.*Split/u,
  );
  assert.deepEqual(
    readFileSync(join(root, "docs/planning/followups.json")),
    before,
  );
  await assert.rejects(
    planMain(["followups", "--touching", ...orders.slice(0, 400)], root),
    /explicit --touching query needs 3599 UTF-8 bytes.*limit is 2048 bytes.*Split/u,
  );
  const terms = orders.slice(0, 200);
  const page = await planMain(["followups", "--touching", ...terms], root);
  assert.ok(page.next);
  assert.ok(Buffer.byteLength(json(page)) <= 8192);
  const cursor = page.next.split(" --cursor ")[1];
  const next = await planMain(
    ["followups", "--touching", ...terms, "--cursor", cursor],
    root,
  );
  assert.ok(next.rows.length);
  assert.notDeepEqual(
    next.rows.map((row) => row.id),
    page.rows.map((row) => row.id),
  );
  await assert.rejects(
    planMain(
      ["followups", "--touching", ...terms.slice(0, -1), "--cursor", cursor],
      root,
    ),
    /stale or invalid page cursor/u,
  );
  runGit(root, ["branch", "main"], fixtureGitOptions);
  write(root, "source.txt", "fixture\n");
  const changed = await planMain(["followups", "--touching"], root);
  assert.equal(changed.matched, 24);
  assert.ok(Buffer.byteLength(json(changed)) <= 8192);
});
