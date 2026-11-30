import { spawnSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { checkoutRoots, loadConfig, stopLevel } from "./config.mjs";
import {
  stopAdvisory,
  stopRefusal,
} from "../../packages/skeleton/src/stops.mjs";
import {
  eventsForOrder,
  latestActivationAt,
  readControl,
} from "./control-store.mjs";
import {
  currentDrivenLimits,
  dispatchEvents,
  drivenSubagentLimits,
  dispatchPhase,
  effectiveDispatchLimits,
} from "./dispatch-bound.mjs";
import {
  attemptFinished,
  awaitingCloseStop,
  fetchMergedBases,
  driveRecordPath,
  driveOwnerPath,
  driveRecordRoot,
  linkedDriveOwner,
  readDriveRecord,
  refusalWithReason,
  routeFacts,
  routeOrder,
} from "./drive-route.mjs";
import {
  phaseRoots,
  resolveOrderWorktrees,
  runtimeOf,
} from "./order-worktrees.mjs";
import { readBudgets } from "./process-budget.mjs";
import { phaseWorkerNotes } from "./drive-prompts.mjs";
import { driveHost, launchRole } from "./drive-worker.mjs";
import { shellQuote } from "./git.mjs";
import { modelKeyNote, resolveLaunch } from "./worker-launch.mjs";
import {
  commandFailed,
  deadlineRefusal,
  phaseTimeLimit,
  processRunning,
} from "./drive-transport.mjs";
import { withoutAbsolutePaths } from "./drive-diagnostics.mjs";
import {
  hostStateRoot,
  taskLauncher,
  withHostLock,
} from "./host-resources.mjs";
import { operatorControl } from "../../packages/compiler/src/operator-control.mjs";

export { phaseTimeLimit } from "./drive-transport.mjs";

export function driveStatus(root, order) {
  const trees = resolveOrderWorktrees(root, order);
  const result = spawnSync(
    process.execPath,
    [
      join(trees.launchpad, "scripts/resume.mjs"),
      "status",
      "--json",
      "--work-order",
      order,
    ],
    {
      cwd: trees.cwd,
      env: { ...process.env, DOTLN_LAUNCHPAD: trees.launchpad },
      encoding: "utf8",
      maxBuffer: 8 * 1024 * 1024,
      timeout: 30000,
    },
  );
  if (result.status !== 0)
    throw new Error(
      `canonical status refused: ${result.stderr?.trim() || result.stdout?.trim() || result.error?.message || `ended by ${result.signal}`}`,
    );
  let value;
  try {
    value = JSON.parse(result.stdout);
  } catch {
    throw new Error("canonical status returned unreadable output");
  }
  if (value.workOrder !== order || !value.route)
    throw new Error("canonical status selected another order or lacks route");
  if (
    trees.launchpad === trees.main ||
    (trees.mainCheckedOut &&
      trees.primary === trees.main &&
      !existsSync(driveOwnerPath(trees.primary, order)))
  )
    return value;
  // The order supplies its canonical lifecycle and plan approval. The
  // driving kit observes the checkout and account it will actually use.
  const control = readControl(
    trees.launchpad,
    undefined,
    checkoutRoots(trees.launchpad),
  );
  const events = eventsForOrder(control, order);
  const state = control.orders.get(order)?.state;
  if (state?.phase === value.phase && events.length === value.route.eventCount)
    value.route = {
      ...routeOrder(
        { ...state, planFirst: value.planFirst },
        events,
        routeFacts(trees.launchpad, state, events, { trees }),
      ),
      eventCount: events.length,
    };
  return value;
}

// Operator controls belong to a session, so only a session's own status can
// read them; canonical status elsewhere stays a pure read of the log.
export async function controlledStatus(
  root,
  order,
  session = process.env.CODEX_THREAD_ID ?? process.env.CLAUDE_CODE_SESSION_ID,
) {
  const observed = driveStatus(root, order);
  const recovery = await operatorControl(
    { session_id: session, cwd: root },
    "Status",
  );
  if (!recovery) return observed;
  const mode = /^DotLn: operator-control (analysis|override);/.exec(
    recovery.systemMessage,
  )?.[1];
  return {
    ...observed,
    route: routeOrder(
      { phase: observed.phase },
      [],
      mode
        ? { operatorMode: mode }
        : {
            unavailable:
              "Operator-control state cannot be read; repair it before driving.",
          },
    ),
  };
}

const save = (file, value) => {
  mkdirSync(join(file, ".."), { recursive: true, mode: 0o700 });
  const temporary = `${file}.${randomUUID()}.tmp`;
  writeFileSync(temporary, JSON.stringify(value, null, 2) + "\n", {
    mode: 0o600,
    flag: "wx",
  });
  renameSync(temporary, file);
};
// Entry is a recorded reservation in every physical worktree. A shell's exit
// status can belong to a later command and cannot establish this fact.
export function nativePhaseEntry(host, roots, session, role, order) {
  const observations = roots.map(([checkout, runtime]) =>
    session
      ? host.phaseEntryReadback(checkout, runtime, session)
      : { entered: false, role: null, workOrder: null },
  );
  const entered = (row) =>
    row.entered && row.role === role && row.workOrder === order;
  const complete = observations.length > 0 && observations.every(entered);
  const missing = observations.filter((row) => !entered(row)).length;
  return {
    entry: { source: "native-phase-state", complete, roots: observations },
    ...(complete
      ? {}
      : {
          // The stop says what was seen: how many of the worktrees the phase
          // needs hold no entry, and where the rest of the account is.
          refused: `The native worker did not complete its recorded phase entry: ${
            observations.length
              ? `${missing} of the ${observations.length} worktree${observations.length === 1 ? "" : "s"} it needs hold${missing === 1 ? "s" : ""} no entry for this role and order`
              : "no worktree was named for it to enter"
          }. Its first command records the entry; node scripts/drive.mjs why ${order} says how the attempt ended.`,
        }),
  };
}
export async function phaseDefinition(
  launchpad,
  role,
  host = "claude",
  configRoot = launchpad,
) {
  driveHost(host);
  const { checkHarness, readBuildOverlay } = await import(
    pathToFileURL(join(launchpad, "scripts/lib/harness.mjs"))
  );
  checkHarness(launchpad, {
    runtimeRoot: launchpad,
    overlay: readBuildOverlay(launchpad),
  });
  const { contributorConfiguredProgram } = await import(
    pathToFileURL(
      join(launchpad, "packages/skeleton/dist/src/loadouts/contributor.js"),
    )
  );
  const { workerSpecification } = await import(
    pathToFileURL(join(launchpad, "packages/compiler/dist/src/harness.js"))
  );
  const { installedUnequippedRules } = await import(
    pathToFileURL(join(launchpad, "scripts/lib/build-overlay.mjs"))
  );
  const workers = contributorConfiguredProgram().workers;
  // What a phase runs on this host, from the launchpad's worker table: the
  // default worker, and the verifier worker for an independent
  // verification.
  const runs = (worker) =>
    resolveLaunch(configRoot, worker, { provider: host, flag: "the worker" });
  const phase = runs(role === "verifier" ? "verifier" : "default");
  const pin = ({ model, effort }) => ({ model, effort });
  const name = `dotln-${role}`;
  const selected =
    role === "router"
      ? {
          name,
          ...pin(phase),
          skills: ["dotln-router"],
          body: "Use the preloaded router skill. The entire input is the drive phrase. Do not read an order, diff, report or worker narrative.",
        }
      : workers.find((worker) => worker.name === name);
  const helper = workers.find((worker) => worker.name === "dotln-worker");
  if (!selected || !helper)
    throw new Error("Generated phase or review worker is missing");
  const adapt = (worker) => {
    const {
      name: ignored,
      skills,
      ...definition
    } = workerSpecification(worker, {
      unequippedRules: installedUnequippedRules(launchpad),
    });
    Object.assign(
      definition,
      pin(worker.name === name ? phase : runs("default")),
    );
    definition.prompt += skills
      .map(
        (skill) =>
          `\n${readFileSync(join(launchpad, `${host === "codex" ? ".agents" : ".claude"}/skills/${skill}/SKILL.md`), "utf8")}`,
      )
      .join("");
    if (worker.name !== "dotln-router")
      definition.prompt += phaseWorkerNotes(launchpad);
    return definition;
  };
  return {
    name,
    definition: adapt(selected),
    helpers: { [helper.name]: adapt(helper) },
    // Where the instance wrote the phase's model, or null where the kit's
    // list supplied it; a launch that fails names it.
    modelKey: phase.modelKey,
  };
}

/** What the drive saw when an attempt ended: whether its phase's completion
 * was recorded and where the order stood. It is kept on the attempt, so that
 * a later reader does not judge the attempt by where the order stands then.
 * An attempt that ended cleanly and completed has no use for its raw stream;
 * any other keeps it. */
export function settleAttempt(attempt, action, status) {
  if (!attempt) return;
  attempt.completed = attemptFinished(action, status);
  attempt.phaseAfter = status.phase ?? null;
  if (!attempt.retainedPending) return;
  delete attempt.retainedPending;
  if (!attempt.completed) return;
  for (const name of ["events", "stderr"])
    if (typeof attempt.retained?.[name] === "string")
      rmSync(attempt.retained[name], { force: true });
  attempt.retained = null;
}

// Injectable at the transport boundary: fixtures exercise the same route and
// incomplete-attempt logic without inventing live host observations.
export async function driveLoop({
  status,
  launch,
  saveRecord = () => {},
  record,
  stopAt,
  signal,
}) {
  for (;;) {
    if (signal?.aborted)
      return {
        ...record,
        stop: {
          reason: "dispatch-refused",
          next: "The owning router ended or cancelled this run; inspect its retained record before re-entry.",
        },
      };
    const before = await status();
    const route = before.route;
    if (stopAt && before.phase === stopAt)
      return {
        ...record,
        stop: {
          reason: "fixture-endpoint",
          next: "The declared live fixture ends at the passing final review.",
        },
      };
    if (!route.action) return { ...record, stop: route.stop };
    // The admitted host change covers release close alone (WO-247-D004).
    if (
      record.hostChange?.phase === "release-close" &&
      route.action !== "release-close"
    )
      return {
        ...record,
        stop: {
          reason: "dispatch-refused",
          next: `The admitted host change covers release close only, and this order now routes to ${route.action}; drive it on its recorded host, --host ${record.hostChange.from}.`,
        },
      };
    const result = await launch(route, before);
    const attempt = workerRan(result)
      ? { phase: before.phase, action: route.action, ...result }
      : null;
    if (attempt) record.attempts.push(attempt);
    // A cancelled drive settles nothing: the attempt keeps its stream and
    // loses the mark that says the stream waits on a judgment.
    if (signal?.aborted) {
      if (attempt) delete attempt.retainedPending;
      continue;
    }
    // A close the host declined is not retried: the drive stops naming the
    // attended command and, after a Codex decline, the one admitted host
    // change, and keeps the declined item with the reason the host gave. Any
    // other refusal stops as before. A worker can record its dispatch before
    // it is refused, and a stop stamped earlier than that log would read as
    // stale; an unreadable status must not cost the stop its report.
    const declinedClose = route.action === "release-close" && result.declined;
    if (declinedClose || result.refused) {
      let settled = before;
      try {
        settled = await status();
      } catch {}
      record.factsAt = settled.route.eventCount ?? record.factsAt;
      settleAttempt(attempt, route.action, settled);
      let stop;
      if (declinedClose) {
        record.awaitingClose = {
          host: record.host ?? null,
          at: new Date().toISOString(),
          declined: result.declined,
          retained: result.retained ?? null,
        };
        stop = awaitingCloseStop(record.workOrder, record.awaitingClose).stop;
      } else if (settled.route.stop?.reason === "held") {
        // The judge completed before the host declined a later call.
        // Its denial stays on the attempt and the recorded hold governs the next step.
        if (attemptFinished(route.action, settled))
          record.incomplete[route.action] = 0;
        stop = settled.route.stop;
      } else if (settled.route.stop?.reason === "awaiting-publish") {
        // The phase recorded its pass before the denied publish. Keep the
        // denial with the attempt and let status expose the publication stop.
        stop = settled.route.stop;
      } else {
        // The kit's own reason for a refused dispatch goes with the stop, so
        // its reader is told why and not only that.
        record.refused = refusalWithReason(
          result.refused,
          result.refusedReason,
        );
        if (result.refusedReason) record.refusedReason = result.refusedReason;
        stop = {
          reason: record.exhausted ? "budget-exhausted" : "dispatch-refused",
          next: record.refused,
        };
      }
      saveRecord(record);
      return { ...record, stop };
    }
    const after = await status();
    record.factsAt = after.route.eventCount ?? record.factsAt;
    settleAttempt(attempt, route.action, after);
    // A proposed plan is an intentional completed turn, not a failed attempt.
    if (!attemptFinished(route.action, after))
      record.incomplete[route.action] =
        (record.incomplete[route.action] ?? 0) + 1;
    else record.incomplete[route.action] = 0;
    saveRecord(record);
  }
}

const harnessHost = (launchpad) =>
  import(
    pathToFileURL(join(launchpad, "packages/skeleton/dist/src/harness-host.js"))
  );

const workerRan = (result) =>
  Boolean(result.startedAt) || Object.hasOwn(result, "exitCode");

/**
 * A Claude phase is a print-mode run. After such a run's last turn the host
 * waits for background work and, once it has waited ten minutes, stops the
 * background agents and workflows still running, unless this value of its
 * environment says otherwise; a background command the main conversation
 * started holds the run open by itself (the host's documentation: headless,
 * Background tasks at exit). A worker awaits reviewers it launched as agents
 * and a review can take longer than that, so the drive lifts the ceiling:
 * the phase's own time limit bounds the wait. A value the drive's own
 * environment sets is kept.
 */
export const BACKGROUND_WAIT_CEILING = "CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS";
export function backgroundWait(env = process.env) {
  const set = env[BACKGROUND_WAIT_CEILING];
  return set === undefined || set === ""
    ? {
        env: { [BACKGROUND_WAIT_CEILING]: "0" },
        record: { ceilingMs: 0, source: "drive" },
      }
    : {
        env: {},
        record: {
          ceilingMs: /^\d+$/.test(set) ? Number(set) : null,
          source: "environment",
        },
      };
}

/** The environment a phase worker starts with on `host`, and what it says
 * of the host's wait for background work: null on a host that has none. */
export function phaseEnvironment({
  contextEnv,
  launchpad,
  context,
  worker,
  host,
}) {
  const wait = host === "claude" ? backgroundWait(contextEnv) : null;
  return {
    env: {
      ...contextEnv,
      DOTLN_LAUNCHPAD: launchpad,
      DOTLN_DRIVEN_WORKER: context,
      ...(wait ? { CLAUDE_CODE_SESSION_ID: worker, ...wait.env } : {}),
    },
    backgroundWait: wait?.record ?? null,
  };
}

// A session's own identity must not reach the worker it starts.
export function workerEnvironment(env = process.env) {
  const clean = { ...env };
  for (const key of [
    "CODEX_THREAD_ID",
    "COPILOT_AGENT_SESSION_ID",
    "CLAUDECODE",
    "CLAUDE_CODE_SESSION_ID",
    "CLAUDE_SESSION_ID",
    "CLAUDE_EFFORT",
    "DOTLN_DRIVEN_WORKER",
  ])
    delete clean[key];
  return clean;
}

// Re-entry keeps its recorded host. The one admitted change is Codex to
// Claude for release close, while a close the Codex host declined is the
// order's current fact (WO-247-D004): the order still closed and the record
// stamped at the log canonical status reads, which the driver judges once as
// declineCurrent. The record names the change as hostChange with the
// activation it belongs to, and recordedDrive ends it with that activation.
const keptHostRefusal = (old, declineCurrent) =>
  new Error(
    declineCurrent && old.host === "claude"
      ? "Drive re-entry must keep its recorded host; a close the Claude host declined is attended in the launchpad's main checkout with resume: release close"
      : "Drive re-entry must keep its recorded host",
  );
export function admittedHostChange(
  old,
  workerHost,
  declineCurrent,
  activationAt,
) {
  if (!old?.host || old.host === workerHost) return null;
  if (old.host === "codex" && workerHost === "claude" && declineCurrent) {
    // The stamp is what ends the change later; a caller with none says so.
    if (activationAt === undefined)
      throw new Error(
        "an admitted host change needs the activation it belongs to; pass null when the log records none",
      );
    return {
      from: old.host,
      to: workerHost,
      phase: "release-close",
      cause: "awaiting-close",
      activation: activationAt,
      at: new Date().toISOString(),
    };
  }
  throw keptHostRefusal(old, declineCurrent);
}

// The record a re-entry builds on: a host change admitted for one
// activation's close ends with that activation. Under a later activation the
// order drives on the host recorded before the change, and the ended change
// is not carried. A change without an activation stamp is judged by the
// phase instead: it ends once the order is no longer closed, so no record can
// leave an order that neither host may drive.
export function recordedDrive(old, activationAt, phase) {
  const change = old?.hostChange;
  if (change?.phase !== "release-close") return old;
  const ended =
    change.activation == null
      ? phase !== "closed"
      : change.activation !== activationAt;
  if (!ended) return old;
  return {
    ...old,
    host: old.hostChange.from,
    hostChange: null,
    awaitingClose: null,
  };
}

// A worker recorded as running either still runs, so it must not gain a second
// writer, or died unobserved, which leaves its reservations for this drive.
async function recoverStaleWorker(old, trees) {
  if (!old?.worker?.running || !Number.isSafeInteger(old.worker.pid)) return;
  if (processRunning(old.worker.pid))
    throw new Error(
      "Drive worker is still running; resume its owning router instead of starting another writer.",
    );
  const harness = await harnessHost(trees.launchpad);
  for (const checkout of new Set([trees.main, trees.launchpad, trees.cwd]))
    harness.releasePhaseWriter(
      checkout,
      runtimeOf(checkout, trees),
      old.worker.sessionId ?? old.worker.id,
    );
  old.worker.running = false;
}

// A driven worker runs outside the gate, wrapper and journal that bound a role
// session, so its role's dispatch wall clock is also each attempt's watchdog.
// An operator's recorded acceptance reaches it through the same reader.
export function attemptTimeLimit(record, budgets, route, events, requested) {
  const { wallClockMs } = effectiveDispatchLimits(
    budgets,
    route.role,
    dispatchPhase({ role: route.role, intent: route.phrase }),
    events,
  );
  const configured = [record.limits.drivenPhaseTimeoutMs, wallClockMs].filter(
    (value) => value != null,
  );
  // An accepted ceiling can exceed what a timer can hold; it then just holds
  // for as long as a timer can.
  return phaseTimeLimit(
    configured.length ? Math.min(...configured, 2147483647) : null,
    requested,
    undefined,
  );
}

/** The limits a drive record carries, read from the launchpad's budgets once
 * per drive: the spawn cap and the descendant ceiling, the phase timeout and
 * the router's own token and dollar limits. The record stores exactly this,
 * so a reader proof that observes it observes the drive's own reads. */
export function driveLimits(budgets, events = []) {
  const { cap, ceiling } = drivenSubagentLimits(budgets, events);
  return {
    subagentCap: cap,
    drivenSessionCeiling: ceiling,
    drivenPhaseTimeoutMs: budgets?.drivenPhaseTimeoutMs ?? null,
    tokens: budgets?.dispatches.router.tokens ?? null,
    costUsd: budgets?.dispatches.router.costUsd ?? null,
    costScope: "phase-workers",
  };
}

// A new worker holds nothing yet, so any holder in its worktrees is another.
// A holder the process table proves exited, a zombie among them, is no
// conflict: the phase worker's entry reclaims its stale reservation with a
// record, so only a live or unknown holder stops the launch.
function writerConflict(harness, { record, trees }, route) {
  for (const [checkout, runtime] of phaseRoots(route, trees)) {
    const holder = harness.phaseWriterView(checkout, runtime);
    if (!holder.reserved || holder.alive === false) continue;
    const identities = [
      [
        "router",
        process.env.CLAUDE_CODE_SESSION_ID ?? process.env.CODEX_THREAD_ID,
      ],
      ["previous-phase", record.worker?.sessionId ?? record.worker?.id],
    ];
    return {
      checkout:
        checkout === trees.main
          ? "main"
          : checkout === trees.launchpad
            ? "order-launchpad"
            : "target",
      alive: holder.alive ?? "unknown",
      relation:
        identities.find(
          ([, id]) => id && harness.phaseActor(id) === holder.actorId,
        )?.[0] ?? "unmatched",
    };
  }
  return null;
}

// A configured limit the host cannot meter refuses rather than passes unknown.
export function unenforceableLimit(record, maxWorkerUsd) {
  if (record.limits.tokens !== null && record.routerUsage.totalTokens === null)
    return "A router token limit is configured but its host counter is unavailable, so the drive cannot enforce it. Clear dispatches.router.tokens in the budgets document, then drive again.";
  if (
    record.host === "codex" &&
    (record.limits.costUsd !== null || maxWorkerUsd !== undefined)
  )
    return "Codex CLI exposes no dollar counter or ceiling, so the drive cannot enforce a dollar limit. Clear dispatches.router.costUsd in the budgets document, then drive again.";
  if (
    record.limits.costUsd !== null &&
    record.attempts.some((row) => row.costUsd === null)
  )
    return "A worker's cost is unknown, so the remaining phase-worker dollar budget cannot be established. Router cost is outside this limit. Clear dispatches.router.costUsd in the budgets document, or drive on a host that reports cost, then drive again.";
  return null;
}

function dollarAllowance(record, maxWorkerUsd) {
  const remainingUsd =
    record.limits.costUsd === null
      ? null
      : Math.max(
          0,
          record.limits.costUsd -
            record.attempts.reduce((sum, row) => sum + (row.costUsd ?? 0), 0),
        );
  const dollarLimit =
    maxWorkerUsd === undefined
      ? remainingUsd
      : remainingUsd === null
        ? maxWorkerUsd
        : Math.min(maxWorkerUsd, remainingUsd);
  return { remainingUsd, dollarLimit };
}

/** The driver's admission of one phase worker against the drive's budget,
 * answered at the level of its stop in the launchpad. Returns nothing where
 * the worker may start, and `{ refused }` where it may not. */
export function admitWorker(drive, worker) {
  const {
    record,
    saveRecord,
    budget,
    trees,
    directory,
    session,
    cap,
    ceiling,
  } = drive;
  // The drive's budget answers at the level of its stop in the launchpad:
  // past it the phase is withheld at `refuse`; at `advise` it starts, the
  // use is counted and the drive says what it passed.
  const level = stopLevel(trees.main, "driven-budget");
  const admission = budget.admitSubagentTool(
    trees.launchpad,
    directory,
    { session_id: session, tool_use_id: worker, tool_name: "Agent" },
    true,
    {
      cap: ceiling,
      spawnerCap: cap,
      spawner: "router",
      enforce: level === "refuse",
    },
  );
  if (admission.refusal) {
    record.exhausted = true;
    saveRecord();
    return {
      refused: stopRefusal("driven-budget", admission.refusal, { hook: true }),
    };
  }
  if (admission.exceeded && level === "advise")
    console.error(
      `DotLn advisory: ${stopAdvisory("driven-budget", admission.exceeded)}.`,
    );
  // An unreadable counter is unknown, which is not the same as spent.
  if (admission.advisory && admission.usage.count === null)
    return { refused: admission.advisory };
  budget.linkSubagentResult(directory, {
    session_id: session,
    tool_use_id: worker,
    tool_response: { agentId: worker },
  });
  return undefined;
}

/** What the driver records of a running phase worker, and its judgment of
 * the admissions a worker reports after the fact. */
export function workerObservers(drive, { worker, route, context }) {
  const { record, saveRecord, budget, trees, directory, session } = drive;
  const observedChildren = new Set();
  const observedSpawners = new Map();
  return {
    observedChildren,
    onSpawn: (pid, clock) => {
      record.worker = {
        id: worker,
        pid,
        running: true,
        role: route.role,
        action: route.action,
        timeoutMs: clock.timeoutMs,
      };
      saveRecord();
    },
    onSession: (nativeSessionId) => {
      record.worker.sessionId = nativeSessionId;
      save(context, {
        ...JSON.parse(readFileSync(context, "utf8")),
        nativeSessionId,
      });
      saveRecord();
    },
    onCommand: (observation) => {
      record.worker.lastCommand = observation;
      if (commandFailed(observation))
        record.worker.commandFailures = [
          ...(record.worker.commandFailures ?? []),
          observation,
        ].slice(-16);
      saveRecord();
    },
    onSubagent: ({ id, sender, children }) => {
      // Codex reports completed admissions, not a pre-tool hook. Preserve
      // every observed child, then answer a bound they passed at its stop's
      // level: further work stops where it refuses, and where it advises
      // the drive says which limit this report took the count past.
      const spawned = observedSpawners.get(sender) ?? new Set();
      observedSpawners.set(sender, spawned);
      // The agent the report charges: the phase worker for its own session,
      // as its hooks and the kit's commands charge it, else the sender.
      const spawner = sender === record.worker.sessionId ? worker : sender;
      // A spawner's cap is judged on every use the shared counter charges
      // it, its launches through the kit's commands among them, and on the
      // children seen here where that counter cannot be read.
      const spawnerUses = () =>
        budget.subagentSpawnerUses(directory, session, spawner) ?? spawned.size;
      const spawnerBefore = spawnerUses();
      const totalBefore = budget.subagentUsage(
        trees.launchpad,
        directory,
        session,
      ).count;
      for (const child of children) {
        const invocation = `${worker}:${id}:${child}`;
        budget.admitSubagentTool(
          trees.launchpad,
          directory,
          {
            session_id: session,
            tool_use_id: invocation,
            tool_name: "Agent",
          },
          true,
          { cap: null, spawner },
        );
        budget.linkSubagentResult(directory, {
          session_id: session,
          tool_use_id: invocation,
          tool_response: { agentId: child },
        });
        observedChildren.add(child);
        spawned.add(child);
      }
      const spawnerAfter = spawnerUses();
      const total = budget.subagentUsage(
        trees.launchpad,
        directory,
        session,
      ).count;
      // Read now: an acceptance recorded since this worker began counts.
      const { cap, ceiling } = drive;
      const level = stopLevel(trees.main, "driven-budget");
      if (
        ((ceiling !== null && total > ceiling) ||
          (cap !== null && spawnerAfter > cap)) &&
        level === "refuse"
      ) {
        record.exhausted = true;
        saveRecord();
        return "Observed Codex admissions exceeded the declared role-text budget; further work stopped.";
      }
      // A budget that advises stops no work it has observed. It says so once
      // for each limit, on the report that first takes the count past it: a
      // count already past a limit, at the phase's admission or by an earlier
      // report or kit launch, was said then.
      if (level === "advise") {
        const passed = [
          cap !== null && spawnerBefore <= cap && spawnerAfter > cap
            ? `Codex reported a helper agent past the drive's cap of ${cap} uses for each agent that launches helpers: one agent of the phase has made ${spawnerAfter}, its launches through the kit's commands counted`
            : null,
          ceiling !== null &&
          totalBefore !== null &&
          totalBefore <= ceiling &&
          total !== null &&
          total > ceiling
            ? `Codex reported a helper agent past the drive's ceiling of ${ceiling} uses: ${total} are counted, the phase worker's own among them`
            : null,
        ].filter((reason) => reason !== null);
        for (const reason of passed)
          console.error(
            `DotLn advisory: ${stopAdvisory("driven-budget", reason)}.`,
          );
      }
      return undefined;
    },
  };
}

// Attach what the host and the drive can each say about a finished attempt.
function summarizeAttempt(drive, attempt) {
  const { record, budget, trees, directory, session, ceiling, workerHost } =
    drive;
  const { result, route, worker, definition, harness, observedChildren } =
    attempt;
  result.cwd =
    route.cwd === trees.cwd && trees.target
      ? "target-worktree"
      : route.action === "release-close"
        ? "main"
        : "order-worktree";
  result.workerId = worker;
  if (record.worker?.id === worker) record.worker.running = false;
  const observedBudget = budget.subagentUsage(
    trees.launchpad,
    directory,
    session,
  );
  record.budget = {
    ...observedBudget,
    cap: ceiling,
    remaining:
      ceiling === null || observedBudget.count === null
        ? null
        : Math.max(0, ceiling - observedBudget.count),
    source:
      workerHost === "codex"
        ? "native-stream-minimum-and-router-admissions"
        : "shared-hook-counter",
    ...(workerHost === "codex"
      ? { countKind: "minimum-observed", unknownRemainder: true }
      : {}),
  };
  if (workerHost === "claude") {
    result.hooks = harness.phaseSessionReadback(
      route.cwd,
      runtimeOf(route.cwd, trees),
      worker,
    );
    result.effort =
      result.hooks.effort.length === 1 ? result.hooks.effort[0] : null;
    result.effortSource = result.effort ? "hook-input" : "unknown";
    result.subagents = {
      ...result.hooks.subagents,
      source: "phase-local-hook-counter",
    };
  } else {
    result.hooks = { hookCalls: null, source: "codex-unhooked-role-text" };
    result.effort = null;
    result.effortSource = "not-exposed-by-native-json-stream";
    result.subagents = {
      count: observedChildren.size,
      countKind: "minimum-observed",
      unknownRemainder: true,
      source: "native-collab-events",
    };
  }
  result.selectedModel = definition.model;
  result.selectedEffort = definition.effort;
  result.host = workerHost;
}

async function launchAttempt(drive, route, before) {
  const { order, trees, record, saveRecord, workerHost, signal } = drive;
  const { directory, session, cap, ceiling } = drive;
  const timeoutMs = attemptTimeLimit(
    record,
    drive.budgets,
    route,
    dispatchEvents(trees.launchpad, order, checkoutRoots(trees.launchpad)),
    drive.requestedTimeoutMs,
  );
  const deadlineAt = process.env.DOTLN_DRIVE_DEADLINE_AT;
  const expired = () => {
    if (phaseTimeLimit(null, timeoutMs, deadlineAt) !== 0) return undefined;
    record.exhausted = true;
    saveRecord();
    return { ...deadlineRefusal };
  };
  let elapsed = expired();
  if (elapsed) return elapsed;
  const harness = await harnessHost(route.launchpad);
  // A successful native exit does not persist a resumable session, so every
  // attempt is a fresh worker given the same phrase.
  const worker = randomUUID();
  const conflict = writerConflict(harness, drive, route);
  if (conflict) {
    record.writerConflict = conflict;
    saveRecord();
    return {
      refused:
        "The worktree has another writer whose owner is live or of unknown liveness. Inspect it with node scripts/harness.mjs writer --show; the operator releases a live holder from an operator terminal with node scripts/harness.mjs writer --release --force, and one of unknown liveness with node scripts/harness.mjs writer --release.",
    };
  }
  const unenforceable = unenforceableLimit(record, drive.maxWorkerUsd);
  if (unenforceable) return { refused: unenforceable };
  elapsed = expired();
  if (elapsed) return elapsed;
  const { name, definition, helpers, modelKey } = await phaseDefinition(
    route.launchpad,
    route.role,
    workerHost,
    trees.main,
  );
  const context = join(directory, `${worker}.json`);
  save(context, {
    schemaVersion: 1,
    root: trees.launchpad,
    directory,
    session,
    worker,
    role: route.role,
    workOrder: order,
    cap,
    ceiling,
  });
  const definitions = join(directory, `${worker}.agents.json`);
  save(definitions, { [name]: definition, ...helpers });
  const { remainingUsd, dollarLimit } = dollarAllowance(
    record,
    drive.maxWorkerUsd,
  );
  if (dollarLimit === 0) {
    record.exhausted = true;
    saveRecord();
    return { refused: "declared phase-worker dollar budget exhausted" };
  }
  drive.onTransition({
    order,
    phase: before.phase,
    action: route.action,
    worker: record.attempts.length + 1,
    transport: record.transport,
  });
  const { observedChildren, ...observers } = workerObservers(drive, {
    worker,
    route,
    context,
  });
  const started = phaseEnvironment({
    contextEnv: drive.contextEnv,
    launchpad: route.launchpad,
    context,
    worker,
    host: workerHost,
  });
  try {
    const result = await launchRole({
      host: workerHost,
      launchpad: route.launchpad,
      role: route.role,
      order,
      definition,
      definitions,
      worker,
      dollarLimit,
      phrase: route.phrase,
      cwd: route.cwd,
      env: started.env,
      timeoutMs,
      deadlineAt,
      beforeLaunch: () => expired() ?? admitWorker(drive, worker),
      signal,
      // The raw stream of a phase that was declined, failed or ended without
      // recording its completion stays beside the record.
      capture: { directory, name: worker, keepUntilSettled: true },
      sandbox: drive.sandbox,
      ...observers,
    });
    if (result.cause === deadlineRefusal.cause) record.exhausted = true;
    if (result.refused && !workerRan(result)) {
      saveRecord();
      return result;
    }
    // A worker that started and failed may have been refused its model:
    // its failure says where the model was named. A refusal made before any
    // process started (a deadline, the cap) is not about the model.
    if (result.error && result.refused)
      result.refused += modelKeyNote(definition.model, modelKey);
    if (workerHost === "codex" && result.workerStarted !== false) {
      // The transport's refusal is the more specific: entry never replaces it.
      const { refused } = result;
      Object.assign(
        result,
        nativePhaseEntry(
          harness,
          phaseRoots(route, trees),
          result.sessionId,
          route.role,
          order,
        ),
        refused ? { refused } : {},
      );
    }
    summarizeAttempt(drive, {
      result,
      route,
      worker,
      definition,
      harness,
      observedChildren,
    });
    // The record says where the model came from: the configuration key, or
    // null where the compiled table supplied it.
    result.selectedModelKey = modelKey;
    if (started.backgroundWait) result.backgroundWait = started.backgroundWait;
    if (
      result.costUsd !== null &&
      remainingUsd !== null &&
      result.costUsd >= remainingUsd
    )
      record.exhausted = true;
    saveRecord();
    return result;
  } finally {
    const current = record.worker?.id === worker ? record.worker : null;
    const ended = !current || !processRunning(current.pid);
    if (current) current.running = !ended;
    // An unobserved end retains ownership for canonical recovery. Neither a
    // transport exception nor lost supervision is authority to free a writer.
    if (ended)
      for (const [checkout, runtime] of phaseRoots(route, trees))
        harness.releasePhaseWriter(
          checkout,
          runtime,
          current?.sessionId ?? worker,
        );
  }
}

// A fetch that failed cannot tell an unmerged order from an unseen merge.
export function awaitingMergeStop(stop, unreachable) {
  if (stop.reason !== "awaiting-merge" || !unreachable.length) return stop;
  const names = unreachable.map((row) => row.label).join(" and ");
  return {
    ...stop,
    next: `The ${names} remote could not be fetched, so a completed merge may not be visible yet. The drive record's fetchFailures holds the cause; repair it and type the same drive phrase again. Otherwise, ${stop.next}`,
  };
}

async function runDriveUnlocked(
  root,
  order,
  {
    stopAt,
    host: selectedHost,
    maxWorkerUsd,
    timeoutMs: requestedTimeoutMs,
    signal,
    runId,
    onTransition = (row) => console.log(JSON.stringify(row)),
  } = {},
) {
  const workerHost = driveHost(selectedHost);
  const trees = resolveOrderWorktrees(root, order);
  const recordRoot = driveRecordRoot(trees, order);
  const file = driveRecordPath(recordRoot, order);
  const previous = readDriveRecord(recordRoot, order);
  // A re-entry on another host is refused before any effect, unless the
  // record holds a decline or a host change that canonical status may admit.
  if (
    previous?.host &&
    previous.host !== workerHost &&
    !previous.awaitingClose &&
    !previous.hostChange
  )
    throw keptHostRefusal(previous, false);
  await recoverStaleWorker(previous, trees);
  // The election is read once per drive and reaches every phase launch.
  const sandbox = loadConfig(trees.main).drive.sandbox;
  const roots = checkoutRoots(trees.launchpad);
  const budgets = readBudgets(trees.launchpad, { roots });
  const accepted = dispatchEvents(trees.launchpad, order, roots);
  const session = previous?.session ?? randomUUID();
  const directory = join(dirname(file), order);
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const budget = await import(
    pathToFileURL(
      join(trees.launchpad, "packages/skeleton/dist/src/subagent-budget.js"),
    )
  );
  const initialized = budget.initializeSubagentCounter(directory, session);
  if (initialized) throw new Error(initialized);
  const initialStatus = driveStatus(root, order);
  // The activation is read where canonical status reads it, the order's own
  // launchpad; a target order's main may not hold the log yet.
  const activationAt = latestActivationAt(
    readControl(trees.launchpad, undefined, roots),
    order,
  );
  const old = recordedDrive(previous, activationAt, initialStatus.phase);
  // Facts describe the log they saw; a transition since has moved past them,
  // and a decline is current only while the order is still closed.
  const factsCurrent = old?.factsAt === initialStatus.route.eventCount;
  const declineCurrent =
    Boolean(old?.awaitingClose) &&
    factsCurrent &&
    initialStatus.phase === "closed";
  const hostChange = admittedHostChange(
    old,
    workerHost,
    declineCurrent,
    activationAt,
  );
  // A released order has nothing left to learn from either remote. The fetch
  // can take minutes and cannot be cancelled, so it says so before it starts.
  const fetchesBases =
    initialStatus.phase === "closed" &&
    initialStatus.route.stop?.reason !== "released";
  if (fetchesBases)
    onTransition({ order, phase: "closed", action: "fetch-bases" });
  const unreachable = fetchesBases ? fetchMergedBases(root, order) : [];
  const record = {
    schemaVersion: 1,
    workOrder: order,
    host: workerHost,
    transport: workerHost === "codex" ? "codex-cli-exec" : "claude-cli-print",
    session,
    runId,
    driverPid: process.pid,
    running: true,
    startedAt: old?.startedAt ?? new Date().toISOString(),
    attempts: old?.attempts ?? [],
    incomplete: factsCurrent ? old.incomplete : {},
    factsAt: initialStatus.route.eventCount,
    sandbox,
    limits: driveLimits(budgets, accepted),
    routerUsage: {
      totalTokens: null,
      costUsd: null,
      source: "host-router-counter-unavailable",
    },
    worker: old?.worker ?? null,
    refused: null,
    writerConflict: null,
    exhausted: false,
    // A declined close stays recorded while it is the order's current fact,
    // until the admitted host change takes the close; a same-host re-entry
    // stops at it again instead of retrying.
    awaitingClose: hostChange || !declineCurrent ? null : old.awaitingClose,
    hostChange: hostChange ?? old?.hostChange ?? null,
    attentionSince: initialStatus.route.eventCount ?? 0,
    // Causes stay in this ignored record: a remote's error can name its URL.
    ...(unreachable.length ? { fetchFailures: unreachable } : {}),
  };
  const saveRecord = () => save(file, record);
  const ownerFile = driveOwnerPath(trees.primary, order);
  if (recordRoot !== trees.primary)
    save(ownerFile, linkedDriveOwner(trees.primary, recordRoot, order));
  else if (existsSync(ownerFile)) rmSync(ownerFile);
  saveRecord();
  const latestLimits = () =>
    currentDrivenLimits(
      trees.launchpad,
      order,
      undefined,
      checkoutRoots(trees.launchpad),
    );
  const drive = {
    order,
    trees,
    budgets,
    record,
    saveRecord,
    budget,
    directory,
    session,
    // The two limits are read at each use, never once a drive: a cap the
    // operator accepts while the drive runs reaches the launches after it.
    get cap() {
      return latestLimits().cap;
    },
    get ceiling() {
      return latestLimits().ceiling;
    },
    workerHost,
    sandbox,
    signal,
    onTransition,
    maxWorkerUsd,
    requestedTimeoutMs,
    contextEnv: workerEnvironment(),
  };
  try {
    const result = await driveLoop({
      status: () => controlledStatus(root, order),
      launch: (route, before) => launchAttempt(drive, route, before),
      saveRecord,
      record,
      stopAt,
      signal,
    });
    record.stop = awaitingMergeStop(result.stop, unreachable);
    return record;
  } catch (error) {
    // A thrown failure still leaves its cause for the next reader of the
    // record. The stop's line is printed, so an absolute path in the message
    // is replaced there and the message as thrown is kept beside it.
    const next = withoutAbsolutePaths(error.message);
    record.stop = {
      reason: "dispatch-refused",
      next,
      ...(next === error.message ? {} : { thrown: error.message }),
    };
    throw error;
  } finally {
    record.running = false;
    saveRecord();
  }
}

// A fixture or interrupted owner requests cancellation through the retained
// run identity. It never signals a PID taken from an untrusted stale record.
export function requestDriveStop(root, order) {
  const recordRoot = driveRecordRoot(resolveOrderWorktrees(root, order), order);
  const record = readDriveRecord(recordRoot, order);
  if (record?.running && record.runId)
    save(`${driveRecordPath(recordRoot, order)}.stop`, { runId: record.runId });
  return record;
}

// The kernel lock survives concurrent entry and is released if the router dies.
// A still-running detached worker is separately checked by its retained record.
export async function runDrive(
  root,
  order,
  options = {},
  execute = runDriveUnlocked,
) {
  const trees = resolveOrderWorktrees(root, order);
  const name = `drive-${createHash("sha256").update(`${trees.primary}:${order}`).digest("hex")}`;
  // The lock's helper may compile on first use, which must not count against
  // the wait that decides another drive is already running.
  taskLauncher(hostStateRoot());
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1000);
  try {
    return await withHostLock(
      hostStateRoot(),
      name,
      async () => {
        clearTimeout(timer);
        const runId = randomUUID();
        const owner = Number(process.env.DOTLN_DRIVE_PARENT_PID);
        const lifetime = new AbortController();
        const cancel = () => lifetime.abort();
        const stopFile = `${driveRecordPath(driveRecordRoot(trees, order), order)}.stop`;
        const watch = setInterval(() => {
          if (Number.isSafeInteger(owner) && owner > 1) {
            try {
              process.kill(owner, 0);
            } catch (error) {
              if (error.code === "ESRCH") cancel();
            }
          }
          if (existsSync(stopFile)) {
            try {
              if (JSON.parse(readFileSync(stopFile, "utf8")).runId === runId)
                cancel();
            } catch {
              cancel();
            }
          }
        }, 250);
        process.once("SIGTERM", cancel);
        process.once("SIGINT", cancel);
        options.signal?.addEventListener("abort", cancel, { once: true });
        if (options.signal?.aborted) cancel();
        try {
          return await execute(root, order, {
            ...options,
            runId,
            signal: lifetime.signal,
          });
        } catch (error) {
          options.onFailure?.();
          throw error;
        } finally {
          clearInterval(watch);
          process.removeListener("SIGTERM", cancel);
          process.removeListener("SIGINT", cancel);
          options.signal?.removeEventListener("abort", cancel);
        }
      },
      { signal: controller.signal },
    );
  } catch (error) {
    if (!controller.signal.aborted) throw error;
    throw new Error(
      `Another drive of ${order} is already running in this launchpad; wait for it or read node scripts/drive.mjs status ${order}.`,
    );
  } finally {
    clearTimeout(timer);
  }
}
