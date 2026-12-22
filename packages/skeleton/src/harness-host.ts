import { planFirstBoundary, planFirstElected } from "./plan-first-boundary.js";
import { createRequire } from "node:module";
import {
  DispatchJournalError,
  dispatchJournalDirectory,
  dispatchNamesOrder,
  readDispatchJournals,
  readJournalRows,
} from "./dispatch-journal.mjs";
import {
  boundedArgReadings,
  boundedCommand,
  completeTestSelection,
  diagnosticTestSelection,
  gateInvocation,
  managerRuns,
  nodeRunScriptArgs,
  nodeScriptArgs,
  packageScriptArgReadings,
} from "./test-selection.mjs";
import { formatDuration } from "./duration.mjs";
import { observedSpawnSync as spawnSync } from "./gate-deadlines.mjs";
import {
  endedForTime,
  timeLimit,
  timeLimitMiss,
  timeLimitsDigest,
} from "./time-limits.mjs";
import {
  deniedEffectStop,
  stopAdvisory,
  stopLevelIn,
  stopRefusal,
  stopRow,
} from "./stops.mjs";
import {
  withWriterRegistration,
  zombieProcessState,
} from "./writer-teardown.mjs";
import {
  ensureTemporaryRoot,
  pruneSessionTemporaryRoots,
  temporaryProcessIdentity,
  temporaryRepository,
} from "./temporary-roots.js";
import {
  sourceChangeCommandEffect,
  sourceChangeWriterBranch,
} from "./source-change-command.js";
import { createHash, randomBytes } from "node:crypto";
import { AsyncLocalStorage } from "node:async_hooks";
import { tmpdir } from "node:os";
import {
  appendFileSync,
  closeSync,
  constants,
  existsSync,
  fstatSync,
  lstatSync,
  mkdirSync,
  openSync,
  readdirSync,
  readFileSync,
  readSync,
  realpathSync,
  renameSync,
  rmdirSync,
  rmSync,
  statSync,
  unlinkSync,
  writeFileSync,
  writeSync,
  type Stats,
} from "node:fs";
import {
  basename,
  dirname,
  isAbsolute,
  join,
  relative,
  resolve,
  sep,
} from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { text as streamText } from "node:stream/consumers";
import type { DecodeResult } from "@dotln/kernel";
import {
  TARGET_PUBLICATION_EFFECTS,
  targetPublicationRefusal,
} from "./target-publication-policy.js";
import {
  applyFeedbackCorrection,
  compileFeedbackUnits,
  COMPILER_PACKAGE_VERSION,
  PUBLISH_HELPERS,
  fnv1a64,
  canonicalStringify,
  showHarnessAdvisory,
  startsSession,
  harnessPromptIntent,
  harnessPromptLine,
  operatorMessageClass,
  harnessSessionPhase,
  OPERATOR_ANSWER_CONTEXT,
  assertOutsideWriteGrants,
  outsideWriteEffect,
  type AuthorityEnvelope,
  type CompiledFeedback,
  type CorrectionState,
  type HarnessEvent,
  type RoleOutsideWriteGrants,
  type AuthorityGrant,
} from "@dotln/compiler";
import { harnessAuthorization } from "./reactor.js";
import { personalFeedbackUnits } from "./loadouts/feedback.js";
import { qualityPassGuidance } from "./document-quality.js";
import {
  HarnessCommandRefused,
  HOST_DECIDED_CLASSIFICATIONS,
  drivenCommandEffect,
  drivenResearchCommandKind,
  LIVE_GATE_READ_LIST,
  harnessToolEffects,
  isDesktopControlTool,
  invocationEffects,
  liveGateReads,
  patchWriteTargets,
  shellRedirectTargets,
  shellWritePaths,
  shellWriteTargets,
  commitMessageInputs,
  shellDiagnostics,
  shellInvocations,
  executableShellInvocations,
  shellGuidance,
  writtenCommands,
  readShellText,
  writtenText,
} from "./harness-command.js";
import {
  activeGateRuns,
  beginGateRun,
  gateInputPath,
  gateRecordPath,
  prospectiveRealpath,
  gateTreeHash,
  findGateCheck,
  readGateChecks,
  recordGateChecks,
  gateCodeIdentity,
} from "./gate-evidence.mjs";
import {
  collectSessionUsage,
  currentCopilotSession,
  usageObservation,
  recordUsageObservation,
  usageReadbackLine,
  usageSessionKey,
  sessionTranscript,
} from "./usage-observation.mjs";
import {
  FeedbackRefused,
  feedbackContentHash,
  feedbackWriterFacts,
  type FeedbackBoundaryRequest,
  type feedbackBoundary,
} from "./feedback-boundary.js";

import { HARNESS_HOST_VERSION } from "./version.js";
import {
  admitSubagentTool,
  admitDrivenTool,
  drivenWorkerContext,
  drivenSubagentUsage,
  linkDrivenResult,
  initializeSubagentCounter,
  linkSubagentResult,
  subagentBudgetsPath,
  subagentSummary,
  subagentUsage,
  type DrivenWorkerContext,
  type KitHost,
  type UseAdmission,
} from "./subagent-budget.js";
import {
  backgroundTaskKey,
  journalRows,
  observationBoundary,
  renderDailyUse,
  observeBackgroundTool,
  terminalTaskState,
  taskNotice,
  taskOpenBefore,
  observeTypedCorrection,
  namedJudgmentUnits,
  observedFacts,
  transcriptMessages,
  type ObservationScope,
} from "./observed-facts.js";
export { HARNESS_HOST_VERSION } from "./version.js";
type HostHookEvent =
  | HarnessEvent
  | "SessionStart"
  | "PermissionDenied"
  | "PostToolUseFailure"
  | "SubagentStop";
export interface HarnessInput {
  readonly hook_event_name: HostHookEvent;
  readonly cwd: string;
  readonly transcript_path?: string;
  readonly session_id: string;
  readonly agent_id?: string;
  readonly agent_type?: string;
  readonly tool_name?: string;
  readonly tool_use_id?: string;
  readonly tool_input?: Record<string, unknown>;
  readonly tool_response?: Record<string, unknown>;
  readonly prompt?: string;
  readonly reason?: string;
  readonly source?: unknown;
  readonly effort?: { readonly level?: string };
  readonly harness_version?: string;
  /** Claude sets this when it re-enters Stop because a Stop hook refused. */
  readonly stop_hook_active?: boolean;
  /** The background tasks the host lists as the session's at a stop or a
   * worker's stop. Each entry is read field by field: a host that changes an
   * entry's shape leaves that task unattributed, never the stop refused. */
  readonly background_tasks?: readonly HarnessBackgroundTask[];
  /** The failed-command event carries the host's error text here. */
  readonly error?: string;
}

/** One background task as the host lists it at a stop (the shape recorded
 * by the subagent probes): an identifier the task-stop tool takes, a kind and
 * a status. The identifier is the one the task's start returned, and a
 * worker is listed under its own agent id. Its description, command and
 * agent type are never read. */
export interface HarnessBackgroundTask {
  readonly id?: unknown;
  readonly type?: unknown;
  readonly status?: unknown;
}

export function harnessInputHarness(
  input: Pick<HarnessInput, "cwd" | "session_id">,
  env: NodeJS.ProcessEnv = process.env,
): "claude-code" | "copilot-cli" {
  return (typeof env.COPILOT_PROJECT_DIR === "string" &&
    isAbsolute(env.COPILOT_PROJECT_DIR)) ||
    env.COPILOT_AGENT_SESSION_ID === input.session_id
    ? "copilot-cli"
    : "claude-code";
}

/** Decode declared host fields; unconsumed native metadata is forward-compatible. */
export function decodeHarnessInput(
  value: unknown,
  expectedEvent?: HostHookEvent,
): DecodeResult<HarnessInput> {
  try {
    return decodeHarnessRecord(value, expectedEvent);
  } catch {
    return {
      ok: false,
      code: "UNREADABLE_INPUT",
      path: "$",
      message: "hook input properties are unreadable",
    };
  }
}

function decodeHarnessRecord(
  value: unknown,
  expectedEvent?: HostHookEvent,
): DecodeResult<HarnessInput> {
  const fail = (
    code: string,
    path: string,
    message: string,
  ): DecodeResult<never> => ({ ok: false, code, path, message });
  const object = (input: unknown): input is Record<string, unknown> =>
    input !== null &&
    typeof input === "object" &&
    !Array.isArray(input) &&
    [Object.prototype, null].includes(Object.getPrototypeOf(input));
  if (!object(value))
    return fail("EXPECTED_OBJECT", "$", "expected a hook input object");
  for (const key of [
    "hook_event_name",
    "cwd",
    "session_id",
    "agent_id",
    "tool_name",
    "tool_use_id",
    "transcript_path",
    "harness_version",
    "prompt",
    "reason",
    "source",
    "tool_input",
    "tool_response",
    "effort",
    "stop_hook_active",
    "background_tasks",
  ]) {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    if (descriptor && !("value" in descriptor))
      return fail("EXPECTED_DATA_FIELD", `$.${key}`, "expected a data field");
  }
  for (const key of ["hook_event_name", "cwd", "session_id"])
    if (!Object.hasOwn(value, key))
      return fail("MISSING_FIELD", `$.${key}`, "missing required field");
  for (const key of [
    "hook_event_name",
    "cwd",
    "session_id",
    "agent_id",
    "tool_name",
    "tool_use_id",
    "transcript_path",
    "harness_version",
    "prompt",
    "reason",
    "error",
  ])
    if (key in value && typeof value[key] !== "string")
      return fail("EXPECTED_STRING", `$.${key}`, "expected a string");
  if (
    ![
      "PreToolUse",
      "PostToolUse",
      "Stop",
      "UserPromptSubmit",
      "SessionStart",
      "PermissionDenied",
      "PostToolUseFailure",
      "SubagentStop",
    ].includes(value.hook_event_name as string)
  )
    return fail("UNKNOWN_EVENT", "$.hook_event_name", "unsupported hook event");
  if (expectedEvent !== undefined && value.hook_event_name !== expectedEvent)
    return fail(
      "EVENT_MISMATCH",
      "$.hook_event_name",
      `expected ${expectedEvent}`,
    );
  if (value.session_id === "")
    return fail(
      "EMPTY_SESSION",
      "$.session_id",
      "expected a nonempty session id",
    );
  // Copilot's Claude-compatible Edit event retains a freeform apply_patch body.
  const patch =
    ["Edit", "apply_patch"].includes(String(value.tool_name)) &&
    typeof value.tool_input === "string"
      ? value.tool_input
      : undefined;
  if (patch !== undefined && !patchWriteTargets(patch))
    return fail(
      "INVALID_PATCH",
      "$.tool_input",
      "expected a bounded file patch",
    );
  // Claude Code passes a result as the tool made it, so a list or a string too.
  const unnamedResult =
    value.hook_event_name === "PostToolUse" &&
    "tool_response" in value &&
    !object(value.tool_response);
  for (const key of ["tool_input", "tool_response", "effort"])
    if (key === "tool_input" && patch !== undefined) continue;
    else if (key === "tool_response" && unnamedResult) continue;
    else if (key in value && !object(value[key]))
      return fail("EXPECTED_OBJECT", `$.${key}`, "expected an object");
  if (object(value.effort)) {
    const descriptor = Object.getOwnPropertyDescriptor(value.effort, "level");
    if (descriptor && !("value" in descriptor))
      return fail(
        "EXPECTED_DATA_FIELD",
        "$.effort.level",
        "expected a data field",
      );
  }
  if (
    object(value.effort) &&
    "level" in value.effort &&
    !["low", "medium", "high", "xhigh", "max"].includes(
      value.effort.level as string,
    )
  )
    return fail(
      "INVALID_EFFORT",
      "$.effort.level",
      "expected low, medium, high, xhigh or max",
    );
  if (
    "stop_hook_active" in value &&
    typeof value.stop_hook_active !== "boolean"
  )
    return fail("EXPECTED_BOOLEAN", "$.stop_hook_active", "expected a boolean");
  if ("background_tasks" in value && !Array.isArray(value.background_tasks))
    return fail("EXPECTED_ARRAY", "$.background_tasks", "expected an array");
  const decoded = value as unknown as HarnessInput;
  let normalized =
    patch === undefined
      ? decoded
      : { ...decoded, tool_name: "apply_patch", tool_input: { patch } };
  if (unnamedResult)
    normalized = {
      ...normalized,
      tool_response: { content: value.tool_response },
    };
  if (
    harnessInputHarness(decoded) === "copilot-cli" &&
    ["Read", "Edit", "Write"].includes(decoded.tool_name ?? "") &&
    object(decoded.tool_input) &&
    typeof decoded.tool_input.path === "string"
  ) {
    if (
      decoded.tool_input.file_path !== undefined &&
      decoded.tool_input.file_path !== decoded.tool_input.path
    )
      return fail(
        "AMBIGUOUS_PATH",
        "$.tool_input",
        "conflicting native and normalized paths",
      );
    normalized = {
      ...normalized,
      tool_input: { ...decoded.tool_input, file_path: decoded.tool_input.path },
    };
  }
  return {
    ok: true,
    value: normalized,
  };
}
export interface HarnessCheck {
  readonly checkId: string;
  readonly subject: string;
  readonly exitCode: number;
  readonly executed: boolean;
  readonly evidenceRef: string;
  readonly treeHash?: string;
  readonly codeIdentity?: string;
  readonly durationMs?: number;
}
async function dispatchBounds(root: string) {
  return import(
    pathToFileURL(join(root, "scripts/lib/dispatch-bound.mjs")).href
  );
}

/** The day's use beside the instance's figure, for the facts a prompt
 * carries, or nothing where the budgets declare no figure. The budgets
 * file's own key is read first, so the usage ledger is read only where a
 * figure is declared. The figure's shape is the budget loader's judgment and
 * the day's use is the usage report's reading, both from the root that
 * carries them. A failure is one line and withholds nothing. */
async function dailyUseLine(
  root: string,
  now = new Date(),
): Promise<string | undefined> {
  let budgets: unknown;
  try {
    budgets = JSON.parse(
      readFileSync(join(root, subagentBudgetsPath(root)), "utf8"),
    );
  } catch {
    // No budgets document declares no figure; its own readers name a
    // damaged one.
    return undefined;
  }
  if ((budgets as { spend?: unknown } | null)?.spend === undefined)
    return undefined;
  try {
    const load = (file: string) => import(pathToFileURL(join(root, file)).href);
    const figure = (await load("scripts/lib/process-budget.mjs")).dailySpend(
      budgets,
    );
    if (
      !figure ||
      (typeof figure.tokens !== "number" && typeof figure.usd !== "number")
    )
      return undefined;
    return renderDailyUse(
      figure,
      (await load("scripts/lib/meta.mjs")).dayUse(root, { now }),
    );
  } catch (error) {
    return `Day's use: unknown (${error instanceof Error ? error.message : String(error)}).`;
  }
}

function startsBoundedWork(input: HarnessInput, spawn: boolean): boolean {
  if (spawn) return true;
  const command = input.tool_input?.command;
  if (typeof command !== "string") return false;
  try {
    return executableShellInvocations(command).some((words) => {
      // The probe wrapper under any spelling that runs it. Where npm's line
      // reads two ways, bounded work under either is bounded work.
      const bounded = boundedArgReadings(words);
      if (bounded.length)
        return bounded.some((rest) => {
          const separator = rest.indexOf("--");
          return (
            separator === -1 ||
            !diagnosticTestSelection(rest.slice(separator + 1))
          );
        });
      return completeTestSelection(words);
    });
  } catch {
    return false;
  }
}

/** The agent types a session spawns for review, refutation or research. */
const REVIEW_WORKER_TYPES = ["dotln-worker", "dotln-worker-fable"];

/** The gate a review or refutation worker's shell command would start, by
 * its literal words, or null. The host names the agent's type on each of its
 * tool calls; a lifecycle phase agent (dotln-executor and the other phase
 * definitions) keeps its gates, and so does the session itself. What a
 * program starts by itself stays unobserved, as for every hook refusal. */
export function reviewWorkerGate(
  input: HarnessInput,
  tools: HookConfig["tools"] = harnessToolEffects,
): string | null {
  if (
    !input.agent_id ||
    !REVIEW_WORKER_TYPES.includes(input.agent_type ?? "") ||
    tools?.[input.tool_name ?? ""] !== "shell"
  )
    return null;
  const command = input.tool_input?.command ?? input.tool_input?.cmd;
  if (typeof command !== "string") return null;
  try {
    return (
      executableShellInvocations(command)
        .find((words) => gateInvocation(words))
        ?.join(" ") ?? null
    );
  } catch {
    // An unreadable command is judged by the other guards, which refuse what
    // they cannot classify.
    return null;
  }
}
const workerGateRefusal = (gate: string) =>
  `DOTLN_WORKER_GATE_REFUSED: a review or refutation worker never starts a test-runner gate (${gate}); probe one test with node scripts/harness.mjs bounded -- node --test --test-name-pattern <name> <suite file>. A gate holds the worktree's live-gate refusal against the session that launched you for its whole run, and that session owns the gate.`;

/** The worker a kit command launches, by its literal words: the change
 * review helper (`npm run worker -- review`, `node scripts/worker.mjs
 * review`, `node --run worker -- review`) launches one, on the host `--host` names; a preview or preparation launches
 * none. npm's own flags are read past wherever npm takes them (before the
 * verb, before the script's name, between it and the separator), the first
 * separator ends them wherever it stands, and its aliases of `run` are read
 * as `run`, so each spelling of one launch counts as the plain one does. Where a flag may or may not take the next word, a
 * launch under either reading is a launch. The helper's own process carries
 * no session identity a hook could charge, so the hook charges its command. */
export function kitWorkerLaunch(
  command: string,
): { readonly uses: number; readonly host: KitHost } | null {
  let invocations: string[][];
  try {
    invocations = executableShellInvocations(command);
  } catch {
    return null;
  }
  let uses = 0;
  let host: KitHost | null = null;
  for (const written of invocations) {
    // A launch inside the bounded probe wrapper is the same launch.
    let words: readonly string[] = written;
    for (
      let inner = boundedCommand(words);
      inner;
      inner = boundedCommand(words)
    )
      words = inner;
    // The line as written, and what pnpm or yarn runs for it as a program.
    const rest = [words, ...managerRuns(words)]
      .flatMap((form) => {
        const direct = nodeScriptArgs(form, /(?:^|\/)scripts\/worker\.mjs$/u);
        // Node's own runner of a package script is a third spelling.
        const ran = nodeRunScriptArgs(form, "worker");
        return (
          packageScriptArgReadings(form, "worker") ??
          (ran ? [ran] : direct ? [direct] : [])
        );
      })
      .find(
        (args) =>
          args[0] === "review" &&
          !args.includes("--dry-run") &&
          !args.includes("--prepare"),
      );
    if (!rest) continue;
    // The helper keeps the last --host it is given.
    const named = rest[rest.lastIndexOf("--host") + 1];
    const launched: KitHost =
      rest.includes("--host") && (named === "claude" || named === "codex")
        ? named
        : "unattributed";
    uses += 1;
    host = host === null || host === launched ? launched : "unattributed";
  }
  return uses && host ? { uses, host } : null;
}

/** What a tool call uses beyond a spawn: a re-task of an agent, or the
 * workers a kit command launches. Both permission paths and the live-gate
 * advisory read it from here, so they agree on what counts. */
export function workerUse(
  input: HarnessInput,
  tools: HookConfig["tools"] = harnessToolEffects,
): UseAdmission {
  const effect = tools?.[input.tool_name ?? ""];
  if (effect === "retask") return { retask: true };
  const command = input.tool_input?.command ?? input.tool_input?.cmd;
  const kit =
    effect === "shell" && typeof command === "string"
      ? kitWorkerLaunch(command)
      : null;
  return kit ? { kit } : {};
}

/** A dispatch gets its own budget anchor while session observations retain
 * their original lifetime. Repeating an unfinished phase cannot reset it.
 * Returns the dispatch's start where this binding took it now, and nothing
 * where it kept an earlier one: the first row the binding's hook writes
 * records that start, so that a journal the hook began shows it holds the
 * whole dispatch (WO-290 D019). */
export function bindDispatchBound(
  root: string,
  session: HarnessSession,
  role: string,
  intent: string,
  workOrder: string | null,
  now = new Date().toISOString(),
): string | undefined {
  intent =
    /^(resume: (?:final review|release close|next|fix|verify))\b/u.exec(
      intent,
    )?.[1] ?? intent;
  const request = intent.startsWith("resume: fix")
    ? "RepairRequested"
    : intent.startsWith("resume: verify")
      ? "VerificationRequested"
      : intent.startsWith("resume: final review")
        ? "FinalReviewRequested"
        : intent.startsWith("resume: next")
          ? "WorkOrderActivated"
          : "none";
  const events = localEvents(root, workOrder, true);
  let boundary = events.length - 1;
  while (boundary >= 0 && events[boundary]?.type !== request) boundary--;
  const phaseBoundary = `${workOrder ?? "none"}:${request}:${boundary}`;
  const previous = session.boundDispatch;
  // A planner may repeat the opening prompt. Only plan start changes which
  // branch and counter belong to the dispatch.
  if (role === "planner" && previous?.role === role && previous.planning)
    return;
  const executed = new Set(session.executedOrders ?? []);
  if (session.role === "executor" && session.workOrder)
    executed.add(session.workOrder);
  if (previous?.role === "executor" && previous.workOrder)
    executed.add(previous.workOrder);
  if (role === "executor" && workOrder) executed.add(workOrder);
  if (executed.size) session.executedOrders = [...executed];
  const sameAttempt = (anchor: {
    role?: string;
    intent?: string;
    workOrder?: string | null;
    phaseBoundary?: string;
    startedAt?: string;
  }) =>
    anchor.role === role &&
    anchor.intent === intent &&
    anchor.workOrder === workOrder &&
    (anchor.phaseBoundary === phaseBoundary ||
      (anchor.phaseBoundary === undefined &&
        boundary >= 0 &&
        typeof events[boundary]?.recordedAt === "string" &&
        Date.parse(anchor.startedAt ?? "") >=
          Date.parse(events[boundary]!.recordedAt as string)));
  // A thread owns its usage lifetime, but an unfinished phase owns its
  // original budget anchor. Re-entry cannot replenish spent time or runs.
  let journals: ReturnType<typeof readDispatchJournals>;
  let unavailable: string | undefined;
  try {
    journals = readDispatchJournals(harnessStateDirectory(root));
  } catch (error) {
    if (!(error instanceof DispatchJournalError)) throw error;
    // Role binding and its grants survive damaged consumption evidence. Keep
    // the failure on this dispatch so admission cannot mistake it for no bound.
    unavailable = new DispatchJournalError(
      relative(root, error.file),
      error.detail,
    ).message;
    journals = [];
  }
  // A dispatch that names no order starts at this session: a planning pass
  // shares no attempt with an earlier pass on the same dispatch line, so no
  // other session's journal gives it a start or its complete runs. The line
  // decides, not the order the control record selects for the checkout.
  const anchors = [
    ...(previous && sameAttempt(previous) ? [previous] : []),
    ...(dispatchNamesOrder(intent)
      ? journals.map(({ journal }) => journal).filter(sameAttempt)
      : []),
  ].sort(
    (a, b) => Date.parse(a.startedAt ?? "") - Date.parse(b.startedAt ?? ""),
  );
  // A budget can span sessions. The event and message cursors belong to
  // this session's actual binding. A rebrief keeps them; a new phase or a
  // dispatch following a reopened handoff takes both at this entry.
  if (workOrder && request !== "none") {
    const reopenable =
      request === "WorkOrderActivated"
        ? "ImplementationReady"
        : request === "RepairRequested"
          ? "RepairCompleted"
          : null;
    let entry = boundary;
    if (reopenable) {
      for (let i = events.length - 1; i > boundary; i--) {
        if (
          events[i]?.type === "HandoffReopened" &&
          events[i]?.handoff?.type === reopenable
        ) {
          entry = i;
          break;
        }
      }
    }
    const entryBoundary = `${workOrder}:${request}:${entry}`;
    if (session.dispatchObservation?.phaseBoundary !== entryBoundary) {
      const inherited =
        !session.dispatchObservation &&
        previous &&
        sameAttempt(previous) &&
        (entry === boundary ||
          (events[entry]?.recordedAt ?? now) <= previous.startedAt);
      session.dispatchObservation = {
        phaseBoundary: entryBoundary,
        eventCount: events.length,
        startedAt: inherited ? previous.startedAt : now,
      };
    }
  } else delete session.dispatchObservation;
  session.boundDispatch = {
    role,
    intent,
    workOrder,
    startedAt: anchors[0]?.startedAt ?? now,
    phaseBoundary,
    ...(unavailable ? { unavailable } : {}),
  };
  // The start the Stop reads, as dispatchAttempt reads it.
  const start =
    session.dispatchObservation?.startedAt ?? session.boundDispatch.startedAt;
  return start === now ? start : undefined;
}

export interface HarnessSession {
  executedOrders?: string[];
  boundDispatch?: {
    planning?: { branch: string; origin: string };
    role: string;
    intent: string;
    workOrder: string | null;
    startedAt: string;
    phaseBoundary: string;
    unavailable?: string;
  };
  dispatchObservation?: {
    phaseBoundary: string;
    eventCount: number;
    startedAt: string;
  };
  role?: string;
  routerLaunchRefused?: boolean;
  nativePhaseEntered?: boolean;
  selectedEffort?: { level: string; source: "hook-input" };
  intent?: string;
  expectedEvent?: string;
  startingEventCount: number;
  startingRevision?: string;
  reads: { path: string; hash: string; evidenceRef: string }[];
  byteReads?: HarnessByteRead[];
  correction?: CorrectionState;
  authoredPaths?: string[];
  beforeOutputs?: Record<string, string>;
  /** Each output's file state with the hash computed for it, by path: what
   * the next authorship snapshot compares before it reads a file again. */
  outputStates?: Record<string, OutputState>;
  remainingWork?: string[];
  startedAt?: string;
  usageSessionKey?: string;
  versionWarning?: string;
  versionObservation?: { value: string; channel: string };
  workOrder?: string;
  releaseCloseDispatch?: { workOrder: string; recordedAt: string };
  // The operator's resume: release close phrase, typed in main before the
  // merged order's records reached the checkout: the close's helper records
  // the dispatch after its fast-forward brings them.
  pendingReleaseClose?: { recordedAt: string; reason: string };
  pendingCliDispatch?: {
    toolUseId: string;
    command: string;
    action: string;
    workOrder: string;
    eventCount: number;
    eventPrefixHash: string;
  };
}

function dispatchBindingAdvisory(session: HarnessSession): string | undefined {
  const unavailable = session.boundDispatch?.unavailable;
  return unavailable
    ? `DotLn advisory: dispatch standing unavailable: ${unavailable}; role and grants retained. Use analysis: to diagnose.`
    : undefined;
}
interface HarnessByteRead {
  readonly path: string;
  readonly hash: string;
  readonly startByte: number;
  readonly endByte: number;
}
interface HookConfig {
  /** The instance's worker and model names, on the session hook. */
  readonly workerNames?: readonly string[];
  /** The author's shared rules the build leaves out, on the session hook,
   * where it leaves any out. */
  readonly unequippedRules?: readonly string[];
  readonly outsideWriteGrants?: readonly RoleOutsideWriteGrants[];
  readonly grants?: readonly AuthorityGrant[];
  readonly compilerPackageVersion: string;
  readonly runtime: {
    readonly skeletonVersion: string;
    readonly boundaryContract: "feedback-v1";
    readonly snapshot?: string;
    readonly targetId?: string;
    readonly installationState?: string;
    readonly files?: readonly {
      readonly path: string;
      readonly hash: string;
    }[];
  };
  /** The stops this root does not refuse, by id, as the emit resolved them
   * from the root's kind and its `stops` section. A stop the map leaves out
   * refuses, so a hook that carries no map denies as it always did. */
  readonly stops?: Readonly<Record<string, string>>;
  readonly event: HostHookEvent;
  readonly kind:
    | "feedback"
    | "permission"
    | "observe"
    | "session"
    | "finish"
    | "denial"
    | "agent-finished";
  readonly policy?: CompiledFeedback;
  readonly envelope?: AuthorityEnvelope;
  readonly correctionToken?: string | null;
  readonly roles?: readonly {
    readonly name: string;
    readonly facetId: string;
    readonly intents: readonly string[];
  }[];
  readonly instructionFile?: string;
  readonly tools?: Readonly<
    Record<
      string,
      | "read"
      | "write"
      | "shell"
      | "spawn"
      | "retask"
      | "stop"
      | "interaction"
      | "desktop"
    >
  >;
}
interface ControlView {
  readonly repositoryId?: string;
  readonly workOrder: string | null;
  readonly workOrderPath: string | null;
  readonly phase: string;
  readonly latestVerdict: string | null;
  readonly planFirst?: {
    readonly proposedAt: string | null;
    readonly approvedAt: string | null;
  };
  readonly legalNextActions?: readonly string[];
  readonly latestVerification?: string | null;
  readonly finalReview?: string | null;
}
interface ReadRange {
  readonly path: string;
  readonly startLine: number;
  readonly endLine: number;
}
interface HarnessReadScope {
  readonly role: string;
  readonly skill: string;
  readonly reads: readonly ReadRange[];
  readonly commands: readonly string[];
  readonly mode?: "enforce" | "observe";
}
/** The harness process that owns a session's reservation, as the hook observed it. */
export interface HarnessProcess {
  readonly pid?: number;
  readonly startedAt?: string;
  readonly source:
    "CLAUDE_PID" | "ancestor" | "parent" | "codex-host" | "thread";
}
export interface HarnessWriter {
  readonly actorId: string;
  readonly agentId?: string;
  readonly worktree: string;
  readonly owner?: HarnessProcess;
  readonly reservedAt?: string;
  /** Set when the owning session found its recorded owner dead: that identity never reclaims. */
  readonly liveness?: "unavailable";
  /** The instance this one replaced when its own session recorded a new fact under a new name. */
  readonly supersedes?: string;
  readonly reclaimed?: {
    readonly actorId: string;
    readonly owner?: HarnessProcess;
    readonly at: string;
  };
}
export type HarnessWriterView =
  | { readonly contract: "harness-writer-v1"; readonly reserved: false }
  | {
      readonly contract: "harness-writer-v1";
      readonly reserved: true;
      readonly actorId: string;
      readonly agentId?: string;
      readonly owner?: HarnessProcess;
      readonly reservedAt?: string;
      readonly liveness?: "unavailable";
      readonly reclaimed?: HarnessWriter["reclaimed"];
      readonly alive: boolean | "unknown";
    };
const digest = (text: string) =>
  createHash("sha256").update(text).digest("hex");
const callDigest = (id: string) => digest(id).slice(0, 16);
const physicalLines = (text: string) =>
  text.match(/[^\n]*\n|[^\n]+$/g)?.length ?? 0;
const lineParts = (text: string) => text.match(/[^\n]*\n|[^\n]+$/g) ?? [];
const targetState = new AsyncLocalStorage<{
  root: string;
  directory: string;
  launchpad: string;
}>();
export const harnessStateDirectory = (root: string) => {
  const target = targetState.getStore();
  return target?.root === root
    ? target.directory
    : dispatchJournalDirectory(root);
};
/** A lifecycle worker definition selects a role of its own. Every other spawned
 * agent helps its spawner: it works inside that session, under its role, grants
 * and writer, because the host ends a helper with no event that could release a
 * reservation of its own. */
export const routerPhrases: Readonly<Record<string, string>> = {
  "resume: next": "dotln-executor",
  "resume: fix": "dotln-executor",
  "resume: verify": "dotln-verifier",
  "resume: final review": "dotln-reviewer",
  "resume: release close": "dotln-release-close",
};
const lifecycleWorker = (input: HarnessInput) =>
  Boolean(input.agent_id) &&
  Object.values(routerPhrases).includes(input.agent_type ?? "");
const sessionKey = (input: HarnessInput) =>
  digest(
    lifecycleWorker(input)
      ? JSON.stringify([input.session_id, input.agent_id])
      : (input.session_id ?? "unknown"),
  );
const statePath = (root: string, input: HarnessInput) =>
  join(harnessStateDirectory(root), `${sessionKey(input)}.json`);
const git = (root: string, args: readonly string[], acceptFailure = false) => {
  const result = spawnSync("git", [...args], {
    cwd: root,
    encoding: "utf8",
    timeout: 10_000,
    maxBuffer: 32 * 1024 * 1024,
  });
  if (result.status !== 0 && !acceptFailure)
    throw new Error("Git host observation unavailable");
  return result.stdout ?? "";
};
/** The main checkout's ignored intake directory, which the `main-intake`
 * outside-write grant admits. The main checkout is the first record's first
 * line of `git worktree list --porcelain`. Without -z (a Git 2.36 option) a
 * path holding a newline spans lines, so that line is the whole path only
 * when the record's HEAD or bare line follows it. A path that is not plain
 * and absolute, or a checkout that does not ignore its intake, leaves the
 * grant unresolved. */
export function mainCheckoutIntake(root: string): string {
  const [first, next] = git(root, ["worktree", "list", "--porcelain"]).split(
    "\n",
  );
  const main = /^(?:HEAD [0-9a-f]+|bare)$/u.test(next ?? "")
    ? first?.slice("worktree ".length)
    : undefined;
  if (
    !main ||
    !isAbsolute(main) ||
    !git(
      main,
      ["check-ignore", "--", "docs/intake/.outside-write-probe"],
      true,
    ).trim()
  )
    throw new Error("main checkout ignored intake unavailable");
  return join(main, "docs/intake");
}
export function harnessRoot(cwd: string): string {
  const physical = realpathSync(cwd);
  const root = realpathSync(
    git(physical, ["rev-parse", "--show-toplevel"]).trim(),
  );
  if (physical !== root)
    throw new Error("Harness requires the verified worktree root");
  return root;
}
/** WO-144: the project this generated hook was installed for, found from the
 * runtime's own location. harnessRoot trusts the session's working directory,
 * which one persisted `cd` moves into a subdirectory or another repository.
 */
function installedHarnessRoot(snapshot: string | undefined): string {
  const installed = realpathSync(
    fileURLToPath(new URL("../../../../", import.meta.url)),
  );
  let root = installed;
  for (const part of (snapshot ?? "").split(/[\\/]+/))
    if (part && part !== ".") root = dirname(root);
  if (realpathSync(join(root, snapshot ?? ".")) !== installed)
    throw new Error("Hook and worktree roots disagree");
  return harnessRoot(root);
}
const contained = (root: string, candidate: string) => {
  const path = resolve(root, candidate);
  if (
    !path.startsWith(`${root}${sep}`) ||
    /(?:^|\/)\.git(?:\/|$)/.test(relative(root, path))
  )
    throw new HarnessObserverInput("Path outside the worktree surface");
  let parent = existsSync(path) ? path : dirname(path);
  while (!existsSync(parent)) parent = dirname(parent);
  const physical = realpathSync(parent);
  if (physical !== root && !physical.startsWith(`${root}${sep}`))
    throw new HarnessObserverInput("Path resolves outside the worktree");
  return path;
};
class HarnessStateUnreadable extends Error {}
/** The observer could not interpret the supplied read/write metadata. */
class HarnessObserverInput extends Error {}
const readJson = <T>(path: string, fallback: T, sessionState = false): T => {
  try {
    if (!existsSync(path)) return fallback;
    if (!lstatSync(path).isFile())
      throw new Error("Host record is not a regular file");
    for (let attempt = 0; ; attempt++) {
      try {
        return JSON.parse(readFileSync(path, "utf8")) as T;
      } catch (error) {
        // One retry also tolerates a legacy writer's truncate/write window.
        // Persistent damage remains a refusal, never a fresh empty session.
        if (attempt !== 0 || !(error instanceof SyntaxError)) throw error;
      }
    }
  } catch (error) {
    if (sessionState)
      throw new HarnessStateUnreadable("session state unreadable");
    throw error;
  }
};
const writeJson = (path: string, value: unknown) => {
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  if (existsSync(path) && !lstatSync(path).isFile())
    throw new Error("Host record is not a regular file");
  const temporary = `${path}.${process.pid}.${randomBytes(12).toString("hex")}.tmp`;
  try {
    writeFileSync(temporary, JSON.stringify(value) + "\n", {
      mode: 0o600,
      flag: "wx",
    });
    renameSync(temporary, path);
  } finally {
    unlinkIfPresent(temporary);
  }
};
const localEventPaths = (
  root: string,
  order: string | null,
  configured = false,
): string[] => {
  const configModule = join(root, "scripts/lib/config.mjs");
  const docPath =
    configured && existsSync(configModule)
      ? (
          createRequire(import.meta.url)(configModule) as {
            docPath: (root: string, key: string, ...parts: string[]) => string;
          }
        ).docPath
      : undefined;
  return [
    docPath
      ? docPath(root, "control", "resume.jsonl")
      : join(root, "docs/control/resume.jsonl"),
    ...(order
      ? [
          docPath
            ? docPath(root, "orders", `${order}.jsonl`)
            : join(root, `docs/control/orders/${order}.jsonl`),
        ]
      : []),
  ];
};
const localEvents = (
  root: string,
  order: string | null,
  configured = false,
): { type: string; recordedAt?: string; handoff?: { type?: string } }[] => {
  const paths = localEventPaths(root, order, configured);
  return paths.flatMap((path) =>
    existsSync(path)
      ? readFileSync(path, "utf8")
          .split("\n")
          .filter(Boolean)
          .map(
            (line) => JSON.parse(line) as { type: string; workOrderId: string },
          )
          .filter((event) => event.workOrderId === order)
      : [],
  );
};
/** The configured cursor identifies a new binding. For a retained session
 * the bound names the configured request and a default-path entry still
 * has its physical cursor. Reopening retires a completion in either log. */
function dispatchAttempt(root: string, session: HarnessSession) {
  const since =
    session.dispatchObservation?.startedAt ??
    session.boundDispatch?.startedAt ??
    session.startedAt;
  let completed = false;
  if (session.workOrder && session.expectedEvent) {
    const events = localEvents(root, session.workOrder, true);
    let start = session.dispatchObservation?.eventCount;
    if (start === undefined) {
      const configuredPaths = localEventPaths(root, session.workOrder, true);
      const defaultPaths = localEventPaths(root, session.workOrder);
      const physicalCursor = configuredPaths.every(
        (file, i) => file === defaultPaths[i],
      )
        ? session.startingEventCount
        : 0;
      const boundary = session.boundDispatch?.phaseBoundary?.split(":");
      const requestIndex = Number(boundary?.[2]);
      const requestCursor =
        boundary?.[0] === session.workOrder &&
        Number.isInteger(requestIndex) &&
        requestIndex >= 0 &&
        events[requestIndex]?.type === boundary[1]
          ? requestIndex + 1
          : 0;
      start = Math.max(physicalCursor, requestCursor);
    }
    for (const event of events.slice(start)) {
      // For a retained manual entry, the prior requested phase may have
      // finished before this thread began, including at a configured path.
      if (
        !session.dispatchObservation &&
        event.recordedAt &&
        session.startedAt &&
        event.recordedAt < session.startedAt
      )
        continue;
      if (event.type === session.expectedEvent) completed = true;
      if (
        event.type === "HandoffReopened" &&
        event.handoff?.type === session.expectedEvent
      )
        completed = false;
    }
  }
  return { completed, since };
}
export function harnessControl(root: string, workOrder?: string): ControlView {
  const result = spawnSync(
    process.execPath,
    [
      join(root, "scripts/resume.mjs"),
      "status",
      "--json",
      ...(workOrder ? ["--work-order", workOrder] : []),
    ],
    {
      cwd: root,
      encoding: "utf8",
      timeout: 10_000,
      maxBuffer: 4 * 1024 * 1024,
    },
  );
  if (result.status !== 0)
    throw new Error("Canonical lifecycle observation unavailable");
  return JSON.parse(result.stdout) as ControlView;
}
const initialSession = (): HarnessSession => ({
  startingEventCount: 0,
  reads: [],
});
/**
 * The operator's phrase is the dispatch. Claude's session hook records the
 * matching lifecycle transition itself, so no role can begin work without it:
 * a legal action runs and its briefing is delivered, an already-recorded one
 * passes with the same briefing projected read-only from the current phase,
 * and anything else refuses with the lifecycle's own legal actions. A
 * lifecycle that exposes no legal actions (a fixture stub or an older status
 * projection) leaves the command to the role, as before.
 */
const phraseDispatches: Readonly<
  Record<string, { readonly action: string; readonly active?: string }>
> = {
  "resume: next": { action: "next" },
  "resume: fix": { action: "fix", active: "repairing" },
  "resume: verify": { action: "verify", active: "verifying" },
  "resume: final review": { action: "final-review", active: "final-review" },
  "resume: release close": { action: "release-close" },
};
/**
 * A prompt dispatch stands in for the ordinary `npm run resume -- <action>`
 * tool invocation and is admitted exactly as that command would be: the same
 * active-gate refusal and the same compiled writer-isolation unit judge the
 * equivalent invocation before the lifecycle runs, so a live evidence gate or
 * another session's live reservation refuses the dispatch before any event,
 * checkpoint or control projection can change. `next` remains the metadata
 * command it is for the tool path, and the reservation an admitted dispatch
 * takes is the one the session's first write would take.
 */
const dispatchInvocation = (
  input: HarnessInput,
  action: string,
): HarnessInput => ({
  ...input,
  hook_event_name: "PreToolUse",
  tool_name: "Bash",
  tool_input: { command: `npm run resume -- ${action}` },
});
/**
 * The dispatch is judged by the writer unit the installed writer hook
 * carries. The host compiles that unit from the loadout inventory it ships
 * with, less the units the bundle's manifest records as left out, and
 * refuses when that compiled policy is not the one the manifest recorded,
 * so an inventory that drifted from the bundle cannot admit a dispatch. A
 * bundle without the unit (a build whose owner left it out) has no writer
 * boundary on the tool path either, so the dispatch takes none.
 */
export function dispatchAdmissionPolicy(root: string): CompiledFeedback | null {
  const manifest = readJson<{
    profiles?: readonly {
      feedbackPolicyHash?: string;
      unequipped?: { units?: readonly string[] };
    }[];
  } | null>(contained(root, ".claude/harness-manifest.json"), null);
  const leftOut = new Set(
    (manifest?.profiles ?? []).flatMap((profile) =>
      Array.isArray(profile.unequipped?.units) ? profile.unequipped.units : [],
    ),
  );
  const program = compileFeedbackUnits(
    personalFeedbackUnits.filter((unit) => !leftOut.has(unit.unitId)),
  );
  const recorded = manifest?.profiles?.map(
    (profile) => profile.feedbackPolicyHash,
  );
  if (!recorded?.length || recorded.some((hash) => hash !== program.policyHash))
    throw new Error(
      "Installed harness manifest does not record this feedback policy",
    );
  const units = program.units.filter(
    (unit) =>
      unit.trigger === "writer-isolation" && unit.mechanism.kind !== "prose",
  );
  return units.length ? compileFeedbackUnits(units) : null;
}
/** Support names the briefing declares equipped, for the operator's terminal receipt. */
const equippedSupports = (briefing: string): readonly string[] => [
  ...new Set(
    [...briefing.matchAll(/^(.+?) is equipped\b/gm)].map((match) => match[1]!),
  ),
];
/**
 * The briefing reaches only the model; the receipt is the operator's terminal
 * evidence that it was delivered. A recorded dispatch and a resumed one share
 * this delivery, so neither path can omit the supports or the intent line.
 */
const briefingDelivery = (
  note: string,
  receipt: string,
  briefing: string,
): { context: string; receipt: string } => {
  const supports = equippedSupports(briefing);
  return {
    context: `${note}${supports.includes("Intent to Act") ? " Open the reply with one line that begins 'I intend to' and names the concrete initial action, before any tool call, then go on in the same turn." : ""}\n${briefing}`,
    receipt: `${receipt}; equipped supports: ${supports.join(", ") || "none named by the briefing"}.`,
  };
};
/** Read-only projection of the recorded dispatch's briefing for the current phase. */
const recordedBriefing = (root: string) =>
  spawnSync(process.execPath, [join(root, "scripts/resume.mjs"), "briefing"], {
    cwd: root,
    encoding: "utf8",
    timeout: 10_000,
    maxBuffer: 4 * 1024 * 1024,
  });

// Observe only an entire foreground lifecycle command. Shell wrappers and
// command lists cannot establish that this particular dispatch succeeded.
const cliDispatchCommand = (input: HarnessInput) => {
  if (
    input.tool_name !== "Bash" ||
    input.tool_input?.run_in_background ||
    input.tool_input?.background
  )
    return null;
  const command = input.tool_input?.command;
  if (typeof command !== "string") return null;
  const match =
    /^(?:npm(?: --silent)? run(?: --silent)? resume(?: --silent)? --|node scripts\/resume\.mjs) (next|fix|verify|final-review|release-close)(?: --work-order (WO-\d{3}))?$/u.exec(
      command.trim(),
    );
  return match ? { command, action: match[1]!, workOrder: match[2] } : null;
};
const cliDispatchSnapshot = async (root: string, workOrder?: string) => {
  const control = harnessControl(root, workOrder);
  const store = await import(
    pathToFileURL(join(root, "scripts/lib/control-store.mjs")).href
  );
  try {
    const events = store.eventsForOrder(
      store.readControl(root),
      control.workOrder,
    ) as Record<string, unknown>[];
    return { control, events };
  } catch {
    // The journal may become unreadable after the status subprocess succeeds.
    throw new Error("Canonical lifecycle observation unavailable");
  }
};
async function observeCliDispatch(
  root: string,
  input: HarnessInput,
  session: HarnessSession,
): Promise<Record<string, unknown>> {
  const observationOnly =
    session.role === "executor" &&
    ["resume: status", "resume: times"].includes(session.intent ?? "") &&
    !session.workOrder &&
    !session.expectedEvent;
  if (
    (session.role && !observationOnly) ||
    !input.tool_use_id ||
    input.agent_id
  )
    return {};
  const command = cliDispatchCommand(input);
  // A dispatch naming an order whose canonical status cannot be read is the
  // command's own failure to report: the binding is skipped with one advisory
  // and the call's ordinary observation continues.
  const readDispatchStatus = async (
    action: string,
    workOrder: string | undefined,
  ) => {
    try {
      return await cliDispatchSnapshot(root, workOrder);
    } catch (error) {
      // Only the lifecycle's own refusal is absorbed; a broken runtime still
      // surfaces through the hook's generic failure path.
      if (
        !(error instanceof Error) ||
        error.message !== "Canonical lifecycle observation unavailable"
      )
        throw error;
      record(root, input, {
        advisory: `CLI dispatch binding skipped for ${action}${workOrder ? ` ${workOrder}` : ""}: canonical status unreadable`,
      });
      return null;
    }
  };
  if (input.hook_event_name === "PreToolUse") {
    if (!command) return {};
    delete session.pendingCliDispatch;
    const before = await readDispatchStatus(command.action, command.workOrder);
    if (!before) return {};
    const { control, events } = before;
    if (
      !control.workOrder ||
      !control.legalNextActions?.includes(command.action) ||
      (command.action === "next" && control.phase !== "active") ||
      (command.action === "release-close" &&
        (control.phase !== "closed" ||
          git(root, ["branch", "--show-current"]).trim() !== "main"))
    )
      return {};
    session.pendingCliDispatch = {
      toolUseId: input.tool_use_id,
      command: command.command,
      action: command.action,
      workOrder: control.workOrder,
      eventCount: events.length,
      eventPrefixHash: textDigest(JSON.stringify(events)),
    };
    return {};
  }
  const pending = session.pendingCliDispatch;
  if (!pending || pending.toolUseId !== input.tool_use_id) return {};
  delete session.pendingCliDispatch;
  const response = input.tool_response;
  if (
    input.hook_event_name !== "PostToolUse" ||
    !command ||
    pending.command !== command.command ||
    response?.success === false ||
    response?.is_error ||
    response?.is_interrupt ||
    response?.interrupted ||
    response?.isAsync ||
    response?.backgroundTaskId ||
    (response?.task as Record<string, unknown> | undefined)?.backgroundTaskId ||
    [response?.exit_code, response?.exitCode].some(
      (code) => code !== undefined && code !== 0,
    )
  )
    return {};
  const after = await readDispatchStatus(pending.action, pending.workOrder);
  if (!after) return {};
  const { control, events } = after;
  if (
    control.workOrder !== pending.workOrder ||
    events.length < pending.eventCount ||
    textDigest(JSON.stringify(events.slice(0, pending.eventCount))) !==
      pending.eventPrefixHash
  )
    return {};
  const contracts: Record<
    string,
    {
      phase: string;
      role: string;
      intent: string;
      expected?: string;
      request?: string;
      id?: string | null;
      idKey?: string;
    }
  > = {
    next: {
      phase: "active",
      role: "executor",
      intent: "resume: next",
      expected: "ImplementationReady",
    },
    fix: {
      phase: "repairing",
      role: "executor",
      intent: "resume: fix",
      expected: "RepairCompleted",
      request: "RepairRequested",
    },
    verify: {
      phase: "verifying",
      role: "verifier",
      intent: "resume: verify",
      expected: "VerificationCompleted",
      request: "VerificationRequested",
      id: control.latestVerification ?? null,
      idKey: "verificationId",
    },
    "final-review": {
      phase: "final-review",
      role: "reviewer",
      intent: "resume: final review",
      expected: "FinalReviewCompleted",
      request: "FinalReviewRequested",
      id: control.finalReview ?? null,
      idKey: "finalReviewId",
    },
    "release-close": {
      phase: "closed",
      role: "release-close",
      intent: "resume: release close",
    },
  };
  const contract = contracts[pending.action]!;
  // A dispatch past its bound first records the operator's phrase as the
  // acceptance; what it appends as a dispatch follows that.
  const appended = events
    .slice(pending.eventCount)
    .filter((event) => event.type !== "DispatchBoundAccepted");
  if (
    control.phase !== contract.phase ||
    (contract.request &&
      (appended.length !== 1 ||
        appended[0]?.type !== contract.request ||
        appended[0]?.workOrderId !== pending.workOrder ||
        (contract.idKey &&
          (!contract.id || appended[0]?.[contract.idKey] !== contract.id)))) ||
    (!contract.request && appended.length !== 0) ||
    (pending.action === "release-close" &&
      git(root, ["branch", "--show-current"]).trim() !== "main")
  )
    return {};
  const opened = bindDispatchBound(
    root,
    session,
    contract.role,
    contract.intent,
    pending.workOrder,
  );
  session.role = contract.role;
  session.intent = contract.intent;
  session.workOrder = pending.workOrder;
  session.startingEventCount = events.length;
  session.startingRevision = git(root, ["rev-parse", "HEAD"]).trim();
  session.startedAt ??= new Date().toISOString();
  session.usageSessionKey ??= sessionKey(input);
  session.beforeOutputs ??= outputSnapshot(root);
  session.authoredPaths ??= [];
  if (contract.expected) session.expectedEvent = contract.expected;
  else delete session.expectedEvent;
  // Never set releaseCloseDispatch here: recordDispatch sets it after the
  // operator's resume: release close phrase, and the publish admission reads
  // only that field.
  record(root, input, {
    role: contract.role,
    workOrder: pending.workOrder,
    source: "observed-cli-dispatch",
    dispatch: { action: pending.action, recorded: true },
    ...(opened ? { opensDispatch: opened } : {}),
  });
  const scratch = ensureHarnessSessionScratch(input.session_id, root);
  const admission =
    pending.action === "release-close"
      ? " The release-close publish admission stays withheld: only the operator's resume: release close phrase records the dispatch that keys it."
      : "";
  return {
    systemMessage: [
      `DotLn: observed successful npm run resume -- ${pending.action} for ${pending.workOrder}; bound this session as ${contract.role}.${admission}`,
      dispatchBindingAdvisory(session),
    ]
      .filter(Boolean)
      .join("\n"),
    hookSpecificOutput: {
      hookEventName: "PostToolUse",
      additionalContext: `Load the dotln-${contract.role} skill and continue the recorded dispatch without repeating it. DotLn session scratch: ${scratch.path}. ${scratch.advisory ?? "Use this path for temporary work."}\n${usageReadbackLine(input.session_id)}`,
    },
  };
}
function recordDispatch(
  root: string,
  input: HarnessInput,
  control: ControlView,
  intent: string,
  role: string,
  tools: HookConfig["tools"],
  session: HarnessSession,
  boundary: typeof feedbackBoundary,
  // The two stops a dispatch can meet answer at this root's levels; what
  // the lifecycle command itself declines is reported as it always was.
  config: StopConfig = { event: "UserPromptSubmit" },
  advised: AdvisedStops = [],
  promptReceipt: PromptReceipt = {},
):
  | { context: string; receipt: string; control: ControlView }
  | { refusal: string }
  | null {
  const dispatch = phraseDispatches[intent];
  if (!dispatch || !Array.isArray(control.legalNextActions)) return null;
  const legal = control.legalNextActions;
  const order = control.workOrder ?? "the selected order";
  if (legal.includes(dispatch.action)) {
    const invocation = dispatchInvocation(input, dispatch.action);
    const gate = activeGateWriteReason(
      invocation,
      root,
      tools,
      session,
      config.stops,
    );
    if (gate) {
      const level = stopLevelIn(config.stops, "live-gate");
      if (level === "refuse") {
        record(root, input, {
          dispatch: {
            action: dispatch.action,
            recorded: false,
            refused: "active-gate",
          },
        });
        return { refusal: stopRefusal("live-gate", gate, { hook: true }) };
      }
      if (level === "advise") advised.push(stopAdvisory("live-gate", gate));
    }
    const policy = dispatchAdmissionPolicy(root);
    const facts = policy
      ? writerIsolationFacts(root, invocation, session, input)
      : null;
    const source = promptSource(input);
    const lifecycle = () =>
      spawnSync(
        process.execPath,
        [join(root, "scripts/resume.mjs"), dispatch.action],
        {
          cwd: root,
          encoding: "utf8",
          // The command reads this session's journal, by the session's own
          // variable, which the host need not give a prompt hook.
          env: {
            ...process.env,
            [source === "copilot-prompt-hook"
              ? "COPILOT_AGENT_SESSION_ID"
              : "CLAUDE_CODE_SESSION_ID"]: input.session_id,
          },
          timeout: 12_000,
          maxBuffer: 4 * 1024 * 1024,
        },
      );
    // The phrase is on record before the command it asks for, which may read
    // it as the operator's answer to a stop at the bound. The message's own
    // row waits for the dispatch's result and names this moment.
    try {
      const phraseAt = new Date().toISOString();
      record(root, input, {
        recordedAt: phraseAt,
        source,
        phrase: intent,
        digest: textDigest(input.prompt ?? ""),
      });
      promptReceipt.phraseAt = phraseAt;
    } catch {
      // Without the row the command finds no phrase and its bound stands.
    }
    let run: ReturnType<typeof lifecycle>;
    try {
      run = policy && facts ? boundary(policy, facts, lifecycle) : lifecycle();
    } catch (error) {
      if (!(error instanceof FeedbackRefused) || !facts) throw error;
      const reason = `DOTLN_HARNESS_REFUSED: ${feedbackRefusalReason(error, [facts], root)}`;
      const level = stopLevelIn(config.stops, "writer-reservation");
      if (level === "refuse") {
        record(root, input, {
          dispatch: {
            action: dispatch.action,
            recorded: false,
            refused: "writer-isolation",
          },
        });
        return {
          refusal: stopRefusal("writer-reservation", reason, { hook: true }),
        };
      }
      // The boundary refused before the command ran, so it runs once here.
      if (level === "advise")
        advised.push(stopAdvisory("writer-reservation", reason));
      run = lifecycle();
    }
    const output = `${run.stdout ?? ""}${run.stderr ?? ""}`.trim();
    record(root, input, {
      dispatch: { action: dispatch.action, recorded: run.status === 0 },
    });
    if (run.status !== 0)
      return {
        refusal: `DOTLN_HARNESS_REFUSED: dispatch ${dispatch.action} failed: ${output.slice(0, 600) || run.error?.message || "lifecycle unavailable"}`,
      };
    if (dispatch.action === "release-close" && control.workOrder) {
      session.releaseCloseDispatch = {
        workOrder: control.workOrder,
        recordedAt: new Date().toISOString(),
      };
      // Main may still select an earlier closed order while the order the
      // operator merged has not reached the checkout: the phrase also waits
      // as pending, so that order's close records its own dispatch after its
      // fast-forward (WO-258).
      if (git(root, ["branch", "--show-current"], true).trim() === "main")
        session.pendingReleaseClose = {
          recordedAt: new Date().toISOString(),
          reason: "records-may-not-be-in-checkout",
        };
      else delete session.pendingReleaseClose;
    }
    return {
      ...briefingDelivery(
        `Dispatch recorded by the harness: npm run resume -- ${dispatch.action}. Never repeat it.${dispatch.action === "release-close" && session.pendingReleaseClose ? ` If the order you merged is not ${order}, its records have not reached this checkout yet: update main first (git pull --ff-only) or run that order's helper, whose fast-forward records its dispatch.` : ""}`,
        `DotLn: recorded npm run resume -- ${dispatch.action} for ${order} (${role})`,
        output,
      ),
      control: harnessControl(root),
    };
  }
  if (dispatch.active && control.phase === dispatch.active) {
    // A resumed session receives the recorded dispatch's briefing from the
    // lifecycle's read-only projection: no event, checkpoint or reservation.
    const run = recordedBriefing(root);
    const briefing = `${run.stdout ?? ""}${run.stderr ?? ""}`.trim();
    record(root, input, {
      dispatch: {
        action: dispatch.action,
        recorded: false,
        existing: true,
        briefed: run.status === 0,
      },
    });
    if (run.status !== 0)
      return {
        refusal: `DOTLN_HARNESS_REFUSED: dispatch ${dispatch.action} is already recorded (phase ${control.phase}) but its briefing is unavailable: ${briefing.slice(0, 600) || run.error?.message || "lifecycle unavailable"}`,
      };
    return {
      ...briefingDelivery(
        `Dispatch ${dispatch.action} is already recorded (phase ${control.phase}); continue without repeating it.`,
        `DotLn: dispatch ${dispatch.action} is already recorded for ${order} (${role}); continuing in phase ${control.phase}`,
        briefing,
      ),
      control,
    };
  }
  // The phrase typed in main before the merge reached the checkout: main
  // holds none of the merged order's records until a fast-forward, so the
  // phrase is journaled as pending with its role resolved, and the close's
  // helper records the dispatch once its fast-forward brings them. The hook
  // never reaches the network to judge the remote.
  if (
    dispatch.action === "release-close" &&
    git(root, ["branch", "--show-current"], true).trim() === "main"
  ) {
    const reason = "records-not-in-checkout";
    record(root, input, {
      dispatch: { action: dispatch.action, recorded: false, pending: reason },
    });
    session.pendingReleaseClose = {
      recordedAt: new Date().toISOString(),
      reason,
    };
    return {
      context: `Dispatch release-close is pending: this main checkout's status does not hold the merged order's records (phase ${control.phase}; legal actions: ${legal.join(", ") || "none"}). Update main first (git pull --ff-only), then run the merged order's reviewed helper, node scripts/release.mjs close WO-NNN --publish (or --dry-run when a prerequisite is in doubt); the helper's fast-forward brings the records and records this dispatch, which keys its admission. Never repeat the phrase.`,
      receipt: `DotLn: resume: release close is pending until main holds the merged order's records (${role}); update main or run the close, which records it`,
      control,
    };
  }
  return {
    refusal: `DOTLN_HARNESS_REFUSED: ${intent} is not a legal dispatch in phase ${control.phase}; legal actions: ${legal.join(", ") || "none"}${control.phase === "held" ? "\nThe order's status prints its accept-overrun failedJudgments release command." : ""}`,
  };
}
const record = (
  root: string,
  input: HarnessInput,
  value: Record<string, unknown>,
) => {
  const path = join(harnessStateDirectory(root), `${sessionKey(input)}.jsonl`);
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  if (existsSync(path) && !lstatSync(path).isFile())
    throw new Error("Host observation log is not a regular file");
  appendFileSync(
    path,
    JSON.stringify({
      recordedAt: new Date().toISOString(),
      event: input.hook_event_name,
      ...(input.tool_name ? { tool: input.tool_name } : {}),
      ...(input.agent_id && input.hook_event_name === "PreToolUse"
        ? { workerCall: true }
        : {}),
      // The worker a row belongs to, as a digest: its calls and its stop carry
      // the same one, so a reader tells one worker's rows from another's.
      ...(input.agent_id ? { worker: callDigest(input.agent_id) } : {}),
      // The call a tool row belongs to, as a digest: a call's start rows and
      // end rows carry the same one, so a reader pairs them exactly.
      ...(input.tool_name &&
      typeof input.tool_use_id === "string" &&
      input.tool_use_id
        ? { call: callDigest(input.tool_use_id) }
        : {}),
      ...(input.effort?.level &&
      ["low", "medium", "high", "xhigh", "max"].includes(input.effort.level)
        ? { effort: input.effort.level }
        : {}),
      ...value,
    }) + "\n",
    { mode: 0o600 },
  );
};

const observationPhase = (session: HarnessSession): string =>
  harnessSessionPhase(session);
function hookObservationScope(
  root: string,
  key: string,
  session: HarnessSession,
  now?: string,
  journal?: ReturnType<typeof readJournalRows>,
): ObservationScope {
  const gatesSince =
    session.startedAt ??
    (journal ??
      readJournalRows(join(harnessStateDirectory(root), `${key}.jsonl`)))[0]
      ?.recordedAt ??
    now ??
    new Date().toISOString();
  return {
    sessionKey: key,
    usageKey: session.usageSessionKey ?? key,
    workOrder: session.workOrder ?? null,
    phase: observationPhase(session),
    ...(session.startedAt ? { startedAt: session.startedAt } : {}),
    gatesSince,
  };
}
const observationContext = (session: HarnessSession) => ({
  workOrder: session.workOrder ?? null,
  role: session.role ?? "unknown",
  phase: observationPhase(session),
});
const textDigest = (text: string) =>
  createHash("sha256").update(text).digest("hex");
const nativeText = (content: unknown): string | undefined =>
  typeof content === "string"
    ? content
    : Array.isArray(content) &&
        content.every(
          (part) => part?.type === "text" && typeof part.text === "string",
        )
      ? content.map((part) => part.text).join("\n")
      : undefined;
function terminalTaskNotification(prompt: unknown): boolean {
  if (typeof prompt !== "string" || Buffer.byteLength(prompt) > 65536)
    return false;
  const text = prompt.trim();
  const closing = "</task-notification>";
  if (
    !text.startsWith("<task-notification>") ||
    !text.endsWith(closing) ||
    text.indexOf("<task-notification>", 1) >= 0 ||
    // One closing tag and no more: text that follows a whole notice, with a
    // closing tag of its own after it, is no part of the host's envelope.
    text.indexOf(closing) !== text.length - closing.length
  )
    return false;
  const metadata = text.split("<summary>", 1)[0]!;
  const values = (name: string) => {
    const matches = [
      ...metadata.matchAll(new RegExp(`<${name}>([^<>]+)</${name}>`, "gu")),
    ];
    const tags = [
      ...metadata.matchAll(new RegExp(`</?${name}\\b[^>]*>`, "gu")),
    ];
    return tags.length === 2 * matches.length
      ? matches.map((match) => match[1]!)
      : null;
  };
  const statuses = values("status"),
    tasks = values("task-id"),
    tools = values("tool-use-id");
  if (!statuses || !tasks || !tools) return false;
  const identity = [...tasks, ...tools];
  return (
    statuses.length === 1 &&
    ["completed", "failed", "stopped", "killed"].includes(statuses[0]!) &&
    tasks.length <= 1 &&
    tools.length <= 1 &&
    identity.length > 0 &&
    identity.every(
      (value) => value.length <= 256 && !/[\s<>\p{Cc}]/u.test(value),
    )
  );
}
/**
 * Whether a terminal task notification names a background task of this
 * session's own that the journal has not yet seen end. The host can enqueue
 * its notice with no command mode, and the envelope alone is then no proof
 * of authorship: the operator can type the same form. The journal is: it
 * holds the task's dispatch under the task id or the tool-use id the notice
 * names, as the notice's own reading resolves them, and no end of that task
 * read from before this enqueue. An end with the enqueue's own time is this
 * notice's, journaled from the transcript before the prompt hook ran.
 */
function ownTaskNotice(
  prompt: unknown,
  enqueuedAt: unknown,
  journal: ReturnType<typeof readJournalRows> | undefined,
): boolean {
  if (
    !terminalTaskNotification(prompt) ||
    !journal ||
    typeof enqueuedAt !== "string"
  )
    return false;
  const enqueued = Date.parse(enqueuedAt);
  if (!Number.isFinite(enqueued)) return false;
  const { key } = taskNotice((prompt as string).trim(), (invocation) => {
    // The journal's latest row for an invocation names its task.
    let named: string | undefined;
    for (const row of journal)
      if (row.backgroundTask?.invocationKey === invocation)
        named = row.backgroundTask.key;
    return named;
  });
  return key !== undefined && taskOpenBefore(journal, key, enqueued);
}
/**
 * A background worker's final report as Claude Code hands it back: each
 * block opens with an `agent-message` element naming the worker in its `from`
 * attribute, then the host's frame line under the `[Subagent hand-back]`
 * label, then the report with every line indented by the host, then the
 * closing tag. Several hand-backs may arrive in one prompt. The host queues
 * this in the same prompt mode as the operator's own queued messages, so the
 * envelope decides; a line typed at column zero inside it would break the
 * shape, so nothing written inside a report can pass for the frame.
 */
function agentHandback(prompt: unknown): boolean {
  if (typeof prompt !== "string") return false;
  const lines = prompt.replace(/\r\n/gu, "\n").trim().split("\n");
  let at = 0;
  let blocks = 0;
  while (at < lines.length) {
    if (
      !/^<agent-message from="[^"<>\s]{1,256}">$/u.test(lines[at]!) ||
      !lines[at + 1]?.startsWith("[Subagent hand-back]")
    )
      return false;
    at += 2;
    while (at < lines.length && lines[at] !== "</agent-message>") {
      if (lines[at]!.trim() && !/^[ \t]/u.test(lines[at]!)) return false;
      at++;
    }
    if (at >= lines.length) return false;
    blocks++;
    at++;
    while (at < lines.length && !lines[at]!.trim()) at++;
  }
  return blocks > 0;
}
const interruptText = (text: string | undefined) =>
  text === "[Request interrupted by user]" ||
  text === "[Request interrupted by user for tool use]";
/** A transcript row in which the host recorded the operator's interrupt. */
const interruptRow = (row: Record<string, any>): boolean =>
  row.type === "user" &&
  row.message?.role === "user" &&
  interruptText(nativeText(row.message.content));

function promptRoute(
  input: HarnessInput,
  transcript?: ReturnType<typeof transcriptMessages>,
  journal?: () => ReturnType<typeof readJournalRows> | undefined,
) {
  // UserPromptSubmit has no documented route field. A worker's hand-back is
  // the host's by its envelope whatever the transcript says, because the host
  // queues it as a prompt. Otherwise the latest native message with the same
  // bytes establishes authorship ahead of envelope inference. An enqueue that
  // names no command mode is the host's where the prompt is the notice of a
  // task this session's journal holds. A bounded terminal notification can
  // arrive before its transcript row; other prompts without transcript
  // evidence remain unattributed. No transcript text leaves here.
  if (agentHandback(input.prompt))
    return {
      route: "mid-turn",
      routeSource: "host-agent-handback-envelope",
      attribution: "host",
    };
  const queued = (mode: unknown) =>
    mode === "task-notification" ? "host-task-notification" : "operator";
  try {
    const row = (
      transcript ??
      (input.transcript_path ? transcriptMessages(input.transcript_path) : [])
    ).at(-1);
    if (
      row?.type === "queue-operation" &&
      row.operation === "enqueue" &&
      nativeText(row.content) === input.prompt
    )
      return {
        route: "mid-turn",
        routeSource: "transcript-enqueue",
        // A command mode names who queued the prompt. An enqueue that names
        // none is the host's only where the journal bears its notice out.
        attribution:
          typeof row.commandMode === "string" && row.commandMode.trim()
            ? queued(row.commandMode)
            : ownTaskNotice(input.prompt, row.timestamp, journal?.())
              ? "host-task-notification"
              : "unattributed",
      };
    if (
      row?.type === "attachment" &&
      row.attachment?.type === "queued_command" &&
      nativeText(row.attachment.prompt) === input.prompt
    )
      return {
        route: "mid-turn",
        routeSource: "transcript-queued-command",
        attribution: queued(row.attachment.commandMode),
      };
    if (
      row?.type === "user" &&
      row.message?.role === "user" &&
      !row.isMeta &&
      nativeText(row.message.content) === input.prompt
    )
      return {
        route: interruptText(input.prompt) ? "interrupt" : "turn-prompt",
        routeSource: "transcript-user",
        attribution: "operator",
      };
  } catch {
    // Missing optional metadata never changes prompt admission.
  }
  if (terminalTaskNotification(input.prompt))
    return {
      route: "mid-turn",
      routeSource: "host-task-notification-envelope",
      attribution: "host-task-notification",
    };
  return {
    route: "unknown",
    routeSource: "host-route-unavailable",
    attribution: "unattributed",
  };
}

type PromptCursor = { dev: number; ino: number; position: number };
type PromptReceipt = {
  /** When the phrase of a dispatch was journaled, ahead of its command. */
  phraseAt?: string;
  route?: ReturnType<typeof promptRoute>;
  cursor?: PromptCursor;
  planningStart?: number;
  planningOwner?: boolean;
};
type Submission = {
  enqueue: boolean;
  position: number;
  end: number;
  endsWaitOnly?: boolean;
};

/** A native enqueue and the user row or queued-command attachment that
 * delivers it are one submission. An enqueue can still be awaiting delivery. */
function nativeSubmissions(matches: Submission[]) {
  type NativeSubmission = Pick<Submission, "position" | "end"> & {
    deliveredAt?: number;
    deliveredEnd?: number;
  };
  const submissions: NativeSubmission[] = [];
  const pending: NativeSubmission[] = [];
  let nextDelivery = 0;
  for (const match of matches) {
    const delivery = !match.enqueue && pending[nextDelivery];
    const delivered = { deliveredAt: match.position, deliveredEnd: match.end };
    if (delivery) {
      Object.assign(delivery, delivered);
      nextDelivery++;
      continue;
    }
    if (match.endsWaitOnly) continue;
    const submission = {
      position: match.position,
      end: match.end,
      ...(match.enqueue ? {} : delivered),
    };
    submissions.push(submission);
    if (match.enqueue) pending.push(submission);
  }
  return submissions;
}

/** Each native session hook records its outcome after the typed prompt.
 * The outcome can survive a torn or missing prompt receipt. */
function missingPromptReceipts(rows: ReturnType<typeof readJournalRows>) {
  let missing = 0,
    sawPrompt = false;
  for (const row of rows) {
    if (row.typedEvent === "OperatorMessageObserved") sawPrompt = true;
    if (
      row.event === "UserPromptSubmit" &&
      row.hookTiming?.kind === "session"
    ) {
      if (!sawPrompt) missing++;
      sawPrompt = false;
    }
  }
  return missing;
}

/** A journal row that ends a turn: a session's start, or a Stop the host
 * delivered. A session prune's row under the Stop event ends none. */
const endsJournalTurn = (row: Record<string, any>): boolean =>
  Boolean(
    row.turnReset ||
    (row.event === "Stop" &&
      (row.finished === true || row.hookTiming || row.dispatchStopped)),
  );

function sessionJournal(root: string, input: HarnessInput) {
  const path = join(harnessStateDirectory(root), `${sessionKey(input)}.jsonl`);
  // An intact journal reports no gap, and a torn first row reports one at zero.
  let readableFrom = -1;
  const rows = readJournalRows(path, (rowCount) => {
    readableFrom = rowCount;
  });
  return { path, rows, readableFrom };
}
type SessionJournal = ReturnType<typeof sessionJournal>;

function openJournalPrompt(
  rows: ReturnType<typeof readJournalRows>,
  readableFrom: number,
) {
  for (let at = rows.length - 1; at >= Math.max(0, readableFrom); at--) {
    const row = rows[at]!;
    if (endsJournalTurn(row)) return;
    if (row.typedEvent === "OperatorMessageObserved") return row;
  }
}

/** For matching the journal's digest, an attached image or document adds
 * no typed words. */
function promptWords(content: unknown) {
  if (
    Array.isArray(content) &&
    content.every(
      (part) =>
        part?.type === "text" ||
        part?.type === "image" ||
        part?.type === "document",
    )
  )
    return nativeText(content.filter((part) => part.type === "text"));
  return nativeText(content);
}

/** Tool-result and meta rows are not prompt submissions. */
function submittedText(row: Record<string, any>) {
  let content: unknown;
  if (row.type === "queue-operation" && row.operation === "enqueue")
    content = row.content;
  else if (
    row.type === "attachment" &&
    row.attachment?.type === "queued_command"
  )
    content = row.attachment.prompt;
  else if (row.type === "user" && row.message?.role === "user" && !row.isMeta)
    content = row.message.content;
  return promptWords(content);
}

/** A row that submits a prompt or delivers one, for pairing an enqueue with
 * its delivery. The host marks a user row `isMeta` when it wrote the row
 * itself. Of those rows, only its own continuation delivers a prompt: it
 * queues one when it resumes after an error. A peer's message, a skill body
 * or a reminder in the same words delivers nothing. */
function promptSubmission(row: Record<string, any>) {
  const meta =
    row.type === "user" && row.message?.role === "user" && Boolean(row.isMeta);
  if (meta && row.origin?.kind !== "auto-continuation") return;
  // Claude Code writes a popAll row for each message its operator takes back.
  const takenBack =
    row.type === "queue-operation" && row.operation === "popAll";
  const text = takenBack
    ? promptWords(row.content)
    : meta
      ? promptWords(row.message.content)
      : submittedText(row);
  if (text === undefined) return;
  return {
    text,
    enqueue: row.type === "queue-operation" && !takenBack,
    endsWaitOnly: meta || takenBack,
  };
}

const ownStart = (row: Record<string, any>) =>
  row.event === "PreToolUse" && !row.workerCall;

/** Only an accepted Stop ends delivery for a turn. Its timing row follows
 * the decision. Keep both sides of the boundary so we can distinguish a
 * queued opening from a new prompt without replaying the old turn. */
function messageTurn(
  rows: ReturnType<typeof readJournalRows>,
  end: number,
  floor: number,
) {
  let turn = end;
  while (turn > floor) {
    const row = rows[turn - 1]!;
    if (!endsJournalTurn(row)) {
      turn--;
      continue;
    }
    const endedAt = Date.parse(row.recordedAt);
    if (row.event !== "Stop") return { turn, endedAt };
    let decision = turn - 1;
    while (
      decision > floor &&
      !rows[decision]!.finished &&
      !rows[decision]!.dispatchStopped &&
      rows[decision - 1]!.event === "Stop"
    )
      decision--;
    if (!rows[decision]!.continuationRequested)
      return { turn, endedAt, priorEnd: decision };
    turn = decision;
  }
  return { turn };
}

function promptsDuringWork(
  rows: ReturnType<typeof readJournalRows>,
  from: number,
  end: number,
  opened = false,
) {
  const prompts: { at: number; row: Record<string, any> }[] = [];
  for (let at = from; at < end; at++) {
    const row = rows[at]!;
    if (ownStart(row)) opened = true;
    if (row.typedEvent !== "OperatorMessageObserved") continue;
    if (opened && row.source === "claude-prompt-hook")
      prompts.push({ at, row });
    opened = true;
  }
  return prompts;
}

/** The prompts typed before an accepted Stop that the host could still hold
 * when the next turn began. A turn the queue opened runs no prompt hook for
 * its opening, so the first prompt of a turn can be one typed during its
 * work, and the transcript alone tells. Claude Code delivers a waiting
 * message with an own call's result, so a message outlasts only turns that
 * made no call: read back through those, to the latest turn that made one.
 * A prompt journaled without a transcript cursor, by an older runtime or
 * when its hook could not read the transcript, counts too; the transcript
 * is then read from its start. */
function promptsBeforeStop(
  rows: ReturnType<typeof readJournalRows>,
  end: number | undefined,
  floor: number,
) {
  const prompts: { at: number; row: Record<string, any> }[] = [];
  while (end !== undefined) {
    const { turn, priorEnd } = messageTurn(rows, end, floor);
    prompts.unshift(...promptsDuringWork(rows, turn, end, true));
    if (rows.slice(turn, end).some(ownStart)) break;
    end = priorEnd;
  }
  return prompts;
}

const endsCall = (input: HarnessInput) =>
  ["PostToolUse", "PostToolUseFailure"].includes(input.hook_event_name);

/** Journal order separates prompts typed during this call from those that
 * have already waited for a call. The host can still deliver the former
 * with this result. Repeated words name distinct submissions, even when two
 * prompt hooks ran in the same millisecond. */
function heldOperatorMessages(
  root: string,
  input: HarnessInput,
  { path, rows, readableFrom }: SessionJournal,
  remind: boolean,
) {
  if (
    !endsCall(input) ||
    input.agent_id ||
    !input.tool_use_id ||
    !input.transcript_path ||
    harnessInputHarness(input) !== "claude-code"
  )
    return;
  const call = callDigest(input.tool_use_id);
  const start = rows.findIndex(
    (row) => row.event === "PreToolUse" && row.call === call,
  );
  const floor = Math.max(0, readableFrom);
  const {
    turn,
    priorEnd,
    endedAt = NaN,
  } = messageTurn(rows, rows.length, floor);
  if (start <= turn) return;
  // Claude Code drops its queue when a session ends, though the rows stay.
  let startedAt = NaN;
  for (const row of rows.slice(floor, turn))
    if (row.turnReset) startedAt = Date.parse(row.recordedAt);
  // Results can finish in either order. Keep an earlier start until the
  // journal or the native transcript shows that particular call has ended.
  const sent = new Set<number>();
  const starts = new Map<string, number | null>();
  for (let at = turn; at < rows.length; at++) {
    const row = rows[at]!;
    if (row.typedEvent === "OperatorMessageHandedOver")
      sent.add(row.promptIndex);
    if (!row.call || row.workerCall) continue;
    if (
      row.refusal ||
      row.typedEvent === "HostPermissionDenied" ||
      (row.event !== "PreToolUse" && row.hookTiming?.kind === "observe")
    )
      // A sibling start hook can finish after a refusal. Keep the outcome.
      starts.set(row.call, null);
    else if (at < start && row.event === "PreToolUse" && !starts.has(row.call))
      starts.set(row.call, at);
  }
  const prior = promptsBeforeStop(rows, priorEnd, floor);
  const candidates = promptsDuringWork(
    rows,
    turn,
    start,
    prior.length > 0,
  ).filter(({ at }) => !sent.has(at));
  if (!candidates.length) return;

  const matches = new Map<string, Submission[]>();
  for (const { row } of candidates) matches.set(row.digest, []);
  const texts = new Map<number, string>();
  const messages: string[] = [];
  try {
    // A gap could hide delivery. Stream the file without retaining unrelated
    // transcript rows or copying any prompt text into session state.
    let intact = true,
      gap = -1,
      interruptedAt = NaN,
      deliveredOpening = Infinity;
    // Include the preceding prompt to see an intervening interrupt. A
    // repeated digest needs its earlier submissions for occurrence pairing.
    let first = candidates[0]!.row.transcriptCursor?.position ?? 0;
    let preceding = false,
      worked = false;
    for (let at = candidates[0]!.at - 1; at >= turn; at--) {
      const row = rows[at]!;
      if (ownStart(row)) worked = true;
      if (row.typedEvent !== "OperatorMessageObserved") continue;
      if (!preceding || matches.has(row.digest))
        first = Math.min(first, row.transcriptCursor?.position ?? 0);
      preceding = true;
    }
    // A delivery of an earlier copy can be appended after the first call.
    // Read back for repeats too, even when work has already started.
    const earlier =
      (!preceding && !worked) ||
      prior.some(({ row }) => matches.has(row.digest))
        ? prior
        : [];
    let scanFrom = first;
    const priorDigests = new Set<string>();
    for (const { row } of earlier) {
      scanFrom = Math.min(scanFrom, row.transcriptCursor?.position ?? 0);
      priorDigests.add(row.digest);
    }
    // Claude Code stamps a delivery with the time its message was typed.
    const firstLater = new Map<number, number>();
    for (const row of rows.slice(turn, start))
      if (row.typedEvent === "OperatorMessageObserved" && !row.transcriptCursor)
        firstLater.set(Date.parse(row.recordedAt), Infinity);
    if (firstLater.size && endedAt) firstLater.set(endedAt, Infinity);
    const queued = new Map<string, number[]>();
    transcriptMessages(input.transcript_path, {
      scanFrom,
      wholeRows: true,
      from(file) {
        for (const { row } of [...earlier, ...candidates]) {
          const cursor = row.transcriptCursor;
          if (
            cursor &&
            (cursor.dev !== file.dev ||
              cursor.ino !== file.ino ||
              cursor.position > file.size)
          )
            intact = false;
        }
        return 0;
      },
      unreadable(position, partial) {
        // Claude Code can be writing a row while a hook reads the transcript.
        if (partial) return;
        gap = position;
        interruptedAt = NaN;
        deliveredOpening = Infinity;
        queued.clear();
        for (const group of matches.values()) group.length = 0;
      },
      row(row, position, _terminated, end) {
        for (const [time, found] of firstLater)
          if (found === Infinity && Date.parse(row.timestamp) > time)
            firstLater.set(time, position);
        if (interruptRow(row)) {
          gap = position;
          interruptedAt = Date.parse(row.timestamp);
          deliveredOpening = Infinity;
          return;
        }
        // A permission rule can deny a call without any hook at its end.
        // A tool result closes only the call whose id it carries.
        if (
          row.type === "user" &&
          row.message?.role === "user" &&
          !row.isMeta &&
          Array.isArray(row.message.content)
        )
          for (const part of row.message.content)
            if (
              part?.type === "tool_result" &&
              typeof part.tool_use_id === "string"
            )
              starts.delete(callDigest(part.tool_use_id));
        const submitted = promptSubmission(row);
        if (!submitted?.text) return;
        const { text, enqueue, endsWaitOnly } = submitted;
        if (enqueue && Date.parse(row.timestamp) < startedAt) return;
        const key = textDigest(text);
        if (enqueue && row.commandMode !== "task-notification") {
          const waiting = queued.get(key) ?? [];
          waiting.push(position);
          queued.set(key, waiting);
        } else if (!enqueue && row.promptSource !== "typed") {
          // Claude Code runs no Stop hook when its operator interrupts a turn.
          const enqueued = queued.get(key)?.shift();
          const interrupted = gap >= 0 && !(endedAt > interruptedAt);
          const fromEarlierTurn =
            row.promptSource === "queued" ||
            (enqueued !== undefined &&
              (interrupted ? enqueued < gap : priorDigests.has(key)));
          const inThisTurn =
            interrupted ||
            (priorEnd !== undefined && Date.parse(row.timestamp) > endedAt);
          if (fromEarlierTurn && inThisTurn)
            deliveredOpening = Math.min(deliveredOpening, position);
        }
        const group = matches.get(key);
        if (!group) return;
        group.push({ position, end, enqueue, endsWaitOnly });
        if (end > first && enqueue && row.commandMode !== "task-notification")
          texts.set(position, text);
      },
    });
    if (!intact || !texts.size) return;
    const turnStart = firstLater.get(endedAt) ?? 0;
    let after = turn - 1;
    for (const at of starts.values())
      if (at !== null) after = Math.max(after, at);
    const submissions = new Map<string, ReturnType<typeof nativeSubmissions>>();
    let queuedTurn: boolean | undefined;
    const held = new Map<number, string>();
    let sawOpening = false;
    for (let at = turn; at < start; at++) {
      const row = rows[at]!;
      // A queued delivery can open a turn without running the prompt hook
      // again. Only work since the latest interrupt proves it is underway.
      const sinceInterrupt =
        gap < 0 || Date.parse(row.recordedAt) > interruptedAt;
      if (ownStart(row) && sinceInterrupt) sawOpening = true;
      if (row.typedEvent !== "OperatorMessageObserved") continue;
      const cursor =
        row.transcriptCursor?.position ??
        firstLater.get(Date.parse(row.recordedAt))!;
      if (cursor <= gap) {
        // Claude Code runs a queued command's prompt hook as it opens the turn.
        if (sinceInterrupt) sawOpening = true;
        continue;
      }
      // The first receipt decides whether the queue opened this turn.
      // A later delivery cannot turn a fresh start into a queued opening.
      queuedTurn ??= deliveredOpening < cursor;
      const typedOpening = !sawOpening && !queuedTurn;
      sawOpening = true;
      const history = matches.get(row.digest);
      if (!history) continue;
      let group = submissions.get(row.digest);
      if (!group) {
        // When the queue survived, pair deliveries before discarding old
        // submissions. A fresh start instead cancels earlier enqueues so
        // they cannot take a delivery that belongs to a new message.
        group = queuedTurn
          ? nativeSubmissions(history).filter(
              ({ position }) => position > deliveredOpening,
            )
          : nativeSubmissions(
              history.filter(
                ({ position, end }) => position > gap && end > first,
              ),
            );
        submissions.set(row.digest, group);
      }
      // A typed opening can see its own delivery. With only a journal
      // time, look for that delivery in this turn, since a full scan can
      // include the same words before a Stop. A later scan can miss the
      // evidence for a queued opening, so keep an already handed-over
      // prompt paired with its copy.
      if (typedOpening && !sent.has(at)) {
        const sawDelivery =
          row.routeSource === "transcript-user" ||
          row.routeSource === "transcript-queued-command" ||
          (!row.transcriptCursor &&
            group.some(
              ({ deliveredAt }) =>
                deliveredAt !== undefined &&
                deliveredAt >= turnStart &&
                deliveredAt < cursor,
            ));
        if (sawDelivery) {
          if (group[0]?.deliveredAt !== undefined) group.shift();
          continue;
        }
      }
      // An interrupt cuts off the opening's enqueue but can leave its
      // delivery in this turn. No later receipt owns a copy delivered
      // before its cursor, even if it saw a new enqueue in the same words.
      // Only a hook that read the file and saw no matching submission
      // also rules out pending enqueues before its cursor.
      const needsLaterEnqueue =
        row.transcriptCursor && !row.routeSource?.startsWith("transcript-");
      while (
        group[0] &&
        (needsLaterEnqueue
          ? group[0].end <= cursor
          : group[0].deliveredEnd !== undefined &&
            group[0].deliveredEnd <= cursor)
      )
        group.shift();
      const submission = group.shift();
      if (
        !submission ||
        submission.deliveredAt !== undefined ||
        typedOpening ||
        at <= after
      )
        continue;
      const text = texts.get(submission.position);
      if (text) held.set(at, text);
    }
    if (!held.size) return;
    // Two observers for the same result may have read the same journal.
    // A different result has its own interval and can finish independently.
    const release = claimHookResult(
      root,
      digest(`operator-message:${sessionKey(input)}:${call}`),
    );
    if (!release) return;
    try {
      for (const row of readJournalRows(path).slice(rows.length)) {
        if (endsJournalTurn(row)) return;
        if (row.typedEvent === "OperatorMessageHandedOver")
          sent.add(row.promptIndex);
      }
      for (const { at, row } of candidates) {
        const text = held.get(at);
        if (!text || sent.has(at)) continue;
        record(root, input, {
          typedEvent: "OperatorMessageHandedOver",
          promptIndex: at,
          observedAt: row.recordedAt,
          digest: row.digest,
        });
        messages.push(`${row.recordedAt}\n${text}`);
      }
    } finally {
      release();
    }
  } catch {
    // Missing evidence cannot change the outcome of the tool itself.
  }
  if (!messages.length) return;
  // The host may preview only the beginning of a long context.
  return [
    "DotLn: queued operator input",
    remind
      ? "Answer now in one sentence under 200 characters, then continue unless asked to stop or wait. The host will deliver the same text again later and that copy needs no second answer."
      : "The host will deliver the same text again later.",
    ...messages,
  ].join("\n");
}

function precedingPromptObservation(
  input: HarnessInput,
  journal: ReturnType<typeof readJournalRows>,
  readableFrom: number,
  now: string,
  receipt: PromptReceipt,
) {
  if (
    input.hook_event_name !== "UserPromptSubmit" ||
    !input.session_id ||
    typeof input.prompt !== "string" ||
    !input.transcript_path
  )
    return;
  const previous = openJournalPrompt(journal, readableFrom);
  const occurrences = (digest: string) =>
    journal.filter(
      (row) =>
        row.typedEvent === "OperatorMessageObserved" && row.digest === digest,
    ).length;
  const currentDigest = textDigest(input.prompt);
  const current: Submission[] = [],
    priorMatches: Submission[] = [];
  let cursor: PromptCursor | undefined,
    start: number | undefined,
    gap = -1;
  let transcript: ReturnType<typeof transcriptMessages>;
  try {
    transcript = transcriptMessages(input.transcript_path, {
      from(file) {
        cursor = { dev: file.dev, ino: file.ino, position: file.size };
        const saved = previous?.transcriptCursor;
        if (
          saved?.dev === file.dev &&
          saved.ino === file.ino &&
          Number.isSafeInteger(saved.position) &&
          saved.position >= 0 &&
          saved.position <= file.size
        )
          start = saved.position;
        return previous || readableFrom >= 0 ? (start ?? 0) : Infinity;
      },
      unreadable(position) {
        gap = position;
      },
      row(row, position, _terminated, end) {
        if (interruptRow(row)) gap = position;
        const submitted = promptSubmission(row);
        if (!submitted) return;
        const { text, enqueue, endsWaitOnly } = submitted;
        const submission = { enqueue, endsWaitOnly, position, end };
        if (text === input.prompt) current.push(submission);
        if (
          previous &&
          start === undefined &&
          textDigest(text) === previous.digest
        )
          priorMatches.push(submission);
      },
    });
  } catch {
    return;
  }
  receipt.route = promptRoute(input, transcript, () => journal);
  if (receipt.route.attribution === "operator")
    receipt.planningOwner = planningOwnerRow(
      sessionKey(input),
      transcript.at(-1),
    );
  if (cursor) {
    // An unfinished enqueue, or a delivery seen beyond the last interruption,
    // identifies its native submission. When the only match was already
    // delivered before the interruption, an earlier missing receipt could
    // account for it. In that case this prompt starts at the hook's file extent.
    const matches = nativeSubmissions(current);
    const latest = matches.at(-1);
    const possiblyMissing =
      latest?.deliveredAt !== undefined && latest.deliveredAt <= gap
        ? Math.max(missingPromptReceipts(journal), readableFrom < 0 ? 0 : 1)
        : 0;
    const native =
      matches.length > occurrences(currentDigest) + possiblyMissing
        ? latest
        : undefined;
    receipt.cursor = native ? { ...cursor, position: native.position } : cursor;
    // A mixed-content delivery can already be visible even when the general
    // route is unknown. Include only this submission's own last delivery.
    // The turn cursor can point back to an older enqueue or repetition.
    receipt.planningStart =
      native?.deliveredAt !== undefined &&
      native.deliveredAt === transcript.at(-1)?.position
        ? native.deliveredAt
        : cursor.position;
  }
  if (
    !previous ||
    receipt.route.route === "interrupt" ||
    (receipt.route.route !== "unknown" &&
      receipt.route.attribution !== "operator")
  )
    return { transcript };
  if (gap >= 0) {
    if (start === undefined) {
      // An intact older journal supplies the occurrence number. An earlier torn
      // row can erase that count. Distinct incoming words then let the latest
      // matching submission identify the preceding prompt.
      const matches = nativeSubmissions(priorMatches);
      start = (
        previous.digest === currentDigest || readableFrom < 0
          ? matches[occurrences(previous.digest) - 1]
          : matches.at(-1)
      )?.position;
    }
    if (start === undefined || gap >= start) return { transcript };
  }
  return {
    transcript,
    line: `DotLn: at hook observation time ${now}, this session had no recorded Stop after its preceding prompt.`,
  };
}

// A user-role message can carry a system notice or come from a worker.
// Check these marks for grants in both delivery orders, without changing
// the host's general prompt observations.
function planningOwnerRow(
  session: string,
  row: Record<string, any> | undefined,
) {
  if (
    !row ||
    row.isMeta ||
    row.isSidechain ||
    row.agentId ||
    row.agent_id ||
    (row.sessionId !== undefined &&
      (typeof row.sessionId !== "string" ||
        digest(row.sessionId) !== session)) ||
    (row.promptSource !== undefined &&
      !["typed", "queued"].includes(row.promptSource)) ||
    row.origin?.kind === "task-notification" ||
    row.turnOrigin === "task_notification" ||
    row.turnOrigin === "sdk"
  )
    return false;
  if (row.type === "queue-operation") return row.commandMode === "prompt";
  if (row.type === "attachment")
    return row.attachment?.commandMode === "prompt";
  return row.type === "user" && row.message?.role === "user";
}

// Keep the host's locator in private session scratch. The journal holds
// only its digest, the original file identity and the hook's byte boundary.
function pendingPlanningPrompt(
  root: string,
  input: HarnessInput,
  receipt: PromptReceipt | undefined,
) {
  const path = input.transcript_path;
  if (!path || !isAbsolute(path) || receipt?.planningStart === undefined)
    return;
  try {
    const scratch = ensureHarnessSessionScratch(input.session_id, root);
    if (scratch.advisory) return;
    const key = digest(path);
    writeJson(join(scratch.path, `planning-${key}.json`), path);
    return { key, start: receipt.planningStart };
  } catch {
    // An unavailable locator leaves the prompt unattributed.
    return;
  }
}

/** A batch can deliver earlier queued messages before this one. A different
 * direct submission ends the search. Never cross a damaged record or use a
 * second delivery to overrule the first delivery of these words. */
export function planningPromptDelivery(
  session: string,
  observation: Record<string, any>,
  words: string,
) {
  const { key, start } = observation.pendingPlanningPrompt ?? {};
  const cursor = observation.transcriptCursor;
  if (
    !cursor ||
    !/^[a-f0-9]{64}$/u.test(session) ||
    !/^[a-f0-9]{64}$/u.test(key) ||
    !Number.isSafeInteger(start) ||
    start < 0
  )
    return;
  try {
    const path = readJson<string | null>(
      join(sessionScratchByKey(session), `planning-${key}.json`),
      null,
    );
    if (!path || !isAbsolute(path) || digest(path) !== key) return;
    let queued = observation.routeSource === "transcript-enqueue";
    let decided = false;
    let delivery: string | undefined;
    transcriptMessages(path, {
      scanFrom: start,
      from(file) {
        if (
          file.dev !== cursor.dev ||
          file.ino !== cursor.ino ||
          file.size <= start
        )
          throw new Error("Planning transcript changed or has no delivery");
        return start;
      },
      unreadable() {
        decided = true;
      },
      row(row, _position, terminated) {
        if (decided || !terminated) return;
        const text = submittedText(row);
        if (text === undefined) return;
        if (row.type === "queue-operation") {
          if (text === words) {
            if (row.commandMode && row.commandMode !== "prompt") decided = true;
            else queued = true;
          }
          return;
        }
        if (
          queued &&
          text !== words &&
          (row.promptSource === "queued" || row.type === "attachment")
        )
          return;
        decided = true;
        if (text === words && planningOwnerRow(session, row))
          delivery =
            row.type === "user"
              ? "transcript-user"
              : "transcript-queued-command";
      },
    });
    return delivery;
  } catch {
    // A missing, changed or unreadable transcript supplies no authority.
    return;
  }
}

/** The journal's name for the hook that delivered a prompt. */
const promptSource = (input: HarnessInput) =>
  harnessInputHarness(input) === "copilot-cli"
    ? "copilot-prompt-hook"
    : "claude-prompt-hook";

export function recordOperatorMessage(
  root: string,
  input: HarnessInput,
  source = promptSource(input),
  workerNames: readonly string[] = [],
  receipt?: PromptReceipt,
  // The dispatch's start, where the row opens it (bindDispatchBound).
  opensDispatch?: string,
) {
  if (
    input.hook_event_name !== "UserPromptSubmit" ||
    typeof input.prompt !== "string" ||
    typeof input.session_id !== "string" ||
    !input.session_id
  )
    return;
  const session = readJson(statePath(root, input), initialSession(), true);
  // Constrained metadata, never prompt, input or reason prose: the class is
  // read from the message's form (its prefix or closing question mark), not
  // from what it means.
  const classified = operatorMessageClass(input.prompt, workerNames);
  let dispatchOnly: boolean | undefined;
  if (classified.prefix === "resume:") {
    const line = harnessPromptLine(input.prompt);
    const separator = line.text.indexOf(";");
    // A permitted dispatch can carry direction on this line or the next.
    // Remove the host's closing wrapper, then ask the native prompt reader
    // for the first content line, including in a fenced paste.
    const following = [
      separator < 0 ? "" : line.text.slice(separator + 1),
      ...input.prompt.split(/\r?\n/u).slice(line.index + 1),
    ].filter((part) => !/^\s*<\/pasted_content(?:\s[^<>]*)?>\s*$/u.test(part));
    dispatchOnly =
      harnessPromptIntent(input.prompt, workerNames) === session.intent &&
      harnessPromptLine(following.join("\n")).text === "";
  }
  const route =
    source === "codex-dispatch-phrase"
      ? {
          route: "unknown",
          routeSource: "dispatch-only",
          attribution: "operator",
        }
      : (receipt?.route ??
        promptRoute(input, undefined, () => {
          try {
            return readJournalRows(
              join(harnessStateDirectory(root), `${sessionKey(input)}.jsonl`),
            );
          } catch {
            // A journal that cannot be read establishes no task of its own.
            return undefined;
          }
        }));
  const planningBoundary =
    session.boundDispatch?.planning &&
    !input.agent_id &&
    !input.agent_type &&
    receipt?.planningOwner !== false
      ? session.boundDispatch.phaseBoundary
      : undefined;
  record(root, input, {
    typedEvent: "OperatorMessageObserved",
    planningBoundary,
    pendingPlanningPrompt:
      planningBoundary &&
      source === "claude-prompt-hook" &&
      route.attribution === "unattributed"
        ? pendingPlanningPrompt(root, input, receipt)
        : undefined,
    ...(receipt?.cursor ? { transcriptCursor: receipt.cursor } : {}),
    ...observationContext(session),
    // The host's own notification and a worker's hand-back are journaled
    // under their own sources, which the intervention count leaves out and
    // a recorded rule cannot cite.
    source:
      route.attribution === "host-task-notification"
        ? "host-task-notification"
        : route.routeSource === "host-agent-handback-envelope"
          ? "host-agent-handback"
          : source,
    ...route,
    ...classified,
    ...(dispatchOnly === undefined ? {} : { dispatchOnly }),
    digest: textDigest(input.prompt),
    bytes: Buffer.byteLength(input.prompt),
    ...(receipt?.phraseAt ? { phraseAt: receipt.phraseAt } : {}),
    ...(opensDispatch ? { opensDispatch } : {}),
  });
}

/** The operator's messages since the dispatch, each by its place in the
 * journal, its time and its class. The opening phrase belongs to the
 * dispatch. Attached direction and a later rebriefing belong to the
 * operator. A command entry has no opening prompt. The fold uses message
 * metadata without reading operator prose. */
function operatorMessagesSinceDispatch(
  rows: ReturnType<typeof readJournalRows>,
  session: HarnessSession,
  since: string | undefined,
): {
  readonly at: number;
  readonly recordedAt: unknown;
  readonly class: any;
}[] {
  if (!session.expectedEvent || !session.workOrder) return [];
  const messages = [];
  let openingPrompt = true;
  for (const [at, row] of rows.entries()) {
    if (since && row.recordedAt < since) continue;
    if (
      (row.dispatch?.recorded && row.event !== "UserPromptSubmit") ||
      row.source === "explicit-session-entry" ||
      row.source === "actor-attested-upgrade-authorship"
    ) {
      openingPrompt = false;
      continue;
    }
    if (
      row.typedEvent !== "OperatorMessageObserved" ||
      row.source === "host-task-notification" ||
      row.source === "host-agent-handback" ||
      row.workOrder !== session.workOrder ||
      row.phase !== observationPhase(session)
    )
      continue;
    // Before dispatchOnly was recorded, an exact bare phrase can still be
    // established by its digest. Preserve the recorded class on ambiguity.
    if (
      row.source !== "codex-dispatch-phrase" &&
      !(
        openingPrompt &&
        row.prefix === "resume:" &&
        (row.dispatchOnly ?? row.digest === textDigest(session.intent ?? ""))
      )
    )
      messages.push({ at, recordedAt: row.recordedAt, class: row.class });
    openingPrompt = false;
  }
  return messages;
}
/** The classes of a message that asks for no stop: a question, and a message
 * the operator marked as changing no work. */
const conversationalClasses: ReadonlySet<string> = new Set([
  "question",
  "other step",
]);
/**
 * Whether the session's journal holds the whole of the dispatch: the rows it
 * can read run unbroken to the journal's end from a row written before the
 * dispatch began, or from the row that opened it, the first the hook that
 * began the dispatch wrote, which records its start (bindDispatchBound). A
 * journal that is missing or empty holds neither, and neither does one whose
 * earlier rows are gone and which a later hook began again: a later hook
 * opens no dispatch, and a binding that keeps an earlier start marks no row.
 * A row that cannot be parsed since that row breaks the run. Where the
 * journal does not hold the whole dispatch, what it lacks may be a message of
 * the operator's or the dispatch's earlier request to go on.
 */
function journalHoldsDispatch(
  rows: ReturnType<typeof readJournalRows>,
  readableFrom: number,
  since: string | undefined,
): boolean {
  return (
    since !== undefined &&
    rows
      .slice(Math.max(0, readableFrom))
      .some((row) => row.recordedAt < since || row.opensDispatch === since)
  );
}
/**
 * What the operator wrote in the turn that is ending, read from the class of
 * each message and never from its words. The turn began after the latest of
 * the dispatch, the journal's last row that ends a turn and the last
 * interrupt the transcript holds; a transcript that cannot be read leaves the
 * first two to decide, which can only add messages of the operator's. Null
 * where the operator wrote nothing in it. Where each message is a question or
 * one marked as changing no work, the class of the last; otherwise the class
 * of the last that is neither, whatever followed it, so that a question after
 * a stop does not undo the stop. "unknown" where the journal does not hold the
 * whole dispatch, which no reading of its rows can make up for.
 */
function operatorClassInTurn(
  rows: ReturnType<typeof readJournalRows>,
  readableFrom: number,
  session: HarnessSession,
  since: string | undefined,
  messages: ReturnType<typeof operatorMessagesSinceDispatch>,
  interruptedAt: () => string | undefined,
): string | null {
  if (!session.expectedEvent || !session.workOrder) return null;
  if (!journalHoldsDispatch(rows, readableFrom, since)) return "unknown";
  let ended = -1;
  for (let at = rows.length - 1; at >= 0 && ended < 0; at--)
    if (endsJournalTurn(rows[at]!)) ended = at;
  let inTurn = messages.filter((message) => message.at > ended);
  if (inTurn.length) {
    const interrupted = Date.parse(interruptedAt() ?? "");
    if (Number.isFinite(interrupted))
      inTurn = inTurn.filter(
        (message) => !(Date.parse(String(message.recordedAt)) < interrupted),
      );
  }
  let decisive: string | null = null;
  for (const message of inTurn) {
    const kind =
      typeof message.class === "string" ? message.class : "unclassified";
    if (
      decisive === null ||
      !conversationalClasses.has(kind) ||
      conversationalClasses.has(decisive)
    )
      decisive = kind;
  }
  return decisive;
}
/** When the session's own transcript last recorded an interrupt of the
 * operator's, where it can be read. */
function lastInterruptAt(
  root: string,
  input: HarnessInput,
  scope: ObservationScope,
): string | undefined {
  if (!input.transcript_path) return undefined;
  try {
    const rows = transcriptMessages(
      sessionTranscript(root, {
        sessionKey: scope.usageKey ?? scope.sessionKey,
        transcriptPath: input.transcript_path,
      }),
    );
    for (let at = rows.length - 1; at >= 0; at--) {
      const row = rows[at]!;
      if (interruptRow(row) && Number.isFinite(Date.parse(row.timestamp)))
        return row.timestamp;
    }
  } catch {
    // A transcript that cannot be read leaves the journal's rows to decide.
  }
  return undefined;
}

/** Codex exposes dispatches here, not a prompt hook or mid-turn inbox. */
export function recordCodexDispatch(
  root: string,
  sessionId: string,
  action: string,
  workOrder?: string,
) {
  const phrase = (
    {
      next: "next",
      fix: "fix",
      verify: "verify",
      "final-review": "final review",
      "release-close": "release close",
    } as Record<string, string>
  )[action];
  if (!phrase) return;
  const input: HarnessInput = {
    cwd: root,
    session_id: sessionId,
    hook_event_name: "UserPromptSubmit",
    prompt: `resume: ${phrase}`,
  };
  const session = readJson(statePath(root, input), initialSession(), true);
  session.intent = `resume: ${phrase}`;
  const selected = harnessControl(root, workOrder);
  const role =
    action === "next" || action === "fix"
      ? "executor"
      : action === "verify"
        ? "verifier"
        : action === "final-review"
          ? "reviewer"
          : "release-close";
  const opened = bindDispatchBound(
    root,
    session,
    role,
    session.intent,
    selected.workOrder,
  );
  session.role = role;
  if (selected.workOrder) session.workOrder = selected.workOrder;
  // Each dispatch starts its own phase, as the Claude prompt path records it:
  // a session that verified and then repairs awaits the repair's completion,
  // counted from the repair's dispatch, not the verification's.
  const expected = (
    {
      next: "ImplementationReady",
      fix: "RepairCompleted",
      verify: "VerificationCompleted",
      "final-review": "FinalReviewCompleted",
    } as Record<string, string>
  )[action];
  if (expected && !["closed", "withdrawn"].includes(selected.phase))
    session.expectedEvent = expected;
  else delete session.expectedEvent;
  // The embedded Codex continuation adapter reads the default physical log.
  // Keep its cursor in that store; the phase bound names the configured request.
  session.startingEventCount = localEvents(root, selected.workOrder).length;
  // A checkout with no commit yet has no revision to start from.
  const head = git(
    root,
    ["rev-parse", "--verify", "--quiet", "HEAD"],
    true,
  ).trim();
  if (head) session.startingRevision = head;
  else delete session.startingRevision;
  writeJson(statePath(root, input), session);
  const advisory = dispatchBindingAdvisory(session);
  if (advisory) process.stderr.write(`${advisory}\n`);
  recordOperatorMessage(
    root,
    input,
    "codex-dispatch-phrase",
    [],
    undefined,
    opened,
  );
}

// Same byte spelling as scripts/lib/git.mjs shellQuote, which prints the helper.
const shellWord = (value: string) => `'${value.replaceAll("'", `'\\''`)}'`;
function releaseCloseAdmission(
  root: string,
  input: HarnessInput,
  session: HarnessSession,
): { response?: Record<string, unknown>; advisory?: string } | null {
  const dispatch = session.releaseCloseDispatch;
  if (
    input.tool_name !== "Bash" ||
    harnessInputHarness(input) !== "claude-code"
  )
    return null;
  const command = input.tool_input?.command;
  if (typeof command !== "string") return null;
  const prefix = `${shellWord(process.execPath)} ${shellWord(join(root, "scripts/release.mjs"))} close `;
  if (!command.startsWith(prefix)) return null;
  const requested = /^WO-\d{3}(?= )/.exec(command.slice(prefix.length))?.[0];
  if (!requested) return null;
  const missing = (fact: string) => ({
    advisory: `Release-close admission withheld: ${fact}; host permissions decide.`,
  });
  // A pending dispatch with none recorded is the operator's phrase typed while
  // main lacked the merged order's records: the helper it admits fast-forwards
  // main, judges the order at origin's main and records the dispatch itself.
  // A recorded dispatch keeps admission to its own order (WO-178): the hook
  // cannot tell the merged order from another without the network, so another
  // order's helper goes to host permissions, and its close still records that
  // order's dispatch from the pending phrase after its fast-forward
  // (WO-258-D028).
  const pending =
    session.pendingReleaseClose && !dispatch ? requested : undefined;
  if (!pending && (!dispatch || !/^WO-\d{3}$/.test(dispatch.workOrder)))
    return missing("recorded release-close dispatch missing");
  if (!pending && dispatch!.workOrder !== requested)
    return missing(
      session.pendingReleaseClose
        ? `recorded release-close dispatch names ${dispatch!.workOrder}, not ${requested}; if ${requested} is the order you merged, its close records that dispatch from the pending phrase after its fast-forward`
        : "recorded release-close dispatch names a different order",
    );
  if (session.correction)
    return missing("typed correction freezes destructive effects");
  const order = pending ?? dispatch!.workOrder;
  const helper = `${prefix}${order}`;
  // A target's merged change named by its commit closes the command, as the
  // close's own refusal prints it: one id of seven to sixty-four lower-case
  // hexadecimal digits and nothing after it. The helper judges the commit.
  const named = / --merged-as [0-9a-f]{7,64}$/u.exec(command)?.[0] ?? "";
  const spelled = named ? command.slice(0, -named.length) : command;
  let exact =
    spelled === `${helper} --publish` || spelled === `${helper} --dry-run`;
  // Material paths are one canonical single-quoted shell word, no expansions,
  // operators or extra flags. The helper itself validates the disposition.
  if (!exact && spelled.startsWith(`${helper} --publish --material `)) {
    const rest = spelled.slice(`${helper} --publish`.length);
    exact =
      /^(?: --material '(?:[^'\r\n\u0000]|'\\'')+=(?:disposable|preserve)')+$/.test(
        rest,
      );
  }
  if (!exact) {
    const suffix = command.slice(helper.length);
    // Classify only the diagnostic. The exact admission grammar above stays
    // authoritative; quoted path characters are not shell operators.
    const unquoted = suffix.replace(
      /'(?:[^']|'\\'')*'|"(?:\\.|[^"\\])*"|\\[\s\S]/gu,
      "",
    );
    // Consume only complete canonical publish material arguments before
    // classifying the remainder. A later extra flag is not a quoting error.
    const remainder = suffix.startsWith(" --publish")
      ? suffix
          .slice(" --publish".length)
          .replace(
            /^(?: --material '(?:[^'\r\n\u0000]|'\\'')+=(?:disposable|preserve)')+/u,
            "",
          )
      : suffix;
    const mismatch = /[;&|<>\r\n]/u.test(unquoted)
      ? "shell operator or redirect"
      : suffix.startsWith(" --dry-run") &&
          /(?:^|\s)--material(?:\s|$)/u.test(suffix)
        ? "material arguments require --publish"
        : /(?:^|\s)--material(?:\s|$)/u.test(remainder)
          ? "non-canonical material flag quoting or value"
          : "extra or non-canonical words or whitespace after the helper";
    return missing(
      `byte-exact helper spelling missing (${mismatch}); expected ${helper} --publish OR ${helper} --dry-run; material arguments use --publish --material '<path>=disposable|preserve'; a target's merged commit follows last as --merged-as <commit id>`,
    );
  }
  try {
    const main = git(root, ["worktree", "list", "--porcelain"])
      .split("\n\n")
      .find((row) => row.split("\n").includes("branch refs/heads/main"))
      ?.split("\n")[0]
      ?.replace(/^worktree /, "");
    if (!main) return missing("main checkout fact unavailable");
    if (
      !main ||
      realpathSync(main) !== realpathSync(root) ||
      realpathSync(input.cwd) !== realpathSync(root)
    )
      return missing("cwd is not the main checkout root");
    const toolCwd = input.tool_input?.cwd ?? input.tool_input?.workdir;
    if (
      toolCwd !== undefined &&
      (typeof toolCwd !== "string" ||
        realpathSync(resolve(root, toolCwd)) !== realpathSync(root))
    )
      return missing("tool cwd is not the main checkout root");
    if (pending)
      return {
        response: {
          hookSpecificOutput: {
            hookEventName: "PreToolUse",
            permissionDecision: "allow",
            permissionDecisionReason: `DotLn's first admission: exact release-close helper; pending release-close dispatch (the phrase was typed in main while its status lacked the merged order's records), which the helper records for ${pending} after its fast-forward; cwd is main. Host deny and ask rules still apply.`,
          },
        },
      };
    const control = harnessControl(root);
    if (
      control.workOrder !== dispatch!.workOrder ||
      !control.legalNextActions?.includes("release-close")
    )
      return missing(
        "canonical release-close is not legal for the dispatched order",
      );
    return {
      response: {
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "allow",
          permissionDecisionReason: `DotLn's first admission: exact release-close helper; recorded release-close dispatch for ${dispatch!.workOrder}; cwd is main; canonical release-close is legal. Host deny and ask rules still apply.`,
        },
      },
    };
  } catch (error) {
    return missing(
      `main/cwd or canonical status fact unreadable (${error instanceof Error ? error.message : String(error)})`,
    );
  }
}
// The registered-target admission: a registered repository's own publication
// commands for the dispatched order's recorded target worktree. Trust comes
// from main's committed registration and operator grant; the lifecycle phase
// says which form is legal. Nothing here names a repository the registration
// does not, and a command outside every clause gets no admission.
interface RegisteredTargetEntry {
  readonly target: string;
  readonly launchpad: string;
  readonly clone: string;
  readonly branch: string;
  readonly baseBranch: string;
  readonly repositoryId: string;
  readonly workOrderId: string;
  /** The forge identity of the clone's origin when the worktree started. */
  readonly origin?: string | null;
}
type RegisteredTargetCommand =
  | {
      kind: "push";
      path?: string;
      branch: string;
      lease?: { branch: string; head: string };
    }
  | {
      kind: "pr-create";
      draft: boolean;
      repo?: string;
      head?: string;
      base?: string;
      bodyFile?: string;
    }
  | {
      kind: "pr-ready" | "pr-edit" | "pr-view";
      repo?: string;
      selector?: string;
      base?: string;
      bodyFile?: string;
    }
  | { kind: "helper"; workOrder: string; draft?: boolean; branch?: string };
/** Split one plain command into words: single and double quotes group, no
 * expansion, operator or redirect is admitted, and anything else is `null`.
 * The shell reader splits the words. The command is plain where its text is
 * its own words and the blanks between them, so a separator, a redirection,
 * a here-document, a comment or a substitution leaves text outside them; no
 * backslash or `!` stands outside single quotes; no word holds a
 * continuation or a $'...' quote, either of which makes its text differ from
 * what it wrote by more than its quotes; and nothing the shell might expand
 * stands outside quotes, nor a `$` inside double quotes. With `limit`, the
 * words up to the limit are judged when a blank follows the last of them,
 * whatever comes after. */
function plainShellWords(command: string, limit = Infinity): string[] | null {
  const reading = readShellText(command);
  if (!reading) return null;
  // The command's own words: a substitution's words and a script's that a
  // shell or eval runs belong to other commands.
  const words = reading.words.filter(
    (word) => word.command === 0 && word.scope === "",
  );
  const last = words[limit - 1];
  if (last && last.end < command.length)
    return /[ \t]/.test(command[last.end]!)
      ? plainShellWords(command.slice(0, last.end))
      : null;
  if (reading.unmatchedQuotes.length) return null;
  let at = 0;
  for (const word of words) {
    const quotes = word.bare.split("\u0000").length - 1;
    if (
      !/^[ \t]*$/.test(command.slice(at, word.start)) ||
      word.raw.length !== word.text.length + 2 * quotes ||
      /[;&|<>()`$\\*?[\]{}~#!\n\r]/.test(word.bare) ||
      word.text.includes("$")
    )
      return null;
    at = word.end;
  }
  if (!/^[ \t]*$/.test(command.slice(at)) || /[\\!]/.test(reading.plain))
    return null;
  const plain = words.map((word) => writtenText(word.text));
  return plain.length && !plain[0]!.includes("=") ? plain : null;
}
/** Keep the helper's original span, including quoted flags. The rest must
 * account for every character. Never drop a conditional predecessor, an
 * expansion, an input redirect, a substitution or another piece of work. */
function alteredHelper(command: string, root: string) {
  const read = readShellText(command);
  if (
    !read ||
    read.incomplete ||
    read.syntaxFaults.length ||
    read.background ||
    read.comments.length ||
    read.heredocs.length ||
    read.arithmetic.length ||
    read.words.some((w) => w.scope || w.text.includes("\0"))
  )
    return null;
  const words = read.words;
  const start = words.findIndex((word, i) => {
    if (
      word.position !== "head" ||
      !["node", process.execPath].includes(writtenText(word.text))
    )
      return false;
    const script =
      /(?:^|\/)scripts\/(worktree|release|refute-plan|launchpad)\.mjs$/u.exec(
        words[i + 1]?.text ?? "",
      )?.[1];
    const operation = words[i + 2]?.text;
    if (script === "launchpad")
      return operation === "update" && words[i + 3]?.text === "--publish";
    return (
      !!script && operation === (script === "release" ? "close" : "publish")
    );
  });
  if (start < 0) return null;
  const head = words[start]!;
  let at = start + 1;
  while (
    words[at]?.position === "argument" &&
    words[at]?.command === head.command
  )
    at++;
  const end = words[at - 1]!.end;
  const bare = command.slice(head.start, end);
  const argv = plainShellWords(bare);
  if (
    !argv ||
    (start === 0 && at === words.length && !command.slice(end).trim())
  )
    return null;
  const before = command.slice(0, head.start).trim();
  const after = command.slice(end).trim();
  let safe = !before;
  if (
    start === 2 &&
    words[0]?.raw === "cd" &&
    words[1]?.position === "argument" &&
    /^\s*&&\s*$/u.test(command.slice(words[1].end, head.start))
  ) {
    const cd = plainShellWords(command.slice(0, words[1].end));
    safe = false;
    const dir = cd?.[1];
    if (dir && !dir.startsWith("-") && resolve(root, dir) === root) {
      try {
        const physical = realpathSync.native(
          dir.startsWith("/") ? dir : `${root}/${dir}`,
        );
        safe = physical === realpathSync(root);
      } catch {
        // A failed cd would have skipped the helper.
      }
    }
  }
  // Give a redirect or printer argument a dummy command head so the same
  // plain-word check applies. Only the printed exit status ($?) is allowed
  // to expand. The substitution is for validation, never execution.
  let previous = end;
  let printing = false;
  for (const word of words.slice(at)) {
    const gap = command.slice(previous, word.start);
    if (word.position === "redirect") {
      safe &&=
        /^[ \t]*(?:\d*>>?|&>|\d*>&)[ \t]*$/u.test(gap) &&
        !!plainShellWords("out " + word.raw);
    } else if (word.position === "head") {
      printing = true;
      safe &&=
        /^[ \t]*(?:[|;]|&&)[ \t]*$/u.test(gap) &&
        ["echo", "cat", "head", "tail", "cut"].includes(word.raw);
    } else {
      safe &&=
        printing &&
        word.position === "argument" &&
        /^[ \t]+$/u.test(gap) &&
        !!plainShellWords("print " + word.raw.replaceAll("$?", "0"));
    }
    previous = word.end;
  }
  safe &&= !command.slice(previous).trim() && !!(before || after);
  return {
    bare,
    argv,
    safe,
    prefixed: !!before && !/[;&|]/u.test(before),
    dropped: [before, after].filter(Boolean).join(" and "),
  };
}

/** The emitted rules admit only these three prefixes. A registered target
 * and a release close still have to pass their own full admission. */
function alteredPublication(
  root: string,
  input: HarnessInput,
  session: HarnessSession,
) {
  const command = input.tool_input?.command;
  if (
    input.tool_name !== "Bash" ||
    typeof command !== "string" ||
    harnessInputHarness(input) !== "claude-code" ||
    !/\b(?:publish|close)\b/u.test(command)
  )
    return null;
  const helper = alteredHelper(command, root);
  if (!helper) return null;
  const { bare, argv, dropped } = helper;
  const updatedInput = { ...input.tool_input, command: bare };
  const plain = { ...input, tool_input: updatedInput };
  let reason: string | undefined;
  let journal: Record<string, unknown> = {};
  const admitted = () => {
    if (
      !helper.safe ||
      session.correction ||
      emittedDenyMatches(root, bare, argv) ||
      realpathSync(input.cwd) !== realpathSync(root)
    )
      return false;
    for (const dir of [input.tool_input?.cwd, input.tool_input?.workdir])
      if (
        dir !== undefined &&
        (typeof dir !== "string" ||
          realpathSync(resolve(root, dir)) !== realpathSync(root))
      )
        return false;
    if (argv[2] === "close") {
      const close = releaseCloseAdmission(root, plain, session);
      reason = close?.advisory;
      journal = {
        releaseCloseAdmission:
          session.releaseCloseDispatch?.workOrder ?? "pending",
      };
      return !!close?.response;
    }
    if (argv[2] === "publish" && /\/worktree\.mjs$/u.test(argv[1] ?? "")) {
      const id = argv[3];
      if (
        !id ||
        !/^WO-\d{3}$/u.test(id) ||
        (session.workOrder && session.workOrder !== id)
      )
        return false;
      const control = harnessControl(root);
      if (control.workOrder !== id) return false;
      if (
        argv[4] === "--target-worktree" ||
        (control.repositoryId &&
          argv[4] !== "--title" &&
          argv[4] !== "--body-file")
      ) {
        const target = registeredTargetAdmission(root, plain, session);
        reason = target?.advisory;
        journal = { registeredTargetAdmission: target?.journal };
        return !!target?.response;
      }
      if (
        session.workOrder !== id ||
        control.phase !== "closed" ||
        control.latestVerdict !== "pass"
      )
        return false;
      // The request-file target route has its own authority. It never
      // inherits admission from a reviewed launchpad branch.
      if (
        argv.length !== 4 &&
        !(
          argv.length === 8 &&
          argv[4] !== argv[6] &&
          [argv[4], argv[6]].every(
            (flag) => flag === "--title" || flag === "--body-file",
          ) &&
          argv[5] &&
          argv[7]
        )
      )
        return false;
    }
    const prefix = Object.values(PUBLISH_HELPERS).find(
      (p) => bare === p || bare.startsWith(p + " "),
    );
    if (!prefix) return false;
    const settings = readJson<{ permissions?: { allow?: string[] } }>(
      join(root, ".claude/settings.json"),
      {},
    );
    if (!settings.permissions?.allow?.includes(`Bash(${prefix} *)`))
      return false;
    if (prefix === PUBLISH_HELPERS.order) return true;
    const branch = git(root, ["symbolic-ref", "--short", "HEAD"]).trim();
    return prefix === PUBLISH_HELPERS.planning
      ? /^planning\/\d{4}-\d{2}-\d{2}-[a-z][a-z0-9-]*$/u.test(branch)
      : /^chore\/[a-z0-9][a-z0-9._-]*$/u.test(branch);
  };
  try {
    if (admitted()) {
      record(root, input, { publicationCommand: "updated", ...journal });
      return {
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "allow",
          permissionDecisionReason:
            "The plain publication helper passed its admission. Host deny and ask rules still apply.",
          updatedInput,
          additionalContext: `DotLn removed ${dropped} from the publication command.`,
        },
      };
    }
  } catch {
    // Missing checkout or control facts confer no permission.
  }
  // A relative close or an unsupported pipeline can miss the exact
  // admission entirely. Keep both spellings for the recorded dispatch.
  const dispatched = session.releaseCloseDispatch?.workOrder;
  if (
    !reason &&
    dispatched &&
    argv[2] === "close" &&
    resolve(root, argv[1]!) === join(root, "scripts/release.mjs")
  ) {
    const exact = `${shellWord(process.execPath)} ${shellWord(join(root, "scripts/release.mjs"))} close ${dispatched}`;
    const syntax = helper.prefixed
      ? "extra or non-canonical words or whitespace before the helper"
      : "shell operator or redirect";
    reason = `Release-close admission withheld: byte-exact helper spelling missing (${syntax}); expected ${exact} --publish OR ${exact} --dry-run`;
    if (
      argv[3] === dispatched &&
      argv.length === 5 &&
      (argv[4] === "--publish" || argv[4] === "--dry-run")
    )
      return { reason, bare: `${exact} ${argv[4]}` };
  }
  return { reason, bare };
}
const BRANCH_NAME = /^[A-Za-z0-9][A-Za-z0-9._/-]*$/;
const COMMIT_SHA = /^[0-9a-f]{40}$/;
/** A literal gh command's parts. The registered target's admission and the
 * repository judgment both read gh's words through this. */
function ghCommand(words: readonly string[]) {
  return words[0] === "gh"
    ? { group: words[1], verb: words[2], rest: words.slice(3) }
    : null;
}
function registeredTargetCommand(
  words: readonly string[],
  root: string,
): RegisteredTargetCommand | null {
  const [first] = words;
  if (first === "git") {
    let at = 1;
    let path: string | undefined;
    if (words[at] === "-C") {
      path = words[at + 1];
      if (!path) return null;
      at += 2;
    }
    if (words[at] !== "push") return null;
    at += 1;
    let lease: { branch: string; head: string } | undefined;
    while (at < words.length && words[at]!.startsWith("-")) {
      const flag = words[at]!;
      if (flag === "-u" || flag === "--set-upstream") {
        at += 1;
        continue;
      }
      const withLease = /^--force-with-lease=([^:]+):([0-9a-f]{40})$/.exec(
        flag,
      );
      if (!withLease || lease) return null;
      lease = { branch: withLease[1]!, head: withLease[2]! };
      at += 1;
    }
    const [remote, branch, extra] = words.slice(at);
    if (remote !== "origin" || !branch || extra !== undefined) return null;
    if (!BRANCH_NAME.test(branch) || (lease && lease.branch !== branch))
      return null;
    return {
      kind: "push",
      ...(path ? { path } : {}),
      branch,
      ...(lease ? { lease } : {}),
    };
  }
  const gh = ghCommand(words);
  if (gh) {
    if (gh.group !== "pr") return null;
    const { verb, rest } = gh;
    if (!["create", "ready", "edit", "view"].includes(verb ?? "")) return null;
    const valued = new Set([
      "--repo",
      "-R",
      "--head",
      "--base",
      "--title",
      "--body",
      "--body-file",
      "--json",
    ]);
    let repo: string | undefined;
    let head: string | undefined;
    let base: string | undefined;
    let bodyFile: string | undefined;
    let selector: string | undefined;
    let draft = false;
    for (let at = 0; at < rest.length; at += 1) {
      const word = rest[at]!;
      if (word === "--draft" && verb === "create") {
        draft = true;
        continue;
      }
      if (valued.has(word)) {
        const value = rest[at + 1];
        if (value === undefined) return null;
        if (word === "--repo" || word === "-R") repo = value;
        if (word === "--head") head = value;
        if (word === "--base") base = value;
        if (word === "--body-file") bodyFile = value;
        at += 1;
        continue;
      }
      if (word.startsWith("-")) return null;
      // One pull-request selector for ready, edit and view; create takes none.
      if (verb === "create" || selector !== undefined) return null;
      selector = word;
    }
    if (verb === "create")
      return {
        kind: "pr-create",
        draft,
        ...(repo ? { repo } : {}),
        ...(head ? { head } : {}),
        ...(base ? { base } : {}),
        ...(bodyFile ? { bodyFile } : {}),
      };
    return {
      kind: `pr-${verb}` as "pr-ready" | "pr-edit" | "pr-view",
      ...(repo ? { repo } : {}),
      ...(selector !== undefined ? { selector } : {}),
      ...(base ? { base } : {}),
      ...(bodyFile ? { bodyFile } : {}),
    };
  }
  // The lifecycle's own helper, spelled from the launchpad root.
  let rest: readonly string[];
  if (first === "npm") {
    if (words[1] !== "run" || words[2] !== "worktree" || words[3] !== "--")
      return null;
    rest = words.slice(4);
  } else {
    // Only the bare `node` the PATH resolves or the hook's own executable
    // spells the helper; a path to another executable admits nothing.
    const script = words[1];
    if (
      !script ||
      (first !== process.execPath && first !== "node") ||
      resolve(root, script) !== join(root, "scripts/worktree.mjs")
    )
      return null;
    rest = words.slice(2);
  }
  if (rest[0] !== "publish") return null;
  const workOrder = rest[1];
  if (!workOrder || !/^WO-\d{3}$/.test(workOrder)) return null;
  if (
    rest.at(-2) === "--confirm-terms" &&
    /^sha256:[0-9a-f]{64}$/u.test(rest.at(-1)!)
  )
    rest = rest.slice(0, -2);
  if (rest.length === 2) return { kind: "helper", workOrder };
  if (rest[2] !== "--target-worktree") return null;
  let draft = false;
  let branch: string | undefined;
  for (let at = 3; at < rest.length; at += 1) {
    const word = rest[at]!;
    if (word === "--draft") {
      draft = true;
      continue;
    }
    if (!["--branch", "--title", "--body-file"].includes(word)) return null;
    const value = rest[at + 1];
    if (value === undefined) return null;
    if (word === "--branch") branch = value;
    at += 1;
  }
  return { kind: "helper", workOrder, draft, ...(branch ? { branch } : {}) };
}
/** host/owner/repo of a GitHub remote, as the publish helpers parse it. */
function gitHubIdentity(remote: string): string | null {
  let host: string;
  let pathname: string;
  const scp = /^(?:([^@/:]+)@)?([^/:]+):(.+)$/.exec(remote);
  if (scp && !remote.includes("://")) {
    if (scp[1] && scp[1] !== "git") return null;
    host = scp[2]!.toLowerCase();
    pathname = scp[3]!;
  } else {
    try {
      const parsed = new URL(remote);
      if (
        !["https:", "ssh:"].includes(parsed.protocol) ||
        parsed.port ||
        parsed.password ||
        parsed.search ||
        parsed.hash ||
        (parsed.protocol === "https:" && parsed.username) ||
        (parsed.protocol === "ssh:" &&
          parsed.username &&
          parsed.username !== "git")
      )
        return null;
      host = parsed.hostname.toLowerCase();
      pathname = parsed.pathname.replace(/^\//, "");
    } catch {
      return null;
    }
  }
  const parts = pathname.replace(/\.git$/, "").split("/");
  if (
    !/^[A-Za-z0-9.-]+$/.test(host) ||
    parts.length !== 2 ||
    parts.some((part) => !/^[A-Za-z0-9_.-]+$/.test(part))
  )
    return null;
  return `${host}/${parts[0]}/${parts[1]}`.toLowerCase();
}
/** A remote's host under the one name its spelling establishes. Case, a trailing
 * dot and a leading www. aside, a name under github.com is github.com and a name
 * under a ghe.com tenant is that tenant, as gh reads them. An alias exists only
 * over SSH, where one spelled from github.com with a hyphen or underscore and no
 * further dot, such as github.com-work, which public DNS cannot serve, is
 * github.com; an HTTPS host is a server. Every other name is its own server, even
 * when it merely looks like one of these: a hook cannot read an SSH configuration
 * or which servers gh is signed in to, and a false refusal has a working remedy
 * where a silent reach of the parent has none. */
function remoteHost(host: string, overSsh: boolean): string {
  const name = host
    .toLowerCase()
    .replace(/\.$/u, "")
    .replace(/^www\./u, "");
  return /(?:^|\.)github\.com$/u.test(name) ||
    (overSsh && /^github\.com[-_][^.]*$/u.test(name))
    ? "github.com"
    : name.replace(/^.+\.([^.]+\.ghe\.com)$/u, "$1");
}
/** A repository as a remote names it. `qualified` is its host, owner and name,
 * which together are its identity. `selector` is what -R can name: the same,
 * except that an SSH alias with no dot is no host gh can address, so there it is
 * the owner and name alone. */
interface RemoteRepository {
  readonly host: string;
  readonly qualified: string;
  readonly selector: string;
}
/** The repository a remote names as gh reads it, which is wider than the
 * publish helpers' binding: a trailing slash, a user or token, a port and the
 * git and http schemes all still reach it. gh reads a host without its port. */
function remoteRepository(remote: string): RemoteRepository | null {
  let host: string;
  let pathname: string;
  let overSsh = true;
  const scp = /^(?:[^@/:]+@)?([^/:]+):(.+)$/.exec(remote);
  if (scp && !remote.includes("://")) {
    host = scp[1]!;
    pathname = scp[2]!;
  } else {
    try {
      const parsed = new URL(remote);
      if (
        !["https:", "http:", "ssh:", "git:", "git+ssh:", "git+https:"].includes(
          parsed.protocol,
        )
      )
        return null;
      host = parsed.hostname;
      pathname = parsed.pathname;
      overSsh = parsed.protocol === "ssh:" || parsed.protocol === "git+ssh:";
    } catch {
      return null;
    }
  }
  const parts = pathname
    .replace(/^\/+|\/+$/g, "")
    .replace(/\.git$/, "")
    .split("/");
  if (parts.length !== 2 || parts.some((part) => !part)) return null;
  const name = remoteHost(host, overSsh);
  const repository = `${parts[0]}/${parts[1]}`;
  const qualified = `${name}/${repository}`;
  return {
    host: name,
    qualified,
    selector: overSsh && !name.includes(".") ? repository : qualified,
  };
}
/** Whether gh can act on a repository: the public forges here it cannot address. */
const ghCanAddress = ({ host }: RemoteRepository) =>
  !["gitlab.com", "bitbucket.org", "codeberg.org"].includes(host);
/** Whether gh, offered both remotes, may choose an upstream that is not origin.
 * gh ranks upstream first among the remotes on hosts it knows and drops a remote
 * it cannot read as a repository, so it does whenever upstream is another
 * repository it can address, wherever origin is and whatever origin names. */
const ghChoosesUpstream = (
  origin: RemoteRepository | null,
  upstream: RemoteRepository,
) =>
  origin?.qualified.toLowerCase() !== upstream.qualified.toLowerCase() &&
  ghCanAddress(upstream);
/** A pull request or issue URL, which names its repository to gh by itself. */
const GH_ITEM_URL =
  /^https?:\/\/[^/\s]+\/[^/\s]+\/[^/\s]+\/(?:pull|issues)\/[1-9][0-9]*(?:[/?#]\S*)?$/u;
/** gh ignores an empty GH_REPO, so only a value names a repository. */
const GH_REPO_ASSIGNED = /^GH_REPO=./u;
/** Whether gh would choose the repository of this pull-request or issue
 * command by itself. Each repository spelling gh reads names one; help and a
 * bare group reach none. An empty value names nothing, and gh then chooses as if
 * the flag were absent. A URL counts as the selector it is, not as the value of
 * a flag such as --body. */
function ghChoosesRepository(gh: NonNullable<ReturnType<typeof ghCommand>>) {
  if ((gh.group !== "pr" && gh.group !== "issue") || !gh.verb) return false;
  const words = [gh.verb, ...gh.rest];
  return !words.some(
    (word, at) =>
      word === "--help" ||
      word === "-h" ||
      ((word === "-R" || word === "--repo") && words[at + 1] !== "") ||
      /^--repo=./u.test(word) ||
      /^-R./u.test(word) ||
      (at > 0 && !words[at - 1]!.startsWith("-") && GH_ITEM_URL.test(word)),
  );
}
/** A clone where gh would reach upstream by itself. Origin is null when it names
 * nothing gh can read as a repository, such as a local path or a subgroup. */
interface UnsetFork {
  readonly origin: RemoteRepository | null;
  readonly upstream: RemoteRepository;
}
/** The two repositories of a fork's clone with no gh default set, from the
 * clone's Git configuration alone, or null when gh has only one to choose or
 * was told which. With both remotes and no default, gh chooses upstream and
 * says nothing. `gh repo set-default` stores its answer on the remote it names,
 * under remote.<name>.gh-resolved, which `--view` reports. */
function ghUnsetFork(directory: string): UnsetFork | null {
  const read = spawnSync(
    "git",
    [
      "config",
      "-z",
      "--get-regexp",
      String.raw`^remote\.(origin\.url|upstream\.url|.+\.gh-resolved)$`,
    ],
    { cwd: directory, encoding: "utf8", timeout: 10_000 },
  );
  // Exit 1 is a configuration with no such key.
  if (read.status !== 0 && read.status !== 1)
    throw new Error(read.error?.message ?? `git exited ${read.status}`);
  const values = new Map<string, string>();
  for (const record of read.stdout.split("\0").filter(Boolean)) {
    const end = record.indexOf("\n");
    const key = end < 0 ? record : record.slice(0, end);
    const value = end < 0 ? "" : record.slice(end + 1);
    if (key.endsWith(".gh-resolved")) {
      if (value) return null;
    } else if (!values.has(key)) values.set(key, value);
  }
  const originUrl = values.get("remote.origin.url");
  const upstream = remoteRepository(values.get("remote.upstream.url") ?? "");
  if (originUrl === undefined || !upstream) return null;
  const origin = remoteRepository(originUrl);
  return ghChoosesUpstream(origin, upstream) ? { origin, upstream } : null;
}
/** What a session reads when gh would reach upstream by itself. It offers only
 * what works: gh cannot act on an origin it cannot address, takes an owner and
 * name alone to its default host whatever server an alias is, and refuses
 * gh repo set-default origin when the remotes are on two servers. Two aliases can
 * share one such selector, which then names neither apart. */
function ghForkRefusal(
  command: string,
  { origin, upstream }: UnsetFork,
): string {
  const named = ({ qualified, selector }: RemoteRepository) =>
    `-R ${selector}${selector === qualified ? "" : " (on gh's default host; if this alias is another server, name that server instead)"}`;
  const opening = `DOTLN_HARNESS_REFUSED: ${command} names no repository in a clone`;
  if (!origin || !ghCanAddress(origin))
    return `${opening} whose origin${origin ? ` (${origin.qualified})` : ""} is no repository gh can address and whose gh default is unset, so gh would reach upstream (${upstream.qualified}) without saying so (WO-246). If upstream is what you mean, name it with ${named(upstream)}.`;
  const parent =
    upstream.selector.toLowerCase() === origin.selector.toLowerCase()
      ? ""
      : `, or ${named(upstream)} to mean the parent`;
  const setDefault =
    upstream.host === origin.host
      ? ", or set this clone's default once with gh repo set-default origin"
      : "";
  return `${opening} whose origin (${origin.qualified}) and upstream (${upstream.qualified}) differ and whose gh default is unset, so gh would reach upstream without saying so (WO-246). Name the repository with ${named(origin)}${parent}${setDefault}.`;
}
/** A pull-request or issue command a fork's clone would send to its parent
 * without saying so. A session's other gh forms and a program that calls gh
 * from inside a script stay unobserved. A clone that cannot be read is admitted
 * with an advisory, because the judgment cannot tell. */
function ghRepositoryJudgment(
  input: HarnessInput,
  tools: HookConfig["tools"],
): {
  readonly refusal?: string;
  readonly command?: string;
  readonly advisory?: string;
} | null {
  if (tools?.[input.tool_name ?? ""] !== "shell") return null;
  const args = input.tool_input ?? {};
  const source = args.command ?? args.cmd;
  if (typeof source !== "string" || !/\bgh\b/u.test(source)) return null;
  const requested = args.workdir ?? args.cwd;
  // A literal `cd` moves the clone that is judged; any other leaves it unknown.
  let directory: string | null = resolve(
    input.cwd,
    typeof requested === "string" ? requested : ".",
  );
  let commands: ReturnType<typeof writtenCommands>;
  try {
    commands = writtenCommands(source);
  } catch {
    // An unreadable line is left to the other guards, as a worker's gate is.
    return null;
  }
  const clones = new Map<string, ReturnType<typeof ghUnsetFork>>();
  for (const [at, command] of commands.entries()) {
    const [program, ...operands] = command.program;
    if (program === "cd" || program === "pushd") {
      const [target, extra] = operands;
      directory =
        directory !== null &&
        target &&
        extra === undefined &&
        !/^[-~]|[$\u0000]/u.test(target)
          ? resolve(directory, target)
          : null;
      continue;
    }
    const gh = ghCommand(command.program);
    if (!gh || !ghChoosesRepository(gh) || directory === null) continue;
    const environment = [
      ...command.assignments,
      ...command.words.slice(
        0,
        Math.max(0, command.words.length - command.program.length),
      ),
      ...commands
        .slice(0, at)
        .filter((earlier) => earlier.program[0] === "export")
        .flatMap((earlier) => earlier.program),
    ];
    if (environment.some((word) => GH_REPO_ASSIGNED.test(word))) continue;
    let fork: ReturnType<typeof ghUnsetFork>;
    try {
      if (!clones.has(directory)) clones.set(directory, ghUnsetFork(directory));
      fork = clones.get(directory)!;
    } catch (error) {
      return {
        advisory: `the gh repository judgment could not read the clone's remotes (${error instanceof Error ? error.message : "unknown failure"}), so a gh command that names no repository is admitted`,
      };
    }
    if (fork) {
      const written = `gh ${gh.group} ${gh.verb}`;
      return { command: written, refusal: ghForkRefusal(written, fork) };
    }
  }
  return null;
}
/** A host deny rule the emitted settings carry wins over any admission. */
function emittedDenyMatches(
  root: string,
  command: string,
  words: readonly string[],
): boolean {
  const settings = readJson<{
    permissions?: { deny?: readonly string[] };
  }>(join(root, ".claude/settings.json"), {});
  // Judge the raw spelling and the quote-free one-space form, so a quoted or
  // double-spaced spelling of a denied command admits nothing.
  const spellings = [command, words.join(" ")];
  return (settings.permissions?.deny ?? []).some((rule) => {
    const body = /^Bash\((.*)\)$/.exec(rule)?.[1];
    if (body === undefined) return false;
    return spellings.some((spelling) =>
      body.endsWith(" *")
        ? spelling === body.slice(0, -2) ||
          spelling.startsWith(body.slice(0, -1))
        : spelling === body,
    );
  });
}
interface PublicationConfiguration {
  roots?: Record<string, string>;
  repositories?: Record<
    string,
    {
      baseBranch?: string;
      authorityProfile: AuthorityEnvelope;
      release?: unknown;
    }
  >;
}
function publicationView(
  configuration: PublicationConfiguration,
  repositoryId?: string,
): Record<string, unknown> {
  const fields: Record<string, unknown> = {};
  if (
    configuration.roots !== undefined &&
    (!configuration.roots ||
      typeof configuration.roots !== "object" ||
      Array.isArray(configuration.roots))
  )
    throw new Error(
      "publication authority dotln.config.json roots must be an object",
    );
  for (const [name, value] of Object.entries(configuration.roots ?? {}))
    fields[`roots.${name}`] = value;
  if (repositoryId) {
    const registration = configuration.repositories?.[repositoryId];
    for (const name of ["baseBranch", "authorityProfile", "release"] as const)
      fields[`repositories.${repositoryId}.${name}`] = {
        present: Object.hasOwn(registration ?? {}, name),
        value: registration?.[name] ?? null,
      };
  }
  return fields;
}
function registeredTargetAdmission(
  root: string,
  input: HarnessInput,
  session: HarnessSession,
): {
  response?: Record<string, unknown>;
  advisory?: string;
  journal?: Record<string, unknown>;
} | null {
  if (input.tool_name !== "Bash") return null;
  const command = input.tool_input?.command;
  if (typeof command !== "string") return null;
  const words = plainShellWords(command);
  if (!words) return null;
  const script = words[1] ? resolve(root, words[1]) : "";
  const requested =
    registeredTargetCommand(words, root) ??
    (/\/scripts\/worktree\.mjs$/u.test(script)
      ? registeredTargetCommand(words, resolve(script, "../.."))
      : null);
  if (!requested || emittedDenyMatches(root, command, words)) return null;
  const withheld = (fact: string) => ({
    advisory: `Registered-target admission withheld: ${fact}; host permissions decide.`,
  });
  // The helper owns a controlled push lane. Raw git and gh commands run the
  // clone's mutable configuration; npm additionally runs lifecycle scripts.
  const nodeOnly =
    "use the node spelling of worktree publish; raw git, gh and npm receive no registered-target admission";
  if (requested.kind !== "helper") return withheld(nodeOnly);
  try {
    // Only the implicit form needs a repository lookup to distinguish an
    // order's own branch from a target before the spelling checks.
    const implicit =
      requested.draft === undefined ? harnessControl(root) : null;
    if (implicit && !implicit.repositoryId) return null;
    if (words[0] === "npm") return withheld(nodeOnly);
    if (session.correction)
      return withheld("typed correction freezes destructive effects");
    const control = implicit ?? harnessControl(root);
    const order = control.workOrder;
    if (!order || !/^WO-\d{3}$/.test(order))
      return withheld("helper does not name the dispatched order");
    const mainRef = "refs/heads/main";
    const main = git(root, ["worktree", "list", "--porcelain"])
      .split("\n\n")
      .find((row) => row.split("\n").includes(`branch ${mainRef}`))
      ?.split("\n")[0]
      ?.replace(/^worktree /, "");
    if (!main) return withheld("main's checkout is unavailable");
    const shape = registeredTargetCommand(words, main);
    if (!shape || shape.kind !== "helper" || words[0] === "npm")
      return requested?.kind === "helper"
        ? withheld(
            `run the trusted main-checkout helper: node ${shellQuote(join(main, "scripts/worktree.mjs"))} ${words.slice(2).map(shellQuote).join(" ")}`,
          )
        : null;
    if (shape.workOrder !== order)
      return withheld("helper does not name the dispatched order");
    const mainCommit = git(main, [
      "--no-replace-objects",
      "rev-parse",
      "HEAD^{commit}",
    ]).trim();
    const committed = (file: string, compareBytes = true) => {
      const bytes = git(main, [
        "--no-replace-objects",
        "show",
        `${mainCommit}:${file}`,
      ]);
      for (const checkout of [main, root]) {
        const path = contained(checkout, file);
        if (
          !lstatSync(path).isFile() ||
          (compareBytes && readFileSync(path, "utf8") !== bytes)
        )
          throw new Error(
            `publication authority differs from main's committed ${file}`,
          );
      }
      if (
        !/^100(?:644|755) blob /u.test(
          git(main, [
            "--no-replace-objects",
            "ls-tree",
            mainCommit,
            "--",
            file,
          ]),
        )
      )
        throw new Error(
          `publication authority is not a committed regular file: ${file}`,
        );
      return bytes;
    };
    const configuration = JSON.parse(
      committed("dotln.config.json", false),
    ) as PublicationConfiguration;
    const workingConfigurations = [main, root].map(
      (checkout) =>
        JSON.parse(
          readFileSync(contained(checkout, "dotln.config.json"), "utf8"),
        ) as PublicationConfiguration,
    );
    const comparePublication = (repositoryId?: string) => {
      const expected = publicationView(configuration, repositoryId);
      for (const working of workingConfigurations) {
        const actual = publicationView(working, repositoryId);
        for (const field of [
          ...new Set([...Object.keys(expected), ...Object.keys(actual)]),
        ].sort()) {
          if (
            Object.hasOwn(expected, field) !== Object.hasOwn(actual, field) ||
            canonicalStringify(expected[field] ?? null) !==
              canonicalStringify(actual[field] ?? null)
          )
            throw new Error(
              `publication authority differs from main's committed dotln.config.json at ${field}`,
            );
        }
      }
    };
    // Judge roots before using one to locate the registry, then the single
    // registration that registry binds. Other operational settings are not
    // publication authority; grants below still require identical bytes.
    comparePublication();
    const controlRoot =
      configuration.roots?.control ??
      `${configuration.roots?.docs ?? "docs"}/control`;
    const localFile = (checkout: string, file: string) =>
      contained(checkout, `${controlRoot}/local/${file}`);
    const registryName = "target-worktrees.json";
    const registry = readJson<Record<string, RegisteredTargetEntry>>(
      localFile(main, registryName),
      {},
    );
    const entries = Object.values(registry).filter(
      (entry) => entry?.workOrderId === order,
    );
    if (entries.length !== 1)
      return withheld(
        `no single recorded target worktree for ${order} in main's registry`,
      );
    const entry = entries[0]!;
    if (control.repositoryId && entry.repositoryId !== control.repositoryId)
      return withheld("target differs from the order's repository");
    comparePublication(entry.repositoryId);
    const rootEntries = Object.values(
      readJson<Record<string, RegisteredTargetEntry>>(
        localFile(root, registryName),
        {},
      ),
    ).filter((row) => row?.workOrderId === order);
    if (
      rootEntries.length !== 1 ||
      canonicalStringify(rootEntries[0]) !== canonicalStringify(entry)
    )
      return withheld("the worktree's registry differs from main's registry");
    const clones = readJson<Record<string, string>>(
      localFile(main, "repository-clones.json"),
      {},
    );
    if (
      typeof clones[entry.repositoryId] !== "string" ||
      realpathSync(clones[entry.repositoryId]!) !== realpathSync(entry.clone)
    )
      return withheld("the registered entry differs from main's clone map");
    if (entry.branch !== `wo-${order.slice(3)}` || !entry.origin)
      return withheld(
        "recorded target has no origin or is not on the order's branch",
      );
    const registration = configuration.repositories?.[entry.repositoryId];
    if (!registration || entry.baseBranch !== registration.baseBranch)
      return withheld(
        `main's committed registration differs for ${entry.repositoryId}`,
      );
    const grants = JSON.parse(
      committed("packages/skeleton/loadouts/grants.json"),
    ) as readonly AuthorityGrant[];
    const effects = TARGET_PUBLICATION_EFFECTS;
    if (
      !Array.isArray(grants) ||
      !grants.some(
        (grant) =>
          grant.grantedBy === "operator" &&
          grant.repo === entry.repositoryId &&
          effects.every(
            (effect) =>
              grant.effects?.includes(effect) &&
              grant.operations?.includes(effect),
          ),
      )
    )
      return withheld(
        `main's committed grants admit no operator repo.push and pr.open for ${entry.repositoryId}`,
      );
    const profileRefusal = targetPublicationRefusal(
      registration.authorityProfile,
      order,
      Date.now(),
    );
    if (profileRefusal) return withheld(profileRefusal);
    const target = realpathSync(entry.target);
    if (
      realpathSync(git(target, ["rev-parse", "--show-toplevel"]).trim()) !==
        target ||
      git(target, ["symbolic-ref", "--short", "HEAD"]).trim() !==
        entry.branch ||
      realpathSync(
        resolve(target, git(target, ["rev-parse", "--git-common-dir"]).trim()),
      ) !==
        realpathSync(
          resolve(
            entry.clone,
            git(entry.clone, ["rev-parse", "--git-common-dir"]).trim(),
          ),
        )
    )
      return withheld(
        "recorded target worktree is not the registered clone's order branch",
      );
    const urls = (key: string) =>
      git(target, ["config", "--get-all", key], true)
        .split("\n")
        .filter(Boolean);
    const pushed = urls("remote.origin.pushurl");
    const remotes = pushed.length ? pushed : urls("remote.origin.url");
    const identity = remotes.length === 1 ? gitHubIdentity(remotes[0]!) : null;
    if (!identity || identity !== entry.origin)
      return withheld(
        "target origin is not the one GitHub origin recorded at start",
      );
    const closurePaths = [
      "scripts/",
      "packages/",
      "package.json",
      "package-lock.json",
      ".npmrc",
    ];
    const closureEntries = git(main, [
      "--no-replace-objects",
      "ls-tree",
      "-r",
      "-z",
      mainCommit,
      "--",
      ...closurePaths,
    ])
      .split("\0")
      .filter(Boolean);
    const objectFormat = git(main, [
      "rev-parse",
      "--show-object-format",
    ]).trim();
    for (const line of closureEntries) {
      const entry = /^(100(?:644|755)) blob ([0-9a-f]+)\t(.+)$/su.exec(line);
      if (!entry)
        return withheld("the helper's source closure has a non-regular input");
      const file = join(main, entry[3]!);
      const stat = lstatSync(file, { throwIfNoEntry: false });
      if (
        !stat?.isFile() ||
        realpathSync(file) !== file ||
        Boolean(stat.mode & 0o111) !== (entry[1] === "100755")
      )
        return withheld(
          "the helper's source closure differs from main's committed source",
        );
      const bytes = readFileSync(file);
      const hash = createHash(objectFormat)
        .update(`blob ${bytes.length}\0`)
        .update(bytes)
        .digest("hex");
      if (hash !== entry[2])
        return withheld(
          "the helper's source closure differs from main's committed source",
        );
    }
    const toolCwd = input.tool_input?.cwd ?? input.tool_input?.workdir;
    const cwd = realpathSync(
      typeof toolCwd === "string" ? resolve(root, toolCwd) : input.cwd,
    );
    if (cwd !== realpathSync(root))
      return withheld("helper runs outside the launchpad root");
    const bodyAt = words.indexOf("--body-file");
    if (bodyAt >= 0) {
      const named = resolve(cwd, words[bodyAt + 1]!);
      const physical = realpathSync(named);
      const parent = [root, target].find((checkout) =>
        physical.startsWith(`${realpathSync(checkout)}/`),
      );
      if (!parent || !lstatSync(physical).isFile())
        return withheld(
          "--body-file is outside the launchpad and target or is not regular",
        );
      const intake =
        configuration.roots?.intake ??
        `${configuration.roots?.docs ?? "docs"}/intake`;
      const local = relative(parent, physical);
      const lexical = relative(parent, named);
      if (
        local === intake ||
        local.startsWith(`${intake}/`) ||
        local === "docs/intake" ||
        local.startsWith("docs/intake/") ||
        lexical === intake ||
        lexical.startsWith(`${intake}/`) ||
        lexical === "docs/intake" ||
        lexical.startsWith("docs/intake/") ||
        // One status per path: 1 is the only "not ignored" answer, and a
        // path Git cannot judge (outside the checkout) withholds too.
        [local, lexical].some(
          (candidate) =>
            spawnSync(
              "git",
              ["check-ignore", "--no-index", "--quiet", "--", candidate],
              { cwd: parent, encoding: "utf8", timeout: 10_000 },
            ).status !== 1,
        )
      )
        return withheld("--body-file is ignored or intake material");
    }
    const draft = shape.draft ?? control.phase === "verified";
    const legal = draft
      ? control.phase === "verified"
      : control.phase === "closed" && control.latestVerdict === "pass";
    if (!legal)
      return withheld(
        `${control.phase} does not make this publication form legal for ${order}`,
      );
    return {
      journal: {
        workOrder: order,
        repositoryId: entry.repositoryId,
        kind: shape.kind,
      },
      response: {
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "allow",
          permissionDecisionReason: `DotLn's registered-target admission: repository ${entry.repositoryId} (${identity}); recorded target worktree of ${order} on ${entry.branch}; main's committed profile and operator grant admit repo.push and pr.open. Host deny and ask rules still apply.`,
        },
      },
    };
  } catch (error) {
    return withheld(
      `registration, target or canonical status fact unreadable (${error instanceof Error ? error.message : String(error)})`,
    );
  }
}
interface ProcessRow {
  readonly pid: number;
  readonly ppid: number;
  /** The table's state column; a leading `Z` is a zombie, an exited process. */
  readonly state?: string;
  readonly startedAt: string;
  readonly command: string;
}
const shells = new Set([
  "sh",
  "bash",
  "zsh",
  "dash",
  "fish",
  "ksh",
  "csh",
  "tcsh",
  "login",
]);
const validPid = (value: unknown): value is number =>
  Number.isSafeInteger(value) && (value as number) > 1;
/** Best effort: some sandboxes refuse `ps`. An empty table means unknown, never dead. */
function processTable(): readonly ProcessRow[] {
  // The command column stays last: macOS ps truncates it when another follows.
  const result = spawnSync("ps", ["-axo", "pid=,ppid=,stat=,lstart=,comm="], {
    encoding: "utf8",
    timeout: 5000,
    maxBuffer: 32 * 1024 * 1024,
  });
  if (result.error || result.status !== 0) return [];
  return result.stdout.split("\n").flatMap((line) => {
    const match =
      /^\s*(\d+)\s+(\d+)\s+(\S+)\s+(\S{3}\s+\S{3}\s+\d+\s+\d\d:\d\d:\d\d\s+\d{4})\s+(.*)$/.exec(
        line,
      );
    return match
      ? [
          {
            pid: Number(match[1]),
            ppid: Number(match[2]),
            state: match[3]!,
            startedAt: match[4]!,
            command: match[5]!.trim(),
          },
        ]
      : [];
  });
}
/** The running process can retain an older executable than PATH. Process-table
 * observations stay local; persist only the version and its observation channel.
 */
export function observeSessionHarnessVersion(
  inputVersion?: string,
  env: NodeJS.ProcessEnv = process.env,
  parent = process.ppid,
  table?: readonly ProcessRow[],
): { value: string; channel: string } | undefined {
  if (inputVersion) return { value: inputVersion, channel: "harness_version" };
  let executable = env.CLAUDE_CODE_EXECPATH;
  let channel = executable ? "CLAUDE_CODE_EXECPATH" : "PATH";
  if (!executable) {
    const rows = new Map(
      (table ?? processTable()).map((row) => [row.pid, row]),
    );
    const visited = new Set<number>();
    for (
      let pid = parent;
      validPid(pid) && visited.size < 32 && !visited.has(pid);
    ) {
      visited.add(pid);
      const row = rows.get(pid);
      if (!row) break;
      const version =
        /\/claude\/versions\/(\d+\.\d+\.\d+)$/.exec(row.command)?.[1] ??
        (/^\d+$/.test(env.CLAUDE_PID ?? "") &&
        row.pid === Number(env.CLAUDE_PID) &&
        /^\d+\.\d+\.\d+$/.test(row.command)
          ? row.command
          : undefined);
      if (version) return { value: version, channel: "ancestor-executable" };
      if (
        row.pid === Number(env.CLAUDE_PID) ||
        basename(row.command) === "claude"
      ) {
        // macOS comm can retain argv[0] rather than the executable's pathname.
        // Inspect only this verified ancestor's text mapping; never a PID supplied
        // without ancestry or arbitrary open files, and persist no process paths.
        const mapped = spawnSync(
          "lsof",
          ["-a", "-p", String(row.pid), "-d", "txt", "-Fn"],
          {
            encoding: "utf8",
            timeout: 1000,
            maxBuffer: 1024 * 1024,
            env,
          },
        );
        const versions =
          mapped.status === 0
            ? [
                ...new Set(
                  mapped.stdout.split("\n").flatMap((line) => {
                    const value =
                      /^n.*\/claude\/versions\/(\d+\.\d+\.\d+)$/.exec(
                        line,
                      )?.[1];
                    return value ? [value] : [];
                  }),
                ),
              ]
            : [];
        if (versions.length === 1)
          return { value: versions[0]!, channel: "ancestor-executable-lsof" };
      }
      if (isAbsolute(row.command) && /\/claude$/.test(row.command)) {
        executable = row.command;
        channel = "ancestor-executable";
        break;
      }
      pid = row.ppid;
    }
  }
  const probe = spawnSync(executable || "claude", ["--version"], {
    encoding: "utf8",
    timeout: 5000,
    env,
  });
  const value =
    probe.status === 0
      ? probe.stdout.match(/\b\d+\.\d+\.\d+\b/)?.[0]
      : undefined;
  return value ? { value, channel } : undefined;
}
/**
 * The harness process owning this hook invocation: the declared pid when it is
 * a verified ancestor, else the nearest non-shell ancestor; when the process
 * table is unreadable, the declared pid is trusted and the parent is the last resort.
 */
export function harnessHostProcess(
  env: NodeJS.ProcessEnv = process.env,
  parent = process.ppid,
): HarnessProcess {
  const table = processTable();
  const rows = new Map(table.map((row) => [row.pid, row]));
  const ancestors: ProcessRow[] = [];
  for (let pid = parent; validPid(pid) && ancestors.length < 32;) {
    const row = rows.get(pid);
    if (!row) break;
    ancestors.push(row);
    pid = row.ppid;
  }
  const declared = /^\d+$/.test(env.CLAUDE_PID ?? "")
    ? Number(env.CLAUDE_PID)
    : NaN;
  const declaredRow = ancestors.find((row) => row.pid === declared);
  if (declaredRow)
    return {
      pid: declaredRow.pid,
      startedAt: declaredRow.startedAt,
      source: "CLAUDE_PID",
    };
  const ancestor = ancestors.find(
    (row) => !shells.has(row.command.replace(/^.*\//, "").toLowerCase()),
  );
  if (ancestor)
    return {
      pid: ancestor.pid,
      startedAt: ancestor.startedAt,
      source: "ancestor",
    };
  if (!table.length && validPid(declared))
    return { pid: declared, source: "CLAUDE_PID" };
  return { pid: parent, source: "parent" };
}
/** A Codex dispatch is a short-lived npm/node command. Only a verified Codex
 * ancestor may own its reservation; an unreadable chain is a thread owner with
 * unknown liveness, never the command process that exits at dispatch. */
export function codexHostProcess(
  parent = process.ppid,
  table: readonly ProcessRow[] = processTable(),
): HarnessProcess {
  const rows = new Map(table.map((row) => [row.pid, row]));
  const visited = new Set<number>();
  for (
    let pid = parent;
    validPid(pid) && visited.size < 32 && !visited.has(pid);
  ) {
    visited.add(pid);
    const row = rows.get(pid);
    if (!row) break;
    if (/^codex(?:-code-mode-host)?$/i.test(basename(row.command)))
      return { pid: row.pid, startedAt: row.startedAt, source: "codex-host" };
    pid = row.ppid;
  }
  return { source: "thread" };
}
/** Signal-zero existence, then, when the process table is readable, its state
 * and start time: a zombie row is a process that has exited, and a different
 * start time is another process that reused the pid. */
export function harnessProcessAlive(
  owner: Pick<HarnessProcess, "pid" | "startedAt">,
): boolean {
  if (!validPid(owner.pid)) return false;
  try {
    process.kill(owner.pid, 0);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ESRCH") return false;
  }
  const row = processTable().find((entry) => entry.pid === owner.pid);
  if (row && zombieProcessState(row.state)) return false;
  return !(
    owner.startedAt !== undefined &&
    row !== undefined &&
    row.startedAt !== owner.startedAt
  );
}
/**
 * A reservation is a directory holding nonce-named files whose contents never
 * change after creation. A session that must record a new fact about its own
 * reservation writes a new file naming the one it supersedes and then removes
 * the superseded name, so a name always denotes exactly the facts a contender
 * observed under it. Every recovery step is therefore conditional on the
 * observed instance: `unlink` needs that exact name and fails once its facts
 * were superseded, `rmdir` needs the emptied instance, and renaming a prepared
 * instance into place succeeds only onto an absent or emptied slot. A stale
 * reclaimer cannot remove refreshed facts, and two sessions that observed the
 * same dead holder cannot remove each other's replacement; the loser
 * re-observes and honours the live holder.
 */
const writerLockDirectory = (root: string) =>
  join(harnessStateDirectory(root), "writer");
/** The pre-repair single-file layout: read, migrated or reclaimed, never created. */
const legacyWriterLock = (root: string) =>
  join(harnessStateDirectory(root), "writer.json");
const reservationName = /^reservation-[0-9a-f]{32}\.json$/;
const errorCode = (error: unknown) => (error as NodeJS.ErrnoException).code;
interface WriterInstance {
  readonly name: string;
  readonly writer: HarnessWriter;
  /** Names this instance superseded that still linger; nothing can revive them. */
  readonly superseded: readonly string[];
}
type WriterObservation =
  | { readonly state: "absent" }
  | { readonly state: "held"; readonly instance: WriterInstance };
const ownerFields = (owner: HarnessProcess | undefined) =>
  owner ? { owner } : {};
const appendWriterEvent = (root: string, event: Record<string, unknown>) => {
  const path = join(harnessStateDirectory(root), "writer-events.jsonl");
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  // The entry itself is read and opened: a link in the log's place, to a
  // file or to nothing, is never written through.
  const entry = lstatSync(path, { throwIfNoEntry: false });
  if (entry && !entry.isFile())
    throw new Error("Writer event log is not a regular file");
  const file = openSync(
    path,
    constants.O_WRONLY |
      constants.O_APPEND |
      constants.O_CREAT |
      constants.O_NOFOLLOW,
    0o600,
  );
  try {
    writeSync(
      file,
      JSON.stringify({ at: new Date().toISOString(), ...event }) + "\n",
    );
  } finally {
    closeSync(file);
  }
};
/** WO-172: the local lane of what the shell said about commands as written.
 * A row holds its class and its scope, never a pattern or a command's text,
 * and names no field a guard's count reads. */
export const SHELL_DIAGNOSTICS = "shell-diagnostics.jsonl";
const appendShellDiagnostic = (root: string, row: Record<string, unknown>) => {
  const path = join(harnessStateDirectory(root), SHELL_DIAGNOSTICS);
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  // The entry itself is read and opened: a link in the lane's place, to a
  // file or to nothing, is never written through.
  const entry = lstatSync(path, { throwIfNoEntry: false });
  if (entry && !entry.isFile())
    throw new Error("Shell diagnostic log is not a regular file");
  const file = openSync(
    path,
    constants.O_WRONLY |
      constants.O_APPEND |
      constants.O_CREAT |
      constants.O_NOFOLLOW,
    0o600,
  );
  try {
    writeSync(
      file,
      JSON.stringify({ at: new Date().toISOString(), ...row }) + "\n",
    );
  } finally {
    closeSync(file);
  }
};
/** A result the host marks failed reaches no registered hook, so it is read
 * from the agent's own transcript at the next observed call: the last lines
 * of the file, and each failed shell result once. */
const TRANSCRIPT_TAIL = 262144;
const LANE_BUFFER = 65536;
function tailOf(path: string, length: number): string {
  if (!lstatSync(path, { throwIfNoEntry: false })?.isFile()) return "";
  const file = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW);
  try {
    const size = fstatSync(file).size;
    const take = Math.min(size, length);
    const buffer = Buffer.alloc(take);
    readSync(file, buffer, 0, take, size - take);
    const text = buffer.toString("utf8");
    // A tail that opens inside a line leaves that line out.
    return size > take ? text.slice(text.indexOf("\n") + 1) : text;
  } finally {
    closeSync(file);
  }
}
/** The host keeps a subagent's lines in a file of its own under the
 * session's directory; the path the hook is handed may name either. */
function agentTranscript(input: HarnessInput): string | null {
  const path = input.transcript_path;
  if (!path || !isAbsolute(path)) return null;
  const agent = input.agent_id;
  if (!agent) return path;
  if (
    !/^[A-Za-z0-9_-]{1,128}$/.test(agent) ||
    !/^[A-Za-z0-9-]{1,128}$/.test(input.session_id)
  )
    return null;
  const name = `agent-${agent}.jsonl`;
  if (basename(path) === name) return path;
  const held = join(dirname(path), input.session_id, "subagents");
  const runs = join(held, "workflows");
  const places = [held];
  try {
    for (const run of readdirSync(runs).slice(0, 256))
      places.push(join(runs, run));
  } catch {
    // The session ran no workflow.
  }
  return (
    places
      .map((place) => join(place, name))
      .find((file) => lstatSync(file, { throwIfNoEntry: false })?.isFile()) ??
    null
  );
}
interface FailedShellResult {
  readonly use: string;
  readonly command: string;
  readonly output: string;
}
function failedShellResults(transcript: string): FailedShellResult[] {
  const commands = new Map<string, string>();
  const failed: FailedShellResult[] = [];
  const text = (content: unknown): string =>
    typeof content === "string"
      ? content
      : Array.isArray(content)
        ? content
            .map((part: unknown) =>
              typeof part === "string"
                ? part
                : typeof (part as { text?: unknown } | null)?.text === "string"
                  ? (part as { text: string }).text
                  : "",
            )
            .join("\n")
        : "";
  for (const line of tailOf(transcript, TRANSCRIPT_TAIL).split("\n")) {
    if (!line) continue;
    let row: unknown;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }
    const content = (row as { message?: { content?: unknown } } | null)?.message
      ?.content;
    if (!Array.isArray(content)) continue;
    for (const part of content as (Record<string, unknown> | null)[]) {
      if (
        part?.type === "tool_use" &&
        part.name === "Bash" &&
        typeof part.id === "string"
      ) {
        const command = (part.input as { command?: unknown } | null)?.command;
        if (typeof command === "string") commands.set(part.id, command);
      } else if (
        part?.type === "tool_result" &&
        part.is_error === true &&
        typeof part.tool_use_id === "string"
      ) {
        const command = commands.get(part.tool_use_id);
        // The host opens a failed result with the status the command left.
        const output = text(part.content).replace(/^Exit code \d+\n/, "");
        if (command !== undefined && output)
          failed.push({ use: digest(part.tool_use_id), command, output });
      }
    }
  }
  return failed.slice(-4);
}
let shellClassifierHash: string | undefined;
/** Cache only an empty classification. The marker holds digests, never source
 * or result text, and a changed input or classifier must be judged afresh. */
function classifyFailedShellResult(root: string, result: FailedShellResult) {
  if (result.command.length > 32768 || result.output.length > 65536)
    return shellDiagnostics(result.command, result.output);
  const inputHash = digest(JSON.stringify([result.command, result.output]));
  let classifierHash: string | undefined;
  const path = join(
    harnessStateDirectory(root),
    `${result.use}.shell-negative.json`,
  );
  try {
    classifierHash = shellClassifierHash ??= digest(
      readFileSync(new URL("./harness-command.js", import.meta.url), "utf8"),
    );
    if (lstatSync(path, { throwIfNoEntry: false })?.isFile()) {
      const cached = JSON.parse(tailOf(path, 4096)) as {
        version?: unknown;
        use?: unknown;
        inputHash?: unknown;
        classifierHash?: unknown;
      };
      if (
        cached.version === 1 &&
        cached.use === result.use &&
        cached.inputHash === inputHash &&
        cached.classifierHash === classifierHash
      )
        return [];
    }
  } catch {
    // An absent, partial or unreadable marker supplies no cached judgment.
  }
  const found = shellDiagnostics(result.command, result.output);
  if (!found.length && classifierHash) {
    let file: number | undefined;
    try {
      mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
      file = openSync(
        path,
        constants.O_WRONLY |
          constants.O_CREAT |
          constants.O_TRUNC |
          constants.O_NOFOLLOW,
        0o600,
      );
      writeSync(
        file,
        JSON.stringify({
          version: 1,
          use: result.use,
          inputHash,
          classifierHash,
        }) + "\n",
      );
    } catch {
      // Cache failure permits a later retry and changes no guidance or count.
    } finally {
      if (file !== undefined) closeSync(file);
    }
  }
  return found;
}
/** Keep the identities of every currently eligible result, even when unrelated
 * activity moves its row outside the lane's tail. Read the intact lane in fixed
 * buffers, retaining only those identities, and stop when all are found. */
function answeredShellResults(
  root: string,
  eligible: Set<string>,
): Set<string> {
  const answered = new Set<string>();
  const lane = join(harnessStateDirectory(root), SHELL_DIAGNOSTICS);
  if (!lstatSync(lane, { throwIfNoEntry: false })?.isFile()) return answered;
  const file = openSync(lane, constants.O_RDONLY | constants.O_NOFOLLOW);
  try {
    const size = fstatSync(file).size;
    const buffer = Buffer.alloc(LANE_BUFFER);
    let offset = 0,
      pending = "",
      oversized = false;
    const inspect = () => {
      if (!oversized && pending.includes('"use"')) {
        try {
          const use = (JSON.parse(pending) as { use?: unknown } | null)?.use;
          if (typeof use === "string" && eligible.has(use)) answered.add(use);
        } catch {
          // A line that cannot be read names no result.
        }
      }
      pending = "";
      oversized = false;
    };
    while (offset < size && answered.size < eligible.size) {
      const read = readSync(
        file,
        buffer,
        0,
        Math.min(buffer.length, size - offset),
        offset,
      );
      if (!read) break;
      offset += read;
      const parts = buffer.toString("utf8", 0, read).split("\n");
      for (const [index, part] of parts.entries()) {
        if (!oversized) {
          if (pending.length + part.length > 4096) oversized = true;
          else pending += part;
        }
        if (index < parts.length - 1) inspect();
      }
    }
    if (offset === size && pending) inspect();
  } finally {
    closeSync(file);
  }
  return answered;
}
/** One short-lived hook owns an answer. Prepare an immutable
 * nonce-named owner before atomically placing its directory, as the writer
 * reservation does. Dead-owner recovery removes only that observed nonce:
 * a delayed reclaimer cannot unlink a replacement's claim. No waiter sleeps. */
function claimHookResult(root: string, use: string): (() => void) | null {
  const parent = harnessStateDirectory(root);
  mkdirSync(parent, { recursive: true, mode: 0o700 });
  const directory = join(parent, `${use}.shell-claim`);
  const nonce = randomBytes(16).toString("hex");
  const name = `claim-${nonce}.json`;
  const prepared = `${directory}.prepare-${nonce}`;
  const retire = (held: string) => {
    if (!unlinkIfPresent(join(directory, held))) return;
    try {
      rmdirSync(directory);
    } catch (error) {
      if (!["ENOTEMPTY", "EEXIST", "ENOENT"].includes(errorCode(error) ?? ""))
        throw error;
    }
  };
  mkdirSync(prepared, { mode: 0o700 });
  try {
    const startedAt = processTable().find(
      ({ pid }) => pid === process.pid,
    )?.startedAt;
    writeFileSync(
      join(prepared, name),
      JSON.stringify({
        pid: process.pid,
        ...(startedAt ? { startedAt } : {}),
      }) + "\n",
      { flag: "wx", mode: 0o600 },
    );
    for (;;) {
      try {
        renameSync(prepared, directory);
        return () => retire(name);
      } catch (error) {
        if (!["ENOTEMPTY", "EEXIST"].includes(errorCode(error) ?? ""))
          throw error;
      }
      try {
        if (!lstatSync(directory).isDirectory()) return null;
        const names = readdirSync(directory);
        if (!names.length) continue;
        if (names.length !== 1 || !/^claim-[a-f0-9]{32}\.json$/.test(names[0]!))
          return null;
        const owner = JSON.parse(
          tailOf(join(directory, names[0]!), 4096),
        ) as Pick<HarnessProcess, "pid" | "startedAt"> | null;
        if (
          !owner ||
          !validPid(owner.pid) ||
          (owner.startedAt !== undefined &&
            typeof owner.startedAt !== "string") ||
          harnessProcessAlive(owner)
        )
          return null;
        retire(names[0]!);
      } catch (error) {
        if (errorCode(error) !== "ENOENT") throw error;
      }
    }
  } finally {
    rmSync(prepared, { recursive: true, force: true });
  }
}
/** After a call, hand the agent the guidance of each class the shell named
 * and count each diagnostic: for the call's own command where the host did
 * not mark its result failed, and for an earlier command whose result it did.
 * It refuses nothing, blocks nothing and prints nothing to the terminal, and
 * an error here changes no other observation. */
function observeShellDiagnostics(
  root: string,
  input: HarnessInput,
  role: string | undefined,
  scope: () => {
    workOrder: string | null;
    phase: string | null;
    sessionKey: string;
  },
): { hookSpecificOutput?: Record<string, unknown> } {
  try {
    const failedCall = input.hook_event_name === "PostToolUseFailure";
    if (input.hook_event_name !== "PostToolUse" && !failedCall) return {};
    const said: string[] = [];
    const row = (kind: string, failed?: string) => {
      const { workOrder, phase, sessionKey: session } = scope();
      appendShellDiagnostic(root, {
        shell: "zsh",
        kind,
        workOrder,
        role: role ?? null,
        phase,
        session,
        ...(failed ? { marked: "failed", use: failed } : {}),
      });
    };
    const command = input.tool_input?.command;
    const output = [
      ...(failedCall ? [input.error] : []),
      input.tool_response?.stdout,
      input.tool_response?.stderr,
    ]
      .filter((text): text is string => typeof text === "string")
      .join("\n");
    if (input.tool_name === "Bash" && typeof command === "string" && output) {
      const failedUse =
        failedCall && typeof input.tool_use_id === "string"
          ? digest(input.tool_use_id)
          : null;
      const found = failedUse
        ? classifyFailedShellResult(root, { use: failedUse, command, output })
        : shellDiagnostics(command, output);
      // A failed call the host identifies is marked with its use under the
      // claim the transcript route takes, so that route answers it no second
      // time; a host that sends no call identity gets an unmarked count.
      const use =
        failedCall && found.length && typeof input.tool_use_id === "string"
          ? digest(input.tool_use_id)
          : null;
      const release = use ? claimHookResult(root, use) : null;
      try {
        if (
          !use ||
          (release && !answeredShellResults(root, new Set([use])).has(use))
        ) {
          try {
            for (const { kind } of found) row(kind, use ?? undefined);
          } catch {
            // The count is lost; the agent is still answered.
          }
          const guidance = shellGuidance(found);
          if (guidance) said.push(guidance);
        }
      } finally {
        release?.();
      }
    }
    try {
      const transcript =
        harnessInputHarness(input) === "claude-code"
          ? agentTranscript(input)
          : null;
      const failed = (transcript ? failedShellResults(transcript) : [])
        .map((result) => ({
          ...result,
          found: classifyFailedShellResult(root, result),
        }))
        .filter(({ found }) => found.length);
      const answered = failed.length
        ? answeredShellResults(root, new Set(failed.map(({ use }) => use)))
        : new Set<string>();
      for (const { use, found } of failed) {
        if (answered.has(use)) continue;
        const guidance = shellGuidance(found, true);
        // Leave an undisplayed answer unmarked so a later call may deliver it.
        if (
          guidance &&
          !said.includes(guidance) &&
          Array.from([...said, guidance].join(" ")).length > 1800
        )
          continue;
        const release = claimHookResult(root, use);
        if (!release) continue;
        try {
          // The earlier snapshot may predate a winner that already finished
          // and released its claim. Recheck under ownership before writing.
          if (answeredShellResults(root, new Set([use])).has(use)) {
            answered.add(use);
            continue;
          }
          // Its row keeps the answer from repeating after claim release;
          // an unwritable failed-use row still supplies no guidance.
          for (const { kind } of found) row(kind, use);
          answered.add(use);
          if (guidance && !said.includes(guidance)) said.push(guidance);
        } finally {
          release();
        }
      }
    } catch {
      // A transcript or a lane that cannot be read answers nothing.
    }
    return said.length
      ? {
          hookSpecificOutput: {
            hookEventName: input.hook_event_name,
            additionalContext: said.join(" "),
          },
        }
      : {};
  } catch {
    return {};
  }
}
/**
 * An emptied instance is retired. The current instance is the one file that no
 * other file names as superseded; superseded files of the same lineage may
 * linger after a crash and are reported for removal. Anything else refuses.
 */
function observeWriterLock(root: string): WriterObservation {
  const directory = writerLockDirectory(root);
  let names: string[];
  try {
    if (!lstatSync(directory).isDirectory())
      throw new Error("Writer reservation is not a directory");
    names = readdirSync(directory);
  } catch (error) {
    if (errorCode(error) === "ENOENT") return { state: "absent" };
    throw error;
  }
  if (!names.length) return { state: "absent" };
  const inspect = () =>
    new Error(
      "Writer reservation directory holds more than one reservation; inspect before recovery",
    );
  if (names.some((name) => !reservationName.test(name))) throw inspect();
  const entries = names.map((name) => {
    if (!lstatSync(join(directory, name)).isFile())
      throw new Error("Writer reservation is not a regular file");
    return {
      name,
      writer: JSON.parse(
        readFileSync(join(directory, name), "utf8"),
      ) as HarnessWriter,
    };
  });
  const superseded = new Set(
    entries.flatMap((entry) =>
      entry.writer.supersedes ? [entry.writer.supersedes] : [],
    ),
  );
  const current = entries.filter((entry) => !superseded.has(entry.name));
  if (
    current.length !== 1 ||
    entries.some((entry) => entry.writer.actorId !== current[0]!.writer.actorId)
  )
    throw inspect();
  return {
    state: "held",
    instance: {
      ...current[0]!,
      superseded: entries
        .filter((entry) => entry !== current[0])
        .map((entry) => entry.name),
    },
  };
}
/** Rename a prepared instance into the slot; false when a live instance holds it. */
function placeWriterInstance(root: string, writer: HarnessWriter): boolean {
  const nonce = randomBytes(16).toString("hex");
  const prepared = join(harnessStateDirectory(root), `writer.prepare-${nonce}`);
  mkdirSync(prepared, { mode: 0o700 });
  writeFileSync(
    join(prepared, `reservation-${nonce}.json`),
    JSON.stringify(writer) + "\n",
    { mode: 0o600 },
  );
  try {
    renameSync(prepared, writerLockDirectory(root));
    return true;
  } catch (error) {
    rmSync(prepared, { recursive: true, force: true });
    if (["ENOTEMPTY", "EEXIST"].includes(errorCode(error) ?? "")) return false;
    throw error;
  }
}
const unlinkIfPresent = (path: string): boolean => {
  try {
    unlinkSync(path);
    return true;
  } catch (error) {
    if (errorCode(error) !== "ENOENT") throw error;
    return false;
  }
};
/**
 * Retire only the observed instance: first its lingering superseded names,
 * which nothing can revive, then the current name, which is gone once its
 * facts were superseded or a replacement holds the slot.
 */
function retireWriterInstance(root: string, instance: WriterInstance): boolean {
  const directory = writerLockDirectory(root);
  for (const stale of instance.superseded)
    unlinkIfPresent(join(directory, stale));
  if (!unlinkIfPresent(join(directory, instance.name))) return false;
  try {
    rmdirSync(directory);
  } catch (error) {
    // A replacement already renamed over the emptied instance, or it is gone.
    if (!["ENOTEMPTY", "EEXIST", "ENOENT"].includes(errorCode(error) ?? ""))
      throw error;
  }
  return true;
}
/**
 * Record a new fact about this session's own reservation as a new instance
 * that names the observed one, then remove the observed name. A contender
 * that classified the observed name meanwhile finds it gone rather than the
 * refreshed facts. Null when the slot is no longer this session's.
 */
function refreshWriterInstance(
  root: string,
  instance: WriterInstance,
  writer: HarnessWriter,
): WriterInstance | null {
  const directory = writerLockDirectory(root);
  const nonce = randomBytes(16).toString("hex");
  const name = `reservation-${nonce}.json`;
  const temporary = join(
    harnessStateDirectory(root),
    `writer.update-${nonce}.json`,
  );
  const refreshed: HarnessWriter = { ...writer, supersedes: instance.name };
  writeFileSync(temporary, JSON.stringify(refreshed) + "\n", { mode: 0o600 });
  try {
    renameSync(temporary, join(directory, name));
  } catch (error) {
    unlinkIfPresent(temporary);
    if (errorCode(error) === "ENOENT") return null;
    throw error;
  }
  // The new instance must be the slot's current one; otherwise the slot
  // changed hands meanwhile, so withdraw the injected file and re-observe.
  let observation: WriterObservation | null = null;
  try {
    observation = observeWriterLock(root);
  } catch {
    observation = null;
  }
  if (observation?.state === "held" && observation.instance.name === name) {
    for (const stale of observation.instance.superseded)
      unlinkIfPresent(join(directory, stale));
    return { name, writer: refreshed, superseded: [] };
  }
  unlinkIfPresent(join(directory, name));
  return null;
}
/** Fixture and live-smoke seeding through the same conditional placement, never a hook path. */
export function seedHarnessWriter(root: string, writer: HarnessWriter): void {
  withWriterRegistration(root, () => {
    mkdirSync(harnessStateDirectory(root), { recursive: true, mode: 0o700 });
    if (!placeWriterInstance(root, writer))
      throw new Error("Writer reservation is already held");
  });
}
/** The view of one observed record: a hashed session key and host process, never a path, session id or instance name. */
const writerView = (
  writer: HarnessWriter,
): Extract<HarnessWriterView, { readonly reserved: true }> => ({
  contract: "harness-writer-v1",
  reserved: true,
  actorId: writer.actorId,
  ...(writer.agentId ? { agentId: writer.agentId } : {}),
  ...ownerFields(writer.owner),
  ...(writer.reservedAt ? { reservedAt: writer.reservedAt } : {}),
  ...(writer.liveness ? { liveness: writer.liveness } : {}),
  ...(writer.reclaimed ? { reclaimed: writer.reclaimed } : {}),
  alive:
    writer.owner &&
    validPid(writer.owner.pid) &&
    writer.liveness !== "unavailable"
      ? harnessProcessAlive(writer.owner)
      : "unknown",
});
/** The current holder as one observation: the directory instance, else the legacy file. */
function observeWriterHolder(root: string): {
  readonly observation: WriterObservation;
  readonly writer: HarnessWriter | null;
} {
  const observation = observeWriterLock(root);
  return {
    observation,
    writer:
      observation.state === "held"
        ? observation.instance.writer
        : readJson<HarnessWriter | null>(legacyWriterLock(root), null),
  };
}
/** Operator-facing view: a hashed session key and host process, never a path or session id. */
export function harnessWriterView(root: string): HarnessWriterView {
  const { writer } = observeWriterHolder(root);
  return writer
    ? writerView(writer)
    : { contract: "harness-writer-v1", reserved: false };
}
const ownerDead = (writer: HarnessWriter) =>
  writer.owner !== undefined &&
  validPid(writer.owner.pid) &&
  writer.liveness !== "unavailable" &&
  !harnessProcessAlive(writer.owner);
const writerShowCommand = "node scripts/harness.mjs writer --show";
const writerReleaseCommand = "node scripts/harness.mjs writer --release";
/**
 * Who holds the worktree and what clears it. The session form names the
 * commands the writer guard admits from the refused session itself, each as
 * that exact command with nothing beside it; the operator form is printed by
 * the release command an operator runs.
 */
const writerRefusal = (
  writer: HarnessWriter,
  reader: "session" | "operator" = "session",
) => {
  const age = writer.reservedAt ? Date.parse(writer.reservedAt) : Number.NaN;
  const ageText = Number.isFinite(age)
    ? formatDuration(Math.max(0, Date.now() - age))
    : "unknown";
  const alive = writerView(writer).alive;
  const liveness =
    alive === true
      ? "alive"
      : alive === false
        ? "not alive"
        : "of unknown liveness";
  const owner = validPid(writer.owner?.pid)
    ? `host process ${writer.owner.pid}${writer.owner.startedAt ? ` started ${writer.owner.startedAt}` : ""} is ${liveness}`
    : writer.owner?.source === "thread"
      ? "thread owner is of unknown liveness"
      : "host process is not recorded";
  const remedy =
    reader === "operator"
      ? `Inspect with ${writerShowCommand} or release from an operator terminal with ${writerReleaseCommand}${alive === true ? " --force" : ""}`
      : alive === false
        ? `This session may run ${writerShowCommand} and ${writerReleaseCommand}, each as that exact command with no pipe, redirect or other command beside it; the release retires the stale reservation and logs it`
        : `This session may run ${writerShowCommand}, as that exact command with no pipe, redirect or other command beside it; ${alive === true ? `a live holder is released only by the operator, from an operator terminal: ${writerReleaseCommand} --force` : `the operator releases a holder of unknown liveness from an operator terminal: ${writerReleaseCommand}`}`;
  return `the worktree is reserved by another session (actor ${writer.actorId.slice(0, 12)}; ${owner}). Owner ${JSON.stringify(writer.owner ?? { source: "unknown" })}; reservedAt ${writer.reservedAt ?? "unknown"}; age ${ageText}. ${remedy}`;
};
/**
 * The two writer commands a refusal names, judged by their exact argv through
 * the shell-word classifier: node, this checkout's scripts/harness.mjs, and
 * `writer --show` or `writer --release` with nothing else. A pipe, redirect,
 * second command or `--force` is a different command and is judged as one.
 */
function writerRecoveryCommand(
  root: string,
  command: string,
): "show" | "release" | null {
  const words = plainShellWords(command);
  if (
    !words ||
    words.length !== 4 ||
    words[0] !== "node" ||
    resolve(root, words[1]!) !== join(root, "scripts/harness.mjs") ||
    words[2] !== "writer"
  )
    return null;
  return words[3] === "--show"
    ? "show"
    : words[3] === "--release"
      ? "release"
      : null;
}
/** Another session's reservation whose owner the process table proves
 * exited, dead or a zombie: its release needs no force and no reclaim. */
function staleForeignWriter(root: string, actorId: string): boolean {
  const { writer } = observeWriterHolder(root);
  return Boolean(writer && writer.actorId !== actorId && ownerDead(writer));
}
function acquireHarnessWriter(
  root: string,
  input: HarnessInput,
  actorId: string,
  options: {
    reclaimed?: HarnessWriter;
    liveness?: "unavailable";
    owner?: HarnessProcess;
  } = {},
): HarnessWriter | null {
  const at = new Date().toISOString();
  const owner = options.owner ?? harnessHostProcess();
  const previous = options.reclaimed
    ? {
        actorId: options.reclaimed.actorId,
        ...ownerFields(options.reclaimed.owner),
      }
    : undefined;
  const fresh: HarnessWriter = {
    actorId,
    ...(lifecycleWorker(input) ? { agentId: digest(input.agent_id!) } : {}),
    worktree: root,
    owner,
    reservedAt: at,
    ...(options.liveness ? { liveness: options.liveness } : {}),
    ...(previous ? { reclaimed: { ...previous, at } } : {}),
  };
  if (!placeWriterInstance(root, fresh)) return null;
  appendWriterEvent(root, {
    event: previous ? "reclaimed" : "acquired",
    actorId,
    owner,
    ...(previous ? { previous } : {}),
  });
  record(root, input, {
    writerAcquired: { owner },
    ...(previous ? { writerReclaimed: previous } : {}),
  });
  return fresh;
}
/**
 * A pre-repair single-file reservation is migrated when it is this session's
 * and reclaimed when its owner is dead. That file is never a current-protocol
 * instance, so removing it cannot remove another session's replacement. A live
 * or unknown legacy holder is honoured.
 */
function migrateLegacyWriter(
  root: string,
  actorId: string,
): {
  readonly honoured: readonly HarnessWriter[];
  readonly reclaimed?: HarnessWriter;
  readonly liveness?: "unavailable";
} {
  const legacy = legacyWriterLock(root);
  const writer = readJson<HarnessWriter | null>(legacy, null);
  if (!writer) return { honoured: [] };
  const own = writer.actorId === actorId;
  const dead = ownerDead(writer);
  if (!own && !dead) return { honoured: [writer] };
  try {
    unlinkSync(legacy);
  } catch (error) {
    if (errorCode(error) !== "ENOENT") throw error;
    return { honoured: [] };
  }
  if (own) {
    appendWriterEvent(root, {
      event: "migrated",
      actorId,
      ...ownerFields(writer.owner),
    });
    return {
      honoured: [],
      ...(dead || writer.liveness ? { liveness: "unavailable" as const } : {}),
    };
  }
  return { honoured: [], reclaimed: writer };
}
/**
 * Reserve or refresh this session's lock. Only a foreign lock whose recorded
 * owner is dead is reclaimed, and every reclaim is logged; a live or unknown
 * holder keeps the lock until it finishes or an operator releases it. Every
 * step acts only on the observed instance, so contenders serialize through
 * the filesystem rather than through a guard that could itself be abandoned.
 */
function reserveHarnessWriter(
  root: string,
  input: HarnessInput,
  actorId: string,
  owner?: HarnessProcess,
): readonly HarnessWriter[] {
  return withWriterRegistration(
    root,
    () => reserveWriterWhileRegistered(root, input, actorId, owner),
    { repository: targetState.getStore()?.launchpad ?? root },
  );
}
function reserveWriterWhileRegistered(
  root: string,
  input: HarnessInput,
  actorId: string,
  owner?: HarnessProcess,
): readonly HarnessWriter[] {
  mkdirSync(harnessStateDirectory(root), { recursive: true, mode: 0o700 });
  const legacy = migrateLegacyWriter(root, actorId);
  if (legacy.honoured.length) {
    // An honoured legacy holder is a writer; this session acquires nothing.
    const observation = observeWriterLock(root);
    return observation.state === "held"
      ? [...legacy.honoured, observation.instance.writer]
      : legacy.honoured;
  }
  let reclaimed = legacy.reclaimed;
  let liveness = legacy.liveness;
  for (let attempt = 0; attempt < 16; attempt++) {
    let observation: WriterObservation;
    try {
      observation = observeWriterLock(root);
    } catch (error) {
      if (errorCode(error) === "ENOENT") continue;
      throw error;
    }
    if (observation.state === "absent") {
      const fresh = acquireHarnessWriter(root, input, actorId, {
        ...(reclaimed ? { reclaimed } : {}),
        ...(liveness ? { liveness } : {}),
        ...(owner ? { owner } : {}),
      });
      if (fresh) return [fresh];
      if (reclaimed) {
        appendWriterEvent(root, {
          event: "retired",
          actorId,
          previous: {
            actorId: reclaimed.actorId,
            ...ownerFields(reclaimed.owner),
          },
        });
        reclaimed = undefined;
      }
      continue;
    }
    const { instance } = observation;
    const writer = instance.writer;
    if (writer.actorId === actorId) {
      let updated: HarnessWriter | undefined;
      let event: Record<string, unknown> | undefined;
      let journal: Record<string, unknown> | undefined;
      if (!writer.owner) {
        updated = {
          ...writer,
          owner: owner ?? harnessHostProcess(),
          reservedAt: writer.reservedAt ?? new Date().toISOString(),
        };
        event = { event: "owner-recorded", actorId, owner: updated.owner };
      } else if (ownerDead(writer)) {
        // This session is running its hook, so the recorded owner was not its process.
        updated = { ...writer, liveness: "unavailable" };
        event = { event: "liveness-unavailable", actorId, owner: writer.owner };
        journal = { writerLivenessUnavailable: writer.owner };
      }
      if (!updated) {
        for (const stale of instance.superseded)
          unlinkIfPresent(join(writerLockDirectory(root), stale));
        return [writer];
      }
      const refreshed = refreshWriterInstance(root, instance, updated);
      if (!refreshed) {
        // The slot changed hands; a distrusted identity stays distrusted if it acquires again.
        if (updated.liveness) liveness = "unavailable";
        continue;
      }
      appendWriterEvent(root, event!);
      if (journal) record(root, input, journal);
      return [refreshed.writer];
    }
    if (ownerDead(writer)) {
      if (!retireWriterInstance(root, instance)) continue;
      const fresh = acquireHarnessWriter(root, input, actorId, {
        reclaimed: writer,
        ...(liveness ? { liveness } : {}),
        ...(owner ? { owner } : {}),
      });
      if (fresh) return [fresh];
      appendWriterEvent(root, {
        event: "retired",
        actorId,
        previous: { actorId: writer.actorId, ...ownerFields(writer.owner) },
      });
      continue;
    }
    return [writer];
  }
  throw new Error("Writer reservation recovery exceeded its retry budget");
}
/** Lifecycle dispatches reserve before they can append a control event. */
export function reserveCodexDispatchWriter(
  root: string,
  sessionId: string,
): HarnessWriterView {
  if (!sessionId)
    throw new Error("Codex session id is required for writer reservation");
  const input: HarnessInput = {
    cwd: root,
    session_id: sessionId,
    hook_event_name: "UserPromptSubmit",
  };
  const actorId = sessionKey(input);
  // WO-168 (WO-166-D014): a dispatch refused after its reservation was placed
  // leaves the worktree as it found it. A reservation this session already
  // held, or one that cannot be observed, is not this dispatch's to release.
  let held = true;
  try {
    held = observeWriterHolder(root).writer?.actorId === actorId;
  } catch {
    // The reservation below names what could not be read.
  }
  let writers: readonly HarnessWriter[];
  try {
    writers = reserveHarnessWriter(root, input, actorId, codexHostProcess());
  } catch (error) {
    if (!held)
      try {
        releaseHarnessWriter(root, input);
      } catch {
        // The refusal names the first failure; writer --show reports the rest.
      }
    throw error;
  }
  const foreign = writers.find((writer) => writer.actorId !== actorId);
  if (foreign) throw new Error(writerRefusal(foreign));
  return harnessWriterView(root);
}
/**
 * A dispatch that stopped lets its writer go. When a Codex session's role
 * command ends without its completion event, or its turn ends with that event
 * still outstanding, the host process that stays open must not keep every
 * other session out: this session's own reservation is released and the stop
 * is journaled. Another session's reservation is never touched.
 */
export function releaseStoppedDispatch(
  root: string,
  sessionId: string,
  stop: Readonly<Record<string, unknown>>,
): { readonly held: boolean; readonly released: boolean } {
  if (!sessionId)
    throw new Error("A session id is required to release a stopped dispatch");
  const input: HarnessInput = {
    cwd: root,
    session_id: sessionId,
    hook_event_name: "Stop",
  };
  const actorId = sessionKey(input);
  const held = observeWriterHolder(root).writer?.actorId === actorId;
  if (held) releaseHarnessWriter(root, input);
  const released =
    held && observeWriterHolder(root).writer?.actorId !== actorId;
  record(root, input, {
    dispatchStopped: { ...stop, writerHeld: held, writerReleased: released },
  });
  return { held, released };
}

export class HarnessWriterOccupied extends Error {}

/** Hold the writer in the same state lane as the worktree's sessions. An
 * existing reservation of this session survives the command. */
export async function withHarnessCommandWriter<T>(
  root: string,
  sessionId: string,
  operation: () => T | Promise<T>,
  launchpad = root,
): Promise<T> {
  return inPhaseWorktree(root, launchpad, async () => {
    const input: HarnessInput = {
      cwd: root,
      session_id: sessionId,
      hook_event_name: "PreToolUse",
    };
    const actorId = sessionKey(input);
    const prior = harnessWriterView(root);
    const held = prior.reserved && prior.actorId === actorId;
    const self = processTable().find((row) => row.pid === process.pid);
    try {
      const writers = reserveHarnessWriter(root, input, actorId, {
        pid: process.pid,
        ...(self ? { startedAt: self.startedAt } : {}),
        source: "parent",
      });
      const foreign = writers.find((writer) => writer.actorId !== actorId);
      if (foreign) throw new HarnessWriterOccupied(writerRefusal(foreign));
      return await operation();
    } finally {
      if (!held) releaseHarnessWriter(root, input);
    }
  });
}
export const harnessSubject = gateTreeHash;

/** The span within which a file's times cannot tell two writes apart: the
 * coarsest timestamp of a file system the kit runs on (two seconds), which
 * also covers a kernel clock that runs a little behind the process's. */
export const OUTPUT_STATE_TICK_MS = 2000;
/** What the file system reported for an output when its hash was computed
 * (device, inode, size, modification time and change time, as one string),
 * that hash, and when the entry was made. */
export type OutputState = readonly [state: string, hash: string, at: number];
/** The file states an authorship snapshot starts from and leaves, with what
 * it read: a file whose state is the entry's, and whose times lie more than a
 * tick before the entry was made, keeps the entry's hash unread. A file
 * written within that tick is read again, because a second write of the same
 * size could have left the same times. */
export interface OutputStateCache {
  states: Record<string, OutputState>;
  filesRead: number;
  bytesRead: number;
}

export function harnessOutputs(
  root: string,
  since = "HEAD",
  cache?: OutputStateCache,
): readonly { path: string; hash: string; bytes: number }[] {
  const changed = [
    ...git(
      root,
      ["diff", since, "--name-only", "--diff-filter=AM", "-z"],
      true,
    ).split("\0"),
    ...git(root, ["ls-files", "--others", "--exclude-standard", "-z"]).split(
      "\0",
    ),
  ].filter(Boolean);
  const next: Record<string, OutputState> = {};
  const outputs = [...new Set(changed)].sort().flatMap((path) => {
    const absolute = contained(root, path);
    if (!existsSync(absolute)) return [];
    // The entry's time is taken before the file's state: a write after it
    // leaves times within the tick, and the file is read again.
    const at = Date.now();
    const info = lstatSync(absolute, { bigint: true });
    if (!info.isFile()) return [];
    const state = [
      info.dev,
      info.ino,
      info.size,
      info.mtimeNs,
      info.ctimeNs,
    ].join(":");
    const known = cache?.states[path];
    const latest = info.mtimeNs > info.ctimeNs ? info.mtimeNs : info.ctimeNs;
    if (
      known &&
      known[0] === state &&
      Number(latest / 1_000_000n) + OUTPUT_STATE_TICK_MS < known[2]
    ) {
      next[path] = known;
      return [{ path, hash: known[1], bytes: Number(info.size) }];
    }
    const bytes = readFileSync(absolute);
    const hash = feedbackContentHash(bytes);
    if (cache) {
      cache.filesRead += 1;
      cache.bytesRead += bytes.length;
      next[path] = [state, hash, at];
    }
    return [{ path, hash, bytes: bytes.length }];
  });
  if (cache) cache.states = next;
  return outputs;
}

export function harnessOutputObligations(
  root: string,
  session: HarnessSession,
) {
  const budget = readJson<{ limits?: { readCapBytes?: number } }>(
    join(root, "docs/control/budgets.json"),
    {},
  );
  const cap = budget.limits?.readCapBytes ?? 65_536;
  const paths = [...new Set(session.authoredPaths ?? [])].sort();
  const attributes = paths.length
    ? git(root, [
        "check-attr",
        "-z",
        "dotln-generated",
        "dotln-check",
        "--",
        ...paths,
      ]).split("\0")
    : [];
  const generated = new Set<string>();
  const checks = new Map<string, string>();
  for (let i = 0; i + 2 < attributes.length; i += 3) {
    const value = attributes[i + 2]!;
    if (
      attributes[i + 1] === "dotln-generated" &&
      !["unspecified", "unset"].includes(value)
    )
      generated.add(attributes[i]!);
    if (
      attributes[i + 1] === "dotln-check" &&
      /^suite:[a-z][a-z0-9-]*$/.test(value)
    )
      checks.set(attributes[i]!, value);
  }
  return paths.flatMap((path) => {
    const absolute = contained(root, path);
    if (!existsSync(absolute) || !lstatSync(absolute).isFile()) return [];
    const bytes = readFileSync(absolute);
    return [
      {
        path,
        hash: feedbackContentHash(bytes),
        bytes: bytes.length,
        ...(checks.has(path) ? { checkId: checks.get(path)! } : {}),
        obligation:
          generated.has(path) || bytes.length > cap
            ? ("check" as const)
            : ("read" as const),
      },
    ];
  });
}
const outputSnapshot = (root: string) =>
  Object.fromEntries(
    harnessOutputs(root).map(({ path, hash }) => [path, hash]),
  );
function observeAuthorship(
  input: HarnessInput,
  root: string,
  session: HarnessSession,
) {
  if (
    !["Edit", "Write", "Bash", "NotebookEdit"].includes(input.tool_name ?? "")
  )
    return;
  const started = performance.now();
  const cache: OutputStateCache = {
    states: session.outputStates ?? {},
    filesRead: 0,
    bytesRead: 0,
  };
  const outputs = harnessOutputs(root, "HEAD", cache);
  session.outputStates = cache.states;
  const snapshot = Object.fromEntries(
    outputs.map(({ path, hash }) => [path, hash]),
  );
  if (input.hook_event_name === "PreToolUse") session.beforeOutputs = snapshot;
  else {
    if (!session.beforeOutputs)
      throw new Error("Output authorship lacks a before-tool observation");
    const changed = Object.keys(snapshot).filter(
      (path) => snapshot[path] !== session.beforeOutputs![path],
    );
    session.authoredPaths = [
      ...new Set([...(session.authoredPaths ?? []), ...changed]),
    ];
    // A snapshot delta establishes an output obligation, not who made the
    // change. Credit a read only when this tool named the changed destination.
    // Opaque commands and explicit observations still owe an actual read.
    const namedWrites = new Set<string>();
    try {
      const known = knownWriteDestinations(input, root, undefined, {
        directory: input.cwd,
      });
      for (const { physical } of known?.destinations ?? [])
        if (withinRoot(root, physical))
          namedWrites.add(relative(root, physical));
    } catch {
      // Unresolved destinations cannot prove this actor's authorship.
    }
    const toolFailed =
      input.tool_response?.success === false ||
      input.tool_response?.is_error === true;
    for (const path of changed) {
      if (toolFailed) continue;
      if (!namedWrites.has(path)) continue;
      const hash = snapshot[path]!;
      if (
        !session.reads.some((read) => read.path === path && read.hash === hash)
      )
        session.reads.push({
          path,
          hash,
          evidenceRef: "host:observed-output-write",
        });
    }
    session.beforeOutputs = snapshot;
  }
  return {
    durationMs: performance.now() - started,
    files: outputs.length,
    bytes: outputs.reduce((total, output) => total + output.bytes, 0),
    commands: 2,
    // What this snapshot read; the rest kept the hash of an unchanged state.
    filesRead: cache.filesRead,
    bytesRead: cache.bytesRead,
  };
}

/** Explicit entry for harnesses without automatic hooks. Existing dirt is a
 * baseline, unless a mid-upgrade session explicitly adopts its current outputs.
 */
export function openOverrideAdvisory(root: string): string | null {
  const directory = join(
    tmpdir(),
    `dotln-operator-control-${process.getuid?.() ?? "user"}`,
  );
  let names: string[];
  let worktree: string;
  try {
    names = readdirSync(directory);
    worktree = realpathSync(root);
  } catch {
    return null;
  }
  const entries: string[] = [];
  for (const name of names) {
    if (!/^[a-f0-9]{64}\.json$/.test(name)) continue;
    try {
      const path = join(directory, name);
      if (!lstatSync(path).isFile()) continue;
      const saved = JSON.parse(readFileSync(path, "utf8"));
      if (
        saved.version === 1 &&
        saved.worktree === worktree &&
        ["analysis", "override"].includes(saved.mode) &&
        typeof saved.override?.enteredAt === "string" &&
        Number.isFinite(Date.parse(saved.override.enteredAt))
      )
        entries.push(saved.override.enteredAt);
    } catch {
      // An unreadable recovery record is not a new workflow gate.
    }
  }
  if (!entries.length) return null;
  entries.sort();
  return `DotLn advisory: an operator override entered ${entries[0]} remains open in this worktree; inspect its session and exit with operator override: off when recovery is complete.`;
}
export function beginHarnessSession(
  root: string,
  sessionId: string,
  role: string,
  adoptCurrent: boolean | readonly string[] = false,
  drivenOrder?: string,
) {
  return enterHarnessSession(
    root,
    sessionId,
    role,
    adoptCurrent,
    false,
    root,
    drivenOrder,
  );
}

function enterHarnessSession(
  root: string,
  sessionId: string,
  role: string,
  adoptCurrent: boolean | readonly string[],
  allowRoleless: boolean,
  controlRoot = root,
  // A router runs in main, where no order is selected, so it is told its order.
  drivenOrder?: string,
) {
  if (
    ![
      "executor",
      "verifier",
      "reviewer",
      "release-close",
      "planner",
      "refuter",
      "router",
    ].includes(role) ||
    !sessionId
  )
    throw new Error("Invalid harness session");
  const input: HarnessInput = {
    cwd: root,
    session_id: sessionId,
    hook_event_name: "UserPromptSubmit",
  };
  const present =
    lstatSync(statePath(root, input), { throwIfNoEntry: false }) !== undefined;
  if (present && !allowRoleless)
    throw new Error("Session already began; do not erase its observations");
  const prior = readJson<HarnessSession | null>(
    statePath(root, input),
    null,
    true,
  );
  if (present && (!prior || typeof prior !== "object" || Array.isArray(prior)))
    throw new Error("Invalid existing harness session state");
  if (prior && (!allowRoleless || prior.role))
    throw new Error("Session already began; do not erase its observations");
  const snapshot = outputSnapshot(root);
  const adopted = Array.isArray(adoptCurrent)
    ? [...new Set(adoptCurrent)]
    : adoptCurrent
      ? Object.keys(snapshot)
      : [];
  if (adopted.some((path) => typeof path !== "string" || !(path in snapshot)))
    throw new Error(
      "Adopted outputs must name current changed files; inherited paths are not inferred",
    );
  const control = harnessControl(controlRoot);
  const expected =
    role === "executor"
      ? control.phase === "repairing"
        ? "RepairCompleted"
        : "ImplementationReady"
      : role === "verifier"
        ? "VerificationCompleted"
        : role === "reviewer"
          ? "FinalReviewCompleted"
          : null;
  const session: HarnessSession = {
    ...prior,
    role,
    intent:
      role === "executor"
        ? `resume: ${control.phase === "repairing" ? "fix" : "next"}`
        : role === "verifier"
          ? "resume: verify"
          : role === "reviewer"
            ? "resume: final review"
            : role === "release-close"
              ? "resume: release close"
              : role,
    ...(drivenOrder || control.workOrder
      ? { workOrder: drivenOrder ?? control.workOrder! }
      : {}),
    ...(expected && !["closed", "withdrawn"].includes(control.phase)
      ? { expectedEvent: expected }
      : {}),
    startedAt: prior?.startedAt ?? new Date().toISOString(),
    usageSessionKey:
      prior?.usageSessionKey ??
      usageSessionKey(process.env.CODEX_THREAD_ID || sessionId),
    startingEventCount: localEvents(controlRoot, control.workOrder).length,
    startingRevision: git(root, ["rev-parse", "HEAD"]).trim(),
    reads: prior?.reads ?? [],
    beforeOutputs: prior?.beforeOutputs ?? snapshot,
    authoredPaths: [...new Set([...(prior?.authoredPaths ?? []), ...adopted])],
  };
  // A router begun by the command drives the order it was given, and is
  // bound by that drive's line as the prompt route binds one: a second
  // session of the same drive keeps its start, on either route, and a drive
  // of another order shares none.
  const drive =
    role === "router" && drivenOrder ? `drive: ${drivenOrder}` : null;
  const opened = bindDispatchBound(
    root,
    session,
    role,
    drive ?? session.intent ?? role,
    drive ? null : control.workOrder,
  );
  writeJson(statePath(root, input), session);
  const counterWarning = initializeSubagentCounter(
    harnessStateDirectory(root),
    sessionId,
  );
  if (counterWarning)
    process.stderr.write(`DotLn advisory: subagent ${counterWarning}.\n`);
  try {
    record(root, input, {
      role,
      source: adopted.length
        ? "actor-attested-upgrade-authorship"
        : "explicit-session-entry",
      adoptedPaths: adopted,
      ...(opened ? { opensDispatch: opened } : {}),
    });
  } catch (error) {
    // An entry that cannot record its observation leaves no session behind, so
    // a readback says no-session and the entry can be retried (WO-153).
    if (prior) writeJson(statePath(root, input), prior);
    else unlinkIfPresent(statePath(root, input));
    throw error;
  }
  const override = openOverrideAdvisory(root);
  if (override) process.stderr.write(`${override}\n`);
  const scratch = ensureHarnessSessionScratch(sessionId, root);
  if (scratch.advisory) process.stderr.write(`${scratch.advisory}\n`);
  const advisory = dispatchBindingAdvisory(session);
  if (advisory) process.stderr.write(`${advisory}\n`);
  return {
    session: sessionKey(input),
    scratch: scratch.path,
    inheritedOutputs: Object.keys(snapshot).length - adopted.length,
  };
}

/** Lifecycle dispatches use the existing session without rewriting its entry
 * observation when a Codex thread repeats the same dispatch.
 */
export function beginHarnessSessionOnce(
  root: string,
  sessionId: string,
  role: string,
  controlRoot = root,
) {
  try {
    return enterHarnessSession(root, sessionId, role, false, true, controlRoot);
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Session already began; do not erase its observations"
    )
      return null;
    throw error;
  }
}

/** Collection serves explicit sessions and hooks; missing counters are an
 * observation, never a completion refusal. Transcript contents stay private. */
export function measureHarnessSessionUsage(
  root: string,
  session: HarnessSession,
  key: string,
  transcriptPath?: string,
  copilotSessionId?: string,
) {
  if (!session.role || !session.startedAt)
    throw new Error(
      "Token measurement requires an active role and dispatch start",
    );
  const sourceKey =
    session.usageSessionKey ??
    (process.env.CODEX_THREAD_ID
      ? usageSessionKey(process.env.CODEX_THREAD_ID)
      : key);
  let observation: ReturnType<typeof usageObservation> & { cause?: string };
  try {
    observation = collectSessionUsage(root, {
      sessionKey: sourceKey,
      since: session.startedAt,
      ...(transcriptPath ? { transcriptPath } : {}),
      ...(copilotSessionId ? { sessionId: copilotSessionId } : {}),
    });
  } catch {
    observation = {
      ...usageObservation([]),
      observedAt: new Date().toISOString(),
      scope: "dispatch",
      cause: "session-counters-unavailable",
    };
    process.stderr.write(
      "DotLn advisory: process-cost counters unavailable; recorded unknown.\n",
    );
  }
  recordUsageObservation(root, {
    workOrder: session.workOrder ?? null,
    role: session.role,
    ...(!session.workOrder
      ? { dispatch: `session-${session.startedAt.replace(/[^0-9]/g, "")}` }
      : {}),
    sessionKey: sourceKey,
    startedAt: session.startedAt,
    durationMs: Date.now() - Date.parse(session.startedAt),
    observation,
  });
  return {
    ...observation,
    subagents: subagentUsage(root, harnessStateDirectory(root), key, true),
    ...(drivenWorkerContext() ? { driven: drivenSubagentUsage() } : {}),
  };
}

export function measureHarnessUsage(root: string, sessionId: string) {
  const input = { session_id: sessionId } as HarnessInput;
  const session = readJson<HarnessSession | null>(
    statePath(root, input),
    null,
    true,
  );
  const copilot = currentCopilotSession(root, { sessionId });
  if (
    (!session?.role || !session.startedAt) &&
    (process.env.COPILOT_AGENT_SESSION_ID || copilot.available)
  ) {
    process.stderr.write(
      "DotLn advisory: process-cost dispatch unavailable; reported unknown.\n",
    );
    return {
      ...usageObservation([]),
      observedAt: new Date().toISOString(),
      cause: "active-dispatch-unavailable",
      currentSession: copilot,
      subagents: subagentUsage(root, harnessStateDirectory(root), sessionId),
    };
  }
  if (!session)
    throw new Error("Begin the harness session before measuring usage");
  return {
    ...measureHarnessSessionUsage(
      root,
      session,
      sessionKey(input),
      undefined,
      copilot.available ? sessionId : undefined,
    ),
    subagents: subagentUsage(root, harnessStateDirectory(root), sessionId),
    ...(copilot.available ? { currentSession: copilot } : {}),
  };
}

export function observeHarnessSession(root: string, sessionId: string) {
  const input: HarnessInput = {
    cwd: root,
    session_id: sessionId,
    hook_event_name: "PostToolUse",
    tool_name: "Bash",
  };
  const session = readJson<HarnessSession | null>(
    statePath(root, input),
    null,
    true,
  );
  if (!session)
    throw new Error("Begin the harness session before observing outputs");
  const before = session.reads.length;
  const authorship = observeAuthorship(input, root, session);
  record(root, input, {
    role: session.role,
    source: "explicit-authorship-observation",
    authorship,
    receipts: session.reads.slice(before),
  });
  writeJson(statePath(root, input), session);
  return harnessOutputObligations(root, session);
}

/** The explicit adapter consumes the actual bounded reader's delivered stdout. */
export function observeHarnessDelivery(
  root: string,
  sessionId: string,
  delivered: string,
) {
  const value = JSON.parse(delivered) as {
    path: string;
    offset: number;
    nextOffset: number;
  };
  const expected = readHarnessOutput(
    root,
    value.path,
    value.offset,
    Math.max(4, value.nextOffset - value.offset),
  );
  if (JSON.stringify(JSON.parse(delivered)) !== JSON.stringify(expected))
    throw new Error("Delivered output differs from current bytes");
  const input: HarnessInput = {
    cwd: root,
    session_id: sessionId,
    hook_event_name: "PostToolUse",
    tool_name: "Bash",
  };
  const session = readJson<HarnessSession | null>(
    statePath(root, input),
    null,
    true,
  );
  if (!session) throw new Error("Missing output-reader session");
  admitReadBytes(
    session,
    expected.path,
    readFileSync(contained(root, expected.path)),
    expected.offset,
    expected.nextOffset,
  );
  writeJson(statePath(root, input), session);
  record(root, input, {
    source: "explicit-tool-delivery",
    receipts: session.reads,
    byteReads: session.byteReads,
  });
}

const outputReadLimit = 16_384;
export function harnessOutputReadArgs(args: readonly string[]): {
  path: string;
  offset: number;
  length: number;
} {
  const [path, ...flags] = args;
  if (!path || flags.length % 2)
    throw new Error(
      "usage: harness read-output <path> [--offset <byte>] [--length <bytes>]",
    );
  const values = new Map<string, number>();
  for (let index = 0; index < flags.length; index += 2) {
    const flag = flags[index]!;
    const value = flags[index + 1]!;
    if (
      !["--offset", "--length"].includes(flag) ||
      values.has(flag) ||
      !/^\d+$/.test(value) ||
      !Number.isSafeInteger(Number(value))
    )
      throw new Error("Invalid output read range");
    values.set(flag, Number(value));
  }
  return {
    path,
    offset: values.get("--offset") ?? 0,
    length: values.get("--length") ?? 8192,
  };
}

/** A bounded delivery, never a read receipt. Only the post-tool observer admits it. */
export function readHarnessOutput(
  root: string,
  path: string,
  offset = 0,
  length = 8192,
) {
  const absolute = contained(root, path);
  path = relative(root, absolute);
  const visible = git(root, [
    "ls-files",
    "--cached",
    "--others",
    "--exclude-standard",
    "-z",
  ]).split("\0");
  if (!visible.includes(path) || !lstatSync(absolute).isFile())
    throw new Error("Output reader requires a Git-visible regular file");
  const bytes = readFileSync(absolute);
  if (
    !Number.isSafeInteger(offset) ||
    !Number.isSafeInteger(length) ||
    offset < 0 ||
    offset > bytes.length ||
    length < 4 ||
    length > outputReadLimit ||
    (offset < bytes.length && (bytes[offset]! & 0xc0) === 0x80)
  )
    throw new Error("Invalid output byte range or UTF-8 boundary");
  let end = Math.min(bytes.length, offset + length);
  while (end < bytes.length && (bytes[end]! & 0xc0) === 0x80) end--;
  const content = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(bytes.subarray(offset, end));
  return {
    contract: "harness-output-read-v1",
    path,
    hash: feedbackContentHash(bytes),
    offset,
    nextOffset: end,
    totalBytes: bytes.length,
    content,
  };
}

function outputReadCommand(command: unknown) {
  if (typeof command !== "string") return null;
  // Direct invocation only: shell composition, substitutions and interpreters
  // cannot turn model-authored stdout into a host-observed delivery.
  const match =
    /^node scripts\/harness\.mjs read-output (?:'([^'\n]+)'|"([^"$\x60\\\n]+)"|([a-zA-Z0-9_./-]+))((?: --(?:offset|length) \d+)*)$/.exec(
      command,
    );
  if (!match) return null;
  return harnessOutputReadArgs([
    match[1] ?? match[2] ?? match[3]!,
    ...match[4]!.trim().split(/\s+/).filter(Boolean),
  ]);
}

function admitReadBytes(
  session: HarnessSession,
  path: string,
  contents: Buffer,
  startByte: number,
  endByte: number,
): void {
  const hash = feedbackContentHash(contents);
  const ranges = (session.byteReads ??= []);
  ranges.push({ path, hash, startByte, endByte });
  let covered = 0;
  for (const range of ranges
    .filter((range) => range.path === path && range.hash === hash)
    .sort((a, b) => a.startByte - b.startByte)) {
    if (range.startByte > covered) return;
    covered = Math.max(covered, range.endByte);
  }
  if (
    covered === contents.length &&
    !session.reads.some((read) => read.path === path && read.hash === hash)
  )
    session.reads.push({
      path,
      hash,
      evidenceRef: "host:observed-output-ranges",
    });
}

export function runHarnessEvidence(
  root: string,
  pendingVerdict?: string,
): readonly HarnessCheck[] {
  const active = beginGateRun(
    root,
    pendingVerdict === "fail" ? "git diff --check" : "npm test",
  );
  try {
    return runHarnessEvidenceChecks(root, active.stopRequested, pendingVerdict);
  } finally {
    active.release();
  }
}

function runHarnessEvidenceChecks(
  root: string,
  stopRequested: () => boolean = () => false,
  pendingVerdict?: string,
): readonly HarnessCheck[] {
  const treeHash = gateTreeHash(root);
  // A stop request ends the gate at the next check boundary; an ended check
  // is neither a pass nor a recorded failure. The nested runner may have
  // recorded its completed tasks as a stopped row, which supplies no pass;
  // the message names that row when it exists.
  const honourStop = (checkId: string, startedAt?: number) => {
    if (!stopRequested()) return;
    const stopped = [...readGateChecks(root, treeHash)]
      .reverse()
      .find(
        (row: ReturnType<typeof readGateChecks>[number]) =>
          row.checkId === checkId &&
          startedAt !== undefined &&
          Date.parse(row.recordedAt) >= startedAt &&
          (row as { stopped?: boolean }).stopped === true,
      );
    throw new Error(
      `Gate stopped by request during ${checkId}; ${stopped ? `the runner recorded its completed tasks as a stopped row (${stopped.evidenceRef}), which supplies no pass` : "no check recorded"}`,
    );
  };
  // Explicit evidence remains a useful product-gate command. Completion uses
  // its own inline diff check and never requests this gate.
  const codeIdentity = gateCodeIdentity(root);
  const required =
    pendingVerdict === "fail"
      ? ["git diff --check"]
      : ["npm test", "git diff --check"];
  const commands = [
    {
      checkId: "npm test",
      executable: "npm",
      args: ["test"],
    },
    {
      checkId: "git diff --check",
      executable: "git",
      args: ["diff", "--check"],
    },
  ].filter((command) => required.includes(command.checkId));
  const runs = commands.map(({ checkId, executable, args }) => {
    const cached = findGateCheck(root, checkId, treeHash);
    if (cached) return cached;
    honourStop(checkId);
    const started = Date.now();
    // The time limits the run starts under, recorded on the row this command
    // writes when the runner's own row cannot be found, as the runner records
    // them: such a row stands only under the limits it ran under.
    const limitsDigest =
      checkId === "npm test" ? timeLimitsDigest(root) : undefined;
    // Each check's limit is a row of the time-limit table, as this root's
    // file sets it; null is a limit the root turned off.
    const limitKey =
      checkId === "npm test" ? "evidence.npm-test" : "evidence.diff-check";
    const limitMs = timeLimit(root, limitKey);
    const run = spawnSync(executable, args, {
      cwd: root,
      encoding: "utf8",
      ...(limitMs === null ? {} : { timeout: limitMs }),
      maxBuffer: 32 * 1024 * 1024,
    });
    process.stdout.write(run.stdout ?? "");
    process.stderr.write(run.stderr ?? "");
    honourStop(checkId, started);
    const durationMs = Date.now() - started;
    if (run.error)
      process.stderr.write(
        `Suite ${checkId} failed after ${formatDuration(durationMs)}: ${run.error.message}${endedForTime(run) ? `. ${timeLimitMiss(root, limitKey, limitMs)}` : ""}\n`,
      );
    if (run.status === 0) {
      const recorded = findGateCheck(root, checkId, treeHash);
      if (recorded) return recorded;
    }
    return {
      checkId,
      subject: checkId === "npm test" ? codeIdentity : treeHash,
      treeHash,
      ...(checkId === "npm test" ? { codeIdentity } : {}),
      ...(limitsDigest === undefined ? {} : { timeLimitsDigest: limitsDigest }),
      ...(checkId === "npm test" && timeLimitsDigest(root) !== limitsDigest
        ? { timeLimitsUnchanged: false }
        : {}),
      durationMs,
      exitCode: run.status ?? 1,
      executed: true,
      evidenceRef: `host-check:${digest(checkId + treeHash)}`,
      recordedAt: new Date().toISOString(),
    };
  });
  if (
    gateTreeHash(root) !== treeHash ||
    gateCodeIdentity(root) !== codeIdentity
  )
    throw new Error("Source changed during required checks");
  recordGateChecks(root, runs);
  return runs;
}

const shellQuote = (value: string) => `'${value.replaceAll("'", `'\\''`)}'`;
/** Usage writes only the caller's ignored observation, not repository source. */
function managedUsageCommand(
  input: HarnessInput,
  session: HarnessSession,
): boolean {
  if (input.tool_name !== "Bash" || !session.role || !input.session_id)
    return false;
  const id = input.session_id;
  const commands = [`node scripts/harness.mjs usage ${shellQuote(id)}`];
  if (/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}$/.test(id))
    commands.push(`node scripts/harness.mjs usage ${id}`);
  return commands.includes(String(input.tool_input?.command ?? ""));
}
function metadataCommand(command: string, repositoryCommands = true): boolean {
  if (repositoryCommands && outputReadCommand(command) !== null) return true;
  if (
    repositoryCommands &&
    /^(?:npm run plan --|node scripts\/refute-plan\.mjs) start [a-z][a-z0-9-]*$/.test(
      command,
    )
  )
    return true;
  const commands = command.split(/\s*(?:&&|\n)\s*/).map((part) => part.trim());
  return (
    commands.length > 0 &&
    commands.every(
      (part) =>
        [
          "pwd",
          "pwd -P",
          "git rev-parse --show-toplevel",
          "git rev-parse --abbrev-ref HEAD",
          "git status --short",
          "git status --short --branch",
          "git diff --check",
          "git worktree list --porcelain",
          ...(repositoryCommands
            ? ["node scripts/harness.mjs writer --show"]
            : []),
        ].includes(part) ||
        (repositoryCommands &&
          /^(?:node scripts\/resume\.mjs|npm run (?:--silent resume|resume(?: --silent)?) --) (?:status(?: --json)?|times|usage(?: --json)?|briefing|next|release-close)$/.test(
            part,
          )),
    )
  );
}
function routerDriverCommand(
  root: string,
  command: string,
  launchOnly = false,
): boolean {
  const words = plainShellWords(command);
  if (
    !words ||
    words[0] !== "node" ||
    resolve(root, words[1] ?? "") !== join(root, "scripts/drive.mjs")
  )
    return false;
  const args = words.slice(2);
  // Status and the account of the last drive read; neither launches.
  if (args[0] === "status" || args[0] === "why") {
    if (launchOnly) return false;
    args.shift();
  }
  return (
    /^WO-\d{3}$/.test(args[0] ?? "") &&
    (args.length === 1 ||
      (args.length === 3 &&
        args[1] === "--host" &&
        ["claude", "codex"].includes(args[2]!)))
  );
}
/**
 * Writer facts for one tool invocation. Metadata and managed-usage commands
 * reserve nothing; a non-router's other shell or write invocation
 * reserves or refreshes this session's writer and reports every holder. The
 * reservation journals under the observed event, so a prompt dispatch admitted
 * through its equivalent invocation records its acquisition against the prompt.
 */
function writerIsolationFacts(
  root: string,
  invocation: HarnessInput,
  session: HarnessSession,
  observed: HarnessInput = invocation,
): Extract<FeedbackBoundaryRequest, { readonly kind: "writer-isolation" }> {
  const actorId = sessionKey(observed);
  const command = String(invocation.tool_input?.command ?? "");
  // The refusal's own remedy runs where the refusal is read: the view from
  // any session, and the release of a holder the process table proves
  // exited, which it retires and logs instead of this session reclaiming it
  // first. A live or unknown holder's release stays the operator's.
  const recovery =
    invocation.tool_name === "Bash"
      ? writerRecoveryCommand(root, command)
      : null;
  if (
    invocation.tool_name === "Bash" &&
    (metadataCommand(command) ||
      recovery === "show" ||
      (recovery === "release" && staleForeignWriter(root, actorId)) ||
      (session.role === "router" &&
        (routerDriverCommand(root, command) || listedRead(root, command))) ||
      managedUsageCommand(invocation, session) ||
      (targetState.getStore()?.root === root &&
        drivenWorkerContext() &&
        (drivenTargetRead(root, command) ||
          drivenResearchCommandKind(command))))
  )
    return { ...feedbackWriterFacts(root, actorId, []), writable: false };
  // A router cannot become a writer while attempting an unsupported command.
  // Observe existing ownership so its foreign-writer refusal still applies.
  if (session.role === "router") {
    const { writer } = observeWriterHolder(root);
    return feedbackWriterFacts(root, actorId, writer ? [writer] : []);
  }
  return reserveWriterAtCheckout(root, observed, actorId);
}
/** Reserve or refresh the session's writer where its checkout can own one,
 * and report every holder; a checkout that cannot own one reports none. */
function reserveWriterAtCheckout(
  root: string,
  observed: HarnessInput,
  actorId: string,
): Extract<FeedbackBoundaryRequest, { readonly kind: "writer-isolation" }> {
  const location = feedbackWriterFacts(root, actorId, []);
  const target = targetState.getStore();
  // Detached source writers have a destination branch bound by a live host
  // route. Ordinary detached checkouts still cannot acquire a writer slot.
  const branch =
    location.branch === "HEAD" && target?.root === root
      ? (sourceChangeWriterBranch(target.launchpad, root) ?? location.branch)
      : location.branch;
  // A command already ineligible to own this checkout must not leave a lock
  // behind when the compiled writer predicate refuses it.
  if (
    location.cwd !== location.gitRoot ||
    location.cwd !== location.worktree ||
    !branch ||
    branch === "HEAD"
  )
    return location;
  return {
    ...feedbackWriterFacts(
      root,
      actorId,
      reserveHarnessWriter(root, observed, actorId),
    ),
    branch,
  };
}

const drivenHelperWrites = `a driven worker's helper agent writes nothing but its session scratch; its worker owns this order's worktrees. Its shell runs reads: ${LIVE_GATE_READ_LIST}`;
const drivenHelper = (input: HarnessInput) =>
  Boolean(input.agent_id) && !lifecycleWorker(input);

// The briefing spells every launchpad command with this literal assignment.
// Only that exact form is removed; any other leading assignment leaves the line
// unparsed, which refuses it.
function drivenCommandWords(command: string, launchpad: string) {
  return plainShellWords(
    [launchpad, shellQuote(launchpad)].reduce(
      (line, spelled) =>
        line.startsWith(`DOTLN_LAUNCHPAD=${spelled} `)
          ? line.slice(`DOTLN_LAUNCHPAD=${spelled} `.length)
          : line,
      command,
    ),
  );
}

function drivenLaunchpadEffect(
  words: readonly string[] | null,
  driven: DrivenWorkerContext,
) {
  const script =
    words && ["node", process.execPath].includes(words[0] ?? "")
      ? words[1]
      : undefined;
  return script?.endsWith(".mjs") &&
    dirname(script) === join(driven.root, "scripts")
    ? drivenCommandEffect(basename(script, ".mjs"), words!.slice(2), driven)
    : null;
}

function drivenTargetRead(root: string, command: string): boolean {
  // A relative script here would be the target's own, so a repository helper
  // reads only through the launchpad's full path, below.
  const reads = liveGateReads(command);
  const driven = drivenWorkerContext();
  return (
    metadataCommand(command, false) ||
    Boolean(
      reads && !reads.helper && (!reads.git || !configuredGitPrograms(root)),
    ) ||
    (driven !== null &&
      drivenLaunchpadEffect(
        drivenCommandWords(command, driven.root),
        driven,
      ) === "read") ||
    [
      "printenv DOTLN_LAUNCHPAD",
      "printenv CLAUDE_EFFORT",
      "printenv DOTLN_LAUNCHPAD CLAUDE_EFFORT",
      "git status",
    ].includes(command.trim())
  );
}

/** A shell call shown to leave the checkout as it was: the live gate's own
 * list, so a router or a helper reads exactly what a gate admits. */
function listedRead(root: string, command: string): boolean {
  const reads = liveGateReads(command);
  return (
    metadataCommand(command, false) ||
    outputReadCommand(command) !== null ||
    Boolean(reads && (!reads.git || !configuredGitPrograms(root)))
  );
}

/** A helper reads, and it may research as its worker's note tells it to. */
function helperShellRead(
  input: HarnessInput,
  root: string,
  driven: DrivenWorkerContext,
): boolean {
  const command = input.tool_input?.command ?? input.tool_input?.cmd;
  if (typeof command !== "string") return false;
  const words = plainShellWords(command);
  return (
    listedRead(root, command) ||
    Boolean(drivenResearchCommandKind(command)) ||
    drivenLaunchpadEffect(
      words && [words[0]!, resolve(root, words[1] ?? ""), ...words.slice(2)],
      driven,
    ) === "read"
  );
}

/** Host fact collection is separate from the sole compiled feedback predicate. */
export function harnessFeedbackFacts(
  policy: CompiledFeedback,
  input: HarnessInput,
  root: string,
  session: HarnessSession,
): readonly FeedbackBoundaryRequest[] {
  const handler = policy.units[0]?.trigger;
  const args = input.tool_input ?? {};
  if (
    handler === "attribution" &&
    ["Bash", "exec_command"].includes(input.tool_name ?? "")
  ) {
    const command = typeof args.command === "string" ? args.command : "";
    return commitMessageInputs(command).map(({ messages, files }) => {
      try {
        return {
          kind: "attribution" as const,
          message: [
            ...messages,
            ...files.map((file) => readFileSync(contained(root, file), "utf8")),
          ].join("\n\n"),
        };
      } catch {
        throw new HarnessCommandRefused(
          "Commit message file bytes unavailable; use a readable contained file",
        );
      }
    });
  }
  // A spawn reserves nothing: the subagent's own writes reserve the writer
  // when they happen, through this same guard.
  if (
    handler === "writer-isolation" &&
    ["shell", "write"].includes(
      harnessToolEffects[input.tool_name as keyof typeof harnessToolEffects] ??
        "unclassified",
    )
  )
    return [writerIsolationFacts(root, input, session)];
  if (
    handler === "suppression-diff" &&
    ["Edit", "Write"].includes(input.tool_name ?? "")
  ) {
    if (typeof args.file_path !== "string")
      throw new HarnessObserverInput("Missing edit path");
    // This comparison owns repository source only. An outside write has no
    // repository baseline and must not be reported as a broken observer input.
    if (!withinRoot(root, prospectiveRealpath(resolve(root, args.file_path))))
      return [];
    const path = relative(root, contained(root, args.file_path));
    const original = input.tool_response?.originalFile;
    const before =
      typeof original === "string"
        ? original
        : git(root, ["show", `HEAD:${path}`], true);
    return [
      {
        kind: "suppression-diff",
        files: [
          { path, before, after: readFileSync(contained(root, path), "utf8") },
        ],
      },
    ];
  }
  if (input.hook_event_name !== "Stop" || !session.expectedEvent) return [];
  const control = harnessControl(root);
  // WO-158: a withdrawal ends the order's completion and evidence duties; the
  // session still reads what it wrote.
  if (control.phase === "withdrawn" && handler !== "output-review") return [];
  if (
    session.role === "executor" &&
    control.phase === "active" &&
    planAwaitsApproval(control.planFirst)
  ) {
    if (handler === "complete-scope")
      return [
        {
          kind: "complete-scope",
          required: ["PlanProposed"],
          completed: ["PlanProposed"],
          remaining: [],
          status: "completed",
        },
      ];
    if (handler === "application-evidence") return [];
  }
  if (handler === "complete-scope") {
    const complete = dispatchAttempt(root, session).completed;
    return [
      {
        kind: "complete-scope",
        required: [session.expectedEvent],
        completed: complete ? [session.expectedEvent] : [],
        remaining: complete ? [] : [session.expectedEvent],
        status: complete ? "completed" : "pending",
      },
    ];
  }
  // A failed verification is a valid completed verification episode, not a pass claim.
  if (
    handler === "application-evidence" &&
    control.latestVerdict === "fail" &&
    ["verifier", "reviewer"].includes(session.role ?? "")
  )
    return [];
  if (handler === "application-evidence") {
    const tree = harnessSubject(root);
    const subject = gateCodeIdentity(root);
    const requiredChecks = ["npm test", "git diff --check"];
    return [
      {
        kind: "application-evidence",
        subject,
        requiredChecks,
        // The product row names current code; the whitespace row must still
        // name the current exact tree. Both witness this subject only after
        // their own identity checks pass.
        runs: requiredChecks.flatMap((check) => {
          const row = findGateCheck(root, check, tree);
          return row ? [{ ...row, subject }] : [];
        }),
      },
    ];
  }
  if (handler === "output-review")
    return [
      {
        kind: "output-review",
        outputs: harnessOutputObligations(root, session).filter(
          (output) => output.obligation === "read",
        ),
        reads: session.reads,
      },
    ];
  return [];
}

function observeRead(
  input: HarnessInput,
  root: string,
  session: HarnessSession,
): readonly ReadRange[] {
  const paths: ReadRange[] = [];
  const args = input.tool_input ?? {};
  if (input.tool_name === "Read" && typeof args.file_path === "string") {
    const path = relative(root, contained(root, args.file_path));
    const file = input.tool_response?.file as
      | {
          content?: string;
          startLine?: number;
          numLines?: number;
          totalLines?: number;
        }
      | undefined;
    const bytes = readFileSync(contained(root, path));
    const contents = new TextDecoder("utf-8", {
      fatal: true,
      ignoreBOM: true,
    }).decode(bytes);
    if (
      !file ||
      !Number.isInteger(file.startLine) ||
      !Number.isInteger(file.numLines)
    )
      throw new HarnessObserverInput("Read response range unavailable");
    paths.push({
      path,
      startLine: file.startLine!,
      // Claude reports the empty line after a trailing newline. It delivers
      // no additional bytes; normalize to the same physical-line convention
      // used by the directed-set accountant, without widening a section.
      endLine: Math.min(
        physicalLines(contents),
        file.startLine! + file.numLines! - 1,
      ),
    });
    const parts = lineParts(contents);
    const start = file.startLine! - 1;
    const end = Math.min(parts.length, start + file.numLines!);
    if (
      start >= 0 &&
      start <= parts.length &&
      file.numLines! >= 0 &&
      start + file.numLines! <= contents.split("\n").length &&
      [parts.length, contents.split("\n").length].includes(file.totalLines!) &&
      typeof file.content === "string" &&
      file.content.replace(/\n$/, "") ===
        parts.slice(start, end).join("").replace(/\n$/, "")
    )
      admitReadBytes(
        session,
        path,
        bytes,
        Buffer.byteLength(parts.slice(0, start).join("")),
        Buffer.byteLength(parts.slice(0, end).join("")),
      );
  }
  const request =
    input.tool_name === "Bash" ? outputReadCommand(args.command) : null;
  if (request && typeof input.tool_response?.stdout === "string") {
    const expected = readHarnessOutput(
      root,
      request.path,
      request.offset,
      request.length,
    );
    let delivered: unknown;
    try {
      delivered = JSON.parse(input.tool_response.stdout);
    } catch {
      throw new HarnessObserverInput(
        "Output read delivery is truncated or unavailable",
      );
    }
    if (
      !delivered ||
      typeof delivered !== "object" ||
      Object.keys(delivered).length !== Object.keys(expected).length ||
      Object.entries(expected).some(
        ([key, value]) => (delivered as Record<string, unknown>)[key] !== value,
      )
    )
      throw new HarnessObserverInput(
        "Output read delivery differs from current bytes",
      );
    const bytes = readFileSync(contained(root, expected.path));
    if (feedbackContentHash(bytes) !== expected.hash)
      throw new HarnessObserverInput("Output changed during read observation");
    const linesBefore = (end: number) =>
      physicalLines(bytes.subarray(0, end).toString("utf8")) +
      (end > 0 && bytes[end - 1] === 10 ? 1 : 0);
    paths.push({
      path: expected.path,
      startLine: expected.offset === 0 ? 1 : linesBefore(expected.offset),
      endLine:
        expected.nextOffset === 0
          ? 0
          : physicalLines(
              bytes.subarray(0, expected.nextOffset).toString("utf8"),
            ),
    });
    admitReadBytes(
      session,
      expected.path,
      bytes,
      expected.offset,
      expected.nextOffset,
    );
  }
  if (
    input.tool_name === "Skill" &&
    typeof args.skill === "string" &&
    /^dotln-[a-z-]+$/.test(args.skill)
  ) {
    const path = `.claude/skills/${args.skill}/SKILL.md`;
    paths.push({
      path,
      startLine: 1,
      endLine: physicalLines(readFileSync(contained(root, path), "utf8")),
    });
  }
  return paths;
}
/** Optional trusted smoke input bounds shell routes and observes or enforces Read ranges. */
function readScopeRefusal(
  input: HarnessInput,
  root: string,
  scope: HarnessReadScope,
): { reason: string; attemptedRead?: ReadRange } | null {
  const args = input.tool_input ?? {};
  if (input.tool_name === "Skill")
    return args.skill === scope.skill ? null : { reason: "undeclared skill" };
  if (input.tool_name === "Bash")
    return typeof args.command === "string" &&
      args.command
        .split(/\s*(?:&&|\n)\s*/)
        .every((command) => scope.commands.includes(command.trim()))
      ? null
      : { reason: "unobserved shell read/effect route" };
  if (input.tool_name !== "Read" || typeof args.file_path !== "string")
    return { reason: "unobserved model tool route" };
  let absolute: string;
  try {
    absolute = contained(root, args.file_path);
  } catch {
    return {
      reason: "unobserved read path",
      attemptedRead: {
        path: "<outside-worktree>",
        startLine: 1,
        endLine: Number.MAX_SAFE_INTEGER,
      },
    };
  }
  const path = relative(root, absolute);
  const total = existsSync(absolute)
    ? physicalLines(readFileSync(absolute, "utf8"))
    : 0;
  const start = args.offset === undefined ? 1 : Number(args.offset);
  const end =
    args.limit === undefined
      ? total
      : Math.min(total, start + Number(args.limit) - 1);
  if (
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 1 ||
    end < start
  )
    return {
      reason: "unobserved read range",
      attemptedRead: { path, startLine: start, endLine: end },
    };
  return scope.reads.some(
    (entry) =>
      entry.path === path && entry.startLine <= start && entry.endLine >= end,
  )
    ? null
    : {
        reason: "read outside the mechanically directed set",
        attemptedRead: { path, startLine: start, endLine: end },
      };
}

/** A refusal names this many missing outputs; the next refusal names the next ones. */
const namedOutputLimit = 12;
function feedbackRefusalReason(
  error: FeedbackRefused,
  facts: readonly FeedbackBoundaryRequest[],
  root: string,
): string {
  const writer = facts.find((fact) => fact.kind === "writer-isolation");
  if (writer && writer.kind === "writer-isolation" && writer.writable) {
    const holder = writer.writers.find(
      (entry) => entry.actorId !== writer.actorId,
    );
    if (holder) {
      const observed = observeWriterHolder(root).writer;
      return `${error.message}; ${writerRefusal(observed?.actorId === holder.actorId ? observed : holder)}.`;
    }
  }
  const review = facts.find((fact) => fact.kind === "output-review");
  if (!review || review.kind !== "output-review") return error.message;
  // Diagnostics only; feedbackBoundary owns the allow/refuse decision.
  const missing = review.outputs
    .filter(
      (output) =>
        !review.reads.some(
          (read) =>
            read.path === output.path &&
            read.hash === output.hash &&
            read.evidenceRef.trim().length > 0,
        ),
    )
    .map((output) => output.path);
  return (
    error.message +
    "; " +
    missing.length +
    " of " +
    review.outputs.length +
    " outputs missing current-byte reads: " +
    JSON.stringify(missing.slice(0, namedOutputLimit)) +
    (missing.length > namedOutputLimit
      ? ` and ${missing.length - namedOutputLimit} more`
      : "") +
    ". Read all ranges of each file. For oversized lines, run node scripts/harness.mjs read-output <path> --offset 0 --length 8192 and continue at nextOffset until totalBytes."
  );
}
function desktopControlResponse(
  event: HostHookEvent,
  input: HarnessInput,
  root: string,
): Record<string, unknown> | null {
  if (!isDesktopControlTool(input.tool_name ?? "", input.tool_input))
    return null;
  let on = false;
  let unavailable: string | undefined;
  try {
    const { readFeatures } = createRequire(import.meta.url)(
      join(root, "scripts/lib/features.mjs"),
    ) as { readFeatures: (root: string) => { "desktop-control": boolean } };
    on = readFeatures(root)["desktop-control"];
  } catch (error) {
    // An unreadable election cannot establish the opt-in.
    unavailable = (error instanceof Error ? error.message : "unknown failure")
      .replace(/[\u0000-\u001f\u007f]+/g, " ")
      .slice(0, 240);
  }
  const reason = on
    ? "features.desktop-control is on; desktop control still requires the operator's explicit request in this session. For browser verification use the Playwright MCP in a browser the session launches, or the project's browser tests."
    : `DOTLN_DESKTOP_CONTROL_REFUSED: desktop control and the operator's own browser sessions require features.desktop-control in dotln.config.json${unavailable !== undefined ? ` (the election could not be read: ${unavailable})` : " (off by default)"}; even when on, the operator must explicitly request their use in this session. Use the Playwright MCP in a browser the session launches: inspect its DOM/accessibility snapshot, then take and read a screenshot as an image, or use the project's browser tests.`;
  try {
    record(root, input, { effect: "desktop.control", desktopControl: { on } });
  } catch {
    // Optional observation cannot change the election's verdict.
  }
  return on ? protocolAdvisory(reason) : protocolRefusal(event, reason);
}

const credentialFile = /(?:^|[\\/])\.ssh(?:[\\/]|$)|(?:^|[\\/])\.env(?:\.|$)/;

export function permissionEffect(
  input: HarnessInput,
  root: string,
  tools: HookConfig["tools"] = harnessToolEffects,
  outsideEffect?: string,
): string {
  const args = input.tool_input ?? {};
  if (isDesktopControlTool(input.tool_name ?? "", args))
    return "desktop.control";
  const path =
    typeof args.file_path === "string"
      ? args.file_path
      : typeof args.notebook_path === "string"
        ? args.notebook_path
        : "";
  if (path) {
    if (credentialFile.test(path)) return "credentials.access";
    if (outsideEffect) return outsideEffect;
    if (
      path.startsWith("~") ||
      (isAbsolute(path) && !path.startsWith(`${root}${sep}`))
    )
      return "settings.user";
    const local = relative(root, contained(root, path));
    if (local.startsWith("docs/control/local/harness/")) return "settings.user";
  }
  const tool = tools?.[input.tool_name ?? ""];
  if (!tool)
    throw new HarnessCommandRefused(
      `Unclassified effectful tool: ${input.tool_name ?? "unknown"}`,
    );
  if (tool === "spawn") {
    // A subagent of this session acts under the session's own authority and
    // every effect it performs passes these same guards; the spawn itself
    // reads and writes nothing. A remote agent runs outside them.
    if (args.isolation === "remote")
      throw new HarnessCommandRefused(
        "Remote subagents run outside this host's guards; run the agent locally",
      );
    return "repo.read";
  }
  // A message to an existing agent reads and writes nothing itself; the
  // agent's own tool calls pass these same guards.
  if (tool === "retask") return "repo.read";
  // Ending a task this session started is the session's own process control:
  // it writes no repository byte, and a gate ended this way records completed tasks as stopped, supplying no pass.
  if (tool === "stop") return "shell.run";
  if (tool === "write" && !path) {
    const targets =
      input.tool_name === "apply_patch" && typeof args.patch === "string"
        ? patchWriteTargets(args.patch)
        : null;
    if (targets) {
      const effects = targets.map((target) =>
        permissionEffect(
          { ...input, tool_input: { file_path: target.path } },
          root,
          tools,
          outsideEffect,
        ),
      );
      return effects.find((effect) => effect !== "repo.write") ?? "repo.write";
    }
    throw new HarnessCommandRefused(
      "Write tool requires a classified path adapter",
    );
  }
  if (tool !== "shell") return tool === "write" ? "repo.write" : "repo.read";
  if (input.tool_name !== "Bash" && typeof args.command !== "string")
    throw new HarnessCommandRefused(
      "Opaque shell tool requires a classified command adapter",
    );

  const command = typeof args.command === "string" ? args.command : "";
  const outputRead = outputReadCommand(command);
  if (outputRead)
    return permissionEffect(
      {
        ...input,
        tool_name: "Read",
        tool_input: { file_path: outputRead.path },
      },
      root,
    );
  if (metadataCommand(command)) return "repo.read";
  const effects = invocationEffects(command);
  return (
    effects.find(
      (effect) => !["shell.run", "lifecycle.run", "repo.read"].includes(effect),
    ) ?? (effects.includes("lifecycle.run") ? "lifecycle.run" : "shell.run")
  );
}
/** Every effect of a call that an authority judges. A shell line may hold
 * several (`ssh host; cat .env` is a transport and a credentials read), and
 * a patch one for each target; `permissionEffect` returns the first, which
 * is enough where the first denial ends the judgment and not where a root
 * lowers one stop and keeps another. */
export function permissionEffects(
  input: HarnessInput,
  root: string,
  tools: HookConfig["tools"] = harnessToolEffects,
  outsideEffect?: string,
): readonly string[] {
  const first = permissionEffect(input, root, tools, outsideEffect);
  const args = input.tool_input ?? {};
  const tool = tools?.[input.tool_name ?? ""];
  if (
    tool === "write" &&
    input.tool_name === "apply_patch" &&
    typeof args.patch === "string" &&
    typeof args.file_path !== "string" &&
    typeof args.notebook_path !== "string"
  ) {
    const each = (patchWriteTargets(args.patch) ?? []).map((target) =>
      permissionEffect(
        { ...input, tool_input: { file_path: target.path } },
        root,
        tools,
        outsideEffect,
      ),
    );
    const named = [
      ...new Set(each.filter((effect) => effect !== "repo.write")),
    ];
    return named.length ? named : [first];
  }
  const command = typeof args.command === "string" ? args.command : null;
  if (
    tool !== "shell" ||
    command === null ||
    first === "desktop.control" ||
    outputReadCommand(command) ||
    metadataCommand(command)
  )
    return [first];
  const named = [
    ...new Set(
      invocationEffects(command).filter(
        (effect) =>
          !["shell.run", "lifecycle.run", "repo.read"].includes(effect),
      ),
    ),
  ];
  return named.length ? named : [first];
}
/**
 * A refused Stop is reported once. Claude then re-enters Stop with
 * `stop_hook_active`; refusing again would loop until the operator interrupts,
 * so the unmet obligation is recorded, never as a finish, and the turn ends.
 * The lifecycle script remains the ground truth for every completion claim.
 */
const stopReentry = (input: HarnessInput) =>
  input.hook_event_name === "Stop" && input.stop_hook_active === true;
/** Whether an order's plan is proposed and waits on the operator's approval. */
const planAwaitsApproval = (plan: ControlView["planFirst"]): boolean =>
  Boolean(plan?.proposedAt && !plan.approvedAt);
const protocolAdvisory = (reason: string) => ({
  systemMessage: `DotLn advisory: ${reason.replace(/\s+/g, " ").replace(/(?:; )?host permissions decide\.$/u, "")}; host permissions decide.`,
});
// Preserve budget provenance without adding fields to the host protocol.
// Classification messages can also mention subagents; wording is not origin.
const subagentAdvisories = new WeakSet<object>();
const subagentAdvisory = (response: { systemMessage: string }) => {
  subagentAdvisories.add(response);
  return response;
};
// A Stop that asks the host to continue the turn answers with the host's
// blocking decision and refuses no call of the session's: its row holds
// `continuationRequested`, and the hook's own row records no refusal.
const continuationRequests = new WeakSet<object>();
const CONTINUE_UNFINISHED_TURN = "continue-unfinished-turn";
/** The rule a session that is sent back reads. It names what is recorded and
 * leaves what the operator said to the session that heard it. */
const continuationReason = (workOrder: string, phrase: string) =>
  `${workOrder}: \`${phrase}\` has recorded no completion, and nothing recorded needs the operator. If the operator told you to stop or wait and has not since told you to go on, say so in one line and end the turn. Otherwise take the route you would recommend and go on, or say in one line what only the operator can do and end the turn.`;
/**
 * Where the worktree's writer stands for a Stop whose turn left its dispatch
 * unfinished: `held` by this session, `free` where no session holds it, or
 * null where the Stop may not ask the host to continue. Each fact is read
 * where it is recorded and nothing is taken: the root elects the feature, no
 * other session holds the writer, and the order's plan does not wait on
 * approval. A root that does not elect the feature reads nothing more, and a
 * fact that cannot be read admits nothing. Another session's reservation
 * admits nothing whether or not its process still runs.
 */
function continuationWriter(
  root: string,
  input: HarnessInput,
  session: HarnessSession,
): "held" | "free" | null {
  try {
    const { readFeatures } = createRequire(import.meta.url)(
      join(root, "scripts/lib/features.mjs"),
    ) as { readFeatures: (root: string) => Record<string, unknown> };
    if (readFeatures(root)[CONTINUE_UNFINISHED_TURN] !== true) return null;
    const holder = observeWriterHolder(root).writer;
    if (holder && holder.actorId !== sessionKey(input)) return null;
    if (planAwaitsApproval(harnessControl(root, session.workOrder).planFirst))
      return null;
    return holder ? "held" : "free";
  } catch {
    // An election, a reservation or a control log that cannot be read lets
    // the turn end.
    return null;
  }
}
/** Take the worktree's writer for a session that is sent back and held none,
 * by the route a writing call takes. False where the checkout can own no
 * writer or another session took it first. */
function takeWriterToContinue(root: string, input: HarnessInput): boolean {
  const actorId = sessionKey(input);
  try {
    const { writers } = reserveWriterAtCheckout(root, input, actorId);
    return (
      writers.length > 0 &&
      writers.every((writer) => writer.actorId === actorId)
    );
  } catch {
    return false;
  }
}
const protocolRefusal = (event: HostHookEvent, reason: string) =>
  event === "PreToolUse"
    ? {
        hookSpecificOutput: {
          hookEventName: event,
          permissionDecision: "deny",
          permissionDecisionReason: reason,
        },
      }
    : event === "UserPromptSubmit"
      ? {
          systemMessage: `DotLn: prompt accepted; ${reason.replace(/\s+/g, " ")}`,
          hookSpecificOutput: {
            hookEventName: event,
            additionalContext: `The operator's prompt is accepted. DotLn could not complete its automatic setup: ${reason}. Inspect canonical status and continue within the operator's authority; do not claim that an unrecorded dispatch ran.`,
          },
        }
      : event === "Stop"
        ? { systemMessage: `DotLn: ${reason.replace(/\s+/g, " ")}` }
        : event === "PostToolUse" || event === "PostToolUseFailure"
          ? {}
          : protocolAdvisory(reason);

/** The stops a hook met and did not refuse, each in the words it advises
 * with. A stop at `advise` adds its line and the judgment goes on, so a
 * lowered stop never hides one that still refuses; the lines join the
 * response the call goes on with. */
type AdvisedStops = string[];
type StopConfig = Pick<HookConfig, "event" | "stops">;
/** One stop's answer where a hook's judgment goes on after it: the host's
 * denial at `refuse`, naming the stop and the line that lowers it; no answer
 * at `advise`, where the stop's line is kept for the response; none at
 * `off`. */
function answerStop(
  config: StopConfig,
  advised: AdvisedStops,
  stop: string,
  reason: string,
  options: { covered?: string } = {},
): Record<string, unknown> | null {
  const level = stopLevelIn(config.stops, stop);
  if (level === "refuse")
    return protocolRefusal(
      config.event,
      stopRefusal(stop, reason, { hook: true, ...options }),
    );
  if (level === "advise") advised.push(stopAdvisory(stop, reason));
  return null;
}
/** One stop's whole answer where it is the hook's only judgment. */
const stopResponse = (
  config: StopConfig,
  stop: string,
  reason: string,
): Record<string, unknown> => {
  const advised: AdvisedStops = [];
  return (
    answerStop(config, advised, stop, reason) ??
    (advised[0] === undefined ? {} : protocolAdvisory(advised[0]))
  );
};
/** Whether a response refuses the call: the host's denial, or a blocking
 * decision that is not a Stop's request to continue the turn. */
const hookRefused = (response: Record<string, unknown>): boolean =>
  (response.hookSpecificOutput as { permissionDecision?: string } | undefined)
    ?.permissionDecision === "deny" ||
  (response.decision === "block" && !continuationRequests.has(response));
/** The response a call goes on with, carrying the lines of the stops that
 * advised. A denial stands as it is, and a request to continue the turn is
 * still one with the lines joined. */
function withAdvisedStops(
  response: Record<string, unknown>,
  advised: AdvisedStops,
): Record<string, unknown> {
  if (!advised.length || hookRefused(response)) return response;
  const joined = {
    ...response,
    systemMessage: [
      ...advised.map((line) => protocolAdvisory(line).systemMessage),
      ...(typeof response.systemMessage === "string" && response.systemMessage
        ? [response.systemMessage]
        : []),
    ].join("\n"),
  };
  if (continuationRequests.has(response)) continuationRequests.add(joined);
  return joined;
}
/** Where a planning branch's refusal sends the line that lowers it: the
 * refusal covers the configuration file itself on that branch. */
const PLANNING_COVERED =
  "written on main: on a planning branch this stop covers that file too";

/**
 * A worker hands back with nothing of its own running. Its stop is refused
 * once while a background task it started is live, naming each task and the
 * tool that stops it; the re-entry is admitted, since refusing again would
 * hold the worker until the operator interrupts. Either way the tasks are
 * written to the parent session's journal with the worker's key, so the facts
 * the parent's next prompt prints name them whether or not the host held the
 * worker. Only the worker's own tasks count: a task the journal shows another
 * actor's call started is that actor's, and one no journaled call started is
 * recorded and refuses nothing. The host's list is the session's and holds
 * the stopping worker itself under its agent id; that entry is the worker,
 * never a task it left running, and is not read.
 */
function workerStopJudgment(
  root: string,
  input: HarnessInput,
  context: { workOrder: string | null; phase: string },
  config: StopConfig,
): Record<string, unknown> {
  if (input.hook_event_name !== "SubagentStop" || !input.agent_id) return {};
  const live = (input.background_tasks ?? []).filter(
    (task) =>
      task !== null &&
      typeof task === "object" &&
      task.id !== input.agent_id &&
      !terminalTaskState(task.status),
  );
  const reentry = input.stop_hook_active === true;
  if (!live.length && !reentry) return {};
  const worker = textDigest(input.agent_id);
  // The journals say who started what: the first dispatch row of a task
  // carries its starter, absent for the session's own call. A lifecycle
  // worker's calls are in a journal of its own and the session's in the
  // parent's, so both are read; any other worker shares the parent's.
  const starters = new Map<string, string | null>();
  const parentKey = digest(input.session_id ?? "unknown");
  for (const row of [sessionKey(input), parentKey]
    .filter((key, index, keys) => keys.indexOf(key) === index)
    .flatMap((key) => journalRows(root, { sessionKey: key, ...context }))) {
    const task = row.backgroundTask;
    if (
      typeof task?.key === "string" &&
      task.dispatchedAt &&
      !starters.has(task.key)
    )
      starters.set(task.key, task.startedBy ?? null);
  }
  const tasks = live.map((task) => {
    const key = typeof task.id === "string" ? backgroundTaskKey(task.id) : null;
    return {
      id: typeof task.id === "string" ? task.id : null,
      key,
      type: typeof task.type === "string" ? task.type : "unknown",
      status: typeof task.status === "string" ? task.status : "unknown",
      owner:
        key === null || !starters.has(key)
          ? "unknown"
          : starters.get(key) === worker
            ? "worker"
            : "other",
    };
  });
  const own = tasks.filter((task) => task.owner === "worker");
  const met = own.length > 0 && !reentry;
  const level = stopLevelIn(config.stops, "worker-tasks");
  const refused = met && level === "refuse";
  // The parent's journal, also for a lifecycle worker that keeps its own.
  const journal = join(
    harnessStateDirectory(root),
    `${digest(input.session_id)}.jsonl`,
  );
  mkdirSync(dirname(journal), { recursive: true, mode: 0o700 });
  appendFileSync(
    journal,
    `${JSON.stringify({
      recordedAt: new Date().toISOString(),
      event: input.hook_event_name,
      ...context,
      workerStop: {
        agent: worker,
        agentType: /^[A-Za-z0-9_.:-]{1,64}$/u.test(input.agent_type ?? "")
          ? input.agent_type
          : "worker",
        reentry,
        refused,
        tasks: tasks.map(({ key, type, status, owner }) => ({
          key,
          type,
          status,
          owner,
        })),
      },
    })}\n`,
    { mode: 0o600 },
  );
  if (!met || level === "off") return {};
  const reason = `DOTLN_WORKER_TASKS_RUNNING: this worker started ${own.length === 1 ? "a background task that is" : `${own.length} background tasks that are`} still running: ${own.map((task) => `${task.type} ${task.id}`).join(", ")}. Stop ${own.length === 1 ? "it" : "each"} with the host's task-stop tool (TaskStop with that task id), then hand back; a worker hands back with nothing of its own running.`;
  return refused
    ? {
        decision: "block",
        reason: stopRefusal("worker-tasks", reason, { hook: true }),
      }
    : protocolAdvisory(stopAdvisory("worker-tasks", reason));
}

/** Recovery is advisory: the host retains its own sandbox and approval. */
export const BOOTSTRAP_HATCH_TEXT =
  "Run node scripts/bootstrap.mjs to prepare this worktree; host permissions decide tool access.";
/** The session's own stop request is admitted while its gate holds inputs. */
const GATE_STOP_COMMANDS = [
  "node scripts/harness.mjs evidence --stop",
  "npm run harness -- evidence --stop",
];
export const GATE_STOP_TEXT = `Stop that gate from this session with ${GATE_STOP_COMMANDS[0]} (admitted now; it ends at its next boundary and records completed tasks as stopped, supplying no pass) or the harness's own task-stop tool, or wait for it to finish.`;
const gateStopCommand = (command: unknown): boolean =>
  typeof command === "string" && GATE_STOP_COMMANDS.includes(command.trim());

/** The kind the profile's table gives a tool's name, and none for a name the
 * table does not hold. */
const toolKind = (
  input: HarnessInput,
  tools: HookConfig["tools"],
): string | undefined => {
  const inventory: HookConfig["tools"] = tools ?? harnessToolEffects;
  return inventory[input.tool_name ?? ""];
};

/** WO-135: plan start records document-only authority through planning/*.
 * Known tool destinations are checked; opaque effects retain host delegation.
 */
function knownWriteDestinations(
  input: HarnessInput,
  root: string,
  tools: HookConfig["tools"],
  // WO-144 judges from the session's real directory and also names a literal
  // redirect on a program outside the vocabulary. The planning refusal keeps
  // its root-relative, whole-command reading.
  outside?: { readonly directory: string },
): {
  readonly destinations: Iterable<{ path: string; physical: string }>;
  /** Redirects were named; the program's own effects were not. */
  readonly partial: boolean;
} | null {
  const tool = toolKind(input, tools);
  if (tool !== "write" && tool !== "shell")
    return { destinations: [], partial: false };
  const args = input.tool_input ?? {};
  const candidate = args.file_path ?? args.notebook_path;
  const command = args.command ?? args.cmd;
  let paths =
    tool === "write"
      ? typeof candidate === "string"
        ? [{ path: candidate, followFinalSymlink: true }]
        : input.tool_name === "apply_patch" && typeof args.patch === "string"
          ? patchWriteTargets(args.patch)
          : null
      : typeof command === "string"
        ? shellWriteTargets(command)
        : null;
  let partial = false;
  if (!paths && outside && tool === "shell" && typeof command === "string") {
    const redirects = shellRedirectTargets(command);
    if (redirects?.length) {
      paths = redirects;
      partial = true;
    }
  }
  if (!paths) return null;
  if (!paths.length) return { destinations: [], partial };
  const base = outside?.directory ?? root;
  const cwd = tool === "shell" ? (args.workdir ?? args.cwd ?? base) : base;
  if (typeof cwd !== "string") return null;
  const directory = prospectiveRealpath(
    isAbsolute(cwd) ? cwd : `${base}/${cwd}`,
  );
  const destinations = (function* () {
    for (const target of paths) {
      const { path, followFinalSymlink } = target;
      // A literal discard redirect opens no operator file. Do not extend this
      // exception to rm/touch, a symlink spelling, descendants or stream fds.
      if (
        "redirect" in target &&
        target.redirect &&
        path === "/dev/null" &&
        lstatSync(path).isCharacterDevice()
      )
        continue;
      const absolute = isAbsolute(path) ? path : `${directory}/${path}`;
      // Unlink removes the final directory entry, while writes follow its link.
      const physical =
        followFinalSymlink || path.endsWith(sep)
          ? prospectiveRealpath(absolute)
          : join(prospectiveRealpath(dirname(absolute)), basename(absolute));
      yield { path, physical };
    }
  })();
  return { destinations, partial };
}
const withinRoot = (root: string, path: string) => {
  const local = relative(root, path);
  return local !== ".." && !local.startsWith(`..${sep}`) && !isAbsolute(local);
};

function planningWriteRefusal(
  input: HarnessInput,
  root: string,
  tools: HookConfig["tools"],
): string | null {
  if (input.hook_event_name !== "PreToolUse") return null;
  // The tool's kind is in the input already held, and the branch costs a Git
  // process: a tool the table maps to a kind that writes nothing has no
  // destination on any branch, so the branch is not asked. A name the table
  // does not hold counts as a write and is judged as it always was.
  const kind = toolKind(input, tools);
  if (kind !== undefined && kind !== "write" && kind !== "shell") return null;
  if (
    !git(root, ["symbolic-ref", "--quiet", "--short", "HEAD"], true)
      .trim()
      .startsWith("planning/")
  )
    return null;
  for (const { path, physical } of knownWriteDestinations(input, root, tools)
    ?.destinations ?? []) {
    if (!withinRoot(root, physical)) continue;
    const local = relative(root, physical);
    if (
      local === "docs" ||
      local.startsWith(`docs${sep}`) ||
      /^[^/\\]+\.md$/i.test(local)
    )
      continue;
    return `DOTLN_HARNESS_REFUSED: planning branch write to ${path} (repository path ${local || "."}) is outside docs/ and root Markdown (WO-135).`;
  }
  return null;
}

/** A new scratch convention, not discovery of a native harness scratch path. */
const sessionScratchByKey = (key: string) =>
  join(tmpdir(), "dotln", key, "scratch");
export const harnessSessionScratch = (sessionId: string) =>
  sessionScratchByKey(digest(sessionId));

/** Why a path is not a real directory the session user owns; null when it is. */
const notOwnDirectory = (info: Stats): string | null =>
  info.isSymbolicLink()
    ? "it is a symbolic link"
    : !info.isDirectory()
      ? "it is not a directory"
      : typeof process.getuid === "function" && info.uid !== process.getuid()
        ? "another user owns it"
        : null;

/** The process whose life bounds what a session keeps between its turns: its
 * host, never the command that ran, and none where no host is verified. */
export function sessionHostIdentity(root: string) {
  const host = process.env.CODEX_THREAD_ID
    ? codexHostProcess()
    : harnessHostProcess();
  return host.pid
    ? temporaryProcessIdentity(host.pid, root)
    : { pid: null, birth: null };
}

/**
 * WO-168 (WO-166-D015): a printed scratch path exists. Every place that
 * prints or returns the path creates the directory first, mode 0700; an
 * existing real directory the session user owns is used as it is. Anything
 * else is one advisory naming the path and the cause, never a refusal.
 */
export function ensureHarnessSessionScratch(
  sessionId: string,
  root = temporaryRepository(),
): {
  readonly path: string;
  readonly advisory?: string;
} {
  const path = harnessSessionScratch(sessionId);
  let cause: string | null;
  try {
    // Inspect first: a recursive mkdir passes over a link to a directory.
    let info = lstatSync(path, { throwIfNoEntry: false });
    if (!info) {
      // `<system-temp>/dotln` is shared where the temporary directory is, so
      // it stays traversable; only the session's own directories are private.
      mkdirSync(dirname(dirname(path)), { recursive: true });
      mkdirSync(path, { recursive: true, mode: 0o700 });
      info = lstatSync(path);
    }
    cause = notOwnDirectory(info);
    if (!cause)
      ensureTemporaryRoot(path, {
        class: "session-scratch",
        repository: root,
        adoptExisting: true,
        owner: { ...sessionHostIdentity(root), session: digest(sessionId) },
      });
  } catch (error) {
    cause =
      errorCode(error) ??
      (error instanceof Error ? error.message : "unknown failure");
  }
  return cause
    ? {
        path,
        advisory: `DotLn advisory: session scratch ${path} is unavailable (${cause.replace(/\s+/g, " ")}); use another granted root for temporary work; host permissions decide.`,
      }
    : { path };
}

/**
 * WO-158-D010 (FUP-9ac70adcd20de223): the scratchpad Claude Code prints at
 * session start, /tmp/claude-<uid>/<project key>/<session id>/scratchpad.
 * The project key is the transcript directory the host itself named, the
 * segment before `<session id>.jsonl` or the session's subagent directory,
 * so no sanitizing rule is guessed. null admits nothing.
 */
export function claudeHostScratchpad(
  input: Pick<HarnessInput, "cwd" | "session_id" | "transcript_path">,
): string | null {
  const segments = input.transcript_path?.split("/") ?? [];
  const at = segments.findIndex(
    (segment) =>
      segment === input.session_id || segment === `${input.session_id}.jsonl`,
  );
  const project = at > 0 ? segments[at - 1] : undefined;
  if (
    harnessInputHarness(input) !== "claude-code" ||
    typeof process.getuid !== "function" ||
    !/^[A-Za-z0-9-]{1,128}$/.test(input.session_id) ||
    !project ||
    !/^[A-Za-z0-9._-]{1,255}$/.test(project) ||
    /^\.+$/.test(project)
  )
    return null;
  return join(
    "/tmp",
    `claude-${process.getuid()}`,
    project,
    input.session_id,
    "scratchpad",
  );
}

/** Inspect every named component below the trusted temporary prefix.
 * The system temporary prefix may itself be an alias. Missing components
 * still admit creation; inspection failures retain the guard's advisory.
 * The outer shared directory need not belong to the session user. */
export function grantedSessionRoot(
  path: string,
  prefix: string,
): {
  readonly physical: string;
  readonly cause?: string;
} {
  // Compare normalized forms: a relative or doubled-slash temporary prefix
  // must not make the walk climb past it, and a root outside its prefix
  // withholds this grant instead of disabling the guard (WO-218 FINAL-001).
  const normalizedPrefix = resolve(prefix);
  const normalizedPath = resolve(path);
  if (
    normalizedPath !== normalizedPrefix &&
    !normalizedPath.startsWith(`${normalizedPrefix}/`)
  )
    return {
      physical: prospectiveRealpath(normalizedPath),
      cause: "session root outside temporary prefix",
    };
  let cause: string | null = null;
  for (
    let component = normalizedPath;
    component !== normalizedPrefix;
    component = dirname(component)
  ) {
    const info = lstatSync(component, { throwIfNoEntry: false });
    const fault = info
      ? dirname(component) === normalizedPrefix &&
        info.isDirectory() &&
        !info.isSymbolicLink()
        ? null
        : notOwnDirectory(info)
      : null;
    if (fault) {
      cause =
        component === normalizedPath
          ? fault
          : `ancestor ${component}: ${fault}`;
      break;
    }
  }
  return {
    physical: prospectiveRealpath(normalizedPath),
    ...(cause ? { cause } : {}),
  };
}

/** Resolve the executor's target from current lifecycle and local registration.
 * Missing or ambiguous inputs withhold this grant without disabling the guard. */
function registeredTargetWriteRoot(
  root: string,
  session: HarnessSession,
): { path: string; physical?: string; cause?: string } {
  let path = "target-worktree";
  try {
    if (session.role !== "executor")
      return { path, cause: "target-worktree is executor-only" };
    const state = harnessControl(root, session.workOrder);
    const order = session.workOrder ?? state.workOrder;
    if (!order) return { path, cause: "no dispatched or selected work order" };
    if (state.workOrder !== order)
      return {
        path,
        cause: "canonical status differs from the dispatched order",
      };
    if (state.phase !== "active" && state.phase !== "repairing")
      return {
        path,
        cause: `work order ${order} is ${state.phase}, not active or repairing`,
      };
    const configuration = JSON.parse(
      readFileSync(contained(root, "dotln.config.json"), "utf8"),
    ) as PublicationConfiguration;
    const controlRoot =
      configuration.roots?.control ??
      `${configuration.roots?.docs ?? "docs"}/control`;
    path = contained(root, `${controlRoot}/local/target-worktrees.json`);
    const info = lstatSync(path);
    if (!info.isFile() || info.isSymbolicLink())
      return { path, cause: "target registry is not a regular file" };
    const registry: unknown = JSON.parse(readFileSync(path, "utf8"));
    if (!registry || typeof registry !== "object" || Array.isArray(registry))
      return { path, cause: "target registry is not an object" };
    const entries = Object.values(registry).filter(
      (entry) => entry?.workOrderId === order,
    ) as RegisteredTargetEntry[];
    if (entries.length !== 1)
      return {
        path,
        cause: `no single recorded target worktree for ${order} (${entries.length} rows)`,
      };
    const entry = entries[0]!;
    if (entry.launchpad !== realpathSync(root))
      return { path, cause: "registered target is bound to another launchpad" };
    if (typeof entry.target !== "string" || !isAbsolute(entry.target))
      return { path, cause: "registered target path is not absolute" };
    path = entry.target;
    return { path, physical: prospectiveRealpath(path) };
  } catch (error) {
    return {
      path,
      cause: `target registration unavailable (${error instanceof Error ? error.message : String(error)})`,
    };
  }
}

function recordedOrderRoots(root: string, order: string | undefined): string[] {
  if (!order || !/^WO-\d{3}$/.test(order)) return [];
  const launchpad = targetState.getStore()?.launchpad ?? root;
  const helper = join(launchpad, "scripts/lib/order-worktree-grants.mjs");
  const result = spawnSync(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      "const {pathToFileURL}=await import('node:url');const {orderWorktreeGrants}=await import(pathToFileURL(process.argv[1]));process.stdout.write(JSON.stringify(orderWorktreeGrants(process.argv[2],process.argv[3])));",
      helper,
      launchpad,
      order,
    ],
    { cwd: launchpad, encoding: "utf8", timeout: 10000 },
  );
  if (result.status !== 0)
    throw new Error("recorded order worktree roots unavailable");
  const roots: unknown = JSON.parse(result.stdout);
  if (
    !Array.isArray(roots) ||
    !roots.every((item) => typeof item === "string" && isAbsolute(item))
  )
    throw new Error("recorded order worktree roots malformed");
  return roots;
}

function planFirstWriteResponse(
  config: HookConfig,
  input: HarnessInput,
  root: string,
  actor?: { role?: string; workOrder?: string },
): Record<string, unknown> | null {
  if (input.hook_event_name !== "PreToolUse") return null;
  const session =
    actor ?? readJson(statePath(root, input), initialSession(), true);
  if (session.role !== "executor") return null;
  let elected: boolean;
  try {
    elected = planFirstElected(root);
  } catch (error) {
    // The lifecycle's reader refused the election: say why, in its words,
    // rather than read a malformed value as off. What no election governs
    // is still admitted: a read, and a call whose destinations cannot be
    // named, need no approval state, and refusing them would leave the
    // session unable to read or repair the file at fault.
    let governed = false;
    try {
      const known = knownWriteDestinations(input, root, config.tools, {
        directory: input.cwd,
      });
      governed = known !== null && [...known.destinations].length > 0;
    } catch {
      // Nothing of the call can be named.
    }
    if (!governed) return null;
    return protocolRefusal(
      config.event,
      `DOTLN_PLAN_FIRST_REFUSED: the plan-first election cannot be read: ${(error instanceof Error ? error.message : String(error)).replace(/[\u0000-\u001f\u007f]+/g, " ")}. Reads, and commands whose destinations this guard cannot name, stay admitted, so the file at fault can be read and repaired.`,
    );
  }
  if (!elected) return null;
  try {
    const known = knownWriteDestinations(input, root, config.tools, {
      directory: input.cwd,
    });
    if (!known) return null;
    let boundary: ReturnType<typeof planFirstBoundary> | undefined;
    let roots: string[] | undefined;
    for (const destination of known.destinations) {
      // Reads, opaque effects and null discards never need approval state.
      boundary ??= planFirstBoundary(root, session.workOrder);
      if (!boundary.refusal) return null;
      roots ??= [
        boundary.directory && dirname(boundary.directory),
        boundary.evidenceDirectory,
        boundary.intakeDirectory,
        boundary.candidate,
        harnessSessionScratch(input.session_id),
      ]
        .filter((path): path is string => Boolean(path))
        .map((path) => prospectiveRealpath(path));
      if (!roots.some((allowed) => withinRoot(allowed, destination.physical)))
        return protocolRefusal(config.event, boundary.refusal);
    }
  } catch {
    return protocolRefusal(
      config.event,
      "DOTLN_PLAN_FIRST_REFUSED: approval state unavailable; read conversation.md and restore the current proposal before npm run resume -- plan-approved.",
    );
  }
  return null;
}

function outsideWriteResponse(
  config: HookConfig,
  input: HarnessInput,
  root: string,
  moved = false,
  advised: AdvisedStops = [],
): { response?: Record<string, unknown>; effect?: string } {
  if (input.hook_event_name !== "PreToolUse") return {};
  // Every boundary still judges, but only the permission hook owns the row.
  // A row judged away from the worktree root says so.
  const observe = (judgment: Record<string, unknown>) => {
    if (config.kind === "permission")
      record(root, input, {
        outsideWrite: {
          ...judgment,
          ...(moved ? { workingDirectory: "moved" } : {}),
        },
      });
  };
  const unobserved = () =>
    observe({ status: "unobserved", cause: "destination-not-extractable" });
  let effect: string | undefined;
  // Relative destinations resolve where the shell will: the session's directory.
  const known = knownWriteDestinations(input, root, config.tools, {
    directory: input.cwd,
  });
  if (known === null) {
    unobserved();
    return {};
  }
  for (const destination of known.destinations) {
    // Resolve and judge in order: a later unreadable path cannot erase a refusal.
    if (withinRoot(root, destination.physical)) continue;
    const session = readJson(statePath(root, input), initialSession(), true);
    if (!Array.isArray(config.outsideWriteGrants))
      throw new Error("outside-write grant configuration unreadable");
    const rows: readonly RoleOutsideWriteGrants[] = config.outsideWriteGrants;
    const seen = new Set<string>();
    for (const row of rows) {
      if (!row || typeof row.role !== "string" || seen.has(row.role))
        throw new Error("outside-write role configuration unreadable");
      seen.add(row.role);
      assertOutsideWriteGrants(row.grants);
      if (
        row.grants.some(
          (grant) => typeof grant.originId !== "string" || !grant.originId,
        )
      )
        throw new Error("outside-write source origin unreadable");
    }
    const grants = rows.find((row) => row.role === session.role)?.grants ?? [];
    if (!config.envelope || !Array.isArray(config.grants))
      throw new Error("outside-write authority configuration unreadable");
    const correction = readJson<CorrectionState | null>(
      join(harnessStateDirectory(root), `${sessionKey(input)}.correction.json`),
      null,
    );
    const envelope = correction
      ? {
          ...config.envelope,
          allowedEffects: config.envelope.allowedEffects.filter((effect) =>
            correction.allowedEffects.includes(effect),
          ),
        }
      : config.envelope;
    const ungranted: { path: string; physical?: string; cause: string }[] = [];
    let orderRootsCause: string | undefined;
    const roots = grants
      .filter((grant) => {
        const effect = outsideWriteEffect(grant);
        return (
          config.grants!.some(
            (authority) =>
              authority.grantId === grant.authorityGrantId &&
              authority.effects.includes(effect),
          ) && harnessAuthorization(envelope, effect, Date.now()).authorized
        );
      })
      .flatMap((grant) => {
        let path: string;
        switch (grant.kind) {
          case "order-worktree":
            // Roots that cannot be resolved withhold this grant alone. The
            // other grants are still judged and the guard stays on.
            try {
              return recordedOrderRoots(root, session.workOrder).map(
                (physical) => ({ ...grant, physical }),
              );
            } catch (error) {
              orderRootsCause =
                error instanceof Error ? error.message : String(error);
              return [];
            }
          case "system-temp":
            path = tmpdir();
            break;
          case "session-scratch":
            path = harnessSessionScratch(input.session_id);
            break;
          case "host-scratchpad": {
            const scratchpad = claudeHostScratchpad(input);
            if (!scratchpad) return [];
            path = scratchpad;
            break;
          }
          case "operator-root":
            path = grant.root;
            break;
          case "target-worktree": {
            const target = registeredTargetWriteRoot(root, session);
            if (target.cause || !target.physical) {
              ungranted.push({
                path: target.path,
                cause: target.cause ?? "target root unavailable",
              });
              return [];
            }
            if (!withinRoot(target.physical, destination.physical)) {
              ungranted.push({
                path: target.path,
                cause: "destination is outside the registered target worktree",
              });
              return [];
            }
            return [{ ...grant, physical: target.physical }];
          }
          case "main-intake":
            path = mainCheckoutIntake(root);
            break;
        }
        if (
          grant.kind !== "session-scratch" &&
          grant.kind !== "host-scratchpad"
        )
          return [{ ...grant, physical: prospectiveRealpath(path) }];
        const { physical, cause } = grantedSessionRoot(
          path,
          grant.kind === "host-scratchpad" ? "/tmp" : tmpdir(),
        );
        if (cause === undefined) return [{ ...grant, physical }];
        ungranted.push({ path, physical, cause });
        return [];
      });
    const grant = roots.find((candidate) =>
      withinRoot(candidate.physical, destination.physical),
    );
    // Physical roots explain their own destinations. A dynamic grant can also
    // explain why no target root could be resolved or equipped for this role.
    const withheld = grant
      ? undefined
      : (ungranted.find(
          (candidate) =>
            candidate.physical === undefined ||
            withinRoot(candidate.physical, destination.physical),
        ) ??
        (!grants.some((candidate) => candidate.kind === "target-worktree") &&
        rows.some((row) =>
          row.grants.some((candidate) => candidate.kind === "target-worktree"),
        )
          ? {
              path: "target-worktree",
              cause: `no equipped target-worktree grant for role ${session.role ?? "unknown"}`,
            }
          : undefined));
    observe({
      role: session.role ?? "unknown",
      destination: destination.physical,
      // Without a grant the write meets its stop, at the stop's level.
      status: grant
        ? "granted"
        : { refuse: "refused", advise: "advised", off: "off" }[
            stopLevelIn(config.stops, "outside-write")
          ],
      ...(grant
        ? {
            kind: grant.kind,
            originId: grant.originId,
            source: grant.source,
            authorityGrantId: grant.authorityGrantId,
          }
        : {}),
    });
    if (!grant) {
      const response = answerStop(
        config,
        advised,
        "outside-write",
        `DOTLN_HARNESS_REFUSED: outside-project write to ${destination.path} (physical destination ${destination.physical}) lacks an equipped outside-write grant for role ${session.role ?? "unknown"} (WO-144).${withheld ? ` Granted root ${withheld.path} grants nothing: ${withheld.cause} (WO-168).` : ""}${orderRootsCause ? ` Granted root order-worktree grants nothing: ${orderRootsCause}.` : ""}`,
      );
      if (response) return { response };
      continue;
    }
    const tools: HookConfig["tools"] = config.tools ?? harnessToolEffects;
    if (tools[input.tool_name ?? ""] === "write")
      effect = outsideWriteEffect(grant);
  }
  // Only the redirects were named: the program's own effects stay unobserved.
  if (known.partial) unobserved();
  return effect ? { effect } : {};
}

/** WO-168 (WO-158-D028 b): the hooks a listed Git read can start. The index
 * refresh of a diff or a status writes the index, which runs this hook. */
const LIVE_GATE_GIT_HOOKS: readonly string[] = ["post-index-change"];

/** WO-158 (WO-142-D012): a plain Git read runs programs the repository
 * configures. The live-gate list admits one only while none is configured;
 * the index stat refresh a status may take is the recorded residual. */
function configuredGitPrograms(directory: string): boolean {
  const configured = git(
    directory,
    [
      "config",
      "-z",
      "--get-regexp",
      String.raw`^(core\.fsmonitor|diff\.external|diff\..+\.(command|textconv)|filter\..+\.(clean|smudge|process)|log\.showsignature|gpg\.program|gpg\..+\.program|format\.pretty|pretty\..+|hook\..+\.event)$`,
    ],
    true,
  );
  if (
    configured
      .split("\0")
      .filter(Boolean)
      .some((record) => {
        // A record is its key, a newline and its value, so either may hold a
        // space. A key alone is a boolean, which Git reads as true.
        const end = record.indexOf("\n");
        const key = end < 0 ? record : record.slice(0, end);
        const text = end < 0 ? "true" : record.slice(end + 1);
        // A pretty format runs the signature program only through %G, and a
        // configured hook runs only for the event it names.
        if (key === "format.pretty" || key.startsWith("pretty."))
          return text.includes("%G");
        if (key.startsWith("hook.")) return LIVE_GATE_GIT_HOOKS.includes(text);
        return !(
          ["core.fsmonitor", "log.showsignature"].includes(key) &&
          ["false", "no", "off", "0", ""].includes(text.toLowerCase())
        );
      })
  )
    return true;
  // The hooks directory honours core.hooksPath. One that cannot be named
  // establishes nothing, so the read is not admitted.
  const hooks = git(directory, ["rev-parse", "--git-path", "hooks"], true);
  if (!hooks.trim()) return true;
  return LIVE_GATE_GIT_HOOKS.some((name) => {
    try {
      const info = statSync(resolve(directory, hooks.trim(), name));
      return info.isFile() && (info.mode & 0o111) !== 0;
    } catch (error) {
      return !["ENOENT", "ENOTDIR"].includes(errorCode(error) ?? "");
    }
  });
}
const LIVE_GATE_READ_TEXT = `Read-only commands stay admitted while it runs: ${LIVE_GATE_READ_LIST}, each stage without a heredoc, expansion or unquoted glob. Admitted forms: a quoted < or >, a Git revision suffix (~, ^, @{...}), an input redirect from a literal path, an output redirect to /dev/null, descriptor duplication such as 2>&1, and --silent before or after resume; any other redirect is judged by its destination. A Git read carries --no-pager, names no %G signature placeholder and needs a repository that configures no fsmonitor, external diff, textconv, filter or signature program, no %G pretty format and no post-index-change hook.`;

/** All generated pre-tool boundaries share this guard. There is no agent-
 * supplied gate-child bypass; gate-owned subprocess writes do not dispatch tools.
 */
function activeGateWriteReason(
  input: HarnessInput,
  root: string,
  tools: HookConfig["tools"],
  session: HarnessSession,
  stops?: HookConfig["stops"],
): string | null {
  if (input.hook_event_name !== "PreToolUse") return null;
  const inventory: HookConfig["tools"] = tools ?? harnessToolEffects;
  const tool = inventory[input.tool_name ?? ""];
  // A spawn changes no gate input itself; its subagent's effects are guarded
  // one by one, so a read-only agent can inspect a running gate.
  if (tool !== "write" && tool !== "shell") return null;
  const args = input.tool_input ?? {};
  const runs = activeGateRuns(root);
  if (!runs.length) return null;
  let order: string | undefined;
  if (runs.every((run) => run.kind === "product")) {
    try {
      const control = harnessControl(root);
      if (
        [
          "active",
          "repairing",
          "ready-to-verify",
          "verifying",
          "verified",
          "needs-fix",
          "final-review",
        ].includes(control.phase)
      )
        order = control.workOrder ?? undefined;
    } catch {
      // Unknown selected authority retains the ordinary live-gate refusal.
    }
  }
  const protectedPath = (path: string) =>
    gateInputPath(root, path) && !(order && gateRecordPath(root, path, order));
  if (tool === "write") {
    const path = args.file_path ?? args.notebook_path;
    if (typeof path === "string" && !protectedPath(path)) return null;
    const targets =
      input.tool_name === "apply_patch" && typeof args.patch === "string"
        ? patchWriteTargets(args.patch)
        : null;
    if (targets?.every((target) => !protectedPath(target.path))) return null;
  }
  if (tool === "shell") {
    const command = args.command ?? args.cmd;
    const requestedDirectory = args.workdir ?? args.cwd ?? root;
    let directory: string | null = null;
    try {
      if (typeof requestedDirectory === "string")
        directory = realpathSync.native(
          isAbsolute(requestedDirectory)
            ? requestedDirectory
            : `${root}/${requestedDirectory}`,
        );
      // Repository helpers are reviewed at the root, not at a same-named script
      // below an arbitrary tool cwd. Built-in metadata reads remain usable,
      // and so is the session's own stop request for this gate.
      if (
        directory === root &&
        (managedUsageCommand(input, session) || gateStopCommand(command))
      )
        return null;
      // WO-158 criterion 6: the fixed read-only list, judged stage by stage.
      const reads =
        directory && typeof command === "string"
          ? liveGateReads(command)
          : null;
      if (
        directory &&
        reads &&
        (!reads.helper || directory === root) &&
        (!reads.git || !configuredGitPrograms(directory))
      )
        return null;
      if (
        directory &&
        permissionEffect(input, root, tools) === "repo.read" &&
        !(
          typeof command === "string" &&
          shellInvocations(command).some((words) =>
            words.some((word) => basename(word) === "git"),
          ) &&
          configuredGitPrograms(directory)
        ) &&
        (directory === root ||
          (typeof command === "string" && metadataCommand(command, false)))
      )
        return null;
    } catch {
      // An opaque or unclassifiable shell cannot establish that it is read-only.
    }
    let paths: readonly string[] | null = null;
    try {
      paths = typeof command === "string" ? shellWritePaths(command) : null;
    } catch {
      // Classification gaps delegate normally, but cannot prove that a shell
      // invocation leaves the inputs of an already-running gate untouched.
    }
    if (
      directory &&
      paths &&
      !(
        typeof command === "string" &&
        shellInvocations(command).some((words) =>
          words.some((word) => basename(word) === "git"),
        ) &&
        configuredGitPrograms(directory)
      ) &&
      paths.every(
        (path) =>
          !protectedPath(isAbsolute(path) ? path : `${directory}/${path}`),
      )
    )
      return null;
  }
  const observation = `DOTLN_HARNESS_REFUSED: write may change gate inputs during active gate ${runs.map((run) => `${run.command} (run ${run.runId}, pid ${run.pid})`).join("; ")}.`;
  return stopLevelIn(stops, "live-gate") === "refuse"
    ? `${observation} ${GATE_STOP_TEXT} ${LIVE_GATE_READ_TEXT}`
    : observation;
}

function assertHarnessRuntime(
  config: Pick<HookConfig, "compilerPackageVersion" | "runtime">,
  root: string,
): void {
  if (
    config.compilerPackageVersion !== COMPILER_PACKAGE_VERSION ||
    config.runtime.skeletonVersion !== HARNESS_HOST_VERSION ||
    config.runtime.boundaryContract !== "feedback-v1"
  )
    throw new Error("pins-differ: pinned runtime version differs");
  if (!config.runtime.files?.length)
    throw new Error("runtime-unavailable: runtime pins missing");
  for (const file of config.runtime.files) {
    const path = config.runtime.snapshot
      ? `${config.runtime.snapshot}/${file.path}`
      : file.path;
    if (!existsSync(join(root, path)))
      throw new Error(
        `${config.runtime.snapshot ? "snapshot-missing" : "runtime-unavailable"}: pinned runtime file missing`,
      );
    if (
      `fnv1a64:${fnv1a64(readFileSync(contained(root, path), "utf8"))}` !==
      file.hash
    )
      throw new Error("pins-differ: pinned runtime bytes differ");
  }
}
/** A hook's whole judgment. Each stop it meets answers at the level this
 * root gives it; the lines of those that advised are collected in `advised`
 * and joined to the response the call goes on with. A caller that passes
 * its own list also holds those lines when the judgment throws. */
export async function evaluateHarnessHook(
  config: HookConfig,
  input: HarnessInput,
  root: string,
  boundary: typeof feedbackBoundary,
  // WO-144: why the session's directory is not this worktree's root, if so.
  moved?: unknown,
  advised: AdvisedStops = [],
  promptReceipt: PromptReceipt = {},
  observed: { journal?: SessionJournal } = {},
): Promise<Record<string, unknown>> {
  return withAdvisedStops(
    await judgeHarnessHook(
      config,
      input,
      root,
      boundary,
      moved,
      advised,
      promptReceipt,
      observed,
    ),
    advised,
  );
}
async function judgeHarnessHook(
  config: HookConfig,
  input: HarnessInput,
  root: string,
  boundary: typeof feedbackBoundary,
  moved: unknown,
  advised: AdvisedStops,
  promptReceipt: PromptReceipt,
  observed: { journal?: SessionJournal },
): Promise<Record<string, unknown>> {
  if (config.event === "SessionStart") {
    const { snapshot, ...built } = config.runtime;
    assertHarnessRuntime({ ...config, runtime: built }, root);
  }
  assertHarnessRuntime(config, root);
  if (config.kind === "observe") observed.journal = sessionJournal(root, input);
  if (input.hook_event_name !== config.event || !input.session_id)
    throw new Error("Hook input contract mismatch");
  const desktop =
    config.kind === "permission"
      ? desktopControlResponse(config.event, input, root)
      : null;
  if (
    (desktop?.hookSpecificOutput as { permissionDecision?: string } | undefined)
      ?.permissionDecision === "deny"
  )
    return desktop!;
  // What a fork's gh would reach depends on the clone the command runs in, so
  // this judgment needs no worktree root and survives a moved session directory.
  const ghRepository =
    config.kind === "permission"
      ? ghRepositoryJudgment(input, config.tools)
      : null;
  if (ghRepository?.refusal) {
    const denied = answerStop(
      config,
      advised,
      "gh-repository",
      ghRepository.refusal,
    );
    if (denied) {
      try {
        record(root, input, { ghRepositoryRefused: ghRepository.command });
      } catch {
        /* Observation cannot change the refusal. */
      }
      return denied;
    }
  }
  const planFirst =
    config.kind === "permission"
      ? planFirstWriteResponse(config, input, root)
      : null;
  if (planFirst) return planFirst;
  let outside: Record<string, unknown> | null = null;
  let outsideEffect: string | undefined;
  try {
    const judgment = outsideWriteResponse(
      config,
      input,
      root,
      moved !== undefined,
      advised,
    );
    outside = judgment.response ?? null;
    outsideEffect = judgment.effect;
  } catch (error) {
    const cause = error instanceof Error ? error.message : "unknown failure";
    outside = protocolAdvisory(`outside-write guard unavailable: ${cause}`);
    try {
      if (config.kind === "permission")
        record(root, input, {
          outsideWrite: {
            status: "unobserved",
            cause,
            ...(moved !== undefined ? { workingDirectory: "moved" } : {}),
          },
          delegated: true,
        });
    } catch {
      /* Observation cannot change admission. */
    }
  }
  const outsideDenied =
    (outside?.hookSpecificOutput as { permissionDecision?: string } | undefined)
      ?.permissionDecision === "deny";
  // Desktop elections and outside destinations belong to the installed
  // instance even after cwd moves; the other root-bound checks stand down.
  if (moved !== undefined) {
    if (outsideDenied) return outside!;
    if (desktop) return desktop;
    // A stop that advised here has said what it found; the moved directory
    // is then no failure to report in its place.
    if (advised.length) return {};
    throw moved;
  }
  // Grant failure must not skip any existing refusal. Conversely an observer
  // or opaque permission classifier cannot erase a known destination refusal.
  let result: Record<string, unknown>;
  try {
    result = await evaluateExistingHarnessHook(
      config,
      input,
      root,
      boundary,
      outsideEffect,
      desktop,
      ghRepository?.advisory,
      advised,
      promptReceipt,
      observed.journal,
    );
  } catch (error) {
    if (outsideDenied) return outside!;
    throw error;
  }
  const permission = result.hookSpecificOutput as
    { permissionDecision?: string } | undefined;
  return permission?.permissionDecision === "deny" ||
    result.decision === "block"
    ? result
    : (outside ?? result);
}

async function evaluateExistingHarnessHook(
  config: HookConfig,
  input: HarnessInput,
  root: string,
  boundary: typeof feedbackBoundary,
  outsideEffect?: string,
  desktop: Record<string, unknown> | null = null,
  ghAdvisory?: string,
  advised: AdvisedStops = [],
  promptReceipt: PromptReceipt = {},
  hookJournal?: SessionJournal,
): Promise<Record<string, unknown>> {
  if (
    config.event === "SessionStart" &&
    input.hook_event_name === "SessionStart"
  ) {
    const warning = input.agent_id
      ? null
      : initializeSubagentCounter(
          harnessStateDirectory(root),
          input.session_id,
        );
    const override = input.agent_id ? null : openOverrideAdvisory(root);
    if (warning && override)
      return protocolAdvisory(`subagent ${warning}; ${override}`);
    if (warning)
      return subagentAdvisory(protocolAdvisory(`subagent ${warning}`));
    return override ? { systemMessage: override } : {};
  }
  const session = readJson(statePath(root, input), initialSession(), true);
  // A lifecycle worker definition is a role selector, not the parent's
  // session state. Root sessions retain their established identity.
  if (lifecycleWorker(input)) {
    const role = input.agent_type!.slice("dotln-".length);
    const level = input.effort?.level;
    if (
      session.role !== role ||
      (level && session.selectedEffort?.level !== level)
    ) {
      session.role = role;
      if (level) session.selectedEffort = { level, source: "hook-input" };
      writeJson(statePath(root, input), session);
    }
  }
  if (config.kind === "agent-finished") {
    // The stop is read in the parent's facts, so it is filed under the
    // parent's scope: a lifecycle worker keeps a session state of its own,
    // whose phase is the worker's and never the parent's.
    const parent = lifecycleWorker(input)
      ? readJson(
          join(
            harnessStateDirectory(root),
            `${digest(input.session_id ?? "unknown")}.json`,
          ),
          initialSession(),
          true,
        )
      : session;
    const judgment = workerStopJudgment(
      root,
      input,
      observationContext(parent),
      config,
    );
    // A helper's actor is its spawner's, whose reservation is not its to
    // release. A lifecycle worker's reservation ends with the stop the host
    // admits: a stop refused for the worker's own running task leaves the
    // worker at work, and the worktree's writer with it.
    if (lifecycleWorker(input) && judgment.decision !== "block")
      releaseHarnessWriter(root, input);
    return judgment;
  }
  if (config.kind === "denial") {
    const routerLaunch =
      session.role === "router" &&
      input.tool_name === "Bash" &&
      routerDriverCommand(root, String(input.tool_input?.command ?? ""), true);
    if (routerLaunch) {
      session.routerLaunchRefused = true;
      writeJson(statePath(root, input), session);
    }
    const bytes = JSON.stringify(input.tool_input ?? {});
    const bracket =
      /\[([A-Za-z][A-Za-z -]{0,95})\]/.exec(input.reason ?? "")?.[0] ?? null;
    record(root, input, {
      typedEvent: "HostPermissionDenied",
      ...observationContext(session),
      tool: /^[A-Za-z0-9_.:-]{1,128}$/.test(input.tool_name ?? "")
        ? input.tool_name
        : "unknown",
      inputDigest: textDigest(bytes),
      inputBytes: Buffer.byteLength(bytes),
      rule: bracket,
    });
    return {
      systemMessage: routerLaunch
        ? "DotLn: host permission denied the canonical driver. Stop this router attempt; no retry or alternative launcher is admitted until a new operator drive phrase."
        : "DotLn advisory: host permission denied the call. The operator can run it with the ! prefix, or use /permissions → Recently denied to retry. No retry is requested by this hook.",
    };
  }
  const gateReason = activeGateWriteReason(
    input,
    root,
    config.tools,
    session,
    config.stops,
  );
  if (gateReason) {
    const denied = answerStop(config, advised, "live-gate", gateReason);
    if (denied) return denied;
  }
  const planningRefusal = planningWriteRefusal(input, root, config.tools);
  if (planningRefusal) {
    const denied = answerStop(
      config,
      advised,
      "planning-branch",
      planningRefusal,
      { covered: PLANNING_COVERED },
    );
    if (denied) return denied;
  }
  const correctionPath = join(
    harnessStateDirectory(root),
    `${sessionKey(input)}.correction.json`,
  );
  const correction = readJson<CorrectionState | null>(correctionPath, null);
  if (correction) session.correction = correction;
  else delete session.correction;
  const scope = readJson<HarnessReadScope | null>(
    join(harnessStateDirectory(root), "read-scope.json"),
    null,
  );
  const {
    path: journal,
    rows: journalEntries,
    readableFrom,
  } = hookJournal ?? sessionJournal(root, input);
  if (journalEntries.length || existsSync(journal)) {
    session.reads = journalEntries.flatMap((row) => row.receipts ?? []);
    session.byteReads = journalEntries.flatMap((row) => row.byteReads ?? []);
  }
  const observationScope = (now?: string) =>
    hookObservationScope(root, sessionKey(input), session, now, journalEntries);
  if (config.kind === "session") {
    if (!input.agent_id)
      initializeSubagentCounter(harnessStateDirectory(root), input.session_id);
    let additionalContext: string | undefined;
    let receipt: string | undefined;
    let scratchAdvisory: string | undefined;
    // The instance's worker and model names mark where a dispatch phrase
    // ends; which worker a launch takes is the session's own reading.
    const intent = harnessPromptIntent(input.prompt, config.workerNames ?? []);
    const role =
      config.roles?.find((role) => role.intents.includes(intent)) ??
      config.roles?.find(
        (role) =>
          role.intents.includes(intent) ||
          role.intents.some(
            (prefix) =>
              ["planning:", "ideation:", "drive:"].includes(prefix) &&
              intent.startsWith(prefix),
          ),
      );
    if (role) {
      const auxiliary =
        ["planner", "refuter", "router"].includes(role.name) ||
        ["resume: status", "resume: times"].includes(intent);
      let control: ControlView = auxiliary
        ? {
            workOrder: null,
            workOrderPath: null,
            phase: "none",
            latestVerdict: null,
          }
        : harnessControl(root);
      const dispatched = auxiliary
        ? null
        : recordDispatch(
            root,
            input,
            control,
            intent,
            role.name,
            config.tools,
            session,
            boundary,
            config,
            advised,
            promptReceipt,
          );
      if (dispatched && "refusal" in dispatched)
        return protocolRefusal(config.event, dispatched.refusal);
      if (dispatched) {
        control = dispatched.control;
        receipt = dispatched.receipt;
      }
      additionalContext = `DotLn resolved role ${role.name}. Load the dotln-${role.name} skill.${control.workOrderPath ? ` Read the selected work order ${control.workOrderPath} before interpreting the phase, including a closed phase.` : " Follow its requested observation or planning/ideation procedure."} A skill grants no authority.${dispatched ? `\n${dispatched.context}` : ""}`;
      const scratch = ensureHarnessSessionScratch(input.session_id, root);
      scratchAdvisory = scratch.advisory;
      additionalContext += `\nDotLn session scratch: ${scratch.path}. ${scratchAdvisory ?? "Use this path for temporary work."} Native scratch and /tmp need a separate grant when outside system-temp; a printed path does not override the active grants.`;
      if (input.session_id)
        additionalContext += `\n${usageReadbackLine(input.session_id)}`;
      const expected: Record<string, string> = {
        "resume: next": "ImplementationReady",
        "resume: fix": "RepairCompleted",
        "resume: verify": "VerificationCompleted",
        "resume: final review": "FinalReviewCompleted",
      };
      let opened: string | undefined;
      if (!auxiliary || !session.role || role.name === "router") {
        if (role.name !== "release-close") {
          delete session.releaseCloseDispatch;
          delete session.pendingReleaseClose;
        }
        if (!["resume: status", "resume: times"].includes(intent))
          opened = bindDispatchBound(
            root,
            session,
            role.name,
            intent,
            control.workOrder,
          );
        session.role = role.name;
        delete session.routerLaunchRefused;
        session.intent = intent;
        session.startingEventCount = localEvents(
          root,
          control.workOrder,
        ).length;
        session.startingRevision = git(root, ["rev-parse", "HEAD"]).trim();
        // A router selects no order of its own; its phrase names the one it
        // drives, and its usage belongs to that order.
        const order =
          role.name === "router"
            ? (/^drive: (WO-\d{3})$/.exec(intent)?.[1] ?? control.workOrder)
            : control.workOrder;
        if (order) session.workOrder = order;
        session.startedAt ??= new Date().toISOString();
        session.usageSessionKey = sessionKey(input);
        session.beforeOutputs ??= outputSnapshot(root);
        session.authoredPaths ??= [];
        if (
          expected[intent] &&
          !["closed", "withdrawn"].includes(control.phase)
        )
          session.expectedEvent = expected[intent]!;
        else delete session.expectedEvent;
      }
      const path = config.instructionFile ?? "CLAUDE.md";
      record(root, input, {
        role: role.name,
        reads: [
          {
            path,
            startLine: 1,
            endLine: physicalLines(readFileSync(contained(root, path), "utf8")),
          },
        ],
        source: "instruction-autoload",
        // The first row this hook writes after its binding.
        ...(opened ? { opensDispatch: opened } : {}),
      });
    }
    // Version is a bounded CLI observation, never the session's launch claim.
    // The input override is a harness-owned observation channel for adapters.
    let warning: string | undefined;
    const discovery = join(root, "docs/discovery/environment.json");
    if (
      existsSync(discovery) &&
      !session.versionWarning &&
      (!session.versionObservation ||
        (input.harness_version &&
          input.harness_version !== session.versionObservation.value))
    ) {
      const harnessId = harnessInputHarness(input);
      const copilot =
        harnessId === "copilot-cli"
          ? currentCopilotSession(root, { sessionId: input.session_id })
          : undefined;
      const observation = copilot
        ? copilot.harnessVersion
          ? { value: copilot.harnessVersion, channel: copilot.source }
          : undefined
        : observeSessionHarnessVersion(input.harness_version);
      const version = observation?.value;
      if (observation) session.versionObservation = observation;
      const observed = readJson<{
        effortReadbackProbe?: {
          harnesses?: Record<
            string,
            {
              versionLines?: { classification: string; line: string }[];
              versions?: { classification: string; value: string }[];
            }
          >;
        };
      }>(discovery, {});
      const harness = observed.effortReadbackProbe?.harnesses?.[harnessId];
      const lines = [
        ...new Set([
          ...(harness?.versionLines ?? [])
            .filter((row) => row.classification === "observed")
            .map((row) => row.line),
          ...(harness?.versions ?? [])
            .filter((row) => row.classification === "observed")
            .map((row) => row.value.split(".").slice(0, 2).join(".")),
        ]),
      ];
      if (
        version &&
        !lines.includes(version.split(".").slice(0, 2).join("."))
      ) {
        warning = `DotLn: harness ${version} leaves observed lines ${lines.join(", ") || "none"}; run npm run discover -- harness.`;
        session.versionWarning = version;
      }
    }
    writeJson(statePath(root, input), session);
    // Measurement grants no effects and does not classify untyped language.
    // The session hook owns the standard token's measurement, with or without
    // the separately configured correction-effect hook.
    observeTypedCorrection(root, observationScope(), input.prompt ?? "");
    const daily =
      input.hook_event_name === "UserPromptSubmit"
        ? await dailyUseLine(root)
        : undefined;
    const now = new Date().toISOString();
    const preceding = precedingPromptObservation(
      input,
      journalEntries,
      readableFrom,
      now,
      promptReceipt,
    );
    additionalContext = [
      additionalContext,
      preceding?.line,
      preceding?.line && !config.unequippedRules?.includes("question-pathways")
        ? OPERATOR_ANSWER_CONTEXT
        : undefined,
      // A quality pass is requested by the prompt's own first content line,
      // the line every dispatch prefix is read from. A task notification or
      // another agent's report opens with its envelope there, so it never
      // receives the document-editing guidance.
      input.hook_event_name === "UserPromptSubmit" &&
      harnessPromptLine(input.prompt).text.startsWith("quality pass:")
        ? qualityPassGuidance
        : undefined,
      observationBoundary(root, observationScope(now), {
        now,
        ...(preceding
          ? {
              transcript: preceding.transcript,
              openPrompt: Boolean(preceding.line),
            }
          : {}),
        ...(input.prompt ? { prompt: input.prompt } : {}),
        ...(input.transcript_path
          ? { transcriptPath: input.transcript_path }
          : {}),
        ...(daily ? { daily } : {}),
      }),
    ]
      .filter(Boolean)
      .join("\n");
    // The receipt is the operator's only terminal evidence of the dispatch;
    // the briefing itself reaches the model alone.
    const notices = [
      receipt,
      warning,
      scratchAdvisory,
      dispatchBindingAdvisory(session),
    ]
      .filter(Boolean)
      .join("\n");
    return additionalContext
      ? {
          ...(notices ? { systemMessage: notices } : {}),
          hookSpecificOutput: {
            hookEventName: "UserPromptSubmit",
            additionalContext,
          },
        }
      : notices
        ? { systemMessage: notices }
        : {};
  }
  if (config.kind === "observe") {
    const cliBinding = await observeCliDispatch(root, input, session);
    // A failed call wrote no output to read; its shell diagnostic alone is
    // answered and counted, at the call itself.
    if (input.hook_event_name === "PostToolUseFailure") {
      writeJson(statePath(root, input), session);
      return observeShellDiagnostics(
        root,
        input,
        session.role,
        observationScope,
      );
    }
    if (
      input.hook_event_name === "PostToolUse" &&
      ["Agent", "Task"].includes(input.tool_name ?? "")
    ) {
      linkSubagentResult(harnessStateDirectory(root), input, root);
      linkDrivenResult(input);
    }
    const before = session.reads.length;
    const authorship = observeAuthorship(input, root, session);
    if (input.hook_event_name === "PreToolUse") {
      record(root, input, {
        role: session.role,
        ...(authorship ? { authorship } : {}),
        toolStep: true,
        commandRun: ["Bash", "exec_command"].includes(input.tool_name ?? ""),
      });
      writeJson(statePath(root, input), session);
      return {};
    }
    const rangesBefore = session.byteReads?.length ?? 0;
    const paths = observeRead(input, root, session);
    const outside = scope
      ? paths.filter(
          (read) =>
            !scope.reads.some(
              (entry) =>
                entry.path === read.path &&
                entry.startLine <= read.startLine &&
                entry.endLine >= read.endLine,
            ),
        )
      : [];
    record(root, input, {
      reads: paths,
      role: session.role,
      workOrder: observationScope().workOrder,
      phase: observationScope().phase,
      ...(observeBackgroundTool(
        input.tool_name ?? "",
        input.tool_input ?? {},
        input.tool_response ?? {},
        new Date().toISOString(),
        input.tool_use_id,
        input.agent_id,
      ) ?? {}),
      ...(authorship ? { authorship } : {}),
      receipts: session.reads.slice(before),
      byteReads: session.byteReads?.slice(rangesBefore) ?? [],
      ...(outside.length ? { outsideDirectedSet: outside } : {}),
    });
    writeJson(statePath(root, input), session);
    // Last, so that a call whose other observations fail is neither counted
    // nor answered.
    const shell = observeShellDiagnostics(
      root,
      input,
      session.role,
      observationScope,
    );
    const shellContext = shell.hookSpecificOutput as
      { hookEventName?: string; additionalContext?: string } | undefined;
    const bindingContext = cliBinding.hookSpecificOutput as
      { hookEventName?: string; additionalContext?: string } | undefined;
    const combined = {
      ...shell,
      ...cliBinding,
      ...(shellContext || bindingContext
        ? {
            hookSpecificOutput: {
              ...shellContext,
              ...bindingContext,
              additionalContext: [
                shellContext?.additionalContext,
                bindingContext?.additionalContext,
              ]
                .filter(Boolean)
                .join("\n"),
            },
          }
        : {}),
    };
    if (outside.length)
      return {
        ...protocolAdvisory("observed read outside the directed set"),
        ...combined,
      };
    return combined;
  }
  if (config.kind === "finish") {
    if (!config.policy) throw new Error("Missing compiled finish policy");
    const unmet: string[] = [];
    let observation = "";
    let running = "";
    let unfinishedLine = "";
    let continuation: string | undefined;
    // A check that throws fails the hook, which then asks the host nothing.
    let checked = false;
    try {
      for (const unit of config.policy.units) {
        if (
          !["application-evidence", "output-review", "complete-scope"].includes(
            unit.trigger,
          )
        )
          continue;
        const policy = compileFeedbackUnits([{ ...unit, enforcement: "hard" }]);
        let facts: readonly FeedbackBoundaryRequest[];
        try {
          facts = harnessFeedbackFacts(policy, input, root, session);
        } catch (error) {
          // A completion check may depend on evidence from an earlier
          // session. If its lookup fails, keep the check pending and still
          // deliver this session's observed facts at the end of the turn.
          if (unit.trigger !== "application-evidence") throw error;
          unmet.push(unit.unitId, "application evidence unavailable");
          continue;
        }
        try {
          for (const fact of facts) boundary(policy, fact, () => {});
        } catch (error) {
          if (!(error instanceof FeedbackRefused)) throw error;
          unmet.push(unit.unitId);
        }
      }
      checked = true;
    } finally {
      // The writer is released whatever follows, at every Stop but the one
      // whose row records that it asks the host to continue.
      try {
        if (session.role && session.startedAt) {
          try {
            measureHarnessSessionUsage(
              root,
              session,
              sessionKey(input),
              input.transcript_path,
            );
          } catch {
            unmet.push("process-cost observation could not be recorded");
            record(root, input, { usage: "collection-failed" });
          }
        }
        const now = new Date().toISOString();
        const stopScope = observationScope(now);
        observation = observationBoundary(root, stopScope, {
          now,
          stop: true,
          reentry: input.stop_hook_active === true,
          ...(input.transcript_path
            ? { transcriptPath: input.transcript_path }
            : {}),
        });
        // Reuse the existing task fold, including terminal observations. A task
        // only counts here when this session journal witnessed its dispatch.
        let tasksRunning: number | null = null;
        try {
          const tasks = observedFacts(root, stopScope, now).tasks.filter(
            (task) => task.dispatchedAt && !terminalTaskState(task.state),
          );
          tasksRunning = tasks.length;
          if (tasks.length)
            running = `DotLn advisory: background dispatches still running by this session's journal: ${tasks.map((task) => `${task.label} (${String(task.key).slice(0, 12)}, ${task.state})`).join(", ")}; expected completion: ${session.expectedEvent ?? "none"}.`;
        } catch {
          // Missing optional task observation preserves the existing Stop advice.
        }
        let dispatchUnfinished: boolean | null = null;
        let since =
          session.dispatchObservation?.startedAt ??
          session.boundDispatch?.startedAt ??
          session.startedAt;
        try {
          const attempt = dispatchAttempt(root, session);
          since = attempt.since;
          dispatchUnfinished = Boolean(
            session.workOrder &&
            session.expectedEvent &&
            ["executor", "verifier", "reviewer"].includes(session.role ?? "") &&
            !attempt.completed,
          );
        } catch {
          // An unreadable order cannot establish that work is still owed.
        }
        const messages = operatorMessagesSinceDispatch(
          journalEntries,
          session,
          since,
        );
        const operatorSince: string | null = messages.length
          ? messages.at(-1)!.class
          : null;
        const operatorInTurn = operatorClassInTurn(
          journalEntries,
          readableFrom,
          session,
          since,
          messages,
          () => lastInterruptAt(root, input, stopScope),
        );
        // The turn left its dispatch unfinished with nothing recorded that needs
        // the operator: no task of its own runs, and all the operator wrote in
        // it asked for no stop.
        const leftUnfinished =
          dispatchUnfinished === true &&
          tasksRunning === 0 &&
          (operatorInTurn === null ||
            conversationalClasses.has(operatorInTurn));
        // Once for a dispatch: the host's flag shows one retry in a row and no
        // more, so the journal's earlier request is what bounds the dispatch.
        // A journal that does not hold the whole dispatch leaves the turn's
        // reading "unknown" above, so a request it may have lost is never
        // read as no request.
        const writer =
          checked &&
          leftUnfinished &&
          !input.agent_id &&
          !stopReentry(input) &&
          !journalEntries.some(
            (row) =>
              row.event === "Stop" &&
              row.finished === true &&
              row.continuationRequested === true &&
              !(since && row.recordedAt < since),
          )
            ? continuationWriter(root, input, session)
            : null;
        // A session that is sent back works, so it takes the writer where no
        // session holds it.
        const asks =
          writer === "held" ||
          (writer === "free" && takeWriterToContinue(root, input));
        if (leftUnfinished && !asks)
          unfinishedLine = `DotLn: this turn ended with ${session.workOrder}'s \`${session.intent}\` unfinished, and nothing recorded needs the operator.`;
        const obligations = harnessOutputObligations(root, session);
        record(root, input, {
          finished: true,
          dispatchUnfinished,
          tasksRunning,
          operatorSince,
          operatorInTurn,
          continuationRequested: asks,
          completionReady: unmet.length === 0,
          advisory: unmet,
          outputCount: obligations.filter((row) => row.obligation === "read")
            .length,
          outputBytes: obligations
            .filter((row) => row.obligation === "read")
            .reduce((sum, row) => sum + row.bytes, 0),
        });
        if (asks)
          continuation = continuationReason(
            session.workOrder!,
            session.intent ?? "",
          );
      } finally {
        if (continuation === undefined) releaseHarnessWriter(root, input);
      }
    }
    let standingLine: string;
    try {
      const { dispatchStanding, dispatchStandingLine } =
        await dispatchBounds(root);
      standingLine = dispatchStandingLine(
        dispatchStanding(root, { session: input.session_id }),
      );
    } catch (error) {
      standingLine = `dispatch standing: unavailable (${error instanceof Error ? error.message : String(error)})`;
    }
    let systemMessage: string;
    try {
      systemMessage = [
        subagentSummary(
          subagentUsage(root, harnessStateDirectory(root), input.session_id),
          root,
        ),
        observation,
        ...(unmet.length
          ? [
              `DotLn advisory: pending ${unmet.join(", ")}; these observations do not block lifecycle completion.`,
            ]
          : []),
        ...(running
          ? [running]
          : [pruneCompletedHarnessSession(root, input.session_id)]),
        ...(unfinishedLine ? [unfinishedLine] : []),
        standingLine,
      ].join("\n");
    } catch (error) {
      // The row already records a request, so that request goes out with the
      // failure in the summary's place. A Stop that asks nothing fails as any
      // other hook does.
      if (continuation === undefined) throw error;
      systemMessage = `DotLn advisory: this Stop's summary could not be built (${error instanceof Error ? error.message.replace(/[\u0000-\u001f\u007f]+/g, " ").slice(0, 120) : "non-error failure"}).`;
    }
    if (continuation === undefined) return { systemMessage };
    const request = { decision: "block", reason: continuation, systemMessage };
    continuationRequests.add(request);
    return request;
  }
  if (config.kind === "permission") {
    if (!config.envelope) throw new Error("Missing compiled authority");
    if (session.role === "router" && session.routerLaunchRefused) {
      const denied = answerStop(
        config,
        advised,
        "router",
        "DOTLN_ROUTER_LAUNCH_REFUSED: the host denied this router's launcher; stop until a new operator drive phrase.",
      );
      if (denied) return denied;
    }
    const spawn = config.tools?.[input.tool_name ?? ""] === "spawn";
    const phraseAgent = routerPhrases[String(input.tool_input?.prompt ?? "")];
    if (
      spawn &&
      !input.agent_id &&
      session.role === "router" &&
      (!phraseAgent || phraseAgent !== input.tool_input?.subagent_type)
    ) {
      const denied = answerStop(
        config,
        advised,
        "router",
        "DOTLN_ROUTER_SPAWN_REFUSED: a router worker receives exactly one lifecycle phrase and the agent type that phrase names; select the order by its recorded working directory.",
      );
      if (denied) return denied;
    }
    if (session.role === "router" && !input.agent_id) {
      const tool = config.tools?.[input.tool_name ?? ""];
      const command = String(
        input.tool_input?.command ?? input.tool_input?.cmd ?? "",
      );
      if (
        tool === "write" ||
        (tool === "shell" &&
          !listedRead(root, command) &&
          !routerDriverCommand(root, command) &&
          !managedUsageCommand(input, session))
      ) {
        const denied = answerStop(
          config,
          advised,
          "router",
          "DOTLN_ROUTER_WRITE_REFUSED: a router edits nothing and runs only reads, its driver and its usage command; its phase workers make every change.",
        );
        if (denied) return denied;
      }
    }
    // A review or refutation worker probes with single tests: a gate it
    // started would hold the worktree's live-gate refusal against the session
    // that launched it for the gate's whole run.
    const workerGate = reviewWorkerGate(input, config.tools);
    if (workerGate) {
      const denied = answerStop(
        config,
        advised,
        "worker-gate",
        workerGateRefusal(workerGate),
      );
      if (denied) {
        record(root, input, { workerGateRefused: workerGate });
        return denied;
      }
    }
    if (ghAdvisory) record(root, input, { advisory: ghAdvisory });
    // A driven worker's helper reviews beside it; only the worker changes the
    // order's worktrees. Its one write is its own session scratch.
    const drivenLane = drivenHelper(input) ? drivenWorkerContext() : null;
    if (drivenLane) {
      const tool = config.tools?.[input.tool_name ?? ""];
      const filePath = input.tool_input?.file_path;
      if (
        tool === "write"
          ? !(
              typeof filePath === "string" &&
              withinRoot(
                prospectiveRealpath(harnessSessionScratch(input.session_id)),
                prospectiveRealpath(resolve(root, filePath)),
              )
            )
          : tool === "shell" && !helperShellRead(input, root, drivenLane)
      ) {
        const denied = answerStop(
          config,
          advised,
          "driven-helper",
          `DOTLN_HARNESS_REFUSED: ${drivenHelperWrites}`,
        );
        if (denied) return denied;
      }
    }
    // Every use counts: a launch, a re-task of an agent and each worker a
    // kit command launches.
    const use = workerUse(input, config.tools);
    const startsWorker = spawn || Boolean(use.retask || use.kit);
    let boundAdvisory: string | undefined;
    if (startsBoundedWork(input, startsWorker)) {
      try {
        const {
          dispatchStanding,
          dispatchBoundObservation,
          dispatchBoundMessage,
          recordBoundStop,
        } = await dispatchBounds(root);
        const standing = dispatchStanding(root, { session: input.session_id });
        if (standing.state === "exceeded") {
          // The stop is recorded where the bound stopped the work: a bound
          // that advises stops nothing.
          let recording = "";
          const refuses =
            stopLevelIn(config.stops, "dispatch-bound") === "refuse";
          if (refuses)
            try {
              recordBoundStop(root, standing, "hook");
            } catch (error) {
              recording = ` Stop record unavailable: ${error instanceof Error ? error.message : String(error)}.`;
            }
          const denied = answerStop(
            config,
            advised,
            "dispatch-bound",
            refuses
              ? dispatchBoundMessage(standing) + recording
              : dispatchBoundObservation(standing),
          );
          if (denied) return denied;
        }
      } catch (error) {
        boundAdvisory = `DotLn advisory: dispatch standing unavailable: ${error instanceof Error ? error.message : String(error)}; existing judgments remain active.`;
      }
    }
    // A cap whose stop advises still counts the use it lets through.
    const admission =
      startsWorker || input.agent_id
        ? admitSubagentTool(root, harnessStateDirectory(root), input, spawn, {
            ...use,
            enforce: stopLevelIn(config.stops, "worker-cap") === "refuse",
          })
        : undefined;
    const overCap = admission?.refusal ?? admission?.exceeded;
    if (overCap) {
      const denied = answerStop(config, advised, "worker-cap", overCap);
      if (denied) return denied;
    }
    // Charged last, so a use refused above costs the drive nothing.
    const driven = admitDrivenTool(input, spawn, {
      ...use,
      enforce: stopLevelIn(config.stops, "driven-budget") === "refuse",
    });
    const overBudget = driven?.refusal ?? driven?.exceeded;
    if (overBudget) {
      const denied = answerStop(config, advised, "driven-budget", overBudget);
      if (denied) return denied;
    }
    const liveGates = startsWorker ? activeGateRuns(root) : [];
    const gateAdvisory = liveGates.length
      ? `DotLn advisory: ${spawn ? "spawn" : use.retask ? "re-task" : "kit launch"} admitted during live gate ${liveGates.map((run) => `${run.runId} (${run.kind ?? "unknown"})`).join(", ")}; probes under node, npm and harness bounded will be refused until it ends.`
      : undefined;
    if (gateAdvisory) record(root, input, { advisory: gateAdvisory });
    const spawnAdvisory = [admission?.advisory, gateAdvisory, boundAdvisory]
      .filter(Boolean)
      .join("\n");
    // A counter advisory never bypasses the existing permission classification.
    if (admission?.advisory)
      record(root, input, {
        subagents: admission.usage,
        advisory: admission.advisory,
      });
    const scopeResult = scope ? readScopeRefusal(input, root, scope) : null;
    if (scopeResult) {
      record(root, input, {
        allowed: true,
        readScopeObservation: scopeResult.reason,
        ...(scopeResult.attemptedRead
          ? { attemptedRead: scopeResult.attemptedRead }
          : {}),
      });
    }
    if (scopeResult) return protocolAdvisory(scopeResult.reason);
    const publication = alteredPublication(root, input, session);
    if (publication && "hookSpecificOutput" in publication) return publication;
    // An unchanged call still goes through the original authority check.
    const close = publication
      ? null
      : releaseCloseAdmission(root, input, session);
    if (close) {
      if (close.advisory) {
        record(root, input, { advisory: close.advisory });
        return protocolAdvisory(close.advisory);
      }
      record(root, input, {
        releaseCloseAdmission:
          session.releaseCloseDispatch?.workOrder ?? "pending",
      });
      return close.response!;
    }
    const target = publication
      ? null
      : registeredTargetAdmission(root, input, session);
    if (target?.response) {
      record(root, input, { registeredTargetAdmission: target.journal });
      return target.response;
    }
    if (target?.advisory) record(root, input, { advisory: target.advisory });
    if (desktop) return desktop;
    const effect = permissionEffect(input, root, config.tools, outsideEffect);
    const decision = harnessAuthorization(
      session.correction
        ? {
            ...config.envelope,
            allowedEffects: config.envelope.allowedEffects.filter((effect) =>
              session.correction!.allowedEffects.includes(effect),
            ),
          }
        : config.envelope,
      effect,
      Date.now(),
    );
    record(root, input, {
      effect,
      allowed: decision.authorized,
      ...(publication ? { publicationCommand: "unchanged" } : {}),
    });
    if (publication) {
      const advice = protocolAdvisory(
        publication.reason ?? "Run the publication helper by itself",
      );
      if (!decision.authorized)
        advice.systemMessage += ` Compiled authority does not permit ${effect}.`;
      advice.systemMessage += `\n${publication.bare}`;
      return advice;
    }
    return decision.authorized
      ? ghAdvisory
        ? protocolAdvisory(ghAdvisory)
        : spawnAdvisory
          ? subagentAdvisory({ systemMessage: spawnAdvisory })
          : {}
      : protocolAdvisory(`compiled authority does not permit ${effect}`);
  }
  if (!config.policy) throw new Error("Missing compiled unit");
  if (
    config.policy.units[0]?.trigger === "semantic-correction" &&
    config.correctionToken &&
    input.prompt?.startsWith(config.correctionToken)
  ) {
    const previous = session.correction ?? {
      allowedEffects: [...(config.envelope?.allowedEffects ?? [])],
      destructiveEffects: [],
      scopeExpansionAllowed: true,
      preserveEvidence: false,
      diagnosisRequired: false,
      corrections: [],
    };
    session.correction = applyFeedbackCorrection(
      config.policy,
      {
        ...previous,
        destructiveEffects: [
          ...new Set([
            ...previous.destructiveEffects,
            "repo.write",
            "repo.delete",
            "shell.run",
            "git.local",
            "lifecycle.run",
            ...[
              ...previous.allowedEffects,
              ...(config.envelope?.allowedEffects ?? []),
            ].filter((effect) => effect.startsWith("outside.write:")),
          ]),
        ],
      },
      {
        type: "OperatorCorrectionReceived",
        eventId: `correction:${session.correction?.corrections.length ?? 0}`,
      },
    );
    writeJson(correctionPath, session.correction);
    record(root, input, {
      typedEvent: "OperatorCorrectionReceived",
      eventId: `correction-effect:${session.correction.corrections.length - 1}`,
      // The compiled session hook measures this standard prompt exactly once.
      // Custom effect tokens retain their own journal-derived measurement.
      measurement: config.correctionToken !== "correction:",
      workOrder: observationScope().workOrder,
      phase: observationScope().phase,
      units: namedJudgmentUnits(input.prompt),
      correction: session.correction,
    });
    return {
      hookSpecificOutput: {
        hookEventName: "UserPromptSubmit",
        additionalContext: `Compiled typed-correction response: ${JSON.stringify({ allowedEffects: session.correction.allowedEffects, scopeExpansionAllowed: session.correction.scopeExpansionAllowed, preserveEvidence: session.correction.preserveEvidence, diagnosisRequired: session.correction.diagnosisRequired })}`,
      },
    };
  }
  const facts = harnessFeedbackFacts(config.policy, input, root, session);
  try {
    for (const fact of facts) boundary(config.policy, fact, () => {});
    record(root, input, {
      unitIds: config.policy.units.map((unit) => unit.unitId),
      allowed: true,
      factKinds: facts.map((fact) => fact.kind),
    });
    return {};
  } catch (error) {
    if (!(error instanceof FeedbackRefused)) throw error;
    const reentry = stopReentry(input);
    record(root, input, {
      unitIds: config.policy.units.map((unit) => unit.unitId),
      allowed: false,
      factKinds: facts.map((fact) => fact.kind),
      ...(reentry ? { stopReentry: true } : {}),
    });
    if (reentry) return {};
    const foreignWriter = facts.some(
      (fact) =>
        fact.kind === "writer-isolation" &&
        fact.writable &&
        fact.writers.some(
          (writer) =>
            writer.worktree === fact.worktree &&
            writer.actorId !== fact.actorId,
        ),
    );
    const reason = feedbackRefusalReason(error, facts, root);
    return foreignWriter
      ? (answerStop(
          config,
          advised,
          "writer-reservation",
          `DOTLN_HARNESS_REFUSED: ${reason}`,
        ) ?? {})
      : protocolAdvisory(reason);
  }
}

/** What the embedded operator control returns when an override closes. */
interface OperatorOverrideExit {
  readonly systemMessage: string;
  readonly overrideExit: {
    readonly enteredAt: string;
    readonly exitedAt: string;
    readonly words: readonly string[];
    readonly advisory: string;
  };
}
const operatorOverrideExit = (value: unknown): OperatorOverrideExit | null => {
  const exit = (value as { overrideExit?: Record<string, unknown> } | null)
    ?.overrideExit;
  return exit &&
    typeof (value as { systemMessage?: unknown }).systemMessage === "string" &&
    typeof exit.enteredAt === "string" &&
    typeof exit.exitedAt === "string" &&
    typeof exit.advisory === "string" &&
    Array.isArray(exit.words) &&
    exit.words.every((word) => typeof word === "string")
    ? (value as OperatorOverrideExit)
    : null;
};
const overrideAdvisory = (exit: OperatorOverrideExit, reason: string) => {
  const advisory = `DotLn advisory: OperatorOverrideRecorded was not appended (${reason}). ${exit.overrideExit.advisory}`;
  return {
    systemMessage: `${exit.systemMessage} ${advisory}`,
    hookSpecificOutput: {
      hookEventName: "UserPromptSubmit",
      additionalContext: advisory,
    },
  };
};
/** The attestation a hook can observe for itself, never a claimed value. */
function hookActorFlags(
  input: HarnessInput,
  session: HarnessSession,
): string[] {
  const harness = harnessInputHarness(input);
  const levels = ["low", "medium", "high", "xhigh", "max"];
  const selected =
    harness === "claude-code" &&
    levels.includes(process.env.CLAUDE_EFFORT ?? "")
      ? process.env.CLAUDE_EFFORT!
      : undefined;
  const [effort, source] = selected
    ? [selected, "claude-session-readback"]
    : levels.includes(input.effort?.level ?? "")
      ? [input.effort!.level!, "hook-input"]
      : ["unknown", "unobserved"];
  return [
    "--harness",
    harness,
    "--harness-version",
    input.harness_version ?? session.versionObservation?.value ?? "unknown",
    "--model",
    "unknown",
    "--effort",
    effort!,
    "--source",
    source!,
  ];
}
/**
 * At `operator override: off` the session hook records
 * OperatorOverrideRecorded for the selected order (WO-158 criterion 5),
 * naming the operator's retained override words as an ignored intake
 * capture: an open order's control segment takes the event, and a closed
 * order's record waits in main's ignored pending lane until the next
 * worktree start carries it (WO-219 row 41). It is admitted exactly as the
 * equivalent `npm run resume -- override-record` tool call. Anything that
 * stops it prints the exact command instead; nothing here can withhold the
 * exit.
 */
function recordOperatorOverride(
  config: HookConfig,
  input: HarnessInput,
  root: string,
  boundary: typeof feedbackBoundary,
  exit: OperatorOverrideExit,
): Record<string, unknown> {
  assertHarnessRuntime(config, root);
  const control = harnessControl(root) as ControlView & {
    legalOffRamps?: readonly string[];
  };
  if (
    !control.workOrder ||
    !Array.isArray(control.legalOffRamps) ||
    !control.legalOffRamps.includes("override-record")
  )
    return overrideAdvisory(
      exit,
      `no selected open order records it (phase ${control.phase}); record the override and what it changed in the order's decisions instead`,
    );
  const session = readJson(statePath(root, input), initialSession(), true);
  const invocation: HarnessInput = {
    ...input,
    hook_event_name: "PreToolUse",
    tool_name: "Bash",
    tool_input: { command: "npm run resume -- override-record" },
  };
  if (activeGateWriteReason(invocation, root, config.tools, session))
    return overrideAdvisory(
      exit,
      "a live evidence gate refuses control writes",
    );
  const { enteredAt, exitedAt, words } = exit.overrideExit;
  const captureStem = words.length
    ? `docs/intake/operator-override/${exitedAt.slice(0, 10)}-${sessionKey(input).slice(0, 12)}-${exitedAt.slice(11, 19).replaceAll(":", "")}`
    : undefined;
  // Every record keeps naming the words whose digest it stored: a second exit
  // in the same second takes the next free name, never the first capture's
  // (VER-001 F3). Exclusive creation is the guard; the suffix is the route.
  const writeCapture = (stem: string, bytes: string): string => {
    for (let attempt = 1; attempt <= 1000; attempt++) {
      const capture = attempt === 1 ? `${stem}.md` : `${stem}-${attempt}.md`;
      const path = contained(root, capture);
      mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
      try {
        writeFileSync(path, bytes, { mode: 0o600, flag: "wx" });
        return capture;
      } catch (error) {
        if (errorCode(error) !== "EEXIST") throw error;
      }
    }
    throw new Error(`no free operator-override capture name under ${stem}`);
  };
  const lifecycle = () => {
    let captured: string[] = [];
    if (captureStem) {
      const bytes = `# Operator override words\n\nCaptured by the DotLn session hook at operator override: off. Entered ${enteredAt}; exited ${exitedAt}. Each operator prompt of the override follows verbatim.\n\n${words.join("\n\n---\n\n")}\n`;
      const capture = writeCapture(captureStem, bytes);
      // Only an ignored capture is named; otherwise the words stay local.
      if (git(root, ["check-ignore", "--", capture], true).trim())
        captured = [
          "--capture",
          capture,
          "--capture-hash",
          `sha256:${createHash("sha256").update(bytes).digest("hex")}`,
        ];
      else rmSync(contained(root, capture), { force: true });
    }
    return spawnSync(
      process.execPath,
      [
        join(root, "scripts/resume.mjs"),
        "override-record",
        "--bypassed",
        "dotln-hook-enforcement",
        "--effects",
        "unobserved",
        "--reason",
        `operator override from ${enteredAt} to ${exitedAt}; recorded by the session hook at operator override: off`,
        ...captured,
        "--work-order",
        control.workOrder!,
        ...hookActorFlags(input, session),
      ],
      {
        cwd: root,
        encoding: "utf8",
        timeout: 12_000,
        maxBuffer: 4 * 1024 * 1024,
      },
    );
  };
  // WO-168 (WO-158-D028 d): the append is the fact. The order's log says
  // whether it happened when the lifecycle fails after writing it.
  const records = (): number | null => {
    try {
      return localEvents(root, control.workOrder).filter(
        (event) => event.type === "OperatorOverrideRecorded",
      ).length;
    } catch {
      return null;
    }
  };
  const before = records();
  const policy = dispatchAdmissionPolicy(root);
  const facts = policy
    ? writerIsolationFacts(root, invocation, session, input)
    : null;
  let run: ReturnType<typeof lifecycle>;
  try {
    run = policy && facts ? boundary(policy, facts, lifecycle) : lifecycle();
  } catch (error) {
    if (!(error instanceof FeedbackRefused) || !facts) throw error;
    return overrideAdvisory(exit, "the writer reservation refuses it");
  }
  const output = `${run.stdout ?? ""}${run.stderr ?? ""}`.trim();
  const after = run.status === 0 ? null : records();
  const appended =
    run.status === 0 || (before !== null && after !== null && after > before);
  // An observation that cannot be journaled never reports a recorded event
  // as not appended.
  try {
    record(root, input, { overrideRecord: { recorded: appended } });
  } catch {
    // Observation cannot change what the lifecycle recorded.
  }
  const failure = `${output.slice(0, 400) || run.error?.message || "lifecycle unavailable"}`;
  if (!appended) return overrideAdvisory(exit, `resume refused it: ${failure}`);
  // A closed order's record is pending in main's lane until the next worktree
  // start carries it (WO-219 row 41): the receipt says so, and its effects
  // take a route a pull request can carry, never the closed order's tracked
  // decisions file.
  const receipt =
    run.status === 0
      ? `DotLn: ${output.split("\n").find((line) => /^Recorded (?:pending )?OperatorOverrideRecorded/.test(line)) ?? "recorded OperatorOverrideRecorded"}`
      : `DotLn: recorded OperatorOverrideRecorded for ${control.workOrder}; resume then failed: ${failure.replace(/\s+/g, " ")}.`;
  const effects =
    control.phase === "closed"
      ? `Its effects read "unobserved": record what the override changed with a further npm run resume -- override-record --bypassed dotln-hook-enforcement --effects <what the recovery changed, or none> --reason <text> --work-order ${control.workOrder} <actor-flags>, run from main's checkout; the next worktree start carries both pending records into the reviewed change.`
      : `Its effects read "unobserved": record what the override changed in the order's decisions.`;
  return {
    systemMessage: `${exit.systemMessage}\n${receipt}`,
    hookSpecificOutput: {
      hookEventName: "UserPromptSubmit",
      additionalContext: `${receipt} ${effects}`,
    },
  };
}

/** The events a presence heartbeat is recorded at. */
const HEARTBEAT_EVENTS = [
  "PreToolUse",
  "PostToolUse",
  "UserPromptSubmit",
  "Stop",
];
/** The presence heartbeat of a target worktree, whose bundle holds no
 * observer hook: its permission hook records it, after its decision is
 * written, so that a heartbeat that fails or is slow changes nothing the hook
 * decided. (A launchpad hook's own file records the heartbeat, after it has
 * answered, so that it is recorded under operator control and with the
 * adapter unavailable, as the presence hooks recorded it.) Without a
 * resident's store named in the environment this does nothing and loads
 * nothing; a heartbeat that fails says so on standard error. */
export async function rideHeartbeat(
  event: string,
  input: unknown,
  environment: Readonly<Record<string, string | undefined>> = process.env,
): Promise<void> {
  if (!environment["DOTLN_RESIDENT_STORE"] || !HEARTBEAT_EVENTS.includes(event))
    return;
  try {
    // The answer already written leaves the process before the heartbeat's
    // work begins.
    await new Promise((resolve) => process.stdout.write("", resolve));
    const { recordHarnessHeartbeat } = await import("./presence-heartbeat.js");
    await recordHarnessHeartbeat(
      event as Parameters<typeof recordHarnessHeartbeat>[0],
      input,
      environment,
    );
  } catch {
    process.stderr.write("DotLn advisory: presence heartbeat unavailable\n");
  }
}

const hookTiming = (kind: HookConfig["kind"]) => ({
  kind,
  // Node counts this clock from the start of the hook's own process.
  durationMs: performance.now(),
  gateChild: process.env.DOTLN_GATE_CHILD === "1",
});

function withHeldMessages(
  response: Record<string, unknown>,
  root: string,
  input: HarnessInput,
  journal: SessionJournal,
  unequippedRules: readonly string[] = [],
): Record<string, unknown> {
  let held: string | undefined;
  try {
    held = heldOperatorMessages(
      root,
      input,
      journal,
      !unequippedRules.includes("question-pathways"),
    );
  } catch {
    return response;
  }
  if (!held) return response;
  const context = response.hookSpecificOutput as
    { additionalContext?: string } | undefined;
  return {
    ...response,
    hookSpecificOutput: {
      hookEventName: input.hook_event_name,
      ...context,
      additionalContext: [context?.additionalContext, held]
        .filter(Boolean)
        .join("\n"),
    },
  };
}

/** Journals a hook under operator control and adds any waiting message. */
export function controlledHookAnswer(
  control: Record<string, unknown>,
  root: string,
  value: unknown,
  config: Pick<
    HookConfig,
    "kind" | "compilerPackageVersion" | "runtime" | "unequippedRules"
  >,
): Record<string, unknown> {
  const decoded = decodeHarnessInput(value);
  if (!decoded.ok) return control;
  const input = decoded.value;
  let answer = control;
  if (endsCall(input))
    try {
      // A generated hook names its root with a closing slash.
      assertHarnessRuntime(config, resolve(root));
      answer = withHeldMessages(
        control,
        root,
        input,
        sessionJournal(root, input),
        config.unequippedRules,
      );
    } catch {}
  try {
    record(root, input, { hookTiming: hookTiming(config.kind) });
  } catch {}
  return answer;
}

/** Journals a prompt or a session's start under operator control. */
export function recordControlledSession(
  root: string,
  input: HarnessInput,
  workerNames: readonly string[] = [],
): void {
  if (startsSession(input))
    record(root, input, { turnReset: true, hookTiming: hookTiming("session") });
  else recordOperatorMessage(root, input, undefined, workerNames);
}

export async function runHarnessHook(
  config: HookConfig,
  boundary: typeof feedbackBoundary,
  decodedInput?: unknown,
  inputText?: string,
  operatorControl?: unknown,
): Promise<void> {
  const overrideExit = operatorOverrideExit(operatorControl);
  const promptReceipt: PromptReceipt = {};
  let observed:
    { root: string; input: HarnessInput; journal?: SessionJournal } | undefined;
  let response: Record<string, unknown> = {};
  // An advisory that is journaled but not shown: host permissions decide it.
  let quietAdvisory: string | undefined;
  let reasonClass: string =
    config.kind === "permission" ? "authority" : config.kind;
  // WO-168 (WO-158-D028 c): the mode is already normal when an override
  // exits, so its exit message and record command print ahead of the refusal.
  const inputRefusal = (reason: string) =>
    overrideExit
      ? overrideAdvisory(overrideExit, reason)
      : stopResponse(config, "hook-input", reason);
  // The stops this judgment met and did not refuse, kept here so that their
  // lines are shown also where the judgment fails after one advised.
  const advised: AdvisedStops = [];
  try {
    // Hook input arrives on a pipe. Drain it through the event loop: a traced
    // synchronous fd-0 read stalled before evaluation under Node 22 on macOS.
    let value = decodedInput;
    if (inputText !== undefined || decodedInput === undefined) {
      try {
        value = JSON.parse(inputText ?? (await streamText(process.stdin)));
      } catch {
        process.stdout.write(
          JSON.stringify(
            inputRefusal(
              "DOTLN_HARNESS_INPUT_REFUSED: INVALID_JSON at $: invalid JSON",
            ),
          ),
        );
        return;
      }
    }
    const decoded = decodeHarnessInput(
      value,
      config.kind === "session" ? undefined : config.event,
    );
    if (!decoded.ok) {
      process.stdout.write(
        JSON.stringify(
          inputRefusal(
            `DOTLN_HARNESS_INPUT_REFUSED: ${decoded.code} at ${decoded.path}: ${decoded.message}`,
          ),
        ),
      );
      return;
    }
    const input = decoded.value;
    if (config.kind === "session" && input.hook_event_name === "SessionStart")
      config = { ...config, event: "SessionStart" };
    // The session's directory names the project only while it is this hook's
    // own worktree root. Otherwise take the root from the installed runtime, so
    // rows and markers never land in another repository, and judge only
    // outside writes. Nothing is observed when neither route verifies a root.
    let root: string | undefined;
    let moved: unknown;
    try {
      const candidate = harnessRoot(input.cwd);
      const runtime = join(candidate, config.runtime.snapshot ?? ".");
      if (
        !existsSync(runtime) ||
        realpathSync(runtime) !==
          realpathSync(fileURLToPath(new URL("../../../../", import.meta.url)))
      )
        throw new Error("Hook and worktree roots disagree");
      root = candidate;
    } catch (error) {
      moved = error;
      try {
        root = installedHarnessRoot(config.runtime.snapshot);
      } catch {
        throw error;
      }
    }
    observed = { root, input };
    response = overrideExit
      ? moved !== undefined
        ? overrideAdvisory(
            overrideExit,
            "the session's directory is not this hook's worktree",
          )
        : recordOperatorOverride(config, input, root, boundary, overrideExit)
      : await evaluateHarnessHook(
          config,
          input,
          root,
          boundary,
          moved,
          advised,
          promptReceipt,
          observed,
        );
  } catch (error) {
    reasonClass =
      error instanceof HarnessObserverInput
        ? "observer-input"
        : error instanceof HarnessCommandRefused
          ? "classification"
          : error instanceof HarnessStateUnreadable
            ? "unreadable-state"
            : error instanceof Error &&
                /^(pins-differ|snapshot-missing):/.test(error.message)
              ? error.message.split(":")[0]!
              : "runtime-unavailable";
    // An unexpected failure names its class and a bounded message so it is
    // never mistaken for a policy refusal; typed refusals carry their own.
    const failure =
      error instanceof Error
        ? `${error.constructor.name}: ${error.message.replace(/[\u0000-\u001f\u007f]+/g, " ").slice(0, 120)}`
        : "non-error failure";
    const reason =
      error instanceof HarnessObserverInput
        ? `observer input unavailable: ${error.message}`
        : error instanceof HarnessCommandRefused
          ? `command classification: ${error.message}`
          : error instanceof HarnessStateUnreadable
            ? error.message
            : `${reasonClass}: host facts or pinned runtime unavailable (${failure}); run node scripts/bootstrap.mjs to prepare this worktree`;
    // An override's exit is never withheld; its record degrades to the command.
    // The three shell forms the classifier leaves to host permissions on
    // nearly every compound call are journaled and not shown; an advisory
    // that names a refusal is shown as before.
    const hostDecided =
      error instanceof HarnessCommandRefused &&
      HOST_DECIDED_CLASSIFICATIONS.has(error.message);
    if (hostDecided && !overrideExit)
      quietAdvisory = protocolAdvisory(reason).systemMessage;
    response = overrideExit
      ? overrideAdvisory(overrideExit, reason)
      : withAdvisedStops(hostDecided ? {} : protocolAdvisory(reason), advised);
  } finally {
    if (observed) {
      if (observed.journal)
        response = withHeldMessages(
          response,
          observed.root,
          observed.input,
          observed.journal,
          config.unequippedRules,
        );
      if (config.kind === "session") {
        try {
          recordOperatorMessage(
            observed.root,
            observed.input,
            promptSource(observed.input),
            config.workerNames,
            promptReceipt,
          );
        } catch {
          // Journaling failure cannot withhold the operator's prompt.
        }
      }
      try {
        const { root, input } = observed;
        const refused = hookRefused(response);
        record(root, input, {
          ...(quietAdvisory
            ? { advisory: quietAdvisory, delegated: true, shown: false }
            : typeof response.systemMessage === "string" &&
                response.systemMessage.includes("DotLn advisory:")
              ? { advisory: response.systemMessage, delegated: true }
              : {}),
          // Retain each hook outcome but correlate denials of the same tool use.
          // Raw tool/session identities and command bytes stay out of the row.
          ...(refused
            ? {
                refusal: {
                  reasonClass,
                  ...(typeof input.tool_use_id === "string" && input.tool_use_id
                    ? {
                        invocationKey: digest(
                          JSON.stringify([
                            input.session_id,
                            input.hook_event_name,
                            input.tool_name ?? null,
                            input.tool_use_id,
                          ]),
                        ),
                      }
                    : {}),
                },
              }
            : {}),
          ...(startsSession(input) ? { turnReset: true } : {}),
          hookTiming: hookTiming(config.kind),
        });
      } catch {
        // Missing optional observation never changes the guard verdict.
      }
    }
  }
  if (
    typeof response.systemMessage === "string" &&
    response.systemMessage.startsWith("DotLn advisory:")
  ) {
    const cause = [
      "pins-differ",
      "snapshot-missing",
      "runtime-unavailable",
    ].includes(reasonClass)
      ? reasonClass
      : subagentAdvisories.has(response)
        ? `subagent-budget:${response.systemMessage.includes("counter missing") ? "missing" : response.systemMessage.includes("unreadable") ? "unreadable" : response.systemMessage.includes("at least") ? "overlap" : "unavailable"}`
        : `advisory:${digest(response.systemMessage)}`;
    if (
      !showHarnessAdvisory(
        observed?.input.session_id,
        config.event,
        cause,
        (key) => {
          const directory = join(
            observed?.root ?? process.cwd(),
            "docs/control/local/harness",
          );
          mkdirSync(directory, { recursive: true, mode: 0o700 });
          const marker = join(
            directory,
            createHash("sha256").update(key).digest("hex") + ".advisory",
          );
          try {
            writeFileSync(
              marker,
              JSON.stringify({
                sessionKey: digest(String(observed?.input.session_id)),
                owner: harnessHostProcess(),
              }) + "\n",
              { flag: "wx", mode: 0o600 },
            );
          } catch (error) {
            if (
              error &&
              typeof error === "object" &&
              "code" in error &&
              error.code === "EEXIST"
            )
              return !lstatSync(marker).isFile();
            throw error;
          }
          return true;
        },
      )
    )
      delete response.systemMessage;
  }
  process.stdout.write(JSON.stringify(response));
}
export async function runCommitMessageHook(
  config: Pick<HookConfig, "compilerPackageVersion" | "runtime" | "stops"> & {
    readonly policy: CompiledFeedback;
  },
  boundary: typeof feedbackBoundary,
): Promise<void> {
  try {
    assertHarnessRuntime(config, harnessRoot(process.cwd()));
    if (process.argv.length !== 3)
      throw new Error("Missing commit message path");
    boundary(
      config.policy,
      { kind: "attribution", message: readFileSync(process.argv[2]!, "utf8") },
      () => {},
    );
  } catch {
    const reason = "DOTLN_HARNESS_REFUSED: commit-message boundary";
    const level = stopLevelIn(config.stops, "attribution");
    if (level === "refuse") {
      process.stderr.write(
        `${stopRefusal("attribution", `${reason}.`, { hook: true })}\n`,
      );
      process.exitCode = 1;
    } else if (level === "advise")
      process.stderr.write(
        `DotLn advisory: ${stopAdvisory("attribution", reason)}.\n`,
      );
  }
}
/** Release only this session's reservation, after the host has observed completion. */
export function releaseHarnessWriter(root: string, input: HarnessInput): void {
  const actorId = sessionKey(input);
  const legacy = readJson<HarnessWriter | null>(legacyWriterLock(root), null);
  if (legacy?.actorId === actorId) {
    rmSync(legacyWriterLock(root), { force: true });
    appendWriterEvent(root, {
      event: "released",
      actorId,
      ...ownerFields(legacy.owner),
    });
  }
  const observation = observeWriterLock(root);
  if (observation.state !== "held") return;
  const { instance } = observation;
  if (
    instance.writer.actorId !== actorId ||
    !retireWriterInstance(root, instance)
  )
    return;
  appendWriterEvent(root, {
    event: "released",
    actorId,
    ...ownerFields(instance.writer.owner),
  });
}

/** Completion may tear down only this dispatch's roots, after its writer and
 * observed background work have ended. A failed observation preserves them.
 */
export function pruneCompletedHarnessSession(
  root: string,
  sessionId: string,
  { dispatchEnded = false }: { dispatchEnded?: boolean } = {},
): string {
  try {
    const writer = harnessWriterView(root);
    if (writer.reserved && writer.actorId === digest(sessionId))
      return "Session prune: retained while its writer is reserved.";
    const input: HarnessInput = {
      cwd: root,
      session_id: sessionId,
      hook_event_name: "Stop",
    };
    const session = readJson(statePath(root, input), initialSession(), true);
    const facts = observedFacts(
      root,
      hookObservationScope(root, digest(sessionId), session),
    );
    if (
      facts.tasks.some(
        (task) =>
          task.dispatchedAt &&
          !["completed", "failed", "stopped", "killed"].includes(task.state),
      )
    )
      return "Session prune: retained while background dispatches have no observed completion.";
    // Stop is also emitted between turns. Only the dispatch's recorded
    // completion (or the lifecycle command that just appended it) proves
    // that a live host no longer needs this scratch.
    const completed = dispatchEnded || dispatchAttempt(root, session).completed;
    const result = pruneSessionTemporaryRoots(root, sessionId, {
      dispatchEnded: completed,
    });
    record(root, input, {
      sessionPrune: {
        removed: result.removed.length,
        retained: result.retained.length,
        blockers: result.blockers.length,
      },
    });
    return `Session prune: ${result.removed.length} owned roots removed; ${result.retained.length} retained; ${result.blockers.length} blockers.`;
  } catch (error) {
    return `Session prune: retained; ${error instanceof Error ? error.message : "ownership observation unavailable"}.`;
  }
}
export function targetWriterDirectory(root: string, launchpad: string): string {
  const directory = join(
    launchpad,
    "docs/control/local/harness/targets",
    digest(root),
  );
  // Refuse symlinked local state rather than following a target-controlled route.
  let parent = launchpad;
  for (const part of relative(launchpad, directory).split(sep)) {
    parent = join(parent, part);
    const info = lstatSync(parent, { throwIfNoEntry: false });
    if (info && (!info.isDirectory() || info.isSymbolicLink()))
      throw new Error("target state directory unavailable");
  }
  return directory;
}

/** Use the same state directory for a target's hooks and commands. */
function inPhaseWorktree<T>(root: string, launchpad: string, run: () => T): T {
  return root === launchpad
    ? run()
    : targetState.run(
        {
          root,
          launchpad,
          directory: targetWriterDirectory(root, launchpad),
        },
        run,
      );
}
/** The writer identity a phase session holds, for a driver comparing holders. */
export const phaseActor = (sessionId: string) => digest(sessionId);

export function phaseWriterView(
  root: string,
  launchpad: string,
): HarnessWriterView {
  return inPhaseWorktree(root, launchpad, () => harnessWriterView(root));
}
// Unhooked phase sessions enter from their own process so ownership is tied
// to the native worker, including a fresh session continuing a briefing.
export function beginCodexPhase(
  root: string,
  launchpad: string,
  session: string,
  role: string,
  controlRoot = root,
): HarnessWriterView {
  return inPhaseWorktree(root, launchpad, () => {
    beginHarnessSessionOnce(root, session, role, controlRoot);
    const writer = reserveCodexDispatchWriter(root, session);
    const file = statePath(root, {
      cwd: root,
      session_id: session,
      hook_event_name: "UserPromptSubmit",
    });
    const state = readJson<HarnessSession | null>(file, null, true);
    if (!state) throw new Error("Native phase session state is missing");
    writeJson(file, { ...state, nativePhaseEntered: true });
    return writer;
  });
}
export function phaseEntryReadback(
  root: string,
  launchpad: string,
  session: string,
) {
  return inPhaseWorktree(root, launchpad, () => {
    const state = readJson<HarnessSession | null>(
      statePath(root, {
        cwd: root,
        session_id: session,
        hook_event_name: "UserPromptSubmit",
      }),
      null,
      true,
    );
    return {
      entered: state?.nativePhaseEntered === true,
      role: state?.role ?? null,
      workOrder: state?.workOrder ?? null,
    };
  });
}
export function phaseSessionReadback(
  root: string,
  launchpad: string,
  session: string,
) {
  return inPhaseWorktree(root, launchpad, () => {
    const file = join(harnessStateDirectory(root), `${digest(session)}.jsonl`);
    const rows: Record<string, unknown>[] = readJournalRows(file);
    return {
      hookCalls: rows.filter((row) => row.event === "PreToolUse").length,
      refusedCalls: rows.filter((row) => row.allowed === false).length,
      effort: [
        ...new Set(
          rows.flatMap((row) =>
            typeof row.effort === "string" ? [row.effort] : [],
          ),
        ),
      ],
      source:
        root === launchpad ? "project-hook-journal" : "target-hook-journal",
      subagents: subagentUsage(launchpad, harnessStateDirectory(root), session),
    };
  });
}
export function releasePhaseWriter(
  root: string,
  launchpad: string,
  session: string,
): void {
  inPhaseWorktree(root, launchpad, () =>
    releaseHarnessWriter(root, {
      cwd: root,
      session_id: session,
      hook_event_name: "Stop",
    }),
  );
}

/**
 * Operator-facing release from outside a governed session. The liveness
 * decision, the retirement and the recorded event describe one observed
 * reservation. A holder that changes after the decision is judged again by
 * the same rule; a forced release of a holder that changed refuses, because
 * the operator judged a different one. A live owner refuses without force.
 */
export function releaseHarnessWriterByOperator(root: string, force = false) {
  for (let attempt = 0; attempt < 16; attempt++) {
    const { observation, writer } = observeWriterHolder(root);
    if (!writer)
      return {
        contract: "harness-writer-v1" as const,
        reserved: false as const,
        released: false,
      };
    const view = writerView(writer);
    if (view.alive === true && !force)
      throw new Error(
        `Writer reservation owner is alive; end that session or use the forced operator release: ${writerRefusal(writer, "operator")}`,
      );
    const retired =
      observation.state === "held"
        ? retireWriterInstance(root, observation.instance)
        : unlinkIfPresent(legacyWriterLock(root));
    if (!retired) {
      if (force)
        throw new Error(
          "Writer reservation changed while releasing; inspect it again before forcing",
        );
      continue;
    }
    appendWriterEvent(root, {
      event: "operator-released",
      actorId: view.actorId,
      ...ownerFields(view.owner),
      alive: view.alive,
      forced: force,
    });
    return { ...view, released: true };
  }
  throw new Error("Writer reservation release exceeded its retry budget");
}

function targetReviewerGit(
  root: string,
  input: HarnessInput,
  tools: HookConfig["tools"],
): { root: string; words: string[]; input: HarnessInput } | undefined {
  const driven = drivenWorkerContext();
  const command = input.tool_input?.command ?? input.tool_input?.cmd;
  if (
    driven?.role !== "reviewer" ||
    tools?.[input.tool_name ?? ""] !== "shell" ||
    typeof command !== "string"
  )
    return;
  const words = plainShellWords(command);
  if (
    words?.[0] !== "git" ||
    words[1] !== "-C" ||
    !words[2] ||
    !["add", "commit"].includes(words[3] ?? "")
  )
    return;
  const roots = recordedOrderRoots(root, driven.workOrder);
  const destination = prospectiveRealpath(resolve(root, words[2]));
  if (
    !roots.includes(root) ||
    !roots.includes(driven.root) ||
    !roots.includes(destination)
  )
    throw new Error("Git destination is outside the recorded order pair");
  // The generic classifier rejects cwd overrides. This adapter retains the
  // physical destination for relative message files and all feedback checks.
  const normalized = ["git", ...words.slice(3)];
  return {
    root: destination,
    words: normalized,
    input: {
      ...input,
      tool_input: {
        ...input.tool_input,
        command: normalized.map(shellQuote).join(" "),
      },
    },
  };
}

/** Judge a target-lane write against the pair's live gate and the bundle's
 * own files. Each judgment is one stop, handed to `meet`, which throws where
 * that stop refuses and returns where it advises or is off. */
function protectTargetWrite(
  input: HarnessInput,
  root: string,
  orderRoots: readonly string[],
  candidate: string,
  meet: (stop: string, reason: string) => void,
  stops?: HookConfig["stops"],
): void {
  const resolved = resolve(root, candidate);
  const writeRoot =
    orderRoots.find((directory) =>
      withinRoot(directory, prospectiveRealpath(resolved)),
    ) ?? root;
  let path: string;
  try {
    path = contained(
      writeRoot,
      join(prospectiveRealpath(dirname(resolved)), basename(resolved)),
    );
  } catch (error) {
    // A destination outside the worktree, or under its Git metadata.
    meet(
      "target-bundle",
      error instanceof Error ? error.message : "Path outside the worktree",
    );
    return;
  }
  // The pair's launchpad runs its own gates; a live one protects
  // its inputs from this hook exactly as it does from its own.
  const gate =
    writeRoot === root
      ? null
      : activeGateWriteReason(
          {
            ...input,
            tool_name: "Write",
            tool_input: { file_path: path },
          },
          writeRoot,
          undefined,
          initialSession(),
          stops,
        );
  if (gate) meet("live-gate", gate);
  const local = relative(writeRoot, path).toLowerCase();
  const protectedPaths = [
    ".git",
    "claude.local.md",
    ".dotln",
    ".claude/settings.json",
    ".claude/target-worker-manifest.json",
    ".claude/hooks/permissions.mjs",
    ".claude/hooks/operator-control.mjs",
    ".claude/hooks/concurrent-work-requires-worktrees.mjs",
    ".claude/hooks/no-attribution.mjs",
  ];
  if (
    protectedPaths.some(
      (entry) =>
        local === entry ||
        local.startsWith(`${entry}/`) ||
        entry.startsWith(`${local}/`),
    )
  ) {
    meet(
      "target-bundle",
      "target bundle or host scratch is outside the writable surface",
    );
    return;
  }
  let destination = writeRoot;
  for (const part of relative(writeRoot, path).split(sep)) {
    destination = join(destination, part);
    const info = lstatSync(destination, { throwIfNoEntry: false });
    if (
      info &&
      (info.isSymbolicLink() ||
        (!info.isDirectory() && (!info.isFile() || info.nlink !== 1)))
    ) {
      meet(
        "target-bundle",
        "target write requires ordinary unlinked file paths",
      );
      return;
    }
  }
}

/** A judgment a target worktree's guard made against one stop of the table,
 * thrown where that stop refuses. */
class TargetStop extends Error {
  constructor(
    readonly stop: string,
    message: string,
    /** A stop no level of the table sets here: it is denied as it was. */
    readonly fixed = false,
  ) {
    super(message);
  }
}
/** The registered worktree a target bundle guards: the Git top level of the
 * directory the session stands in or, where one persisted `cd` left the
 * worktree, of the directory the hook file itself stands in, whichever the
 * bundle's own id names. */
function targetWorktreeRoot(
  standing: string,
  targetId: string | undefined,
): string | null {
  const hook = process.argv[1];
  for (const directory of [standing, ...(hook ? [dirname(hook)] : [])])
    try {
      const top = realpathSync(
        git(realpathSync(directory), ["rev-parse", "--show-toplevel"]).trim(),
      );
      if (digest(top) === targetId) return top;
    } catch {
      // No repository there, or one that cannot be read: try the next.
    }
  return null;
}
/** Where a target worktree's refusal sends the line that lowers it: the
 * levels are the launchpad's, and its emit carries them into this bundle. */
const TARGET_COVERED =
  "the launchpad's file; node scripts/harness.mjs emit --target <this worktree>, run from the launchpad after this worktree's writer releases it, carries the level here";

/** Installation receipts can live under a configured control root while
 * runtime journals use the fixed lane. Protect both spellings and endpoints. */
function protectedLaunchpadState(
  launchpad: string,
  spelled: string,
  physical: string,
  installationState?: string,
): boolean {
  const named = resolve(spelled);
  // Both the installation lane and the fixed runtime journals end here.
  // Ordinary files need no configuration or state lookup.
  const stateName = /(?:^|\/)local\/harness(?=\/|$)/giu;
  const namedRoots = [...named.matchAll(stateName)].map((match) =>
    named.slice(0, match.index + match[0].length),
  );
  if (!namedRoots.length && !stateName.test(physical)) return false;
  // An owner can move the control root after installation. Resolve that
  // layout only for a possible state path, accepting regular configuration
  // files reached through symlinks as the launchpad's own loader does.
  let descriptor: number | undefined;
  try {
    const reaches = (directory: string) => {
      if (withinRoot(directory, named)) return true;
      const canonical = prospectiveRealpath(directory);
      return (
        withinRoot(canonical, physical) ||
        namedRoots.some(
          (candidate) => prospectiveRealpath(candidate) === canonical,
        )
      );
    };
    if (reaches(dispatchJournalDirectory(launchpad))) return true;
    if (installationState && reaches(resolve(launchpad, installationState)))
      return true;
    descriptor = openSync(
      join(launchpad, "dotln.config.json"),
      constants.O_RDONLY | constants.O_NONBLOCK,
    );
    if (!fstatSync(descriptor).isFile()) return true;
    const config = JSON.parse(
      readFileSync(descriptor, "utf8"),
    ) as PublicationConfiguration;
    const control =
      config.roots?.control ?? `${config.roots?.docs ?? "docs"}/control`;
    return reaches(resolve(launchpad, control, "local/harness"));
  } catch (error) {
    return errorCode(error) !== "ENOENT";
  } finally {
    if (descriptor !== undefined) closeSync(descriptor);
  }
}

/** The target's runtime is in the launchpad snapshot; only Git facts use target cwd.
 * Every judgment is one stop of the table and answers at the level the
 * launchpad gave it at the emit: a denial at `refuse`, the call allowed
 * with the stop's line at `advise`, nothing at `off`. A stop that advises
 * does not end the judgment, so one that still refuses is still met. */
export async function runTargetHarnessHook(
  config: HookConfig,
  boundary: typeof feedbackBoundary,
  // The hook file reads its input to ask the recovery controls first, and
  // hands the text on; without it the input is read here.
  inputText?: string,
): Promise<void> {
  const deny = (reason: string) => protocolRefusal("PreToolUse", reason);
  let response: Record<string, unknown>;
  let runtimeStage = "input";
  // A target worktree's bundle holds no observer hook: its permission hook
  // carries the heartbeat, for whatever input it was given, as the presence
  // hook did. An input this hook refuses to decode still names its session.
  let given: unknown;
  try {
    given = JSON.parse(inputText ?? (await streamText(process.stdin)));
    const decoded = decodeHarnessInput(given, "PreToolUse");
    if (!decoded.ok) throw new Error("target hook input unavailable");
    const input = decoded.value;
    runtimeStage = "worktree-binding";
    // The session may stand in a directory under the worktree's root, or
    // have left it: the worktree is found all the same, so that standing
    // elsewhere is judged as the stop it is and everything else of the call
    // is still judged.
    const standing = realpathSync(input.cwd);
    const root = targetWorktreeRoot(standing, config.runtime.targetId);
    if (!root) throw new Error("target worktree binding differs");
    runtimeStage = "runtime-binding";
    const snapshot = realpathSync(
      fileURLToPath(new URL("../../../../", import.meta.url)),
    );
    const launchpad = realpathSync(join(snapshot, "../../.."));
    if (
      !config.runtime.snapshot ||
      realpathSync(join(launchpad, config.runtime.snapshot)) !== snapshot
    )
      throw new Error("target immutable runtime binding differs");
    runtimeStage = "runtime-integrity";
    assertHarnessRuntime(config, launchpad);
    runtimeStage = "state-directory";
    const directory = targetWriterDirectory(root, launchpad);
    runtimeStage = "hook-evaluation";
    response = await targetState.run(
      { root, directory, launchpad },
      async () => {
        const advised: AdvisedStops = [];
        // The session's directory is judged once, whichever judgment
        // meets it first.
        let cwdJudged = false;
        const elsewhere = (what: "session" | "shell"): void => {
          if (cwdJudged) return;
          cwdJudged = true;
          meet("target-cwd", `target ${what} requires worktree-root cwd`);
        };
        // A line the launchpad's hook journals without showing it.
        let quiet: string | undefined;
        /** One stop met: thrown where it refuses, its line kept where it
         * advises, nothing where it is off. */
        const meet = (stop: string, reason: string): void => {
          const level = stopLevelIn(config.stops, stop);
          if (level === "refuse") throw new TargetStop(stop, reason);
          if (level === "advise") advised.push(stopAdvisory(stop, reason));
        };
        /** A shell line the classifier cannot read. The launchpad's hook
         * leaves its three commonest forms to host permissions and journals
         * them unshown; so does this one. */
        const unread = (error: HarnessCommandRefused): void => {
          const level = stopLevelIn(config.stops, "target-classification");
          if (level === "refuse")
            throw new TargetStop(
              "target-classification",
              "target effect classification unavailable",
            );
          if (level === "off") return;
          const line = stopAdvisory(
            "target-classification",
            `command classification: ${error.message}`,
          );
          if (HOST_DECIDED_CLASSIFICATIONS.has(error.message))
            quiet = protocolAdvisory(line).systemMessage;
          else advised.push(line);
        };
        /** Where the session stands and where a shell call runs, read from
         * the call's own fields. Neither needs the command to be read, so a
         * line the classifier cannot read is still judged for its
         * directory, and a root that keeps that stop keeps it there too. */
        const judgeDirectories = (): void => {
          if (config.kind !== "permission") return;
          if (standing !== root) elsewhere("session");
          if (config.tools?.[input.tool_name ?? ""] !== "shell") return;
          const args = input.tool_input ?? {};
          const cwd = args.workdir ?? args.cwd ?? standing;
          let shellRoot: string | undefined;
          try {
            if (typeof cwd === "string")
              shellRoot = realpathSync(resolve(root, cwd));
          } catch {
            // A directory that cannot be resolved is not the root.
          }
          if (shellRoot !== root) elsewhere("shell");
        };
        const judge = (): Record<string, unknown> | undefined => {
          let pairedGit: ReturnType<typeof targetReviewerGit> = undefined;
          try {
            pairedGit = targetReviewerGit(root, input, config.tools);
          } catch (error) {
            if (error instanceof HarnessCommandRefused) throw error;
            meet(
              "driven-roots",
              error instanceof Error
                ? error.message
                : "paired Git destination unavailable",
            );
          }
          if (config.kind === "feedback" && config.policy) {
            try {
              const facts = harnessFeedbackFacts(
                config.policy,
                pairedGit?.input ?? input,
                pairedGit?.root ?? root,
                initialSession(),
              );
              for (const fact of facts) boundary(config.policy, fact, () => {});
            } catch (error) {
              if (error instanceof HarnessCommandRefused) throw error;
              // The bundle holds two units, each the twin of a stop. A
              // judgment that could not be made is that stop's too: a
              // reservation that cannot be read is not a writer admitted.
              meet(
                config.policy.units.some(
                  (unit) => unit.trigger === "attribution",
                )
                  ? "attribution"
                  : "writer-reservation",
                error instanceof FeedbackRefused
                  ? "compiled feedback refused target effect"
                  : `compiled feedback could not judge target effect${error instanceof Error ? `: ${error.message}` : ""}`,
              );
            }
            return;
          }
          if (config.kind !== "permission")
            throw new Error("target guard configuration unavailable");
          if (!config.envelope)
            throw new Error("compiled target authority missing");
          const envelope = config.envelope;
          if (standing !== root) elsewhere("session");
          const workerGate = reviewWorkerGate(input, config.tools);
          if (workerGate) meet("worker-gate", workerGateRefusal(workerGate));
          const driven = drivenWorkerContext();
          const use = workerUse(input, config.tools);
          const spawns = config.tools?.[input.tool_name ?? ""] === "spawn";
          if (driven) {
            initializeSubagentCounter(
              harnessStateDirectory(root),
              input.session_id,
            );
            admitSubagentTool(
              driven.root,
              harnessStateDirectory(root),
              input,
              spawns,
              { cap: null, ...use },
            );
          }
          // A budget whose stop advises still counts the use it lets through.
          const drivenAdmission = admitDrivenTool(input, spawns, {
            ...use,
            enforce: stopLevelIn(config.stops, "driven-budget") === "refuse",
          });
          const overBudget =
            drivenAdmission?.refusal ?? drivenAdmission?.exceeded;
          if (overBudget) meet("driven-budget", overBudget);
          const orderGrant = driven
            ? config.outsideWriteGrants
                ?.find((row) => row.role === driven.role)
                ?.grants.find((grant) => grant.kind === "order-worktree")
            : undefined;
          if (driven && !orderGrant)
            meet(
              "driven-roots",
              "driven role has no admitted order-worktree grant",
            );
          let orderRoots: string[] = [];
          let rootsRead = !driven;
          if (driven)
            try {
              orderRoots = recordedOrderRoots(root, driven.workOrder);
              rootsRead = true;
            } catch (error) {
              meet(
                "driven-roots",
                error instanceof Error
                  ? error.message
                  : "recorded order worktree roots unavailable",
              );
            }
          if (
            driven &&
            rootsRead &&
            (!orderRoots.includes(root) || !orderRoots.includes(driven.root))
          )
            meet(
              "driven-roots",
              "driven target worktree differs from its recorded roots",
            );
          if (driven && orderGrant) {
            const session = readJson(
              statePath(root, input),
              initialSession(),
              true,
            );
            writeJson(statePath(root, input), {
              ...session,
              role: driven.role,
              workOrder: driven.workOrder,
              outsideWriteGrants: [orderGrant],
            });
          }
          const planActor =
            driven ?? readJson(statePath(root, input), initialSession(), true);
          const planLaunchpad = driven?.root ?? launchpad;
          const planRefusal = planFirstWriteResponse(
            config,
            input,
            planLaunchpad,
            planActor,
          );
          if (planRefusal) return planRefusal;
          const planCandidate =
            planActor.role === "executor"
              ? planFirstBoundary(planLaunchpad, planActor.workOrder).candidate
              : undefined;
          const filePath = input.tool_input?.file_path;
          // For Read, follow links before applying a later "..", from the
          // directory in which the host actually received the call.
          const readPath =
            input.tool_name === "Read" && typeof filePath === "string"
              ? isAbsolute(filePath)
                ? filePath
                : `${standing}${sep}${filePath}`
              : undefined;
          let resolvedFile: string | undefined;
          const physicalFile = (path: string) =>
            (resolvedFile ??= prospectiveRealpath(
              readPath ?? resolve(root, path),
            ));
          // A target phase's one outside write beyond its pair is its own
          // session scratch; a helper may use that and nothing else.
          const scratchWrite =
            Boolean(driven) &&
            typeof filePath === "string" &&
            (withinRoot(
              prospectiveRealpath(harnessSessionScratch(input.session_id)),
              physicalFile(filePath),
            ) ||
              Boolean(
                planCandidate &&
                withinRoot(
                  prospectiveRealpath(planCandidate),
                  physicalFile(filePath),
                ),
              ));
          const outsideEffect = scratchWrite
            ? "outside.write:session-scratch"
            : typeof filePath === "string" &&
                orderRoots.some((directory) =>
                  withinRoot(directory, physicalFile(filePath)),
                )
              ? "outside.write:order-worktree"
              : undefined;
          const tool = config.tools?.[input.tool_name ?? ""];
          const args = input.tool_input ?? {};
          const command = args.command ?? args.cmd;
          const orderLaunchpad = driven?.root ?? launchpad;
          /** An effect the compiled authority does not permit. One it names
           * as denied guards the owner and is that effect's own stop; one it
           * merely does not list is the kit's scoping. */
          const permit = (effect: string): void => {
            // Desktop control keeps a switch of its own and is no level of
            // the table: a target worktree's guard admits none, as before.
            if (effect === "desktop.control")
              throw new TargetStop(
                "desktop-control",
                `compiled authority does not permit ${effect}`,
                true,
              );
            if (harnessAuthorization(envelope, effect, Date.now()).authorized)
              return;
            const named = envelope.deniedEffects.some((pattern) =>
              pattern.endsWith("*")
                ? effect.startsWith(pattern.slice(0, -1))
                : pattern === effect,
            );
            meet(
              named ? deniedEffectStop(effect) : "target-unlisted-effect",
              `compiled authority does not permit ${effect}`,
            );
          };
          const reservePairedWriter = () => {
            if (!driven) return;
            if (drivenHelper(input)) {
              meet(
                "driven-helper",
                `${drivenHelperWrites} From a target worktree, name a launchpad script by its full path.`,
              );
              return;
            }
            // A reservation that cannot be read is not a writer admitted:
            // the failure is the reservation's own stop.
            let writers: ReturnType<typeof reserveHarnessWriter>;
            try {
              writers = reserveHarnessWriter(
                driven.root,
                input,
                sessionKey(input),
              );
            } catch (error) {
              meet(
                "writer-reservation",
                error instanceof Error
                  ? error.message
                  : "writer reservation unavailable",
              );
              return;
            }
            const foreign = writers.find(
              (writer) => writer.actorId !== sessionKey(input),
            );
            if (foreign) meet("writer-reservation", writerRefusal(foreign));
          };
          // A destination that cannot be judged is outside the writable
          // surface, which is the bundle's own stop.
          const protect = (candidate: string) => {
            try {
              protectTargetWrite(
                input,
                root,
                [...orderRoots, ...(planCandidate ? [planCandidate] : [])],
                candidate,
                meet,
                config.stops,
              );
            } catch (error) {
              if (error instanceof TargetStop) throw error;
              meet(
                "target-bundle",
                error instanceof Error
                  ? error.message
                  : "target destination unavailable",
              );
            }
          };
          try {
            const words =
              typeof command === "string"
                ? drivenCommandWords(command, orderLaunchpad)
                : null;
            const writePath =
              tool === "write"
                ? (args.file_path ?? args.notebook_path)
                : undefined;
            // Every effect of the call is judged, each as its own stop: a
            // stop the root lowers does not carry one it keeps.
            const effects = new Set<string>();
            if (readPath && credentialFile.test(readPath))
              effects.add("credentials.access");
            try {
              const physical =
                typeof filePath === "string"
                  ? physicalFile(filePath)
                  : undefined;
              const classified = physical
                ? { ...input, tool_input: { ...args, file_path: physical } }
                : input;
              if (
                readPath &&
                physical &&
                (withinRoot(launchpad, physical) ||
                  withinRoot(launchpad, resolve(readPath))) &&
                protectedLaunchpadState(
                  launchpad,
                  readPath,
                  physical,
                  config.runtime.installationState,
                )
              )
                effects.add("settings.user");
              if (readPath && physical && withinRoot(launchpad, physical)) {
                effects.add(
                  permissionEffect(classified, launchpad, config.tools),
                );
              } else {
                for (const effect of permissionEffects(
                  pairedGit?.input ?? classified,
                  pairedGit?.root ?? root,
                  config.tools,
                  outsideEffect,
                ))
                  effects.add(effect);
              }
            } catch (error) {
              if (error instanceof HarnessCommandRefused) throw error;
              // A path the classifier will not resolve (one under the
              // worktree's Git metadata, or that leaves it by a link) is a
              // destination outside the writable surface.
              meet(
                "target-bundle",
                error instanceof Error
                  ? error.message
                  : "target destination unavailable",
              );
            }
            for (const effect of effects) permit(effect);
            if (tool === "write" && !scratchWrite) reservePairedWriter();
            if (tool === "write") {
              if (typeof writePath !== "string")
                meet("target-destinations", "target write path unavailable");
              else if (!scratchWrite) protect(writePath);
            } else if (tool === "shell") {
              const cwd = args.workdir ?? args.cwd ?? standing;
              // The directory the command runs in, where it can be named.
              let shellRoot: string | undefined;
              try {
                if (typeof cwd === "string")
                  shellRoot = realpathSync(resolve(root, cwd));
              } catch {
                // A directory that cannot be resolved is not the root.
              }
              if (shellRoot !== root) elsewhere("shell");
              const script =
                words && ["node", process.execPath].includes(words[0] ?? "")
                  ? words[1]
                  : undefined;
              const lifecycleEffect = driven
                ? drivenLaunchpadEffect(words, driven)
                : null;
              let publication = false;
              if (
                driven?.role === "reviewer" &&
                words?.[2] === "publish" &&
                [
                  join(launchpad, "scripts/worktree.mjs"),
                  join(orderLaunchpad, "scripts/worktree.mjs"),
                ].includes(script ?? "")
              ) {
                const admission = registeredTargetAdmission(
                  driven.root,
                  {
                    ...input,
                    tool_input: {
                      ...args,
                      command: words.map(shellQuote).join(" "),
                    },
                  },
                  {
                    ...initialSession(),
                    role: driven.role,
                    workOrder: driven.workOrder,
                  },
                );
                if (!admission?.response)
                  meet(
                    "target-publication",
                    admission?.advisory ??
                      "registered target publication admission unavailable",
                  );
                publication = true;
              }
              const localRead =
                driven &&
                typeof command === "string" &&
                drivenTargetRead(root, command);
              const gitWords = pairedGit?.words ?? words;
              const localCommit =
                driven?.role === "reviewer" &&
                gitWords?.[0] === "git" &&
                ["add", "commit"].includes(gitWords[1] ?? "");
              const researchCommand =
                driven &&
                typeof command === "string" &&
                drivenResearchCommandKind(command);
              const hostCommand = localRead
                ? "repo.read"
                : localCommit
                  ? "git.local"
                  : lifecycleEffect || publication || researchCommand
                    ? "shell.run"
                    : typeof command === "string" &&
                      sourceChangeCommandEffect(launchpad, root, command);
              if (hostCommand) permit(hostCommand);
              const paths = hostCommand
                ? []
                : typeof command === "string"
                  ? shellWritePaths(command)
                  : null;
              if (paths === null)
                meet(
                  "target-destinations",
                  "target shell destinations unavailable; host must run opaque commands",
                );
              // The launchpad's live gate protects its inputs from this lane
              // exactly as it does from its own, however the command got here.
              if (
                lifecycleEffect === "write" ||
                publication ||
                (localCommit && pairedGit && pairedGit.root !== root)
              ) {
                const gate = activeGateWriteReason(
                  input,
                  orderLaunchpad,
                  config.tools,
                  initialSession(),
                  config.stops,
                );
                if (gate) meet("live-gate", gate);
              }
              if (hostCommand !== "repo.read" && !researchCommand)
                reservePairedWriter();
              // A relative destination is the command's own directory's.
              for (const path of paths ?? [])
                protect(
                  shellRoot && !isAbsolute(path) ? join(shellRoot, path) : path,
                );
            } else if (
              ((tool === "spawn" || tool === "retask") && !driven) ||
              tool === "interaction"
            ) {
              meet(
                "target-delegation",
                "target delegation or interaction has no bounded worker adapter",
              );
            }
          } catch (error) {
            if (!(error instanceof HarnessCommandRefused)) throw error;
            unread(error);
            // What can still be judged of a line the classifier cannot
            // read: the directory it runs in, and the destinations its
            // redirects name.
            judgeDirectories();
            let known: ReturnType<typeof knownWriteDestinations> = null;
            try {
              known = knownWriteDestinations(input, root, config.tools, {
                directory: input.cwd,
              });
            } catch {
              // Nothing of the line can be named.
            }
            const destinations = [...(known?.destinations ?? [])];
            if (destinations.length) reservePairedWriter();
            for (const destination of destinations)
              protect(destination.physical);
          }
          return;
        };
        let result: Record<string, unknown>;
        try {
          try {
            result = judge() ?? {};
          } catch (error) {
            if (error instanceof TargetStop) throw error;
            if (error instanceof HarnessCommandRefused) {
              // A line refused before any judgment began is still judged
              // for the directory it runs in.
              unread(error);
              judgeDirectories();
            }
            // The guard itself failed and judged nothing, which is the
            // case of the stop for a guard that cannot run.
            else
              meet(
                "target-runtime",
                error instanceof Error
                  ? error.message
                  : "target guard unavailable",
              );
            result = {};
          }
        } catch (error) {
          result = deny(
            error instanceof TargetStop
              ? error.fixed
                ? `DOTLN_TARGET_REFUSED: ${error.message}. This is stop ${error.stop}, which protects ${stopRow(error.stop)?.protects ?? "what its row names"}. A target worktree's guard admits it at no level and under no election, as before a stop had a level.`
                : stopRefusal(
                    error.stop,
                    `DOTLN_TARGET_REFUSED: ${error.message}`,
                    { covered: TARGET_COVERED },
                  )
              : "DOTLN_TARGET_REFUSED: target guard unavailable",
          );
        }
        result = withAdvisedStops(result, advised);
        const shown = !hookRefused(result) && advised.length > 0;
        record(root, input, {
          kind: config.kind,
          allowed: !result.hookSpecificOutput,
          ...(shown
            ? { advisory: result.systemMessage, delegated: true }
            : quiet
              ? { advisory: quiet, delegated: true, shown: false }
              : {}),
        });
        // An advisory is shown once a session for each distinct line, as
        // the launchpad's are; the journal row above keeps every one.
        if (
          shown &&
          typeof result.systemMessage === "string" &&
          !showHarnessAdvisory(
            input.session_id,
            "PreToolUse",
            `advisory:${digest(result.systemMessage)}`,
            (key) => {
              mkdirSync(directory, { recursive: true, mode: 0o700 });
              const marker = join(
                directory,
                createHash("sha256").update(key).digest("hex") + ".advisory",
              );
              try {
                writeFileSync(
                  marker,
                  JSON.stringify({ sessionKey: digest(input.session_id) }) +
                    "\n",
                  { flag: "wx", mode: 0o600 },
                );
              } catch (error) {
                if (
                  error &&
                  typeof error === "object" &&
                  "code" in error &&
                  error.code === "EEXIST"
                )
                  return !lstatSync(marker).isFile();
                throw error;
              }
              return true;
            },
          )
        )
          delete result.systemMessage;
        return result;
      },
    );
  } catch (error) {
    const code =
      error &&
      typeof error === "object" &&
      "code" in error &&
      ["EACCES", "EPERM", "ENOENT", "ENOTDIR", "ELOOP"].includes(
        String(error.code),
      )
        ? ` (${String(error.code)})`
        : "";
    // A guard that cannot reach its runtime or its own facts judges nothing.
    // Where its stop refuses, every call is denied, as before; where it
    // advises, the call goes on and the guard says that nothing here is
    // being judged and which command installs it again.
    const level = stopLevelIn(config.stops, "target-runtime");
    response =
      level === "refuse"
        ? deny(
            stopRefusal(
              "target-runtime",
              `DOTLN_TARGET_RUNTIME_REFUSED: pinned launchpad runtime or target facts unavailable at ${runtimeStage}${code}`,
              { covered: TARGET_COVERED },
            ),
          )
        : level === "advise"
          ? protocolAdvisory(
              stopAdvisory(
                "target-runtime",
                `this worktree's guard cannot reach its launchpad's runtime or its own facts (${runtimeStage}${code}), so nothing here is being judged; node scripts/harness.mjs emit --target <this worktree>, run from the launchpad, installs the guard again`,
              ),
            )
          : {};
  }
  process.stdout.write(JSON.stringify(response));
  // The decision is written: the heartbeat follows it and decides nothing.
  if (config.kind === "permission") await rideHeartbeat("PreToolUse", given);
}
