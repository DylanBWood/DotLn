import {
  timestamp,
  validDigest,
  exact,
  parseWithLabel as json,
  ensureDirectory as ensureReceiptDirectory,
  locked as withReceiptLock,
  json as prettyJson,
} from "./helpers.mjs";
import { defaultDocRelative, docRelative, rootPattern } from "./config.mjs";
import {
  appendFileSync,
  existsSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { join, posix } from "node:path";
import {
  buildPlanSubject,
  compareRecutReplacements,
  recutOrder,
  committedReader,
  criticalPathCandidates,
  prefetchCommittedSources,
  hashParts,
  carriedOrderHashMatches,
  planPaths,
  planningPasses,
  planCostDeclaration,
  sha256,
} from "./plan-subject.mjs";
import { checkLocalTerms, screenLocalTerms } from "./terms.mjs";
import { checkRulesRecorded } from "./planning-document.mjs";
import {
  matchLaunchpadIdentifiers,
  matchReviewTerms,
  validateOutwardVocabulary,
} from "./outward-lint.mjs";
import { parseRepositoryDeclaration } from "./work-order-repository.mjs";
import { markdownNodes } from "./markdown-links.mjs";
import { readWorkOrder } from "./work-order-document.mjs";
import { privatePathLines } from "./private-paths.mjs";
import { containedRegularFile } from "./paths.mjs";
import { runGit } from "./git.mjs";
import {
  admittedPair,
  filedOrderBytes,
  orderEpisode,
} from "./recut-rounds.mjs";
import { isCoreRoot } from "./harness-runtime.mjs";
import { CORE_STRUCTURAL_TASKS } from "./generated-artifacts.mjs";
import { readPreflightSuites } from "./handoff-ledger.mjs";
import { validateAccountLabel } from "./control-actor.mjs";
import {
  checkPlanContinuation,
  executionAmendmentSource,
  matchesExecutionAmendment,
  releaseAssignment,
} from "./plan-continuation.mjs";
import { decisionBlocks, readDecisions } from "./meta.mjs";
import {
  checkSequenceTopology,
  criteriaAdvisories,
  readIndex,
} from "../work-orders.mjs";
import { receiptWorkerTypes } from "./worker-launch.mjs";

// Default-layout names for peers and fixtures; the reader and writer below
// resolve the same evidence under a launchpad's configured roots.
export const RECEIPTS = defaultDocRelative("refutations");
export const OVERRIDES = defaultDocRelative(
  "control",
  "plan-refutations.jsonl",
);
const receiptsRoot = (root) => docRelative(root, "refutations");
const overridesPath = (root) =>
  docRelative(root, "control", "plan-refutations.jsonl");
const receiptSchema = "plan-refutation-receipt-v1";
const validReceiptId = (value) =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}-[a-z][a-z0-9-]*-\d{3}$/u.test(value);
// The pre-mechanism redirect records, never read as receipts (WO-172 reads the
// planning receipts' completion times by the same exclusion).
export const MANUAL_RECEIPTS =
  /^2026-09-06-phase-two-redirect(?:-00[2-6])?\.json$/u;
const manual = MANUAL_RECEIPTS;
const stable = (value) =>
  JSON.stringify(value, (_key, item) =>
    item && typeof item === "object" && !Array.isArray(item)
      ? Object.fromEntries(
          Object.keys(item)
            .sort()
            .map((key) => [key, item[key]]),
        )
      : item,
  );
const same = (a, b) => stable(a) === stable(b);
const check = (condition, reason) => {
  if (!condition) throw new Error(reason);
};
const checkPrivatePaths = (name, text, ruleName = name) => {
  const [line] = privatePathLines(ruleName, text);
  if (line !== undefined)
    throw new Error(
      `${name}:${line}: private absolute path; write a repository-relative path or a placeholder such as <home>/, <worktree>/ or <tmp>/`,
    );
};
const text = (value) =>
  typeof value === "string" &&
  value.trim() &&
  value.length <= 4_000 &&
  !/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/u.test(value);
const read = (root, path) => {
  check(
    containedRegularFile(join(root, path), root),
    `expected contained regular evidence: ${path}`,
  );
  return readFileSync(join(root, path), "utf8");
};
const ensureDirectory = (root, path) =>
  ensureReceiptDirectory(
    root,
    path,
    "planning evidence directory must not be a symlink",
  );
const locked = (root, run) =>
  withReceiptLock(
    root,
    receiptsRoot(root),
    "planning",
    "planning evidence directory must not be a symlink",
    run,
  );

const protocol = () =>
  import("../../packages/skeleton/dist/src/plan-refutation-protocol.js");
export const addressedHolds = (result) =>
  result.holdReasons.map((hold) => ({
    id: `hold-${hashParts([hold.workOrderId, hold.criterionId, hold.reason]).slice(7, 31)}`,
    ...hold,
  }));
/** A goal review's known issues under identifiers built as a hold's is. A
 * receipt stores none of them; they are read from its result. */
export const knownIssues = (result) =>
  (result.orders ?? []).flatMap((order) =>
    (order.findings ?? [])
      .filter((finding) => finding.kind === "known-issue")
      .map((finding) => ({
        id: `hold-${hashParts([order.workOrderId, finding.criterionId, finding.reason]).slice(7, 31)}`,
        workOrderId: order.workOrderId,
        criterionId: finding.criterionId,
        reason: finding.reason,
      })),
  );
// A disposition names a hold or a known issue of its receipt; an override
// names a hold alone, because a known issue holds nothing to override.
const disposable = (receipt) => [
  ...receipt.holds,
  ...knownIssues(receipt.result),
];

/** A receipt as its page. `core` is whether the root is core's own, where
 * one order builds the host that judges it; said by no caller, it is not. */
export const renderPlanReceipt = (receipt, core = false) =>
  [
    `# Plan refutation — ${receipt.receiptId}`,
    "",
    `Subject: \`${receipt.subject.hash}\` at committed revision \`${receipt.subject.revision}\`.`,
    "",
    `Pass: \`${receipt.pass.id}\` (${receipt.pass.kind}). Verdict: **${receipt.result.planVerdict}**.`,
    "",
    receipt.episode.kind === "direct-session"
      ? `Review source: direct ${receipt.episode.review ? "harness" : "Codex"} session. Harness version, model and effort: unknown; settings verification: unverified. No CLI launch or transport acceptance is claimed.`
      : `Transport: \`${receipt.episode.transport}\`; harness version: \`${receipt.episode.harnessVersion}\`; model: \`${receipt.episode.model}\`; effort: \`${receipt.episode.effort}\`. Selection source: host-launch; effective model and effort: unknown.`,
    ...(receipt.episode.kind === "direct-session" && receipt.episode.workerType
      ? [
          "",
          `Worker type: \`${receipt.episode.workerType}\` (parent-attested launch type; effective model and effort remain unknown).`,
        ]
      : []),
    "",
    receipt.episode.kind === "direct-session"
      ? `Judgment frozen: ${receipt.episode.completedAt}. Frozen result hash: \`${receipt.episode.resultHash}\`. Local-terms list: **${receipt.localTerms.status}**.`
      : `Dispatched: ${receipt.episode.dispatchedAt}. Completed: ${receipt.episode.completedAt}. Local-terms list: **${receipt.localTerms.status}**.`,
    "",
    receipt.episode.kind === "direct-session"
      ? `Judgment basis: canonical subject and ${receipt.subject.goalReview ? "plan-goal-review-v1" : "plan-refutation-v1"} protocol. Independence is session-attested; context isolation was not enforced and model tools were available. Session statement: ${receipt.episode.statement}`
      : "The subject was compiled from committed vision sections, the roles table, capability rows, and order title/objective/criteria/non-goals. Planner narrative, ledger, earlier verdicts, and model tools were excluded. The host created an empty scratch working directory for this one-shot episode.",
    "",
    core &&
    receipt.subject.orders.some(({ workOrderId }) => workOrderId === "WO-041")
      ? "Self-referential instrument: WO-041 builds this host and is also in its subject. Its order verdict is advisory, never evidence of this mechanism's correctness. Independent executable fixtures and a separate verifier judge the instrument."
      : "This verdict evaluates a planning horizon; it does not verify implementation or confer operator decision authority.",
    "",
    ...(receipt.episode.review
      ? [
          `Scope: ${receipt.episode.review.scope}; dispatch-to-file ${receipt.episode.review.durationMs} ms. Judged ${receipt.episode.review.judgedOrderIds.length} orders and the sequence; carried ${receipt.episode.review.carried.length} unchanged verdicts by order and receipt hash.`,
          "",
        ]
      : []),
    "## Validated result",
    "",
    "```json",
    JSON.stringify(receipt.result, null, 2),
    "```",
    "",
    "## Addressed holds",
    "",
    "```json",
    JSON.stringify(receipt.holds, null, 2),
    "```",
    "",
    "## Dispositions carried from earlier receipts",
    "",
    "```json",
    JSON.stringify(receipt.dispositions, null, 2),
    "```",
    "",
    receipt.subject.goalReview
      ? "Only evidence-backed misalignment holds. Criterion-text-bound dispositions in the planning control log settle findings without another judgment; known issues name reopening observations. This receipt and all historical receipts remain immutable."
      : "Accepted dispositions name changed criteria; they do not discharge holds. Operator overrides exist only in the append-only planning control log, with actor, date, and an ignored capture's SHA-256. No text in this receipt grants an override. This receipt is immutable; a later attempt creates a new pair of files.",
    "",
    `Receipt hash: \`${receipt.receiptHash}\`.`,
    "",
  ].join("\n");

const subjectPrefetch = (root, subject) => ({
  revision: subject.revision,
  paths: [
    planPaths(root).map,
    ...(subject.orders ?? []).map((order) => order.path),
    docRelative(root, "product", "00-vision.md"),
    docRelative(root, "product", "13-uifa-roles.md"),
    docRelative(root, "planning", "capability-table.md"),
    ...(subject.costTable
      ? [
          docRelative(root, "control", "budgets.json"),
          docRelative(root, "planning", "cost-table.json"),
        ]
      : []),
    ...(subject.goalReview
      ? [
          docRelative(root, "product", "07-execution-guide.md"),
          ...criticalPathCandidates(root),
        ]
      : []),
  ],
});

export async function validateReceipt(root, receipt) {
  // The worker types a receipt may name: a fixed set, read whatever the
  // worker table now holds.
  const workerTypes = await receiptWorkerTypes();
  check(
    exact(receipt, [
      "schemaVersion",
      "receiptId",
      "pass",
      "ordinal",
      "previousReceiptHash",
      "subject",
      "episode",
      "result",
      "holds",
      "dispositions",
      "localTerms",
      "receiptHash",
    ]) && receipt.schemaVersion === receiptSchema,
    "closed receipt shape required",
  );
  check(
    validReceiptId(receipt.receiptId) &&
      Number.isInteger(receipt.ordinal) &&
      receipt.ordinal > 0,
    "receipt address or ordinal",
  );
  check(
    exact(receipt.pass, ["id", "kind", "heading"]) &&
      /^[a-z][a-z0-9-]{0,100}$/u.test(receipt.pass.id) &&
      ["planning", "evidence"].includes(receipt.pass.kind) &&
      (receipt.pass.kind === "planning"
        ? text(receipt.pass.heading) &&
          receipt.pass.id ===
            planningPasses(`## ${receipt.pass.heading}`)[0]?.id
        : receipt.pass.heading === null),
    "receipt planning-pass identity",
  );
  const { receiptHash, ...payload } = receipt;
  check(
    receiptHash === sha256(JSON.stringify(payload)),
    "receipt digest mismatch",
  );
  check(
    same(
      receipt.subject,
      buildPlanSubject(root, receipt.subject.revision, {
        goalReview: Boolean(receipt.subject.goalReview),
        // A receipt filed before the separate-track projection carries no
        // separateTrack key and is rebuilt by the rule it was filed under.
        separateTrack: receipt.subject.separateTrack !== undefined,
      }),
    ),
    "receipt subject does not match committed sources",
  );
  const { validatePlanResult } = await protocol();
  check(
    same(receipt.result, validatePlanResult(receipt.result, receipt.subject)),
    "receipt verdict omitted a constructed hold",
  );
  check(
    same(receipt.holds, addressedHolds(receipt.result)),
    "hold addresses differ from validated result",
  );
  const e = receipt.episode;
  if (e?.kind === "direct-session") {
    check(
      exact(e, [
        "kind",
        ...(e.workerType !== undefined ? ["workerType"] : []),
        "harness",
        "harnessVersion",
        "model",
        "effort",
        "settingsVerification",
        "profileId",
        "completedAt",
        "resultHash",
        "judgmentBasis",
        "independence",
        "contextIsolation",
        "modelTools",
        "statement",
        ...(e.review ? ["review"] : []),
      ]) &&
        (e.review
          ? ["codex", "claude-code", "unknown"].includes(e.harness)
          : e.harness === "codex") &&
        (e.workerType === undefined || workerTypes.includes(e.workerType)) &&
        e.harnessVersion === "unknown" &&
        e.model === "unknown" &&
        e.effort === "unknown" &&
        e.settingsVerification === "unverified" &&
        e.profileId === "plan-refutation-v1" &&
        timestamp(e.completedAt) &&
        e.resultHash === sha256(prettyJson(receipt.result)) &&
        e.judgmentBasis === "canonical-subject-and-protocol" &&
        e.independence === "session-attested" &&
        e.contextIsolation === "not-enforced" &&
        e.modelTools === "available" &&
        text(e.statement),
      "direct-session provenance or frozen result hash invalid",
    );
    if (e.review) {
      const r = e.review;
      check(
        exact(r, [
          "scope",
          "judgedOrderIds",
          "carried",
          "dispatchedAt",
          "durationMs",
        ]) &&
          ["pass", "full"].includes(r.scope) &&
          timestamp(r.dispatchedAt) &&
          r.durationMs ===
            Date.parse(e.completedAt) - Date.parse(r.dispatchedAt) &&
          r.durationMs >= 0 &&
          Array.isArray(r.judgedOrderIds) &&
          Array.isArray(r.carried),
        "invalid direct scope or timing",
      );
      const ids = [
        ...r.judgedOrderIds,
        ...r.carried.map((row) => row.workOrderId),
      ];
      check(
        ids.length === receipt.subject.orders.length &&
          new Set(ids).size === ids.length &&
          receipt.subject.orders.every((order) =>
            ids.includes(order.workOrderId),
          ) &&
          (r.scope !== "full" || !r.carried.length),
        "direct scope must cover every order exactly once",
      );
      for (const row of r.carried)
        check(
          exact(row, [
            "workOrderId",
            "orderHash",
            "receiptId",
            "receiptHash",
          ]) &&
            validDigest(row.orderHash) &&
            validDigest(row.receiptHash) &&
            validReceiptId(row.receiptId),
          "invalid carried verdict address",
        );
    }
  } else {
    check(
      exact(e, [
        "transport",
        "harnessVersion",
        "model",
        "effort",
        "selectionSource",
        "effectiveModel",
        "effectiveEffort",
        "dispatchedAt",
        "completedAt",
        "semanticHash",
        "commandReceipt",
        ...(e.mode ? ["mode"] : []),
        ...(e.raw ? ["raw"] : []),
      ]) &&
        ["fake", "claude-cli-print", "codex-cli-exec"].includes(e.transport) &&
        text(e.harnessVersion) &&
        /^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,99}$/u.test(e.model) &&
        text(e.effort) &&
        (!e.mode || e.mode === "subagents") &&
        (!e.raw || text(e.raw)) &&
        e.selectionSource === "host-launch" &&
        e.effectiveModel === "unknown" &&
        e.effectiveEffort === "unknown" &&
        timestamp(e.dispatchedAt) &&
        timestamp(e.completedAt) &&
        Date.parse(e.completedAt) >= Date.parse(e.dispatchedAt) &&
        text(e.semanticHash),
      "episode provenance invalid",
    );
    check(
      exact(e.commandReceipt, ["commandId", "transport", "acceptedAt"]) &&
        text(e.commandReceipt.commandId) &&
        e.commandReceipt.transport === e.transport &&
        Number.isFinite(e.commandReceipt.acceptedAt) &&
        e.commandReceipt.acceptedAt >= Date.parse(e.dispatchedAt) &&
        e.commandReceipt.acceptedAt <= Date.parse(e.completedAt),
      "transport acceptance receipt invalid",
    );
  }
  check(
    exact(receipt.localTerms, ["status"]) &&
      ["present", "unavailable"].includes(receipt.localTerms.status),
    "local-terms presence missing",
  );
  check(
    Array.isArray(receipt.dispositions) && receipt.dispositions.length <= 300,
    "dispositions must be a bounded array",
  );
  for (const d of receipt.dispositions)
    check(
      exact(d, [
        "receiptId",
        "holdId",
        "kind",
        "date",
        "workOrderId",
        "criterionId",
        "change",
      ]) &&
        validReceiptId(d.receiptId) &&
        /^hold-[0-9a-f]{24}$/u.test(d.holdId) &&
        d.kind === "accepted" &&
        /^\d{4}-\d{2}-\d{2}$/u.test(d.date) &&
        Number.isFinite(Date.parse(d.date)) &&
        text(d.change),
      "only dated accepted dispositions belong in a receipt",
    );
  return receipt;
}

const criterion = (subject, hold) =>
  subject.orders
    .find(({ workOrderId }) => workOrderId === hold.workOrderId)
    ?.criteria.find(({ id }) => id === hold.criterionId)?.text;
const MEANINGFUL_CACHE_ENTRIES = 512;
const MEANINGFUL_CACHE_BYTES = 1024 * 1024;
const meaningfulCache = new Map();
let meaningfulCacheBytes = 0;
const meaningful = (value) => {
  const prior = meaningfulCache.get(value);
  if (prior !== undefined) {
    meaningfulCache.delete(value);
    meaningfulCache.set(value, prior);
    return prior;
  }
  const normalized = value?.normalize("NFKC").replace(/\s+/gu, " ").trim();
  if (typeof value !== "string") return normalized;
  // Count both strings as UTF-16 storage; oversized inputs never enter the
  // cache. Missing values retain the original optional-chaining behavior.
  const bytes = 2 * (value.length + normalized.length);
  if (bytes <= MEANINGFUL_CACHE_BYTES) {
    while (
      meaningfulCache.size >= MEANINGFUL_CACHE_ENTRIES ||
      meaningfulCacheBytes + bytes > MEANINGFUL_CACHE_BYTES
    ) {
      const [old, result] = meaningfulCache.entries().next().value;
      meaningfulCache.delete(old);
      meaningfulCacheBytes -= 2 * (old.length + result.length);
    }
    meaningfulCache.set(value, normalized);
    meaningfulCacheBytes += bytes;
  }
  return normalized;
};
export const criterionHash = (value) => sha256(meaningful(value) ?? "");
export const isGoalReview = (receipt) =>
  receipt.result.schemaVersion === "plan-goal-review-v1";

/** A goal hold may be repaired in its Cost field alongside its criterion. */
const repairedCostBinding = (root, receipt, hold) => {
  if (!receipt.subject.goalReview) return {};
  const path = receipt.subject.orders.find(
    (row) => row.workOrderId === hold.workOrderId,
  ).path;
  const before = planCostDeclaration(
    committedReader(root, receipt.subject.revision).read(path),
  );
  const after = planCostDeclaration(read(root, path));
  return before === after
    ? {}
    : { sourceCostHash: sha256(before), costHash: sha256(after) };
};

/** Both historical dispositions and new control events bind accepted text. */
export function criterionDispositions(receipts, events) {
  const bindings = events.flatMap((event) => {
    if (
      ["PlanExecutionAmended", "PlanExecutionAmendmentWithdrawn"].includes(
        event.type,
      )
    )
      return [];
    if (event.schemaVersion === 2) return [event];
    const receipt = receipts.find(
      (row) =>
        row.receiptId === event.receiptId &&
        row.receiptHash === event.receiptHash,
    );
    const hold = receipt?.holds.find((row) => row.id === event.holdId);
    return hold
      ? [
          {
            ...event,
            workOrderId: hold.workOrderId,
            criterionId: hold.criterionId,
            sourceCriterionHash: criterionHash(
              criterion(receipt.subject, hold),
            ),
            criterionHash: criterionHash(criterion(receipt.subject, hold)),
          },
        ]
      : [];
  });
  for (const receipt of receipts)
    for (const disposition of receipt.dispositions) {
      const source = receipts.find(
        (row) => row.receiptId === disposition.receiptId,
      );
      const hold = source?.holds.find((row) => row.id === disposition.holdId);
      if (hold)
        bindings.push({
          ...disposition,
          recordedAt: receipt.episode.completedAt,
          sourceCriterionHash: criterionHash(criterion(source.subject, hold)),
          criterionHash: criterionHash(criterion(receipt.subject, hold)),
        });
    }
  return bindings;
}
const isDisposed = (hold, subject, bindings) =>
  bindings.some(
    (binding) =>
      binding.workOrderId === hold.workOrderId &&
      binding.criterionId === hold.criterionId &&
      binding.criterionHash === criterionHash(criterion(subject, hold)),
  );

/** The control-log rows a receipt is read under: those recorded by the time
 * its episode completed. The writer stores a result under the same rows, so
 * a row recorded later changes neither what a receipt stored nor how it is
 * read back. */
const rowsUpTo = (rows, completedAt) =>
  rows.filter((row) => !(row.recordedAt > completedAt));

export function applyPlanDispositions(result, subject, receipts, events) {
  if (result.schemaVersion !== "plan-goal-review-v1") return result;
  const bindings = criterionDispositions(receipts, events);
  return {
    ...result,
    orders: result.orders.map((order) => {
      const findings = order.findings.map((finding) =>
        isDisposed(
          { ...finding, workOrderId: order.workOrderId },
          subject,
          bindings,
        )
          ? {
              ...finding,
              kind: "known-issue",
              evidence: null,
              reopenWhen:
                finding.reopenWhen ??
                "A new observed failure warrants reopening the accepted criterion text at a later planning pass.",
            }
          : finding,
      );
      return {
        ...order,
        findings,
        verdict:
          order.verdict === "misaligned" &&
          findings.some((finding) => finding.kind !== "known-issue")
            ? "misaligned"
            : findings.length
              ? "aligned-with-findings"
              : "aligned",
      };
    }),
  };
}

export function requireChangedPlanEvidence(pass, subject, history) {
  const prior = [...history]
    .reverse()
    .find((row) => row.pass.id === pass.id && isGoalReview(row));
  check(
    !prior ||
      prior.subject.goalReview.evidenceHash !== subject.goalReview.evidenceHash,
    "one judgment per pass; dispositions settle repairs, and another judgment requires changed observed evidence",
  );
}

export function admitReceipt(receipt, history, overrides = []) {
  for (const carried of receipt.episode.review?.carried ?? []) {
    const prior = [...history]
      .reverse()
      .find((row) =>
        row.subject.orders.some(
          (order) => order.workOrderId === carried.workOrderId,
        ),
      );
    const order = receipt.subject.orders.find(
      (row) => row.workOrderId === carried.workOrderId,
    );
    const previousOrder = prior?.subject.orders.find(
      (row) => row.workOrderId === carried.workOrderId,
    );
    check(
      prior?.receiptId === carried.receiptId &&
        prior?.receiptHash === carried.receiptHash &&
        carriedOrderHashMatches(order, previousOrder, carried.orderHash) &&
        same(
          receipt.result.orders.find(
            (row) => row.workOrderId === carried.workOrderId,
          ),
          (isGoalReview(receipt)
            ? applyPlanDispositions(
                prior.result,
                receipt.subject,
                history,
                // A row recorded after this receipt's episode cannot
                // change what the receipt carried: its stored verdict was
                // made under the rows up to then.
                rowsUpTo(overrides, receipt.episode.completedAt),
              )
            : prior.result
          ).orders.find((row) => row.workOrderId === carried.workOrderId),
        ),
      "carried verdict must be the latest unchanged order judgment",
    );
  }
  const ordered = [...history].sort((a, b) => a.ordinal - b.ordinal);
  const latest = ordered.at(-1);
  check(
    receipt.ordinal === ordered.length + 1 &&
      receipt.previousReceiptHash === (latest?.receiptHash ?? null),
    "receipt chain must append without gaps",
  );
  const prior = ordered.filter((item) =>
    receipt.pass.kind === "planning"
      ? item.pass.kind === "planning"
      : item.pass.id === receipt.pass.id,
  );
  const samePass = prior.filter((item) => item.pass.id === receipt.pass.id);
  check(
    !samePass.length || samePass.at(-1).subject.hash !== receipt.subject.hash,
    "same subject cannot be re-rolled",
  );
  if (isGoalReview(receipt)) {
    requireChangedPlanEvidence(receipt.pass, receipt.subject, prior);
    const bindings = criterionDispositions(history, overrides).filter(
      (row) => row.recordedAt <= receipt.episode.completedAt,
    );
    check(
      !receipt.holds.some((hold) =>
        isDisposed(hold, receipt.subject, bindings),
      ),
      "a disposition already binds this criterion text; preserve it as a known issue instead of re-raising the hold",
    );
    for (const disposition of receipt.dispositions)
      check(
        history.some(
          (old) =>
            old.receiptId === disposition.receiptId &&
            old.holds.some(
              (hold) =>
                hold.id === disposition.holdId &&
                hold.workOrderId === disposition.workOrderId &&
                hold.criterionId === disposition.criterionId,
            ),
        ),
        "disposition names no prior hold",
      );
    return;
  }
  const used = new Set();
  const overridden = (old, hold) =>
    overrides.some(
      (event) =>
        event.receiptId === old.receiptId &&
        event.receiptHash === old.receiptHash &&
        event.holdId === hold.id &&
        event.recordedAt >= old.episode.completedAt &&
        event.recordedAt <= receipt.episode.completedAt,
    );
  for (const old of prior.filter(
    (item) => item.result.planVerdict === "hold",
  )) {
    const unresolved = old.holds.filter((hold) => !overridden(old, hold));
    check(
      !unresolved.length ||
        old.holds.some(
          (hold) =>
            meaningful(criterion(old.subject, hold)) !==
              meaningful(criterion(receipt.subject, hold)) &&
            criterion(receipt.subject, hold) !== undefined,
        ),
      "fresh receipt changed only outside the held criteria",
    );
    for (const hold of old.holds) {
      const key = `${old.receiptId}:${hold.id}`;
      const dispositions = receipt.dispositions.filter(
        (d) => d.receiptId === old.receiptId && d.holdId === hold.id,
      );
      check(dispositions.length <= 1, "duplicate accepted disposition");
      const d = dispositions[0];
      if (d) {
        check(
          d.workOrderId === hold.workOrderId &&
            d.criterionId === hold.criterionId &&
            meaningful(criterion(old.subject, hold)) !==
              meaningful(criterion(receipt.subject, hold)) &&
            criterion(receipt.subject, hold) !== undefined &&
            d.date >= old.episode.completedAt.slice(0, 10) &&
            d.date <= receipt.episode.completedAt.slice(0, 10),
          "accepted disposition must identify a changed held criterion and its date",
        );
        used.add(key);
      } else
        check(
          overridden(old, hold) ||
            receipt.holds.some((current) => same(current, hold)),
          `prior hold has no accepted disposition or exact repetition: ${key}`,
        );
    }
  }
  check(
    receipt.dispositions.every((d) => used.has(`${d.receiptId}:${d.holdId}`)),
    "disposition names no prior hold",
  );
}

export async function readReceipts(root) {
  const committed = committedReader(root);
  const committedPaths = committed.paths.filter(
    (path) =>
      path.startsWith(`${receiptsRoot(root)}/`) &&
      validReceiptId(
        path
          .slice(receiptsRoot(root).length + 1)
          .replace(/\.(?:md|json)$/u, ""),
      ) &&
      !manual.test(
        path.slice(receiptsRoot(root).length + 1).replace(/\.md$/u, ".json"),
      ),
  );
  for (const path of committedPaths) read(root, path); // Deleting committed evidence cannot reset the attempt count.
  if (!existsSync(join(root, receiptsRoot(root)))) return [];
  // Read immutable receipt bytes in bounded batches, then compare every
  // workspace file as before. Keep this result even if subject reads evict
  // entries from the shared blob cache while receipts are validated.
  const committedSources = committed.readMany(committedPaths);
  const inputs = readdirSync(join(root, receiptsRoot(root)))
    .sort()
    .filter((name) => name.endsWith(".json") && !manual.test(name))
    .map((name) => {
      const path = `${receiptsRoot(root)}/${name}`;
      const source = read(root, path);
      return { name, path, source, receipt: json(source, path) };
    });
  prefetchCommittedSources(
    root,
    inputs.flatMap(({ receipt }) => {
      const subject = receipt?.subject;
      return subject &&
        Array.isArray(subject.orders) &&
        subject.orders.every((order) => order && typeof order.path === "string")
        ? [subjectPrefetch(root, subject)]
        : [];
    }),
  );
  const receipts = [];
  const core = isCoreRoot(root);
  for (const { name, path, source, receipt: input } of inputs) {
    const receipt = await validateReceipt(root, input);
    check(name === `${receipt.receiptId}.json`, "receipt filename mismatch");
    const mdPath = `${receiptsRoot(root)}/${receipt.receiptId}.md`;
    const markdown = read(root, mdPath);
    check(
      markdown === renderPlanReceipt(receipt, core) ||
        // An instance's page of an earlier release reads too: the kit then
        // wrote core's sentence in every root, and a receipt is never
        // rewritten (WO-276).
        (!core && markdown === renderPlanReceipt(receipt, true)),
      "immutable Markdown differs from its receipt",
    );
    for (const [file, bytes] of [
      [path, source],
      [mdPath, markdown],
    ])
      if (committed.paths.includes(file))
        check(
          bytes === committedSources.get(file),
          "committed receipt was edited; append a new receipt",
        );
    receipts.push(receipt);
  }
  const seen = [];
  const overrides = readOverrides(root);
  for (const receipt of receipts.sort((a, b) => a.ordinal - b.ordinal)) {
    admitReceipt(receipt, seen, overrides);
    seen.push(receipt);
  }
  return seen;
}

export async function writePlanReceipt(
  root,
  { pass, slug, subject, episode, dispositions = [] },
) {
  return locked(root, async () => {
    check(
      /^[a-z][a-z0-9-]{0,70}$/u.test(slug),
      "receipt slug must be a public lowercase label",
    );
    if (episode.kind === "direct-session" && pass.kind === "planning") {
      const current = buildPlanSubject(root, "HEAD", {
        goalReview: Boolean(subject.goalReview),
      });
      check(
        subject.hash === current.hash &&
          current.hash ===
            buildPlanSubject(root, "HEAD", {
              workspace: true,
              goalReview: Boolean(subject.goalReview),
            }).hash,
        "direct-session planning receipt requires the current committed and workspace subject",
      );
    }
    const history = await readReceipts(root);
    const ordinal = history.length + 1;
    const receiptId = `${episode.completedAt.slice(0, 10)}-${slug}-${String(ordinal).padStart(3, "0")}`;
    const { result: rawResult, ...provenance } = episode;
    const { validatePlanResult } = await protocol();
    const result = validatePlanResult(
      applyPlanDispositions(
        rawResult,
        subject,
        history,
        rowsUpTo(readOverrides(root), episode.completedAt),
      ),
      subject,
    );
    if (provenance.kind === "direct-session" && subject.goalReview)
      provenance.resultHash = sha256(prettyJson(result));
    const localTerms = screenLocalTerms(root, [
      { name: "validated-result", text: JSON.stringify(result) },
      {
        name: "receipt-metadata",
        text: JSON.stringify({ pass, slug, provenance, dispositions }),
      },
    ]);
    const payload = {
      schemaVersion: receiptSchema,
      receiptId,
      pass,
      ordinal,
      previousReceiptHash: history.at(-1)?.receiptHash ?? null,
      subject,
      episode: provenance,
      result,
      holds: addressedHolds(result),
      dispositions,
      // The receipt records the list's presence alone; its term count is the
      // checker's own observation and not part of the receipt schema.
      localTerms: { status: localTerms.status },
    };
    const receipt = {
      ...payload,
      receiptHash: sha256(JSON.stringify(payload)),
    };
    await validateReceipt(root, receipt);
    admitReceipt(receipt, history, readOverrides(root));
    const md = renderPlanReceipt(receipt, isCoreRoot(root));
    // Includes copied standard/order prose as well as validated model text.
    screenLocalTerms(root, [
      { name: "receipt.json", text: JSON.stringify(receipt) },
      { name: "receipt.md", text: md },
    ]);
    const serialized = prettyJson(receipt);
    checkPrivatePaths("receipt.json", serialized);
    checkPrivatePaths("receipt.md", md);
    for (const ext of ["json", "md"])
      check(
        !existsSync(join(root, receiptsRoot(root), `${receiptId}.${ext}`)),
        "receipt address already exists",
      );
    writeFileSync(
      join(root, receiptsRoot(root), `${receiptId}.json`),
      serialized,
      { flag: "wx", mode: 0o644 },
    );
    writeFileSync(join(root, receiptsRoot(root), `${receiptId}.md`), md, {
      flag: "wx",
      mode: 0o644,
    });
    return receipt;
  });
}

const actorValid = (actor) => {
  check(actor && typeof actor === "object", "override actor missing");
  const keys = [
    "harness",
    "harnessVersion",
    "model",
    "effort",
    "source",
    ...("raw" in actor ? ["raw"] : []),
    ...("accountLabel" in actor ? ["accountLabel"] : []),
  ];
  check(
    exact(actor, keys) &&
      keys.every((key) => text(actor[key])) &&
      ["self-reported", "harness-readback", "operator-attested"].includes(
        actor.source,
      ) &&
      ["low", "medium", "high", "xhigh", "max", "unknown"].includes(
        actor.effort,
      ) &&
      (["claude-code", "codex-cli", "copilot-cli", "human"].includes(
        actor.harness,
      ) ||
        /^other:[A-Za-z0-9][A-Za-z0-9._-]*$/u.test(actor.harness)),
    "invalid override actor",
  );
  validateAccountLabel(actor.accountLabel);
};
export function readOverrides(root) {
  const committed = committedReader(root);
  if (!existsSync(join(root, overridesPath(root)))) {
    check(
      !committed.paths.includes(overridesPath(root)),
      "committed planning control log is missing",
    );
    return [];
  }
  const source = read(root, overridesPath(root));
  check(
    source === "" || source.endsWith("\n"),
    "partial override control event",
  );
  if (committed.paths.includes(overridesPath(root)))
    check(
      source.startsWith(committed.read(overridesPath(root))),
      "planning control log is not append-only",
    );
  return source
    .split("\n")
    .map((line, index) => ({ line, ordinal: index + 1 }))
    .filter(({ line }) => line)
    .map(({ line, ordinal }) => {
      const event = json(line, "planning control log");
      Object.defineProperty(event, "rowOrdinal", { value: ordinal });
      if (event.type === "PlanExecutionAmendmentWithdrawn") {
        check(
          exact(event, [
            "schemaVersion",
            "type",
            "recordedAt",
            "workOrderId",
            "rowOrdinalWithdrawn",
            "amendmentHash",
            "receiptHash",
            "sourceOrderHash",
            "orderHash",
            "reason",
          ]) &&
            event.schemaVersion === 4 &&
            timestamp(event.recordedAt) &&
            /^WO-\d{3}$/u.test(event.workOrderId) &&
            Number.isSafeInteger(event.rowOrdinalWithdrawn) &&
            event.rowOrdinalWithdrawn > 0 &&
            event.rowOrdinalWithdrawn < ordinal &&
            [
              event.amendmentHash,
              event.receiptHash,
              event.sourceOrderHash,
              event.orderHash,
            ].every(validDigest) &&
            text(event.reason),
          "invalid execution-amendment withdrawal",
        );
        return event;
      }
      if (event.type === "PlanExecutionAmended") {
        const workerBound = event.schemaVersion === 5;
        const authority = workerBound
          ? ["recut"]
          : ["decisionId", "decisionHash"];
        check(
          exact(event, [
            "schemaVersion",
            "type",
            "recordedAt",
            "receiptId",
            "receiptHash",
            "workOrderId",
            "sourceOrderHash",
            "orderHash",
            "orderLength",
            ...authority,
            "reason",
          ]) &&
            (workerBound || event.schemaVersion === 3) &&
            Number.isSafeInteger(event.orderLength) &&
            event.orderLength > 0 &&
            timestamp(event.recordedAt) &&
            validReceiptId(event.receiptId) &&
            /^WO-\d{3}$/u.test(event.workOrderId) &&
            (workerBound
              ? validRecutBinding(event.recut)
              : new RegExp(`^${event.workOrderId}-D\\d{3}$`, "u").test(
                  event.decisionId,
                ) && validDigest(event.decisionHash)) &&
            [event.receiptHash, event.sourceOrderHash, event.orderHash].every(
              validDigest,
            ) &&
            text(event.reason),
          "invalid execution-amendment event",
        );
        return event;
      }
      if (event.schemaVersion === 2) {
        const override = event.type === "PlanHoldOverridden";
        check(
          exact(event, [
            "schemaVersion",
            "type",
            "recordedAt",
            "receiptId",
            "receiptHash",
            "holdId",
            "reason",
            "workOrderId",
            "criterionId",
            "sourceCriterionHash",
            "criterionHash",
            ...("sourceCostHash" in event || "costHash" in event
              ? ["sourceCostHash", "costHash"]
              : []),
            ...(override ? ["actor", "captureHash"] : []),
          ]) &&
            ["PlanHoldDisposed", "PlanHoldOverridden"].includes(event.type) &&
            timestamp(event.recordedAt) &&
            validReceiptId(event.receiptId) &&
            validDigest(event.receiptHash) &&
            /^hold-[0-9a-f]{24}$/u.test(event.holdId) &&
            text(event.reason) &&
            /^WO-\d{3}$/u.test(event.workOrderId) &&
            /^criterion:\d+$/u.test(event.criterionId) &&
            validDigest(event.sourceCriterionHash) &&
            validDigest(event.criterionHash) &&
            (!("sourceCostHash" in event || "costHash" in event) ||
              (validDigest(event.sourceCostHash) &&
                validDigest(event.costHash))),
          "invalid criterion-bound disposition event",
        );
        if (override)
          check(
            validDigest(event.captureHash) &&
              event.actor &&
              ["harness", "harnessVersion", "model", "effort", "source"].every(
                (key) => text(event.actor[key]),
              ),
            "invalid override provenance",
          );
        return event;
      }
      check(
        exact(event, [
          "schemaVersion",
          "type",
          "recordedAt",
          "receiptId",
          "receiptHash",
          "holdId",
          "reason",
          "actor",
          "captureHash",
        ]) &&
          event.schemaVersion === 1 &&
          event.type === "PlanHoldOverridden" &&
          timestamp(event.recordedAt) &&
          validReceiptId(event.receiptId) &&
          validDigest(event.receiptHash) &&
          /^hold-[0-9a-f]{24}$/u.test(event.holdId) &&
          text(event.reason) &&
          validDigest(event.captureHash),
        "invalid override control event",
      );
      actorValid(event.actor);
      return event;
    })
    .map((event, _index, events) => {
      if (event.type === "PlanExecutionAmendmentWithdrawn") {
        const target = events.find(
          (row) => row.rowOrdinal === event.rowOrdinalWithdrawn,
        );
        check(
          target?.type === "PlanExecutionAmended" &&
            event.recordedAt >= target.recordedAt &&
            target.workOrderId === event.workOrderId &&
            sha256(stable(target)) === event.amendmentHash &&
            ["receiptHash", "sourceOrderHash", "orderHash"].every(
              (key) => target[key] === event[key],
            ),
          `execution-amendment withdrawal binding differs at row ${event.rowOrdinal}`,
        );
      }
      return event;
    });
}

export async function overridePlanHold(
  root,
  {
    receiptId,
    holdId,
    reason,
    actor = {
      harness: "unknown",
      harnessVersion: "unknown",
      model: "unknown",
      effort: "unknown",
      source: "unknown",
    },
    capture,
    captureHash,
    now = () => new Date().toISOString(),
  },
) {
  return locked(root, async () => {
    check(
      validDigest(captureHash ?? ""),
      "override requires --capture-hash sha256:<digest> of the operator instruction",
    );
    check(
      typeof capture === "string" &&
        new RegExp(
          `^${rootPattern(root, "intake")}/(?:[a-zA-Z0-9._-]+/)*[a-zA-Z0-9._-]+$`,
          "u",
        ).test(capture) &&
        !capture.split("/").includes(".."),
      "override requires an ignored intake capture",
    );
    const captured = read(root, capture);
    check(
      captured.trim() && sha256(captured) === captureHash,
      "operator capture hash mismatch",
    );
    runGit(root, ["check-ignore", "-q", "--", capture]);
    check(
      !committedReader(root).paths.includes(capture) &&
        !runGit(root, ["ls-files", "--", capture]),
      "operator capture must remain untracked",
    );
    check(
      actor &&
        ["harness", "harnessVersion", "model", "effort", "source"].every(
          (key) => text(actor[key]),
        ),
      "override actor fields must be present",
    );
    check(text(reason), "override reason is required");
    const receipts = await readReceipts(root);
    const receipt = receipts.find((item) => item.receiptId === receiptId);
    check(
      receipt?.holds.some(({ id }) => id === holdId),
      "override must name a recorded receipt and hold",
    );
    const prior = readOverrides(root);
    check(
      !prior.some(
        (event) => event.receiptId === receiptId && event.holdId === holdId,
      ),
      "hold already overridden",
    );
    const recordedAt = now();
    check(
      timestamp(recordedAt) && recordedAt >= receipt.episode.completedAt,
      "override timestamp precedes its receipt",
    );
    const event = {
      schemaVersion: 2,
      type: "PlanHoldOverridden",
      recordedAt,
      receiptId,
      receiptHash: receipt.receiptHash,
      holdId,
      reason,
      actor,
      captureHash,
      ...repairedCostBinding(
        root,
        receipt,
        receipt.holds.find((row) => row.id === holdId),
      ),
      workOrderId: receipt.holds.find((row) => row.id === holdId).workOrderId,
      criterionId: receipt.holds.find((row) => row.id === holdId).criterionId,
      sourceCriterionHash: criterionHash(
        criterion(
          receipt.subject,
          receipt.holds.find((row) => row.id === holdId),
        ),
      ),
      criterionHash: criterionHash(
        criterion(
          buildPlanSubject(root, "HEAD", {
            workspace: true,
            goalReview: Boolean(receipt.subject.goalReview),
          }),
          receipt.holds.find((row) => row.id === holdId),
        ),
      ),
    };
    screenLocalTerms(root, [
      { name: "override-event", text: JSON.stringify(event) },
    ]);
    checkPrivatePaths(
      "override-event",
      `${JSON.stringify(event)}\n`,
      "event.jsonl",
    );
    ensureDirectory(root, docRelative(root, "control"));
    appendFileSync(
      join(root, overridesPath(root)),
      `${JSON.stringify(event)}\n`,
      {
        mode: 0o644,
      },
    );
    return event;
  });
}

/** Record the repair once; no worker or replacement judgment is needed. */
export async function disposePlanHold(
  root,
  { receiptId, holdId, reason, now = () => new Date().toISOString() },
) {
  return locked(root, async () => {
    const receipts = await readReceipts(root);
    const receipt = receipts.find((row) => row.receiptId === receiptId);
    const named = receipt ? disposable(receipt) : [];
    const hold = named.find((row) => row.id === holdId);
    check(
      hold && text(reason),
      receipt && text(reason)
        ? `disposition requires a recorded hold or known issue of ${receiptId} (${named.map((row) => row.id).join(", ") || "it has none"})`
        : "disposition requires a recorded hold and reason",
    );
    const current = buildPlanSubject(root, "HEAD", {
      workspace: true,
      goalReview: Boolean(receipt.subject.goalReview),
    });
    check(
      criterion(current, hold) !== undefined,
      "disposed criterion must remain in the current subject",
    );
    const event = {
      schemaVersion: 2,
      type: "PlanHoldDisposed",
      recordedAt: now(),
      receiptId,
      receiptHash: receipt.receiptHash,
      holdId,
      reason,
      workOrderId: hold.workOrderId,
      criterionId: hold.criterionId,
      sourceCriterionHash: criterionHash(criterion(receipt.subject, hold)),
      criterionHash: criterionHash(criterion(current, hold)),
      ...repairedCostBinding(root, receipt, hold),
    };
    check(
      timestamp(event.recordedAt) &&
        event.recordedAt >= receipt.episode.completedAt,
      "disposition timestamp precedes its receipt",
    );
    screenLocalTerms(root, [
      { name: "disposition-event", text: JSON.stringify(event) },
    ]);
    checkPrivatePaths(
      "disposition-event",
      `${JSON.stringify(event)}\n`,
      "event.jsonl",
    );
    ensureDirectory(root, docRelative(root, "control"));
    appendFileSync(
      join(root, overridesPath(root)),
      `${JSON.stringify(event)}\n`,
      {
        mode: 0o644,
      },
    );
    return event;
  });
}

const amendmentDecision = (root, decisionId, reader) => {
  const workOrderId = decisionId.slice(0, 6);
  const decision = readDecisions(root, { workOrder: workOrderId }).find(
    (row) => row.id === decisionId,
  );
  check(decision, `execution amendment needs recorded decision ${decisionId}`);
  let selected = decision;
  if (reader?.paths.includes(decision.path)) {
    const source = reader.read(decision.path);
    const found = decisionBlocks(source)
      .map((block) => ({
        entry: json(block.text, "committed execution decision"),
        anchor: block.anchor,
      }))
      .find(({ entry }) => entry?.id === decisionId);
    check(found, `execution amendment needs recorded decision ${decisionId}`);
    // Match readDecisions' projection, including its treatment of authored
    // keys that coincide with metadata. Historical hashes keep that contract.
    selected = {
      ...found.entry,
      workOrder: decision.workOrder,
      path: decision.path,
    };
    Object.defineProperty(selected, "anchor", { value: found.anchor });
    Object.defineProperty(selected, "recordSource", { value: source });
  }
  const { path: decisionPath, workOrder, ...entry } = selected;
  const executionWritebacks = entry.executionWritebacks ?? [];
  if (Object.hasOwn(entry, "executionWritebacks"))
    check(
      Array.isArray(executionWritebacks) &&
        executionWritebacks.length === 1 &&
        executionWritebacks.every(
          (row) =>
            exact(row, [
              "path",
              "section",
              "criterionId",
              "criterionHash",
              "sourceHash",
              "acceptedHash",
            ]) &&
            row.path === docRelative(root, "product", "00-vision.md") &&
            row.section === "The one-paragraph story" &&
            /^criterion:[1-9]\d*$/u.test(row.criterionId) &&
            [row.criterionHash, row.sourceHash, row.acceptedHash].every(
              validDigest,
            ) &&
            row.sourceHash !== row.acceptedHash,
        ),
      "execution writeback must bind one exact vision story section and reviewed criterion",
    );
  return { workOrder, hash: sha256(stable(entry)), executionWritebacks };
};
const validateAmendment = (root, event, receipts, { decision = true } = {}) => {
  const receipt = receipts.find(
    (row) =>
      row.receiptId === event.receiptId &&
      row.receiptHash === event.receiptHash,
  );
  const order = receipt?.subject.orders.find(
    (row) => row.workOrderId === event.workOrderId,
  );
  check(
    order && event.recordedAt >= receipt.episode.completedAt,
    "execution amendment names missing receipt/order or predates its receipt",
  );
  check(
    sha256(
      executionAmendmentSource(
        committedReader(root, receipt.subject.revision).read(order.path),
      ),
    ) === event.sourceOrderHash,
    "execution amendment source order binding differs",
  );
  if (event.recut) {
    const { filedRevision, filedDigest, filedSource } = event.recut;
    if (filedSource !== undefined) {
      const episode = orderEpisode(
        root,
        event.workOrderId,
        event.recut.activation,
      );
      check(
        (!episode.activation.filedDigest ||
          episode.activation.filedDigest === filedDigest) &&
          [
            episode.activation.filedRevision,
            episode.activation.checkpointSha,
            ...episode.checkpointHistory,
          ].includes(filedRevision),
        "archived re-cut source differs from its recorded activation",
      );
    }
    // Prefer the actual Git bytes whenever the object is present locally.
    const hasObject =
      filedSource === undefined ||
      runGit(root, ["--no-replace-objects", "cat-file", "-e", filedRevision], {
        raw: true,
      }).status === 0;
    const bytes = hasObject
      ? filedOrderBytes(root, filedRevision, order.path)
      : Buffer.from(filedSource);
    check(
      sha256(bytes) === "sha256:" + filedDigest,
      "re-cut filed order digest differs",
    );
    return;
  }
  if (!decision) return;
  const bound = amendmentDecision(root, event.decisionId);
  check(
    bound.workOrder === event.workOrderId && bound.hash === event.decisionHash,
    "execution amendment decision binding differs",
  );
  for (const writeback of bound.executionWritebacks) {
    const criterion = order.criteria.find(
      (row) => row.id === writeback.criterionId,
    );
    check(
      criterion &&
        sha256(criterion.text) === writeback.criterionHash &&
        receipt.subject.inputs.find(
          (row) => row.name === "vision:the-one-paragraph-story",
        )?.hash === writeback.sourceHash,
      "execution writeback reviewed criterion or section binding differs",
    );
  }
};

export async function withdrawPlanAmendment(
  root,
  { workOrderId, ordinal, reason, now = () => new Date().toISOString() },
) {
  return locked(root, async () => {
    const events = readOverrides(root);
    const target = events.find((row) => row.rowOrdinal === ordinal);
    check(
      target?.type === "PlanExecutionAmended" &&
        target.workOrderId === workOrderId &&
        text(reason),
      "withdrawal requires the named order's amendment row and a reason",
    );
    const prior = events.find(
      (row) =>
        row.type === "PlanExecutionAmendmentWithdrawn" &&
        row.rowOrdinalWithdrawn === ordinal,
    );
    if (prior) return prior;
    validateAmendment(root, target, await readReceipts(root));
    const event = {
      schemaVersion: 4,
      type: "PlanExecutionAmendmentWithdrawn",
      recordedAt: now(),
      workOrderId,
      rowOrdinalWithdrawn: ordinal,
      amendmentHash: sha256(stable(target)),
      receiptHash: target.receiptHash,
      sourceOrderHash: target.sourceOrderHash,
      orderHash: target.orderHash,
      reason,
    };
    check(
      timestamp(event.recordedAt) && event.recordedAt >= target.recordedAt,
      "invalid withdrawal timestamp",
    );
    screenLocalTerms(root, [
      { name: "execution-amendment-withdrawal", text: JSON.stringify(event) },
    ]);
    checkPrivatePaths(
      "execution-amendment-withdrawal",
      `${JSON.stringify(event)}\n`,
      "event.jsonl",
    );
    appendFileSync(
      join(root, overridesPath(root)),
      `${JSON.stringify(event)}\n`,
      { mode: 0o644 },
    );
    return event;
  });
}

function currentAmendments(events) {
  const latest = new Map();
  for (const row of events)
    if (row.type === "PlanExecutionAmended")
      latest.set(`${row.receiptHash}:${row.workOrderId}`, row);
  const withdrawn = new Set(
    events
      .filter((row) => row.type === "PlanExecutionAmendmentWithdrawn")
      .map((row) => row.rowOrdinalWithdrawn),
  );
  return [...latest.values()].filter((row) => !withdrawn.has(row.rowOrdinal));
}

export function currentRecutAmendments(root) {
  return currentAmendments(readOverrides(root)).filter((row) => row.recut);
}

export async function boundRecutKeys(root, order, pair) {
  const row = currentRecutAmendments(root).find(
    (candidate) =>
      candidate.workOrderId === order &&
      candidate.recut.activation === pair.original.activation &&
      candidate.recut.filedRevision === pair.original.filedRevision &&
      candidate.recut.filedDigest === pair.original.filedDigest &&
      stable(candidate.recut.planner) === stable(pair.planner) &&
      stable(candidate.recut.refuter) === stable(pair.refuter),
  );
  if (!row) return [];
  const receipts = await readReceipts(root);
  validateAmendment(root, row, receipts);
  const receipt = receipts.find(
    (value) => value.receiptHash === row.receiptHash,
  );
  const path = receipt.subject.orders.find(
    (value) => value.workOrderId === order,
  ).path;
  const filed = committedReader(root, receipt.subject.revision).read(path);
  const admitted = recutOrder(
    filedOrderBytes(root, pair.original.filedRevision, path),
    pair.answers,
  );
  if (
    stable(row.recut.replacements) !== stable(admitted.replacements) ||
    row.orderHash !== sha256(executionAmendmentSource(admitted.expected, filed))
  )
    return [];
  if (!matchesExecutionAmendment(filed, read(root, path), row)) return [];
  return row.recut.replacements.map((cut) => cut.key);
}

function validRecutBinding(binding) {
  if (!binding || typeof binding !== "object") return false;
  const hex = (value) =>
    typeof value === "string" && /^[0-9a-f]{64}$/u.test(value);
  const round = (value) =>
    exact(value, ["id", "digest"]) && text(value.id) && hex(value.digest);
  return (
    exact(binding, [
      "activation",
      "filedRevision",
      "filedDigest",
      ...(Object.hasOwn(binding, "filedSource") ? ["filedSource"] : []),
      "planner",
      "refuter",
      "replacements",
    ]) &&
    timestamp(binding.activation) &&
    /^[a-f0-9]{40}(?:[a-f0-9]{24})?$/u.test(binding.filedRevision) &&
    hex(binding.filedDigest) &&
    (binding.filedSource === undefined ||
      (typeof binding.filedSource === "string" &&
        sha256(binding.filedSource) === "sha256:" + binding.filedDigest)) &&
    round(binding.planner) &&
    round(binding.refuter) &&
    Array.isArray(binding.replacements) &&
    binding.replacements.length > 0 &&
    binding.replacements.every(
      (row) =>
        exact(row, ["key", "criterion", "retiredEvidence"]) &&
        text(row.key) &&
        /^[1-9]\d*$/u.test(row.criterion) &&
        typeof row.retiredEvidence === "string" &&
        row.retiredEvidence.trim(),
    ) &&
    new Set(binding.replacements.map((row) => row.key)).size ===
      binding.replacements.length
  );
}

function requireMatchedAmendments(root, amendments, receipts) {
  for (const row of amendments) {
    const receipt = receipts.find(
      (value) => value.receiptHash === row.receiptHash,
    );
    const order = receipt.subject.orders.find(
      (value) => value.workOrderId === row.workOrderId,
    );
    const before = committedReader(root, receipt.subject.revision).read(
      order.path,
    );
    const sources = [];
    if (containedRegularFile(join(root, order.path), root))
      sources.push(read(root, order.path));
    // A later judged source can absorb an amendment. Disappearance alone cannot.
    for (const later of receipts) {
      if (
        later.pass.kind !== "planning" ||
        later.episode.completedAt <= row.recordedAt
      )
        continue;
      const accepted = later.subject.orders.find(
        (value) => value.workOrderId === row.workOrderId,
      );
      if (accepted)
        sources.push(
          committedReader(root, later.subject.revision).read(accepted.path),
        );
    }
    check(
      sources.some((after) => matchesExecutionAmendment(before, after, row)),
      `planning pass needs a receipt matching the current subject: unmatched execution amendment ${row.workOrderId} row ${row.rowOrdinal}; withdraw it explicitly or restore its approved bytes`,
    );
  }
}

// Normalize a release title only when it was already staged at the failed
// judgment or the release writer has since recorded this exact target.
function recutCandidate(root, order, episode, filedBytes) {
  const current = readFileSync(join(root, order.path));
  const filed = filedBytes.toString("utf8");
  const source = current.toString("utf8");
  const assigned = releaseAssignment(filed, source);
  if (
    !assigned.version ||
    assigned.source === source ||
    !Buffer.from(source).equals(current)
  )
    return current;
  const snapshot = (revision, path) =>
    runGit(root, ["--no-replace-objects", "show", revision + ":" + path], {
      trim: false,
      onFailure: () => null,
    });
  let version;
  for (const decision of readDecisions(root, {
    workOrder: order.workOrderId,
  }).reverse()) {
    const integration = decision.dispatch.endsWith(
      "; worktree integrate " + order.workOrderId,
    );
    if (!integration && !decision.dispatch.endsWith("; release prepare"))
      continue;
    if (Object.hasOwn(decision, "releaseTarget")) {
      if (!decision.releaseTarget) continue; // An integration that changed no label.
      version = decision.releaseTarget;
      break;
    }
    // Legacy decisions recorded their writer but lacked a target field.
    // Read the label at the first retained transition carrying that decision.
    // An old integration also has a preservation checkpoint from before its
    // release command. Only an observed label change supplies authority.
    const ref =
      integration &&
      decision.evidence.find(
        (item) =>
          typeof item === "string" &&
          item.startsWith("refs/dotln/checkpoint/" + order.workOrderId + "/"),
      );
    const previous = ref && snapshot(ref, order.path);
    if (integration && !previous) continue;
    for (const checkpoint of episode.checkpoints) {
      const present = decisionBlocks(
        snapshot(checkpoint, decision.path) ?? "",
      ).some(
        (block) =>
          json(block.text, "recorded release decision").id === decision.id,
      );
      if (!present) continue;
      const staged = snapshot(checkpoint, order.path);
      const observed = staged && releaseAssignment(filed, staged).version;
      if (
        observed &&
        (!previous || releaseAssignment(filed, previous).version !== observed)
      )
        version = observed;
      break;
    }
    if (version) break;
  }
  return assigned.version === version ? Buffer.from(assigned.source) : current;
}

/** Bind an execution change to its owner decision or the admitted re-cut. */
export async function amendPlanOrder(
  root,
  {
    workOrderId,
    decisionId,
    reason,
    refuterRound,
    now = () => new Date().toISOString(),
  },
) {
  return locked(root, async () => {
    const receipts = await readReceipts(root);
    const receipt = [...receipts]
      .reverse()
      .find((row) => row.pass.kind === "planning");
    check(
      receipt,
      "execution amendment requires a planning receipt: no judged horizon exists. For a never-judged seed order, record the actual operator authorization and bounded scope in its structured decisions, then run the ordinary planning, document and lifecycle checks. This supplies no planning verdict or hold disposition; a required missing planning receipt still needs normal planning/refutation.",
    );
    const order = receipt?.subject.orders.find(
      (row) => row.workOrderId === workOrderId,
    );
    check(
      order && (refuterRound || text(reason)),
      "execution amendment requires an order in the current judged horizon and an authorization reason",
    );
    check(
      refuterRound ||
        new RegExp(`^${workOrderId}-D\\d{3}$`, "u").test(decisionId),
      "execution amendment decision must belong to the order",
    );
    const filed = committedReader(root, receipt.subject.revision).read(
      order.path,
    );
    const sourceOrderHash = sha256(executionAmendmentSource(filed));
    const amendedSource = executionAmendmentSource(
      read(root, order.path),
      filed,
    );
    const orderHash = sha256(amendedSource);
    check(
      sourceOrderHash !== orderHash,
      "order has no substantive execution amendment",
    );
    let authorization;
    if (refuterRound) {
      const episode = orderEpisode(root, workOrderId);
      const { original, planner, refuter, answers } = admittedPair(
        root,
        workOrderId,
        episode,
        refuterRound,
      );
      const { activation, filedRevision, filedDigest } = original;
      const filedBytes = filedOrderBytes(root, filedRevision, order.path);
      const replacements = compareRecutReplacements(
        filedBytes,
        recutCandidate(root, order, episode, filedBytes),
        answers,
      );
      // Publication carries only the reviewed branch. A reactivation's
      // recovery commit or retained tree may have no place in its ancestry.
      const publishedBase =
        runGit(
          root,
          [
            "--no-replace-objects",
            "merge-base",
            "--is-ancestor",
            filedRevision,
            "HEAD",
          ],
          { raw: true },
        ).status === 0;
      authorization = {
        recut: {
          activation,
          filedRevision,
          filedDigest,
          ...(publishedBase
            ? {}
            : { filedSource: filedBytes.toString("utf8") }),
          planner,
          refuter,
          replacements,
        },
      };
      reason =
        "The refuter admitted the planner's exact replacement of the returned evidence.";
    } else {
      authorization = {
        decisionId,
        decisionHash: amendmentDecision(root, decisionId).hash,
      };
    }
    const event = {
      schemaVersion: refuterRound ? 5 : 3,
      type: "PlanExecutionAmended",
      recordedAt: now(),
      receiptId: receipt.receiptId,
      receiptHash: receipt.receiptHash,
      workOrderId,
      sourceOrderHash,
      orderHash,
      orderLength: amendedSource.length,
      ...authorization,
      reason,
    };
    check(timestamp(event.recordedAt), "invalid execution amendment timestamp");
    validateAmendment(root, event, receipts);
    const amendmentEvents = readOverrides(root);
    if (event.recut) {
      const withdrawn = amendmentEvents.some((row) => {
        if (
          row.type !== "PlanExecutionAmendmentWithdrawn" ||
          row.workOrderId !== workOrderId
        )
          return false;
        const prior = amendmentEvents.find(
          (amendment) => amendment.rowOrdinal === row.rowOrdinalWithdrawn,
        )?.recut;
        return (
          prior &&
          (stable(prior.planner) === stable(event.recut.planner) ||
            stable(prior.refuter) === stable(event.recut.refuter))
        );
      });
      check(
        !withdrawn,
        "this re-cut was withdrawn; prepare a fresh planner and refuter round",
      );
    }
    const prior = currentAmendments(amendmentEvents).find(
      (row) =>
        row.type === event.type &&
        row.receiptHash === event.receiptHash &&
        row.workOrderId === workOrderId &&
        row.orderHash === orderHash &&
        (refuterRound
          ? row.recut && stable(row.recut) === stable(event.recut)
          : row.decisionHash === event.decisionHash),
    );
    if (prior) return prior;
    screenLocalTerms(root, [
      { name: "execution-amendment-event", text: JSON.stringify(event) },
    ]);
    checkPrivatePaths(
      "execution-amendment-event",
      `${JSON.stringify(event)}\n`,
      "event.jsonl",
    );
    ensureDirectory(root, docRelative(root, "control"));
    appendFileSync(
      join(root, overridesPath(root)),
      `${JSON.stringify(event)}\n`,
      {
        mode: 0o644,
      },
    );
    return event;
  });
}

export function checkPassReceipt(
  pass,
  subject,
  receipts,
  overrides,
  { requireLive = true, currentSubject = subject } = {},
) {
  const latest = receipts
    .filter(
      (receipt) =>
        receipt.pass.id === pass.id && receipt.pass.kind === "planning",
    )
    .sort((a, b) => a.ordinal - b.ordinal)
    .at(-1);
  check(
    latest &&
      (latest.subject.hash === subject.hash || latest.subject.goalReview),
    `planning pass ${pass.id} needs a receipt matching the current subject`,
  );
  check(
    !requireLive ||
      latest.episode.kind === "direct-session" ||
      ["claude-cli-print", "codex-cli-exec"].includes(latest.episode.transport),
    "planning gate requires an actual CLI or direct-session review",
  );
  const bindings = criterionDispositions(receipts, overrides);
  for (const hold of latest.holds)
    check(
      isDisposed(hold, currentSubject, bindings),
      `unanswered hold ${latest.receiptId}:${hold.id}`,
    );
  return latest;
}

export function planningPassScope(root) {
  // The first-parent introduction dates the standard after a squash or merge.
  // Before this mechanism is committed, only its executable fixtures and live
  // evidence receipts apply. Same-day earlier headings are explicitly exempt.
  const introduction = runGit(root, [
    "log",
    "--first-parent",
    "--reverse",
    "--diff-filter=A",
    "--format=%H %cI",
    "HEAD",
    "--",
    "scripts/refute-plan.mjs",
  ])
    .split("\n")
    .find(Boolean);
  if (!introduction) return { passes: [], enforcement: null };
  const [revision, at] = introduction.split(" ");
  const { ledger } = planPaths(root);
  let old = [];
  try {
    old = planningPasses(committedReader(root, `${revision}^`).read(ledger));
  } catch {
    /* fixture root commit */
  }
  const exempt = new Set(old.map(({ heading }) => heading));
  const passes = planningPasses(read(root, ledger)).filter(
    ({ date, heading }) => date >= at.slice(0, 10) && !exempt.has(heading),
  );
  return { passes, enforcement: at.slice(0, 10) };
}

// The code spans of an order's Execution plan: the text its label leads, up
// to the next label or heading. The order reader takes a label only where it
// is written on one line; with `wrapped`, a plan whose label runs onto a
// second line is read too, by the bold phrase that opens it.
const executionPlanSpans = (markdown, { wrapped = false } = {}) => {
  const order = readWorkOrder(markdown);
  const opens = (field) =>
    field.colon &&
    field.label.replace(/\s+/gu, " ").startsWith("Execution plan");
  // A wrapped label is the order's own where it opens one of the document's
  // top-level paragraphs and is the plan's label with or without a
  // parenthesis: a plan quoted from another order, a list item's bold
  // phrase and a longer label are text.
  const paragraphs = order.tree.children.filter(
    (node) => node.type === "paragraph",
  );
  const ownWrapped = (field) =>
    field.colon &&
    field.raw.includes("\n") &&
    /^Execution plan(?: \(.*\))?$/su.test(field.label.replace(/\s+/gu, " ")) &&
    paragraphs.some(
      (paragraph) => paragraph.position.start.offset === field.start,
    );
  const label =
    order.labels.find(opens) ??
    (wrapped ? order.fields.find(ownWrapped) : undefined);
  if (!label) return [];
  const { start, end } = order.block(label);
  return [
    ...new Set(
      [...markdownNodes(order.tree)]
        .filter(
          (node) =>
            node.type === "inlineCode" &&
            node.position.start.offset >= start &&
            node.position.end.offset <= end,
        )
        .map((node) => node.value),
    ),
  ];
};
// The backticked paths an order's Execution plan names: a code span with a
// directory or a file extension and no space; a function or command in
// backticks is not a path.
const executionPlanPaths = (markdown) =>
  executionPlanSpans(markdown).filter((token) =>
    /^(?:[\w.@-]+\/)*[\w.@-]+\.[\w-]+$/u.test(token),
  );
/** One advisory per path an open target order's Execution plan names that
 * carries a review word or a launchpad identifier, so the author renames the
 * file or lists the word deliberately before a draft publish meets it in the
 * Change table; nothing refuses. A launchpad order's paths are its own
 * vocabulary (WO-227). */
export function targetOrderPathAdvisories(root, rows) {
  const advisories = [];
  let reviewTerms = [];
  const vocabularyPath = docRelative(
    root,
    "control",
    "outward-vocabulary.json",
  );
  if (existsSync(join(root, vocabularyPath)))
    try {
      reviewTerms = validateOutwardVocabulary(
        JSON.parse(readFileSync(join(root, vocabularyPath), "utf8")),
      ).reviewTerms;
    } catch (error) {
      advisories.push(
        `advisory: ${vocabularyPath} is not a valid outward vocabulary (${error.message}); the execution-plan paths are judged for identifiers only`,
      );
    }
  for (const row of rows) {
    if (!["Active", "Open"].includes(row.section)) continue;
    const orderPath = `${docRelative(root, "workOrders")}/${row.authorityLink}`;
    const markdown = readFileSync(join(root, orderPath), "utf8");
    let repository;
    try {
      repository = parseRepositoryDeclaration(markdown, orderPath);
    } catch (error) {
      advisories.push(`advisory: ${error.message}`);
      continue;
    }
    if (!repository) continue;
    const recordRoots = ["evidence", "verifications", "finalReviews"].map(
      (key) => `${docRelative(root, key, row.id)}/`,
    );
    for (const named of executionPlanPaths(markdown)) {
      // These paths move as the order's kit records, whose identifiers are
      // admitted at publication; target-side paths still need the advisory.
      if (
        recordRoots.some((prefix) => posix.normalize(named).startsWith(prefix))
      )
        continue;
      const identifiers = [
        ...new Set(
          matchLaunchpadIdentifiers(named).map((match) => match.identifier),
        ),
      ];
      const words = [
        ...new Set(
          matchReviewTerms(named, reviewTerms).map((match) => match.term),
        ),
      ];
      if (!identifiers.length && !words.length) continue;
      const carries = [
        ...(identifiers.length
          ? [
              `the launchpad identifier${identifiers.length === 1 ? "" : "s"} ${identifiers.join(", ")}`,
            ]
          : []),
        ...(words.length
          ? [
              `the review word${words.length === 1 ? "" : "s"} ${words.join(", ")}`,
            ]
          : []),
      ].join(" and ");
      const remedy = words.length
        ? "rename the file or list the word deliberately"
        : "rename the file";
      advisories.push(
        `advisory: ${row.id} names ${named} in its execution plan, which carries ${carries}; ${remedy} before a draft publish meets it`,
      );
    }
  }
  return advisories;
}

/** The criteria screen over every open order, which the pass reads before it
 * files (WO-249): its advisories refuse nothing, and an order whose criteria
 * list cannot be read whole is refused by name. */
export const openOrderCriteriaAdvisories = (root, rows) =>
  rows
    .filter((row) => ["Active", "Open"].includes(row.section))
    .flatMap((row) =>
      criteriaAdvisories(
        row.id,
        readFileSync(
          join(root, `${docRelative(root, "workOrders")}/${row.authorityLink}`),
          "utf8",
        ),
      ),
    );

/** The suites an open order's steps owe and its Preflight field does not
 * name, one advisory each: a machinery suite one of whose declared sources
 * the order's Execution plan names, by the runner's own rule for a changed
 * file (the file is the source or begins with it, since a source may be a
 * directory or the stem of a family of files). The structural rows are left out, since
 * every run makes them, and the generated ones, since no run selects them.
 * The Preflight paragraph is read as the lifecycle reads it. `table` is the
 * declared-sources module, which the gate loads when it asks; nothing is
 * refused. */
export const openOrderPreflightAdvisories = (
  root,
  rows,
  { machinerySources, GENERATED_SUITES },
) => {
  const suites = Object.entries(machinerySources).filter(
    ([suite]) =>
      !CORE_STRUCTURAL_TASKS.includes(suite) &&
      !GENERATED_SUITES.includes(suite),
  );
  return rows
    .filter((row) => ["Active", "Open"].includes(row.section))
    .flatMap((row) => {
      const markdown = readFileSync(
        join(root, `${docRelative(root, "workOrders")}/${row.authorityLink}`),
        "utf8",
      );
      // Any code span without a space can name a file: one that begins
      // with no declared source matches nothing. A plan under a wrapped
      // label is a plan too.
      const named = executionPlanSpans(markdown, { wrapped: true }).filter(
        (token) => !/\s/u.test(token),
      );
      const carried = readPreflightSuites(markdown);
      return suites.flatMap(([suite, sources]) => {
        if (carried.includes(suite)) return [];
        const files = named.filter((file) =>
          sources.some((source) => file === source || file.startsWith(source)),
        );
        return files.length
          ? [
              `preflight advisory: ${row.id} names ${files[0]}${files.length > 1 ? ` and ${files.length - 1} more` : ""} in its execution plan, which the ${suite} suite's declared sources hold; its Preflight field does not name that suite`,
            ]
          : [];
      });
    });
};

export async function checkPlanGate(
  root,
  {
    timing = false,
    // The declared sources, loaded when the gate asks for them.
    machinery = () => import("./machinery-sources.mjs"),
  } = {},
) {
  // Where a check spends its time, by step, when asked (`plan check
  // --timing`): the documents and index, the receipt reads and rebuilds, the
  // current subject builds and the continuation comparison. It measures; it
  // changes nothing the check judges.
  const timings = {};
  const timed = (name, operation) => {
    const started = performance.now();
    try {
      return operation();
    } finally {
      timings[name] = (timings[name] ?? 0) + performance.now() - started;
    }
  };
  const timedAsync = async (name, operation) => {
    const started = performance.now();
    try {
      return await operation();
    } finally {
      timings[name] = (timings[name] ?? 0) + performance.now() - started;
    }
  };
  const withTimings = (result) =>
    timing
      ? {
          ...result,
          timings: Object.fromEntries(
            Object.entries(timings).map(([name, ms]) => [name, Math.round(ms)]),
          ),
        }
      : result;
  const { index, rulesRecorded, advisories, criteria, localTerms } = timed(
    "documents",
    () => {
      const index = readIndex(root, []);
      checkSequenceTopology(index);
      return {
        index,
        // The pass's standing rules each name an operator message the journal holds.
        rulesRecorded: checkRulesRecorded(root),
        advisories: targetOrderPathAdvisories(root, index.rows),
        criteria: openOrderCriteriaAdvisories(root, index.rows),
        localTerms: checkLocalTerms(root, []).status,
      };
    },
  );
  // The declared sources are loaded here and not with this module: they
  // read the recorded evidence lists, which no other caller of it needs.
  const preflight = await timedAsync("preflight", async () => {
    try {
      return openOrderPreflightAdvisories(root, index.rows, await machinery());
    } catch (error) {
      // An advisory refuses nothing: where it cannot be made, it says so.
      return [
        `preflight advisory: unavailable (${String(error?.message ?? error).split("\n")[0]})`,
      ];
    }
  });
  const receipts = await timedAsync("receipts", () => readReceipts(root));
  const overrides = readOverrides(root);
  for (const [index, event] of overrides.entries()) {
    if (event.type === "PlanExecutionAmendmentWithdrawn") continue;
    if (event.type === "PlanExecutionAmended") {
      // A decision corrected in place is re-bound by a later amend-order of
      // the same order and decision; that row then carries the binding, and
      // an edit nobody re-bound still fails (WO-112 D023).
      const rebound = overrides
        .slice(index + 1)
        .some(
          (row) =>
            row.type === "PlanExecutionAmended" &&
            row.workOrderId === event.workOrderId &&
            row.decisionId === event.decisionId,
        );
      validateAmendment(root, event, receipts, { decision: !rebound });
      continue;
    }
    check(
      receipts.some(
        (receipt) =>
          receipt.receiptId === event.receiptId &&
          receipt.receiptHash === event.receiptHash &&
          (event.type === "PlanHoldDisposed"
            ? disposable(receipt)
            : receipt.holds
          ).some(
            (hold) =>
              hold.id === event.holdId &&
              (event.schemaVersion !== 2 ||
                (hold.workOrderId === event.workOrderId &&
                  hold.criterionId === event.criterionId &&
                  criterionHash(criterion(receipt.subject, hold)) ===
                    event.sourceCriterionHash &&
                  (!event.sourceCostHash ||
                    (receipt.subject.goalReview &&
                      event.sourceCostHash ===
                        sha256(
                          planCostDeclaration(
                            committedReader(
                              root,
                              receipt.subject.revision,
                            ).read(
                              receipt.subject.orders.find(
                                (row) => row.workOrderId === hold.workOrderId,
                              ).path,
                            ),
                          ),
                        ))))),
          ),
      ),
      "override names missing receipt or hold",
    );
  }
  const amendments = currentAmendments(overrides).map((row) => ({
    ...row,
    rowOrdinal: row.rowOrdinal,
    executionWritebacks: row.recut
      ? []
      : amendmentDecision(root, row.decisionId).executionWritebacks,
  }));
  requireMatchedAmendments(root, amendments, receipts);
  // Judge committed bytes with their committed authorization and decision.
  // Pending rebinding or withdrawal changes the workspace, not that history.
  const committed = committedReader(root);
  const committedRows = committed.paths.includes(overridesPath(root))
    ? committed.read(overridesPath(root)).split("\n").length - 1
    : 0;
  const committedAmendments = [
    ...currentAmendments(
      overrides.filter((row) => row.rowOrdinal <= committedRows),
    ).map((row) => {
      const decision = row.recut
        ? { executionWritebacks: [] }
        : amendmentDecision(root, row.decisionId, committed);
      check(
        decision.hash === row.decisionHash,
        "committed execution amendment decision binding differs",
      );
      return {
        ...row,
        rowOrdinal: row.rowOrdinal,
        executionWritebacks: decision.executionWritebacks,
      };
    }),
    ...amendments,
  ].sort((left, right) => right.orderLength - left.orderLength);
  const { passes, enforcement } = planningPassScope(root);
  if (!enforcement)
    return withTimings({
      receipts: receipts.length,
      passes: 0,
      enforcement: "pending introduction commit",
      localTerms,
      rulesRecorded,
      advisories,
      criteriaAdvisories: criteria,
      preflightAdvisories: preflight,
    });
  let continuation = null;
  if (passes.length) {
    const currentReceipt = [...receipts]
      .reverse()
      .find((receipt) => receipt.pass.kind === "planning");
    // The current subject is built under the judged receipt's rule, as the
    // receipt rebuild reads it: a receipt filed before the separate-track
    // projection judged the sequence alone, so a separate-track member filed
    // since waits for the next receipt instead of failing the comparison
    // between an update's merge and that receipt (WO-258).
    const rule = {
      goalReview: Boolean(currentReceipt?.subject.goalReview),
      separateTrack:
        !currentReceipt || currentReceipt.subject.separateTrack !== undefined,
    };
    const subject = timed("subject", () =>
      buildPlanSubject(root, "HEAD", rule),
    );
    const observed = timed("subject", () =>
      buildPlanSubject(root, "HEAD", { ...rule, workspace: true }),
    );
    for (const pass of passes)
      check(
        receipts.some(
          (receipt) =>
            receipt.pass.id === pass.id && receipt.pass.kind === "planning",
        ),
        `planning pass ${pass.id} needs a receipt`,
      );
    // A new pass can repair the preceding held horizon. Its current receipt
    // carries every older hold by acceptance or exact repetition; prior receipts
    // remain time-indexed instead of being rewritten to today's standard.
    const latest = [...receipts]
      .reverse()
      .find((receipt) => receipt.pass.kind === "planning");
    check(
      passes.some((pass) => pass.id === latest?.pass.id),
      "current horizon receipt does not name an enforced planning pass",
    );
    continuation = timed("continuation", () => {
      checkPassReceipt(latest.pass, latest.subject, receipts, overrides, {
        currentSubject: observed,
      });
      return {
        receiptId: latest.receiptId,
        judgedSubject: latest.subject.hash,
        committedSubject: subject.hash,
        workspaceSubject: observed.hash,
        committedUpdates: checkPlanContinuation(root, latest.subject, subject, {
          allowCapabilityHistoryRepair: true,
          dispositions: criterionDispositions(receipts, overrides),
          amendments: committedAmendments.filter(
            (row) =>
              row.type === "PlanExecutionAmended" &&
              row.receiptHash === latest.receiptHash,
          ),
        }),
        workspaceUpdates: checkPlanContinuation(
          root,
          latest.subject,
          observed,
          {
            workspace: true,
            dispositions: criterionDispositions(receipts, overrides),
            amendments: amendments.filter(
              (row) =>
                row.type === "PlanExecutionAmended" &&
                row.receiptHash === latest.receiptHash,
            ),
          },
        ),
      };
    });
  }
  return withTimings({
    receipts: receipts.length,
    passes: passes.length,
    enforcement,
    localTerms,
    rulesRecorded,
    continuation,
    advisories,
    criteriaAdvisories: criteria,
    preflightAdvisories: preflight,
  });
}
