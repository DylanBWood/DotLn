import { createHash } from "node:crypto";
import {
  appendFileSync,
  closeSync,
  existsSync,
  fstatSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  readSync,
  readdirSync,
  type Stats,
} from "node:fs";
import { join } from "node:path";
import { readJournalRows } from "./dispatch-journal.mjs";
import { readGateChecks, readGateChecksSince } from "./gate-evidence.mjs";
import { sessionTranscript, usageSessionKey } from "./usage-observation.mjs";

type Row = Record<string, any>;
export interface ObservationScope {
  sessionKey: string;
  workOrder: string | null;
  phase: string;
  startedAt?: string;
  gatesSince?: string;
  usageKey?: string;
}
const digest = (value: string) =>
  createHash("sha256").update(value).digest("hex");
const directory = (root: string) => join(root, "docs/control/local/harness");
const journalPath = (root: string, scope: ObservationScope) => {
  if (!/^[a-f0-9]{64}$/.test(scope.sessionKey))
    throw new Error("Invalid observation session");
  return join(directory(root), `${scope.sessionKey}.jsonl`);
};
const rows = (path: string): Row[] => readJournalRows(path);
export const journalRows = (root: string, scope: ObservationScope) =>
  rows(journalPath(root, scope));
export function appendObservation(
  root: string,
  scope: ObservationScope,
  row: Row,
  now = new Date().toISOString(),
) {
  const path = journalPath(root, scope);
  mkdirSync(directory(root), { recursive: true, mode: 0o700 });
  if (
    existsSync(path) &&
    (!lstatSync(path).isFile() || lstatSync(path).isSymbolicLink())
  )
    throw new Error("Observation journal is not a regular file");
  appendFileSync(
    path,
    `${JSON.stringify({ ...row, workOrder: scope.workOrder, phase: scope.phase, recordedAt: now })}\n`,
    { mode: 0o600 },
  );
}

// Names are recognized only when stated, never inferred from tone or meaning.
export function namedJudgmentUnits(text: string): string[] {
  return [
    ["never-guess", /\b(?:never guess|never-guess|no guessing|no-guessing)\b/i],
    [
      "correctness-over-sycophancy",
      /\b(?:correctness-over-sycophancy|accuracy over sycophancy)\b/i,
    ],
    ["anti-oscillation", /\banti-oscillation\b/i],
    [
      "fail-conservative-correction",
      /\b(?:fail-conservative-correction|over-literal|malicious compliance)\b/i,
    ],
  ]
    .filter(([, pattern]) => (pattern as RegExp).test(text))
    .map(([unit]) => unit as string);
}

export { correctionCounts } from "./correction-observation.mjs";

const terminalStates = new Set(["completed", "failed", "stopped", "killed"]);
const taskInScope = (row: Row, scope: ObservationScope) =>
  row.workOrder === scope.workOrder &&
  row.phase === scope.phase &&
  (!scope.startedAt || row.recordedAt >= scope.startedAt);

/** The key a background task is journaled under: a digest of the host's
 * identifier, never the identifier. */
export const backgroundTaskKey = (id: string) => digest(id);
/** Whether a state the host or the journal gives a task is a finished one. */
export const terminalTaskState = (state: unknown) =>
  terminalStates.has(state as string);
/** The task a host's notification names ahead of its summary, and its
 * status. The key is the one its tool-use id's dispatch was journaled under,
 * where `invoked` holds it, and its task id's own otherwise. The transcript's
 * fold and the prompt hook's attribution both read a notice here. */
export function taskNotice(
  notice: string,
  invoked: (invocationKey: string) => string | undefined,
): { key: string | undefined; status: string | undefined } {
  const metadata = notice.split("<summary>", 1)[0]!;
  const named = (tag: string) =>
    new RegExp(`<${tag}>([^<>]+)</${tag}>`).exec(metadata)?.[1];
  const id = named("task-id");
  const invocation = named("tool-use-id");
  return {
    key:
      (invocation ? invoked(digest(invocation)) : undefined) ??
      (id ? backgroundTaskKey(id) : undefined),
    status: named("status"),
  };
}
/** Which of one task's observations are of its current turn: every one, or
 * for a worker resumed by message, those of the turn its latest message
 * began. A notice names the call whose turn it ends, so it is placed by that
 * call; an observation that names none is placed by its time. */
const currentTurn = (task: readonly Row[]) => {
  const resumed = task
    .filter((observation) => observation.resumed)
    .sort((a, b) => Date.parse(a.dispatchedAt) - Date.parse(b.dispatchedAt))
    .at(-1);
  return (observation: Row): boolean =>
    !resumed ||
    observation.invocationKey === resumed.invocationKey ||
    (observation.turn
      ? observation.turn === resumed.invocationKey
      : !(
          Date.parse(observation.observedAt) < Date.parse(resumed.dispatchedAt)
        ));
};
/** Whether a journal's rows hold the dispatch of the task under `key` and no
 * end of its current turn observed before `before`, a time in milliseconds.
 * An end whose time cannot be read counts as an earlier one. */
export function taskOpenBefore(
  rows: readonly Row[],
  key: string,
  before: number,
): boolean {
  const task = rows.flatMap((row) =>
    row.backgroundTask?.key === key ? [row.backgroundTask] : [],
  );
  return (
    task.some((observation) => observation.dispatchedAt) &&
    !task
      .filter(currentTurn(task))
      .some(
        (observation) =>
          terminalTaskState(observation.state) &&
          !(Date.parse(observation.observedAt) >= before),
      )
  );
}

// Positive tool metadata projection: no prompts, results or native task IDs.
// `agentId` is the worker whose call started the task, kept as a digest so a
// stopping worker's own tasks can be told from the session's.
export function observeBackgroundTool(
  tool: string,
  input: Row,
  output: Row,
  at: string,
  invocationId?: string,
  agentId?: string,
): Row | null {
  const task = output.task ?? output;
  // A message to a finished worker resumes it, and the host answers with the
  // worker's id; a message to a running one only waits for it.
  const resumed =
    tool === "SendMessage" && typeof output.resumedAgentId === "string";
  const id =
    (resumed ? output.resumedAgentId : undefined) ??
    task.backgroundTaskId ??
    task.agentId ??
    task.agent_id ??
    task.task_id ??
    task.task_name ??
    input.task_id ??
    input.agent_id ??
    input.id;
  if (typeof id !== "string") return null;
  const dispatch =
    resumed || ["Agent", "Task", "spawn_agent", "Bash"].includes(tool);
  if (
    dispatch &&
    !(
      resumed ||
      input.run_in_background === true ||
      output.isAsync === true ||
      (tool === "Bash" && typeof task.backgroundTaskId === "string") ||
      tool === "spawn_agent"
    )
  )
    return null;
  if (
    !dispatch &&
    !["TaskOutput", "TaskStop", "wait_agent", "close_agent"].includes(tool)
  )
    return null;
  const status = task.status;
  const state =
    output.is_error === true || output.error
      ? "unknown"
      : terminalStates.has(status) || ["running", "pending"].includes(status)
        ? status
        : tool === "TaskStop" &&
            status === undefined &&
            typeof task.task_id === "string"
          ? "stopped"
          : dispatch
            ? "dispatched"
            : "unknown";
  return {
    backgroundTask: {
      key: digest(id),
      ...(invocationId ? { invocationKey: digest(invocationId) } : {}),
      ...(tool === "spawn_agent" ? { reusable: true } : {}),
      ...(resumed ? { resumed: true } : {}),
      state,
      ...(dispatch ? { dispatchedAt: at } : {}),
      ...(dispatch && agentId ? { startedBy: digest(agentId) } : {}),
      observedAt: at,
    },
  };
}

export function observedFacts(
  root: string,
  scope: ObservationScope,
  now = new Date().toISOString(),
) {
  const journal = journalRows(root, scope);
  const observations = new Map<string, Row[]>();
  for (const row of journal) {
    const task = row.backgroundTask;
    if (!taskInScope(row, scope) || !task || typeof task.key !== "string")
      continue;
    observations.set(task.key, [...(observations.get(task.key) ?? []), task]);
  }
  const tasks = new Map<string, Row>();
  for (const task of [...observations.values()].flatMap((all) =>
    all.filter(currentTurn(all)),
  )) {
    const previous = tasks.get(task.key);
    // Transcript reconstruction can append older observations after live hooks.
    // Ordinary tasks keep their earliest terminal evidence. Reusable agents
    // can receive another turn, so their latest explicit metadata wins.
    const terminal = terminalStates.has(task.state);
    const previousTerminal = previous && terminalStates.has(previous.state);
    const keepPrevious =
      previous &&
      (task.reusable || previous.reusable
        ? previous.observedAt > task.observedAt
        : previousTerminal
          ? !terminal || previous.observedAt <= task.observedAt
          : !terminal && previous.observedAt > task.observedAt);
    const selected = keepPrevious
      ? { ...task, ...previous }
      : { ...previous, ...task };
    const dispatchedAt = [previous?.dispatchedAt, task.dispatchedAt]
      .filter((at) => Number.isFinite(Date.parse(at)))
      .sort()[0];
    tasks.set(task.key, {
      ...selected,
      ...(dispatchedAt ? { dispatchedAt } : {}),
    });
  }
  const usageRows = rows(join(root, "docs/control/local/process/usage.jsonl"));
  const usage = usageRows
    .filter(
      (row) =>
        row.sessionKey === (scope.usageKey ?? scope.sessionKey) &&
        row.workOrder === scope.workOrder &&
        (!scope.startedAt || row.startedAt === scope.startedAt),
    )
    .at(-1);
  const gateRows = scope.gatesSince
    ? readGateChecksSince(root, scope.gatesSince)
    : readGateChecks(root);
  const since = scope.gatesSince ?? scope.startedAt;
  const gates = gateRows.filter(
    (row: Row) =>
      row.workOrder === scope.workOrder && (!since || row.recordedAt >= since),
  );
  const labelled = [...tasks.values()].map((task, index): Row => ({
    ...task,
    label: `task ${index + 1}`,
    elapsedMs: Number.isFinite(Date.parse(task.dispatchedAt))
      ? Date.parse(terminalStates.has(task.state) ? task.observedAt : now) -
        Date.parse(task.dispatchedAt)
      : null,
  }));
  // A worker's last stop, where it left tasks running: its own, by the call
  // that started each, or tasks nobody's call is on record for. A task a
  // later observation shows finished is no longer listed.
  const lastStops = new Map<string, Row>();
  for (const row of journal) {
    const stop = row.workerStop;
    if (!taskInScope(row, scope) || typeof stop?.agent !== "string") continue;
    lastStops.set(stop.agent, { ...stop, at: row.recordedAt });
  }
  const workerStops = [...lastStops.values()].flatMap((stop): Row[] => {
    const running = (Array.isArray(stop.tasks) ? stop.tasks : []).filter(
      (task: Row) =>
        task.owner !== "other" &&
        !terminalStates.has(tasks.get(task.key)?.state),
    );
    return running.length
      ? [
          {
            agent: stop.agent,
            agentType: stop.agentType,
            at: stop.at,
            refused: stop.refused === true,
            reentry: stop.reentry === true,
            tasks: running.map((task: Row) => ({
              type: task.type,
              owner: task.owner,
              label:
                labelled.find((known) => known.key === task.key)?.label ?? null,
            })),
          },
        ]
      : [];
  });
  return {
    now,
    tasks: labelled,
    workerStops,
    gates,
    usage: usage?.observation ?? null,
  };
}
export function renderObservedFacts(facts: ReturnType<typeof observedFacts>) {
  const value = (n: unknown, cause: string) =>
    typeof n === "number" && Number.isFinite(n)
      ? String(n)
      : `unknown (${cause})`;
  return [
    `Observed facts at ${facts.now} (session journal and gate rows):`,
    ...(facts.tasks.length
      ? facts.tasks.map(
          (task) =>
            `${task.label}: dispatched ${task.dispatchedAt ?? "unknown (dispatch-unavailable)"}; last observed state ${task.state}; elapsed ${terminalStates.has(task.state) ? "to terminal observation" : "since dispatch"} ${value(task.elapsedMs, "dispatch-unavailable")} ms; state observed ${task.observedAt}.`,
        )
      : ["Background tasks: unknown (no-session-task-observation)."]),
    ...facts.workerStops.map((stop) => {
      const named = (owner: string) =>
        stop.tasks
          .filter((task: Row) => task.owner === owner)
          .map((task: Row) => `${task.label ?? "a task"} (${task.type})`);
      const [own, unknown] = [named("worker"), named("unknown")];
      return `Worker ${stop.agentType} ${stop.agent.slice(0, 8)} stopped at ${stop.at}${own.length ? ` with ${own.length} background ${own.length === 1 ? "task" : "tasks"} of its own still running: ${own.join(", ")}` : ""}${unknown.length ? `${own.length ? "; and" : ""} while ${unknown.length} running ${unknown.length === 1 ? "task" : "tasks"} could not be attributed: ${unknown.join(", ")}` : ""}. Its claim to have stopped them is not this observation; stop each with the host's task-stop tool.`;
    }),
    ...(facts.gates.length
      ? facts.gates.map(
          (gate) =>
            `Gate ${gate.checkId}: ${value(gate.durationMs, "gate-duration-unavailable")} ms; recorded ${gate.recordedAt}.`,
        )
      : ["Gate durations: unknown (no-session-gate-row)."]),
    `Usage: ${["inputTokens", "cachedInputTokens", "cacheWriteInputTokens", "outputTokens", "reasoningOutputTokens", "totalTokens", "costUsd"].map((key) => `${key} ${value(facts.usage?.usage?.[key], "counter-unavailable")}`).join("; ")}; source ${facts.usage?.source ?? "unavailable"}; scope ${facts.usage?.scope ?? "unknown"}; cutoff ${facts.usage?.observedAt ?? "unknown (usage-unavailable)"}.`,
  ].join("\n");
}

/** What a day may use, as the instance's budgets declare it. */
export interface DailyFigure {
  tokens?: number | null;
  usd?: number | null;
}
/** What the day has used, by the usage report's reading. */
export interface DailyUse {
  day: string;
  totalTokens: number;
  partial: boolean;
  estimateUsd: number | null;
  /** What the sessions that have an estimate come to: the least the day
   * cost where the whole estimate is unknown. */
  pricedUsd?: number;
  unpriced: readonly string[];
  unattested: boolean;
}
/** The line a prompt's facts carry where the instance declares what a day may
 * use: the day's use so far and the figure, in tokens, in dollars at the
 * instance's declared prices, or both. Where a dollar figure meets a day
 * whose sessions ran a model with no declared price, attest no model or hold
 * no count, the estimate reads `unknown` beside the day's tokens, with what
 * the priced sessions alone come to where that is known. At or above a
 * figure, by the estimate or by that least amount, the line says that the
 * figure is reached. It informs the operator: no role ends a turn for it. */
export function renderDailyUse(figure: DailyFigure, use: DailyUse): string {
  const tokens = `${use.partial ? "at least " : ""}${use.totalTokens} tokens${use.partial ? " (an observation of the day holds no count)" : ""}`;
  const dollars = (amount: number) => `$${amount.toFixed(2)}`;
  const parts: string[] = [];
  let reached = false;
  if (typeof figure.tokens === "number") {
    parts.push(`${tokens} of a daily figure of ${figure.tokens} tokens`);
    reached ||= use.totalTokens >= figure.tokens;
  }
  if (typeof figure.usd === "number") {
    const said = typeof figure.tokens === "number" ? "" : `${tokens}, `;
    if (use.estimateUsd === null) {
      const causes = [
        ...(use.unpriced.length
          ? [`no price declared for ${use.unpriced.join(", ")}`]
          : []),
        ...(use.unattested ? ["a session of the day attests no model"] : []),
        ...(use.partial ? ["an observation of the day holds no count"] : []),
      ];
      const least = use.pricedUsd ?? 0;
      parts.push(
        `${said}estimate unknown (${causes.join("; ") || "no estimate available"})${least > 0 ? `, at least ${dollars(least)} for the sessions that have one,` : ""} against a daily figure of ${dollars(figure.usd)}`,
      );
      reached ||= least >= figure.usd;
    } else {
      parts.push(
        `${said}an estimated ${dollars(use.estimateUsd)} of a daily figure of ${dollars(figure.usd)}`,
      );
      reached ||= use.estimateUsd >= figure.usd;
    }
  }
  return `Day's use (${use.day}, local calendar day): ${parts.join("; ")}.${reached ? " The daily figure is reached. It is stated for the operator and ends no turn: go on with the order." : ""}`;
}

function prose(text: string) {
  let fence = "";
  return text
    .split("\n")
    .map((line) => {
      const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
      if (marker) {
        if (!fence) fence = marker;
        else if (marker[0] === fence[0] && marker.length >= fence.length)
          fence = "";
        return "";
      }
      if (fence || /^\s*>/.test(line)) return "";
      return line.replace(
        /`[^`]*`|"[^"\n]*"|“[^”\n]*”|(?<!\w)'[^'\n]*'(?!\w)|‘[^’\n]*’/g,
        "",
      );
    })
    .join("\n");
}
export function scanHedges(
  text: string,
  facts: ReturnType<typeof observedFacts>,
) {
  const clauses = prose(text)
    .replace(/,\s*(probably|I think)\s*(?=[.;!?\n]|$)/gi, " $1")
    .split(/(?<!\d)[.;!?]|[.;!?](?!\d)|\n|,(?!\d)/i);
  return clauses.flatMap((phrase) => {
    const markers = [
      ...phrase.matchAll(
        /\b(?:roughly|about|approximately|around|probably|I think|should be)\b|~/gi,
      ),
    ];
    return markers.flatMap((marker, index) => {
      const part = phrase.slice(
        index === 0 ? 0 : marker.index,
        markers[index + 1]?.index,
      );
      const afterMarker = part.slice(
        part.indexOf(marker[0]) + marker[0].length,
      );
      // A number inside a dotted version or identifier, such as 2.1.312, is
      // not a quantity.
      const number =
        /(?<![\w.])\d+(?:,\d{3})*(?:\.\d+)?(?!\.\d)(?::\d{2})?\s*(?:milliseconds?|ms|seconds?|secs?|minutes?|mins?|hours?|tokens?|USD|dollars?)?\b/i;
      const quantity =
        number.exec(afterMarker) ??
        /\b(?:a|one|two|three|four|five|six|seven|eight|nine|ten)?\s*(?:milliseconds?|seconds?|minutes?|hours?)\b/i.exec(
          afterMarker,
        ) ??
        number.exec(part);
      if (!quantity) return [];
      let observed: string | number = "unmeasured";
      let source = "quantity-unresolved";
      const duration =
        /\b(?:milliseconds?|ms|seconds?|secs?|minutes?|mins?|hours?)\b/i.test(
          quantity[0],
        );
      const clock = /\d{1,2}:\d{2}/.test(quantity[0]);
      const dispatchClaim = /\bdispatch(?:ed)?\b/i.test(part);
      if (
        (clock && dispatchClaim) ||
        (duration &&
          ((dispatchClaim && /\b(?:ago|since|elapsed)\b/i.test(part)) ||
            /^(?:roughly|about|approximately|around|probably|I think|should be|~)\s+(?:\d+(?:\.\d+)?|a|one|two|three|four|five|six|seven|eight|nine|ten)\s*(?:milliseconds?|ms|seconds?|secs?|minutes?|mins?|hours?)\s+ago\s*$/i.test(
              part.trim(),
            )))
      ) {
        const numbered = /\btask\s+(\d+)\b/i.exec(part);
        const task = numbered
          ? facts.tasks[Number(numbered[1]) - 1]
          : facts.tasks.length === 1
            ? facts.tasks[0]
            : undefined;
        const age = Date.parse(facts.now) - Date.parse(task?.dispatchedAt);
        if (task && Number.isFinite(age)) {
          observed = clock
            ? task.dispatchedAt
            : `${age} ms since ${task.dispatchedAt}`;
          source = "session-task-dispatch";
        }
      } else if (
        duration &&
        /\bgate\b/i.test(part) &&
        /\b(?:took|duration|ran|lasted)\b/i.test(part) &&
        !/\b(?:ago|since)\b/i.test(part)
      ) {
        // Suppress a short identity only at occurrences inside a longer
        // identity. A separate mention remains ambiguous, and an unknown
        // command suffix never borrows the shorter command's duration.
        const gates = facts.gates.filter(
          (gate) => typeof gate.checkId === "string" && gate.checkId.length > 0,
        );
        const occurrences = gates.flatMap((gate) => {
          const found = [];
          for (let start = part.indexOf(gate.checkId); start !== -1;) {
            found.push({ gate, start, end: start + gate.checkId.length });
            start = part.indexOf(gate.checkId, start + 1);
          }
          return found;
        });
        const matching = gates.filter((gate) =>
          occurrences.some(
            (own) =>
              own.gate === gate &&
              !/[\w-]$/.test(part.slice(0, own.start)) &&
              !/^(?:\s+-(?:\s|[\w-]|$)|[\w-])/.test(part.slice(own.end)) &&
              !occurrences.some(
                (other) =>
                  other.gate.checkId !== gate.checkId &&
                  other.start <= own.start &&
                  other.end >= own.end,
              ),
          ),
        );
        if (
          matching.length === 1 &&
          Number.isFinite(matching[0]?.durationMs) &&
          matching[0]!.durationMs >= 0
        ) {
          observed = `${matching[0]!.durationMs} ms`;
          source = "gate-row";
        }
      } else if (
        /\b(?:current time|time now|clock|it is)\b/i.test(part) &&
        clock &&
        Number.isFinite(Date.parse(facts.now))
      ) {
        observed = facts.now;
        source = "boundary-clock";
      } else if (
        /\b(?:session|dispatch|usage)\b/i.test(part) &&
        /\b(?:cost|spent)\b/i.test(part) &&
        /\b(?:USD|dollars?)\b|\$/.test(part) &&
        Number.isFinite(facts.usage?.usage?.costUsd)
      ) {
        observed = `${facts.usage!.usage.costUsd} USD`;
        source = facts.usage!.source;
      } else if (/\btokens?\b/i.test(part)) {
        const key = /\bcache[- ]write\b/i.test(part)
          ? "cacheWriteInputTokens"
          : /\bcached\b/i.test(part)
            ? "cachedInputTokens"
            : /\breasoning\b/i.test(part)
              ? "reasoningOutputTokens"
              : /\binput\b/i.test(part)
                ? "inputTokens"
                : /\boutput\b/i.test(part)
                  ? "outputTokens"
                  : "totalTokens";
        if (Number.isFinite(facts.usage?.usage?.[key])) {
          observed = facts.usage!.usage[key];
          source = facts.usage!.source;
        }
      }
      return [
        {
          phrase: part.trim(),
          quantity: quantity[0].trim(),
          marker: marker[0],
          observed,
          source,
          units: namedJudgmentUnits(part),
        },
      ];
    });
  });
}

interface TranscriptInspection {
  /** Byte position from which even a large record must be judged. */
  from: (file: Stats) => number;
  /** Inspect only an appended interval, retaining no transcript history. */
  scanFrom?: number;
  /** Starts with the whole row that scanFrom cuts through. */
  wholeRows?: boolean;
  row: (row: Row, position: number, terminated: boolean, end: number) => void;
  /** Reports an unreadable row, partial where scanFrom or the end cuts it. */
  unreadable: (position: number, partial?: boolean) => void;
}

function rowStart(fd: number, position: number): number {
  const buffer = Buffer.alloc(65536);
  let end = position;
  while (end > 0) {
    const from = Math.max(0, end - buffer.length);
    const length = readSync(fd, buffer, 0, end - from, from);
    const newline = buffer.subarray(0, length).lastIndexOf(10);
    if (newline >= 0) return from + newline + 1;
    end = from;
  }
  return 0;
}

// Ordinary consumers retain only bounded message rows. A prompt judging an
// interval inspects larger records in that interval one at a time. Their
// payloads never enter the retained message array.
export function transcriptMessages(
  path: string,
  inspection?: TranscriptInspection,
): Row[] {
  if (!lstatSync(path).isFile())
    throw new Error("Transcript is not a regular file");
  const fd = openSync(path, "r");
  try {
    const file = fstatSync(fd);
    const largeFrom = inspection?.from(file) ?? Infinity;
    const size = file.size;
    const buffer = Buffer.alloc(65536);
    const result: Row[] = [];
    const scanFrom = inspection?.scanFrom ?? 0;
    let position = scanFrom;
    if (
      position &&
      (readSync(fd, buffer, 0, 1, position - 1) !== 1 || buffer[0] !== 10)
    ) {
      if (!inspection?.wholeRows)
        throw new Error(
          "Transcript interval does not start at a record boundary",
        );
      position = rowStart(fd, position);
    }
    let lineStart = position,
      pending = Buffer.alloc(0),
      oversized = false;

    const finishLine = (end: number, terminated: boolean) => {
      if (oversized && lineStart < largeFrom) return;
      let bytes = pending;
      if (oversized) {
        // Read the exact extent once. Repeatedly growing a buffer for a large
        // tool result would copy its earlier chunks at every read.
        bytes = Buffer.allocUnsafe(end - lineStart);
        let at = 0;
        while (at < bytes.length) {
          const read = readSync(
            fd,
            bytes,
            at,
            bytes.length - at,
            lineStart + at,
          );
          if (!read) {
            inspection?.unreadable(lineStart);
            return;
          }
          at += read;
        }
      }
      let row;
      try {
        row = JSON.parse(bytes.toString("utf8"));
      } catch {
        inspection?.unreadable(lineStart, !terminated || lineStart < scanFrom);
        return;
      }
      if (row === null || typeof row !== "object") return;
      inspection?.row(row, lineStart, terminated, end);
      if (
        inspection?.scanFrom === undefined &&
        terminated &&
        !oversized &&
        (row.type === "response_item" ||
          row.message ||
          (row.type === "queue-operation" && row.operation === "enqueue") ||
          (row.type === "attachment" &&
            row.attachment?.type === "queued_command"))
      )
        result.push({ ...row, position: lineStart });
    };
    while (position < size) {
      const length = readSync(
        fd,
        buffer,
        0,
        Math.min(buffer.length, size - position),
        position,
      );
      if (!length) {
        inspection?.unreadable(lineStart);
        break;
      }
      let from = 0;
      while (from < length) {
        const newline = buffer.indexOf(10, from);
        const end = newline >= 0 && newline < length ? newline : length;
        if (!oversized) {
          pending = Buffer.concat([pending, buffer.subarray(from, end)]);
          if (pending.length > 1024 * 1024) {
            pending = Buffer.alloc(0);
            oversized = true;
          }
        }
        if (end < length) {
          finishLine(position + end, true);
          pending = Buffer.alloc(0);
          oversized = false;
          lineStart = position + end + 1;
        }
        from = end + 1;
      }
      position += length;
    }
    if (inspection && position === size && lineStart < size)
      finishLine(size, false);
    return result;
  } finally {
    closeSync(fd);
  }
}
const messageText = (content: unknown): string =>
  typeof content === "string"
    ? content
    : Array.isArray(content)
      ? content
          .filter((part) =>
            ["text", "output_text", "input_text"].includes(part?.type),
          )
          .map((part) => part.text ?? "")
          .join("\n")
      : "";

function transcriptTasks(
  root: string,
  scope: ObservationScope,
  transcript: Row[],
  prompt: string | undefined,
  now: string,
) {
  const calls = new Map<string, Row>();
  const journal = journalRows(root, scope).filter((row) =>
    taskInScope(row, scope),
  );
  const seen = new Set(journal.map((row) => row.eventId));
  const knownTasks = new Set(
    journal.flatMap((row) => row.backgroundTask?.key ?? []),
  );
  const agentAliases = new Map<string, string>();
  const noticeTimes = new Map<string, string>();
  for (const row of journal) {
    if (!row.eventId?.startsWith("task-notice:")) continue;
    const at = row.backgroundTask?.observedAt;
    if (
      Number.isFinite(Date.parse(at)) &&
      (!noticeTimes.has(row.eventId) || at < noticeTimes.get(row.eventId)!)
    )
      noticeTimes.set(row.eventId, at);
  }
  const invocations = new Map<string, Row>();
  const remember = (task: Row | undefined) => {
    if (task?.invocationKey) invocations.set(task.invocationKey, task);
  };
  for (const row of journal) remember(row.backgroundTask);
  const observeNotice = (content: unknown, at: string) => {
    if (
      typeof content !== "string" ||
      !Number.isFinite(Date.parse(at)) ||
      (scope.startedAt && at < scope.startedAt)
    )
      return;
    const notice = content.trim();
    if (
      !notice.startsWith("<task-notification>") ||
      !notice.endsWith("</task-notification>")
    )
      return;
    // A resumed worker ends once for each turn, and the notice names the call
    // that began it, so a repeat of an earlier ending is told from a new one.
    let turn: string | undefined;
    let resumed = false;
    const { key, status } = taskNotice(notice, (invocation) => {
      const task = invocations.get(invocation);
      if (task) turn = invocation;
      resumed = task?.resumed === true;
      return task?.key;
    });
    if (!key || !status || !terminalStates.has(status)) return;
    const eventId = `task-notice:${digest(`${key}:${status}${resumed ? `:${turn}` : ""}`)}`;
    const previousAt = noticeTimes.get(eventId);
    // A prompt may arrive before its earlier transcript row is flushed. Append
    // that newly learned earlier observation once; duplicate/later delivery adds
    // nothing and never moves the terminal time forward.
    if (previousAt && previousAt <= at) return;
    appendObservation(
      root,
      scope,
      {
        eventId,
        backgroundTask: {
          key,
          state: status,
          observedAt: at,
          ...(turn ? { turn } : {}),
        },
      },
      at,
    );
    noticeTimes.set(eventId, at);
  };
  const object = (value: unknown): Row => {
    try {
      const result = typeof value === "string" ? JSON.parse(value) : value;
      return result && typeof result === "object" ? (result as Row) : {};
    } catch {
      return {};
    }
  };
  for (const row of transcript) {
    if (scope.startedAt && row.timestamp < scope.startedAt) continue;
    // Only native notice envelopes establish completion; result prose does not.
    // Claude persists the queued notice before attaching it to a user turn.
    const content =
      row.type === "queue-operation" && row.operation === "enqueue"
        ? row.content
        : row.type === "attachment" && row.attachment?.type === "queued_command"
          ? row.attachment.prompt
          : row.type === "user" && row.message?.role === "user"
            ? row.message.content
            : undefined;
    observeNotice(content, row.timestamp);
    const parts =
      row.type === "response_item" ? [row.payload] : row.message?.content;
    if (!Array.isArray(parts)) continue;
    for (const part of parts) {
      if (
        ["function_call", "custom_tool_call", "tool_use"].includes(part?.type)
      ) {
        const name = String(part.name).split(/[.:]/).at(-1)!;
        calls.set(part.call_id ?? part.id, {
          name,
          input: object(part.arguments ?? part.input),
          at: row.timestamp,
        });
      } else if (
        [
          "function_call_output",
          "custom_tool_call_output",
          "tool_result",
        ].includes(part?.type)
      ) {
        const id = part.call_id ?? part.tool_use_id;
        const call = calls.get(id);
        if (!call || !Number.isFinite(Date.parse(call.at))) continue;
        const output = object(part.output ?? part.content);
        const appendTask = (observation: Row, suffix = "") => {
          const eventId = `task:${digest(`${id}:${row.position}${suffix}`)}`;
          const task = observation.backgroundTask;
          knownTasks.add(task.key);
          remember(task);
          if (seen.has(eventId)) return;
          appendObservation(
            root,
            scope,
            { ...observation, eventId },
            row.timestamp,
          );
          seen.add(eventId);
        };
        if (call.name === "list_agents" && Array.isArray(output.agents)) {
          for (const agent of output.agents) {
            if (typeof agent?.agent_name !== "string") continue;
            const key = digest(agent.agent_name);
            if (!knownTasks.has(key)) continue;
            const status = agent.agent_status;
            const state =
              typeof status === "string"
                ? status
                : status &&
                    typeof status === "object" &&
                    Object.hasOwn(status, "completed")
                  ? "completed"
                  : "unknown";
            appendTask(
              {
                backgroundTask: {
                  key,
                  reusable: true,
                  state:
                    terminalStates.has(state) ||
                    ["running", "pending"].includes(state)
                      ? state
                      : "unknown",
                  observedAt: row.timestamp,
                },
              },
              `:${key}`,
            );
          }
          continue;
        }
        if (
          call.name === "followup_task" &&
          typeof call.input.target === "string"
        ) {
          const target = digest(call.input.target);
          const key =
            agentAliases.get(target) ??
            (knownTasks.has(target) ? target : undefined);
          if (key)
            appendTask({
              backgroundTask: {
                key,
                reusable: true,
                state: "unknown",
                observedAt: call.at,
              },
            });
          continue;
        }
        const observation = observeBackgroundTool(
          call.name,
          call.input,
          output,
          row.timestamp,
          id,
        );
        if (observation?.backgroundTask.dispatchedAt)
          observation.backgroundTask.dispatchedAt = call.at;
        if (observation) {
          if (
            call.name === "spawn_agent" &&
            typeof call.input.task_name === "string"
          )
            agentAliases.set(
              digest(call.input.task_name),
              observation.backgroundTask.key,
            );
          appendTask(observation);
        }
      }
    }
  }
  observeNotice(prompt, now);
}

export function scanMessage(
  root: string,
  scope: ObservationScope,
  text: string,
  identity: string,
  now: string,
) {
  const prior = new Set(journalRows(root, scope).map((row) => row.eventId));
  const facts = observedFacts(root, scope, now);
  for (const [index, hedge] of scanHedges(text, facts).entries()) {
    const eventId = `hedge:${digest(identity)}:${index}`;
    if (!prior.has(eventId))
      appendObservation(
        root,
        scope,
        {
          typedEvent: "HedgedQuantityObserved",
          eventId,
          ...hedge,
          observedAt: now,
        },
        now,
      );
  }
}
export function deliverHedgeAdvisories(root: string, scope: ObservationScope) {
  const journal = journalRows(root, scope);
  const delivered = new Set(
    journal.flatMap((row) => row.hedgeAdvisoriesDelivered ?? []),
  );
  const pending = journal.filter(
    (row) =>
      row.typedEvent === "HedgedQuantityObserved" &&
      !delivered.has(row.eventId),
  );
  if (!pending.length) return "";
  const text = pending
    .map(
      (row) =>
        `DotLn measurement advisory: hedged ${row.quantity}; observed ${row.observed} (${row.source}) at ${row.observedAt}. State the observed value or unknown in the next message. This advisory holds no turn.`,
    )
    .join("\n");
  appendObservation(root, scope, {
    hedgeAdvisoriesDelivered: pending.map((row) => row.eventId),
  });
  return text;
}

export function observeTypedCorrection(
  root: string,
  scope: ObservationScope,
  prompt: string,
  eventId?: string,
) {
  if (!prompt.startsWith("correction:")) return;
  const journal = journalRows(root, scope);
  const id =
    eventId ??
    `correction-prompt:${journal.filter((row) => row.typedEvent === "OperatorCorrectionReceived" && row.measurement !== false).length}`;
  if (!journal.some((row) => row.eventId === id))
    appendObservation(root, scope, {
      typedEvent: "OperatorCorrectionReceived",
      eventId: id,
      units: namedJudgmentUnits(prompt),
    });
}

/** All failures are informational: this returns the text of a hook's message
 * and decides nothing. Where a Stop asks the host to continue an unfinished
 * turn, the Stop path decides it from recorded state, and no failure here
 * asks for one. */
export function observationBoundary(
  root: string,
  scope: ObservationScope,
  options: {
    transcriptPath?: string;
    /** Rows already read from the explicit path at this prompt boundary. */
    transcript?: Row[];
    /** A message arriving during work keeps pending advisories and daily use. */
    openPrompt?: boolean;
    prompt?: string;
    stop?: boolean;
    reentry?: boolean;
    output?: string;
    now?: string;
    codex?: boolean;
    /** The day's use beside the instance's figure, where one is declared. */
    daily?: string;
  } = {},
) {
  try {
    const now = options.now ?? new Date().toISOString();
    let transcript: Row[] | undefined;
    try {
      const path = sessionTranscript(root, {
        sessionKey: scope.usageKey ?? scope.sessionKey,
        ...(options.transcriptPath
          ? { transcriptPath: options.transcriptPath }
          : {}),
      });
      transcript = options.transcript ?? transcriptMessages(path);
    } catch {
      /* Missing optional transcript leaves journal facts intact. */
    }
    try {
      transcriptTasks(root, scope, transcript ?? [], options.prompt, now);
    } catch {
      /* Optional reconstruction must not hide already journaled facts. */
    }
    if (options.openPrompt) {
      return [options.daily, deliverHedgeAdvisories(root, scope)]
        .filter(Boolean)
        .join("\n");
    }
    // Capture facts before acknowledging delivery; a broken optional source must
    // not consume pending corrections without displaying them.
    let factsText: string;
    try {
      factsText = renderObservedFacts(observedFacts(root, scope, now));
    } catch {
      factsText = `Observed facts at ${now}: unknown (session-observation-unavailable).`;
    }
    const pending = options.stop ? "" : deliverHedgeAdvisories(root, scope);
    let scanCause = "";
    if (!options.reentry && (options.stop || options.codex)) {
      try {
        if (!transcript) throw new Error("session transcript unavailable");
        const messages: Row[] = transcript.flatMap((row) => {
          const message =
            row.type === "response_item" ? row.payload : row.message;
          if (
            !message ||
            (scope.startedAt &&
              row.timestamp &&
              row.timestamp < scope.startedAt)
          )
            return [];
          return [{ ...row, message }];
        });
        if (options.codex) {
          const seen = new Set(
            journalRows(root, scope).map((row) => row.eventId),
          );
          for (const row of messages) {
            const text = messageText(row.message.content);
            const eventId = `correction:${digest(String(row.position))}`;
            if (
              row.message.role === "user" &&
              text.startsWith("correction:") &&
              !seen.has(eventId)
            )
              appendObservation(
                root,
                scope,
                {
                  typedEvent: "OperatorCorrectionReceived",
                  eventId,
                  units: namedJudgmentUnits(text),
                },
                row.timestamp ?? now,
              );
          }
        }
        const last = messages
          .filter(
            (row) =>
              row.message.role === "assistant" &&
              (!options.codex || row.message.channel === "final") &&
              messageText(row.message.content),
          )
          .at(-1);
        if (last)
          scanMessage(
            root,
            scope,
            messageText(last.message.content),
            String(last.message.id ?? last.uuid ?? last.position),
            now,
          );
        else
          scanCause =
            "Final-message scan: unknown (final-message-unavailable).";
      } catch {
        scanCause =
          "Final-message scan: unknown (session-transcript-unavailable).";
      }
    }
    try {
      if (options.output)
        scanMessage(
          root,
          scope,
          options.output,
          `output:${digest(options.output)}`,
          now,
        );
      factsText = renderObservedFacts(observedFacts(root, scope, now));
    } catch {
      scanCause =
        "Final-message scan: unknown (session-observation-unavailable).";
    }
    return [factsText, options.daily, pending, scanCause]
      .filter(Boolean)
      .join("\n");
  } catch {
    if (options.openPrompt) return options.daily ?? "";
    return "Observed facts: unknown (session-observation-unavailable); advisory only, no turn held.";
  }
}

export function codexObservationScope(
  sessionId: string,
  workOrder: string | null,
  phase: string,
  root?: string,
): ObservationScope {
  const key = usageSessionKey(sessionId);
  const scope: ObservationScope = {
    sessionKey: key,
    usageKey: key,
    workOrder,
    phase,
  };
  if (!root) return scope;
  const states = existsSync(directory(root))
    ? readdirSync(directory(root))
        .filter((name) => /^[a-f0-9]{64}\.json$/.test(name))
        .flatMap((name) => {
          try {
            const path = join(directory(root), name);
            if (!lstatSync(path).isFile() || lstatSync(path).isSymbolicLink())
              return [];
            const state = JSON.parse(readFileSync(path, "utf8"));
            const statePhase =
              state.expectedEvent === "RepairCompleted"
                ? "repair"
                : ((
                    {
                      executor: "implementation",
                      verifier: "verification",
                      reviewer: "finalReview",
                    } as Row
                  )[state.role] ?? state.role);
            return state.usageSessionKey === key &&
              state.workOrder === workOrder &&
              statePhase === phase
              ? [state]
              : [];
          } catch {
            return [];
          }
        })
    : [];
  const startedAt = states
    .map((state) => state.startedAt)
    .filter((at) => Number.isFinite(Date.parse(at)))
    .sort()
    .at(-1);
  const previous = journalRows(root, scope)
    .filter((row) => row.observationDispatch)
    .at(-1);
  scope.startedAt =
    startedAt ??
    (previous?.workOrder === workOrder && previous?.phase === phase
      ? previous?.recordedAt
      : undefined) ??
    new Date().toISOString();
  if (!previous || previous.workOrder !== workOrder || previous.phase !== phase)
    appendObservation(
      root,
      scope,
      { observationDispatch: true },
      scope.startedAt,
    );
  return scope;
}
