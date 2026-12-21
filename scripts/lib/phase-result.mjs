// Validates and binds each phase's record under the version its dispatch printed.
import { publicationFields, publicationProblems } from "./document-forms.mjs";
import { readFileSync } from "node:fs";
import { join, posix } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { docPath, docRelative } from "./config.mjs";
import { CRITERION_ID } from "./control.mjs";
import { judgeCriteria, sha256Bytes } from "./off-ramps.mjs";
import { containedRegularFile } from "./paths.mjs";
import { usageCauseCodes } from "./receipt-cost.mjs";

export const PHASE_RESULT_VERSION = "phase-result-v1";
export const PUBLICATION_VERSION = "phase-result-v2";
/** The record's kind for each completion command. */
export const PHASE_RESULT_KINDS = Object.freeze({
  "implementation-ready": "implementation",
  "repair-complete": "repair",
  "verification-result": "verification",
  "final-review-result": "final-review",
});
const JUDGMENT_KINDS = ["verification", "final-review"];
const JUDGMENTS = ["met", "unmet", "waived", "defective"];
const ROUTES = ["blocking", "follow-up", "operator"];
const CLASSES = ["escape", "integration", "new-scope"];
const BOUNDARIES = ["clean-room", "authority", "credential"];
// The grounds that name their subject in a line of text.
const TEXT_GROUNDS = ["suite", "retained", "openFailure", "regression"];
const FINDING_ID = /^F[1-9]\d*$/u;
/** A blocking finding's ground as a briefing and a refusal state its forms. */
export const GROUND_FORMS = `{"criterion": "<id>"}, {"suite": "<name>"}, {"retained": "<the earlier finding>"}, {"openFailure": "<what was wrongly accepted>"}, {"regression": "<the behavior main had>"} or {"boundary": "${BOUNDARIES.join("|")}"}`;

const object = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value)
    ? value
    : undefined;
const oneLine = (value) =>
  typeof value === "string" &&
  value.trim().length > 0 &&
  !/[\p{Cc}\p{Zl}\p{Zp}]/u.test(value);
const count = (value) => Number.isSafeInteger(value) && value >= 0;
const relativePath = (value) =>
  oneLine(value) &&
  !value.startsWith("/") &&
  posix.normalize(value) === value &&
  value !== ".." &&
  !value.startsWith("../");
const lines = (value) => Array.isArray(value) && value.every(oneLine);

/** Every handoff of an order has its own record: the implementation's, each
 * repair's and each reopened handoff's. Its number counts the events of the
 * order's log that began a handoff, the dispatch's own among them, so a
 * later handoff never takes an earlier one's path, across reactivations too. */
export const handoffNumber = (events) =>
  events.filter((event) =>
    ["WorkOrderActivated", "RepairRequested", "HandoffReopened"].includes(
      event?.type,
    ),
  ).length;
export const handoffRecordId = (events) => `handoff-${handoffNumber(events)}`;
/** A handoff's record, in the order's evidence directory. */
export const handoffRecordPath = (root, workOrderId, events) =>
  docRelative(
    root,
    "evidence",
    `${workOrderId}/${handoffRecordId(events)}.json`,
  );
/** A judgment's record, beside its Markdown report. */
export const judgmentRecordPath = (reportPath) =>
  reportPath.replace(/\.md$/u, ".json");

/** The directories of an order's own records: its evidence, its
 * verifications and its final reviews. */
export const orderRecordDirectories = (root, workOrderId) =>
  ["evidence", "verifications", "finalReviews"].map((key) =>
    docRelative(root, key, workOrderId),
  );
/** What a record's `subject` names: the candidate tree and its code
 * identity, both without the order's own record directories, where the
 * record itself and the reports and evidence written beside it live. So
 * writing the record changes neither, in a root that keeps those
 * directories under docs/ and in one that configures them elsewhere. The
 * order's log is in that tree, so every dispatch has a subject of its own
 * and a record copied from another is refused. */
export async function phaseSubject(root, workOrderId) {
  const { gateCodeIdentity, gateTreeHash } =
    await import("./gate-evidence.mjs");
  const exclude = orderRecordDirectories(root, workOrderId);
  return {
    tree: gateTreeHash(root, { exclude }),
    codeIdentity: gateCodeIdentity(root, undefined, { exclude }),
  };
}

/** The record's fields as a briefing and a refusal state them for one
 * dispatch: `kind`, `workOrderId` and `id` as that dispatch has them,
 * `report` the allocated report of a judgment, `evidenceRoot` the order's
 * evidence directory and `criteria` its declared criteria, where readable. */
export function phaseResultFields({
  kind,
  workOrderId,
  id,
  report,
  evidenceRoot,
  criteria = null,
  forms,
}) {
  const declared = criteria?.length
    ? ` (${criteria.map((criterion) => criterion.id).join(", ")})`
    : "";
  return [
    `schemaVersion "${forms ? PUBLICATION_VERSION : PHASE_RESULT_VERSION}"`,
    `kind "${kind}"`,
    `workOrderId "${workOrderId}"`,
    `id "${id}"`,
    JUDGMENT_KINDS.includes(kind)
      ? 'verdict "pass" or "fail", the one the completion command states'
      : 'verdict "ready"',
    'subject {"tree", "codeIdentity"}, the two values on the Subject line that npm run resume -- briefing prints once your writes outside the order\'s own record directories are done',
    'actor {harness, harnessVersion, model, effort, source} from the completion flags. Record --source operator-selected-model-effective-effort-unavailable as "operator-attested". Record ultra, "ultra code" or ultracode as "xhigh" with "mode": "subagents" and the original spelling in "raw". Include "accountLabel" if supplied. An actor mismatch prints the expected object',
    `cost {"entry": <tokens>, "handoff": <tokens>, "source": "<source>"} or {"unknown": true, "cause": "${Object.keys(usageCauseCodes).join("|")}"}`,
    `criteria, one entry for each declared criterion${declared}: {"id", "judgment": "${JUDGMENTS.join("|")}", "ordinal" (a waived or a defective one's record), "class" (a defective one's), "evidence": [<line>, ...], "receipts": [<a live-drive receipt's path from the repository root>, ...]}`,
    ...(JUDGMENT_KINDS.includes(kind)
      ? [
          `findings [{"id": "F<n>", "route": "${ROUTES.join("|")}", "class": "${CLASSES.join("|")}", "summary": "<one line>", "ground", "reproduction"}], a blocking one with its ground (${GROUND_FORMS}) and its reproduction, a file under ${evidenceRoot}/`,
          ...(forms
            ? [
                "unread [{what, risk}, ...], every unchecked item and its risk, most consequential first",
                `on pass only, publication {${publicationFields(forms)}}. Use the limits in What each document says. Name each unsettled follow-up by its decision id. Run npm run release -- render ${workOrderId} before the document gate`,
              ]
            : ["unread [<line>, ...], what you name as unread"]),
          `report "${report}"`,
        ]
      : [
          'selfReview {"found", "fixed", "recorded", "rounds", "unreviewedLines", "reason"}, the review ladder\'s counts and why any lines went unreviewed',
          "report, optional, the path of a Markdown handoff written for people",
        ]),
  ].join("; ");
}

/** What a briefing says of the record a dispatch ends with. */
export const phaseResultBriefing = (path, fields) =>
  `End this phase with the PhaseResult record ${path}, one JSON object with these fields: ${phaseResultFields(fields)}. The Markdown report is for people and no program reads it.`;

/** The record at a dispatch's path, parsed. An absent record is refused
 * naming its path and its fields: a dispatch briefed before records existed
 * is completed by writing its record there once. */
export function readPhaseResult(root, path, directory, fields) {
  const refuse = (problem) => {
    throw new Error(
      `${path}: ${problem}. This dispatch ends with its PhaseResult record at that path, one JSON object with these fields: ${phaseResultFields(fields)}. The Markdown report is for people and no program reads it.`,
    );
  };
  if (!containedRegularFile(join(root, path), directory))
    refuse("the phase's record is absent");
  const bytes = readFileSync(join(root, path));
  let record;
  try {
    record = JSON.parse(bytes.toString("utf8"));
  } catch (error) {
    refuse(`the phase's record is not readable JSON (${error.message})`);
  }
  return { record, digest: sha256Bytes(bytes) };
}

/** The digest of the bytes at a record's path, or null where no contained
 * regular file stands there. */
export function phaseResultDigest(root, path, directory) {
  return typeof path === "string" &&
    containedRegularFile(join(root, path), directory)
    ? sha256Bytes(readFileSync(join(root, path)))
    : null;
}

/** The record a completion event accepted, read back by the path and digest
 * the event holds. Bytes that no longer hash to the digest are refused
 * naming the path: an accepted record is immutable, and a changed one is
 * evidence nobody validated. */
export function readAcceptedPhaseResult(root, event, directory) {
  const { resultPath, resultHash } = event;
  const digest = phaseResultDigest(root, resultPath, directory);
  if (digest !== resultHash)
    throw new Error(
      `the accepted record ${resultPath} is unavailable evidence: ${digest ? `its bytes hash to ${digest}` : "it is absent"}, and its completion accepted ${resultHash}`,
    );
  return JSON.parse(readFileSync(join(root, resultPath), "utf8"));
}

// A source says where the counters came from: it opens with a letter or a
// digit, quotation marks aside, and never with a word that says there is
// none.
const SOURCED =
  /^(?!(?:unknown|unavailable|none|n\/a|tbd|not|is|no)\b)[a-z0-9]/iu;

/** The cost a record states: the entry and handoff counters with their
 * source, or one cause from the closed list, never both and never neither.
 * @returns {string|null} the refusal, or null when the cost is admitted */
export function judgeCost(cost) {
  const fields = object(cost);
  if (!fields) return "is not an object";
  const keys = Object.keys(fields);
  const counters = ["entry", "handoff", "source"].some((key) =>
    keys.includes(key),
  );
  const unknown = ["unknown", "cause"].some((key) => keys.includes(key));
  const codes = Object.keys(usageCauseCodes).join(", ");
  if (counters && unknown)
    return "records counters and a cause code; record one or the other";
  if (counters)
    return keys.length === 3 &&
      count(fields.entry) &&
      count(fields.handoff) &&
      oneLine(fields.source) &&
      SOURCED.test(fields.source.replace(/[`"']/gu, "").trim())
      ? null
      : 'records incomplete counters; the form is {"entry": <tokens>, "handoff": <tokens>, "source": "<source>"}';
  if (unknown)
    return keys.length === 2 &&
      fields.unknown === true &&
      typeof fields.cause === "string" &&
      Object.hasOwn(usageCauseCodes, fields.cause)
      ? null
      : `records an unknown cost without one cause code; the form is {"unknown": true, "cause": "<${Object.keys(usageCauseCodes).join("|")}>"}`;
  return `records neither the entry and handoff counters with their source nor one cause code (${codes})`;
}

/** A finding's ground as the one rule reads it, or null when the entry gives
 * none of the forms exactly. A criterion written as a number is read as its
 * digits. */
export function findingGround(finding) {
  const ground = object(finding?.ground);
  if (!ground) return null;
  const keys = Object.keys(ground);
  if (keys.length !== 1) return null;
  const [key] = keys;
  const value = ground[key];
  if (key === "criterion") {
    const id = Number.isSafeInteger(value) && value > 0 ? String(value) : value;
    return typeof id === "string" && CRITERION_ID.test(id)
      ? { criterion: id }
      : null;
  }
  if (key === "boundary")
    return BOUNDARIES.includes(value) ? { boundary: value } : null;
  return TEXT_GROUNDS.includes(key) && oneLine(value) ? { [key]: value } : null;
}

// A blocking finding names its ground, one of the grounds that return an
// order, and its reproduction, a file under the order's evidence directory.
// `judged` is the record's own judgments by criterion: a ground that names a
// criterion the order does not declare, or one the same record judges met,
// grounds nothing.
function groundProblems(
  findings,
  { declared, judged, evidenceRoot, exists = () => true },
) {
  const problems = [];
  for (const finding of findings) {
    if (finding.route !== "blocking") continue;
    const found = [];
    const ground = findingGround(finding);
    if (!ground) found.push(`no ground (${GROUND_FORMS})`);
    else if (ground.criterion !== undefined) {
      if (declared !== null && !declared.includes(ground.criterion))
        found.push(
          `a ground criterion ${ground.criterion} the order does not declare`,
        );
      else if (judged.get(ground.criterion) === "met")
        found.push(
          `a ground criterion ${ground.criterion} the record judges met`,
        );
    }
    const path = finding.reproduction;
    if (path === undefined)
      found.push(`no reproduction (a file under ${evidenceRoot}/)`);
    else if (!relativePath(path) || !path.startsWith(`${evidenceRoot}/`))
      found.push(
        `a reproduction ${JSON.stringify(path)} that is not a path under ${evidenceRoot}/`,
      );
    else if (!exists(path))
      found.push(`a reproduction ${path} that is not a file`);
    if (found.length)
      problems.push(
        `blocking finding ${finding.id} has ${found.join(" and ")}`,
      );
  }
  return problems;
}

/**
 * Validate one phase's record against its dispatch. `context` is what the
 * command knows: the record's `path`; the `kind`, `workOrderId` and `id` of
 * the dispatch; the `verdict` the command states ("ready" for a handoff);
 * the `subject` the command reads; the completion flags' `actor`; a
 * judgment's allocated `report`; the order's declared `criteria` ({id,
 * text}), or null where they cannot be read; the folded `state`, whose
 * waivers, defect records and retractions a judgment's criteria must agree
 * with; and the order's `evidenceRoot` and `exists`, which says whether a
 * path under it is a file. The stop `finding-ground` has a level the root
 * sets, which the caller reads: this returns the problems and refuses none.
 *
 * Throws one refusal, each fault named by the field or the criterion it
 * concerns. A fault in the record's form (a missing or an unknown field, a
 * list that is none, an entry that lacks a part) is refused at once, since
 * the later checks read what it lacks; the faults of a well-formed record
 * are named together. Returns what the command records: the criteria
 * `met` and `unmet` (every judgment but met), a fail's `returned` criteria
 * and findings, a judgment's `findingCounts`, a handoff's cited `receipts`
 * by criterion, and `groundProblems`, the blocking findings without a
 * ground or a reproduction, which the caller answers at the stop's level.
 */
export function validatePhaseResult(record, context) {
  const {
    path,
    kind,
    workOrderId,
    id,
    verdict,
    subject,
    actor,
    report,
    criteria = null,
    state = {},
    evidenceRoot,
    exists,
  } = context;
  const judgment = JUDGMENT_KINDS.includes(kind);
  const refuse = (problems) => {
    throw new Error(`${path}: ${[problems].flat().join("; ")}`);
  };
  const fields = object(record) ?? refuse("the record is not a JSON object");
  // The shape for the kind: its fields and no other.
  const required = [
    "schemaVersion",
    "kind",
    "workOrderId",
    "id",
    "verdict",
    "subject",
    "actor",
    "cost",
    "criteria",
    ...(judgment ? ["findings", "unread", "report"] : ["selfReview"]),
  ];
  const version =
    kind === "final-review"
      ? (state.finalReviewVersion ?? PHASE_RESULT_VERSION)
      : PHASE_RESULT_VERSION;
  const publication = version === PUBLICATION_VERSION;
  const optional = judgment
    ? publication && verdict === "pass"
      ? ["publication"]
      : []
    : ["report"];
  const shape = [
    ...required
      .filter((key) => !Object.hasOwn(fields, key))
      .map((key) => `missing field ${key}`),
    ...Object.keys(fields)
      .filter((key) => ![...required, ...optional].includes(key))
      .map((key) => `unknown field ${key} in a ${kind} record`),
  ];
  if (publication)
    shape.push(
      ...publicationProblems(
        context.forms,
        { ...fields, verdict },
        context.followups,
      ),
    );
  if (fields.schemaVersion !== version)
    shape.push(`schemaVersion is not "${version}"`);
  if (shape.length) refuse(shape);

  const problems = [];
  // The dispatch the record belongs to.
  if (fields.kind !== kind)
    problems.push(
      `kind is ${JSON.stringify(fields.kind)}; this command completes a ${kind}`,
    );
  if (fields.workOrderId !== workOrderId)
    problems.push(
      `workOrderId is ${JSON.stringify(fields.workOrderId)}; this dispatch is ${workOrderId}'s`,
    );
  if (fields.id !== id)
    problems.push(
      `id is ${JSON.stringify(fields.id)}; this dispatch's allocation is ${id}`,
    );
  if (fields.verdict !== verdict)
    problems.push(
      `verdict is ${JSON.stringify(fields.verdict)}; ${judgment ? `the command states ${verdict}` : 'a handoff\'s is "ready"'}`,
    );
  if (judgment && fields.report !== report)
    problems.push(
      `report is ${JSON.stringify(fields.report)}; this dispatch's report is ${report}`,
    );
  if (!judgment && fields.report !== undefined && !relativePath(fields.report))
    problems.push("report is not a relative path");
  const stated = object(fields.subject);
  if (
    !stated ||
    Object.keys(stated).sort().join() !== "codeIdentity,tree" ||
    typeof stated.tree !== "string" ||
    typeof stated.codeIdentity !== "string"
  )
    problems.push('subject is not {"tree", "codeIdentity"}');
  else {
    const remedy = "npm run resume -- briefing prints the subject as it stands";
    if (stated.tree !== subject.tree)
      problems.push(
        `subject.tree is ${stated.tree}; the command reads the tree ${subject.tree}, so the record was written for another tree (${remedy})`,
      );
    else if (stated.codeIdentity !== subject.codeIdentity)
      problems.push(
        `subject.codeIdentity is ${stated.codeIdentity}; the command reads ${subject.codeIdentity} (${remedy})`,
      );
  }
  if (!isDeepStrictEqual(fields.actor, actor))
    problems.push(
      `actor differs from the completion flags; expected: ${JSON.stringify(actor)}`,
    );
  const cost = judgeCost(fields.cost);
  if (cost) problems.push(`cost ${cost}`);

  // Each criterion's entry, then every declared criterion judged once.
  const judged = new Map();
  const receipts = new Map();
  const evidenced = new Set();
  if (!Array.isArray(fields.criteria)) refuse("criteria is not a list");
  for (const [index, row] of fields.criteria.entries()) {
    const entry = object(row);
    const named = `criteria[${index}]`;
    if (!entry || typeof entry.id !== "string" || !CRITERION_ID.test(entry.id))
      refuse(`${named} needs the id of a criterion`);
    const about = `criterion ${entry.id}`;
    const unknown = Object.keys(entry).filter(
      (key) =>
        ![
          "id",
          "judgment",
          "ordinal",
          "class",
          "evidence",
          "receipts",
        ].includes(key),
    );
    if (unknown.length)
      refuse(`${about} has the unknown field ${unknown.join(", ")}`);
    if (!JUDGMENTS.includes(entry.judgment))
      refuse(`${about} needs a judgment ${JUDGMENTS.join(", ")}`);
    if (!lines(entry.evidence) || !Array.isArray(entry.receipts))
      refuse(
        `${about} needs evidence, a list of one-line strings, and receipts, a list of paths`,
      );
    if (!entry.receipts.every(relativePath))
      refuse(`${about} names a receipt that is not a relative path`);
    const recorded = ["waived", "defective"].includes(entry.judgment);
    if (recorded !== (entry.ordinal !== undefined))
      refuse(
        recorded
          ? `${about} is judged ${entry.judgment} and names no ordinal of its record`
          : `${about} is judged ${entry.judgment} and names an ordinal; only a waived or a defective criterion names its record`,
      );
    if (recorded && !(Number.isSafeInteger(entry.ordinal) && entry.ordinal > 0))
      refuse(`${about} names an ordinal that is not a line of the log`);
    if ((entry.judgment === "defective") !== (entry.class !== undefined))
      refuse(
        entry.judgment === "defective"
          ? `${about} is judged defective and names no class`
          : `${about} names a class; only a defective criterion has one`,
      );
    if (entry.class !== undefined && typeof entry.class !== "string")
      refuse(`${about} names a class that is not a string`);
    if (judged.has(entry.id))
      problems.push(
        `${about} is judged twice; a record judges a criterion once`,
      );
    judged.set(entry.id, entry.judgment);
    if (entry.judgment === "met" && entry.receipts.length)
      receipts.set(entry.id, [...new Set(entry.receipts)]);
    if (entry.evidence.some((line) => /[\p{L}\p{N}]/u.test(line)))
      evidenced.add(entry.id);
  }
  const declared = criteria?.map((criterion) => criterion.id) ?? null;
  if (declared) {
    const missing = declared.filter((id) => !judged.has(id));
    const undeclared = [...judged.keys()].filter(
      (id) => !declared.includes(id),
    );
    if (missing.length)
      problems.push(
        `${missing.map((id) => `criterion ${id}`).join(", ")} ${missing.length === 1 ? "is" : "are"} not judged; a record judges each declared criterion (${declared.join(", ")}) once`,
      );
    if (undeclared.length)
      problems.push(
        `${undeclared.map((id) => `criterion ${id}`).join(", ")} ${undeclared.length === 1 ? "is" : "are"} not declared by ${state.workOrderPath ?? "the order"}`,
      );
  }

  const result = {
    met: [...judged].filter(([, value]) => value === "met").map(([id]) => id),
    unmet: [...judged].filter(([, value]) => value !== "met").map(([id]) => id),
    groundProblems: [],
  };
  if (!judgment) {
    const review = object(fields.selfReview);
    const counts = ["found", "fixed", "recorded", "rounds", "unreviewedLines"];
    if (
      !review ||
      Object.keys(review).sort().join() !==
        [...counts, "reason"].sort().join() ||
      !counts.every((key) => count(review[key])) ||
      typeof review.reason !== "string" ||
      (review.unreviewedLines > 0 && !oneLine(review.reason))
    )
      problems.push(
        'selfReview is not {"found", "fixed", "recorded", "rounds", "unreviewedLines"} as counts with a "reason", which says why any lines went unreviewed',
      );
    if (problems.length) refuse(problems);
    return { ...result, receipts };
  }

  // A judgment's findings and what it could not read.
  if (!Array.isArray(fields.findings)) refuse("findings is not a list");
  if (!publication && !lines(fields.unread))
    refuse("unread is not a list of one-line strings");
  const ids = new Set();
  for (const [index, row] of fields.findings.entries()) {
    const finding = object(row);
    const named = `findings[${index}]`;
    if (
      !finding ||
      typeof finding.id !== "string" ||
      !FINDING_ID.test(finding.id)
    )
      refuse(`${named} needs an id F<n>, n from 1 with no leading zero`);
    const about = `finding ${finding.id}`;
    if (ids.has(finding.id)) refuse(`${about} is listed twice`);
    ids.add(finding.id);
    const unknown = Object.keys(finding).filter(
      (key) =>
        !["id", "route", "class", "summary", "ground", "reproduction"].includes(
          key,
        ),
    );
    if (unknown.length)
      refuse(`${about} has the unknown field ${unknown.join(", ")}`);
    if (!ROUTES.includes(finding.route))
      refuse(`${about} needs a route ${ROUTES.join(", ")}`);
    if (!CLASSES.includes(finding.class))
      refuse(`${about} needs a class ${CLASSES.join(", ")}`);
    if (!oneLine(finding.summary)) refuse(`${about} needs a one-line summary`);
  }
  const blocking = fields.findings.filter(
    (finding) => finding.route === "blocking",
  );
  // A blocking finding whose ground names a criterion disputes its record.
  const disputed = new Set(
    blocking
      .map((finding) => findingGround(finding)?.criterion)
      .filter(Boolean),
  );
  problems.push(
    ...judgeCriteria(
      fields.criteria.map((entry) => ({
        ...entry,
        evidenced: evidenced.has(entry.id),
      })),
      state,
      verdict,
      { criteria, disputed },
    ),
  );
  if (verdict === "pass" && blocking.length)
    problems.push(
      `a pass holds no blocking finding, and ${blocking.map((finding) => `finding ${finding.id}`).join(", ")} ${blocking.length === 1 ? "is" : "are"} blocking; record fail, or route the finding as a follow-up`,
    );
  if (
    verdict === "fail" &&
    !blocking.length &&
    ![...judged.values()].includes("unmet")
  )
    problems.push(
      "a fail names an unmet criterion or a blocking finding: every criterion here is met, waived or defective, and findings lists no blocking entry",
    );
  if (problems.length) refuse(problems);
  return {
    ...result,
    groundProblems: groundProblems(fields.findings, {
      declared,
      judged,
      evidenceRoot,
      exists,
    }),
    findingCounts: Object.fromEntries(
      [...CLASSES, "unclassed"].map((name) => [
        name,
        fields.findings.filter((finding) => finding.class === name).length,
      ]),
    ),
    ...(verdict === "fail"
      ? {
          returned: {
            criteria: [...judged]
              .filter(([, value]) => value === "unmet")
              .map(([id]) => id),
            findings: blocking.map((finding) => ({
              id: finding.id,
              basis: findingGround(finding),
            })),
          },
        }
      : {}),
  };
}

/** The evidence directory of an order, as a record's paths name it. */
export const orderEvidenceRoot = (root, workOrderId) =>
  docRelative(root, "evidence", workOrderId);
/** Whether a path under an order's evidence directory is a regular file
 * contained in it. */
export const evidenceFile = (root, workOrderId) => (path) =>
  containedRegularFile(
    join(root, path),
    docPath(root, "evidence", workOrderId),
  );
