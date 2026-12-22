#!/usr/bin/env node
import { formsFile, formsPage, readForms } from "./lib/document-forms.mjs";
import { readBudgets } from "./lib/process-budget.mjs";
import { formatDuration } from "./lib/duration.mjs";
import {
  phaseDispatchAnchor,
  acceptPlanningCap,
  effectiveDispatchLimits,
  dispatchEvents,
  dispatchStanding,
  dispatchStopOpen,
  requireRedispatchBound,
} from "./lib/dispatch-bound.mjs";
import { closeLeftoverCodexServers } from "./lib/codex-background.mjs";
import { isMainModule } from "./lib/paths.mjs";
import {
  LEGAL_ACTIONS,
  LIFECYCLE_ROUTES,
  PHASE_LEGAL_ACTIONS,
  RECORDED_DISPATCHES,
} from "./lib/lifecycle-actions.mjs";
import { isDeepStrictEqual } from "node:util";
import {
  AFTER_REPAIR,
  JUDGMENT_GROUNDS,
  stopAdvisory,
  stopRefusal,
} from "../packages/skeleton/src/stops.mjs";
import {
  fetchMergedBases,
  orderMerged,
  judgmentReleaseCommand,
  routeOrder,
  routeFacts,
} from "./lib/drive-route.mjs";
import {
  releaseCloseHandoff,
  releaseCloseKind,
} from "./lib/release-close-handoff.mjs";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  readdirSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { createHash } from "node:crypto";
import { recordPendingOverride } from "./lib/pending-overrides.mjs";
import { captureFiledRevision, createCheckpoint } from "./lib/checkpoint.mjs";
import { screenOrderRecord } from "./lib/branch-terms.mjs";
import { verificationKnownIssues } from "./lib/verification-briefing.mjs";
import { recutCommands, recutEpisode } from "./lib/recut.mjs";
import { basename, dirname, join, posix, resolve } from "node:path";
import { pathToFileURL } from "node:url";

import {
  CLAUDE_SELECTED_EFFORTS,
  claudeSessionReport,
  observedClaudeVersion,
  reportHarnessRuntime,
  currentHarnessSessionReport,
  observedFactsReport,
  isCoreRoot,
  isKitRoot,
} from "./lib/harness-runtime.mjs";
import {
  mainWorktree,
  releaseCloseCommand,
  runGit,
  shellQuote,
} from "./lib/git.mjs";
import {
  actorFlagUsage,
  attestedActor,
  projectActor,
  renderAttestation,
  renderEffort,
  validateAccountLabel,
} from "./lib/control-actor.mjs";
import {
  controlUsageProjection,
  renderControlUsage,
} from "./lib/control-usage.mjs";
import { requireLifecycleEvidence } from "./lib/lifecycle-evidence.mjs";
import {
  PHASE_RESULT_KINDS,
  PHASE_RESULT_VERSION,
  PUBLICATION_VERSION,
  evidenceFile,
  handoffRecordId,
  handoffRecordPath,
  judgmentRecordPath,
  orderEvidenceRoot,
  phaseResultBriefing,
  phaseResultDigest,
  phaseSubject,
  readPhaseResult,
  validatePhaseResult,
} from "./lib/phase-result.mjs";
import { renderCriteriaStatus } from "./lib/criteria-status.mjs";
import {
  criterionGateClaims,
  declaredCriteria as declaredCriteriaOf,
  describeHandoff,
  standingFilePath,
  readPreflightSuites,
  requireFinalReviewGate,
  requireGateClaims,
  gateFields,
  requireDocumentRow,
} from "./lib/handoff-ledger.mjs";
import {
  executorWriterRelease,
  refreshExecutorIndex,
} from "./lib/executor-handoff.mjs";
import {
  planFirstView,
  planFirstContext,
  releasePlanCandidates,
  proposedPlan,
} from "./lib/plan-first.mjs";
import { screenPlanFirst } from "./lib/plan-first-screen.mjs";
import {
  closeoutBriefing,
  closeoutCompletionAdvisory,
  closeoutRunnerFor,
  closeoutScope,
  closeoutStandingFor,
  executorEntryBriefing,
  requirePlanApproval,
} from "./lib/executor-readiness.mjs";
import {
  dependencyRefusal,
  dependencyReleaseSet,
  readDependencies,
  umbrellaRecord,
} from "./lib/dependencies.mjs";
import {
  projectControlBeacon,
  restrictedBeaconBriefing,
} from "./lib/beacons.mjs";
import {
  controlTimeProjection,
  handoffStartedAt,
  recoverControlTimes,
  validateRecordedAt,
} from "./lib/control-time.mjs";
import {
  containedRegularFile,
  readDocumentInput,
  readJsonFile,
  workOrderAuthorityFiles,
  workOrderAuthorityPath,
} from "./lib/paths.mjs";
import {
  docPath,
  docRelative,
  findLaunchpad,
  loadConfig,
  stopLevel,
  recordsStayInInstance,
} from "./lib/config.mjs";
import {
  criterionRecordRefusal,
  criterionRecordsApply,
} from "./lib/github-body.mjs";
import {
  parseDerivedProvenance,
  allocationSections,
  checkGeneratedSections,
} from "./lib/derived-contract.mjs";
import { parseRepositoryDeclaration } from "./lib/work-order-repository.mjs";
import {
  markdownCodeBlocks,
  markdownSection,
  parseMarkdown,
} from "./lib/markdown-links.mjs";
import { areaNotes, commitsSince, countableClone } from "./lib/area-notes.mjs";
import { parseWorkstreamDeclaration } from "./lib/work-order-workstream.mjs";
import { LIST_UNREAD, readWorkOrder } from "./lib/work-order-document.mjs";
import {
  boundTargetWorktree,
  directoryIdentity,
  registeredOrder,
  resolveRecordedClone,
  launchpadInvocation,
  targetGateCommand,
  targetRecordsUnfinished,
  targetRegistryPath,
  targetWorktreeForOrder,
} from "./lib/target-worktrees.mjs";

import {
  CONTROL_LOG_SCHEMA_VERSION,
  CORRECTABLE_ATTESTATION_FIELDS,
  CORRECTABLE_FIELDS,
  CRITERION_ID,
  DEFAULT_CONTROL_PATHS,
  DEFECT_CLASSES,
  REOPENABLE_HANDOFFS,
  RETRACTABLE_RECORDS,
  WITHDRAWAL_DISPOSITIONS,
  controlPaths,
  correctedField,
  fold,
  parseControlEvents,
  retractionSourceId,
} from "./lib/control.mjs";
import {
  captureTiming,
  criterionTextHash,
  executorOf,
  recordingSession,
  requireOperatorCapture,
  sessionHarness,
  sha256Bytes,
} from "./lib/off-ramps.mjs";
import {
  readControl,
  controlFromSources,
  eventsForOrder,
  foldWithRecord,
  branchWorkOrder,
  latestClosedOrder,
  openOrders,
  selectWorkOrder,
} from "./lib/control-store.mjs";
// Keep the WO-018 import surface stable for lifecycle peers.
export {
  CONTROL_LOG_SCHEMA_VERSION,
  fold,
  parseControlEvents,
} from "./lib/control.mjs";

import { hasTargetChange, orderCommand } from "./lib/publish-command.mjs";
const repoRoot = findLaunchpad();
const publishStep = (state, reviewed = state.targetSubject) => {
  const order = state.workOrderId;
  return `${state.repositoryId && hasTargetChange(reviewed) ? "Run once for the target and again for the instance records." : "Publish the reviewed branch."}\n${orderCommand(repoRoot, order)}\n`;
};
const effortLevels = ["low", "medium", "high", "xhigh", "max"];
const effortDeclarations = new Set([
  "any",
  ...effortLevels,
  ...effortLevels.map((level) => `${level}+`),
]);
const codexDispatchRoles = {
  next: "executor",
  fix: "executor",
  verify: "verifier",
  "final-review": "reviewer",
  "release-close": "release-close",
};

const readEvents = () =>
  [...readControl(repoRoot).eventSegments.values()].flat();

const controlRecord = (event) => {
  const record = {
    schemaVersion: CONTROL_LOG_SCHEMA_VERSION,
    recordedAt: new Date().toISOString(),
    ...event,
  };
  validateRecordedAt(record, "at append");
  return record;
};

const append = (record, segment) => {
  const logPath = join(repoRoot, segment);
  mkdirSync(dirname(logPath), { recursive: true });
  const line = JSON.stringify(record);
  try {
    writeFileSync(logPath, `${line}\n`, {
      flag: "a",
      mode: 0o644,
    });
  } catch (error) {
    // A write can commit its bytes before reporting a close/fsync failure.
    // Such a dispatch owns its writer; unreadable evidence cannot justify
    // releasing it either. Only an observed absent event permits release.
    try {
      if (readFileSync(logPath, "utf8").split("\n").includes(line))
        releaseRefusedDispatch = undefined;
    } catch (observation) {
      if (observation.code !== "ENOENT") releaseRefusedDispatch = undefined;
    }
    throw error;
  }
  return record;
};

const nextVerification = (state) => {
  const events = readEvents();
  const used = events
    .filter(
      (event) =>
        event.workOrderId === state.workOrderId &&
        typeof event.verificationId === "string",
    )
    .map((event) => Number(event.verificationId.slice(4)))
    .filter(Number.isInteger);
  const directory = docPath(repoRoot, "verifications", state.workOrderId);
  if (existsSync(directory))
    used.push(
      ...readdirSync(directory)
        .map((name) => /^VER-(\d+)\.md$/.exec(name))
        .filter(Boolean)
        .map((match) => Number(match[1])),
    );
  const number = Math.max(0, ...used) + 1;
  return `VER-${String(number).padStart(3, "0")}`;
};
const nextFinalReview = (state) => {
  const used = readEvents()
    .filter(
      (event) =>
        event.workOrderId === state.workOrderId &&
        typeof event.finalReviewId === "string",
    )
    .map((event) => Number(event.finalReviewId.slice(6)))
    .filter(Number.isInteger);
  const directory = docPath(repoRoot, "finalReviews", state.workOrderId);
  if (existsSync(directory))
    used.push(
      ...readdirSync(directory)
        .map((name) => /^FINAL-(\d+)\.md$/.exec(name))
        .filter(Boolean)
        .map((match) => Number(match[1])),
    );
  return `FINAL-${String(Math.max(0, ...used) + 1).padStart(3, "0")}`;
};

/** Whether this order's records stay in the instance and no records step
 * is owed: the registration's value with no binding committed. The value is
 * main's, where registrations are merged and where both publishes read it,
 * so an order branch that lags main, or runs ahead of it, is offered what the
 * publishes will require. A registration that cannot be read keeps the step
 * among those offered, as before, and the action itself refuses to file. */
const recordsInInstance = (state, { strict = false } = {}) => {
  if (!state?.repositoryId || state.targetRecords) return false;
  try {
    return recordsStayInInstance(
      loadConfig(mainWorktree(repoRoot)).repositories[state.repositoryId],
      state,
    );
  } catch (error) {
    // What is offered cannot refuse; the action that files can, and does.
    if (strict)
      throw new Error(
        `where ${state.workOrderId}'s records go could not be read from main's registration (${String(error.message).split("\n")[0]})`,
      );
    return false;
  }
};
const legalActions = (state, plan = planFirstView(repoRoot, state)) => {
  if (state.phase === "active" && plan)
    return [
      "next",
      "plan-proposed",
      ...(plan.proposedAt && !plan.approvedAt && !plan.changed.length
        ? ["plan-approved"]
        : []),
      ...(plan.approvedAt ? ["implementation-ready"] : []),
    ];
  // Whether a target's records are still owed is read for every phase, as
  // it always was: an unreadable registration says so at once.
  const recordsOwed =
    state.repositoryId &&
    state.targetSubject &&
    !state.targetRecords &&
    !recordsInInstance(state);
  const actions =
    state.phase === "closed"
      ? [
          ...(recordsOwed ? ["target-records"] : []),
          ...PHASE_LEGAL_ACTIONS.closed,
        ]
      : [...(PHASE_LEGAL_ACTIONS[state.phase] ?? [])];
  return state.phase === "ready-to-verify" &&
    state.failureSourceId &&
    state.failureSourcePath
    ? ["verify", "fix"]
    : actions;
};

/** The command of a phase under way that stopped at its dispatch bound and
 * waits for the operator, or undefined. The phase's phrase, sent again, asks
 * for that command. */
const stoppedDispatch = (state) => {
  const action = RECORDED_DISPATCHES[state.phase];
  return action &&
    dispatchStopOpen(repoRoot, {
      workOrder: state.workOrderId,
      intent: LIFECYCLE_ROUTES[action].phrase,
    })
    ? action
    : undefined;
};
// Local recovery state the fold cannot hold: once its event folds, a records
// removal that was interrupted still needs the rerun that finishes it. Only
// the live views show it (status --json, refusal hints and one status line
// after the projection); the committed projection stays a fold of segments.
const recoveryActions = (state, events) =>
  state.phase === "closed" &&
  state.repositoryId &&
  state.targetRecords &&
  targetRecordsUnfinished(repoRoot, state, events)
    ? ["target-records"]
    : [];
const liveActions = (state, events) => {
  const stopped = stoppedDispatch(state);
  return [
    ...recoveryActions(state, events),
    ...(stopped ? [stopped] : []),
    ...legalActions(state),
  ];
};

// Off-ramps sit beside the lifecycle's next actions: each records a typed
// event in the phases listed and changes no phase except `withdraw` (WO-158),
// a retraction in closed before the merge and a reopened handoff (WO-249).
const openPhases = [
  "active",
  "ready-to-verify",
  "verifying",
  "needs-fix",
  "held",
  "repairing",
  "verified",
  "final-review",
];
export const OFF_RAMP_PHASES = {
  "accept-overrun": [
    "active",
    "needs-fix",
    "held",
    "repairing",
    "verifying",
    "final-review",
  ],
  waive: [
    "verifying",
    "needs-fix",
    "held",
    "repairing",
    "verified",
    "final-review",
  ],
  // Every phase but closed and withdrawn; `none` only for an order the log
  // knows (an allocated derived order never activated).
  withdraw: ["none", ...openPhases],
  // A correction changes no phase, and a recorded passing final review's
  // missing product gate is discovered by publication, after `closed`.
  correct: [...openPhases, "closed"],
  "override-record": [...openPhases, "closed"],
  // A defect record is the verifier's or the reviewer's judgment, made while
  // that role judges the order (WO-249).
  defect: ["verifying", "final-review"],
  // A retraction undoes a waiver or defect record wherever a judgment may
  // still read it; in closed it reads the pull request's merge state.
  retract: ["verifying", "verified", "needs-fix", "final-review", "closed"],
  // Only a handoff no verification has been requested for is reopened.
  "reopen-handoff": ["ready-to-verify"],
};
const legalOffRamps = (state) =>
  state.workOrderId
    ? Object.keys(OFF_RAMP_PHASES).filter((route) =>
        OFF_RAMP_PHASES[route].includes(state.phase),
      )
    : [];

const actorCommand = (action, positional = "") =>
  `npm run resume -- ${action}${positional ? ` ${positional}` : ""} ${actorFlagUsage}`;
const captureUsage = "--capture <path> --capture-hash sha256:<digest>";
const offRampPositional = {
  "accept-overrun subagentCap --planning": `--ceiling <value|unlimited> --reason <text> ${captureUsage}`,
  "accept-overrun": `<wallClockMs|completeRuns|subagentCap|failedJudgments> --ceiling <value|unlimited> --reason <text> ${captureUsage}`,
  waive: `<criterion> --reason <text> ${captureUsage}`,
  withdraw: `--disposition ${WITHDRAWAL_DISPOSITIONS.join("|")} --reason <text> ${captureUsage}`,
  correct: `<ordinal|report-path> --set <field>=<value> [--set <field>=<value>] --reason <text>`,
  "override-record": `--bypassed <item[,item]> --effects <item[,item]> --reason <text> [${captureUsage}]`,
  defect: `<criterion> --class ${DEFECT_CLASSES.join("|")} --evidence <text>`,
  retract: `<ordinal> --reason <text> ${captureUsage}`,
  "reopen-handoff": `--reason <text> ${captureUsage}`,
};

const commandFor = (action, workOrderId) => {
  const command =
    {
      activate:
        "npm run worktree -- start WO-NNN docs/work-orders/WO-NNN-name.md",
      next: "npm run resume -- next",
      "plan-proposed": actorCommand("plan-proposed"),
      "plan-approved": actorCommand(
        "plan-approved",
        "--capture <path> --capture-hash sha256:<digest>",
      ),
      "implementation-ready": actorCommand("implementation-ready"),
      verify: "npm run resume -- verify",
      "verification-result": actorCommand("verification-result", "pass|fail"),
      fix: "npm run resume -- fix",
      "repair-complete": actorCommand("repair-complete"),
      "final-review": "npm run resume -- final-review",
      "final-review-result": actorCommand("final-review-result", "pass|fail"),
      "target-records": actorCommand("target-records"),
      "release-close": "npm run release -- close WO-NNN --publish",
      ...Object.fromEntries(
        Object.entries(offRampPositional).map(([route, positional]) => [
          route,
          actorCommand(route, positional),
        ]),
      ),
    }[action] ?? `npm run resume -- ${action}`;
  return workOrderId && !["activate", "release-close"].includes(action)
    ? `${command} --work-order ${workOrderId}`
    : command;
};

// A withdrawn order's worktree already exists, so its one legal action is the
// in-place activation of a changed revision, not a new worktree. A session
// runs its other commands from its own worktree, so a target order's hints
// print them in the launchpad form. Activation and release close run in the
// main checkout instead: their hints keep the npm form, and a target order's
// hint says so beside the qualified commands around it.
const mainCheckoutActions = new Set(["activate", "release-close"]);
const legalCommands = (state, events) =>
  state.phase === "withdrawn"
    ? [
        briefingCommands(
          state,
          `npm run resume -- activate ${state.workOrderId} ${state.workOrderPath} (after the changed authority gains a new **Reactivation (YYYY-MM-DD):** note)`,
        ),
      ]
    : liveActions(state, events).map((action) =>
        mainCheckoutActions.has(action)
          ? `${commandFor(action, state.workOrderId)}${state.repositoryId ? " (in the main checkout)" : ""}`
          : briefingCommands(state, commandFor(action, state.workOrderId)),
      );

const checkpoint = (action, workOrderId) => {
  const warn = (detail) => {
    process.stderr.write(
      `warning: could not create recovery checkpoint for ${action}: ${detail}; proceeding without one. Do not repeat this transition after it records. When Codex workspace-write is the cause, inspect package.json and the scripts/resume.mjs diff, then request one-invocation outside-sandbox approval before future state-changing resume commands; never persist an allow rule. See docs/AI-HARNESS-SECURITY.md\n`,
    );
    return { checkpointUnavailable: true };
  };
  if (!/^WO-\d{3}$/.test(workOrderId ?? ""))
    return warn(`work order id is unavailable (${workOrderId ?? "none"})`);
  try {
    if (runGit(repoRoot, ["rev-parse", "--is-inside-work-tree"]) !== "true")
      return warn(`${repoRoot} is not a git work tree`);
    return createCheckpoint(repoRoot, action, workOrderId);
  } catch (error) {
    return warn(error instanceof Error ? error.message : String(error));
  }
};
// Set while a Codex dispatch holds a reservation it placed and has recorded
// nothing, so a refusal leaves the worktree as found (WO-168, WO-166-D014).
let releaseRefusedDispatch;
const appendTransition = (action, event) => {
  const storage = controlPaths(repoRoot);
  const control = readControl(repoRoot);
  const segment =
    control.locations.get(event.workOrderId) ??
    storage.segment(event.workOrderId);
  // The fold is the last check before any write: the segment is folded with
  // the new line first, so an event a command's own checks admitted but the
  // fold refuses is never written, and every later read folds what was
  // recorded. It runs before the checkpoint too, which a refusal then never
  // creates.
  const proposed = foldWithRecord(
    control,
    segment,
    controlRecord(event),
    storage,
  );
  if (event.type === "FinalReviewCompleted" && event.publicationForms)
    screenOrderRecord(repoRoot, segment, proposed.sources.get(segment));
  const recovery = checkpoint(action, event.workOrderId);
  const filedRevision =
    event.type === "WorkOrderActivated" && !recovery.checkpointSha
      ? captureFiledRevision(
          repoRoot,
          event.workOrderId,
          event.workOrderPath,
          event.filedDigest,
        )
      : null;
  const record = controlRecord({
    ...event,
    ...recovery,
    ...(filedRevision ? { filedRevision } : {}),
  });
  foldWithRecord(control, segment, record, storage);
  const recorded = append(record, segment);
  // The dispatch is recorded: its session owns the reservation from here.
  releaseRefusedDispatch = undefined;
  let ordinal;
  try {
    const after = readControl(repoRoot);
    ordinal = after.eventSegments.get(segment)?.length;
    const state = after.orders.get(event.workOrderId).state;
    // Let the previous beacon age when its codebook cannot encode this phase.
    if (!["withdrawn", "held"].includes(state.phase))
      projectControlBeacon(repoRoot, state, recorded.recordedAt);
  } catch {
    process.stderr.write(
      "warning: host beacon projection unavailable; transition recorded, do not retry the transition\n",
    );
  }
  return { record: recorded, ordinal };
};

/** Records the operator's lifecycle phrase as the acceptance of what the
 * stop named, one event a metric, and returns the line that says so. The
 * command runs with no actor flags, so it attests only what it observes. */
const recordContinuation = (action, state, phrase, continuation) => {
  const effort = CLAUDE_SELECTED_EFFORTS.includes(process.env.CLAUDE_EFFORT)
    ? process.env.CLAUDE_EFFORT
    : undefined;
  const actor = {
    harness: sessionHarness(),
    harnessVersion: observedClaudeVersion(repoRoot) ?? "unknown",
    model: "unknown",
    effort: effort ?? "unknown",
    source: effort ? "claude-session-readback" : "unobserved",
  };
  const { role } = recordingSession(repoRoot);
  const recorded = continuation.ceilings.map(({ metric, ceiling }) => {
    const { ordinal } = appendTransition(action, {
      type: "DispatchBoundAccepted",
      workOrderId: state.workOrderId,
      phase: state.phase,
      metric,
      ceiling,
      reason: `the operator sent ${phrase} again after the stop at the dispatch bound`,
      phrase: continuation.phrase,
      recordingSession: { role },
      actor,
    });
    return `${metric}=${metric === "wallClockMs" ? formatDuration(ceiling) : ceiling} at ordinal ${ordinal}`;
  });
  return `The operator's ${phrase} answers the stop at the dispatch bound and is recorded as the acceptance: ${recorded.join("; ")}. The dispatch goes on from here; there is nothing to diagnose or accept first.\n`;
};

// The labels of the examples a document's code blocks hold, an example's
// own examples included, each read as the work order it shows: the fields
// its own top-level text declares.
const exampleLabels = (source, tree = parseMarkdown(source)) =>
  markdownCodeBlocks(source, tree).flatMap((block) => {
    const example = readWorkOrder(block.value);
    return [...example.labels, ...exampleLabels(example.source, example.tree)];
  });

const workOrderDeclaration = (
  workOrderPath,
  { allowLegacyMissingEffort = false, workOrderId } = {},
) => {
  const authorityPath = workOrderAuthorityPath(
    repoRoot,
    workOrderId,
    workOrderPath,
  );

  const order = readWorkOrder(readFileSync(authorityPath, "utf8"));
  const repository = parseRepositoryDeclaration(order.source, workOrderPath);
  // A second declaration in the order's own text, or in an example a code
  // block shows, is ambiguous. A field a quotation or a list item shows is
  // an example with no authority, as the column-one reading held.
  const fields = [...order.labels, ...exampleLabels(order.source, order.tree)];
  // The one field `label` the order carries, or undefined for a legacy order
  // without an Effort field.
  const declared = (label) => {
    const prefix = `**${label}:**`;
    const found = fields.filter(
      (field) => field.colon && field.label === label,
    );
    if (found.length === 0 && label === "Effort" && allowLegacyMissingEffort)
      return undefined;
    if (found.length === 0)
      throw new Error(`work order is missing ${prefix} line: ${workOrderPath}`);
    if (found.length !== 1)
      throw new Error(
        `work order has duplicate ${prefix} lines: ${workOrderPath}`,
      );
    return found[0];
  };
  // A field's own lines, as the briefing quotes them; a value must begin on
  // the label's line.
  const fieldSource = (field, label) => {
    if (!field.lineValue.trim())
      throw new Error(
        `work order has malformed **${label}:** line: ${workOrderPath}`,
      );
    return order.source
      .slice(field.start, field.end)
      .replace(/\r?\n$/u, "")
      .split(/\r?\n/u)
      .join("\n");
  };

  const model = declared("Model");
  const effort = declared("Effort");
  if (!order.title)
    throw new Error(`work order has malformed header: ${workOrderPath}`);
  if (
    !order.header.includes(model) ||
    (effort !== undefined && !order.header.includes(effort))
  )
    throw new Error(
      `work order must place **Model:** and **Effort:** in its leading metadata header: ${workOrderPath}`,
    );
  const [experimentField] = order.headerFields("Experiment");
  const experiment = experimentField
    ? { experimentSource: fieldSource(experimentField, "Experiment") }
    : {};
  const modelSource = fieldSource(model, "Model");
  if (effort === undefined)
    return {
      ...experiment,
      modelSource,
      effortSource:
        "**Effort:** unavailable for this pre-WO-019 activation; executor any; verifier any; reviewer any.",
      efforts: { executor: "any", verifier: "any", reviewer: "any" },
      repository,
    };
  // Only blank lines may separate the complete Model field from Effort.
  if (
    effort.start < model.end ||
    order.source.slice(model.end, effort.start).trim()
  )
    throw new Error(
      `work order must place **Effort:** immediately after **Model:** in its header: ${workOrderPath}`,
    );
  const effortSource = fieldSource(effort, "Effort");
  // The value follows the label after a space, and its wrapped lines read as
  // one line.
  // Filed orders separate the three roles with either semicolons or commas.
  // Require the same separator twice and validate each level independently.
  const match =
    /^executor (\w+\+?) *([;,]) *verifier (\w+\+?) *\2 *reviewer (\w+\+?)(?:\..*)?$/u.exec(
      effort.value.replace(/\s+/g, " "),
    );
  if (
    !/^\s/u.test(effort.lineValue) ||
    !match ||
    !effortDeclarations.has(match[1]) ||
    !effortDeclarations.has(match[3]) ||
    !effortDeclarations.has(match[4])
  )
    throw new Error(
      `work order has malformed **Effort:** line: ${workOrderPath}; expected executor <level+|any>; verifier <level+|any>; reviewer <level+|any>`,
    );

  return {
    ...experiment,
    modelSource,
    effortSource,
    efforts: {
      executor: match[1],
      verifier: match[3],
      reviewer: match[4],
    },
    repository,
  };
};

const actorUsage = (action, positional = "") =>
  `usage: resume ${action}${positional ? ` ${positional}` : ""} ${actorFlagUsage}`;

// The discovery record is read once per command. A record that cannot be
// parsed is named with its error, never mistaken for a missing observation.
let discoveryRecord;
const readDiscoveryRecord = () => {
  if (discoveryRecord) return discoveryRecord;
  const environmentPath = docPath(repoRoot, "discovery", "environment.json");
  if (!existsSync(environmentPath)) return (discoveryRecord = {});
  try {
    // The raw error names the parser's complaint without the absolute path.
    discoveryRecord = {
      document: readJsonFile(environmentPath, { rawErrors: true }),
    };
  } catch (error) {
    discoveryRecord = {
      parseError: `${docRelative(repoRoot, "discovery", "environment.json")} cannot be parsed (${error.message.replace(/\s+/gu, " ").trim()})`,
    };
  }
  return discoveryRecord;
};
const harnessEvidence = (harness) =>
  readDiscoveryRecord().document?.effortReadbackProbe?.harnesses?.[harness];

const recordedHarnessVersions = (harness) => {
  const evidence = harnessEvidence(harness);
  if (!Array.isArray(evidence?.versions)) return [];
  return evidence.versions
    .filter(
      (version) =>
        version?.classification === "observed" &&
        typeof version.value === "string",
    )
    .map((version) => version.value);
};

const effortHarnessEvidence = (harness, harnessVersion) => {
  const evidence = harnessEvidence(harness);
  const line = /^(\d+\.\d+)\.\d+$/.exec(harnessVersion)?.[1];
  return recordedHarnessVersions(harness).includes(harnessVersion) ||
    (line &&
      evidence?.versionLines?.some(
        (row) => row.classification === "observed" && row.line === line,
      ))
    ? evidence
    : undefined;
};

const recordedVersionsMessage = (harness) => {
  const versions = recordedHarnessVersions(harness);
  const lines =
    harnessEvidence(harness)
      ?.versionLines?.filter((row) => row.classification === "observed")
      .map((row) => row.line) ?? [];
  return `recorded observed versions: ${versions.length > 0 ? versions.join(", ") : "none"}; observed lines: ${[...new Set(lines)].join(", ") || "none"}`;
};

const selectorClassifications = new Set(["observed", "documented locally"]);

const hasRecordedEffortValue = (harness, harnessVersion, effort) => {
  const evidence = effortHarnessEvidence(harness, harnessVersion);
  if (!evidence) return false;
  const sessionSelector = evidence.sessionEffortSelector;
  const persistedSelector = evidence.persistedEffortSelector;
  const effectiveReadback = evidence.effectiveEffortReadback;
  const selectedReadback = evidence.selectedSessionReadback;
  return (
    (selectedReadback?.classification === "observed" &&
      selectedReadback.value === effort) ||
    (selectorClassifications.has(sessionSelector?.classification) &&
      Array.isArray(sessionSelector.values) &&
      sessionSelector.values.includes(effort)) ||
    (selectorClassifications.has(persistedSelector?.classification) &&
      persistedSelector.value === effort) ||
    (effectiveReadback?.classification === "observed" &&
      (effectiveReadback.value === effort ||
        (Array.isArray(effectiveReadback.values) &&
          effectiveReadback.values.includes(effort))))
  );
};

export const parseActor = (
  action,
  args,
  positional = "",
  env = process.env,
) => {
  const requiredFlags = [
    "--harness",
    "--harness-version",
    "--model",
    "--effort",
    "--source",
  ];
  const allowedFlags = new Set([...requiredFlags, "--account-label"]);
  const values = new Map();
  for (let index = 0; index < args.length; index += 2) {
    const flag = args[index];
    const value = args[index + 1];
    if (
      !allowedFlags.has(flag) ||
      values.has(flag) ||
      typeof value !== "string" ||
      !value.trim() ||
      value.startsWith("--") ||
      /[\u0000-\u001F\u007F-\u009F\u2028\u2029]/u.test(value)
    )
      throw new Error(actorUsage(action, positional));
    values.set(flag, value);
  }
  if (requiredFlags.some((flag) => !values.has(flag)))
    throw new Error(actorUsage(action, positional));

  const harness = values.get("--harness");
  const harnessVersion = values.get("--harness-version");
  const model = values.get("--model");
  const suppliedEffort = values.get("--effort");
  const suppliedSource = values.get("--source");
  const actor = attestedActor({
    harness,
    harnessVersion,
    model,
    effort: suppliedEffort,
    source: suppliedSource,
  });
  const { source } = actor;
  const subagents = actor.mode === "subagents";
  const { parseError } = readDiscoveryRecord();
  if (parseError)
    console.warn(
      `Advisory: attestation recorded as supplied; ${parseError}, so ${harness} ${harnessVersion} effort ${suppliedEffort} was not compared with any discovery observation.`,
    );
  else if (
    !hasRecordedEffortValue(
      harness,
      harnessVersion,
      subagents ? "xhigh" : suppliedEffort,
    )
  )
    console.warn(
      `Advisory: attestation recorded as supplied; ${harness} ${harnessVersion} effort ${suppliedEffort} has no matching discovery observation.`,
    );
  // The Claude Code host exports the session's selected effort. A readback
  // source must match it, and while it is readable a claude-code attestation
  // records exactly that value and source: nothing records which other
  // session a differing value would describe (WO-157 item 11, WO-152 D012).
  const selected = CLAUDE_SELECTED_EFFORTS.includes(env.CLAUDE_EFFORT)
    ? env.CLAUDE_EFFORT
    : undefined;
  if (
    source === "claude-session-readback" &&
    (harness !== "claude-code" || actor.effort !== selected)
  )
    throw new Error(
      `claude-session-readback requires the Claude Code host's CLAUDE_EFFORT to equal the attested effort: CLAUDE_EFFORT ${selected ?? "absent"}, attested ${harness} effort ${actor.effort}. ${harness === "claude-code" && selected ? `Attest --effort ${selected}.` : "Attest the operator-selected value with --source operator-attested instead."}`,
    );
  if (
    harness === "claude-code" &&
    selected &&
    source !== "claude-session-readback"
  )
    throw new Error(
      `this Claude Code session exports CLAUDE_EFFORT=${selected}; attest --effort ${selected} --source claude-session-readback rather than ${suppliedEffort} with source ${suppliedSource}. A claude-code attestation from this session records the host's selection; another session's effort is attested from that session.`,
    );
  // A session attests what it runs. The hook records the version of the
  // executable a Claude Code session runs, which can be older than the one
  // on the path; where the session's state records none, the stated value
  // stands.
  const observedVersion =
    harness === "claude-code" ? observedClaudeVersion(repoRoot, env) : null;
  if (observedVersion && harnessVersion !== observedVersion)
    throw new Error(
      `this Claude Code session runs ${observedVersion}, the version its hook observed; attest --harness-version ${observedVersion} rather than ${harnessVersion}. The briefing's session line prints the observed version.`,
    );
  const accountLabel = values.has("--account-label")
    ? values.get("--account-label")
    : process.env.DOTLN_ACCOUNT_LABEL;
  validateAccountLabel(accountLabel);
  if (accountLabel !== undefined) actor.accountLabel = accountLabel;
  return actor;
};

const validateEffort = (actor, role, declaration, workOrderPath) => {
  const recommended = declaration.efforts[role].replace(/\+$/, "");
  if (
    recommended !== "any" &&
    effortLevels.indexOf(actor.effort) < effortLevels.indexOf(recommended)
  )
    console.warn(
      `Advisory: attested ${role} effort ${renderEffort(actor)} is below recommendation ${recommended} in ${workOrderPath}; recorded as given.`,
    );
};

const activeWorkOrderDeclaration = (state) =>
  workOrderDeclaration(state.workOrderPath, {
    workOrderId: state.workOrderId,
    // Core's order that introduced the declaration is the one refused a
    // missing one; an instance's order of that number is as any other.
    allowLegacyMissingEffort:
      !state.effortDeclarationValidated &&
      !(isCoreRoot(repoRoot) && state.workOrderId === "WO-019"),
  });

const completionActor = (action, args, state, role, positional = "") => {
  const actor = parseActor(action, args, positional);
  const declaration = activeWorkOrderDeclaration(state);
  validateEffort(actor, role, declaration, state.workOrderPath);
  return actor;
};

const renderDrift = (pairs) =>
  pairs.length <= 1 ? "none" : pairs.map(renderEffort).join(" -> ");

// A recorded result names the bytes it judged, so a later path correction can
// bind to the same report and never to another (WO-158).
const reportDigest = (reportPath) =>
  sha256Bytes(readFileSync(join(repoRoot, reportPath)));

const renderElapsed = (elapsed) =>
  Object.entries(elapsed)
    .map(
      ([phase, value]) =>
        `- Elapsed ${phase}: ${value === "unknown" ? value : formatDuration(value)}\n`,
    )
    .join("");

const reportReference = (state, path, kind) => {
  const binding = state.targetRecords;
  const row = binding?.records.find(
    (row) =>
      row.kind === kind &&
      row.path.split("/").at(-1) === path?.split("/").at(-1),
  );
  return row
    ? {
        repositoryId: binding.repositoryId,
        commit: binding.commit,
        path: row.path,
        sha256: row.sha256,
      }
    : undefined;
};
const reportLocation = (state, path, kind) => {
  const record = reportReference(state, path, kind);
  return record
    ? `${record.repositoryId}@${record.commit}:${record.path}`
    : path;
};
const renderOrder = (
  state,
  timing,
  plan,
  recuts = [],
) => `- Work order: ${state.workOrderId ?? "none"}
- Work-order path: ${state.workOrderPath ?? "none"}
${state.provenance ? `- Provenance: ${JSON.stringify(state.provenance)}\n` : ""}${state.repositoryId ? `- Repository: ${state.repositoryId}${state.baseCommit ? ` @ ${state.baseCommit}` : ""}\n` : ""}- Phase: ${state.phase}
- Judgments: ${state.failedJudgments} failed of a ceiling of ${state.judgmentCeiling ?? "unlimited"}${state.phase === "held" ? `; held.\n- Release in the order's launchpad checkout: ${judgmentReleaseCommand(state)}` : "."}
- Latest verification: ${state.latestVerificationId ?? "none"}
${recuts.map((row) => briefingCommands(state, `- Re-cut by ${row.recut.refuter.id}. ${row.recut.replacements.map((r) => `Criterion ${r.criterion} no longer requires ${r.retiredEvidence}`).join(" ")} Withdraw with npm run plan -- amend-order ${row.workOrderId} --withdraw ${row.rowOrdinal} <reason>.\n`)).join("")}- Verification path: ${reportLocation(state, state.latestVerificationPath, "verification") ?? "none"}
- Latest verdict: ${state.latestVerdict ?? "none"}
- Final review: ${state.finalReviewId ?? "none"}
- Final-review path: ${reportLocation(state, state.finalReviewPath, "final-review") ?? "none"}
- Latest attestation: ${renderAttestation(state.latestAttestation)}
- Effort drift: ${renderDrift(state.effortPairs)}
- Latest recordedAt: ${timing.recordedAt ?? "unknown"}
${plan ? `- Plan first: ${JSON.stringify(plan)}\n` : ""}${renderElapsed(timing.elapsed)}- Latest checkpoint: ${state.latestCheckpointRef ? `${state.latestCheckpointSha} (restore: \`git checkout ${state.latestCheckpointRef} -- .\`)` : state.checkpointUnavailable ? "unavailable for the latest transition; do not use an older checkpoint" : "none"}
- Legal next actions: ${legalActions(state, plan).join(", ") || "none"}
- Legal off-ramps: ${legalOffRamps(state).join(", ") || "none"}
${state.boundAcceptances?.length ? `- Bound acceptances: ${state.boundAcceptances.map((row) => `${row.phase} ${row.metric}=${row.ceiling === null ? "as needed" : row.metric === "wallClockMs" ? formatDuration(row.ceiling) : row.ceiling} (ordinal ${row.ordinal})`).join("; ")}\n` : ""}${renderOffRamps(state)}`;

// Present only when recorded, so an order without off-ramps reads as before.
const renderOffRamps = (state) =>
  [
    state.withdrawal &&
      `- Withdrawal: ${state.withdrawal.disposition} at ordinal ${state.withdrawal.ordinal} — ${state.withdrawal.reason}`,
    state.waivedCriteria?.length &&
      `- Waived criteria: ${state.waivedCriteria.map((waiver) => `${waiver.criterionId} (ordinal ${waiver.ordinal})`).join(", ")}`,
    state.defectiveCriteria?.length &&
      `- Defective criteria: ${state.defectiveCriteria.map((record) => `${record.criterionId} (${record.class}, ordinal ${record.ordinal})`).join(", ")}`,
    state.retractedOffRamps?.length &&
      `- Retracted off-ramps: ${state.retractedOffRamps.map((row) => `ordinal ${row.ordinal} retracts ordinal ${row.subject.ordinal} (${row.subject.type}, criterion ${row.subject.criterionId}${row.pullRequest ? `; pull request ${row.pullRequest}` : ""})`).join(", ")}`,
    state.reopenedHandoffs?.length &&
      `- Reopened handoffs: ${state.reopenedHandoffs.map((row) => `ordinal ${row.ordinal} reopens ordinal ${row.handoff.ordinal} (${row.handoff.type})`).join(", ")}`,
    // What the executor's handoff ledger recorded unmet (WO-173), each by its
    // later criterion-level judgment once one exists.
    renderCriteriaStatus(state) && `- ${renderCriteriaStatus(state)}`,
    state.corrections?.length &&
      `- Corrections: ${state.corrections
        .map(
          (correction) =>
            `ordinal ${correction.ordinal} corrects ordinal ${correction.subject.ordinal} (${Object.entries(
              correction.fields,
            )
              .map(
                ([name, value]) =>
                  `${name} ${correction.previous?.[name] ?? "unrecorded"} -> ${value}`,
              )
              .join("; ")})`,
        )
        .join(", ")}`,
    state.overrideRecords?.length &&
      `- Override records: ${state.overrideRecords.map((record) => `ordinal ${record.ordinal} (bypassed ${record.bypassed.join(", ")}; effects ${record.effects.join(", ")})`).join(", ")}`,
  ]
    .filter(Boolean)
    .map((line) => `${line}\n`)
    .join("");

const projectOrder = (state, events, routeContext) => {
  return {
    workOrder: state.workOrderId ?? null,
    workOrderPath: state.workOrderPath ?? null,
    ...(state.repositoryId
      ? {
          repositoryId: state.repositoryId,
          baseCommit: state.baseCommit,
        }
      : {}),
    ...(state.provenance ? { provenance: state.provenance } : {}),
    phase: state.phase,
    judgments: {
      failed: state.failedJudgments,
      ceiling: state.judgmentCeiling,
      level: state.judgmentLevel ?? stopLevel(repoRoot, "judgment-bound"),
      held: state.phase === "held",
    },
    ...(planFirstView(repoRoot, state)
      ? { planFirst: planFirstView(repoRoot, state) }
      : {}),
    route: {
      ...routeOrder(
        { ...state, planFirst: planFirstView(repoRoot, state) },
        events,
        routeFacts(repoRoot, state, events, routeContext),
      ),
      eventCount: events.length,
    },
    latestVerification: state.latestVerificationId ?? null,
    verificationPath:
      reportLocation(state, state.latestVerificationPath, "verification") ??
      null,
    ...(reportReference(state, state.latestVerificationPath, "verification")
      ? {
          verificationRecord: reportReference(
            state,
            state.latestVerificationPath,
            "verification",
          ),
        }
      : {}),
    latestVerdict: state.latestVerdict ?? null,
    finalReview: state.finalReviewId ?? null,
    finalReviewPath:
      reportLocation(state, state.finalReviewPath, "final-review") ?? null,
    ...(reportReference(state, state.finalReviewPath, "final-review")
      ? {
          finalReviewRecord: reportReference(
            state,
            state.finalReviewPath,
            "final-review",
          ),
        }
      : {}),
    latestAttestation: projectActor(state.latestAttestation),
    effortDrift: state.effortPairs.map(({ effort, raw, mode }) => ({
      effort,
      ...(raw === undefined ? {} : { raw }),
      ...(mode === undefined ? {} : { mode }),
    })),
    ...controlTimeProjection(events),
    latestCheckpoint: state.latestCheckpointRef
      ? {
          sha: state.latestCheckpointSha,
          ref: state.latestCheckpointRef,
          restoreCommand: `git checkout ${state.latestCheckpointRef} -- .`,
        }
      : state.checkpointUnavailable
        ? { unavailable: true }
        : null,
    legalNextActions: liveActions(state, events),
    legalOffRamps: legalOffRamps(state),
    boundAcceptances: state.boundAcceptances ?? [],
    waivedCriteria: state.waivedCriteria ?? [],
    unmetCriteria: state.unmetCriteria ?? [],
    withdrawal: state.withdrawal ?? null,
    corrections: state.corrections ?? [],
    overrideRecords: state.overrideRecords ?? [],
    defectiveCriteria: state.defectiveCriteria ?? [],
    retractedOffRamps: state.retractedOffRamps ?? [],
    reopenedHandoffs: state.reopenedHandoffs ?? [],
  };
};

/** The version of the object `status --json` prints, and of each element
 * where it prints several orders. A tool that reads the output reads this
 * first; a release that changes the object's shape raises it and says so in
 * its Read before upgrading. The projection the worktree and release
 * commands call in process carries none. */
export const STATUS_SCHEMA_VERSION = 2;
const versionedStatus = (status) => ({
  schemaVersion: STATUS_SCHEMA_VERSION,
  ...status,
});
export const statusProjection = (
  input,
  workOrder,
  dependencies = null,
  routeContext = {},
) => {
  const control = Array.isArray(input)
    ? controlFromSources(
        new Map([
          [DEFAULT_CONTROL_PATHS.legacy, input.map(JSON.stringify).join("\n")],
        ]),
      )
    : input;
  const id = selectWorkOrder(control, {
    workOrder,
    latestClosed:
      control.eventSegments.size === 1 && control.legacy.phase === "closed"
        ? control.legacy.workOrderId
        : undefined,
  });
  const state = control.orders.get(id)?.state ?? fold([]);
  return {
    ...projectOrder(state, eventsForOrder(control, id), routeContext),
    dependencies,
    orders: [...control.orders].map(([order, row]) => ({
      workOrder: order,
      ...(row.state.repositoryId
        ? {
            repositoryId: row.state.repositoryId,
            baseCommit: row.state.baseCommit,
          }
        : {}),
      ...(row.state.provenance ? { provenance: row.state.provenance } : {}),
      phase: row.state.phase,
      latestVerdict: row.state.latestVerdict ?? null,
      ...(row.state.withdrawal
        ? { withdrawal: row.state.withdrawal.disposition }
        : {}),
      ...controlTimeProjection(eventsForOrder(control, order)),
    })),
  };
};

// A withdrawn order is not open, yet its own worktree's projection names it.
const render = (
  control,
  latestClosed,
  segments = controlPaths(repoRoot),
  preferred,
  planView = (state) => planFirstView(repoRoot, state),
  recuts = [],
) => {
  const withdrawn =
    preferred && control.orders.get(preferred)?.state.phase === "withdrawn"
      ? [preferred]
      : [];
  const ids = [
    ...openOrders(control),
    ...withdrawn,
    ...(latestClosed ? [latestClosed] : []),
  ];
  const bodies = ids.length
    ? ids.map((id) => {
        const { state } = control.orders.get(id);
        const timing = controlTimeProjection(eventsForOrder(control, id));
        return `## ${id}\n\n${renderOrder(
          state,
          timing,
          planView(state) ?? null,
          recuts.filter((row) => row.workOrderId === id),
        )}`;
      })
    : [renderOrder(fold([]), controlTimeProjection([]), null)];
  return `# Current control state\n\n${bodies.join("\n")}\nGenerated from the append-only \`${segments.legacy}\` and \`${segments.segment("WO-NNN")}\` segments; do not edit this projection manually.\n`;
};

// Integration reuses the canonical projection without dispatching a role or
// changing any segment. Ordinary status remains read-only.
export function refreshControlProjection(
  root,
  roots = loadConfig(root).roots,
  settingsRoot = root,
) {
  const control = readControl(root, undefined, roots);
  const branch = branchWorkOrder(root);
  const body = render(
    control,
    latestClosedOrder(control, root, "HEAD", branch, roots),
    controlPaths(root, roots),
    branch,
    (state) => planFirstView(root, state, settingsRoot),
  );
  const path = join(root, roots.control, "current.md");
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, body);
}

const warnIfProjectionDisagrees = (rendered, emptyFold = false) => {
  const currentPath = docPath(repoRoot, "control", "current.md");
  let current;
  try {
    current = readFileSync(currentPath, "utf8");
  } catch (error) {
    if (error.code === "ENOENT" && emptyFold) return;
    current = undefined;
  }
  if (current !== rendered)
    process.stderr.write(
      `warning: ${docRelative(repoRoot, "control", "current.md")} disagrees with the canonical fold of control segments; status is read-only and did not rewrite the projection; run npm run resume -- status --refresh to rewrite it from the fold (no control event is appended)\n`,
    );
};

const project = (rendered) => {
  const currentPath = docPath(repoRoot, "control", "current.md");
  mkdirSync(dirname(currentPath), { recursive: true });
  const temporary = `${currentPath}.tmp`;
  writeFileSync(temporary, rendered);
  renameSync(temporary, currentPath);
};

const selectionArgs = (args) => {
  const remaining = [];
  let workOrder;
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] !== "--work-order") {
      remaining.push(args[index]);
      continue;
    }
    if (workOrder !== undefined || !/^WO-\d{3}$/.test(args[index + 1] ?? ""))
      throw new Error("usage: --work-order WO-NNN (exactly once)");
    workOrder = args[++index];
  }
  return { args: remaining, workOrder };
};

// The file of an order that was filed and never activated: one file of that
// number under the work-orders root, and no event in the log. Such an order
// is selected for a withdrawal as a new order is for its activation.
const unactivatedOrderFile = (control, workOrder) => {
  if (
    !workOrder ||
    control.orders.has(workOrder) ||
    control.unreadable?.has(workOrder)
  )
    return undefined;
  const prefix = `${docRelative(repoRoot, "workOrders")}/${workOrder}-`;
  const files = workOrderAuthorityFiles(repoRoot).filter((path) =>
    path.startsWith(prefix),
  );
  return files.length === 1 ? files[0] : undefined;
};

const requirePhase = (state, events, ...phases) => {
  if (phases.includes(state.phase)) return;
  if (state.phase === "held")
    throw new Error(
      `cannot perform action in phase held; release this hold with ${briefingCommands(state, judgmentReleaseCommand(state))}`,
    );
  const commands = legalCommands(state, events);
  throw new Error(
    `cannot perform action in phase ${state.phase}; run: ${commands.join(" or ") || "no command is currently legal"}`,
  );
};

const requireOffRamp = (state, events, route) => {
  if (legalOffRamps(state).includes(route)) return;
  const commands = legalCommands(state, events);
  throw new Error(
    `${route} is not legal in phase ${state.phase}; it is legal in ${OFF_RAMP_PHASES[route].join(", ")}. Legal off-ramps here: ${legalOffRamps(state).join(", ") || "none"}; run: ${commands.join(" or ") || "no command is currently legal"}`,
  );
};

// Route flags beside the actor flags; everything unrecognized is left for
// parseActor, whose refusal prints the route's full usage.
const routeArgs = (route, args, spec) => {
  const usage = () => new Error(`usage: ${commandFor(route)}`);
  const values = new Map();
  const actorArgs = [];
  for (let index = 0; index < args.length; index += 1) {
    const flag = args[index];
    if (!Object.hasOwn(spec, flag)) {
      actorArgs.push(flag);
      continue;
    }
    const value = args[index + 1];
    index += 1;
    if (
      typeof value !== "string" ||
      !value.trim() ||
      value.startsWith("--") ||
      /[\u0000-\u001F\u007F-\u009F\u2028\u2029]/u.test(value)
    )
      throw usage();
    if (spec[flag] === "many")
      values.set(flag, [...(values.get(flag) ?? []), value]);
    else if (values.has(flag)) throw usage();
    else values.set(flag, value);
  }
  for (const [flag, kind] of Object.entries(spec))
    if (kind !== "optional" && kind !== "many" && !values.has(flag))
      throw usage();
  return { values, actorArgs };
};

const routeActor = (route, actorArgs) =>
  parseActor(route, actorArgs, offRampPositional[route]);

const routeCapture = (route, values) => {
  try {
    return requireOperatorCapture(
      repoRoot,
      values.get("--capture"),
      values.get("--capture-hash"),
    );
  } catch (error) {
    throw new Error(`${route} ${error.message}`);
  }
};

function overrunArgs(metric, rest, action = "accept-overrun") {
  const { values, actorArgs } = routeArgs(action, rest, {
    "--ceiling": "one",
    "--reason": "one",
    "--capture": "one",
    "--capture-hash": "one",
  });
  const actor = routeActor(action, actorArgs);
  const suppliedCeiling = values.get("--ceiling");
  const ceiling =
    suppliedCeiling === "unlimited" ? null : Number(suppliedCeiling);
  if (
    suppliedCeiling === undefined ||
    (ceiling !== null && (!Number.isFinite(ceiling) || ceiling < 0))
  )
    throw new Error(
      "accept-overrun requires a nonnegative finite --ceiling or unlimited",
    );
  if (
    ["subagentCap", "failedJudgments"].includes(metric) &&
    ceiling !== null &&
    !Number.isSafeInteger(ceiling)
  )
    throw new Error(
      `accept-overrun ${metric} requires a whole-number --ceiling or unlimited`,
    );
  return { values, actor, ceiling, suppliedCeiling };
}

const authorityHash = (state, workOrderPath = state.workOrderPath) =>
  sha256Bytes(
    readFileSync(
      workOrderAuthorityPath(repoRoot, state.workOrderId, workOrderPath),
    ),
  );

// A note's date is a calendar date; the digit shape alone admitted 9999-99-99
// (WO-158).
const calendarDate = (date) => {
  const parsed = new Date(`${date}T00:00:00.000Z`);
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  );
};
// A reactivation note is a field `Reactivation (YYYY-MM-DD)` whose reason
// begins on its line; its digest is that line's bytes from the label on, as
// a withdrawal records the notes it held.
const reactivationNotes = (text) => {
  const order = readWorkOrder(text);
  // A note is a label of the order's own text: one a quotation or a list
  // item shows is an example and reopens nothing.
  return order.labels.flatMap((field) => {
    const date =
      field.colon &&
      /^Reactivation \((\d{4}-\d{2}-\d{2})\)$/u.exec(field.label)?.[1];
    return date && /^[ \t]+\S/u.test(field.lineValue)
      ? [
          {
            date,
            valid: calendarDate(date),
            digest: sha256Bytes(
              order.source.slice(field.start, field.valueStart) +
                field.lineValue,
            ),
          },
        ]
      : [];
  });
};

// `withdrawn` is left only by a changed revision that says why: a reactivation
// note the withdrawn revision did not hold, dated on or after the withdrawal
// (WO-158 criterion 3).
const requireReactivation = (state, workOrderPath) => {
  const {
    disposition,
    ordinal,
    orderHash,
    recordedAt,
    reactivationNotes: held,
  } = state.withdrawal;
  const path = workOrderAuthorityPath(
    repoRoot,
    state.workOrderId,
    workOrderPath,
  );
  const since = recordedAt.slice(0, 10);
  const refusal = `${state.workOrderId} is withdrawn (${disposition}) at ordinal ${ordinal}; activate requires a changed order revision carrying a new reactivation note (**Reactivation (YYYY-MM-DD):** <why>) dated ${since} or later`;
  if (authorityHash(state, workOrderPath) === orderHash)
    throw new Error(`${refusal}; ${workOrderPath} is unchanged`);
  const notes = reactivationNotes(readFileSync(path, "utf8")).filter(
    ({ digest }) => !(held ?? []).includes(digest),
  );
  const impossible = notes.find(({ valid }) => !valid);
  if (impossible)
    throw new Error(
      `${refusal}; ${workOrderPath} dates a new note ${impossible.date}, which is not a calendar date`,
    );
  if (!notes.some(({ date }) => date >= since))
    throw new Error(
      `${refusal}; ${workOrderPath} has ${notes.length ? `new notes dated only before ${since}` : "no new note"}`,
    );
};

// The order's own control segment and its events, numbered as the fold
// numbers them.
const orderSegment = (control, state) => {
  const segment = control.locations.get(state.workOrderId);
  return { segment, events: control.eventSegments.get(segment) ?? [] };
};
// A waiver, defect record or retraction made after release preparation
// leaves the stored pull-request body's criterion lines stale; the pass
// refuses them, so the record's message says so before the document gate.
const storedBodyPath = (state) =>
  docRelative(repoRoot, "finalReviews", `${state.workOrderId}/PR.md`);
const storedBodyHint = (state) =>
  state.finalReviewVersion === PUBLICATION_VERSION
    ? ` Run npm run release -- render ${state.workOrderId} before the document gate.`
    : existsSync(join(repoRoot, storedBodyPath(state))) &&
        criterionRecordsApply(repoRoot, state)
      ? state.repositoryId
        ? " The stored pull-request body's criterion lines are now stale: a target order's records body carries the record's lines written by hand, before the final review's pass."
        : " The stored pull-request body's criterion lines are now stale: npm run release -- prepare --local rewrites them before the final review's pass."
      : "";
// The order's own executor judges its own work, so it never records a waiver,
// a defect or a retraction for its criteria (WO-158 criterion 2, WO-249). The
// commands check it once the phase admits them and their arguments and actor
// flags parse, before anything they judge about the record.
const ownExecutorRefusals = {
  waive:
    "the executor cannot record a waiver of its own order's criterion. The operator's words are recorded from the operator's terminal, a verifier or a reviewer session.",
  defect:
    "the executor cannot record its own order's criterion defective. It records the criterion unmet with the class named; the verifier or the reviewer records the defect.",
  retract:
    "the executor cannot retract a record of its own order's criterion. The operator's words are recorded from the operator's terminal, a verifier or a reviewer session.",
};
const refuseOwnExecutor = (state, action) => {
  const executor = executorOf(repoRoot, state.workOrderId);
  if (executor)
    throw new Error(
      `${action} refused: ${executor}, and ${ownExecutorRefusals[action]}`,
    );
};

// Whether a closed order's pull request is merged, read as release close reads
// it: after fetching origin's main, the order's branch is an ancestor of
// origin/main and origin/main's record holds its passing final review. A
// released order takes no retraction, because its release is published and
// planning files the follow-up from the record. A read that cannot decide
// refuses, since an unseen merge cannot be told from an open pull request.
const closedPullRequest = (state, events) => {
  const unreadable = (cause) =>
    new Error(
      `retract cannot read whether ${state.workOrderId}'s pull request is merged (${cause}); nothing was recorded`,
    );
  let failed;
  try {
    failed = fetchMergedBases(repoRoot, state.workOrderId);
  } catch (error) {
    throw unreadable(error instanceof Error ? error.message : String(error));
  }
  if (failed.length)
    throw unreadable(
      failed
        .map(({ label, cause }) => `the ${label} fetch failed: ${cause}`)
        .join("; "),
    );
  const facts = routeFacts(repoRoot, state, events);
  if (facts.unavailable) throw unreadable(facts.unavailable);
  if (facts.released)
    throw new Error(
      `retract refused: ${state.workOrderId} is released, and a retraction after release close records nothing; a planning pass files the follow-up from the record (npm run plan -- failures)`,
    );
  return {
    pullRequest: orderMerged(state, facts) ? "merged" : "unmerged",
    worktree: facts.launchpad,
  };
};

// The numbered acceptance criteria an order declares, each with its text, or
// null when its authority has no such list to check against.
const declaredCriterionList = (state) =>
  declaredCriteriaOf(
    readFileSync(
      workOrderAuthorityPath(repoRoot, state.workOrderId, state.workOrderPath),
      "utf8",
    ),
  );
const declaredCriteria = (state) =>
  declaredCriterionList(state)?.map((criterion) => criterion.id) ?? null;
// A report is judged against the criteria as they read now, so a defect
// record of amended text is refused; an unreadable authority reads as none.
// A criteria list the reader refuses was read and is not whole, so the
// refusal stands rather than reading as no criteria.
const reportCriteria = (state) => {
  try {
    return declaredCriterionList(state);
  } catch (error) {
    if (error?.code === LIST_UNREAD) throw error;
    return null;
  }
};

/**
 * The briefing each dispatch prints. `briefing` projects the recorded
 * dispatch's briefing read-only for the current phase, so a session that
 * resumes a recorded repair, verification or final review receives what the
 * recording session received, without a second transition.
 */
// The order's log as the running command read it: a handoff's record takes
// its number from the log.
let orderLog = [];
/** What a briefing prints of the record its dispatch ends with: the path
 * and the fields, with the order's declared criteria where they can be
 * read. A criteria list the reader refuses is refused at completion, with
 * its line. */
const publicationForms = (state, kind) =>
  kind === "final-review" && state.finalReviewVersion === PUBLICATION_VERSION
    ? readForms(
        readDocumentInput(
          repoRoot,
          docRelative(repoRoot, "control", formsFile),
        ),
      )
    : undefined;
const recordBriefing = (state, kind, id, path, report) => {
  let criteria = null;
  try {
    criteria = reportCriteria(state);
  } catch {
    // The completion names the unread list; the briefing goes on without it.
  }
  return phaseResultBriefing(path, {
    forms: publicationForms(state, kind),
    kind,
    workOrderId: state.workOrderId,
    id,
    report,
    evidenceRoot: orderEvidenceRoot(repoRoot, state.workOrderId),
    criteria,
  });
};
// The record the executor writes before either completion, the three
// sentences the failure record of 2026-09-28 asked for, and the disclosure
// of what the executor judged unmet, with the routes that spare the cycle (a
// defect record, a waiver and an amendment). `log` is the order's log as it
// stands once the dispatch is recorded.
const ledgerBriefing = (state, before, kind, log = orderLog) =>
  ` Before ${before}: ${recordBriefing(state, kind, handoffRecordId(log), handoffRecordPath(repoRoot, state.workOrderId, log))} A met criterion naming npm test or npm run test:docs stands on that gate's passing row.`;
// The record of the handoff a verification or a final review judges, where
// its completion bound one. A handoff recorded before a handoff ended with a
// record bound none, and the sentence then names the handoff alone.
const latestHandoffRecord = () =>
  orderLog.findLast((event) =>
    Object.hasOwn(REOPENABLE_HANDOFFS, event?.type ?? ""),
  )?.resultPath ?? "its handoff";
const repairSentence =
  "A repair closes the class the finding names: state the rule the repaired code holds and add a case the report did not quote.";
const offRampSentence =
  "A recorded off-ramp whose capture hash matches is judged from the record and never put back to the operator.";
const defectBoundarySentence =
  "A repairable defect within the order's declared surfaces is repaired in the order through Adjacent Repair and may fail a criterion it breaks; a defect outside both its declared criteria and surfaces is boarded with its reproduction.";
const operatorMessageSentence =
  "A question, complaint or stale operator message is not an instruction to stop, narrow or widen work; only an explicit pause, stop or scope prefix changes it.";
const gateClaimSentence =
  "A met criterion naming npm test or npm run test:docs stands on that gate's passing row at the subject; completion consumes rows and runs no gate.";
const verifySentence = `A finding names its class and the rule a repair must hold. ${defectBoundarySentence} ${offRampSentence} ${operatorMessageSentence} ${gateClaimSentence}`;
// In a target checkout, npm would read the target's package.json. Use the
// launchpad's scripts for the npm commands and plan-first. Publication
// resolves its own script path. A test:docs claim with no -- stays verbatim.
const launchpadScripts = {
  release: "release",
  resume: "resume",
  worktree: "worktree",
  plan: "refute-plan",
  worker: "worker",
  adjacent: "adjacent-work",
};
const briefingCommands = (state, text) =>
  state.repositoryId
    ? text
        .replace(
          /node scripts\/plan-first\.mjs/gu,
          launchpadInvocation(repoRoot, "plan-first"),
        )
        .replace(/npm run ([a-z]+) --/gu, (form, name) =>
          launchpadScripts[name]
            ? launchpadInvocation(repoRoot, launchpadScripts[name])
            : form,
        )
    : text;
// The verifier and the final reviewer read this. A criterion the record
// already waives or records defective needs no route. Of the three routes the
// defect record is the reading role's judgment. A waiver or owner-directed
// change needs the owner's words. The second failure also admits a worker re-cut.
const unmetBriefing = (state) => {
  const recorded = new Set(
    [...(state.waivedCriteria ?? []), ...(state.defectiveCriteria ?? [])].map(
      (row) => row.criterionId,
    ),
  );
  const ids = (state.unmetCriteria ?? [])
    .map((row) => row.criterionId)
    .filter((id) => !recorded.has(id));
  if (!ids.length) return "";
  const criterion = ids.length === 1 ? ids[0] : "<criterion>";
  return `\nThe executor recorded ${ids.length === 1 ? "criterion" : "criteria"} ${ids.join(", ")} unmet in ${latestHandoffRecord()}. Three routes spare the cycle. A criterion no candidate can meet as written (${DEFECT_CLASSES.join(", ")}) is recorded defective with its evidence (npm run resume -- defect ${criterion} --class <class> --evidence <text> <actor flags> --work-order ${state.workOrderId}) and judged \`defective\` with that class and the record's ordinal. A waiver is recorded only from the operator's words asking for that criterion's waiver (npm run resume -- waive ${criterion} --reason <text> ${captureUsage} <actor flags> --work-order ${state.workOrderId}), and an owner-directed amendment needs the operator's words changing the criterion (npm run plan -- amend-order). Words that call a criterion wrong or authorize a commit or a pull request ask for neither. After the second failed judgment, the planner and refuter can admit a proof-equivalent replacement (npm run plan -- amend-order ${state.workOrderId} --recut <refuter-report>). Without a route the criterion is judged as it stands.`;
};
/** What a target order's briefing says of the recorded understanding of its
 * repository: each area note beside the registered profile, with the paths it
 * covers, the commit it was written at and how many commits of the base
 * branch in the registered clone touched those paths since. It points and
 * refuses nothing: a note whose block cannot be read, a clone that is not
 * recorded or whose history cannot answer (a shallow or a partial clone)
 * and a commit the clone does not hold are printed as such. The counts
 * share ten seconds between them, so a clone that does not answer costs a
 * briefing that long and no longer. Each path is printed quoted, so a comma
 * or a semicolon inside one reads as part of it. */
const areaNoteBriefing = (state, repository) => {
  const notes = areaNotes(repoRoot, repository.profile);
  if (!notes.length) return "";
  let clone = null;
  try {
    clone = countableClone(
      resolveRecordedClone(repoRoot, state.repositoryId).clone,
    );
  } catch {
    // A clone map that cannot be read leaves every count unknown.
  }
  const revision = `refs/heads/${repository.baseBranch}`;
  const until = Date.now() + 10_000;
  return `\nArea notes of ${state.repositoryId}, each with the paths it covers, the commit it was written at and the commits on ${repository.baseBranch} in the registered clone that touched those paths since:\n${notes
    .map((note) =>
      note.failures.length
        ? `- ${join(repoRoot, note.file)}: its block cannot be read (the document check names the field)`
        : `- ${join(repoRoot, note.file)}: paths ${note.paths.map((path) => JSON.stringify(path)).join(", ")}; commit ${note.commit}; commits since: ${commitsSince(clone, revision, note, { timeoutMs: until - Date.now() })}`,
    )
    .join("\n")}`;
};
/** The workstream document of an order whose header names one, with its
 * rules section, as the briefing prints it. An order that names none, and a
 * header the index would refuse, print nothing here; an id with no document,
 * or with more than one, which the index refuses, is said. */
const workstreamBriefing = (state) => {
  let id;
  try {
    id = parseWorkstreamDeclaration(
      readFileSync(
        workOrderAuthorityPath(
          repoRoot,
          state.workOrderId,
          state.workOrderPath,
        ),
        "utf8",
      ),
      state.workOrderPath,
    );
  } catch {
    return "";
  }
  if (!id) return "";
  const directory = docPath(repoRoot, "workstreams");
  let names = [];
  try {
    names = readdirSync(directory)
      .sort()
      .filter(
        (entry) =>
          entry.startsWith(`${id}-`) &&
          entry.endsWith(".md") &&
          containedRegularFile(join(directory, entry), repoRoot),
      );
  } catch {
    // No workstreams directory: no document.
  }
  if (names.length !== 1)
    return `\nThis order declares workstream ${id}, which has ${names.length ? "more than one document" : "no document"} under ${directory}.`;
  const file = join(directory, names[0]);
  let rules;
  try {
    rules = markdownSection(readFileSync(file, "utf8"), "Rules", {
      depths: [2],
    });
  } catch {
    // A document that cannot be read is named without its section.
  }
  return `\nThis order is a member of workstream ${id}: ${file}, ${rules ? `whose section Rules (line ${rules.line}) holds the rules every member follows` : "which has no Rules section"}.`;
};
const targetBriefing = (state, review = false) => {
  if (!state.repositoryId) return "";
  const repository = loadConfig(repoRoot).repositories[state.repositoryId];
  if (!repository)
    return `\nTarget repositories.${state.repositoryId} is not registered; restore its repository declaration before running target checks or completing this phase.`;
  const entry = targetWorktreeForOrder(repoRoot, state.workOrderId);
  const location = entry
    ? join(entry.target, repository.documentationRoot)
    : `${state.repositoryId}/${repository.documentationRoot} (target worktree not registered)`;
  // A profile path that leaves the launchpad is one activation refuses; it
  // is named as declared and never resolved.
  const profile = !repository.profile
    ? `${location}; repositories.${state.repositoryId} declares no profile.`
    : repository.profile.split("/").includes("..")
      ? `${location}; repositories.${state.repositoryId} declares a profile outside the launchpad (${JSON.stringify(repository.profile)}), which is not read.`
      : `${location} and the registered profile ${join(repoRoot, repository.profile)}.`;
  return `\nRepo-native authority includes ${profile} Target gate claims stand on ${review ? targetGateCommand(repoRoot, state.workOrderId, "review") : `${targetGateCommand(repoRoot, state.workOrderId, "plain")} [--review]`}; the instance document gate, which a criterion names as npm run test:docs, runs as ${launchpadInvocation(repoRoot, "test-runner")} --document. This target order records no release; release prepare returns that outcome without assigning a version.${review ? ` Integrate the paired launchpad records with npm run worktree -- integrate ${state.workOrderId}, directly from this target root; this does not merge the target branch. Commit the reviewed target change on wo-${state.workOrderId.slice(3)} before final-review-result pass; after the pass, ${recordsInInstance(state) ? `commit the instance records (the order's records and evidence): repositories.${state.repositoryId}.records keeps them in this instance, so no records step is owed and the target is published at the reviewed commit.` : "commit the instance records (the order's records and evidence), run npm run resume -- target-records <actor flags>, whose footer names that commit, then commit the moved records' removal."} ${publishStep(state)}` : ""}${areaNoteBriefing(state, repository)}${workstreamBriefing(state)}`;
};
/** Whether an order's standing file is there: a regular file, never a link
 * or a directory at its path. */
const standingFile = (state) => {
  const path = standingFilePath(repoRoot, state.workOrderId);
  return lstatSync(join(repoRoot, path), { throwIfNoEntry: false })?.isFile()
    ? path
    : null;
};
/** The line the executor's briefing carries, in its implementation and in a
 * repair, while its standing file exists, and nothing without one.
 * `completion` is the command that ends the phase and removes the file. */
const standingBriefing = (state, completion) => {
  const path = standingFile(state);
  return path
    ? `\nStanding: ${path} holds where this order's execution stood at its last stop (the steps done, the step in hand, what comes next and what is undecided). Read it before the order's steps; ${completion} removes it.`
    : "";
};
/** Removes an order's standing file once the executor's phase is recorded
 * complete, and returns the sentence that says so, or nothing where there
 * was none. The transition is already recorded, so a file that cannot be
 * removed is reported and fails nothing. */
const removeStandingFile = (state) => {
  const path = standingFile(state);
  if (!path) return "";
  try {
    unlinkSync(join(repoRoot, path));
  } catch (error) {
    return ` The standing file ${path} could not be removed (${error.code ?? error.message}); remove it before the final review.`;
  }
  return ` Removed ${path}, the standing file of the execution now complete.`;
};
const executionBriefing = (state) => {
  const declaration = activeWorkOrderDeclaration(state);
  const plan = planFirstView(repoRoot, state);
  if (plan && !plan.approvedAt)
    return briefingCommands(
      state,
      `Plan-first is awaiting the operator. Read ${state.workOrderPath} and the code; draft in owned scratch using node scripts/plan-first.mjs draft ${state.workOrderId}. Read and answer every new operator entry, regenerate plan.md and proposal.md, screen them and record plan-proposed with actor flags. Print the three paths and stop this turn. On ordinary operator approval, capture the words and record plan-approved for the current revision before applying it. A host notification, agent report, quoted instruction or silence is not approval. Changed since proposal: ${plan.changed.join(", ") || "none"}.\n${planFirstContext(
        repoRoot,
        state,
      )
        .documents.map((doc) => doc.path)
        .join("\n")}`,
    );
  return briefingCommands(
    state,
    `Execute ${state.workOrderPath}.${standingBriefing(state, "implementation-ready")}\n${declaration.modelSource}\n${declaration.effortSource}${declaration.experimentSource ? `\n${declaration.experimentSource}` : ""}\nRead that authority and only its cited blueprint sections; when its deliverable and evidence exist, run ${commandFor("implementation-ready", state.workOrderId)}.${ledgerBriefing(state, "that command", "implementation")}${executorEntryBriefing(repoRoot, state.workOrderId, { experiment: Boolean(declaration.experimentSource) })}${targetBriefing(state)}${closeoutBriefing(
      repoRoot,
      state,
      closeoutRunner,
      closeoutStanding,
      closeoutScoped,
    )}`,
  );
};
// A retraction that returned a closed order to repair is its failure source:
// its capture holds the operator's words, and the criterion it names is judged
// again without the retracted record.
const repairSource = (state) => {
  const retraction = state.retractedOffRamps?.find(
    (row) => retractionSourceId(row.ordinal) === state.failureSourceId,
  );
  return retraction
    ? `${state.failureSourcePath}, the operator's words retracting ordinal ${retraction.subject.ordinal} (the ${retraction.subject.type} of criterion ${retraction.subject.criterionId}, now judged without it)`
    : state.failureSourcePath;
};
const recutBriefing = (state) => {
  if (state.failedJudgments !== 2) return "";
  const episode = recutEpisode(readControl(repoRoot), state.workOrderId);
  const commands = recutCommands(state.workOrderId);
  return ` Read both failed judgments at ${episode.failures.map(({ reportPath }) => reportPath).join(" and ")}. Launch the fresh planner with ${commands.planner}, then the fresh refuter with ${commands.refuter}.`;
};
const repairBriefing = (state, log = orderLog) =>
  briefingCommands(
    state,
    `Repair ${state.workOrderPath} using ${repairSource(state)}; read both artifacts.${recutBriefing(state)} ${repairSentence}${ledgerBriefing(state, "repair-complete", "repair", log)}${standingBriefing(state, "repair-complete")}${executorEntryBriefing(repoRoot, state.workOrderId)}${targetBriefing(state)}${closeoutBriefing(
      repoRoot,
      state,
      closeoutRunner,
      closeoutStanding,
      closeoutScoped,
    )}`,
  );
const preflightBriefing = (state) => {
  if (state.repositoryId) return "";
  const names = readPreflightSuites(
    readFileSync(
      workOrderAuthorityPath(repoRoot, state.workOrderId, state.workOrderPath),
      "utf8",
    ),
  );
  return `\nHandoff evidence: the structural row and ${names.length ? names.map((name) => `suite:${name}`).join(", ") : "no declared --only suites"} at the current code identity; the document row for the exact candidate tree. Consume the recorded rows; probe with npm test -- --only <suite>.`;
};
// The order's own known-issues text is quoted as written, outside the rewrite.
// A target order's verifier reads the selection its target clause names; a
// launchpad order's verifier consumes the executor's complete row, which the
// handoff evidence line above it already names.
const verifierCloseout = (state) =>
  state.repositoryId
    ? closeoutBriefing(
        repoRoot,
        state,
        closeoutRunner,
        closeoutStanding,
        closeoutScoped,
      )
    : "";
const verificationBriefing = (state, reportPath) =>
  `${briefingCommands(state, `Verify ${state.workOrderPath}; write the immutable report to ${reportPath}. ${recordBriefing(state, "verification", basename(reportPath, ".md"), judgmentRecordPath(reportPath), reportPath)}\n${verifySentence}${state.failedJudgments ? ` Attack the change; ${AFTER_REPAIR}. ${JUDGMENT_GROUNDS}` : ""}${unmetBriefing(state)}`)}${preflightBriefing(state)}${verificationKnownIssues(repoRoot, state)}${briefingCommands(state, `${targetBriefing(state)}${verifierCloseout(state)}`)}`;
const finalReviewBriefing = (state, reportPath) =>
  briefingCommands(
    state,
    `Final-review ${state.workOrderPath}, the complete verification sequence, and ideation receipt; write ${reportPath}. ${recordBriefing(state, "final-review", basename(reportPath, ".md"), judgmentRecordPath(reportPath), reportPath)}\n${defectBoundarySentence} ${offRampSentence} ${operatorMessageSentence} ${gateClaimSentence}${unmetBriefing(state)}${targetBriefing(state, true)}${closeoutBriefing(
      repoRoot,
      state,
      closeoutRunner,
      closeoutStanding,
      closeoutScoped,
    )}`,
  );
// A result's own advisories print once and ride on its evidence.
const recordAdvisories = (evidence, lines) => {
  for (const line of lines) {
    console.warn(`Advisory: ${line}`);
    evidence.advisories.push(line);
  }
};
function judgmentFields(state, returned, report, evidence) {
  if (!returned) return {};
  const failed = state.failedJudgments + 1;
  const ceiling = state.judgmentCeiling;
  const level = stopLevel(repoRoot, "judgment-bound");
  if (level === "advise" && ceiling !== null && failed >= ceiling)
    recordAdvisories(evidence, [
      stopAdvisory(
        "judgment-bound",
        `Failed judgments reached count ${failed} at ceiling ${ceiling}`,
      ),
    ]);
  return {
    judgment: { failed, ceiling, level },
    returned: { ...returned, report },
  };
}

// The record a completion validates, read at the dispatch's own path, with
// what the event binds of it and what the gate claims read from it. `report`
// is a judgment's allocated report and `directory` the directory that holds
// the record.
async function phaseRecord(
  action,
  state,
  { verdict = "ready", actor, id, path, report, directory },
) {
  const kind = PHASE_RESULT_KINDS[action];
  const criteria = reportCriteria(state);
  const evidenceRoot = orderEvidenceRoot(repoRoot, state.workOrderId);
  const forms = publicationForms(state, kind);
  const { record, digest } = readPhaseResult(repoRoot, path, directory, {
    forms,
    kind,
    workOrderId: state.workOrderId,
    id,
    report,
    evidenceRoot,
    criteria,
  });
  const result = validatePhaseResult(record, {
    forms,
    followups:
      forms && verdict === "pass"
        ? (await import("./lib/review-publication.mjs")).followupIds(
            repoRoot,
            state.workOrderId,
          )
        : [],
    path,
    kind,
    workOrderId: state.workOrderId,
    id,
    verdict,
    subject: await phaseSubject(repoRoot, state.workOrderId),
    actor,
    report,
    criteria,
    state,
    evidenceRoot,
    exists: evidenceFile(repoRoot, state.workOrderId),
  });
  // A blocking finding without its ground or its reproduction is answered
  // at the root's level for the stop: refused, advised or passed over.
  const advisories = [];
  if (result.groundProblems.length) {
    const found = `${path}: ${result.groundProblems.join("; ")}`;
    const level = stopLevel(repoRoot, "finding-ground");
    if (level === "refuse")
      throw new Error(stopRefusal("finding-ground", found));
    if (level === "advise")
      advisories.push(stopAdvisory("finding-ground", found));
  }
  return {
    ...result,
    advisories,
    resultPath: path,
    resultHash: digest,
    // What the gate claims and the handoff's own message read.
    claims: {
      checked: criteria !== null,
      path,
      declared: criteria,
      met: result.met,
      unmet: result.unmet,
      claims: criterionGateClaims(criteria, result.met, state),
      advisories: criteria
        ? []
        : [
            `${state.workOrderPath} declares no numbered acceptance criteria this completion can read; the criteria of ${path} are not checked against it.`,
          ],
      ...(result.receipts ? { receipts: result.receipts } : {}),
    },
  };
}
// A handoff's record, at the path its number in the order's log gives it.
const handoffRecord = (action, state, events, actor) =>
  phaseRecord(action, state, {
    actor,
    id: handoffRecordId(events),
    path: handoffRecordPath(repoRoot, state.workOrderId, events),
    directory: docPath(repoRoot, "evidence", state.workOrderId),
  });
// An accepted handoff's record is immutable. A handoff command run again
// over changed bytes is refused by the digest its event holds, and the
// first accepted result stands; over the same bytes the phase answers.
const requireHandoffPhase = (action, state, events, pending) => {
  const accepted =
    state.phase === pending
      ? undefined
      : events.findLast(
          (event) =>
            event.type ===
              (action === "implementation-ready"
                ? "ImplementationReady"
                : "RepairCompleted") && event.resultHash,
        );
  if (accepted) {
    const digest = phaseResultDigest(
      repoRoot,
      accepted.resultPath,
      docPath(repoRoot, "evidence", state.workOrderId),
    );
    if (digest !== accepted.resultHash)
      throw new Error(
        `${accepted.resultPath}: this handoff's record was accepted at ${accepted.resultHash}, and ${digest ? `its bytes now hash to ${digest}` : "it is absent"}. An accepted record is immutable and the first accepted result stands; restore the accepted bytes.`,
      );
  }
  requirePhase(state, events, pending);
};

// The command names its dispatch through the phase. A later dispatch or a
// new activation cannot adopt the previous judge's result.
function resultRequest(action, args, state, events) {
  const verification = action === "verification-result";
  const pending = verification ? "verifying" : "final-review";
  const kind = verification ? "Verification" : "FinalReview";
  const idField = verification ? "verificationId" : "finalReviewId";
  let recorded;
  if (state.phase !== pending) {
    const id = verification ? state.latestVerificationId : state.finalReviewId;
    // The fold names the result this phase rests on. A waiver or a
    // retraction within the dispatch can leave that result standing.
    const succeeded = verification
      ? state.phase === "verified"
      : state.phase === "closed" && !state.targetRecords;
    const failed =
      ["needs-fix", "held"].includes(state.phase) &&
      state.failureSourceId === id;
    if (id && (succeeded || failed))
      recorded = events.findLast(
        (row) => row.type === kind + "Completed" && row[idField] === id,
      );
    // A completion that bound no record has nothing a retry can be
    // compared with, so the phase answers it.
    if (!recorded?.resultHash) requirePhase(state, events, pending);
  }
  const [verdict, ...actorArgs] = args;
  if (!["pass", "fail"].includes(verdict))
    throw new Error(actorUsage(action, "pass|fail"));
  const actor = completionActor(
    action,
    actorArgs,
    state,
    verification ? "verifier" : "reviewer",
    "pass|fail",
  );
  if (!recorded) return { verdict, actor };
  const id = recorded[idField];
  if (recorded.verdict !== verdict || !isDeepStrictEqual(recorded.actor, actor))
    throw new Error(
      `completion already recorded for ${id}: ${recorded.verdict}; the verdict or actor differs`,
    );
  // The same command over the same record is the recorded completion. A
  // record of other bytes is another result, and the accepted one stands.
  const digest = phaseResultDigest(
    repoRoot,
    recorded.resultPath,
    docPath(
      repoRoot,
      verification ? "verifications" : "finalReviews",
      state.workOrderId,
    ),
  );
  if (digest !== recorded.resultHash)
    throw new Error(
      `completion already recorded for ${id}: ${recorded.verdict}, with its record ${recorded.resultPath} accepted at ${recorded.resultHash}; ${digest ? `that record's bytes now hash to ${digest}` : "that record is absent"}. An accepted record is immutable and the first accepted result stands; restore the accepted bytes.`,
    );
  return { verdict, actor, adopted: `Already recorded ${id}: ${verdict}.` };
}

const heldMessage = (state, { judgment }) =>
  judgment?.level === "refuse" &&
  judgment.ceiling !== null &&
  judgment.failed >= judgment.ceiling
    ? `The order is held at count ${judgment.failed}, ceiling ${judgment.ceiling}. Release it with ${briefingCommands(state, judgmentReleaseCommand(state, judgment.failed))}.`
    : "";
// The advisories and rows the handoff produced ride on the completion's
// evidence, beside the diff check's.
const completionHandoff = (evidence, handoff, gates) => {
  for (const message of handoff.advisories)
    console.warn(`Advisory: ${message}`);
  evidence.advisories.push(...handoff.advisories, ...gates.advisories);
  if (gates.productGate) evidence.productGate = gates.productGate;
  if (gates.targetGate) evidence.targetGate = gates.targetGate;
  if (gates.documentGate) evidence.documentGate = gates.documentGate;
  // The live receipts the met criteria cited, each at the handoff identity.
  if (gates.liveReceipts) evidence.liveReceipts = gates.liveReceipts;
};
const recordedBriefings = {
  active: executionBriefing,
  repairing: repairBriefing,
  verifying: (state) =>
    verificationBriefing(state, state.latestVerificationPath),
  "final-review": (state) => finalReviewBriefing(state, state.finalReviewPath),
};

// The runner's suite declarations, which the closeout selection reads to
// classify a target order's launchpad paths; loaded once, after the order is
// selected, by an action that prints that selection.
let closeoutRunner;
// The passing complete review row at the current code identity, where one
// stands: a briefing then says the complete run is satisfied by it.
let closeoutStanding;
// The selected order's closeout selection, computed once for the briefing
// that prints it.
let closeoutScoped;
const run = async (argv) => {
  const storage = controlPaths(repoRoot);
  let [action = "status", ...rawArgs] = argv;
  let releaseExecutorWriter;
  const harnessHostPath = join(
    repoRoot,
    "packages/skeleton/dist/src/harness-host.js",
  );
  // What a dispatch says of Codex background processes it closed.
  let codexLeftovers = "";
  const reserveCodexDispatch = async (worktree = repoRoot) => {
    const thread = process.env.CODEX_THREAD_ID;
    if (!thread) {
      // A dispatch from another host is where the background server an
      // ended Codex session left running is closed, when no Codex process
      // is alive to use it.
      codexLeftovers = closeLeftoverCodexServers({ repository: worktree });
      return;
    }
    if (!existsSync(harnessHostPath)) {
      throw new Error(
        `Codex writer reservation unavailable; harness runtime is not built. Run ${isKitRoot(repoRoot) ? "node scripts/bootstrap.mjs" : "npm run build"} before retrying this dispatch.`,
      );
    }
    const {
      reserveCodexDispatchWriter,
      harnessWriterView,
      releaseHarnessWriter,
    } = await import(pathToFileURL(harnessHostPath));
    // A runtime built before this script lacks the entry point (WO-166-D014).
    if (typeof reserveCodexDispatchWriter !== "function")
      throw new Error(
        "Codex writer reservation unavailable; the built harness runtime lacks reserveCodexDispatchWriter. Run node scripts/bootstrap.mjs before retrying this dispatch.",
      );
    // A reservation this session already held, or a holder that cannot be
    // observed, is not this dispatch's to release.
    let held = true;
    try {
      const holder = harnessWriterView(worktree);
      held =
        holder.reserved &&
        holder.actorId === createHash("sha256").update(thread).digest("hex");
    } catch {
      // The reservation below names what could not be read.
    }
    reserveCodexDispatchWriter(worktree, thread);
    if (!held && typeof releaseHarnessWriter === "function")
      releaseRefusedDispatch = () => {
        try {
          releaseHarnessWriter(worktree, {
            cwd: worktree,
            session_id: thread,
            hook_event_name: "Stop",
          });
        } catch {
          // The refusal names the first failure; writer --show reports the rest.
        }
      };
  };
  reportHarnessRuntime(repoRoot);
  if (
    ["plan-proposed", "plan-approved"].includes(action) &&
    /^WO-\d{3}$/.test(rawArgs[0] ?? "")
  )
    rawArgs = [...rawArgs.slice(1), "--work-order", rawArgs[0]];
  const { args, workOrder } = selectionArgs(rawArgs);
  const planning = action === "accept-overrun" && args[1] === "--planning";
  if (planning && (workOrder || args[0] !== "subagentCap"))
    throw new Error("--planning accepts only subagentCap without --work-order");
  if (planning) {
    const { added, branch, ceiling } = await acceptPlanningCap(repoRoot, () => {
      const { values, actor, ceiling, suppliedCeiling } = overrunArgs(
        args[0],
        args.slice(2),
        "accept-overrun subagentCap --planning",
      );
      if (ceiling !== null && !/^[1-9]\d*$/u.test(suppliedCeiling))
        throw new Error(
          "planning requires a whole-number ceiling or unlimited",
        );
      return {
        ...routeCapture(action, values),
        ceiling,
        reason: values.get("--reason"),
        actor,
      };
    });
    process.stdout.write(
      `${added ? "Recorded" : "Already recorded"} DispatchBoundAccepted for ${branch} subagentCap=${ceiling ?? "unlimited"}.\n`,
    );
    return;
  }

  let control = readControl(repoRoot);
  let branch = action === "usage" ? undefined : branchWorkOrder(repoRoot);
  // Foreign worktrees need registration even when the launchpad has an order
  // branch. Compare its physical identity so aliases keep self selection;
  // launchpads without target configuration retain their copied-script resolver.
  if (
    !["usage", "times", "activate"].includes(action) &&
    !(action === "status" && args.includes("--all")) &&
    (existsSync(targetRegistryPath(repoRoot)) ||
      Object.keys(loadConfig(repoRoot).repositories).length > 0) &&
    runGit(process.cwd(), ["rev-parse", "--show-toplevel"], {
      onFailure: () => undefined,
    }) !== directoryIdentity(repoRoot)
  ) {
    branch = registeredOrder(repoRoot, process.cwd());
    if (!branch) {
      const reason = `${process.cwd()} is not a registered target worktree; no order selected`;
      if (action === "status" && args.includes("--json"))
        throw new Error(reason);
      process.stdout.write(`${reason}\n`);
      return;
    }
    if (workOrder && workOrder !== branch)
      throw new Error(
        `target worktree selects ${branch}; --work-order differs`,
      );
  }
  let latestClosed =
    action === "usage"
      ? undefined
      : latestClosedOrder(control, repoRoot, "HEAD", branch);
  if (action === "activate" && workOrder && args[0] !== workOrder)
    throw new Error("activation id must match --work-order");
  if (action === "activate" && branch && !workOrder && args[0] !== branch)
    throw new Error(
      `activation binds ${branch}; use --work-order ${args[0]} to override`,
    );
  // `status --all --json` answers for every order, so it selects none (WO-164).
  const allOrders = action === "status" && args.includes("--all");
  // Named by --work-order or, on the order's own branch, by the branch.
  const unactivated =
    action === "withdraw"
      ? unactivatedOrderFile(control, workOrder ?? branch)
      : undefined;
  const selected =
    action === "times" || action === "usage" || allOrders
      ? undefined
      : selectWorkOrder(control, {
          workOrder: action === "activate" ? args[0] : workOrder,
          branch,
          latestClosed,
          allowNew: action === "activate" || Boolean(unactivated),
          allowAmbiguous: action === "status" && !args.includes("--json"),
        });
  let state = control.orders.get(selected)?.state ?? fold([]);
  // The log holds nothing of an order withdrawn before any activation: its
  // state is the empty one with the order's number and file.
  if (unactivated)
    state = { ...state, workOrderId: selected, workOrderPath: unactivated };
  const orderEvents = selected ? eventsForOrder(control, selected) : [];
  orderLog = orderEvents;
  let message;
  let statuses;
  if (
    [
      "next",
      "fix",
      "verify",
      "briefing",
      "final-review",
      "implementation-ready",
      "repair-complete",
    ].includes(action)
  )
    closeoutRunner = await closeoutRunnerFor(repoRoot, state);
  // Only a dispatch or a briefing prints the selection that reads the row,
  // and only a selection that owes the complete run reads it; a completion
  // records its advisory without it. A launchpad order's verification
  // briefing prints no selection, so nothing is read for it.
  if (["next", "fix", "verify", "briefing", "final-review"].includes(action)) {
    closeoutScoped = closeoutScope(repoRoot, state, { runner: closeoutRunner });
    if (
      closeoutScoped.launchpad === "complete" &&
      (action !== "verify" || state.repositoryId)
    )
      closeoutStanding = await closeoutStandingFor(repoRoot);
  }

  // A dispatch run again is admitted under its bound, or on the operator's
  // phrase after a stop there, which is then on record before the dispatch
  // goes on. `serialize` takes the lock for a command that runs without it,
  // and the phrase is judged again inside, where no other run can answer it.
  const admitRedispatch = async (serialize = (operation) => operation()) => {
    const { phrase } = LIFECYCLE_ROUTES[action];
    const judge = () =>
      requireRedispatchBound(repoRoot, {
        workOrder: state.workOrderId,
        intent: phrase,
      });
    const standing = judge();
    await reserveCodexDispatch();
    if (!standing?.continuation) return "";
    return serialize(() => {
      const continuation = judge()?.continuation;
      return continuation
        ? recordContinuation(action, state, phrase, continuation)
        : "";
    });
  };
  // The phase's own dispatch, run again while its stop waits for the
  // operator, is a dispatch of its own: it delivers the briefing the phase
  // already holds and records no second request.
  const stopWaits =
    RECORDED_DISPATCHES[state.phase] === action &&
    stoppedDispatch(state) === action;
  switch (stopWaits ? "stopped-dispatch" : action) {
    case "stopped-dispatch":
      message = `${await admitRedispatch()}${recordedBriefings[state.phase](state)}`;
      break;
    case "usage": {
      if (
        workOrder ||
        args.length > 1 ||
        (args.length === 1 && args[0] !== "--json")
      )
        throw new Error("usage: resume usage [--json]");
      const usage = controlUsageProjection(control);
      message =
        args[0] === "--json"
          ? JSON.stringify(usage, null, 2)
          : renderControlUsage(usage);
      break;
    }
    case "status": {
      // `--refresh` rewrites the projection from the fold and appends no
      // event; without it status stays read-only and only warns.
      const refresh = args.includes("--refresh");
      if (refresh) args.splice(args.indexOf("--refresh"), 1);
      if (
        allOrders
          ? workOrder || args.length !== 2 || !args.includes("--json")
          : args.length > 1 || (args.length === 1 && args[0] !== "--json")
      )
        throw new Error(
          "usage: resume status [--json] [--refresh] | resume status --all --json",
        );
      const rendered = render(control, latestClosed, storage, branch);
      if (refresh) project(rendered);
      else warnIfProjectionDisagrees(rendered, control.orders.size === 0);
      if (allOrders) {
        // One fold returns the per-order form's objects for every order, in
        // id order; the release set dependency edges read is read once.
        let releases;
        const routeContext = {};
        const releaseSet = () => (releases ??= dependencyReleaseSet(repoRoot));
        statuses = [...control.locations.keys()].sort().map((id) => {
          const order = control.orders.get(
            selectWorkOrder(control, { workOrder: id }),
          ).state;
          return versionedStatus(
            statusProjection(
              control,
              id,
              readDependencies(repoRoot, order, control, releaseSet),
              routeContext,
            ),
          );
        });
        message = JSON.stringify(statuses);
        break;
      }
      message =
        args[0] === "--json"
          ? JSON.stringify(
              versionedStatus(
                statusProjection(
                  control,
                  selected,
                  readDependencies(repoRoot, state, control),
                ),
              ),
              null,
              2,
            )
          : rendered;
      if (
        !args.includes("--json") &&
        existsSync(docPath(repoRoot, "control", "plan-refutations.jsonl")) &&
        [...control.orders.values()].some(
          ({ state }) => state.failedJudgments >= 2,
        ) &&
        readFileSync(
          docPath(repoRoot, "control", "plan-refutations.jsonl"),
          "utf8",
        ).includes('"recut"')
      ) {
        const { currentRecutAmendments } =
          await import("./lib/plan-receipts.mjs");
        const recuts = currentRecutAmendments(repoRoot);
        if (recuts.length)
          message = render(
            control,
            latestClosed,
            storage,
            branch,
            undefined,
            recuts,
          );
      }
      if (args[0] !== "--json" && recoveryActions(state, orderEvents).length)
        message += `\nLocal recovery (${state.workOrderId}): target-records can rerun; a records receipt or moved source remains.\n`;
      // An attestation reads its harness observations here; a record that
      // cannot be parsed is named before the next attestation meets it.
      if (args[0] !== "--json" && readDiscoveryRecord().parseError)
        message += `\nDiscovery record: ${readDiscoveryRecord().parseError}; an attestation compares nothing with it until it parses (npm run discover -- harness rewrites only a parsed record).\n`;
      if (
        args[0] !== "--json" &&
        existsSync(docPath(repoRoot, "control", "budgets.json"))
      ) {
        const { collectMeta, metaHealth } = await import("./lib/meta.mjs");
        message += `\n${metaHealth(await collectMeta(repoRoot))}\n`;
      }
      if (args[0] !== "--json" && state.phase === "closed") {
        const { stop } = routeOrder(
          state,
          orderEvents,
          routeFacts(repoRoot, state, orderEvents),
        );
        if (stop?.reason === "awaiting-publish")
          message += `\nRoute for ${state.workOrderId}: ${stop.reason}\n${stop.next}\n`;
      }
      break;
    }
    case "times":
      if (args.length || workOrder) throw new Error("usage: resume times");
      {
        const events = [];
        const locations = [];
        for (const [segment, entries] of control.eventSegments) {
          for (const [index, event] of entries.entries()) {
            events.push(event);
            locations.push(
              segment === storage.legacy
                ? undefined
                : { segment, ordinal: index + 1 },
            );
          }
        }
        message = recoverControlTimes(repoRoot, events, locations);
      }
      break;
    case "briefing": {
      if (args.length)
        throw new Error("usage: resume briefing [--work-order WO-NNN]");
      const recorded = recordedBriefings[state.phase];
      if (!recorded)
        throw new Error(
          `no dispatch is recorded in phase ${state.phase}; run: ${
            legalCommands(state, orderEvents).join(" or ") ||
            "no command is currently legal"
          }`,
        );
      message = recorded(state);
      break;
    }
    case "checkpoint": {
      // A recovery point taken where a long order's part ends: the working
      // tree, tracked and untracked, as a commit under the order's
      // checkpoint refs, as a transition takes one. It appends no event, so
      // the order's phase and status read as before it.
      if (args.length)
        throw new Error("usage: resume checkpoint [--work-order WO-NNN]");
      if (!state.workOrderId || !openPhases.includes(state.phase))
        throw new Error(
          `checkpoint requires an open work order; observed ${state.workOrderId ?? "no order"} in phase ${state.phase}`,
        );
      const { checkpointRef, checkpointSha } = createCheckpoint(
        repoRoot,
        "checkpoint",
        state.workOrderId,
      );
      message = `Recorded recovery checkpoint ${checkpointRef} at ${checkpointSha} for ${state.workOrderId}; no event appended. Restore its files with git checkout ${checkpointRef} -- .`;
      break;
    }
    case "activate": {
      requirePhase(state, orderEvents, "none", "closed", "withdrawn");
      const [workOrderId, workOrderPath] = args;
      if (!/^WO-\d{3}$/.test(workOrderId ?? "") || !workOrderPath)
        throw new Error(
          "usage: resume activate WO-NNN docs/work-orders/<file>.md",
        );
      if (state.phase === "withdrawn")
        requireReactivation(state, workOrderPath);
      const declaration = workOrderDeclaration(workOrderPath, { workOrderId });
      const filedBytes = readFileSync(
        workOrderAuthorityPath(repoRoot, workOrderId, workOrderPath),
      );
      const source = filedBytes.toString("utf8");
      // An umbrella record is superseded whole; the orders it names carry
      // its obligations, and no control event closes it (WO-190).
      const umbrella = umbrellaRecord(source, workOrderPath, workOrderId);
      if (umbrella)
        throw new Error(
          `${workOrderPath}: activation refused: ${workOrderId} is an umbrella record superseded by ${umbrella.successors.join(", ")}; activate a successor instead`,
        );
      if (state.allocation) {
        if (workOrderPath !== state.workOrderPath)
          throw new Error("allocated authority path differs from activation");
        checkGeneratedSections(
          source,
          workOrderPath,
          allocationSections(state.allocation),
        );
        if (
          JSON.stringify(parseDerivedProvenance(source, workOrderPath)) !==
          JSON.stringify(state.provenance)
        )
          throw new Error("allocated provenance differs from authority");
      }
      const repository = declaration.repository;
      if (
        repository &&
        !Object.hasOwn(loadConfig(repoRoot).repositories, repository.id)
      )
        throw new Error(
          `${workOrderPath}: unknown repository id ${JSON.stringify(repository.id)} in dotln.config.json`,
        );
      if (repository) {
        const { profile } = loadConfig(repoRoot).repositories[repository.id];
        if (profile === undefined)
          console.warn(
            `Advisory: repository ${repository.id} declares no profile`,
          );
        else {
          try {
            const file = resolve(repoRoot, profile);
            if (!containedRegularFile(file, repoRoot))
              throw new Error("not a contained regular file");
            readFileSync(file);
          } catch {
            throw new Error(
              `${workOrderPath}: repository ${repository.id} profile must be a readable contained regular file: ${profile}`,
            );
          }
        }
      }
      let baseCommit = repository?.baseCommit;
      if (repository && !baseCommit) {
        const entry = targetWorktreeForOrder(repoRoot, workOrderId);
        const remedy = `run worktree start ${workOrderId} ${workOrderPath} from the main launchpad`;
        if (
          !entry ||
          entry.launchpad !== directoryIdentity(repoRoot) ||
          entry.repositoryId !== repository.id
        )
          throw new Error(
            `${workOrderPath}: activation needs the base from this order's started target worktree. ${remedy}`,
          );
        baseCommit = entry.baseCommit;
        boundTargetWorktree(
          repoRoot,
          { workOrderId, repositoryId: repository.id, baseCommit },
          remedy,
        );
      }
      const dependencies = readDependencies(
        repoRoot,
        { workOrderId, workOrderPath },
        control,
      );
      if (dependencies.blocking.length)
        throw new Error(dependencyRefusal(workOrderPath, dependencies));
      appendTransition(action, {
        type: "WorkOrderActivated",
        filedDigest: sha256Bytes(filedBytes).slice(7),
        workOrderId,
        workOrderPath,
        effortDeclarationValidated: true,
        ...(repository
          ? {
              repositoryId: repository.id,
              baseCommit,
              documentationRoot:
                loadConfig(repoRoot).repositories[repository.id]
                  .documentationRoot,
            }
          : {}),
      });
      message = `Activated ${workOrderId}.`;
      break;
    }
    case "plan-proposed": {
      requirePhase(state, orderEvents, "active");
      if (!planFirstView(repoRoot, state))
        throw new Error("plan-first is not elected");
      const actor = parseActor(action, args);
      const proposal = proposedPlan(repoRoot, state);
      const screen = screenPlanFirst(repoRoot, state);
      if (["refused", "error"].includes(screen.status))
        throw new Error(`plan-first screen: ${JSON.stringify(screen)}`);
      appendTransition(action, {
        type: "PlanProposed",
        workOrderId: state.workOrderId,
        ...proposal,
        actor,
      });
      message = `Plan proposed. Read and answer in the terminal or conversation document:\n${planFirstContext(
        repoRoot,
        state,
      )
        .documents.map((doc) => doc.path)
        .join(
          "\n",
        )}\nStop this turn and await the operator's response. Screen: ${screen.status}.`;
      break;
    }
    case "plan-approved": {
      requirePhase(state, orderEvents, "active");
      const plan = planFirstView(repoRoot, state);
      if (!plan?.proposedAt || plan.approvedAt || plan.changed.length)
        throw new Error(
          `plan-approved requires a current, unsuperseded proposal; changed: ${plan?.changed.join(", ") || "none"}`,
        );
      const { values, actorArgs } = routeArgs(action, args, {
        "--capture": "one",
        "--capture-hash": "one",
      });
      const actor = parseActor(action, actorArgs);
      const capture = routeCapture(action, values);
      if (proposedPlan(repoRoot, state).diffDigest !== plan.diffDigest)
        throw new Error("candidate differs from proposed revision");
      const screen = screenPlanFirst(repoRoot, state);
      if (["refused", "error"].includes(screen.status))
        throw new Error(`plan-first screen: ${JSON.stringify(screen)}`);
      appendTransition(action, {
        type: "PlanApproved",
        workOrderId: state.workOrderId,
        proposalOrdinal: plan.proposalOrdinal,
        ...capture,
        actor,
      });
      message =
        "Plan approval recorded for the current proposal; apply the accepted candidate with scripts/plan-first.mjs apply, then continue implementation.";
      break;
    }
    case "implementation-ready": {
      requireHandoffPhase(action, state, orderEvents, "active");
      requirePlanApproval(repoRoot, state);
      const actor = completionActor(action, args, state, "executor");
      // The handoff's record is read first; a claim the log contradicts is
      // refused before anything else runs, and a criterion judged unmet
      // never is.
      const record = await handoffRecord(action, state, orderEvents, actor);
      const handoff = record.claims;
      releaseExecutorWriter = await executorWriterRelease(repoRoot);
      const { gateIndexError, ...evidence } = await requireLifecycleEvidence(
        repoRoot,
        action,
        undefined,
        state.workOrderId,
      );
      // The gates a met criterion names, consumed from their rows and never
      // run here; a gate index the diff check could not write is reported
      // there once.
      const gates = await requireGateClaims(repoRoot, handoff, {
        state,
        gateIndexError,
        handoffStart: handoffStartedAt(orderEvents),
      });
      completionHandoff(evidence, handoff, gates);
      recordAdvisories(evidence, [
        closeoutCompletionAdvisory(repoRoot, state, closeoutRunner),
      ]);
      appendTransition(action, {
        type: "ImplementationReady",
        ...(evidence ? { evidence } : {}),
        workOrderId: state.workOrderId,
        ...(handoff.checked ? { unmetCriteria: handoff.unmet } : {}),
        resultPath: record.resultPath,
        resultHash: record.resultHash,
        actor,
      });
      message = `${state.workOrderId} is ready for verification.${describeHandoff(handoff)}${removeStandingFile(state)}`;
      try {
        releasePlanCandidates(repoRoot, state);
      } catch {
        console.error(
          "Plan candidate cleanup: retained roots whose ownership could not be checked.",
        );
      }
      break;
    }
    case "verify": {
      requirePhase(state, orderEvents, "ready-to-verify");
      await reserveCodexDispatch();
      const verificationId = nextVerification(state);
      const reportPath = docRelative(
        repoRoot,
        "verifications",
        `${state.workOrderId}/${verificationId}.md`,
      );
      // Refuse unreadable briefing inputs before allocating an irreversible
      // report identity. Restoring the input then permits the ordinary retry.
      message = verificationBriefing(state, reportPath);
      appendTransition(action, {
        type: "VerificationRequested",
        workOrderId: state.workOrderId,
        verificationId,
        reportPath,
      });
      break;
    }
    case "verification-result": {
      const { verdict, actor, adopted } = resultRequest(
        action,
        args,
        state,
        orderEvents,
      );
      if (adopted) {
        message = adopted;
        releaseExecutorWriter = await executorWriterRelease(repoRoot);
        break;
      }
      releaseExecutorWriter = await executorWriterRelease(repoRoot);
      const verificationRoot = docPath(
        repoRoot,
        "verifications",
        state.workOrderId,
      );
      if (
        !state.latestVerificationPath ||
        !containedRegularFile(
          join(repoRoot, state.latestVerificationPath),
          verificationRoot,
        )
      )
        throw new Error(
          `verification report is not a contained regular file: ${state.latestVerificationPath}`,
        );
      const judged = await phaseRecord(action, state, {
        verdict,
        actor,
        id: state.latestVerificationId,
        path: judgmentRecordPath(state.latestVerificationPath),
        report: state.latestVerificationPath,
        directory: verificationRoot,
      });
      const { claims } = judged;
      const { gateIndexError, ...evidence } = await requireLifecycleEvidence(
        repoRoot,
        action,
        verdict,
        state.workOrderId,
      );
      const gates = await requireGateClaims(repoRoot, claims, {
        state,
        gateIndexError,
        handoffStart: handoffStartedAt(orderEvents),
      });
      completionHandoff(evidence, claims, gates);
      recordAdvisories(evidence, judged.advisories);
      const fields = judgmentFields(
        state,
        judged.returned,
        state.latestVerificationId,
        evidence,
      );
      appendTransition(action, {
        type: "VerificationCompleted",
        ...fields,
        ...(evidence ? { evidence } : {}),
        workOrderId: state.workOrderId,
        verificationId: state.latestVerificationId,
        reportPath: state.latestVerificationPath,
        reportHash: reportDigest(state.latestVerificationPath),
        resultPath: judged.resultPath,
        resultHash: judged.resultHash,
        verdict,
        actor,
      });
      message = [
        `Recorded ${state.latestVerificationId}: ${verdict}.`,
        heldMessage(state, fields),
      ]
        .filter(Boolean)
        .join(" ");
      break;
    }
    case "fix": {
      if (
        state.phase !== "needs-fix" &&
        !(
          state.phase === "ready-to-verify" &&
          state.failureSourceId &&
          state.failureSourcePath
        )
      )
        requirePhase(state, orderEvents, "needs-fix");
      const continued = await admitRedispatch();
      // The repair's record takes its number from the log with this
      // dispatch in it.
      message = `${continued}${repairBriefing(state, [
        ...orderEvents,
        { type: "RepairRequested" },
      ])}`;
      appendTransition(action, {
        type: "RepairRequested",
        workOrderId: state.workOrderId,
        sourceFindingId: state.failureSourceId,
        sourceReportPath: state.failureSourcePath,
      });
      break;
    }
    case "repair-complete": {
      requireHandoffPhase(action, state, orderEvents, "repairing");
      const actor = completionActor(action, args, state, "executor");
      let recutAdvisory;
      const level = stopLevel(repoRoot, "judgment-bound");
      if (state.failedJudgments === 2 && level !== "off") {
        try {
          const { checkRecutHandoff } = await import("./lib/recut-rounds.mjs");
          await checkRecutHandoff(repoRoot, state, control);
        } catch (error) {
          if (level === "refuse")
            throw new Error(stopRefusal("judgment-bound", error.message));
          recutAdvisory = stopAdvisory("judgment-bound", error.message);
        }
      }
      const record = await handoffRecord(action, state, orderEvents, actor);
      const handoff = record.claims;
      releaseExecutorWriter = await executorWriterRelease(repoRoot);
      const { gateIndexError, ...evidence } = await requireLifecycleEvidence(
        repoRoot,
        action,
        undefined,
        state.workOrderId,
      );
      const gates = await requireGateClaims(repoRoot, handoff, {
        state,
        gateIndexError,
        handoffStart: handoffStartedAt(orderEvents),
      });
      completionHandoff(evidence, handoff, gates);
      if (recutAdvisory) recordAdvisories(evidence, [recutAdvisory]);
      recordAdvisories(evidence, [
        closeoutCompletionAdvisory(repoRoot, state, closeoutRunner),
      ]);
      appendTransition(action, {
        type: "RepairCompleted",
        ...(evidence ? { evidence } : {}),
        workOrderId: state.workOrderId,
        sourceVerificationId: state.failureSourceId,
        ...(handoff.checked ? { unmetCriteria: handoff.unmet } : {}),
        resultPath: record.resultPath,
        resultHash: record.resultHash,
        actor,
      });
      message = `${state.workOrderId} repair is ready for re-verification.${describeHandoff(handoff)}${removeStandingFile(state)}`;
      break;
    }
    case "final-review": {
      requirePhase(state, orderEvents, "verified");
      await reserveCodexDispatch();
      const finalReviewId = nextFinalReview(state);
      const reportPath = docRelative(
        repoRoot,
        "finalReviews",
        `${state.workOrderId}/${finalReviewId}.md`,
      );
      const installed =
        existsSync(docPath(repoRoot, "control", formsFile)) ||
        existsSync(docPath(repoRoot, "product", formsPage)) ||
        isKitRoot(repoRoot) ||
        existsSync(join(repoRoot, "packages/skeleton/tsconfig.json"));
      const resultVersion = installed
        ? PUBLICATION_VERSION
        : PHASE_RESULT_VERSION;
      const briefing = finalReviewBriefing(
        { ...state, finalReviewVersion: resultVersion },
        reportPath,
      );
      appendTransition(action, {
        type: "FinalReviewRequested",
        resultVersion,
        workOrderId: state.workOrderId,
        throughVerificationId: state.latestVerificationId,
        finalReviewId,
        reportPath,
      });
      message = briefing;
      break;
    }
    case "final-review-result": {
      const { verdict, actor, adopted } = resultRequest(
        action,
        args,
        state,
        orderEvents,
      );
      if (adopted) {
        message = adopted;
        releaseExecutorWriter = await executorWriterRelease(repoRoot);
        break;
      }
      const targetSubject =
        verdict === "pass" && state.repositoryId
          ? (await import("./lib/target-worktrees.mjs")).reviewedTargetSubject(
              repoRoot,
              state,
            )
          : undefined;
      if (targetSubject)
        (
          await import("./lib/target-commit-lint.mjs")
        ).lintReviewedTargetCommits(repoRoot, state, targetSubject);
      const targetGate = targetSubject
        ? (await import("./lib/target-gate.mjs")).targetGateEvidence(
            repoRoot,
            state,
            "review",
            targetSubject.commit,
          )
        : undefined;
      releaseExecutorWriter = await executorWriterRelease(repoRoot);
      const finalReviewRoot = docPath(
        repoRoot,
        "finalReviews",
        state.workOrderId,
      );
      if (
        !state.finalReviewPath ||
        !containedRegularFile(
          join(repoRoot, state.finalReviewPath),
          finalReviewRoot,
        )
      )
        throw new Error(
          `final-review report is not a contained regular file: ${state.finalReviewPath}`,
        );
      const judged = await phaseRecord(action, state, {
        verdict,
        actor,
        id: state.finalReviewId,
        path: judgmentRecordPath(state.finalReviewPath),
        report: state.finalReviewPath,
        directory: finalReviewRoot,
      });
      // The stored pull-request body names the waived and defective criteria
      // the operator reads before merging. A record made after release
      // preparation would leave it stale, and preparation refuses once the
      // order closes, so the pass refuses it while preparation can still
      // rewrite the lines (WO-249).
      const storedBody = join(repoRoot, storedBodyPath(state));
      let acceptedPublication;
      if (
        verdict === "pass" &&
        state.finalReviewVersion === PUBLICATION_VERSION
      ) {
        const { acceptPublication } =
          await import("./lib/review-publication.mjs");
        acceptedPublication = await acceptPublication(repoRoot, state);
      } else if (verdict === "pass" && existsSync(storedBody)) {
        const problem = criterionRecordRefusal(
          repoRoot,
          readFileSync(storedBody, "utf8"),
          state,
        );
        if (problem)
          throw new Error(
            `final-review-result pass refused: ${storedBodyPath(state)}: ${problem}\n${criterionRecordsApply(repoRoot, state) ? (state.repositoryId ? "Write the record's lines into the stored body by hand; npm run test:docs then runs again" : "While the order is in final-review, npm run release -- prepare --local rewrites the lines; npm run test:docs then runs again") : "Then npm run test:docs runs again"} before the pass is recorded.`,
          );
      }
      const finalLedger = judged.claims;
      const reviewGate =
        verdict === "pass"
          ? await requireFinalReviewGate(repoRoot, finalLedger, { state })
          : undefined;
      // A met document claim consumes the row recorded for the working tree
      // as it stands; final review runs no gate of its own here.
      let documentRow;
      if (
        verdict === "pass" &&
        finalLedger.checked &&
        finalLedger.claims.document.length
      ) {
        const found = await requireDocumentRow(repoRoot, {
          instead: "record the criterion unmet with the reason instead",
        });
        if (found.refusal) throw new Error(found.refusal);
        documentRow = found.row;
      }
      const evidence = await requireLifecycleEvidence(
        repoRoot,
        action,
        verdict,
        state.workOrderId,
        { targetGate, reviewGate },
      );
      if (documentRow) evidence.documentGate = gateFields(documentRow);
      recordAdvisories(evidence, judged.advisories);
      const fields = judgmentFields(
        state,
        judged.returned,
        state.finalReviewId,
        evidence,
      );
      appendTransition(action, {
        type: "FinalReviewCompleted",
        ...fields,
        ...acceptedPublication,
        ...(targetSubject ? { targetSubject } : {}),
        ...(targetGate ? { targetGate } : {}),
        // The counts by class come from the record's findings.
        findingCounts: judged.findingCounts,
        ...(evidence ? { evidence } : {}),
        workOrderId: state.workOrderId,
        finalReviewId: state.finalReviewId,
        reportPath: state.finalReviewPath,
        reportHash: reportDigest(state.finalReviewPath),
        resultPath: judged.resultPath,
        resultHash: judged.resultHash,
        verdict,
        actor,
      });
      message = briefingCommands(
        state,
        verdict === "pass"
          ? targetSubject
            ? `Recorded final review pass for target change committed before this result at ${targetSubject.commit}. ${recordsInInstance(state) ? `Commit the instance records (the order's records and evidence): repositories.${state.repositoryId}.records keeps them in this instance, so no records step is owed and the target is published at the reviewed commit.` : "Commit the instance records (the order's records and evidence) first, then run npm run resume -- target-records <actor flags>, whose footer names that commit, then commit the moved records' removal."} ${publishStep(state, targetSubject)}`
            : `Recorded final review pass. Commit the reviewed state. ${publishStep(state)}`
          : `Recorded ${state.finalReviewId}: fail. ${heldMessage(state, fields) || "Return to bounded repair."}`,
      );
      break;
    }
    case "target-records": {
      await reserveCodexDispatch();
      requirePhase(state, orderEvents, "closed");
      let kept;
      try {
        kept = recordsInInstance(state, { strict: true });
      } catch (error) {
        throw new Error(
          `target-records refused: ${error.message}; nothing was filed`,
        );
      }
      if (kept)
        throw new Error(
          `target-records refused: repositories.${state.repositoryId}.records is "instance", so ${state.workOrderId}'s records stay in this instance and its records pull request publishes them; no records step is owed. Set the key to "target" to file them into the target.`,
        );
      const actor = completionActor(action, args, state, "reviewer");
      const { commitTargetRecords, removeMovedTargetRecords } =
        await import("./lib/target-records.mjs");
      const result = commitTargetRecords(
        repoRoot,
        state,
        readControl(repoRoot),
      );
      if (!result.already) {
        appendTransition(action, {
          type: "TargetRecordsCommitted",
          workOrderId: state.workOrderId,
          ...result.payload,
          actor,
        });
      }
      removeMovedTargetRecords(repoRoot, result.moved, state.workOrderId);
      message = `${result.already ? "Already recorded" : "Recorded"} target records for ${state.repositoryId} at ${result.payload.commit}: ${result.payload.records.map((row) => row.path).join(", ")}. Run npm run meta and npm run plan -- followups --sync to refresh moved-decision indexes, then commit the instance's control segment, indexes and record removals before publishing both branches. ${publishStep(state)}`;
      break;
    }
    case "accept-overrun": {
      requireOffRamp(state, orderEvents, action);
      const [metric, ...rest] = args;
      if (state.phase === "held" && metric !== "failedJudgments")
        throw new Error(
          `release this hold with ${briefingCommands(state, judgmentReleaseCommand(state))}`,
        );
      if (
        ![
          "wallClockMs",
          "completeRuns",
          "subagentCap",
          "failedJudgments",
        ].includes(metric)
      )
        throw new Error(`usage: ${commandFor(action)}`);
      const { values, actor, ceiling } = overrunArgs(metric, rest);
      // The operator authorizes the extension in conversation; the current
      // agent records that capture with its actual identity and keeps its
      // writer. Recording the authorization does not waive a criterion.
      const session = recordingSession(repoRoot);
      const recordAcceptance = (extra = {}) => {
        const { capture, captureHash } = routeCapture(action, values);
        return appendTransition(action, {
          type: "DispatchBoundAccepted",
          workOrderId: state.workOrderId,
          phase: state.phase,
          metric,
          ceiling,
          ...extra,
          reason: values.get("--reason"),
          capture,
          captureHash,
          recordingSession: {
            role: session.role,
            capture: captureTiming(repoRoot, capture, session),
          },
          actor,
        });
      };
      if (metric === "failedJudgments") {
        const count = state.failedJudgments;
        if (
          !["held", "needs-fix", "repairing"].includes(state.phase) ||
          !state.lastFailedJudgmentId ||
          state.judgmentCeiling === null ||
          count < state.judgmentCeiling
        )
          throw new Error(
            `no reached judgment bound to extend: count ${count}, ceiling ${state.judgmentCeiling ?? "unlimited"}`,
          );
        if (ceiling !== null && ceiling <= count)
          throw new Error(
            `failedJudgments requires a ceiling above count ${count}; supplied ceiling ${ceiling}`,
          );
        const { ordinal } = recordAcceptance({
          hold: state.lastFailedJudgmentId,
        });
        message = `Recorded DispatchBoundAccepted for ${state.workOrderId} at ordinal ${ordinal}: failedJudgments ceiling ${ceiling ?? "unlimited"} for this activation. ${state.phase === "held" ? "The order is released to needs-fix." : "The drive may continue."}`;
        break;
      }
      const phase = state.phase === "needs-fix" ? "repairing" : state.phase;
      const events = dispatchEvents(repoRoot, state.workOrderId);
      const anchor = phaseDispatchAnchor(repoRoot, {
        workOrder: state.workOrderId,
        phase,
        events,
      });
      let previous;
      let value = null;
      const role =
        phase === "verifying"
          ? "verifier"
          : phase === "final-review"
            ? "reviewer"
            : "executor";
      // The cap's base is the budgets file's own value, and what it extends
      // is the cap this dispatch already runs under; the uses made so far
      // are the hooks' count and are not read here.
      if (metric === "subagentCap")
        previous = effectiveDispatchLimits(
          readBudgets(repoRoot),
          role,
          phase,
          events,
        ).subagentCap;
      else if (anchor) {
        const standing = dispatchStanding(repoRoot, {
          journal: anchor.journal,
          sessionKey: anchor.key,
          events,
        });
        previous =
          metric === "wallClockMs" ? standing.wallClockMs : standing.bound;
        // The bound's own reading: worked time, not the time since dispatch.
        value =
          metric === "wallClockMs" ? standing.workedMs : standing.completeRuns;
      } else {
        previous = effectiveDispatchLimits(
          readBudgets(repoRoot),
          role,
          phase,
          events,
        )[metric];
      }
      if (
        ceiling !== null &&
        (previous === null ||
          ceiling <= previous ||
          (value !== null && ceiling <= value))
      )
        throw new Error(
          `accept-overrun must extend ${metric} beyond its current value ${value === null ? "unknown" : metric === "wallClockMs" ? formatDuration(value) : value} and bound ${previous === null ? "unset" : metric === "wallClockMs" ? formatDuration(previous) : previous}`,
        );
      const { ordinal } = recordAcceptance();
      message = `Recorded DispatchBoundAccepted for ${state.workOrderId} phase ${state.phase}: ${metric}=${ceiling === null ? "as needed" : metric === "wallClockMs" ? formatDuration(ceiling) : ceiling} at ordinal ${ordinal}. No phase or verdict changed.`;
      break;
    }
    case "waive": {
      requireOffRamp(state, orderEvents, action);
      const [criterionId, ...rest] = args;
      if (!CRITERION_ID.test(criterionId ?? ""))
        throw new Error(`usage: ${commandFor(action)}`);
      const { values, actorArgs } = routeArgs(action, rest, {
        "--reason": "one",
        "--capture": "one",
        "--capture-hash": "one",
      });
      const actor = routeActor(action, actorArgs);
      refuseOwnExecutor(state, action);
      const declared = declaredCriteria(state);
      if (declared && !declared.includes(criterionId))
        throw new Error(
          `waive refused: ${state.workOrderPath} declares acceptance criteria ${declared.join(", ")}, not ${criterionId}`,
        );
      const prior = state.waivedCriteria?.find(
        (waiver) => waiver.criterionId === criterionId,
      );
      if (prior)
        throw new Error(
          `criterion ${criterionId} of ${state.workOrderId} is already waived by ordinal ${prior.ordinal}`,
        );
      // One record judges a criterion: a defect record is retracted before
      // the operator's waiver replaces it.
      const defective = state.defectiveCriteria?.find(
        (record) => record.criterionId === criterionId,
      );
      if (defective)
        throw new Error(
          `waive refused: criterion ${criterionId} of ${state.workOrderId} is recorded defective (${defective.class}) by ordinal ${defective.ordinal}; npm run resume -- retract ${defective.ordinal} undoes that record first`,
        );
      const session = recordingSession(repoRoot);
      const { capture, captureHash } = routeCapture(action, values);
      const { ordinal } = appendTransition(action, {
        type: "CriterionWaived",
        workOrderId: state.workOrderId,
        criterionId,
        reason: values.get("--reason"),
        capture,
        captureHash,
        recordingSession: {
          role: session.role,
          capture: captureTiming(repoRoot, capture, session),
        },
        actor,
      });
      message = `Recorded CriterionWaived for ${state.workOrderId} criterion ${criterionId} at ordinal ${ordinal}. The waiver neither passes nor fails the criterion: a PhaseResult record judging it gives it "judgment": "waived" with "ordinal": ${ordinal}.${storedBodyHint(state)}`;
      break;
    }
    case "defect": {
      requireOffRamp(state, orderEvents, action);
      const [criterionId, ...rest] = args;
      if (!CRITERION_ID.test(criterionId ?? ""))
        throw new Error(`usage: ${commandFor(action)}`);
      const { values, actorArgs } = routeArgs(action, rest, {
        "--class": "one",
        "--evidence": "one",
      });
      const actor = routeActor(action, actorArgs);
      refuseOwnExecutor(state, action);
      const defectClass = values.get("--class");
      if (!DEFECT_CLASSES.includes(defectClass))
        throw new Error(
          `defect refused: ${defectClass} is not a defect class; a criterion is recorded defective as one of ${DEFECT_CLASSES.join(", ")}`,
        );
      const criteria = declaredCriterionList(state);
      const criterion = criteria?.find((row) => row.id === criterionId);
      if (!criterion)
        throw new Error(
          criteria
            ? `defect refused: ${state.workOrderPath} declares acceptance criteria ${criteria.map((row) => row.id).join(", ")}, not ${criterionId}`
            : `defect refused: ${state.workOrderPath} declares no numbered acceptance criteria whose text a record could bind`,
        );
      const waiver = state.waivedCriteria?.find(
        (row) => row.criterionId === criterionId,
      );
      if (waiver)
        throw new Error(
          `defect refused: criterion ${criterionId} of ${state.workOrderId} is waived by ordinal ${waiver.ordinal}, and one record judges a criterion`,
        );
      // The record binds the criterion's current text: an amended criterion
      // takes a fresh record, and the same text keeps the one it has.
      const criterionHash = criterionTextHash(criterion.text);
      const standing = state.defectiveCriteria?.find(
        (row) => row.criterionId === criterionId,
      );
      if (standing?.criterionHash === criterionHash)
        throw new Error(
          `criterion ${criterionId} of ${state.workOrderId} is already recorded defective (${standing.class}) by ordinal ${standing.ordinal} for its current text`,
        );
      // The operator's retraction stands for the text it was recorded
      // against: the same text takes no fresh record, an amended one does.
      const { events: segmentEvents } = orderSegment(control, state);
      const overruled = state.retractedOffRamps?.find(
        (row) =>
          row.subject.type === "CriterionDefectRecorded" &&
          row.subject.criterionId === criterionId &&
          segmentEvents[row.subject.ordinal - 1]?.criterionHash ===
            criterionHash,
      );
      if (overruled)
        throw new Error(
          `defect refused: ordinal ${overruled.ordinal} retracted ordinal ${overruled.subject.ordinal}, the record of criterion ${criterionId} for its current text, and the operator's retraction stands until the criterion's text is amended`,
        );
      const session = recordingSession(repoRoot);
      const { ordinal } = appendTransition(action, {
        type: "CriterionDefectRecorded",
        workOrderId: state.workOrderId,
        criterionId,
        criterionHash,
        class: defectClass,
        evidence: values.get("--evidence"),
        recordingSession: { role: session.role },
        actor,
      });
      message = `Recorded CriterionDefectRecorded for ${state.workOrderId} criterion ${criterionId} (${defectClass}) at ordinal ${ordinal}${standing ? `, replacing ordinal ${standing.ordinal}, which the criterion's earlier text carried` : ""}. The record neither passes nor fails the criterion: a PhaseResult record judging it gives it "judgment": "defective" with "class": "${defectClass}", "ordinal": ${ordinal} and its own evidence, the final review's record judges it the same way, and a launchpad order's pull-request body names it for the operator, who retracts a wrong record with npm run resume -- retract ${ordinal}.${storedBodyHint(state)}`;
      break;
    }
    case "retract": {
      requireOffRamp(state, orderEvents, action);
      const [subjectArg, ...rest] = args;
      if (!/^[1-9]\d*$/u.test(subjectArg ?? ""))
        throw new Error(`usage: ${commandFor(action)}`);
      const { values, actorArgs } = routeArgs(action, rest, {
        "--reason": "one",
        "--capture": "one",
        "--capture-hash": "one",
      });
      const actor = routeActor(action, actorArgs);
      refuseOwnExecutor(state, action);
      const ordinal = Number(subjectArg);
      const { segment, events: segmentEvents } = orderSegment(control, state);
      const subject = segmentEvents[ordinal - 1];
      if (subject?.workOrderId !== state.workOrderId)
        throw new Error(
          `retract refused: ordinal ${ordinal} is not an event of ${state.workOrderId} in ${segment}`,
        );
      if (!Object.hasOwn(RETRACTABLE_RECORDS, subject.type ?? ""))
        throw new Error(
          `retract refused: ordinal ${ordinal} is ${subject.type}; a retraction undoes ${Object.keys(
            RETRACTABLE_RECORDS,
          )
            .map((type) => `a ${type}`)
            .join(" or ")} record`,
        );
      const activation = segmentEvents.findLastIndex(
        (event) =>
          event?.workOrderId === state.workOrderId &&
          event.type === "WorkOrderActivated",
      );
      if (ordinal <= activation + 1)
        throw new Error(
          `retract refused: ordinal ${ordinal} precedes ${state.workOrderId}'s current activation at ordinal ${activation + 1}`,
        );
      const standing = (state[RETRACTABLE_RECORDS[subject.type]] ?? []).some(
        (row) => row.ordinal === ordinal,
      );
      if (!standing) {
        const prior = state.retractedOffRamps?.find(
          (row) => row.subject.ordinal === ordinal,
        );
        throw new Error(
          `retract refused: ordinal ${ordinal} no longer stands; ${prior ? `ordinal ${prior.ordinal} retracted it` : `a later record of criterion ${subject.criterionId} replaced it`}`,
        );
      }
      const session = recordingSession(repoRoot);
      const { capture, captureHash } = routeCapture(action, values);
      const event = {
        type: "OffRampRetracted",
        workOrderId: state.workOrderId,
        subject: {
          ordinal,
          type: subject.type,
          criterionId: subject.criterionId,
        },
        reason: values.get("--reason"),
        capture,
        captureHash,
        recordingSession: {
          role: session.role,
          capture: captureTiming(repoRoot, capture, session),
        },
        actor,
      };
      const named = `ordinal ${ordinal}'s ${subject.type} of criterion ${subject.criterionId}`;
      if (state.phase === "closed") {
        const merge = closedPullRequest(state, orderEvents);
        event.pullRequest = merge.pullRequest;
        const mainPath = mainWorktree(repoRoot);
        const inMain =
          directoryIdentity(repoRoot) === directoryIdentity(mainPath);
        if (event.pullRequest === "merged") {
          // A merged branch cannot be repaired in place. The record waits in
          // main's pending lane, which the next worktree start carries into
          // the reviewed record, as a closed order's override record does.
          if (!inMain) {
            const rerun = `cd ${shellQuote(mainPath)} && node scripts/resume.mjs ${[
              action,
              ...args,
              "--work-order",
              state.workOrderId,
            ]
              .map(shellQuote)
              .join(" ")}`;
            throw new Error(
              `${state.workOrderId}'s pull request is merged, so its retraction is recorded from main; nothing was written. Ensure ${shellQuote(capture)} exists at its ignored intake path in main with the same hash, then run from main: ${rerun}`,
            );
          }
          const pending = recordPendingOverride(repoRoot, event);
          process.stdout.write(
            `Recorded pending OffRampRetracted for ${state.workOrderId} (${named}) in ${pending}; the next worktree start carries it into the reviewed record. The pull request is merged, so the branch cannot be repaired in place and the order stays closed: a planning pass files the follow-up from the record, where npm run plan -- failures counts the retraction.\n`,
          );
          return;
        }
        if (inMain)
          throw new Error(
            `${state.workOrderId}'s pull request is unmerged, so its retraction returns the order to repair in its own worktree; nothing was written. Run the same command ${merge.worktree && directoryIdentity(merge.worktree) !== directoryIdentity(mainPath) ? `in ${merge.worktree}` : "in the order's worktree"}.`,
          );
      }
      const { ordinal: recorded } = appendTransition(action, event);
      message =
        event.pullRequest === "unmerged"
          ? `Recorded OffRampRetracted for ${state.workOrderId} at ordinal ${recorded}: ${named} is retracted. The pull request is unmerged, so the order returns to needs-fix with the retraction as its failure source: a repair, a fresh verification and a fresh final review precede the merge, and release close refuses while the retraction stands unrepaired. Run resume: fix.`
          : `Recorded OffRampRetracted for ${state.workOrderId} at ordinal ${recorded}: ${named} is retracted, and no phase changed. Judge criterion ${subject.criterionId} in the next PhaseResult without citing the retracted record.${storedBodyHint(state)}`;
      break;
    }
    case "reopen-handoff": {
      requireOffRamp(state, orderEvents, action);
      const { values, actorArgs } = routeArgs(action, args, {
        "--reason": "one",
        "--capture": "one",
        "--capture-hash": "one",
      });
      const actor = routeActor(action, actorArgs);
      const { events: segmentEvents } = orderSegment(control, state);
      const index = segmentEvents.findLastIndex(
        (event) =>
          event?.workOrderId === state.workOrderId &&
          Object.hasOwn(REOPENABLE_HANDOFFS, event.type ?? ""),
      );
      if (index < 0)
        throw new Error(
          `reopen-handoff refused: ${state.workOrderId} records no implementation-ready or repair-complete handoff to reopen`,
        );
      const handoff = segmentEvents[index];
      const { capture, captureHash } = routeCapture(action, values);
      const session = recordingSession(repoRoot);
      const { ordinal } = appendTransition(action, {
        type: "HandoffReopened",
        workOrderId: state.workOrderId,
        handoff: { ordinal: index + 1, type: handoff.type },
        reason: values.get("--reason"),
        capture,
        captureHash,
        recordingSession: {
          role: session.role,
          capture: captureTiming(repoRoot, capture, session),
        },
        actor,
      });
      const phase = REOPENABLE_HANDOFFS[handoff.type];
      message = `Recorded HandoffReopened for ${state.workOrderId} at ordinal ${ordinal}: the ${handoff.type} handoff at ordinal ${index + 1} is reopened, and the order returns to ${phase} with its unmet criteria cleared. The next ${phase === "active" ? "implementation-ready" : "repair-complete"} reads a fresh handoff record, at the path the briefing prints; ${phase === "active" ? "resume: next" : "resume: fix"} continues the work.`;
      break;
    }
    case "withdraw": {
      requireOffRamp(state, orderEvents, action);
      const { values, actorArgs } = routeArgs(action, args, {
        "--disposition": "one",
        "--reason": "one",
        "--capture": "one",
        "--capture-hash": "one",
      });
      const disposition = values.get("--disposition");
      if (!WITHDRAWAL_DISPOSITIONS.includes(disposition))
        throw new Error(`usage: ${commandFor(action)}`);
      const actor = routeActor(action, actorArgs);
      const { capture, captureHash } = routeCapture(action, values);
      const session = recordingSession(repoRoot);
      const authority = readFileSync(
        workOrderAuthorityPath(
          repoRoot,
          state.workOrderId,
          state.workOrderPath,
        ),
        "utf8",
      );
      // The registered repository a never-activated order's file declares.
      // No activation bound it, so the withdrawal does: the index holds every
      // order the log knows to the repository its file names. The id is
      // recorded as filed, registered still or not.
      const filed = unactivated
        ? parseRepositoryDeclaration(authority, unactivated)
        : undefined;
      const { ordinal } = appendTransition(action, {
        type: "WorkOrderWithdrawn",
        workOrderId: state.workOrderId,
        // Its first event names the order's file and the repository the
        // file declares, as an activation would.
        ...(unactivated ? { workOrderPath: unactivated } : {}),
        ...(filed
          ? {
              repositoryId: filed.id,
              ...(filed.baseCommit ? { baseCommit: filed.baseCommit } : {}),
            }
          : {}),
        disposition,
        reason: values.get("--reason"),
        capture,
        captureHash,
        orderHash: authorityHash(state),
        reactivationNotes: reactivationNotes(authority).map(
          ({ digest }) => digest,
        ),
        recordingSession: {
          role: session.role,
          capture: captureTiming(repoRoot, capture, session),
        },
        actor,
      });
      message = `Recorded WorkOrderWithdrawn for ${state.workOrderId} (${disposition}) at ordinal ${ordinal}. Phase withdrawn is terminal: it claims no success, a typed dependency on it is unmet, and only activate of a changed revision with a dated reactivation note leaves it.`;
      try {
        releasePlanCandidates(repoRoot, state);
      } catch {
        console.error(
          "Plan candidate cleanup: retained roots whose ownership could not be checked.",
        );
      }
      break;
    }
    case "correct": {
      requireOffRamp(state, orderEvents, action);
      const [subjectArg, ...rest] = args;
      if (!subjectArg || subjectArg.startsWith("--"))
        throw new Error(`usage: ${commandFor(action)}`);
      const { values, actorArgs } = routeArgs(action, rest, {
        "--set": "many",
        "--reason": "one",
      });
      const fields = {};
      for (const assignment of values.get("--set") ?? []) {
        const split = assignment.indexOf("=");
        const name = split > 0 ? assignment.slice(0, split) : assignment;
        const value = split > 0 ? assignment.slice(split + 1) : "";
        if (name === "verdict")
          throw new Error(
            "correct refused: a verdict is never corrected. A wrong verification verdict takes a later VER-NNN; a wrong final-review verdict takes a failing final review.",
          );
        if (!CORRECTABLE_FIELDS.includes(name))
          throw new Error(
            `correct refused: ${name} is not a correctable field (${CORRECTABLE_FIELDS.join(", ")}); report bytes never change, and a report is superseded only by a later report.`,
          );
        if (!value.trim() || Object.hasOwn(fields, name))
          throw new Error(`usage: ${commandFor(action)}`);
        if (
          name === "effort" &&
          ["ultra", "ultra code", "ultracode"].includes(value.toLowerCase())
        )
          throw new Error(
            `correct refused: ${value} is a supplied spelling, not a recorded effort; correct to the recorded level (xhigh)`,
          );
        fields[name] = value;
      }
      if (!Object.keys(fields).length)
        throw new Error(`usage: ${commandFor(action)}`);
      // After closing, the only correction is binding the product gate a
      // passing final review recorded without; attestations, report paths and
      // checkpoints are corrected while the order is open, so a closed
      // order's close ordinal, index row and meter window stay put.
      if (
        state.phase === "closed" &&
        Object.keys(fields).some((name) => name !== "productGate")
      )
        throw new Error(
          "correct refused: in closed a correction binds only a product gate (--set productGate=<evidenceRef>); attestations, report paths and checkpoints are corrected before the order closes",
        );
      const actor = routeActor(action, actorArgs);
      const { segment, events: segmentEvents } = orderSegment(control, state);
      const own = (event) => event?.workOrderId === state.workOrderId;
      let ordinal;
      if (/^[1-9]\d*$/u.test(subjectArg)) {
        ordinal = Number(subjectArg);
        if (!own(segmentEvents[ordinal - 1]))
          throw new Error(
            `correct refused: ordinal ${subjectArg} is not an event of ${state.workOrderId} in ${segment}`,
          );
      } else {
        // A report path names the event whose current (corrected) path it is.
        const matches = segmentEvents
          .map((event, index) => ({ event, ordinal: index + 1, index }))
          .filter(
            ({ event, index }) =>
              own(event) &&
              correctedField(
                state.corrections,
                event,
                index + 1,
                "reportPath",
              ) === subjectArg,
          );
        ordinal = (
          matches.filter(({ event }) => event.actor).at(-1) ?? matches.at(-1)
        )?.ordinal;
        if (ordinal === undefined)
          throw new Error(
            `correct refused: no event of ${state.workOrderId} records report ${subjectArg}`,
          );
      }
      const activation = segmentEvents.findLastIndex(
        (event) => own(event) && event.type === "WorkOrderActivated",
      );
      if (ordinal <= activation)
        throw new Error(
          `correct refused: ordinal ${ordinal} precedes ${state.workOrderId}'s current activation at ordinal ${activation + 1}`,
        );
      const subject = segmentEvents[ordinal - 1];
      const effective = (name) => {
        const latest = (state.corrections ?? [])
          .filter(
            (correction) =>
              correction.subject.ordinal === ordinal &&
              correction.fields[name] !== undefined,
          )
          .at(-1);
        if (latest) return latest.fields[name];
        if (name === "productGate")
          return subject.evidence?.productGate?.evidenceRef;
        return CORRECTABLE_ATTESTATION_FIELDS.includes(name)
          ? subject.actor?.[name]
          : subject[name];
      };
      const previous = {};
      for (const [name, value] of Object.entries(fields)) {
        const current = effective(name);
        // A product gate is the one field a result may lack: binding one is
        // the correction's purpose, so "none" is its recorded previous value.
        if (current === undefined && name !== "productGate")
          throw new Error(
            `correct refused: ordinal ${ordinal} (${subject.type}) records no ${name}`,
          );
        if (current === value)
          throw new Error(
            `correct refused: ordinal ${ordinal} already records ${name} ${value}`,
          );
        previous[name] = current ?? "none";
      }
      let boundGate;
      if (fields.productGate !== undefined) {
        // Publication and release close consume the reviewer's product gate
        // from the committed FinalReviewCompleted event. A review recorded
        // without one (the result transition only advises) binds a complete
        // passing `npm test` row at the working tree's code identity, so the
        // bound gate judged the bytes that publish (WO-115 D026).
        if (
          subject.type !== "FinalReviewCompleted" ||
          subject.verdict !== "pass"
        )
          throw new Error(
            `correct refused: a product gate is bound only to a recorded passing final review, not to ordinal ${ordinal} (${subject.type}${subject.verdict ? ` ${subject.verdict}` : ""})`,
          );
        // A verdict never moves to other bytes: a review that already carries
        // a gate keeps it, and the bound row must have run on the bytes the
        // pass recorded in its checkpoint, which must still be the working
        // tree. Anything else takes a fresh final review.
        const carried = effective("productGate");
        if (carried !== undefined)
          throw new Error(
            `correct refused: ordinal ${ordinal} already records product gate ${carried}; a verdict never moves to other bytes, and a changed subject takes a fresh final review`,
          );
        if (!/^[0-9a-f]{40,64}$/u.test(subject.checkpointSha ?? ""))
          throw new Error(
            `correct refused: ordinal ${ordinal} records no checkpoint, so the bytes its verdict judged cannot be established`,
          );
        const {
          readGateChecks,
          gateCodeIdentity,
          gateInstanceInputDigest,
          instanceDigestMismatch,
          gateCheckStands,
        } = await import("./lib/gate-evidence.mjs");
        const { validProductGate } = await import("./lib/control.mjs");
        const gateRows = readGateChecks(repoRoot);
        const row = gateRows
          .filter(
            (candidate) =>
              candidate.checkId === "npm test" &&
              candidate.evidenceRef === fields.productGate &&
              validProductGate(candidate, fields.productGate) &&
              gateCheckStands(candidate, gateRows, repoRoot),
          )
          .at(-1);
        if (!row)
          throw new Error(
            `correct refused: no complete passing npm test row records ${fields.productGate}; run the product gate on the current source and name its evidence reference`,
          );
        const judged = gateCodeIdentity(repoRoot, subject.checkpointSha);
        if (row.codeIdentity !== judged)
          throw new Error(
            `correct refused: ${fields.productGate} records code identity ${row.codeIdentity}, but ordinal ${ordinal} judged ${judged} (checkpoint ${subject.checkpointRef ?? subject.checkpointSha}); a bound gate must have run on the bytes the pass recorded`,
          );
        const identity = gateCodeIdentity(repoRoot);
        const digestMismatch = instanceDigestMismatch(
          row,
          gateInstanceInputDigest(repoRoot),
        );
        if (digestMismatch)
          throw new Error(
            digestMismatch === "missing"
              ? `correct refused: ${fields.productGate} records no installed-runtime digest; run the current instance gate and name its evidence reference`
              : "correct refused: installed runtime changed after the product gate; run the current instance gate before binding its row",
          );
        if (identity !== judged)
          throw new Error(
            `correct refused: the working tree's code identity ${identity} differs from the ${judged} ordinal ${ordinal} judged; bind before changing source, or take a fresh final review of the changed subject`,
          );
        boundGate = Object.fromEntries(
          [
            "checkId",
            "treeHash",
            "codeIdentity",
            "instanceInputDigest",
            "durationMs",
            "evidenceRef",
            "recordedAt",
            "executed",
            "exitCode",
          ].map((name) => [name, row[name]]),
        );
      }
      let judgedReportHash;
      if (fields.reportPath !== undefined) {
        // Only where a recorded result's own report lives changes: never which
        // report a verdict rests on, and never a pending allocation, whose
        // record is judged at its result.
        const reportId = subject.verificationId ?? subject.finalReviewId;
        const kind =
          subject.finalReviewId !== undefined
            ? "finalReviews"
            : "verifications";
        if (
          !["VerificationCompleted", "FinalReviewCompleted"].includes(
            subject.type,
          )
        )
          throw new Error(
            `correct refused: a report path is corrected only on a recorded result, not on ${subject.type}`,
          );
        if (
          posix.normalize(fields.reportPath) !== fields.reportPath ||
          posix.basename(fields.reportPath) !== `${reportId}.md`
        )
          throw new Error(
            `correct refused: ${fields.reportPath} must be a normalized path to ${reportId}.md; a verdict never moves to another report`,
          );
        if (
          !containedRegularFile(
            join(repoRoot, fields.reportPath),
            docPath(repoRoot, kind, state.workOrderId),
          )
        )
          throw new Error(
            `correct refused: ${fields.reportPath} is not a contained report under ${docRelative(repoRoot, kind, state.workOrderId)}`,
          );
        // The bytes the verdict judged: the result's recorded digest, or for a
        // result recorded before digests, the report at its current path. A
        // different report takes its own judgment.
        const candidateHash = reportDigest(fields.reportPath);
        let judgedFrom = `ordinal ${ordinal}'s recorded report digest`;
        judgedReportHash = subject.reportHash;
        if (judgedReportHash === undefined) {
          const currentPath = effective("reportPath");
          if (
            !containedRegularFile(
              join(repoRoot, currentPath),
              docPath(repoRoot, kind, state.workOrderId),
            )
          )
            throw new Error(
              `correct refused: ordinal ${ordinal} records no report digest and ${currentPath} is absent, so the bytes its verdict judged cannot be established; a report path moves only to the same bytes`,
            );
          judgedReportHash = reportDigest(currentPath);
          judgedFrom = currentPath;
        }
        if (candidateHash !== judgedReportHash)
          throw new Error(
            `correct refused: ${fields.reportPath} (${candidateHash}) holds different bytes from the report ordinal ${ordinal} judged (${judgedReportHash}, ${judgedFrom}); a verdict never rests on another report, and a different report takes its own judgment`,
          );
      }
      if (
        fields.checkpointRef !== undefined &&
        !new RegExp(
          `^refs/dotln/checkpoint/${state.workOrderId}/\\d+$`,
          "u",
        ).test(fields.checkpointRef)
      )
        throw new Error(
          `correct refused: ${fields.checkpointRef} is not a ${state.workOrderId} checkpoint reference`,
        );
      if (
        fields.checkpointSha !== undefined &&
        !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/u.test(fields.checkpointSha)
      )
        throw new Error(
          `correct refused: ${fields.checkpointSha} is not a commit id`,
        );
      if (
        fields.checkpointRef !== undefined ||
        fields.checkpointSha !== undefined
      ) {
        const ref = fields.checkpointRef ?? effective("checkpointRef");
        const sha = fields.checkpointSha ?? effective("checkpointSha");
        let resolved;
        try {
          resolved = runGit(repoRoot, [
            "rev-parse",
            "--verify",
            `${ref}^{commit}`,
          ]);
        } catch {
          resolved = undefined;
        }
        if (resolved !== sha)
          throw new Error(
            `correct refused: checkpoint ${ref} resolves to ${resolved ?? "nothing"}, not ${sha}`,
          );
      }
      // The readback source keeps its WO-157 meaning: only the session that
      // appended the event read its CLAUDE_EFFORT, so no correction asserts
      // one.
      if (
        (fields.source ?? effective("source")) === "claude-session-readback" &&
        (fields.source !== undefined || fields.effort !== undefined)
      )
        throw new Error(
          "correct refused: a correction never records a claude-session-readback; only the session that appended the event read its CLAUDE_EFFORT. Correct the effort together with --set source=operator-attested.",
        );
      const { ordinal: correctionOrdinal } = appendTransition(action, {
        type: "RecordCorrected",
        workOrderId: state.workOrderId,
        subject: {
          ordinal,
          type: subject.type,
          ...(subject.reportPath ? { reportPath: subject.reportPath } : {}),
          ...(judgedReportHash ? { reportHash: judgedReportHash } : {}),
        },
        fields,
        previous,
        reason: values.get("--reason"),
        ...(boundGate ? { evidence: { productGate: boundGate } } : {}),
        actor,
      });
      message = `Recorded RecordCorrected for ${state.workOrderId} at ordinal ${correctionOrdinal}: ordinal ${ordinal} (${subject.type}) ${Object.entries(
        fields,
      )
        .map(([name, value]) => `${name} ${previous[name]} -> ${value}`)
        .join("; ")}. No verdict or report byte changed.`;
      break;
    }
    case "override-record": {
      requireOffRamp(state, orderEvents, action);
      const { values, actorArgs } = routeArgs(action, args, {
        "--bypassed": "one",
        "--effects": "one",
        "--reason": "one",
        "--capture": "optional",
        "--capture-hash": "optional",
      });
      const list = (flag) =>
        values
          .get(flag)
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      const bypassed = list("--bypassed");
      const effects = list("--effects");
      if (!bypassed.length || !effects.length)
        throw new Error(`usage: ${commandFor(action)}`);
      const actor = routeActor(action, actorArgs);
      const captured =
        values.has("--capture") || values.has("--capture-hash")
          ? routeCapture(action, values)
          : {};
      const event = {
        type: "OperatorOverrideRecorded",
        workOrderId: state.workOrderId,
        bypassed,
        effects,
        reason: values.get("--reason"),
        ...captured,
        actor,
      };
      if (state.phase === "closed") {
        // Start consumes only main's pending lane. Refuse before a local write
        // rather than strand the record or mutate another checkout's state.
        const mainPath = mainWorktree(repoRoot);
        if (directoryIdentity(repoRoot) !== directoryIdentity(mainPath)) {
          const rerun = `cd ${shellQuote(mainPath)} && node scripts/resume.mjs ${[
            action,
            ...args,
            "--work-order",
            state.workOrderId,
          ]
            .map(shellQuote)
            .join(" ")}`;
          throw new Error(
            `closed-order override-record must run from main; no pending record was written.${captured.capture ? ` The capture remains in this checkout; ensure ${shellQuote(captured.capture)} exists at its ignored intake path in main with the same hash before rerunning.` : ""}\nRun from main: ${rerun}`,
          );
        }
        const pending = recordPendingOverride(repoRoot, event);
        process.stdout.write(
          `Recorded pending OperatorOverrideRecorded for ${state.workOrderId} in ${pending}; the next worktree start carries it into the reviewed change. The record is never a precondition for entering or leaving override.\n`,
        );
        return;
      }
      const { ordinal } = appendTransition(action, event);
      message = `Recorded OperatorOverrideRecorded for ${state.workOrderId} at ordinal ${ordinal}. The record is never a precondition for entering or leaving override.`;
      break;
    }
    case "next": {
      requirePhase(state, orderEvents, "active", "closed");
      let restricted = "";
      if (args.length) {
        if (
          state.phase !== "active" ||
          args.length !== 2 ||
          args[0] !== "--beacon-session"
        )
          throw new Error(
            "usage: resume next [--beacon-session <host-issued capability>] (active only)",
          );
        restricted = `\n${restrictedBeaconBriefing(repoRoot, state.workOrderId, args[1])}`;
      }
      const continued =
        state.phase === "active" ? await admitRedispatch(underResumeLock) : "";
      message =
        state.phase === "active"
          ? `${continued}${executionBriefing(state)}${restricted}`
          : `Current work order ${state.workOrderId} is closed. ${openOrders(control).length ? `Other in-flight orders: ${openOrders(control).join(", ")}; inspect one with npm run resume -- status --work-order WO-NNN.` : "The repository is between work orders; start a valid next work order with npm run worktree -- start WO-NNN docs/work-orders/WO-NNN-name.md."}`;
      break;
    }
    case "release-close": {
      requirePhase(state, orderEvents, "closed");
      let mainPath = repoRoot;
      try {
        mainPath = mainWorktree(repoRoot);
      } catch {
        // A non-Git fixture can still exercise the command projection.
      }
      const inMain = resolve(mainPath) === resolve(repoRoot);
      if (inMain) await reserveCodexDispatch();
      // Main's copy of the helper is the reviewed one once the order is merged,
      // and it survives the removal of the subject worktree the helper performs.
      const helper = releaseCloseCommand(mainPath, state.workOrderId);
      // The handoff states what this close does for this order. A host's
      // reviewer judges the printed sentence, so a close that publishes
      // nothing must not be described as publishing (WO-247-D007).
      const { effect, egress } = releaseCloseHandoff(
        releaseCloseKind(repoRoot, state),
      );
      message = inMain
        ? `After the operator merges the PR, run the reviewed helper from this main checkout: ${helper}. ${effect} ${egress}`
        : `After the operator merges the PR, update the main checkout first (git pull --ff-only in ${shellQuote(mainPath)}), start a session there and run npm run resume -- release-close --work-order ${state.workOrderId} to reserve its writer and obtain the reviewed helper. Run that helper in the same main session. ${effect} ${egress}`;
      break;
    }
    default:
      throw new Error(`unknown resume action: ${action}`);
  }

  try {
    // A read and a recovery checkpoint append nothing, so neither rewrites
    // the projection or the index.
    if (
      !["status", "times", "usage", "briefing", "checkpoint"].includes(action)
    ) {
      control = readControl(repoRoot);
      latestClosed = latestClosedOrder(
        control,
        repoRoot,
        "HEAD",
        branch ?? selected,
      );
      project(render(control, latestClosed, storage, branch));
      if (!["next", "release-close"].includes(action))
        await refreshExecutorIndex(repoRoot);
    }
    const codexDispatchRole = codexDispatchRoles[action];
    // Every harness dispatches through this build-free command. Registration
    // verifies ancestry rather than trusting an environment-supplied PID.
    if (codexDispatchRole && (action !== "next" || state.phase === "active")) {
      try {
        const { registerAgentSession } =
          await import("./lib/host-guard-state.mjs");
        const registration = await registerAgentSession(repoRoot);
        if (!registration.available)
          process.stderr.write(
            `DotLn guard registration unavailable: ${registration.reason}; gate and bounded-command supervision remain active.\n`,
          );
      } catch (error) {
        process.stderr.write(
          `DotLn guard registration unavailable: ${error.message}; gate and bounded-command supervision remain active.\n`,
        );
      }
    }
    if (process.env.CODEX_THREAD_ID && codexDispatchRole) {
      if (existsSync(harnessHostPath)) {
        // The transition may already be recorded: a measurement failure is named
        // and admitted, never allowed to withhold the briefing (WO-153).
        try {
          const { beginHarnessSessionOnce, recordCodexDispatch } = await import(
            pathToFileURL(harnessHostPath)
          );
          beginHarnessSessionOnce(
            repoRoot,
            process.env.CODEX_THREAD_ID,
            codexDispatchRole,
          );
          if (typeof recordCodexDispatch === "function")
            recordCodexDispatch(
              repoRoot,
              process.env.CODEX_THREAD_ID,
              action,
              state.workOrderId,
            );
        } catch (error) {
          process.stderr.write(
            `DotLn advisory: Codex session entry failed (${error instanceof Error ? error.message : String(error)}); process cost remains unknown; cause no-session.\n`,
          );
        }
      } else {
        process.stderr.write(
          `DotLn advisory: Codex session entry unavailable; harness runtime is not built. Run ${isKitRoot(repoRoot) ? "node scripts/bootstrap.mjs" : "npm run build"} before the next dispatch; process cost remains unknown; cause no-session.\n`,
        );
      }
    }
    // A dispatch's briefing ends with the subject its record names, read
    // after the projection and the index above are written: the tree and
    // the code identity a completion would read now.
    if (
      ["briefing", "fix", "verify", "final-review"].includes(action) ||
      (action === "next" && state.phase === "active")
    ) {
      // Where the tree cannot be observed, as in a root that is no Git
      // repository, the briefing says so and the dispatch stands.
      const subject = await phaseSubject(repoRoot, state.workOrderId).catch(
        (error) =>
          (error instanceof Error ? error.message : String(error)).split(
            "\n",
          )[0],
      );
      message +=
        typeof subject === "string"
          ? `\nSubject: unknown (${subject})`
          : `\nSubject: tree ${subject.tree}; codeIdentity ${subject.codeIdentity}`;
    }
    // Informational readback, independent of token-counter availability and phase gates.
    const claudeReport =
      process.env.CODEX_THREAD_ID || process.env.COPILOT_AGENT_SESSION_ID
        ? null
        : claudeSessionReport(process.env, repoRoot);
    if (
      (process.env.CODEX_THREAD_ID ||
        process.env.COPILOT_AGENT_SESSION_ID ||
        claudeReport) &&
      [
        "status",
        "next",
        "briefing",
        "fix",
        "verify",
        "final-review",
        "implementation-ready",
        "repair-complete",
        "verification-result",
        "final-review-result",
      ].includes(action)
    ) {
      const report =
        claudeReport ?? (await currentHarnessSessionReport(repoRoot));
      message = statuses
        ? JSON.stringify(
            statuses.map((status) => ({
              ...status,
              currentSession: report.session,
            })),
          )
        : action === "status" && args.includes("--json")
          ? JSON.stringify(
              { ...JSON.parse(message), currentSession: report.session },
              null,
              2,
            )
          : `${message}\n${report.text}`;
    }
    if (!["status", "times", "usage", "checkpoint"].includes(action)) {
      const observationState = [
        "activate",
        "fix",
        "verify",
        "final-review",
      ].includes(action)
        ? (control.orders.get(selected)?.state ?? state)
        : state;
      message += `\n${await observedFactsReport(repoRoot, observationState, message)}`;
    }
  } catch (error) {
    if (releaseExecutorWriter)
      throw new Error(
        `Completion recorded; final handoff failed: ${error.message}. Do not repeat the transition.`,
        { cause: error },
      );
    throw error;
  } finally {
    // The durable result has recorded. Release even if a later projection fails:
    // retrying that transition is illegal, and Codex has no subsequent Stop hook.
    releaseExecutorWriter?.();
  }
  process.stdout.write(
    `${message}${codexLeftovers ? `\n${codexLeftovers}` : ""}\n`,
  );
};

/** Serializes the selection and append with every lifecycle writer in this
 * checkout. The kernel releases the lock if the writer exits. */
async function underResumeLock(operation) {
  const { withHostLock, hostStateRoot } =
    await import("./lib/host-resources.mjs");
  const key = createHash("sha256").update(realpathSync(repoRoot)).digest("hex");
  return withHostLock(hostStateRoot(), `resume-${key}`, operation);
}

export const main = async (argv = process.argv.slice(2)) => {
  releaseRefusedDispatch = undefined;
  try {
    const action = argv[0];
    if (
      (LEGAL_ACTIONS.includes(action) &&
        !["next", "release-close"].includes(action)) ||
      Object.hasOwn(OFF_RAMP_PHASES, action)
    )
      await underResumeLock(() => run(argv));
    // `next` takes the lock itself where it has an event to append.
    else await run(argv);
  } catch (error) {
    releaseRefusedDispatch?.();
    throw error;
  } finally {
    releaseRefusedDispatch = undefined;
  }
};

if (isMainModule(import.meta.url)) {
  try {
    await main();
  } catch (error) {
    process.stderr.write(
      `error: ${error instanceof Error ? error.message : String(error)}\n`,
    );
    process.exitCode = 1;
  }
}
