import { validateAllocation, canonical } from "./derived-contract.mjs";
import { validateRecordedAt } from "./control-time.mjs";
import { validateAccountLabel } from "./control-actor.mjs";
import { defaultRoots, loadConfig } from "./config.mjs";

const attestedEventTypes = new Set([
  "ImplementationReady",
  "VerificationCompleted",
  "RepairCompleted",
  "FinalReviewCompleted",
]);
export const CONTROL_LOG_SCHEMA_VERSION = 1;
export const DEFAULT_JUDGMENT_CEILING = 3;
export const isFailedJudgment = (event) =>
  event.verdict === "fail" &&
  (event.type === "VerificationCompleted" ||
    event.type === "FinalReviewCompleted");
/** The code a failed allocation validation carries (WO-157 item 14). */
export const ALLOCATION_REFUSED = "DOTLN_ALLOCATION_REFUSED";

// Off-ramps (WO-158). Each is a typed event with its own `resume` route. The
// fold validates their shape here, and the records a retraction or a reopened
// handoff names: the record must still stand, the handoff must be the one the
// order waits on in ready-to-verify, and a retraction names the pull
// request's merge state in closed and only there. `resume` judges the rest of
// their legality, the phases included.
export const WITHDRAWAL_DISPOSITIONS = ["failed", "superseded", "abandoned"];
// The closed set of ways a criterion can be written so that no candidate can
// meet it (WO-249). A count by class is what planning reads, so a class is
// one of these names and never free text.
export const DEFECT_CLASSES = [
  "bookkeeping",
  "later-phase",
  "absent-input",
  "host-behavior",
  "contradiction",
];
// The two records a retraction can undo, each with the state projection that
// lists the ones still standing.
export const RETRACTABLE_RECORDS = {
  CriterionWaived: "waivedCriteria",
  CriterionDefectRecorded: "defectiveCriteria",
};
// The completions whose handoff the operator can reopen, each with the phase
// its handoff left.
export const REOPENABLE_HANDOFFS = {
  ImplementationReady: "active",
  RepairCompleted: "repairing",
};
// The failure-source id of a retraction that returns a closed order to repair.
export const retractionSourceId = (ordinal) => `retraction-${ordinal}`;
/** The retraction release close refuses: in the order's current activation,
 * one newer than its latest passing final review, other than a retraction
 * recorded after the merge, which only records. `events` are one order's
 * events in append order, as eventsForOrder returns them. `passedIn` is the
 * record whose passing final review answers a retraction, `events` itself by
 * default: release close reads the order's worktree record against the merged
 * record it extends, so a repair that passed in the worktree but was never
 * merged answers nothing. Positions are compared across the two arrays, which
 * holds because the worktree's record extends the merged one event for event
 * up to where they diverge. Events main gains after the merge, such as
 * carried records, follow the merged pass and never move it; a pass reaches
 * main only through the order's branch, which carries every retraction
 * recorded before it. */
export const unrepairedRetraction = (events, { passedIn = events } = {}) => {
  const activation = events.findLastIndex(
    (event) => event.type === "WorkOrderActivated",
  );
  const passed = Math.max(
    activation,
    passedIn.findLastIndex(
      (event) =>
        event?.type === "FinalReviewCompleted" && event.verdict === "pass",
    ),
  );
  const retracted = events.findLastIndex(
    (event, index) =>
      index > activation &&
      event.type === "OffRampRetracted" &&
      event.pullRequest !== "merged",
  );
  return retracted > passed ? events[retracted] : undefined;
};
// A correction relocates the recorded field. The source event and its ordinal
// stay immutable, including in a segment shared by several orders.
export const correctedField = (corrections, event, ordinal, name) =>
  corrections?.findLast(
    (row) => row.subject.ordinal === ordinal && row.fields[name] !== undefined,
  )?.fields[name] ?? event[name];

export const CORRECTABLE_ATTESTATION_FIELDS = [
  "model",
  "effort",
  "source",
  "harnessVersion",
];
export const CORRECTABLE_FIELDS = [
  ...CORRECTABLE_ATTESTATION_FIELDS,
  "reportPath",
  "checkpointRef",
  "checkpointSha",
  // A recorded passing final review that carries no product gate is bound to
  // one by the gate's evidence reference; the event carries the whole row
  // (WO-115 D026).
  "productGate",
];
const HEX_64 = /^[a-f0-9]{64}$/u;
const TREE_HASH = /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/u;
/** The rule `partialGateCheck` applies in packages/skeleton/src/gate-evidence.mjs,
 * restated here because the control fold runs in a copied control plane that
 * carries no skeleton source (WO-070): any shape of either field other than
 * absent, `false` or an empty list marks a partial row. */
const partialRow = (row) =>
  (row.partial !== undefined && row.partial !== false) ||
  (row.excludedSuites !== undefined &&
    !(Array.isArray(row.excludedSuites) && row.excludedSuites.length === 0));
/** The bound gate row publication and release close consume from committed
 * control history, where the local gate rows may be absent. Partial rows are
 * judged by the same rule publication applies. */
export const validProductGate = (gate, evidenceRef) =>
  Boolean(gate) &&
  typeof gate === "object" &&
  !Array.isArray(gate) &&
  gate.checkId === "npm test" &&
  gate.executed === true &&
  gate.exitCode === 0 &&
  !partialRow(gate) &&
  HEX_64.test(gate.codeIdentity ?? "") &&
  TREE_HASH.test(gate.treeHash ?? "") &&
  Number.isFinite(gate.durationMs) &&
  gate.durationMs >= 0 &&
  typeof gate.evidenceRef === "string" &&
  gate.evidenceRef.length > 0 &&
  (evidenceRef === undefined || gate.evidenceRef === evidenceRef) &&
  Number.isFinite(Date.parse(gate.recordedAt));
export const CRITERION_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/u;
const SHA256_DIGEST = /^sha256:[0-9a-f]{64}$/u;
const offRampText = (value) =>
  typeof value === "string" &&
  value.trim() !== "" &&
  !/[\u0000-\u001F\u007F-\u009F\u2028\u2029]/u.test(value);
const completeActor = (actor) =>
  actor &&
  typeof actor === "object" &&
  ["harness", "harnessVersion", "model", "effort", "source"].every((key) =>
    offRampText(actor[key]),
  );
// A file an event names: a relative path of plain segments.
/** An activation binds a full commit. A withdrawal before start may have
 * only the target id that the order declared. */
const requireRepositoryIdentity = (
  event,
  line,
  { allowUnpinned = false } = {},
) => {
  const { repositoryId, baseCommit } = event;
  if (repositoryId === undefined && baseCommit === undefined) return;
  if (
    typeof repositoryId !== "string" ||
    repositoryId === "self" ||
    !/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/u.test(repositoryId) ||
    (!(allowUnpinned && baseCommit === undefined) &&
      (typeof baseCommit !== "string" || !TREE_HASH.test(baseCommit)))
  )
    throw new Error(`invalid registered repository identity at line ${line}`);
};
const orderFilePath = (value) =>
  typeof value === "string" &&
  value !== "" &&
  !value.startsWith("/") &&
  !value.includes("\\") &&
  value.split("/").every((part) => part && part !== "." && part !== "..");
const offRampEvent = (event, at) => {
  const refuse = (detail) => {
    throw new Error(`invalid ${event.type} ${detail} at line ${at}`);
  };
  if (!completeActor(event.actor)) refuse("actor attestation");
  // A defect record states the evidence for its class where the other
  // off-ramps state a reason.
  if (event.type === "CriterionDefectRecorded") {
    if (!offRampText(event.evidence)) refuse("evidence");
  } else if (!offRampText(event.reason)) refuse("reason");
  const capture = () => {
    if (!offRampText(event.capture) || !SHA256_DIGEST.test(event.captureHash))
      refuse("operator capture");
  };
  // The lifecycle phrase that continues a stopped dispatch stands in the
  // journal of the session it was sent in, named by that session's key, the
  // row's time and the message's digest. It answers the bound alone.
  const phrase = () => {
    const { sessionKey, recordedAt, digest } = event.phrase ?? {};
    if (
      event.capture !== undefined ||
      event.captureHash !== undefined ||
      !["wallClockMs", "completeRuns"].includes(event.metric) ||
      !HEX_64.test(sessionKey ?? "") ||
      !HEX_64.test(digest ?? "") ||
      !Number.isFinite(Date.parse(recordedAt ?? ""))
    )
      refuse("operator phrase");
  };
  const earlierOrdinal = (ordinal) =>
    Number.isSafeInteger(ordinal) && ordinal >= 1 && ordinal < at;
  switch (event.type) {
    case "DispatchBoundAccepted":
      if (
        ![
          "wallClockMs",
          "completeRuns",
          "subagentCap",
          "failedJudgments",
        ].includes(event.metric) ||
        (event.ceiling !== null &&
          (!Number.isFinite(event.ceiling) || event.ceiling < 0)) ||
        // A cap counts uses: a whole number or none.
        (["subagentCap", "failedJudgments"].includes(event.metric) &&
          event.ceiling !== null &&
          !Number.isSafeInteger(event.ceiling)) ||
        ![
          "active",
          "needs-fix",
          "repairing",
          "verifying",
          "final-review",
          ...(event.metric === "failedJudgments" ? ["held"] : []),
        ].includes(event.phase)
      )
        refuse("dispatch bound");
      if (
        event.metric === "failedJudgments" &&
        (!["held", "needs-fix", "repairing"].includes(event.phase) ||
          !/^(?:VER|FINAL)-\d{3,}$/u.test(event.hold ?? ""))
      )
        refuse("judgment hold");
      if (event.phrase === undefined) capture();
      else phrase();
      break;
    case "CriterionWaived":
      if (!CRITERION_ID.test(event.criterionId ?? "")) refuse("criterionId");
      capture();
      break;
    case "CriterionDefectRecorded":
      if (!CRITERION_ID.test(event.criterionId ?? "")) refuse("criterionId");
      if (!SHA256_DIGEST.test(event.criterionHash ?? ""))
        refuse("criterionHash");
      if (!DEFECT_CLASSES.includes(event.class)) refuse("class");
      break;
    case "OffRampRetracted":
      if (
        !earlierOrdinal(event.subject?.ordinal) ||
        !Object.hasOwn(RETRACTABLE_RECORDS, event.subject.type ?? "") ||
        !CRITERION_ID.test(event.subject.criterionId ?? "")
      )
        refuse("subject");
      if (
        event.pullRequest !== undefined &&
        !["unmerged", "merged"].includes(event.pullRequest)
      )
        refuse("pullRequest");
      capture();
      break;
    case "HandoffReopened":
      if (
        !earlierOrdinal(event.handoff?.ordinal) ||
        !Object.hasOwn(REOPENABLE_HANDOFFS, event.handoff.type ?? "")
      )
        refuse("handoff");
      capture();
      break;
    case "WorkOrderWithdrawn":
      if (!WITHDRAWAL_DISPOSITIONS.includes(event.disposition))
        refuse("disposition");
      if (!SHA256_DIGEST.test(event.orderHash ?? "")) refuse("orderHash");
      if (
        event.reactivationNotes !== undefined &&
        (!Array.isArray(event.reactivationNotes) ||
          !event.reactivationNotes.every((note) => SHA256_DIGEST.test(note)))
      )
        refuse("reactivationNotes");
      capture();
      break;
    case "RecordCorrected": {
      const fields = event.fields;
      if (
        !Number.isSafeInteger(event.subject?.ordinal) ||
        event.subject.ordinal < 1 ||
        event.subject.ordinal >= at
      )
        refuse("subject ordinal");
      if (
        !fields ||
        typeof fields !== "object" ||
        Array.isArray(fields) ||
        Object.keys(fields).length === 0
      )
        refuse("fields");
      // A verdict is never corrected: a later VER-NNN or a failing final
      // review is its route, and report bytes are never rewritten.
      for (const [name, value] of Object.entries(fields))
        if (!CORRECTABLE_FIELDS.includes(name) || !offRampText(value))
          refuse(`field ${name}`);
      if (
        fields.productGate !== undefined &&
        !validProductGate(event.evidence?.productGate, fields.productGate)
      )
        refuse("productGate evidence");
      // A gate binds to a recorded final review and nothing else, even when
      // the event is hand-appended rather than written by `resume correct`.
      if (
        fields.productGate !== undefined &&
        event.subject?.type !== "FinalReviewCompleted"
      )
        refuse("productGate subject");
      break;
    }
    case "OperatorOverrideRecorded":
      for (const list of [event.bypassed, event.effects])
        if (!Array.isArray(list) || !list.length || !list.every(offRampText))
          refuse("bypassed or effects list");
      if (event.capture !== undefined || event.captureHash !== undefined)
        capture();
      break;
  }
};

// An executor completion carries the identifiers its handoff ledger
// recorded unmet; the fold projects them with the ordinal that recorded them,
// and an event without the field (an order whose criteria could not be read,
// or one recorded before this rule) projects none (WO-173).
const unmetCriteria = (event, at) => {
  if (event.unmetCriteria === undefined) return undefined;
  if (
    !Array.isArray(event.unmetCriteria) ||
    !event.unmetCriteria.every(
      (id) => typeof id === "string" && CRITERION_ID.test(id),
    )
  )
    throw new Error(`invalid ${event.type} unmetCriteria at line ${at}`);
  return event.unmetCriteria.map((criterionId) => ({
    criterionId,
    ordinal: at,
  }));
};

export const parseControlEvents = (source) =>
  source
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line, index) => {
      try {
        return JSON.parse(line);
      } catch {
        throw new Error(`invalid control event at line ${index + 1}`);
      }
    });

// The off-ramp projections stay undefined until their event appears, so folds
// of histories without off-ramps keep their recorded shape (WO-158); an
// activation starts them over. unmetCriteria holds the criteria the latest
// executor completion recorded unmet (WO-173).
const offRampProjections = () => ({
  boundAcceptances: undefined,
  waivedCriteria: undefined,
  withdrawal: undefined,
  corrections: undefined,
  overrideRecords: undefined,
  unmetCriteria: undefined,
  defectiveCriteria: undefined,
  retractedOffRamps: undefined,
  reopenedHandoffs: undefined,
});

const initialJudgments = () => ({
  failedJudgments: 0,
  judgmentCeiling: DEFAULT_JUDGMENT_CEILING,
  judgmentLevel: undefined,
  lastFailedJudgmentId: undefined,
  hold: undefined,
});

function foldJudgment(state, event, ordinal) {
  const judgment = event.judgment;
  if (!isFailedJudgment(event)) {
    if (judgment !== undefined)
      throw new Error(
        `unexpected judgment on a passing completion at line ${ordinal}`,
      );
    return;
  }
  const failed = ++state.failedJudgments;
  const source = event.verificationId ?? event.finalReviewId;
  state.lastFailedJudgmentId = source;
  // Legacy failures contribute to the count, even when replayed on a
  // newer kit. Only a writer that recorded a level can impose a hold.
  if (judgment === undefined) return;
  if (judgment?.failed !== failed)
    throw new Error(
      `invalid judgment.failed at line ${ordinal}: expected ${failed}`,
    );
  if (
    judgment.ceiling !== state.judgmentCeiling ||
    !["refuse", "advise", "off"].includes(judgment.level)
  )
    throw new Error(`invalid judgment ceiling or level at line ${ordinal}`);
  state.judgmentLevel = judgment.level;
  if (
    judgment.level === "refuse" &&
    judgment.ceiling !== null &&
    failed >= judgment.ceiling
  ) {
    state.phase = "held";
    state.hold = {
      reason: "judgment-bound",
      failed,
      ceiling: judgment.ceiling,
      source,
    };
  }
}

const emptyState = () => ({
  ...initialJudgments(),
  workOrderId: undefined,
  workOrderPath: undefined,
  repositoryId: undefined,
  baseCommit: undefined,
  phase: "none",
  latestVerificationId: undefined,
  latestVerificationPath: undefined,
  latestVerificationOrdinal: undefined,
  latestVerdict: undefined,
  finalReviewId: undefined,
  finalReviewPath: undefined,
  failureSourceId: undefined,
  failureSourcePath: undefined,
  latestCheckpointSha: undefined,
  latestCheckpointRef: undefined,
  checkpointUnavailable: false,
  latestAttestation: undefined,
  effortPairs: [],
  effortDeclarationValidated: false,
  ...offRampProjections(),
});

const effortPair = (actor) => ({
  effort: actor.effort,
  ...(actor.mode ? { mode: actor.mode } : {}),
  raw: typeof actor.raw === "string" ? actor.raw : undefined,
});
const addEffortPair = (pairs, pair) => {
  if (
    !pairs.some(
      (existing) =>
        existing.effort === pair.effort &&
        (existing.raw ?? null) === (pair.raw ?? null),
    )
  )
    pairs.push(pair);
};

const scanControl = (events, visit) => {
  const states = new Map();
  // Attested completions of each order's current activation by ordinal, so a
  // RecordCorrected event can project the corrected attestation.
  const attested = new Map();
  let state = emptyState();
  for (const [index, event] of events.entries()) {
    validateRecordedAt(event, `at line ${index + 1}`);
    try {
      validateAccountLabel(event?.actor?.accountLabel);
    } catch (error) {
      throw new Error(`${error.message} at ordinal ${index + 1}`);
    }
    state = states.get(event?.workOrderId) ?? emptyState();
    switch (event?.type) {
      case "WorkOrderIdentityAllocated":
        try {
          validateAllocation(event);
        } catch (error) {
          // Scoped to its own segment by foldSegments (WO-157 item 14).
          throw Object.assign(error, { code: ALLOCATION_REFUSED });
        }
        if (state.workOrderId)
          throw new Error(`duplicate identity allocation at line ${index + 1}`);
        Object.assign(state, {
          workOrderId: event.workOrderId,
          workOrderPath: event.workOrderPath,
          allocation: event,
          provenance: event.provenance,
        });
        break;
      case "WorkOrderActivated":
        if (
          (event.filedDigest !== undefined &&
            !HEX_64.test(event.filedDigest)) ||
          (event.filedRevision !== undefined &&
            (!event.filedDigest || !TREE_HASH.test(event.filedRevision)))
        )
          throw new Error(
            `invalid activation filed identity at line ${index + 1}`,
          );
        Object.assign(state, initialJudgments());
        delete state.planFirst;
        delete state.targetSubject;
        delete state.targetGate;
        delete state.targetRecords;
        delete state.documentationRoot;
        if (event.documentationRoot !== undefined) {
          if (
            !event.repositoryId ||
            typeof event.documentationRoot !== "string" ||
            event.documentationRoot.startsWith("/") ||
            event.documentationRoot.includes("\\") ||
            event.documentationRoot
              .split("/")
              .some((part) => !part || part === "." || part === "..")
          )
            throw new Error(
              `invalid target documentation root at line ${index + 1}`,
            );
          state.documentationRoot = event.documentationRoot;
        }
        if (state.allocation && state.workOrderPath !== event.workOrderPath)
          throw new Error(
            `allocated authority path differs at line ${index + 1}`,
          );
        requireRepositoryIdentity(event, index + 1);
        Object.assign(state, {
          workOrderId: event.workOrderId,
          workOrderPath: event.workOrderPath,
          repositoryId: event.repositoryId,
          baseCommit: event.baseCommit,
          phase: "active",
          latestVerificationId: undefined,
          latestVerificationPath: undefined,
          latestVerificationOrdinal: undefined,
          latestVerdict: undefined,
          finalReviewId: undefined,
          finalReviewPath: undefined,
          failureSourceId: undefined,
          failureSourcePath: undefined,
          latestCheckpointSha: undefined,
          latestCheckpointRef: undefined,
          checkpointUnavailable: false,
          latestAttestation: undefined,
          effortPairs: [],
          effortDeclarationValidated: event.effortDeclarationValidated === true,
          ...offRampProjections(),
        });
        attested.set(event.workOrderId, []);
        break;
      case "PlanProposed": {
        const docs = event.documents;
        if (
          state.phase !== "active" ||
          !completeActor(event.actor) ||
          !TREE_HASH.test(event.baseCommit ?? "") ||
          !HEX_64.test(event.diffDigest ?? "") ||
          !Number.isFinite(Date.parse(event.proposedAt)) ||
          !Array.isArray(docs) ||
          docs.length !== 3 ||
          docs.some(
            (row) =>
              !row ||
              typeof row.path !== "string" ||
              row.path.startsWith("/") ||
              row.path.includes("\\") ||
              row.path
                .split("/")
                .some((part) => !part || part === "." || part === "..") ||
              !HEX_64.test(row.sha256 ?? ""),
          ) ||
          [...docs.map((row) => row.path.split("/").at(-1))]
            .sort()
            .join(",") !== "conversation.md,plan.md,proposal.md"
        )
          throw new Error(`invalid PlanProposed at line ${index + 1}`);
        state.planFirst = {
          proposedAt: event.proposedAt,
          proposalOrdinal: index + 1,
          baseCommit: event.baseCommit,
          documents: docs,
          diffDigest: event.diffDigest,
          approvedAt: null,
        };
        break;
      }
      case "PlanApproved":
        if (
          state.phase !== "active" ||
          !state.planFirst ||
          state.planFirst.approvedAt ||
          event.proposalOrdinal !== state.planFirst.proposalOrdinal ||
          !completeActor(event.actor) ||
          !SHA256_DIGEST.test(event.captureHash ?? "") ||
          !offRampText(event.capture)
        )
          throw new Error(`invalid PlanApproved at line ${index + 1}`);
        state.planFirst = {
          ...state.planFirst,
          approvedAt: event.recordedAt,
          approvalCaptureHash: event.captureHash,
        };
        break;
      case "ImplementationReady":
        state.phase = "ready-to-verify";
        state.unmetCriteria = unmetCriteria(event, index + 1);
        break;
      case "VerificationRequested":
        Object.assign(state, {
          phase: "verifying",
          latestVerificationId: event.verificationId,
          latestVerificationPath: event.reportPath,
          latestVerificationOrdinal: undefined,
          latestVerdict: undefined,
        });
        break;
      case "VerificationCompleted":
        Object.assign(state, {
          phase: event.verdict === "pass" ? "verified" : "needs-fix",
          latestVerificationId: event.verificationId,
          latestVerificationPath: event.reportPath,
          latestVerificationOrdinal: index + 1,
          latestVerdict: event.verdict,
          failureSourceId:
            event.verdict === "fail" ? event.verificationId : undefined,
          failureSourcePath:
            event.verdict === "fail" ? event.reportPath : undefined,
        });
        foldJudgment(state, event, index + 1);
        break;
      case "RepairRequested":
        state.phase = "repairing";
        break;
      case "RepairCompleted":
        state.phase = "ready-to-verify";
        state.unmetCriteria = unmetCriteria(event, index + 1);
        break;
      case "FinalReviewRequested":
        if (
          event.resultVersion !== undefined &&
          !["phase-result-v1", "phase-result-v2"].includes(event.resultVersion)
        )
          throw new Error(`invalid final review version at line ${index + 1}`);
        // A request without a version predates the field. Readers default
        // to v1, and a new request never inherits a prior review's version.
        if (event.resultVersion === undefined) delete state.finalReviewVersion;
        else state.finalReviewVersion = event.resultVersion;
        Object.assign(state, {
          phase: "final-review",
          finalReviewId: event.finalReviewId,
          finalReviewPath: event.reportPath,
        });
        break;
      case "FinalReviewCompleted":
        if (event.targetSubject !== undefined) {
          const subject = event.targetSubject;
          if (
            !subject ||
            typeof subject !== "object" ||
            Array.isArray(subject) ||
            Object.keys(subject).sort().join(",") !==
              "baseCommit,branch,commit,repositoryId" ||
            event.verdict !== "pass" ||
            !state.repositoryId ||
            subject.repositoryId !== state.repositoryId ||
            subject.baseCommit !== state.baseCommit ||
            subject.branch !== `wo-${state.workOrderId.slice(3)}` ||
            !TREE_HASH.test(subject.commit ?? "")
          )
            throw new Error(`invalid target subject at line ${index + 1}`);
        }
        if (event.targetGate !== undefined) {
          const gate = event.targetGate;
          if (
            !gate ||
            typeof gate !== "object" ||
            Array.isArray(gate) ||
            Object.keys(gate).sort().join(",") !==
              "commit,durationMs,evidenceRef,names,recordedAt,repositoryId,selection,treeHash" ||
            !event.targetSubject ||
            gate.repositoryId !== event.targetSubject.repositoryId ||
            gate.commit !== event.targetSubject.commit ||
            gate.selection !== "review" ||
            !TREE_HASH.test(gate.treeHash ?? "") ||
            !Array.isArray(gate.names) ||
            !gate.names.length ||
            !gate.names.every(
              (name) =>
                typeof name === "string" && /^[a-z][a-z0-9-]*$/u.test(name),
            ) ||
            new Set(gate.names).size !== gate.names.length ||
            !Number.isFinite(gate.durationMs) ||
            gate.durationMs < 0 ||
            typeof gate.evidenceRef !== "string" ||
            !gate.evidenceRef ||
            !Number.isFinite(Date.parse(gate.recordedAt))
          )
            throw new Error(`invalid target gate at line ${index + 1}`);
        }
        delete state.targetSubject;
        delete state.targetGate;
        delete state.targetRecords;
        if (event.targetSubject) state.targetSubject = event.targetSubject;
        if (event.targetGate) state.targetGate = event.targetGate;
        Object.assign(state, {
          phase: event.verdict === "pass" ? "closed" : "needs-fix",
          failureSourceId:
            event.verdict === "fail" ? event.finalReviewId : undefined,
          failureSourcePath:
            event.verdict === "fail" ? event.reportPath : undefined,
        });
        foldJudgment(state, event, index + 1);
        break;
      case "TargetRecordsCommitted": {
        const subject = state.targetSubject;
        const root = event.root;
        if (
          state.documentationRoot !== undefined &&
          root !== state.documentationRoot
        )
          throw new Error(
            `invalid target records documentation root at line ${index + 1}`,
          );
        const contained = (path) =>
          typeof path === "string" &&
          !path.startsWith("/") &&
          !path.includes("\\") &&
          path
            .split("/")
            .every((part) => part && part !== "." && part !== "..");
        if (
          state.phase !== "closed" ||
          !subject ||
          event.repositoryId !== subject.repositoryId ||
          event.branch !== subject.branch ||
          event.parent !== subject.commit ||
          !TREE_HASH.test(event.commit ?? "") ||
          !contained(root) ||
          !Array.isArray(event.records) ||
          !event.records.length ||
          event.records.some(
            (row) =>
              !row ||
              Object.keys(row).sort().join(",") !== "kind,path,sha256" ||
              ![
                "order",
                "decisions",
                "verification",
                "final-review",
                "verification-result",
                "final-review-result",
              ].includes(row.kind) ||
              !contained(row.path) ||
              !row.path.startsWith(`${root}/`) ||
              !HEX_64.test(row.sha256 ?? ""),
          ) ||
          new Set(event.records.map((row) => row.path)).size !==
            event.records.length
        )
          throw new Error(`invalid target records at line ${index + 1}`);
        state.targetRecords = Object.fromEntries(
          ["repositoryId", "branch", "parent", "commit", "root", "records"].map(
            (key) => [key, event[key]],
          ),
        );
        break;
      }
      // None of these is an attested completion of the order's own work
      // (WO-158). Only three change the phase: a withdrawal, a retraction in
      // closed before the merge and a reopened handoff (WO-249).
      case "DispatchBoundAccepted":
        offRampEvent(event, index + 1);
        if (
          event.metric === "failedJudgments" &&
          event.hold === state.lastFailedJudgmentId
        ) {
          if (
            state.judgmentCeiling === null ||
            state.failedJudgments < state.judgmentCeiling ||
            (event.ceiling !== null && event.ceiling <= state.failedJudgments)
          )
            throw new Error(
              `invalid judgment acceptance at line ${index + 1}: count ${state.failedJudgments}, ceiling ${event.ceiling}`,
            );
          state.judgmentCeiling = event.ceiling;
          if (state.phase === "held" && state.hold.source === event.hold) {
            state.phase = "needs-fix";
            state.hold = undefined;
          }
        }
        state.boundAcceptances = [
          ...(state.boundAcceptances ?? []),
          {
            metric: event.metric,
            ...(event.metric === "failedJudgments" ? { hold: event.hold } : {}),
            ceiling: event.ceiling,
            phase: event.phase,
            ordinal: index + 1,
            reason: event.reason,
            ...(event.phrase
              ? { phrase: event.phrase }
              : { captureHash: event.captureHash }),
            recordedAt: event.recordedAt,
          },
        ];
        break;
      case "CriterionWaived":
        offRampEvent(event, index + 1);
        state.waivedCriteria = [
          ...(state.waivedCriteria ?? []),
          {
            criterionId: event.criterionId,
            ordinal: index + 1,
            reason: event.reason,
            captureHash: event.captureHash,
            recordedAt: event.recordedAt,
          },
        ];
        break;
      case "CriterionDefectRecorded":
        offRampEvent(event, index + 1);
        // One record stands per criterion: a record for a criterion's amended
        // text replaces the one its earlier text carried.
        state.defectiveCriteria = [
          ...(state.defectiveCriteria ?? []).filter(
            (row) => row.criterionId !== event.criterionId,
          ),
          {
            criterionId: event.criterionId,
            criterionHash: event.criterionHash,
            class: event.class,
            evidence: event.evidence,
            ordinal: index + 1,
            recordedAt: event.recordedAt,
          },
        ];
        break;
      case "OffRampRetracted": {
        offRampEvent(event, index + 1);
        const { ordinal, type, criterionId } = event.subject;
        const list = RETRACTABLE_RECORDS[type];
        const subject = events[ordinal - 1];
        // Only a record that still stands in this activation is retracted:
        // not one an earlier activation, a later record or a retraction left.
        if (
          subject?.workOrderId !== event.workOrderId ||
          subject.type !== type ||
          subject.criterionId !== criterionId ||
          !(state[list] ?? []).some((row) => row.ordinal === ordinal)
        )
          throw new Error(
            `invalid OffRampRetracted subject ordinal at line ${index + 1}: expected a standing ${type} of criterion ${criterionId} in the current activation`,
          );
        // In closed the event says whether the pull request was merged; in an
        // open phase it says nothing, because nothing can have merged.
        if ((state.phase === "closed") !== (event.pullRequest !== undefined))
          throw new Error(
            `invalid OffRampRetracted pullRequest at line ${index + 1}: a retraction names the pull request's merge state in closed and only there`,
          );
        state[list] = state[list].filter((row) => row.ordinal !== ordinal);
        state.retractedOffRamps = [
          ...(state.retractedOffRamps ?? []),
          {
            ordinal: index + 1,
            subject: { ordinal, type, criterionId },
            reason: event.reason,
            captureHash: event.captureHash,
            ...(event.pullRequest ? { pullRequest: event.pullRequest } : {}),
            recordedAt: event.recordedAt,
          },
        ];
        // A closed order whose pull request is unmerged returns to repair with
        // the retraction, whose capture holds the operator's words, as the
        // failure it answers; after the merge the retraction only records.
        if (event.pullRequest === "unmerged")
          Object.assign(state, {
            phase: "needs-fix",
            failureSourceId: retractionSourceId(index + 1),
            failureSourcePath: event.capture,
          });
        break;
      }
      case "HandoffReopened": {
        offRampEvent(event, index + 1);
        const { ordinal, type } = event.handoff;
        const latest = events.findLastIndex(
          (row, at) =>
            at < index &&
            row?.workOrderId === event.workOrderId &&
            Object.hasOwn(REOPENABLE_HANDOFFS, row.type ?? ""),
        );
        // Only the handoff the order is waiting on is reopened, before any
        // verification of it was requested.
        if (
          state.phase !== "ready-to-verify" ||
          latest + 1 !== ordinal ||
          events[latest].type !== type
        )
          throw new Error(
            `invalid HandoffReopened at line ${index + 1}: expected the ${type} at ordinal ${ordinal} to be the handoff ${event.workOrderId} waits on in ready-to-verify`,
          );
        state.phase = REOPENABLE_HANDOFFS[type];
        // The next handoff record supplies its own judgments.
        state.unmetCriteria = undefined;
        state.reopenedHandoffs = [
          ...(state.reopenedHandoffs ?? []),
          {
            ordinal: index + 1,
            handoff: { ordinal, type },
            reason: event.reason,
            captureHash: event.captureHash,
            recordedAt: event.recordedAt,
          },
        ];
        break;
      }
      case "WorkOrderWithdrawn":
        offRampEvent(event, index + 1);
        // A filed order withdrawn before any activation: this is its first
        // event, and it names the order and its file as an activation would,
        // so the order is one the log knows.
        // It also carries the registered repository the file declares,
        // which an activation would have bound: every reader that compares
        // an order's file with what the log knows of it (the index among
        // them) then finds a target order's identity, withdrawn or not.
        // A row that names no file, or none that is a plain path, folds
        // as it did before such a withdrawal existed, and the path and the
        // repository of a row that follows an activation are not read: a
        // log that folded still folds. A segment refuses such a first event
        // where it is read.
        if (!state.workOrderId && orderFilePath(event.workOrderPath)) {
          requireRepositoryIdentity(event, index + 1, { allowUnpinned: true });
          Object.assign(state, {
            workOrderId: event.workOrderId,
            workOrderPath: event.workOrderPath,
            repositoryId: event.repositoryId,
            baseCommit: event.baseCommit,
          });
        }
        Object.assign(state, {
          phase: "withdrawn",
          withdrawal: {
            disposition: event.disposition,
            reason: event.reason,
            ordinal: index + 1,
            orderHash: event.orderHash,
            ...(event.reactivationNotes
              ? { reactivationNotes: event.reactivationNotes }
              : {}),
            captureHash: event.captureHash,
            recordedAt: event.recordedAt,
          },
        });
        break;
      case "RecordCorrected": {
        offRampEvent(event, index + 1);
        const subject = events[event.subject.ordinal - 1];
        if (subject?.workOrderId !== event.workOrderId)
          throw new Error(
            `invalid RecordCorrected subject ordinal at line ${index + 1}`,
          );
        const fields = event.fields;
        if (fields.productGate !== undefined) {
          if (
            subject.type !== "FinalReviewCompleted" ||
            subject.verdict !== "pass"
          )
            throw new Error(
              `invalid RecordCorrected productGate subject at line ${index + 1}: expected the actual passing final review`,
            );
          if (
            subject.evidence?.productGate ||
            state.corrections?.some(
              (prior) =>
                prior.subject.ordinal === event.subject.ordinal &&
                prior.fields.productGate !== undefined,
            )
          )
            throw new Error(
              `invalid RecordCorrected productGate already bound at line ${index + 1}`,
            );
        }
        const rows = attested.get(event.workOrderId) ?? [];
        const row = rows.find(
          (entry) => entry.ordinal === event.subject.ordinal,
        );
        if (row) {
          row.actor = {
            ...row.actor,
            correctedBy: [...(row.actor.correctedBy ?? []), index + 1],
          };
          for (const name of CORRECTABLE_ATTESTATION_FIELDS)
            if (fields[name] !== undefined) row.actor[name] = fields[name];
          // A corrected effort is the recorded value; the supplied spelling
          // and mode described the value it replaces.
          if (fields.effort !== undefined) {
            delete row.actor.mode;
            delete row.actor.raw;
          }
          state.latestAttestation = rows.at(-1).actor;
          state.effortPairs = [];
          for (const entry of rows)
            addEffortPair(state.effortPairs, effortPair(entry.actor));
        }
        if (fields.reportPath !== undefined) {
          if (
            subject.verificationId !== undefined &&
            subject.verificationId === state.latestVerificationId
          )
            state.latestVerificationPath = fields.reportPath;
          if (
            subject.finalReviewId !== undefined &&
            subject.finalReviewId === state.finalReviewId
          )
            state.finalReviewPath = fields.reportPath;
          const reportId = subject.verificationId ?? subject.finalReviewId;
          if (reportId !== undefined && reportId === state.failureSourceId)
            state.failureSourcePath = fields.reportPath;
        }
        state.corrections = [
          ...(state.corrections ?? []),
          {
            ordinal: index + 1,
            subject: event.subject,
            fields,
            previous: event.previous,
            reason: event.reason,
            recordedAt: event.recordedAt,
            ...(event.evidence ? { evidence: event.evidence } : {}),
          },
        ];
        break;
      }
      case "OperatorOverrideRecorded":
        offRampEvent(event, index + 1);
        state.overrideRecords = [
          ...(state.overrideRecords ?? []),
          {
            ordinal: index + 1,
            bypassed: event.bypassed,
            effects: event.effects,
            reason: event.reason,
            ...(event.captureHash ? { captureHash: event.captureHash } : {}),
            recordedAt: event.recordedAt,
          },
        ];
        break;
      default:
        throw new Error(
          `unknown control event type at line ${index + 1}: ${event?.type ?? "missing"}`,
        );
    }
    if (
      attestedEventTypes.has(event.type) &&
      event.workOrderId === state.workOrderId &&
      event.actor &&
      typeof event.actor.harness === "string" &&
      typeof event.actor.harnessVersion === "string" &&
      typeof event.actor.model === "string" &&
      typeof event.actor.effort === "string" &&
      typeof event.actor.source === "string"
    ) {
      state.latestAttestation = event.actor;
      addEffortPair(state.effortPairs, effortPair(event.actor));
      if (!attested.has(event.workOrderId)) attested.set(event.workOrderId, []);
      attested
        .get(event.workOrderId)
        .push({ ordinal: index + 1, actor: event.actor });
    }
    if (
      typeof event.checkpointSha === "string" &&
      typeof event.checkpointRef === "string"
    ) {
      Object.assign(state, {
        latestCheckpointSha: event.checkpointSha,
        latestCheckpointRef: event.checkpointRef,
        checkpointUnavailable: false,
      });
    } else if (event.workOrderId === state.workOrderId) {
      Object.assign(state, {
        latestCheckpointSha: undefined,
        latestCheckpointRef: undefined,
        checkpointUnavailable: true,
      });
    }
    states.set(event.workOrderId, state);
    visit?.(state, event, index + 1);
  }
  return state;
};

export const fold = (events) => scanControl(events);

// Project every order through the same event switch, retaining source ordinals.
// The observer adds index evidence; it cannot change lifecycle behavior.
export const foldWorkOrders = (events) => {
  const orders = new Map();
  const current = scanControl(events, (state, event, ordinal) => {
    if (!state.workOrderId) return;
    const prior = orders.get(state.workOrderId);
    const finalReviewVerdict =
      event.type === "FinalReviewRequested" ||
      event.type === "WorkOrderActivated"
        ? undefined
        : event.type === "FinalReviewCompleted"
          ? event.verdict
          : prior?.finalReviewVerdict;
    orders.set(state.workOrderId, {
      state: structuredClone(state),
      finalReviewVerdict,
      // The event that closed the order keeps the close ordinal; a later
      // correction in `closed` (binding a product gate) does not reorder the
      // closed orders (WO-115 D026).
      closeOrdinal:
        state.phase === "closed" ? (prior?.closeOrdinal ?? ordinal) : undefined,
      closeRecordedAt:
        state.phase === "closed"
          ? (prior?.closeRecordedAt ?? event.recordedAt)
          : undefined,
    });
  });
  return { current, orders };
};

/** Control storage under one launchpad's configured roots. */
export const controlPaths = (root, roots = loadConfig(root).roots) => {
  const { orders } = roots;
  return {
    legacy: `${roots.control}/resume.jsonl`,
    orders,
    segment: (id) => `${orders}/${id}.jsonl`,
  };
};

// The default layout, for peers that hold no launchpad: the plane itself
// resolves storage through `controlPaths` so a configured root moves it.
export const LEGACY_CONTROL_PATH = `${defaultRoots().control}/resume.jsonl`;
export const CONTROL_ORDERS_PATH = defaultRoots().orders;
export const orderSegmentPath = (id) => `${CONTROL_ORDERS_PATH}/${id}.jsonl`;
export const DEFAULT_CONTROL_PATHS = {
  legacy: LEGACY_CONTROL_PATH,
  orders: CONTROL_ORDERS_PATH,
  segment: orderSegmentPath,
};

// Direct support for the old log: no event moves and its ordinals stay global.
// New segments have local ordinals. The layout is storage, not event schema.
export const foldSegments = (
  legacy,
  segments = new Map(),
  { legacyPath = LEGACY_CONTROL_PATH, ordersPath = CONTROL_ORDERS_PATH } = {},
) => {
  const at = (path, events) => {
    try {
      return foldWorkOrders(events);
    } catch (error) {
      throw Object.assign(new Error(`${path}: ${error.message}`), {
        code: error.code,
      });
    }
  };
  // An allocation whose retained authority no longer validates makes only its
  // own order unreadable; storage-integrity errors still refuse every read.
  const unreadable = new Map();
  const { current: legacyState, orders } = at(legacyPath, legacy);
  const locations = new Map([...orders.keys()].map((id) => [id, legacyPath]));
  for (const [path, events] of [...segments].sort(([a], [b]) =>
    a < b ? -1 : a > b ? 1 : 0,
  )) {
    const id = new RegExp(
      `^${ordersPath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/(WO-\\d{3})\\.jsonl$`,
    ).exec(path)?.[1];
    if (!id)
      throw new Error(`${path}: invalid control segment name at ordinal 1`);
    if (events.length === 0)
      throw new Error(`${path}: missing activation at ordinal 1`);
    for (const [index, event] of events.entries()) {
      if (event?.workOrderId !== id)
        throw new Error(
          `${path}: foreign workOrderId at ordinal ${index + 1}; expected ${id}`,
        );
      // A segment opens with the event that makes its order known: an
      // activation, an allocation, or the withdrawal of an order that was
      // filed and never activated, which names the order's file.
      if (
        index === 0 &&
        !["WorkOrderActivated", "WorkOrderIdentityAllocated"].includes(
          event.type,
        ) &&
        !(
          event.type === "WorkOrderWithdrawn" &&
          event.workOrderPath !== undefined
        )
      )
        throw new Error(`${path}: expected activation at ordinal 1`);
      if (
        index === 0 &&
        event.type === "WorkOrderWithdrawn" &&
        !orderFilePath(event.workOrderPath)
      )
        throw new Error(
          `${path}: invalid WorkOrderWithdrawn workOrderPath at ordinal 1`,
        );
    }
    if (locations.has(id))
      throw new Error(
        `${path}: ${id} already belongs to ${locations.get(id)} at ordinal 1`,
      );
    let folded;
    try {
      folded = at(path, events);
    } catch (error) {
      if (error.code !== ALLOCATION_REFUSED) throw error;
      unreadable.set(id, { path, message: error.message });
      locations.set(id, path);
      continue;
    }
    orders.set(id, folded.orders.get(id));
    locations.set(id, path);
  }
  const allocationKeys = new Set();
  for (const { state } of orders.values())
    if (state.allocation) {
      const key = canonical(state.provenance);
      if (allocationKeys.has(key))
        throw new Error(
          "duplicate derived provenance key across control segments",
        );
      allocationKeys.add(key);
    }
  return { legacy: legacyState, orders, locations, unreadable };
};
