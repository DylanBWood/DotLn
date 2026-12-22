import {
  boundJournal,
  dispatchJournalDirectory,
  dispatchNamesOrder,
  readDispatchJournal,
  readDispatchJournals,
  readJournalRows,
} from "../../packages/skeleton/src/dispatch-journal.mjs";
import { formatDuration } from "./duration.mjs";
import { spawnSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import {
  appendFileSync,
  closeSync,
  existsSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  readSync,
  readdirSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { join, relative } from "node:path";
import { ensureDirectory } from "./helpers.mjs";
import { runGit } from "./git.mjs";
import { readBudgets } from "./process-budget.mjs";
import { stopLevel } from "./config.mjs";
import {
  stopAdvisory,
  stopRefusal,
} from "../../packages/skeleton/src/stops.mjs";
import { readGateChecks } from "./gate-evidence.mjs";
import { readControl, eventsForOrder } from "./control-store.mjs";

export const dispatchSession = (env = process.env) =>
  [
    "CODEX_THREAD_ID",
    "COPILOT_AGENT_SESSION_ID",
    "CLAUDE_CODE_SESSION_ID",
    "CLAUDE_SESSION_ID",
  ]
    .map((name) => env[name])
    .find((value) => typeof value === "string" && value.trim());
const keyOf = (id) => createHash("sha256").update(id).digest("hex");
/** The journal's names for the hosts' prompt hooks. */
const PROMPT_HOOKS = [
  "claude-prompt-hook",
  "copilot-prompt-hook",
  "codex-prompt-hook",
];
const directory = dispatchJournalDirectory;
export const dispatchPhase = (journal) =>
  journal.role === "executor"
    ? journal.intent?.startsWith("resume: fix")
      ? "repairing"
      : "active"
    : journal.role === "verifier"
      ? "verifying"
      : journal.role === "reviewer"
        ? "final-review"
        : journal.role;
const scopePhase = (phase) => (phase === "needs-fix" ? "repairing" : phase);

const phaseCompletion = {
  active: "ImplementationReady",
  repairing: "RepairCompleted",
  verifying: "VerificationCompleted",
  "final-review": "FinalReviewCompleted",
};
export function phaseBoundEvents(events, phase) {
  return events.slice(
    events.findLastIndex(
      (event) => event.type === phaseCompletion[scopePhase(phase)],
    ) + 1,
  );
}

export function dispatchEvents(root, workOrder, roots) {
  if (!/^WO-\d{3}$/u.test(workOrder ?? "")) return [];
  const events = eventsForOrder(readControl(root, undefined, roots), workOrder);
  const activation = events.findLastIndex(
    (event) => event.type === "WorkOrderActivated",
  );
  return events.slice(Math.max(0, activation));
}

export function dispatchJournals(root) {
  return readDispatchJournals(directory(root));
}

/** What the operator's acceptances leave of one metric's base: no ceiling
 * when one says as needed or the base is unset, and never below the base. */
const acceptedCeiling = (acceptances, metric, base) => {
  const own = acceptances.filter((event) => event.metric === metric);
  if (own.some((event) => event.ceiling === null)) return null;
  if (base === null) return null;
  return Math.max(base, ...own.map((event) => event.ceiling));
};
/** The budgets file's subagent cap, every role's base: 20 when the file
 * states none, null when it disables the cap. */
export const baseSubagentCap = (budgets) =>
  budgets?.subagentCap === undefined ? 20 : budgets.subagentCap;
/** The acceptances of one dispatch: those recorded for its phase since that
 * phase last completed. */
const phaseAcceptances = (events, phase) =>
  phaseBoundEvents(events, phase).filter(
    (event) =>
      event.type === "DispatchBoundAccepted" &&
      event.metric !== "failedJudgments" &&
      scopePhase(event.phase) === phase,
  );

/** Fold phase-scoped operator authority once for lifecycle and execution.
 * The two bounds start from the role's row; the subagent cap starts from the
 * budgets file's top-level value, whatever the role. */
export function effectiveDispatchLimits(budgets, role, phase, events) {
  const configured = budgets?.dispatches[role];
  const limits =
    phase === "repairing" ? (configured?.repair ?? configured) : configured;
  const acceptances = phaseAcceptances(events, phase);
  const ceiling = (metric) =>
    acceptedCeiling(acceptances, metric, limits?.[metric] ?? null);
  return {
    wallClockMs: ceiling("wallClockMs"),
    completeRuns: ceiling("completeRuns"),
    subagentCap: acceptedCeiling(
      acceptances,
      "subagentCap",
      baseSubagentCap(budgets),
    ),
    acceptances,
    wallClockBasis: limits?.wallClockBasis ?? null,
  };
}

// A planning pass has no order log. Its original session owns the counter
// and the append-only journal. A later session holds a reference to both.
const planningKey = (root, key) => join(directory(root), `${key}.jsonl`);
const planningBranch = (root) =>
  runGit(root, ["symbolic-ref", "--quiet", "--short", "HEAD"], {
    onFailure: () => "",
  });

// Opening and re-entry discover the unique pass across all sessions.
// An attached session already knows which journal owns its counter, even
// if the origin has since changed roles.
function planningPass(root, branch, origin) {
  const dir = directory(root);
  if (!branch.startsWith("planning/") || !existsSync(dir)) return;
  let found;
  const names = origin === undefined ? readdirSync(dir) : [`${origin}.jsonl`];
  for (const name of names) {
    if (!/^[a-f0-9]{64}\.jsonl$/u.test(name)) continue;
    const file = join(dir, name);
    let incomplete = false;
    const events = readJournalRows(file, () => {
      incomplete = true;
    });
    for (const opening of events) {
      if (
        opening.type !== "PlanningDispatchStarted" ||
        opening.branch !== branch
      )
        continue;
      const { phaseBoundary, startedAt, intent, sessionKey } = opening;
      const rows = events.filter(
        (row) => row.branch === branch && row.phaseBoundary === phaseBoundary,
      );
      if (
        !phaseBoundary ||
        sessionKey !== name.slice(0, -6) ||
        !Number.isFinite(Date.parse(startedAt)) ||
        typeof intent !== "string" ||
        rows[0] !== opening
      )
        throw new Error("missing or ambiguous planning dispatch boundary");
      const journal = {
        phaseBoundary,
        startedAt,
        intent,
        role: "planner",
        workOrder: null,
        planning: { branch, origin: sessionKey },
      };
      const attached =
        rows.findLast((row) => row.type === "PlanningDispatchResumed") ??
        opening;
      const ended =
        rows.some(
          (row) =>
            row.type === "PlanningDispatchCancelled" ||
            (row.type === "PlanningDispatchPublished" && row.commit && row.url),
        ) ||
        (opening.cutoff !== null && !(Date.parse(opening.cutoff) > Date.now()));
      if (!ended && found && !found.ended)
        throw new Error("ambiguous planning dispatch for this branch");
      if (!found || !ended)
        found = { branch, file, journal, rows, attached, ended, incomplete };
    }
  }
  return found;
}

function recordPlanning(pass, fields) {
  const row = {
    ...fields,
    branch: pass.branch,
    phaseBoundary: pass.journal.phaseBoundary,
    recordedAt: new Date().toISOString(),
  };
  // Even a complete JSON object may lack its line ending. Preserve the
  // last row and keep the new record readable after either kind of tear.
  let separator = "";
  const info = lstatSync(pass.file, { throwIfNoEntry: false });
  if (info && !info.isFile()) throw new Error("invalid planning journal file");
  if (info?.size) {
    const descriptor = openSync(pass.file, "r");
    try {
      const last = Buffer.alloc(1);
      readSync(descriptor, last, 0, 1, info.size - 1);
      if (last[0] !== 0x0a) separator = "\n";
    } finally {
      closeSync(descriptor);
    }
  }
  appendFileSync(pass.file, separator + JSON.stringify(row) + "\n", {
    mode: 0o600,
  });
}

function requireOpen(pass) {
  if (!pass) throw new Error("no planning dispatch for this branch");
  if (pass.ended) throw new Error("the planning dispatch ended");
  if (pass.incomplete)
    throw new Error(
      "incomplete planning journal, use the configured worker cap",
    );
  return pass;
}

function attachedPass(root, key, journal) {
  const origin = journal?.planning?.origin;
  if (journal?.role !== "planner" || typeof origin !== "string") return;
  const branch = planningBranch(root);
  if (journal.planning.branch !== branch) return;
  const pass = planningPass(root, branch, origin);
  if (
    pass &&
    pass.attached.sessionKey === key &&
    journal.phaseBoundary === pass.journal.phaseBoundary
  )
    return pass;
}

// The command reservation protects the writer. The per-checkout host lock
// also serializes simultaneous recordings by that same writer and releases
// on process exit, even if a command stops just after switching branches.
async function planningWrite(root, operation) {
  const host = join(root, "packages/skeleton/dist/src/harness-host.js");
  const runtime = existsSync(host) ? await import(host) : undefined;
  const id = dispatchSession();
  const holder = !id && runtime?.harnessWriterView(root);
  const key = id
    ? keyOf(id)
    : holder?.reserved && holder.alive === true && !holder.agentId
      ? holder.actorId
      : undefined;
  const { hostStateRoot, withHostLock } = await import("./host-resources.mjs");
  return withHostLock(hostStateRoot(), "planning-" + keyOf(root), () => {
    if (!key) return operation();
    ensureDirectory(
      root,
      relative(root, directory(root)),
      "invalid planning journal directory",
    );
    const run = () => operation({ id, key, runtime });
    return id && runtime
      ? runtime.withHarnessCommandWriter(root, id, run)
      : run();
  });
}

function planner(root, actor, begin = false) {
  if (!actor) return;
  const { id, key, runtime } = actor;
  if (id && begin) runtime?.beginHarnessSessionOnce(root, id, "planner");
  const file = join(directory(root), `${key}.json`);
  if (!existsSync(file)) return;
  const state = JSON.parse(readFileSync(file, "utf8"));
  // An auxiliary planning prompt can leave an earlier role in place.
  // Opening a branch needs no grant and must preserve that role's records.
  if (state.role !== "planner" || boundJournal(state)?.role !== "planner")
    return;
  return { file, state, key };
}

export function startPlanning(
  root,
  branch,
  { resume = false, cutoff = null },
  create,
) {
  return planningWrite(root, (actor) => {
    const pass = planningPass(root, branch);
    if (resume) requireOpen(pass);
    else if (pass && !pass.ended) {
      // The opening is durable before the switch. Under the same lock, a
      // retry can retire a lone opening only if Git confirms no such branch.
      const ref = runGit(
        root,
        ["show-ref", "--verify", "--quiet", `refs/heads/${branch}`],
        { raw: true },
      );
      if (ref.status !== 1 || pass.incomplete || pass.rows.length !== 1)
        throw new Error("planning dispatch already open");
      recordPlanning(pass, { type: "PlanningDispatchCancelled" });
    }
    const session = planner(root, actor, true);
    if (!session) {
      if (resume)
        throw new Error(
          "plan start <slug> --resume requires a fresh planner session on the original branch",
        );
      return create();
    }
    const { key, file, state } = session;
    const current = boundJournal(state);
    if (
      current.planning &&
      current.phaseBoundary !== pass?.journal.phaseBoundary &&
      !planningPass(root, current.planning.branch)?.ended
    ) {
      if (!resume) return create();
      throw new Error(
        "planner is bound to another dispatch, use a fresh planner session",
      );
    }
    let journal = pass?.journal;
    if (!resume) {
      journal = {
        role: "planner",
        intent: current.intent,
        workOrder: null,
        startedAt: current.planning
          ? new Date().toISOString()
          : current.startedAt,
        phaseBoundary: `planning:${randomUUID()}`,
        planning: { branch, origin: key },
      };
      // The branch can survive an interruption before the session is
      // attached. Its opening must already be recoverable by then.
      const initial = { branch, file: planningKey(root, key), journal };
      recordPlanning(initial, {
        type: "PlanningDispatchStarted",
        sessionKey: key,
        intent: journal.intent,
        startedAt: journal.startedAt,
        cutoff,
      });
      try {
        create();
      } catch (error) {
        recordPlanning(initial, { type: "PlanningDispatchCancelled" });
        throw error;
      }
    } else if (pass.attached.sessionKey !== key) {
      recordPlanning(pass, {
        type: "PlanningDispatchResumed",
        sessionKey: key,
      });
    }
    rewriteSessionState(file, {
      ...state,
      workOrder: null,
      boundDispatch: journal,
    });
  });
}

export function publishPlanning(root, publish) {
  return planningWrite(root, () => {
    const pass = planningPass(root, planningBranch(root));
    const result = publish();
    if (pass && !pass.ended) {
      const { branch, commit, url } = result;
      if (branch !== pass.branch || !commit || !url)
        throw new Error("planning publication result differs");
      recordPlanning(pass, { type: "PlanningDispatchPublished", commit, url });
    }
    return result.url;
  });
}

function changePlan(root, command, change) {
  return planningWrite(root, (actor) => {
    const session = planner(root, actor);
    const pass =
      session && attachedPass(root, session.key, boundJournal(session.state));
    if (!pass)
      throw new Error(
        `${command} requires the attached planner session. Resume the open pass on its original branch with plan start <slug> --resume.`,
      );
    return change(requireOpen(pass), actor.runtime);
  });
}

export function cancelPlanning(root) {
  return changePlan(root, "plan cancel", (pass) =>
    recordPlanning(pass, { type: "PlanningDispatchCancelled" }),
  );
}

function planningCap(pass, base) {
  return acceptedCeiling(
    pass.rows.filter(
      (row) =>
        row.type === "DispatchBoundAccepted" &&
        row.phase === "planner" &&
        (row.ceiling === null ||
          (Number.isSafeInteger(row.ceiling) && row.ceiling > 0)),
    ),
    "subagentCap",
    base,
  );
}

function reviewDirection(line) {
  const action =
    /^(?:please )?(?:(?:finish|complete|continue|proceed)(?: with)?(?: reviewing)?|review|check|run|read) (.+?)\.?$/iu.exec(
      line,
    );
  if (!action) return false;
  const subject = action[1]
    .replace(/^(?:the|your) /iu, "")
    .replace(
      /^(?:remaining|final|last|outstanding|independent|criteria(?= reviews?$)|design|consistency|combined|revised|updated|current|new) /iu,
      "",
    );
  return /^(?:reviews?|checks?|tests?|criteria|criterion|findings?|work|plans?|changes|diff|patch|implementation|work orders?|evidence)(?: [1-9]\d*(?:(?:, | and | through |[-–])[1-9]\d*)*)?$/iu.test(
    subject,
  );
}

// Check the whole capture's digest separately. A grant can lead with its
// scope, and a separate review direction can follow the grant sentence.
function grantsWorkers(words, branch, ceiling) {
  const [sentence, ...rest] = words.trim().split(/\.\s+|\n+/u);
  // A following instruction must be a complete review task. A verb alone
  // says nothing about whether the remainder changes the authorization.
  if (rest.some((line) => !reviewDirection(line.trim()))) return false;
  const text = sentence.replace(/\.$/u, "");
  const parts = /^for (.+?),\s+(.+)$/iu.exec(text);
  const after = parts ? null : /^(.+) for (.+)$/iu.exec(text);
  const scope = parts?.[1] ?? after?.[2];
  if (
    !scope ||
    (scope !== branch && !/^this planning (?:dispatch|pass)$/iu.test(scope))
  )
    return false;
  const grant =
    /^(?:I (?:approve|accept|authorize|allow)|Allow) (?:(?:up to )?(unlimited|[1-9]\d*) (?:workers|worker uses)|a (?:worker cap|subagentCap) of (unlimited|[1-9]\d*))$/iu.exec(
      parts?.[2] ?? after[1],
    );
  return (
    !!grant &&
    (grant[1] ?? grant[2]).toLowerCase() === String(ceiling ?? "unlimited")
  );
}

export function acceptPlanningCap(root, readAcceptance) {
  return changePlan(
    root,
    "accept-overrun subagentCap --planning",
    (pass, runtime) => {
      const acceptance = readAcceptance();
      const added = recordWorkerGrant(root, pass, acceptance, runtime);
      return { added, branch: pass.branch, ceiling: acceptance.ceiling };
    },
  );
}

// An undelivered repeat must not hide an earlier delivery. Judge each
// occurrence on its own evidence and keep the original hook rows intact.
function grantMessage(root, pass, words, runtime) {
  const { sessionKey } = pass.attached;
  const digest = keyOf(words);
  for (const pending of readJournalRows(
    planningKey(root, sessionKey),
  ).reverse()) {
    if (
      pending.typedEvent !== "OperatorMessageObserved" ||
      pending.digest !== digest
    )
      continue;
    const delivery =
      pending.planningBoundary === pass.journal.phaseBoundary &&
      pending.source === "claude-prompt-hook" &&
      pending.attribution === "unattributed" &&
      runtime?.planningPromptDelivery?.(sessionKey, pending, words);
    const row = delivery
      ? { ...pending, attribution: "operator", delivery }
      : pending;
    if (
      row.planningBoundary === pass.journal.phaseBoundary &&
      row.recordedAt >= pass.attached.recordedAt &&
      row.role === "planner" &&
      row.attribution === "operator" &&
      PROMPT_HOOKS.includes(row.source) &&
      row.class !== "question" &&
      row.event === "UserPromptSubmit"
    )
      return row;
  }
}

function recordWorkerGrant(root, pass, acceptance, runtime) {
  const { capture, captureHash, ceiling } = acceptance;
  const { sessionKey } = pass.attached;
  const words = readFileSync(join(root, capture), "utf8");
  const message = grantMessage(root, pass, words, runtime);
  if (
    !message ||
    `sha256:${message.digest}` !== captureHash ||
    !grantsWorkers(words, pass.branch, ceiling)
  )
    throw new Error(
      "planning cap requires a host-attributed owner message accepting this worker ceiling for this planning dispatch. Retry after delivery or ask the owner to type the grant in the attached planner session.",
    );
  if (
    pass.rows.some(
      (row) =>
        row.type === "DispatchBoundAccepted" &&
        row.metric === "subagentCap" &&
        row.captureHash === captureHash &&
        row.ceiling === ceiling,
    )
  )
    return false;
  const previous = planningCap(pass, baseSubagentCap(readBudgets(root)));
  if (previous === null || (ceiling !== null && ceiling <= previous))
    throw new Error(
      "accept-overrun must extend subagentCap beyond its current bound",
    );
  recordPlanning(pass, {
    type: "DispatchBoundAccepted",
    phase: "planner",
    metric: "subagentCap",
    ...acceptance,
    sessionKey,
    messageAt: message.recordedAt,
    ...(message.delivery ? { delivery: message.delivery } : {}),
  });
  return true;
}

/** The counter and its ceiling are resolved together by both adapters. */
export function dispatchSubagentBudget(
  root,
  base,
  { session = dispatchSession(), sessionKey, journal, events } = {},
) {
  const key = sessionKey ?? (session ? keyOf(session) : undefined);
  const ordinary = { cap: base, counterKey: key };
  if (!journal && key) {
    const file = join(directory(root), `${key}.json`);
    if (existsSync(file)) journal = readDispatchJournal(file);
  }
  journal = boundJournal(journal);
  if (journal?.role === "planner") {
    if (!journal.planning) return ordinary;
    try {
      const pass = attachedPass(root, key, journal);
      if (!pass) return ordinary;
      const active = !pass.ended && !pass.incomplete;
      return {
        cap: active ? planningCap(pass, base) : base,
        counterKey: journal.planning.origin,
        planning: active,
      };
    } catch {
      return ordinary;
    }
  }
  if (!journal?.role || !/^WO-\d{3}$/u.test(journal.workOrder ?? ""))
    return ordinary;
  const cap = acceptedCeiling(
    phaseAcceptances(
      events ?? dispatchEvents(root, journal.workOrder),
      dispatchPhase(journal),
    ),
    "subagentCap",
    base,
  );
  // A retained order role cannot lend its allowance to an unbound pass.
  if (cap !== base && planningBranch(root).startsWith("planning/"))
    return ordinary;
  return { counterKey: key, cap };
}

export function dispatchSubagentCap(root, base, options) {
  return dispatchSubagentBudget(root, base, options).cap;
}
/** The cap a drive of one order runs under: the largest ceiling any
 * acceptance of the order's current activation records for the cap, since a
 * drive's counter spans its phases. */
export const activationSubagentCap = (base, events) =>
  acceptedCeiling(
    events.filter((event) => event.type === "DispatchBoundAccepted"),
    "subagentCap",
    base,
  );

/** A drive's two limits as they stand now: the cap, which is the budgets
 * file's value or the largest one an acceptance of the order's current
 * activation records, and the descendant ceiling, which the file states or
 * which is four times whichever cap applies. A drive and the hooks of its
 * workers read this at each admission, so a cap the operator accepts while a
 * drive runs reaches the launches after it. */
export function drivenSubagentLimits(budgets, events = []) {
  const cap = activationSubagentCap(baseSubagentCap(budgets), events);
  const ceiling =
    budgets?.drivenSessionCeiling === undefined
      ? cap === null
        ? null
        : cap * 4
      : budgets.drivenSessionCeiling;
  return { cap, ceiling };
}
/** The same limits read from the order's control log as it stands, for a
 * reader that holds no events: a drive between launches, and the hook of a
 * drive's worker, which passes the two budget values it read itself. */
export function currentDrivenLimits(root, workOrder, budgets, roots) {
  return drivenSubagentLimits(
    budgets === undefined ? readBudgets(root, { roots }) : budgets,
    dispatchEvents(root, workOrder, roots),
  );
}

/** A gap in a phase's journals that is longer than this, with no tool call
 * open across it, is idle and adds nothing to the phase's wall-clock value. */
export const IDLE_INTERVAL_MS = 10 * 60 * 1000;

const callEnds = (row) =>
  row.event === "PostToolUse" || row.event === "PostToolUseFailure";

/** The spans of one session's tool calls, each from a start row to an end
 * row. Rows that name their call (`call`) pair exactly: the span runs from
 * the call's first start row to its last end row, and a call with no end row
 * (one refused or interrupted) has no span. Rows that name none, which an
 * earlier kit and some hosts write, pair by tool: an end row closes the
 * earliest start row of its tool still open, and a further end row with none
 * open extends the span just closed. That reading keeps a long call beside
 * shorter ones of the same tool worked, and errs toward worked time where a
 * call never ended and its tool was used again. */
function callSpans(events) {
  const named = new Map();
  const open = new Map();
  const closed = new Map();
  const spans = [];
  for (const { row, at } of events) {
    if (typeof row.tool !== "string") continue;
    const starts = row.event === "PreToolUse";
    if (!starts && !callEnds(row)) continue;
    // An end row that names a call whose start row named none (the hooks
    // were replaced while the call ran) pairs by tool, as an unnamed row.
    if (
      typeof row.call === "string" &&
      row.call &&
      (starts || named.has(row.call))
    ) {
      const call = named.get(row.call) ?? { from: at, to: null };
      if (!starts) call.to = at;
      named.set(row.call, call);
    } else if (starts) {
      if (!open.has(row.tool)) open.set(row.tool, at);
    } else if (open.has(row.tool)) {
      const span = { from: open.get(row.tool), to: at };
      spans.push(span);
      closed.set(row.tool, span);
      open.delete(row.tool);
    } else if (closed.has(row.tool)) closed.get(row.tool).to = at;
  }
  for (const call of named.values()) if (call.to !== null) spans.push(call);
  return spans;
}

/** The thread a row belongs to: the session's own, a worker's by the name the
 * row gives, or null for a worker's row of an earlier kit, which gave none. */
const threadOf = (row) => row.worker ?? (row.workerCall ? null : "session");

/** The spans in which one session's calls with no end row may have run. A
 * call has no end row while it runs, and it never gets one where a hook or
 * the host refused it, where the operator interrupted it or where its session
 * was killed. A refused call never ran. Any other spans from its start to the
 * first row of its session that shows it is over: the session starting anew,
 * which a compaction does not do; the end of its thread, which is the turn's
 * end or, for a worker, the worker's; or the start of another call of its
 * thread after one has ended, which begins the thread's next step. While no
 * row does, the span has no end. A message shows nothing, since one can arrive
 * while a call runs, and a worker's call outlives the turn that launched the
 * worker. */
function runningCalls(events) {
  const spans = [];
  const running = new Map();
  const threads = new Map();
  const seen = new Set();
  const ended = new Map();
  for (const { row, at } of events) {
    const call = row.call || row.tool;
    const close = (name, to = at) => {
      if (running.has(name)) running.get(name).to = to;
      running.delete(name);
    };
    const over = (thread, since = -Infinity) => {
      for (const [name, span] of running)
        if (
          thread !== null &&
          threads.get(name) === thread &&
          span.from <= since
        )
          close(name);
    };
    if (row.event === "Stop") over("session", at);
    else if (row.event === "SubagentStop") over(row.worker ?? null, at);
    else if (row.event === "SessionStart" && row.turnReset)
      for (const name of running.keys()) close(name);
    else if (row.refusal || row.event === "PermissionDenied") {
      seen.add(call);
      close(call, -Infinity);
    } else if (row.event === "PreToolUse" && !seen.has(call)) {
      const thread = threadOf(row);
      over(thread, ended.get(thread));
      const span = { from: at, to: Infinity };
      threads.set(call, thread);
      seen.add(call);
      running.set(call, span);
      spans.push(span);
    } else if (callEnds(row)) {
      close(call);
      ended.set(threads.has(call) ? threads.get(call) : threadOf(row), at);
      // A row that names no call names its tool, which may start again.
      if (!row.call) seen.delete(call);
    }
  }
  return spans;
}

/** The idle time between two instants in the journals of a phase's sessions,
 * given as one list of rows for each session. A gap between two rows that
 * follow one another, or between the last row and `to`, is idle when it is
 * longer than the interval and no tool call is open across it, whatever row
 * it begins at: the operator's wait can begin at a helper's end after the
 * turn's own, and a pause the host makes inside a turn at a call's end.
 * Every other span is worked. A call with no end row is open until a later
 * row shows that it is over, except across a gap that begins at a turn's end,
 * after which its start row alone proves nothing. A gap that begins at a row
 * of a session whose journal holds no tool call's start row is never idle: a
 * host whose tool calls no hook sees writes nothing while it works, so its
 * phase reads elapsed time. Only a hook event's own row marks activity: the
 * rows a hook derives while it handles an event carry no event and are passed
 * over.
 * @param {readonly (readonly Record<string, any>[])[]} journals
 * @param {number} from @param {number} to @param {number} [interval] */
export function idleTime(journals, from, to, interval = IDLE_INTERVAL_MS) {
  const marks = [];
  const calls = [];
  const running = [];
  for (const rows of journals) {
    const events = rows
      .filter((row) => typeof row?.event === "string")
      .map((row) => ({ row, at: Date.parse(row.recordedAt ?? "") }))
      .filter(({ at }) => Number.isFinite(at))
      .sort((a, b) => a.at - b.at);
    const showsWork = events.some(({ row }) => row.event === "PreToolUse");
    for (const { row, at } of events)
      if (at >= from && at <= to)
        marks.push({ at, showsWork, turnEnd: row.event === "Stop" });
    calls.push(...callSpans(events));
    running.push(...runningCalls(events));
  }
  // At one instant a turn's end sorts first and a row of a session that shows
  // no work last, so a tie never makes the gap after it idle.
  const rank = (mark) => (mark.showsWork ? (mark.turnEnd ? 0 : 1) : 2);
  marks.sort((a, b) => a.at - b.at || rank(a) - rank(b));
  const across = (mark, next) => (call) =>
    call.from <= mark.at && call.to >= next;
  const open = (mark, next) =>
    calls.some(across(mark, next)) ||
    (!mark.turnEnd && running.some(across(mark, next)));
  let idle = 0;
  marks.forEach((mark, index) => {
    const next = marks[index + 1]?.at ?? to;
    if (mark.showsWork && next - mark.at > interval && !open(mark, next))
      idle += next - mark.at;
  });
  return idle;
}

/** The journals of a phase's sessions: this session's, and for a dispatch
 * that names an order every session of the same attempt, which is the same
 * role, line and order, the same phase boundary where both journals record
 * one, and a start no earlier than this one's (the anchor is the attempt's
 * earliest, and a session bound while the lane could not be read keeps a
 * later start of its own). A dispatch that names no order is its own
 * session alone. */
function phaseJournalRows(root, journal, key) {
  const keys = new Set(key ? [key] : []);
  if (dispatchNamesOrder(journal.intent))
    for (const other of dispatchJournals(root))
      if (
        other.journal.role === journal.role &&
        other.journal.intent === journal.intent &&
        (other.journal.workOrder ?? null) === (journal.workOrder ?? null) &&
        (!other.journal.phaseBoundary ||
          !journal.phaseBoundary ||
          other.journal.phaseBoundary === journal.phaseBoundary) &&
        Date.parse(other.journal.startedAt) >= Date.parse(journal.startedAt)
      )
        keys.add(other.key);
  return [...keys].map((session) =>
    readJournalRows(join(directory(root), `${session}.jsonl`)),
  );
}

/** How the operator takes a dispatch past its bound. The phrase is offered
 * only for a phase of an order, whose own command reads it. */
const continuationRoutes = (phase) => {
  const byPhrase = Object.hasOwn(phaseCompletion, phase ?? "");
  return `The operator continues this dispatch by saying so in this conversation${byPhrase ? " or by sending its lifecycle phrase again" : ""}. The session records the words, for a stated stretch or for as long as needed, with npm run resume -- accept-overrun <wallClockMs|completeRuns|subagentCap> --ceiling <value|unlimited> --reason <text> --capture <path> --capture-hash sha256:<digest> <actor-flags>${byPhrase ? "; the kit records the phrase, as one more allotment of the bound" : ""}. The work then goes on in this session, with no diagnosis, set wording, session exit or command of the operator's first. analysis: is a pause the operator may ask for.`;
};

/** The gate and hooks share the same checkout-local journal and run census.
 * Missing journals and old budget keys are observable unset bounds. A malformed
 * present record throws rather than inventing a fresh dispatch. */
export function dispatchStanding(
  root,
  {
    session = dispatchSession(),
    journal,
    sessionKey,
    now = Date.now(),
    events,
    gates,
  } = {},
) {
  const key = sessionKey ?? (session ? keyOf(session) : undefined);
  if (!journal && key) {
    const file = join(directory(root), `${key}.json`);
    if (existsSync(file)) journal = readDispatchJournal(file);
  }
  journal = boundJournal(journal);
  if (journal?.unavailable) {
    // The marker describes an earlier failed scan, not permanent corruption.
    // Re-read the whole lane: any remaining damage still throws its named
    // error, while repaired history supplies the earliest recorded anchor.
    // The stored request index belongs to full order history, not the current
    // activation's acceptance events supplied by lifecycle callers.
    const recovered = phaseDispatchAnchor(root, {
      workOrder: journal.workOrder,
      intent: journal.intent,
      phase: dispatchPhase(journal),
      cutoff: journal.startedAt,
      phaseBoundary: journal.phaseBoundary,
    });
    journal = recovered?.journal ?? journal;
  }
  if (!journal?.role || !Number.isFinite(Date.parse(journal.startedAt)))
    return {
      role: journal?.role ?? null,
      elapsedMs: null,
      workedMs: null,
      wallClockMs: null,
      completeRuns: null,
      bound: null,
      acceptance: null,
      state: "unset",
      cause: "no-journal",
      routes: continuationRoutes(),
    };
  const phase = dispatchPhase(journal);
  events ??= dispatchEvents(root, journal.workOrder);
  const {
    wallClockMs,
    completeRuns: bound,
    acceptances: recorded,
    wallClockBasis,
  } = effectiveDispatchLimits(
    readBudgets(root, { cutoff: journal.startedAt }),
    journal.role,
    phase,
    events,
  );
  // The standing is the two bounds': an accepted subagent cap changes
  // neither its rows nor whether it reads as unset.
  const acceptances = recorded.filter(
    (event) => event.metric !== "subagentCap",
  );
  const started = Date.parse(journal.startedAt);
  const completeRuns = (gates ?? readGateChecks(root)).filter(
    (row) =>
      row.executed === true &&
      !row.boundStop &&
      hostAdmitted(row) &&
      row.checkId === "npm test" &&
      ["plain", "review"].includes(row.gateSelection) &&
      !row.partial &&
      Date.parse(row.startedAt ?? row.recordedAt) >= started,
  ).length;
  const elapsedMs = Math.max(0, now - started);
  // The bound measures work: the elapsed time less the idle gaps the phase's
  // journals show. Where they cannot be read the value is the elapsed time.
  let idleMs = 0;
  try {
    idleMs = idleTime(phaseJournalRows(root, journal, key), started, now);
  } catch {
    idleMs = 0;
  }
  const workedMs = Math.max(0, elapsedMs - idleMs);
  const exceeded = [
    { metric: "wallClockMs", value: workedMs, bound: wallClockMs },
    { metric: "completeRuns", value: completeRuns, bound },
  ].filter((row) => row.bound !== null && row.value >= row.bound);
  return {
    role: journal.role,
    workOrder: journal.workOrder ?? null,
    phase,
    sessionKey: key ?? null,
    startedAt: journal.startedAt,
    elapsedMs,
    workedMs,
    wallClockMs,
    wallClockBasis,
    completeRuns,
    bound,
    acceptance: acceptances.length ? acceptances : null,
    state: exceeded.length
      ? "exceeded"
      : wallClockMs === null &&
          bound === null &&
          !acceptances.some((event) => event.ceiling === null)
        ? "unset"
        : "within",
    exceeded,
    routes: continuationRoutes(phase),
  };
}

// Gate execution includes structural refusals. Count a complete selection
// only after host admission; retain the historical count when old rows carry
// neither a host result nor an explicit unrun-host observation.
function hostAdmitted(row) {
  const host =
    row.taskTimeline?.find((task) => task.name === "host") ??
    row.cases?.find((task) => task.name === "host");
  return host
    ? host.executed === true && host.exitCode === 0
    : !row.unrunSuites?.includes("host");
}

/** The phase's wall-clock value as a reader sees it: the worked time, and
 * beside it the elapsed time since the dispatch where the two differ. */
const wallClockShown = (standing) => {
  const worked = standing.workedMs ?? standing.elapsedMs;
  return worked === standing.elapsedMs
    ? formatDuration(worked)
    : `${formatDuration(worked)} worked (${formatDuration(standing.elapsedMs)} elapsed)`;
};
export const dispatchStandingLine = (standing) =>
  `dispatch standing: ${wallClockShown(standing)} of ${standing.acceptance?.some((event) => event.metric === "wallClockMs" && event.ceiling === null) ? "as needed" : standing.wallClockMs === null ? "unset" : formatDuration(standing.wallClockMs)}; complete runs ${standing.completeRuns ?? "unknown"} of ${standing.acceptance?.some((event) => event.metric === "completeRuns" && event.ceiling === null) ? "as needed" : (standing.bound ?? "unset")}; ${standing.state}`;
export const dispatchBoundObservation = (standing) =>
  `DOTLN_DISPATCH_BOUND: ${standing.exceeded.map(({ metric, value, bound }) => `${metric === "wallClockMs" ? "wall clock" : "complete runs"}=${metric === "wallClockMs" ? formatDuration(value) : value}, bound=${metric === "wallClockMs" ? formatDuration(bound) : bound}`).join("; ")}. ${dispatchStandingLine(standing)}.`;
export const dispatchBoundMessage = (standing) =>
  `${dispatchBoundObservation(standing)} ${standing.routes}`;

// Retain the first measurement for older consumers, and keep every cause on
// this one stop so a multi-bound refusal never inflates the intervention count.
const boundStop = (standing) => ({
  ...standing.exceeded[0],
  exceeded: standing.exceeded,
});
export const dispatchBoundResult = (standing) => ({
  exitCode: 1,
  boundStop: boundStop(standing),
  dispatchBound: {
    role: standing.role,
    workOrder: standing.workOrder,
    phase: standing.phase,
    sessionKey: standing.sessionKey,
    startedAt: standing.startedAt,
  },
  output: dispatchBoundMessage(standing),
});

export function recordBoundStop(
  root,
  standing,
  source,
  at = new Date().toISOString(),
) {
  if (standing.state !== "exceeded" || !standing.sessionKey) return;
  const dir = directory(root);
  mkdirSync(dir, { recursive: true });
  appendFileSync(
    join(dir, `${standing.sessionKey}.jsonl`),
    `${JSON.stringify({
      at,
      workOrder: standing.workOrder,
      role: standing.role,
      phase: standing.phase,
      source,
      boundStop: boundStop(standing),
      dispatchStartedAt: standing.startedAt,
    })}\n`,
  );
}

/** The bound's admission where a command enforces it: the probe wrapper
 * before it starts its child, and a re-dispatch. It answers at the level of
 * the bound's stop in this root, as the hook does: past the bound it throws
 * at `refuse`, says what it found and lets the command go on at `advise`,
 * and says nothing at `off`. `options.advise` receives the advisory. At
 * `refuse`, what `options.continuation` returns for the standing lets the
 * command go on, and the standing carries it for the command to record. */
export function requireDispatchBound(root, options = {}) {
  const standing = dispatchStanding(root, options);
  if (standing.state === "exceeded") {
    const level = options.level ?? stopLevel(root, "dispatch-bound");
    if (level !== "refuse") {
      // Nothing is stopped, so no stop is recorded.
      if (level === "advise")
        (options.advise ?? ((line) => console.error(line)))(
          `DotLn advisory: ${stopAdvisory("dispatch-bound", dispatchBoundObservation(standing))}.`,
        );
      return standing;
    }
    const continuation = options.continuation?.(standing);
    if (continuation) return { ...standing, continuation };
    let recording = "";
    try {
      recordBoundStop(root, standing, options.source ?? "probe");
    } catch (error) {
      recording = ` Stop record unavailable: ${error.message}.`;
    }
    const error = new Error(
      stopRefusal(
        "dispatch-bound",
        dispatchBoundMessage(standing) + recording,
        { hook: true },
      ),
    );
    error.code = "DOTLN_DISPATCH_BOUND";
    error.standing = standing;
    throw error;
  }
  return standing;
}

/** Preserve the earliest dispatch in the unfinished attempt so a new thread
 * cannot replenish elapsed time or consumed complete runs. A dispatch whose
 * line names no order has no attempt to share: a planning pass starts at its
 * own session, so no other session's journal is its anchor. */
export function phaseDispatchAnchor(
  root,
  {
    workOrder,
    intent,
    phase,
    cutoff,
    phaseBoundary,
    events = /^WO-\d{3}$/u.test(workOrder ?? "")
      ? eventsForOrder(readControl(root), workOrder)
      : [],
  },
) {
  if (cutoff) {
    // The recorded request distinguishes events sharing a timestamp. Older
    // anchors without that request retain the timestamp-based boundary.
    const request = /^WO-\d{3}:(\w+):(\d+)$/u.exec(phaseBoundary ?? "");
    const index = request ? Number(request[2]) : -1;
    events =
      index >= 0 && events[index]?.type === request[1]
        ? events.slice(0, index + 1)
        : events.filter(
            (event) =>
              !event.recordedAt ||
              Date.parse(event.recordedAt) <= Date.parse(cutoff),
          );
  }
  intent ??=
    phase === "repairing"
      ? "resume: fix"
      : phase === "active"
        ? "resume: next"
        : phase === "verifying"
          ? "resume: verify"
          : "resume: final review";
  if (!dispatchNamesOrder(intent)) return undefined;
  const boundPhase =
    phase ??
    (intent === "resume: fix"
      ? "repairing"
      : intent === "resume: next"
        ? "active"
        : intent === "resume: verify"
          ? "verifying"
          : "final-review");
  const boundary = events.findLast(
    (event) =>
      event.type === "WorkOrderActivated" ||
      event.type === phaseCompletion[boundPhase],
  );
  return dispatchJournals(root)
    .filter(
      ({ journal }) =>
        journal.workOrder === workOrder &&
        journal.intent === intent &&
        (!phaseBoundary ||
          !journal.phaseBoundary ||
          journal.phaseBoundary === phaseBoundary) &&
        (!cutoff || Date.parse(journal.startedAt) <= Date.parse(cutoff)) &&
        (!boundary?.recordedAt ||
          Date.parse(journal.startedAt) >= Date.parse(boundary.recordedAt)),
    )
    .sort(
      (a, b) =>
        Date.parse(a.journal.startedAt) - Date.parse(b.journal.startedAt),
    )[0];
}

/** The sources of a journal row that holds a message of the operator's: each
 * host's prompt hook, and the phrase a Codex dispatch command journals. */
const PHRASE_SOURCES = new Set([...PROMPT_HOOKS, "codex-dispatch-phrase"]);
/** Whether a journal row holds the operator's sending of a lifecycle phrase:
 * the row names the phrase, or, where the kit that wrote it named none, its
 * digest is the bare phrase's. */
const holdsPhrase = (row, phrase) =>
  PHRASE_SOURCES.has(row.source) &&
  (row.phrase ?? (row.digest === keyOf(phrase) ? phrase : null)) === phrase;

/** The stop at a dispatch's bound that still waits for the operator: the
 * latest one journaled by a session of its phase since it began, unless an
 * acceptance of a metric it names was recorded since. */
function openStop(root, standing, anchor) {
  const stop = phaseJournalRows(root, anchor.journal, anchor.key)
    .flat()
    .filter(
      (row) =>
        row.boundStop &&
        row.workOrder === standing.workOrder &&
        row.phase === standing.phase &&
        Date.parse(row.at) >= Date.parse(standing.startedAt),
    )
    .sort((a, b) => Date.parse(a.at) - Date.parse(b.at))
    .at(-1);
  if (!stop) return null;
  const at = Date.parse(stop.at);
  const metrics = (stop.boundStop.exceeded ?? [stop.boundStop]).map(
    (row) => row.metric,
  );
  const answered = standing.acceptance?.some(
    (event) =>
      metrics.includes(event.metric) && Date.parse(event.recordedAt) >= at,
  );
  return answered ? null : { at, metrics };
}

/** What the operator's phrase continues: a dispatch whose stop still waits,
 * by one more base bound of each metric the stop names, where the session
 * that runs the command journaled the dispatch's own phrase after the stop.
 * A session a drive started holds the driver's phrase, which continues
 * nothing. Null where the stop stands. */
function phraseContinuation(root, standing, anchor, env = process.env) {
  const session = dispatchSession(env);
  if (!session || env.DOTLN_DRIVEN_WORKER) return null;
  const stop = openStop(root, standing, anchor);
  if (!stop) return null;
  const sessionKey = keyOf(session);
  // A message's own row follows the command it asks for, so it names the
  // moment the phrase came in, which a stop that command records follows.
  const phrase = readJournalRows(
    join(directory(root), `${sessionKey}.jsonl`),
  ).findLast(
    (row) =>
      holdsPhrase(row, anchor.journal.intent) &&
      Date.parse(row.phraseAt ?? row.recordedAt) > stop.at,
  );
  if (!phrase) return null;
  const base = effectiveDispatchLimits(
    readBudgets(root, { cutoff: standing.startedAt }),
    standing.role,
    standing.phase,
    [],
  );
  const value = {
    wallClockMs: standing.workedMs,
    completeRuns: standing.completeRuns,
  };
  const ceilings = stop.metrics
    .filter((metric) => Number.isFinite(base[metric]))
    .map((metric) => ({ metric, ceiling: value[metric] + base[metric] }));
  if (!ceilings.length) return null;
  const { recordedAt, digest } = phrase;
  return { phrase: { sessionKey, recordedAt, digest }, ceilings };
}

/** Whether a phase under way was stopped at its bound and waits for the
 * operator, so that its own dispatch command is one of its next actions. A
 * journal that cannot be read answers no: the bound names that itself. */
export function dispatchStopOpen(root, { workOrder, intent }) {
  try {
    if (stopLevel(root, "dispatch-bound") !== "refuse") return false;
    const events = dispatchEvents(root, workOrder);
    const anchor = phaseDispatchAnchor(root, { workOrder, intent, events });
    if (!anchor) return false;
    const standing = dispatchStanding(root, {
      journal: anchor.journal,
      sessionKey: anchor.key,
      events,
    });
    return (
      standing.state === "exceeded" && openStop(root, standing, anchor) !== null
    );
  } catch {
    return false;
  }
}

/** A new thread cannot erase an unfinished phase's original dispatch. A completed
 * repair starts a new attempt on its next failure rather than carrying debt
 * from an already completed attempt. Reads and completion never call this.
 * Past the bound it returns the standing with the `continuation` that the
 * operator's phrase gives, for the command to record, or refuses. */
export function requireRedispatchBound(root, { workOrder, intent, now } = {}) {
  const events = dispatchEvents(root, workOrder);
  const anchor = phaseDispatchAnchor(root, { workOrder, intent, events });
  if (anchor)
    return requireDispatchBound(root, {
      journal: anchor.journal,
      sessionKey: anchor.key,
      now,
      events,
      source: "redispatch",
      continuation: (standing) => phraseContinuation(root, standing, anchor),
    });
  return null;
}

/** Public intervention data carries measurements and lifecycle outcomes only;
 * operator capture text remains in intake. Missing later events stay unknown. */
export function dispatchBoundActivity(events, stops, role) {
  const roles = {
    active: "executor",
    "needs-fix": "executor",
    repairing: "executor",
    verifying: "verifier",
    "final-review": "reviewer",
  };
  const boundStops = stops.filter((stop) => !role || stop.role === role);
  const boundAcceptances = events
    .filter(
      (event) =>
        event.type === "DispatchBoundAccepted" &&
        event.metric !== "failedJudgments" &&
        (!role || roles[event.phase] === role),
    )
    .map(({ metric, ceiling, phase, recordedAt }) => ({
      metric,
      ceiling,
      phase,
      at: recordedAt,
    }));
  const afterStop = boundStops.map((stop) => {
    const next = events
      .filter(
        (event) =>
          event.workOrderId === stop.workOrder &&
          Date.parse(event.recordedAt) > Date.parse(stop.at),
      )
      .sort((a, b) => Date.parse(a.recordedAt) - Date.parse(b.recordedAt))[0];
    return {
      at: stop.at,
      metric: stop.metric,
      ...(stop.exceeded ? { exceeded: stop.exceeded } : {}),
      nextEvent: next?.type ?? null,
      delayMs: next ? Date.parse(next.recordedAt) - Date.parse(stop.at) : null,
    };
  });
  return {
    boundStops: { count: boundStops.length, stops: boundStops },
    boundAcceptances,
    afterStop,
  };
}

/** The current session's pending release-close dispatch, or null: the
 * operator's resume: release close phrase, which the prompt hook journals as
 * pending while main lacks the merged order's records (WO-258). Read from the
 * session's own state in the dispatch journal, so the close needs no built
 * runtime to find it. */
export function pendingReleaseClose(root, env = process.env) {
  const session = dispatchSession(env);
  if (!session) return null;
  const key = keyOf(session);
  const file = join(directory(root), `${key}.json`);
  let state;
  try {
    state = JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return null;
  }
  return state?.pendingReleaseClose &&
    typeof state.pendingReleaseClose === "object"
    ? { key, file, journal: join(directory(root), `${key}.jsonl`), state }
    : null;
}

// Replaces the session's state file whole, through an exclusive temporary
// file and a rename, as the hook writes it.
function rewriteSessionState(file, state) {
  const temporary = `${file}.${process.pid}.${randomUUID()}.tmp`;
  try {
    writeFileSync(temporary, JSON.stringify(state) + "\n", {
      mode: 0o600,
      flag: "wx",
    });
    renameSync(temporary, file);
  } finally {
    // The rename consumed it unless the write or the rename failed.
    if (existsSync(temporary)) unlinkSync(temporary);
  }
}

/** Consumes the session's pending release-close phrase once a publishing close
 * of the order its recorded dispatch names completes: the phrase stayed
 * pending only in case main had not yet received the merged order, and that
 * close was its own, so no later helper in the session records another
 * order's dispatch from it without a new phrase (WO-258-D028). Returns whether
 * a pending phrase was consumed. */
export function consumePendingReleaseClose(
  root,
  workOrderId,
  env = process.env,
) {
  const pending = pendingReleaseClose(root, env);
  if (!pending || pending.state.releaseCloseDispatch?.workOrder !== workOrderId)
    return false;
  const { pendingReleaseClose: consumed, ...state } = pending.state;
  rewriteSessionState(pending.file, state);
  appendFileSync(
    pending.journal,
    JSON.stringify({
      recordedAt: new Date().toISOString(),
      event: "PendingReleaseCloseConsumed",
      workOrder: workOrderId,
      dispatch: {
        action: "release-close",
        consumed: consumed.reason ?? "records-may-not-be-in-checkout",
      },
      source: "release-close-helper",
    }) + "\n",
    { mode: 0o600 },
  );
  return true;
}

/** Records a pending release-close dispatch once main holds the order's
 * records: the lifecycle's own `resume release-close` for the order, then the
 * session's recorded dispatch, which keys the helper's admission, and one
 * journal row saying it came from the pending phrase. A refusal records
 * nothing and leaves the pending row for the next attempt. */
export function recordPendingReleaseClose(root, pending, workOrderId) {
  const run = spawnSync(
    process.execPath,
    [
      join(root, "scripts/resume.mjs"),
      "release-close",
      "--work-order",
      workOrderId,
    ],
    {
      cwd: root,
      encoding: "utf8",
      timeout: 60_000,
      maxBuffer: 4 * 1024 * 1024,
    },
  );
  if (run.status !== 0)
    return {
      recorded: false,
      reason: `npm run resume -- release-close --work-order ${workOrderId} refused: ${String(
        run.stderr || run.stdout || run.error?.message || "no output",
      )
        .trim()
        .replace(/\s+/gu, " ")
        .slice(0, 400)}`,
    };
  const recordedAt = new Date().toISOString();
  const { pendingReleaseClose: _pending, ...state } = pending.state;
  rewriteSessionState(pending.file, {
    ...state,
    workOrder: workOrderId,
    releaseCloseDispatch: { workOrder: workOrderId, recordedAt },
    // The phrase bound its dispatch before main held the merged order; the
    // recorded dispatch belongs to that order, from the same start.
    ...(state.boundDispatch
      ? {
          boundDispatch: {
            ...state.boundDispatch,
            workOrder: workOrderId,
            phaseBoundary: `${workOrderId}:none:-1`,
          },
        }
      : {}),
  });
  appendFileSync(
    pending.journal,
    JSON.stringify({
      recordedAt,
      event: "ReleaseCloseDispatchRecorded",
      workOrder: workOrderId,
      dispatch: {
        action: "release-close",
        recorded: true,
        from: _pending.reason ?? "records-not-in-checkout",
      },
      source: "release-close-helper",
    }) + "\n",
    { mode: 0o600 },
  );
  return { recorded: true, recordedAt };
}
