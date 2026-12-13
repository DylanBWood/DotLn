import { dispatchJournalDirectory } from "../../packages/skeleton/src/dispatch-journal.mjs";
import {
  processTableState,
  zombieProcessState,
} from "../../packages/skeleton/src/writer-teardown.mjs";
import { sha256Hex as digest } from "./helpers.mjs";
// Off-ramps: the operator capture every operator act names, the recording
// session's observed role, and the rule that judges a record's waived and
// defective criteria against the control log (WO-158, WO-249). Shared by
// `resume` routes and their completion checks.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, posix } from "node:path";
import { docRelative, rootPattern } from "./config.mjs";
import { runGit } from "./git.mjs";
import { containedRegularFile } from "./paths.mjs";

export const sha256Bytes = (bytes) =>
  `sha256:${createHash("sha256").update(bytes).digest("hex")}`;

/**
 * The `plan override --capture` shape: an ignored, untracked file under the
 * intake root whose SHA-256 the caller states. The event carries both, so the
 * bytes it names stay checkable while the words themselves stay local.
 */
export function requireOperatorCapture(root, capture, captureHash) {
  const refuse = (message) => {
    throw new Error(message);
  };
  if (!/^sha256:[0-9a-f]{64}$/u.test(captureHash ?? ""))
    refuse(
      "requires --capture-hash sha256:<digest> of the operator's captured words",
    );
  if (
    typeof capture !== "string" ||
    !new RegExp(
      `^${rootPattern(root, "intake")}/(?:[a-zA-Z0-9._-]+/)*[a-zA-Z0-9._-]+$`,
      "u",
    ).test(capture) ||
    posix.normalize(capture) !== capture
  )
    refuse(
      `requires --capture <path> naming an ignored capture under ${docRelative(root, "intake")}/`,
    );
  if (!containedRegularFile(join(root, capture), root))
    refuse(`operator capture is not a contained regular file: ${capture}`);
  const bytes = readFileSync(join(root, capture));
  if (!bytes.toString("utf8").trim())
    refuse(`operator capture holds no words: ${capture}`);
  if (sha256Bytes(bytes) !== captureHash)
    refuse(`operator capture hash mismatch: ${capture}`);
  try {
    runGit(root, ["check-ignore", "-q", "--", capture]);
  } catch {
    refuse(`operator capture must be ignored: ${capture}`);
  }
  if (runGit(root, ["ls-files", "--", capture]))
    refuse(`operator capture must remain untracked: ${capture}`);
  return { capture, captureHash };
}

// Every harness names its current session in one of these; the harness
// journal is keyed by the same id's SHA-256 (harness-host sessionKey).
const SESSION_VARIABLES = [
  "CODEX_THREAD_ID",
  "COPILOT_AGENT_SESSION_ID",
  "CLAUDE_CODE_SESSION_ID",
  "CLAUDE_SESSION_ID",
];
/** The key the hooks file the running session's journal under: the SHA-256
 * of the first session variable the environment sets, or null when none is. */
export const sessionJournalKey = (env = process.env) => {
  const id = SESSION_VARIABLES.map((name) => env[name]).find(
    (value) => typeof value === "string" && value.trim(),
  );
  return id ? digest(id) : null;
};
/** The harness the running session's variable names, or unknown. */
export const sessionHarness = (env = process.env) =>
  env.CODEX_THREAD_ID
    ? "codex-cli"
    : env.COPILOT_AGENT_SESSION_ID
      ? "copilot-cli"
      : env.CLAUDE_CODE_SESSION_ID || env.CLAUDE_SESSION_ID
        ? "claude-code"
        : "unknown";
const harnessDirectory = dispatchJournalDirectory;
const journalAt = (root, key) => {
  const path = join(harnessDirectory(root), `${key}.json`);
  if (!/^[0-9a-f]{64}$/u.test(key) || !existsSync(path)) return undefined;
  try {
    const session = JSON.parse(readFileSync(path, "utf8"));
    const current = session.boundDispatch ?? session;
    const executedOrders = new Set(
      Array.isArray(session.executedOrders) ? session.executedOrders : [],
    );
    if (session.role === "executor" && typeof session.workOrder === "string")
      executedOrders.add(session.workOrder);
    if (current.role === "executor" && typeof current.workOrder === "string")
      executedOrders.add(current.workOrder);
    return {
      role: typeof current.role === "string" ? current.role : "unobserved",
      ...(typeof current.workOrder === "string"
        ? { workOrder: current.workOrder }
        : {}),
      ...(typeof session.startedAt === "string"
        ? { startedAt: session.startedAt }
        : {}),
      executedOrders: [...executedOrders],
    };
  } catch {
    return undefined;
  }
};
const sessionJournals = (root, env) =>
  [
    ...new Set(
      SESSION_VARIABLES.map((name) => env[name]).filter(
        (value) => typeof value === "string" && value.trim(),
      ),
    ),
  ].flatMap((id) => journalAt(root, digest(id)) ?? []);

/**
 * The harness session journal of the process running the route, when one is
 * observable: the role its dispatch resolved and the order it recorded. No
 * journal means no harness session was observed, never that none exists.
 */
export function recordingSession(root, env = process.env) {
  return (
    sessionJournals(root, env).find(({ role }) => role !== "unobserved") ?? {
      role: "unobserved",
    }
  );
}

// A live owner, or one this user cannot signal, still holds its reservation;
// a zombie, an exited process its parent has not reaped, holds nothing.
const processAlive = (pid) => {
  try {
    process.kill(pid, 0);
  } catch (error) {
    if (error?.code !== "EPERM") return false;
  }
  return !zombieProcessState(processTableState(pid));
};

/**
 * Why this process is the order's executor, or null. Any observed session
 * variable naming an executor journal for this order counts, and so does a
 * live writer reservation held by one: the reservation is keyed by the hook's
 * own session id, which the command's environment cannot rename. A journal
 * with no recorded order (a session opened by `resume: status`) is not an
 * executor of this order.
 */
export function executorOf(root, workOrderId, env = process.env) {
  const own = (journal) =>
    (journal?.role === "executor" && journal.workOrder === workOrderId) ||
    journal?.executedOrders?.includes(workOrderId);
  if (sessionJournals(root, env).some(own))
    return `this session is ${workOrderId}'s executor`;
  const directory = join(harnessDirectory(root), "writer");
  if (!existsSync(directory)) return null;
  for (const name of readdirSync(directory)) {
    if (!/^reservation-[0-9a-f]{32}\.json$/u.test(name)) continue;
    try {
      const reservation = JSON.parse(
        readFileSync(join(directory, name), "utf8"),
      );
      if (
        own(journalAt(root, reservation.actorId)) &&
        (!Number.isSafeInteger(reservation.owner?.pid) ||
          processAlive(reservation.owner.pid))
      )
        return `${workOrderId}'s executor holds this worktree's writer reservation`;
    } catch {
      // An unreadable reservation is judged by the writer guard, not here.
    }
  }
  return null;
}

/**
 * Whether the capture file came into being after the recording session began
 * (WO-158 receipt 028 known issue, criterion 2). An observation of timing, not
 * of authorship: the operator may also write a file during the session.
 */
export function captureTiming(root, capture, session) {
  const started = Date.parse(session.startedAt ?? "");
  let born;
  try {
    born = statSync(join(root, capture)).birthtimeMs;
  } catch {
    return "unobserved";
  }
  if (!Number.isFinite(started) || !born) return "unobserved";
  return born >= started ? "created-during-session" : "created-before-session";
}

/** The digest a defect record binds: the criterion's text as the order's
 * numbered list declares it, wrapped lines joined. An amended criterion no
 * longer hashes to the record. */
export const criterionTextHash = (text) => sha256Bytes(text);

/**
 * A waiver or a defect record neither fails nor passes a criterion on its
 * own: the judge decides the verdict. What this refuses is a judgment whose
 * criteria disagree with the control log:
 * - a pass over an unmet criterion the log neither waives nor records
 *   defective, or that omits a standing defect record of a criterion the
 *   order still declares;
 * - a waived or defective entry the log lacks, one a retraction undid, one
 *   whose class differs from the record's, one whose criterion text no
 *   longer hashes to the record, or a defective entry with no evidence;
 * - an unmet entry that omits the waiver or defect record the log holds,
 *   except a fail's unmet entry that a blocking finding's ground names,
 *   which disputes a defect record.
 * `entries` are a PhaseResult record's criteria ({id, judgment, ordinal,
 * class, evidenced}); `criteria` is the order's declared criteria ({id,
 * text}), or null when they cannot be read; `disputed` holds the criteria a
 * blocking finding's ground names. Returns the refusals, none when the
 * entries agree.
 */
export function judgeCriteria(
  entries,
  state,
  verdict,
  { criteria = null, disputed = new Set() } = {},
) {
  const waivers = new Map(
    (state.waivedCriteria ?? []).map((waiver) => [waiver.criterionId, waiver]),
  );
  const defects = new Map(
    (state.defectiveCriteria ?? []).map((record) => [
      record.criterionId,
      record,
    ]),
  );
  const retracted = new Map(
    (state.retractedOffRamps ?? []).map((row) => [row.subject.ordinal, row]),
  );
  const texts = criteria
    ? new Map(criteria.map((criterion) => [criterion.id, criterion.text]))
    : null;
  const refusals = [];
  const retraction = (ordinal) =>
    retracted.has(ordinal)
      ? `ordinal ${ordinal} was retracted by ordinal ${retracted.get(ordinal).ordinal}`
      : undefined;
  for (const entry of entries) {
    const { id, ordinal } = entry;
    const waiver = waivers.get(id);
    const defect = defects.get(id);
    if (entry.judgment === "waived") {
      if (retraction(ordinal))
        refusals.push(
          `criterion ${id} names waiver ordinal ${ordinal}, but ${retraction(ordinal)}`,
        );
      else if (!waiver || waiver.ordinal !== ordinal)
        refusals.push(
          `criterion ${id} names waiver ordinal ${ordinal}, but ${waiver ? `its CriterionWaived event is ordinal ${waiver.ordinal}` : `no CriterionWaived event for it exists in ${state.workOrderId}'s current activation`}`,
        );
      continue;
    }
    if (entry.judgment === "defective") {
      const named = `criterion ${id} names defect record ordinal ${ordinal}`;
      if (retraction(ordinal))
        refusals.push(`${named}, but ${retraction(ordinal)}`);
      else if (!defect || defect.ordinal !== ordinal)
        refusals.push(
          `${named}, but ${defect ? `its standing CriterionDefectRecorded event is ordinal ${defect.ordinal}` : `no CriterionDefectRecorded event for it stands in ${state.workOrderId}'s current activation`}`,
        );
      else if (defect.class !== entry.class)
        refusals.push(
          `${named} as ${entry.class}, but that record's class is ${defect.class}`,
        );
      else if (!texts?.has(id))
        refusals.push(
          `${named}, but ${state.workOrderId}'s current text of criterion ${id} cannot be read to compare with the record`,
        );
      else if (criterionTextHash(texts.get(id)) !== defect.criterionHash)
        refusals.push(
          `${named}, but criterion ${id}'s text no longer hashes to that record, so the criterion was amended after it; a fresh npm run resume -- defect ${id} records the amended text`,
        );
      else if (!entry.evidenced)
        refusals.push(
          `${named} with no evidence; its evidence states the judge's own grounds for the class`,
        );
      continue;
    }
    if (entry.judgment === "met") continue;
    if (waiver)
      refusals.push(
        `criterion ${id} is waived by ordinal ${waiver.ordinal}; judge it "waived" with "ordinal": ${waiver.ordinal}`,
      );
    else if (defect) {
      if (!(verdict === "fail" && disputed.has(id)))
        refusals.push(
          `criterion ${id} is recorded defective (${defect.class}) by ordinal ${defect.ordinal}; judge it "defective" with "class": "${defect.class}", "ordinal": ${defect.ordinal} and your evidence, or, finding it judgeable, fail with a blocking finding whose ground names criterion ${id}`,
        );
    } else if (verdict === "pass")
      refusals.push(
        `a pass cannot record criterion ${id} unmet without a waiver or a defect record; record fail, record it defective with npm run resume -- defect ${id} when its text puts it in one of the five classes, or record the operator's waiver with npm run resume -- waive ${id} only from the operator's words asking for it`,
      );
  }
  // A pass judges every standing record of a criterion the order still
  // declares; a criterion a planning pass struck is judged by no record.
  if (verdict === "pass")
    for (const defect of defects.values())
      if (
        (!texts || texts.has(defect.criterionId)) &&
        !entries.some((entry) => entry.id === defect.criterionId)
      )
        refusals.push(
          `criterion ${defect.criterionId} is recorded defective (${defect.class}) by ordinal ${defect.ordinal} and this pass does not judge it; judge it "defective" with that class and ordinal and your own evidence for the class, or judge it met`,
        );
  return refusals;
}
