import { dispatchJournalDirectory } from "../../packages/skeleton/src/dispatch-journal.mjs";
import { dispatchBoundActivity } from "./dispatch-bound.mjs";
import { formatDuration } from "./duration.mjs";
import {
  readJsonFile,
  containedRegularFile,
  documentEntry,
  readDocumentDirectory,
  readDocumentInput,
} from "./paths.mjs";
import { PRIVATE_PATH } from "./private-paths.mjs";
import { json as prettyJson } from "./helpers.mjs";
import {
  readGitObjectsInBatches,
  runGitPathList,
  runGit,
  spawnGit,
  mainWorktree,
  worktreeHasCheckout,
} from "./git.mjs";
import { docPath, docRelative, loadConfig, rootPattern } from "./config.mjs";
import { isCoreRoot } from "./harness-runtime.mjs";
import { createHash } from "node:crypto";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { usageRecordIdentity } from "../../packages/skeleton/src/usage-observation.mjs";
import {
  localDay,
  sumUsageClasses,
  usageClasses,
  usageReading,
} from "./usage-reading.mjs";
import { correctionCounts } from "../../packages/skeleton/src/correction-observation.mjs";
import { readControl, eventsForOrder } from "./control-store.mjs";
import {
  movedDecisions,
  readTargetRecord,
  formatTargetRecord,
} from "./target-record-reader.mjs";
import { completedPhaseAttempts, orderJudgments } from "./control-time.mjs";
import { projectActor } from "./control-actor.mjs";
import { byRecordedAt, scanGateChecks } from "./gate-evidence.mjs";
import {
  markdownHeadings as documentHeadings,
  markdownJsonBlocks,
  markdownSections,
  parseMarkdown,
} from "./markdown-links.mjs";
import { readWorkOrder } from "./work-order-document.mjs";
import {
  readBudgets,
  budgetVerdict,
  dispatchKinds,
  measureColdStarts,
} from "./process-budget.mjs";

const json = (root, path, fallback = null) =>
  existsSync(join(root, path))
    ? readJsonFile(join(root, path), { rawErrors: true })
    : fallback;
const jsonl = (root, path) =>
  existsSync(join(root, path))
    ? readFileSync(join(root, path), "utf8")
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line))
    : [];
const bytes = (root, path) =>
  existsSync(join(root, path)) && lstatSync(join(root, path)).isFile()
    ? readFileSync(join(root, path)).length
    : null;
const sumKnown = (values) =>
  values.length && values.every(Number.isFinite)
    ? values.reduce((sum, value) => sum + value, 0)
    : null;
const delta = (value, previous) =>
  Number.isFinite(value) && Number.isFinite(previous) ? value - previous : null;
const git = (root, args) =>
  runGit(root, args, {
    trim: false,
    maxBuffer: 8 * 1024 * 1024,
    onFailure: () => null,
  })?.trimEnd() ?? null;
const decisionDiagnostic = (value) =>
  PRIVATE_PATH.test(String(value)) ? "<private path>" : value;
const roleForPhase = {
  implementation: "executor",
  repair: "executor",
  verification: "verifier",
  finalReview: "reviewer",
};

// Each heading's offset and its GitHub-style fragment, which takes the whole
// heading, including any title after the stable decision id; a repeated
// fragment is numbered. The headings are the parser's, so fenced code holds
// none.
export const markdownHeadings = (source, tree = parseMarkdown(source)) => {
  const seen = new Map();
  return documentHeadings(source, tree).map((heading) => {
    const stem = heading.title
      .toLowerCase()
      .replace(/[^\p{L}\p{N}_\s-]/gu, "")
      .replace(/\s/g, "-");
    const ordinal = seen.get(stem) ?? 0;
    seen.set(stem, ordinal + 1);
    return {
      index: heading.start,
      anchor: `${stem}${ordinal ? `-${ordinal}` : ""}`,
    };
  });
};

/** A decision file's entries as written: each top-level `json` block's text,
 * its offset and the fragment of the heading it sits under. readDecisions
 * and the planning receipts' amendment check read a decision file's blocks
 * here, so the record's format is read one way. */
export function decisionBlocks(source) {
  const tree = parseMarkdown(source);
  const anchors = markdownHeadings(source, tree);
  return markdownJsonBlocks(source, tree).map((block) => ({
    text: block.value,
    index: block.start,
    anchor: anchors.find((heading) => heading.index === block.heading?.start)
      ?.anchor,
  }));
}

// Experiment evidence extends the existing decision record, not the runtime
// schema. Unknown token/effect observations are null, never invented zeros.
function checkExperiment(entry, path) {
  const text = (value) => typeof value === "string" && value.trim();
  const texts = (value) =>
    Array.isArray(value) && value.length > 0 && value.every(text);
  const measured = (value) => Number.isFinite(value) && value >= 0;
  const optionalMeasurement = (value) => value === null || measured(value);
  const effectMeasurement = (value) => value === null || Number.isFinite(value);
  if (
    !text(entry.question) ||
    !texts(entry.alternatives) ||
    entry.alternatives.length < 2 ||
    !text(entry.observation) ||
    !["run", "declined"].includes(entry.execution) ||
    !["adopted", "kept-current", "inconclusive"].includes(entry.outcome) ||
    (entry.execution === "declined" &&
      (!text(entry.reason) || entry.outcome !== "kept-current"))
  )
    throw new Error(
      `${path}: experiment requires question, alternatives, observation, execution and outcome; declining requires a reason and kept-current`,
    );
  if (
    !measured(entry.budget?.wallSeconds) ||
    entry.budget.wallSeconds <= 0 ||
    entry.budget.wallSeconds > 900 ||
    !measured(entry.cost?.wallSeconds) ||
    entry.cost.wallSeconds > entry.budget.wallSeconds ||
    !optionalMeasurement(entry.cost.tokens) ||
    !texts(entry.cost.commands) ||
    !text(entry.cost.source)
  )
    throw new Error(
      `${path}: experiment requires measured cost with commands/source inside its budget (at most 0 h 15 min); unknown tokens use null`,
    );
  if (
    !effectMeasurement(entry.effect?.wallSecondsPerOrder) ||
    !effectMeasurement(entry.effect?.tokensPerOrder) ||
    !texts(entry.effect?.commands) ||
    !text(entry.effect?.summary)
  )
    throw new Error(
      `${path}: experiment effect requires commands, summary and per-order observations (null when unknown)`,
    );
  if (
    ![true, false, "unknown"].includes(entry.regression) ||
    !(
      entry.history?.lastAdoptedImprovementAt === null ||
      (typeof entry.history?.lastAdoptedImprovementAt === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(entry.history.lastAdoptedImprovementAt))
    ) ||
    !(
      entry.history?.experimentsSinceAdoption === null ||
      (Number.isInteger(entry.history?.experimentsSinceAdoption) &&
        entry.history.experimentsSinceAdoption >= 0)
    )
  )
    throw new Error(
      `${path}: experiment requires regression and history observations; unknown history uses null`,
    );
}

/** The decision ids a persisted direction reading found to name an operator
 * correction in their dispatch without carrying the correction record. The
 * set is read from the record, never parsed out of dispatch prose. The
 * record is one of core's own orders' evidence: an instance has none, and a
 * file of that name under its own order of that number is not read as one. */
export function persistedCorrectionIds(root) {
  if (!isCoreRoot(root)) return new Set();
  const relative = docRelative(
    root,
    "evidence",
    "WO-172",
    "direction-agreement.json",
  );
  const path = join(root, relative);
  if (!existsSync(path)) return new Set();
  let ids;
  try {
    ids = JSON.parse(readFileSync(path, "utf8")).correctionsNotRecorded;
  } catch {
    throw new Error(`${relative}: persisted correction ids are unreadable`);
  }
  if (!Array.isArray(ids) || ids.some((id) => !/^WO-\d{3}-D\d{3}$/u.test(id)))
    throw new Error(
      `${relative}: correctionsNotRecorded must list decision identifiers`,
    );
  return new Set(ids);
}

/** A recorded correction: a decision whose kind is `correction`, that carries a
 * `misread` field, or whose dispatch the persisted reading classified as an
 * operator correction. */
export const isCorrection = (decision, persisted = new Set()) =>
  decision.kind === "correction" ||
  Object.hasOwn(decision, "misread") ||
  persisted.has(decision.id);

// Names are declared independently of available observations: null is a known
// metric without a measurement; a typo is not a metric.
const ORDER_METRICS = new Set([
  "elapsedMs",
  "attempts",
  "failedVerifications",
  "failedFinalReviews",
  "repairs",
  "gateMs",
  "fastGateMs",
  "readObligationCount",
  "readObligationBytes",
  "codeDiffBytes",
  "readAmplification",
  "machineryShare",
  "elapsedPerCodeByte",
  "tokens",
  "costUsd",
  "declaredPromptTokens",
  "coldStartBytes",
  "subjectCharacters",
  "gateStepCount",
  "operatorCorrections",
  "recordedCorrections",
  "operatorDirections",
  "guardRefusals",
  "stopRefusals",
  "reAnnouncements",
  "manualCloseoutSteps",
  "emergencyPasses",
  "bypassTools",
  "adHocScripts",
  "commandsRun",
  "bytesReadIntoContext",
  "stepCount",
  "prBodyBytes",
  "authorshipSnapshots",
  "authorshipMs",
  "authorshipBytes",
  "authorshipCommands",
  "authorshipMeanMs",
  "authorshipPeakBytes",
  "hookRuns",
  "hookMs",
  "hookMeanMs",
  "hookPeakMs",
]);
const BUDGET_METRICS = new Set([
  "sequenceBytes",
  ...dispatchKinds.map((role) => `coldStartBytes.${role}`),
]);
export const knownReopeningMetric = (metric) =>
  ORDER_METRICS.has(metric) || BUDGET_METRICS.has(metric);

/** Current budget measurements and consecutive order measurements are distinct
 * series. Two skill roots are two observations of one current role, never two
 * consecutive orders. An unavailable sample remains unknown. */
export function evaluateDecisionConditions(decisions, orders, budgetRows) {
  const reopened = new Set(decisions.map((row) => row.reopens?.decisionId));
  return decisions
    .filter((row) => typeof row.reopenWhen === "object")
    .map((row) => {
      const condition = row.reopenWhen;
      if (!knownReopeningMetric(condition.metric))
        throw new Error(
          `${decisionDiagnostic(row.id)}: unresolved reopening metric ${decisionDiagnostic(condition.metric)}`,
        );
      const consecutive = condition.consecutive ?? 1;
      const samples = BUDGET_METRICS.has(condition.metric)
        ? [budgetRows.filter((sample) => sample.metric === condition.metric)]
        : orders
            .slice(-consecutive)
            .map((sample) => [{ value: sample.metrics[condition.metric] }]);
      const values = samples.map((group) =>
        group.length && group.every((sample) => Number.isFinite(sample.value))
          ? Math.max(...group.map((sample) => sample.value))
          : null,
      );
      const observed =
        values.length === consecutive && values.every(Number.isFinite);
      const holds = observed
        ? values.every((value) =>
            condition.operator === ">"
              ? value > condition.value
              : condition.operator === ">="
                ? value >= condition.value
                : value < condition.value,
          )
        : null;
      return {
        decision: row.id,
        condition,
        path: row.path,
        values,
        holds,
        reopened: reopened.has(row.id),
      };
    });
}

function committedDecisions(root, revision, directory, workOrder) {
  const objects = new Map();
  const path = workOrder ? `${directory}/${workOrder}/decisions.md` : directory;
  for (const entry of runGitPathList(root, [
    "--no-replace-objects",
    "ls-tree",
    "-rz",
    revision,
    "--",
    `:(literal)${path}`,
  ])) {
    const tab = entry.indexOf("\t");
    const file = entry.slice(tab + 1);
    const name = file.slice(directory.length + 1);
    if (!/^WO-\d{3}\/decisions\.md$/u.test(name)) continue;
    const [mode, , object] = entry.slice(0, tab).split(" ");
    if (!["100644", "100755"].includes(mode))
      throw new Error(`${file} must be a regular file`);
    objects.set(name.split("/")[0], object);
  }
  const blobs = readGitObjectsInBatches(root, [...objects.values()], "blob");
  return new Map(
    [...objects].map(([name, oid]) => [name, blobs.get(oid).toString("utf8")]),
  );
}

/** Reads local and filed decisions at one revision or in the working tree. */
export function readDecisions(root, { workOrder, revision, roots } = {}) {
  const directory = roots?.evidence ?? docRelative(root, "evidence");
  const committed =
    revision && committedDecisions(root, revision, directory, workOrder);
  const decisions = [];
  const moved = new Map(
    movedDecisions(root, workOrder, revision, roots).map((row) => [
      row.name,
      row,
    ]),
  );
  const names = workOrder
    ? [workOrder]
    : revision
      ? [...committed.keys()]
      : documentEntry(root, directory)
        ? readDocumentDirectory(root, directory)
        : [];
  for (const name of [...new Set([...names, ...moved.keys()])]
    .sort()
    .filter(
      (name) => /^WO-\d{3}$/.test(name) && (!workOrder || name === workOrder),
    )) {
    const path = `${directory}/${name}/decisions.md`;
    const local = revision ? committed.has(name) : documentEntry(root, path);
    if (!local && !moved.has(name)) continue;
    const remote = moved.get(name);
    const readRemote = () => {
      try {
        return readTargetRecord(root, remote.state, remote.record);
      } catch (error) {
        throw new Error(
          `${formatTargetRecord(remote.record)}: ${error.message}`,
        );
      }
    };
    const source = local
      ? (committed?.get(name) ?? readDocumentInput(root, path))
      : readRemote();
    if (local && remote && source !== readRemote())
      throw new Error(`${path}: retained source differs from its moved record`);
    const entries = decisionBlocks(source);
    if (!entries.length)
      throw new Error(
        `${path}: decision entries must use the documented JSON shape`,
      );
    for (const block of entries) {
      let entry;
      try {
        entry = JSON.parse(block.text);
      } catch {
        // Parser messages may quote operator-authored decision text.
        const id = /^wo-\d{3}-d\d{3}\b/u
          .exec(block.anchor ?? "")?.[0]
          ?.toUpperCase();
        throw new Error(`${path}: ${id ?? "decision block"}: invalid JSON`);
      }
      if (
        entry === null ||
        typeof entry !== "object" ||
        Array.isArray(entry) ||
        typeof entry.id !== "string" ||
        !entry.id.startsWith(`${name}-`) ||
        !entry.date ||
        !/^\d{4}-\d{2}-\d{2}$/.test(entry.date) ||
        !entry.dispatch?.trim() ||
        !entry.decision?.trim() ||
        !entry.reopenWhen ||
        !Array.isArray(entry.evidence) ||
        !entry.evidence.length ||
        !Array.isArray(entry.rejected)
      )
        throw new Error(
          `${path}: decision requires id, date, dispatch source, evidence, rejected choices and reopening condition`,
        );
      if (
        entry.kind === "correction" &&
        !["misread", "meant", "changed"].every(
          (key) => typeof entry[key] === "string" && entry[key].trim(),
        )
      )
        throw new Error(
          `${path}: correction requires what was misread, meant and changed`,
        );
      if (entry.kind === "experiment") checkExperiment(entry, path);
      const condition = entry.reopenWhen;
      if (
        !(typeof condition === "string" && condition.trim()) &&
        !(
          condition &&
          typeof condition === "object" &&
          typeof condition.metric === "string" &&
          [">", ">=", "<"].includes(condition.operator) &&
          Number.isFinite(condition.value) &&
          Number.isInteger(condition.consecutive ?? 1) &&
          (condition.consecutive ?? 1) > 0
        )
      )
        throw new Error(
          `${path}: reopening condition must be readable prose or a bounded metric predicate`,
        );
      if (
        typeof condition === "object" &&
        !knownReopeningMetric(condition.metric)
      )
        throw new Error(
          `${decisionDiagnostic(entry.id)}: unresolved reopening metric ${decisionDiagnostic(condition.metric)}`,
        );
      if (decisions.some((prior) => prior.id === entry.id))
        throw new Error(
          `Duplicate decision id: ${decisionDiagnostic(entry.id)}`,
        );
      if (
        entry.followup !== undefined &&
        !(typeof entry.followup === "string" && entry.followup.trim())
      )
        throw new Error(`${path}: followup must name an action`);
      if (
        entry.reopens !== undefined &&
        !(
          entry.reopens &&
          typeof entry.reopens === "object" &&
          /^WO-\d{3}-D\d{3}$/.test(entry.reopens.decisionId) &&
          entry.reopens.decisionId !== entry.id &&
          typeof entry.reopens.observation === "string" &&
          entry.reopens.observation.trim()
        )
      )
        throw new Error(
          `${path}: reopens requires another decisionId and its observed trigger`,
        );
      const row = { ...entry, workOrder: name, path };
      // Projection metadata cannot alter historic decision/amendment hashes.
      Object.defineProperty(row, "anchor", { value: block.anchor });
      Object.defineProperty(row, "recordSource", { value: source });
      if (remote)
        Object.defineProperty(row, "targetRecord", { value: remote.record });
      decisions.push(row);
    }
  }
  return decisions;
}
const safeCell = (value) =>
  String(value).replaceAll("|", "\\|").replace(/\s+/g, " ");
export function renderDecisionsIndex(decisions) {
  return [
    "# Decisions index",
    "",
    "Generated by `npm run meta` from per-order decisions. Original records retain their sources, rejected alternatives and reopening conditions. A non-goal is local to its order.",
    "",
    "| Decision | Dispatch source | Choice | Reopen when |",
    "| --- | --- | --- | --- |",
    ...decisions.map(
      (row) =>
        `| ${row.targetRecord ? `${row.id} (\`${formatTargetRecord(row.targetRecord)}#${row.anchor ?? row.id.toLowerCase()}\`)` : `[${row.id}](../evidence/${row.workOrder}/decisions.md#${row.anchor ?? row.id.toLowerCase()})`} | ${safeCell(row.dispatch)} | ${safeCell(row.decision)} | ${safeCell(typeof row.reopenWhen === "string" ? row.reopenWhen : JSON.stringify(row.reopenWhen))} |`,
    ),
    "",
  ].join("\n");
}
export function writeDecisionsIndex(root, { check = false } = {}) {
  const decisions = readDecisions(root);
  const path = docPath(root, "lineage", "decisions-index.md");
  const expected = renderDecisionsIndex(decisions);
  if (check) {
    // Every row of one file shares its source: parse it once.
    const headings = new Map();
    for (const row of decisions) {
      if (!headings.has(row.recordSource))
        headings.set(row.recordSource, markdownHeadings(row.recordSource));
      const anchors = headings.get(row.recordSource);
      if (
        !row.anchor ||
        !anchors.some((heading) => heading.anchor === row.anchor)
      )
        throw new Error(
          `Decision index fragment does not resolve: ${row.path}#${row.anchor ?? row.id.toLowerCase()}`,
        );
    }
    if (!existsSync(path) || readFileSync(path, "utf8") !== expected)
      throw new Error("Decisions index is stale; run npm run meta");
  } else if (!existsSync(path) || readFileSync(path, "utf8") !== expected) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, expected);
  }
  return decisions;
}

export function mergedSubjects(root, count = 5) {
  const source = git(root, [
    "log",
    "--first-parent",
    "--merges",
    `-${count}`,
    "--format=%s%x00%b%x00",
    "HEAD",
  ]);
  if (source === null) return [];
  const values = source.split("\0");
  const rows = [];
  for (let index = 0; index + 1 < values.length; index += 2) {
    const subject = values[index].trim(),
      body = values[index + 1].trim();
    if (!subject) continue;
    const title =
      /^Merge pull request /i.test(subject) && body
        ? body.split("\n")[0]
        : subject;
    const workOrder =
      title.match(/\bWO-\d{3}\b/)?.[0] ??
      (subject.match(/\/wo-(\d{3})\b/)?.[1]
        ? `WO-${subject.match(/\/wo-(\d{3})\b/)[1]}`
        : null);
    rows.push({ title, characters: [...title].length, workOrder });
  }
  return rows.reverse();
}

export { inheritedLedgerDuty } from "./dependencies.mjs";
export function codeDiffBytes(root, revision) {
  const command = revision
    ? ["show", "--format=", revision, "--", "packages", "scripts"]
    : ["diff", "HEAD", "--", "packages", "scripts"];
  const output = git(root, command);
  if (output === null) return null;
  let total = Buffer.byteLength(output);
  if (!revision) {
    const paths = git(root, [
      "ls-files",
      "--others",
      "--exclude-standard",
      "-z",
      "--",
      "packages",
      "scripts",
    ]);
    if (paths === null) return null;
    for (const path of paths.split("\0").filter(Boolean)) {
      const patch = spawnGit(["diff", "--no-index", "--", "/dev/null", path], {
        cwd: root,
        maxBuffer: 8 * 1024 * 1024,
      });
      if (![0, 1].includes(patch.status) || !patch.stdout) return null;
      total += patch.stdout.length;
    }
  }
  return total;
}

// Recovery may move an open order while its ignored session observations
// remain in main. Only the registered checkout of this same repository can
// contribute observations; the current checkout still owns canonical state.
function observationRoots(root) {
  try {
    const main = mainWorktree(root);
    if (
      realpathSync(main) !== realpathSync(root) &&
      worktreeHasCheckout(main, {
        commonDirectory: resolve(
          root,
          runGit(root, ["rev-parse", "--git-common-dir"]),
        ),
        branch: "main",
      })
    )
      return [main, root];
  } catch {
    // A missing original checkout cannot supply observations. Parsing an
    // admitted journal happens outside this discovery fallback and stays strict.
  }
  return [root];
}

const requireObservationFile = (root, path) => {
  if (
    existsSync(join(root, path)) &&
    !containedRegularFile(join(root, path), root)
  )
    throw new Error(
      "Supplemental meter observations must be contained regular files in the registered main checkout",
    );
};
function journalCopies(root, supplemental = false) {
  // Installed harness observations retain their physical lane until loader
  // migration; keep configured historical copies too and deduplicate prefixes.
  const directories = [
    docPath(root, "control", "local/harness"),
    dispatchJournalDirectory(root),
  ];
  return [...new Set(directories)].flatMap((directory) =>
    journalDirectoryCopies(root, directory, supplemental),
  );
}
function journalDirectoryCopies(root, directory, supplemental) {
  if (!existsSync(directory)) return [];
  if (
    supplemental &&
    (!lstatSync(directory).isDirectory() ||
      realpathSync(directory) !== resolve(directory))
  )
    throw new Error(
      "Supplemental meter journals must stay within the registered main checkout",
    );
  return readdirSync(directory)
    .filter((name) => /^[a-f0-9]{64}\.jsonl$/.test(name))
    .map((name) => {
      if (supplemental) {
        requireObservationFile(root, join(relative(root, directory), name));
        requireObservationFile(
          root,
          join(relative(root, directory), name.slice(0, -1)),
        );
      }
      const state = json(
        root,
        join(relative(root, directory), name.slice(0, -1)),
        {},
      );
      let role;
      const raw = jsonl(root, join(relative(root, directory), name));
      return {
        name,
        raw,
        rows: raw.map((row) => {
          if (row.role) role = row.role;
          // Timing follows the evaluated event. Attribute it from the preceding
          // observed role, without an extra session-file read on every hook call.
          return {
            ...row,
            workOrder: Object.hasOwn(row, "workOrder")
              ? row.workOrder
              : state.workOrder,
            journal: name,
            ...(row.hookTiming && !row.role && role ? { role } : {}),
          };
        }),
      };
    });
}
function hookObservations(root, workOrder, roots = [root]) {
  const journals = new Map();
  for (const source of roots)
    for (const copy of journalCopies(source, source !== root)) {
      const prior = journals.get(copy.name);
      if (!prior) {
        journals.set(copy.name, copy);
        continue;
      }
      // A copied journal shares its original prefix. Deduplicate that prefix
      // only, preserving identical later events and both divergent suffixes.
      let prefix = 0;
      while (
        prefix < prior.raw.length &&
        prefix < copy.raw.length &&
        JSON.stringify(prior.raw[prefix]) === JSON.stringify(copy.raw[prefix])
      )
        prefix++;
      // Raw events are shared; sidecar attribution is a checkout projection.
      // A stale supplemental projection cannot erase the current one's known
      // order. Explicit event attribution is already identical in both copies.
      if (source === root)
        for (let index = 0; index < prefix; index++)
          if (copy.rows[index].workOrder !== undefined)
            prior.rows[index] = copy.rows[index];
      prior.rows.push(...copy.rows.slice(prefix));
    }
  return [...journals.values()].flatMap(({ rows }) =>
    rows.filter((row) => row.workOrder === workOrder),
  );
}
// Every row of the usage ledger, of this checkout and of any other root read
// beside it.
const ledgerRows = (root, roots = [root]) =>
  roots.flatMap((source) => {
    const path = docRelative(source, "control", "local/process/usage.jsonl");
    if (source !== root) requireObservationFile(source, path);
    return jsonl(source, path);
  });
function usageRows(root, workOrder, roots = [root]) {
  return latestUsage(ledgerRows(root, roots), workOrder);
}
// The latest observation of a dispatch wins, whatever order the rows are
// read in: retained copies are read by name, and preservation's `-10` sorts
// before `-2`. Rows are ordered by the instant each observation counts up
// to (its cutoff, or its recording time where it names none), then by
// recording time, as the usage reading orders them
// (packages/skeleton/src/usage-reading.mjs): two recorders of one session
// may write out of turn, and the later count is the later observation's.
// An undated value counts as earlier than any dated one, and rows equal on
// both keep the order they were read in.
const dated = (value) => {
  const time = Date.parse(value ?? "");
  return Number.isFinite(time) ? time : -Infinity;
};
const byTime = (a, b) => (a === b ? 0 : a - b);
// The dispatch a usage row observes: its role, its start, its session (or
// its ordinal among a role's rows that name none) and its source.
const usageDispatchKey = (row) =>
  `${row.role}:${row.startedAt ?? "dispatch"}:${row.sessionKey ?? row.ordinal ?? 0}:${row.observation.source}`;
// One order's rows in the order their observations were made, less those a
// later record supersedes.
const standingUsage = (parsed, workOrder) => {
  const rows = parsed
    .filter((row) => row.workOrder === workOrder)
    .map((row) => {
      const recorded = dated(row.recordedAt);
      const observed = dated(row.observation.observedAt);
      return [observed === -Infinity ? recorded : observed, recorded, row];
    })
    .sort(([a, x], [b, y]) => byTime(a, b) || byTime(x, y))
    .map(([, , row]) => row);
  const superseded = new Set(rows.flatMap((row) => row.supersedes ?? []));
  return rows.filter((row) => !superseded.has(usageRecordIdentity(row)));
};
function latestUsage(parsed, workOrder) {
  const latest = new Map();
  for (const row of standingUsage(parsed, workOrder))
    latest.set(usageDispatchKey(row), row);
  return [...latest.values()].map(({ sessionKey, supersedes, ...row }) => row);
}
/** Every observation of one order's dispatches, each once and in the order
 * recorded, with the key of the dispatch it observes (`series`): the rows
 * `latestUsage` takes the last of. `sessionId` names the session a row
 * observes whatever source measured it, and a row a session's own record
 * gave, as against one a launcher took from a worker's result, is marked
 * `session`. A row that holds no count of the dispatch (a failed
 * collection, a count of another scope) says nothing a measured row of the
 * same session does not: it is left out wherever that session has one, and
 * stands where it has none, so that the session is still seen. */
function usageSeries(parsed, workOrder) {
  const seen = new Set();
  const rows = standingUsage(parsed, workOrder)
    .filter((row) => {
      const identity = usageRecordIdentity(row);
      return !seen.has(identity) && seen.add(identity);
    })
    .map(({ sessionKey, supersedes, ...row }) => ({
      ...row,
      series: usageDispatchKey({ ...row, sessionKey }),
      sessionId: `${row.role}:${row.startedAt ?? "dispatch"}:${sessionKey ?? row.ordinal ?? 0}`,
      session:
        Boolean(sessionKey) ||
        /-transcript-/u.test(String(row.observation.source)),
    }));
  const measuredSessions = new Set(
    rows.filter(measuredUsage).map((row) => row.sessionId),
  );
  return rows.filter(
    (row) => measuredUsage(row) || !measuredSessions.has(row.sessionId),
  );
}
/** Whether a usage row holds counters a host reported of the dispatch: a
 * failed collection holds none, and a count of another scope (a session's
 * cumulative count, one with no baseline) is of something else. */
const measuredUsage = (row) =>
  row.observation?.source !== "unavailable" &&
  row.observation?.scope === "dispatch";

// `worktree finish` keeps a closed order's usage file in its retained lane,
// under the collision names preservation gives it (harness-prune.mjs matches
// the same names). Lane-relative paths, sorted, so a snapshot names them
// stably; which observation wins does not depend on this order (latestUsage).
const retainedUsageName = new RegExp(
  String.raw`(?:^|/)process(?:\.from-WO-\d{3,}(?:-\d+)?)*/usage\.jsonl(?:\.from-WO-\d{3,}(?:-\d+)?)*$`,
  "u",
);
const laneFiles = (directory, prefix = "") =>
  readdirSync(join(directory, prefix), { withFileTypes: true }).flatMap(
    (entry) => {
      const path = prefix ? `${prefix}/${entry.name}` : entry.name;
      // A link, to a file or a directory, is never followed out of the lane.
      return entry.isDirectory()
        ? laneFiles(directory, path)
        : entry.isFile()
          ? [path]
          : [];
    },
  );
/** A retained lane's usage copies, each with every line it could parse; a
 * line that is not JSON is counted, never read and never fatal. */
export function retainedUsageCopies(root, workOrder) {
  const lane = docRelative(root, "control", `local/retained/${workOrder}`);
  const directory = join(root, lane);
  if (!existsSync(directory) || !lstatSync(directory).isDirectory()) return [];
  return laneFiles(directory)
    .filter((path) => retainedUsageName.test(path))
    .sort()
    .map((path) => {
      const bytes = readFileSync(join(directory, path));
      const rows = [];
      let unreadable = 0;
      for (const line of bytes.toString("utf8").split("\n").filter(Boolean))
        try {
          const row = JSON.parse(line);
          if (row && typeof row === "object" && row.observation) rows.push(row);
          else unreadable++;
        } catch {
          unreadable++;
        }
      return { path, lanePath: `${lane}/${path}`, bytes, rows, unreadable };
    });
}
const retainedUsage = (copies, workOrder) =>
  latestUsage(
    copies.flatMap((copy) => copy.rows),
    workOrder,
  );

const roleRank = (role) =>
  dispatchKinds.includes(role) ? dispatchKinds.indexOf(role) : Infinity;
const orderedRoles = (roles) =>
  [...new Set(roles.filter((role) => typeof role === "string"))].sort(
    (a, b) => roleRank(a) - roleRank(b) || a.localeCompare(b),
  );
// The role whose completion each attested event records.
const ATTESTING_ROLE = {
  ImplementationReady: "executor",
  RepairCompleted: "executor",
  VerificationCompleted: "verifier",
  FinalReviewCompleted: "reviewer",
};
/** The model each session of an order attests, by the session its usage
 * rows observe (`sessionId`, or a row's `series` where it names none). An
 * attested event (a completion, or a record a role's session made during
 * its phase) is the record of the session of that role that had started
 * most recently when the event was recorded, and a session's model is the
 * one its events name. A session no event of its role falls to, or whose
 * events name two models, has none: its usage is priced as unknown and
 * never at another session's model. Rows a launcher recorded from a
 * worker's result are no session and are given none.
 * @param {readonly object[]} events the order's control events
 * @param {readonly {series: string, sessionId?: string, session?: boolean, role: string, startedAt?: string}[]} rows
 * @returns {Map<string, string>} */
export function attestedSessionModels(events, rows) {
  const sessions = new Map();
  for (const row of rows) {
    const session = row.sessionId ?? row.series;
    if (row.session && !sessions.has(session))
      sessions.set(session, {
        role: row.role,
        startedAt: dated(row.startedAt),
      });
  }
  const named = new Map();
  for (const event of events) {
    const role = event.recordingSession?.role ?? ATTESTING_ROLE[event.type];
    const model = event.actor?.model;
    const at = dated(event.recordedAt);
    if (
      !role ||
      typeof model !== "string" ||
      !model ||
      model === "unknown" ||
      at === -Infinity
    )
      continue;
    let chosen = null;
    for (const [id, session] of sessions)
      if (
        session.role === role &&
        session.startedAt <= at &&
        (chosen === null || session.startedAt >= sessions.get(chosen).startedAt)
      )
        chosen = id;
    if (chosen !== null)
      named.set(chosen, (named.get(chosen) ?? new Set()).add(model));
  }
  return new Map(
    [...named]
      .filter(([, models]) => models.size === 1)
      .map(([session, models]) => [session, [...models][0]]),
  );
}
/** The usage ledger as the usage report reads it: every dispatch
 * observation this checkout holds, of any order it names and of the planning
 * passes, each with the series of the dispatch it observes and the model
 * that dispatch's own session attests. An order's rows are the ones the
 * meter reads: those no later record supersedes, the registered main
 * checkout's ledger too while the order is in flight, and, for a role the
 * ledger holds no measured row of, the order's retained usage copies.
 * Totals that survive only in an order's snapshot name no day, so they are
 * no row of this reading. */
export function usageLedgerRows(root) {
  const control = readControl(root);
  const inFlight = (workOrder) => {
    const phase = control.orders.get(workOrder)?.state.phase;
    return phase !== undefined && !["closed", "withdrawn"].includes(phase);
  };
  const own = ledgerRows(root);
  const roots = observationRoots(root);
  const every = roots.length > 1 ? ledgerRows(root, roots) : own;
  const retained = join(root, docRelative(root, "control", "local/retained"));
  const named = [
    ...every.map((row) => row?.workOrder),
    ...(existsSync(retained) && lstatSync(retained).isDirectory()
      ? readdirSync(retained)
      : []),
  ].filter((name) => typeof name === "string" && /^WO-\d{3}$/u.test(name));
  return [
    ...[...new Set(named)].sort().flatMap((workOrder) => {
      const live = usageSeries(inFlight(workOrder) ? every : own, workOrder);
      const measured = new Set(
        live.filter(measuredUsage).map((row) => row.role),
      );
      // A retained copy is read for a role the ledger measured nothing
      // of, and then stands in place of that role's unmeasured rows.
      const kept = usageSeries(
        retainedUsageCopies(root, workOrder).flatMap((copy) => copy.rows),
        workOrder,
      ).filter((row) => !measured.has(row.role));
      const copied = new Set(kept.map((row) => row.role));
      const rows = [
        ...live.filter((row) => measuredUsage(row) || !copied.has(row.role)),
        ...kept,
      ];
      const models = control.orders.has(workOrder)
        ? attestedSessionModels(eventsForOrder(control, workOrder), rows)
        : new Map();
      return rows.map(({ session, sessionId, ...row }) => ({
        ...row,
        series: `${workOrder}:${row.series}`,
        model: models.get(sessionId) ?? null,
      }));
    }),
    ...usageSeries(own, null).map(({ session, sessionId, ...row }) => ({
      ...row,
      series: `planning:${row.dispatch ?? ""}:${row.series}`,
      model: null,
    })),
  ];
}
/** What this checkout's sessions used on one local calendar day, by the
 * usage report's own reading of the ledger, so that a line printed from it
 * and `npm run meta -- --usage` agree. `totalTokens` is what the day's
 * observations are known to have used: each one's total where its host
 * reported one, and the classes it reported where it did not. `partial`
 * says that an observation of the day holds no count or fell, so the day
 * used at least that much. The estimate is in dollars at the instance's
 * declared prices, and null where a session of the day ran a model with no
 * declared price (`unpriced` names each), attests no model (`unattested`)
 * or holds no count. `pricedUsd` is what the observations that do have an
 * estimate come to, so a reader knows the least the day cost where the
 * whole is unknown. Both least amounts are summed an observation at a time
 * (the reading's `knownTokens` and `knownUsd`): one with no count takes
 * nothing from what another measured, though both be sessions of one role
 * of one order. A day with no observation used nothing. */
export function dayUse(
  root,
  {
    now = new Date(),
    timeZone,
    rows = usageLedgerRows(root),
    prices = loadConfig(root).workers.prices,
  } = {},
) {
  const day = localDay(new Date(now).toISOString(), timeZone);
  const reading = usageReading(rows, {
    since: day,
    ...(timeZone ? { timeZone } : {}),
    prices,
  });
  const entry = reading.byDay.find((row) => row.day === day);
  const unestimated = (entry?.roles ?? []).filter(
    (role) => role.estimateUsd === null,
  );
  return {
    day,
    timeZone: reading.timeZone,
    totalTokens: entry?.knownTokens ?? 0,
    partial: Boolean(
      entry &&
      (entry.totalTokens === null || entry.unmeasured > 0 || entry.fell > 0),
    ),
    estimateUsd: entry ? entry.estimateUsd : 0,
    pricedUsd: entry?.knownUsd ?? 0,
    unpriced: [
      ...new Set(
        unestimated.flatMap((role) =>
          role.model !== null && !Object.hasOwn(reading.prices, role.model)
            ? [role.model]
            : [],
        ),
      ),
    ].sort(),
    unattested: unestimated.some((role) => role.model === null),
  };
}
/** Usage totals by role: tokens, cost, commands and steps over the dispatch
 * rows the meter already sums; wall time over every row, as dispatch rows do.
 * Beside the total stand the four classes that do not overlap (uncached
 * input, cache read, cache write, output), each the sum of what the rows
 * reported and `null` where no row reported it. */
export function usageTotals(rows) {
  return Object.fromEntries(
    orderedRoles(rows.map((row) => row.role)).map((role) => {
      const all = rows.filter((row) => row.role === role),
        dispatch = all.filter((row) => row.observation?.scope === "dispatch");
      const classes = sumUsageClasses(
        dispatch.map((row) =>
          usageClasses(row.observation.usage, row.observation.source),
        ),
      );
      return [
        role,
        {
          dispatches: dispatch.length,
          totalTokens: sumKnown(
            dispatch.map((row) => row.observation.usage?.totalTokens),
          ),
          uncachedInputTokens: classes.uncachedInput,
          cacheReadTokens: classes.cacheRead,
          cacheWriteTokens: classes.cacheWrite,
          outputTokens: classes.output,
          costUsd: sumKnown(
            dispatch.map((row) => row.observation.usage?.costUsd),
          ),
          commandsRun: sumKnown(
            dispatch.map((row) => row.observation.activity?.commandsRun),
          ),
          stepCount: sumKnown(
            dispatch.map((row) => row.observation.activity?.stepCount),
          ),
          durationMs: sumKnown(all.map((row) => row.durationMs)),
        },
      ];
    }),
  );
}

// The operator's directions, counted from what the record publishes (WO-170).
// The docs check has required a control prefix on every dispatch since WO-085;
// records filed before it are counted when they begin with "operator", except
// the lifecycle dispatch "Operator resume:" that names no direction (a control
// phrase, or a word beginning "direct" or "correct"). Each record counts once.
const directionPrefixes = [
  ["scope expand:", "scopeExpand"],
  ["operator override:", "operatorOverride"],
  ["analysis:", "analysis"],
  ["conversation only:", "conversationOnly"],
  ["quality pass:", "qualityPass"],
];
// A retraction and a reopened handoff are the operator's acts through a
// capture, as a waiver is; a defect record is a role's judgment and no
// direction (WO-249).
const directionEvents = [
  "OperatorOverrideRecorded",
  "RecordCorrected",
  "CriterionWaived",
  "OffRampRetracted",
  "HandoffReopened",
];

// The operator step a dispatch names, as WO-172's hand classification reads
// it: the first step, reading left to right. A match
// counts only in a clause that names the operator (a scope expansion is always
// the operator's); one the text marks as prior, standing or cited is a
// reference, and a dispatch that names no step reads `none`.
const stepWords = [
  [
    "scope-expansion",
    /\bscope[ -]expan(?:d|ds|ded|sion|sions)\b|\bexpan(?:ds|ded) (?:its )?scope\b|\bauthori[sz]\w*[^;.]{0,60}?\bexpansion\b|\b(?:widened|expanded|extended|broadened)\b[^;.]{0,40}?\b(?:scope|order|WO-\d{3})\b|\b(?:added|brought|folded|pulled)\b[^;.]{0,60}?\b(?:into|to|in) (?:this|the) (?:work )?order(?:'s)? scope\b/giu,
  ],
  [
    "override",
    /\boverr(?:ide|ode|idden)\b|\boverruled\b[^;.]{0,30}?\b(?:hold|gate|refusal|reservation|lock|block)\b/giu,
  ],
  [
    "takeover",
    /\btake-?over\b|\btook (?:\w+ )?over\b|\bstepped in\b(?: and| to)? (?:finish|finished|complete|completed|run|ran|restart|restarted|take|took)\b|\bpicked up the (?:failed|stopped|crashed|dead|stalled) \w+/giu,
  ],
  [
    "answer",
    /\banswer(?:s|ed)?\b|\brespon(?:se|ded)\b|\brepl(?:y|ied)\b|\boperator selected\b|\bchose\b|\bpicked\b|\bwent with\b|\bopted for\b|\bconfirm(?:ed|ation)\b/giu,
  ],
  ["answer", /\bfollowed by [A-Z]/gu],
  [
    "correction",
    /\bcorrect(?:ion|ions|ed)\b|\brejected\b(?! by)|\brejects\b|\bchalleng(?:es|ed)\b|\bclarif(?:ication|ied|ies)\b|\brefin(?:ed|ement)\b|\bpointed out\b|\bobjected\b|\bpushed back\b|\bflagged\b|\boverruled\b|\bmis(?:read|understood)\b/giu,
  ],
  [
    "direction",
    /\bdirect(?:ion|ions|ed|s|ing)\b|\bsteer(?:ed|ing|s)?\b|\brequir(?:e|es|ed|ement)\b(?! (?:in|by) WO-)|\brequests?\b|\brequested\b|\basked (?:for|to|that)\b|\basks for\b|\btold (?:\w+ ){0,2}to\b|\bsaid to\b|\binstruct(?:ion|ed|s)\b|\bauthori[sz](?:ed|es|ation)\b|\bapprov(?:ed|al|es)\b|\bpermit(?:s|ted)\b|\baccepts\b|\bsigned off\b|\boperator continue\b/giu,
  ],
  [
    "other-step",
    /(?<!open )\bquestion\b(?! (?:for|to) the operator)|\basked\b(?! (?:for|to|that)\b)|\basks\b(?! for\b)|\bideation\b|\breport(?:s|ed)\b|\bnote(?:d)?\b|\bmessages?\b|\blive (?:attempts?|runs?|tests?|smokes?)\b|\bran\b[^;.]{0,40}?\blive\b|\bsupplied\b|\bshared\b|\bmused\b|\bwondered\b|\bfloated\b/giu,
  ],
];
// An option label the operator picked from a question tool is an answer even
// where the dispatch does not name the operator.
const optionLabel = /\(Recommended\)/gu;
// A reference (a prior, standing or cited step) and content the dispatch
// covers (a word under a modal, "the required series") are not steps.
const referenceBefore =
  /\b(?:standing|continuing|continued (?:under|after)|within|under the|previously|earlier|the (?:recorded|approved|required|authori[sz]ed))\b|\bthe operator-$|\bD\d{3}\b|\b(?:must|should|shall|cannot|can|may)(?: not)? $/iu;
const referenceAfter =
  /^[^;]{0,40}?\((?:WO-\d{3}-)?D\d{3}\)|^[^;]{0,40}?\b(?:recorded in|still (?:holds|stands|applies))\b|^\s*section\b/iu;
// A selection of a model, effort or harness is the session's setting, not a
// step the operator took in the work.
const settingNear =
  /\b(?:model|effort|harness|fable|opus|sonnet|haiku|gpt-?\S*|codex|claude)\b/iu;
// A negated step and a step another role took are not the operator's.
const negatedBefore =
  /\b(?:no|not|never|without|n't|gave no|has not|had not|did not)\b[^;,.]{0,24}$/iu;
const otherActor =
  /\b(?:executor|verifier|reviewer|refuter|planner|agent)\b/giu;
const lastAt = (text, pattern) => {
  let at = -1;
  for (const match of text.matchAll(pattern)) at = match.index;
  return at;
};
// A reply or a picked option label in the clause makes a direction an answer.
const answerCue =
  /\b(?:answered|when asked|in chat|after being shown|check-in)\b|\('[^']+'\)/iu;
export const OPERATOR_STEPS = [
  "correction",
  "direction",
  "scope-expansion",
  "override",
  "takeover",
  "answer",
];
export function operatorStep(dispatch) {
  const text = String(dispatch).trim();
  if (/^scope expand:/iu.test(text)) return "scope-expansion";
  if (/^quality pass:/iu.test(text)) return "direction";
  if (/^operator override:/iu.test(text)) return "override";
  const steps = [];
  let offset = 0;
  for (const clause of text.split(/(?<=;|\.(?=\s|$)|\s—\s)/u)) {
    const operator = /\boperator/iu.test(clause);
    for (const match of clause.matchAll(optionLabel))
      steps.push({ at: offset + match.index, step: "answer" });
    for (const [step, pattern] of stepWords)
      for (const match of clause.matchAll(pattern)) {
        // A marker reaches back only within its phrase: to the last comma.
        const window = clause.slice(Math.max(0, match.index - 60), match.index);
        const before = window.slice(window.lastIndexOf(",") + 1),
          after = clause.slice(match.index + match[0].length);
        if (
          /selected$/iu.test(match[0]) &&
          (settingNear.test(after.slice(0, 40)) ||
            settingNear.test(window.slice(-40)))
        )
          continue;
        // The actor of a step is the last one named before it: the operator,
        // or another role named after the operator's last mention.
        const actorBefore = clause.slice(0, match.index);
        const lastOperator = lastAt(actorBefore, /\boperator/giu);
        const lastOther = lastAt(actorBefore, otherActor);
        if (
          (operator || step === "scope-expansion") &&
          !referenceBefore.test(before) &&
          !referenceAfter.test(after) &&
          !negatedBefore.test(before) &&
          !(lastOther !== -1 && lastOther > lastOperator) &&
          !(/^[\w-]+ed$/u.test(match[0]) && /\bthe $/iu.test(before))
        )
          steps.push({
            at: offset + match.index,
            // A direction given in reply is an answer; one to proceed past a
            // hold is an override.
            step:
              step === "direction" && answerCue.test(clause)
                ? "answer"
                : step === "direction" && /\boverrid(?:e|den)\b/iu.test(clause)
                  ? "override"
                  : step,
          });
      }
    offset += clause.length;
  }
  // The earliest step wins; at one position the lexicon's order decides.
  return steps.sort((a, b) => a.at - b.at)[0]?.step ?? "none";
}
const lifecycleStepKinds = {
  correction: "resumeCorrection",
  direction: "resumeDirection",
  "scope-expansion": "resumeScopeExpansion",
  override: "resumeOverride",
  takeover: "resumeTakeover",
  answer: "resumeAnswer",
};
export function operatorDirections(decisions, events) {
  const byKind = Object.fromEntries(
    [
      ...directionPrefixes.map(([, kind]) => kind),
      "operatorLabel",
      ...Object.values(lifecycleStepKinds),
      ...directionEvents,
    ].map((kind) => [kind, 0]),
  );
  for (const { dispatch } of decisions) {
    const text = String(dispatch).trimStart();
    const prefix = directionPrefixes.find(([value]) => text.startsWith(value));
    if (prefix) byKind[prefix[1]]++;
    else if (
      /^operator\b/iu.test(text) &&
      (!/^operator(?:'s)? resume\b/iu.test(text) ||
        /scope expand|operator override|analysis:|conversation only|quality pass|\b(?:direct|correct)/iu.test(
          text,
        ))
    )
      byKind.operatorLabel++;
    // A lifecycle dispatch the rules above leave uncounted counts the
    // operator step it names after its resume: prefix (WO-172).
    else if (/^(?:operator(?:'s)? )?resume:/iu.test(text)) {
      const kind = lifecycleStepKinds[operatorStep(text)];
      if (kind) byKind[kind]++;
    }
  }
  for (const event of events)
    if (directionEvents.includes(event.type)) byKind[event.type]++;
  return {
    total: Object.values(byKind).reduce((sum, value) => sum + value, 0),
    byKind,
    source:
      "committed decision dispatches (control prefixes, legacy operator labels and the operator step a lifecycle dispatch names) and control events",
  };
}

/** Intake captures each ledger planning pass cites: distinct intake paths in
 * its section, a count and never the text. A pass files several orders, so no
 * capture is attributed to one order's directions. */
export function planningCaptures(root) {
  const path = docRelative(root, "lineage", "idea-ledger.md");
  if (!existsSync(join(root, path))) return [];
  const ledger = readFileSync(join(root, path), "utf8");
  const intake = new RegExp(
    String.raw`${rootPattern(root, "intake")}/[^\s\x60'")]+`,
    "gu",
  );
  // A pass is a level-two section; its text runs from its heading to the
  // next heading at that level or above.
  const sections = markdownSections(ledger).filter(
    (section) => section.depth === 2,
  );
  return sections.flatMap(({ title: heading, start, bodyEnd }) => {
    const date = heading.match(/\b\d{4}-\d{2}-\d{2}\b/u)?.[0];
    if (!date || !/planning pass/iu.test(heading)) return [];
    const section = ledger.slice(start, bodyEnd);
    return [
      {
        pass: `planning-${createHash("sha256").update(heading).digest("hex").slice(0, 16)}`,
        date,
        captures: new Set(
          (section.match(intake) ?? []).map((value) =>
            value.replace(/[.,;:]+$/u, ""),
          ),
        ).size,
      },
    ];
  });
}

const unavailableCorrections = () => ({
  total: null,
  byPhase: null,
  byUnit: null,
  byPhaseAndUnit: null,
  source: "unavailable",
});

// The order's own meter row, bounded, written where its journals are (WO-170).
// A dispatch row keeps its observed values; an absent one reads unavailable.
// The bound holds the heaviest row of all seven roles, 8211 bytes when set.
export const SNAPSHOT_BYTES = 9216;
/** Indented to the row's fields; a dispatch row, a role's totals or a unit
 * map stays on one line, so the bound holds more than whitespace. */
export function snapshotText(value) {
  const format = (node, depth) => {
    if (depth >= 4 || node === null || typeof node !== "object")
      return JSON.stringify(node);
    const list = Array.isArray(node);
    const entries = list
      ? node.map((item) => format(item, depth + 1))
      : Object.entries(node).map(
          ([key, item]) => `${JSON.stringify(key)}: ${format(item, depth + 1)}`,
        );
    if (!entries.length) return list ? "[]" : "{}";
    const inner = "  ".repeat(depth + 1);
    return `${list ? "[" : "{"}\n${entries.map((entry) => inner + entry).join(",\n")}\n${"  ".repeat(depth)}${list ? "]" : "}"}`;
  };
  return `${format(value, 0)}\n`;
}
const observedDispatches = (rows) =>
  rows
    .map(({ delta, ...row }) =>
      Object.fromEntries(
        Object.entries(row).filter(([, value]) => value !== null),
      ),
    )
    .filter((row) => Object.keys(row).length > 1);
export function orderSnapshot(meta, workOrder, source) {
  const order = meta.orders.find((row) => row.workOrder === workOrder);
  if (!order) throw new Error(`${workOrder} is not a row of this meter`);
  return {
    schemaVersion: 1,
    kind: "order-meter-snapshot",
    observedAt: meta.observedAt,
    revision: meta.revision,
    source,
    orders: [
      {
        workOrder,
        phase: order.phase,
        metrics: order.metrics,
        corrections: order.corrections,
        directions: order.directions,
        ...(order.boundStops
          ? {
              boundStops: order.boundStops,
              boundAcceptances: order.boundAcceptances,
              afterStop: order.afterStop,
            }
          : {}),
        usageByRole: Object.fromEntries(
          Object.entries(order.usageByRole).map(
            ([role, { source, ...totals }]) => [role, totals],
          ),
        ),
        dispatches: observedDispatches(order.dispatches),
        declared: order.declared,
      },
    ],
  };
}
/** Open orders snapshot their journals. A later explicit meta --write from a
 * linked checkout refreshes only retained usage after close; it preserves the
 * earlier metrics/cutoff and writes nothing in the registered main checkout. */
export function writeOrderSnapshot(root, meta, workOrder) {
  const path = docRelative(root, "evidence", `${workOrder}/meta.json`);
  const phase =
    meta.orders.find((row) => row.workOrder === workOrder)?.phase ??
    readControl(root).orders.get(workOrder)?.state.phase;
  let snapshot;
  if (["closed", "withdrawn"].includes(phase)) {
    const retainedRoot = observationRoots(root).find(
      (source) => realpathSync(source) !== realpathSync(root),
    );
    if (!retainedRoot)
      return {
        path,
        written: false,
        reason: `${workOrder} is ${phase}; refresh retained usage from a linked worktree with registered main using npm run meta -- --write ${path}`,
      };
    let prior;
    try {
      if (
        existsSync(join(root, path)) &&
        !containedRegularFile(join(root, path), root)
      )
        throw new Error("not a contained regular snapshot");
      prior = json(root, path);
      if (
        prior &&
        (!Array.isArray(prior.orders) ||
          !prior.orders.some((order) => order.workOrder === workOrder) ||
          (prior.usageCopies !== undefined &&
            !Array.isArray(prior.usageCopies)))
      )
        throw new Error("snapshot does not describe this order");
    } catch {
      return {
        path,
        written: false,
        reason: `preserve unreadable meter snapshot ${path}; repair it before refreshing retained usage`,
      };
    }
    const copies = retainedUsageCopies(retainedRoot, workOrder);
    const missing = (prior?.usageCopies ?? []).find(
      (held) => !copies.some((copy) => copy.path === held.path),
    );
    if (missing)
      return {
        path,
        written: false,
        reason: `previously carried usage copy ${missing.path} is missing; preserve ${path} and recover the copy before refreshing`,
      };
    let currentUsage;
    try {
      currentUsage = jsonl(
        retainedRoot,
        docRelative(retainedRoot, "control", "local/process/usage.jsonl"),
      ).filter((row) => row?.workOrder === workOrder);
      if (currentUsage.some((row) => !row.observation))
        throw new Error("invalid usage observation");
    } catch {
      return {
        path,
        written: false,
        reason: `registered main usage observations are unreadable; preserve ${path} and repair the local usage lane before refreshing`,
      };
    }
    snapshot = recoveredUsageSnapshot(
      retainedRoot,
      workOrder,
      prior,
      meta.observedAt,
      path,
      currentUsage,
    );
    if (!snapshot)
      return {
        path,
        written: false,
        reason: `registered main has no retained usage copy of ${workOrder}; preserve ${path}`,
      };
  } else if (!phase) {
    return {
      path,
      written: false,
      reason: `${workOrder} is not a row of this meter`,
    };
  }
  const roots = observationRoots(root);
  const journals = snapshot
    ? 0
    : new Set(
        hookObservations(root, workOrder, roots).map((row) => row.journal),
      ).size;
  if (!snapshot && !journals)
    return {
      path,
      written: false,
      reason: `this checkout holds no session journal of ${workOrder}`,
    };
  if (!snapshot) {
    snapshot = orderSnapshot(
      meta,
      workOrder,
      `${roots.length > 1 ? "the order's checkout and its registered main checkout" : "the order's checkout"}: ${journals} session journal${journals === 1 ? "" : "s"}, their available usage observations, current-checkout gate rows and canonical control fold`,
    );
    const copies = retainedUsageCopies(root, workOrder);
    if (copies.length)
      Object.assign(
        snapshot,
        usageCopyProofs(
          copies,
          workOrder,
          meta.orders.find((order) => order.workOrder === workOrder).usage,
        ),
      );
  }
  const text = snapshotText(snapshot);
  const size = Buffer.byteLength(text);
  if (size > SNAPSHOT_BYTES)
    return {
      path,
      written: false,
      reason: `the snapshot would be ${size} bytes, above its ${SNAPSHOT_BYTES}-byte bound`,
    };
  const current = existsSync(join(root, path))
    ? readFileSync(join(root, path), "utf8")
    : null;
  if (current !== text) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  }
  return { path, written: current !== text, bytes: size };
}
// A normal snapshot may claim only copies represented in its selected usage
// rows. Recovery deliberately folds all readable retained rows together. Mixed
// or torn copies keep their lane even when some of their rows can be counted.
function usageCopyProofs(copies, workOrder, selected) {
  const normalize = ({ retained, ...row }) => JSON.stringify(row);
  const selectedRows = selected && new Set(selected.map(normalize));
  const carries = (copy) =>
    !copy.unreadable &&
    copy.rows.every((row) => row.workOrder === workOrder) &&
    (!selectedRows ||
      latestUsage(copy.rows, workOrder).every((row) =>
        selectedRows.has(normalize(row)),
      ));
  const count = (copy) => copy.rows.length + copy.unreadable;
  const usageCopies = copies.filter(carries).map((copy) => ({
    path: copy.path,
    sha256: createHash("sha256").update(copy.bytes).digest("hex"),
    rows: count(copy),
  }));
  const uncarriedCopies = copies
    .filter((copy) => !carries(copy))
    .map((copy) => ({
      path: copy.path,
      rows: count(copy),
      carriedRows: copy.rows.filter((row) => row.workOrder === workOrder)
        .length,
    }));
  return {
    usageCopies,
    ...(uncarriedCopies.length ? { uncarriedCopies } : {}),
  };
}

/** Recovery and explicit later refresh: usage totals by role from the retained copies
 * in `retainedRoot` (the main checkout), with each copy's SHA-256 so that the
 * prune can release the lane. An existing snapshot keeps its own row. */
export function recoveredUsageSnapshot(
  retainedRoot,
  workOrder,
  prior,
  now,
  priorPath = "the whole-meter snapshot",
  additionalUsage = [],
) {
  const copies = retainedUsageCopies(retainedRoot, workOrder);
  if (!copies.length) return null;
  const rows = latestUsage(
    [...copies.flatMap((copy) => copy.rows), ...additionalUsage],
    workOrder,
  );
  // The prune releases a lane whose every copy is named here (WO-171), so a
  // copy holding a row this snapshot does not carry (another order's, or one
  // it cannot read) is listed without its digest and keeps its lane.
  const { usageCopies, uncarriedCopies: uncarried = [] } = usageCopyProofs(
    copies,
    workOrder,
  );
  const recovered = {
    observedAt: now,
    source: additionalUsage.length
      ? "retained usage copies and this order's current main-checkout usage observations"
      : "retained usage copies in the main checkout's lane",
  };
  const kept = prior?.orders?.find((row) => row.workOrder === workOrder);
  const usageByRole = usageTotals(rows);
  if (kept)
    return {
      schemaVersion: 1,
      kind: "order-meter-snapshot",
      observedAt: prior.observedAt,
      revision: prior.revision ?? null,
      source:
        prior.kind === "order-meter-snapshot" && prior.source
          ? prior.source
          : `the order's row of ${priorPath} observed at ${prior.observedAt}`,
      orders: [
        {
          workOrder,
          phase: kept.phase,
          metrics: kept.metrics,
          ...(kept.corrections ? { corrections: kept.corrections } : {}),
          ...(kept.directions ? { directions: kept.directions } : {}),
          ...(kept.boundStops
            ? {
                boundStops: kept.boundStops,
                boundAcceptances: kept.boundAcceptances ?? [],
                afterStop: kept.afterStop ?? [],
              }
            : {}),
          usageByRole,
          dispatches: observedDispatches(kept.dispatches ?? []),
          declared: kept.declared ?? null,
        },
      ],
      usageRecovered: recovered,
      usageCopies,
      ...(uncarried.length ? { uncarriedCopies: uncarried } : {}),
    };
  return {
    schemaVersion: 1,
    kind: "order-meter-snapshot",
    observedAt: now,
    revision: null,
    source: recovered.source,
    orders: [{ workOrder, usageByRole }],
    usageCopies,
    ...(uncarried.length ? { uncarriedCopies: uncarried } : {}),
  };
}

function authorshipCost(observations) {
  const rows = observations
    .map((row) => row.authorship)
    .filter(
      (row) =>
        row &&
        ["durationMs", "files", "bytes", "commands"].every(
          (key) => Number.isFinite(row[key]) && row[key] >= 0,
        ),
    );
  return {
    authorshipSnapshots: rows.length || null,
    authorshipMs: sumKnown(rows.map((row) => row.durationMs)),
    authorshipBytes: sumKnown(rows.map((row) => row.bytes)),
    authorshipCommands: sumKnown(rows.map((row) => row.commands)),
    authorshipMeanMs: rows.length
      ? rows.reduce((total, row) => total + row.durationMs, 0) / rows.length
      : null,
    authorshipPeakBytes: rows.length
      ? Math.max(...rows.map((row) => row.bytes))
      : null,
  };
}

function hookCost(observations) {
  const durations = observations
    .map((row) => row.hookTiming?.durationMs)
    .filter((value) => Number.isFinite(value) && value >= 0);
  return {
    hookRuns: durations.length || null,
    hookMs: sumKnown(durations),
    hookMeanMs: durations.length
      ? sumKnown(durations) / durations.length
      : null,
    hookPeakMs: durations.length ? Math.max(...durations) : null,
  };
}

function guardRefusalCount(observations) {
  const invocations = new Set();
  let uncorrelated = 0;
  for (const row of observations) {
    if (!(row.refused || row.refusal || row.decision === "deny")) continue;
    const key = row.refusal?.invocationKey;
    if (typeof key === "string" && /^[a-f0-9]{64}$/.test(key))
      invocations.add(key);
    // Historical or identity-free outcomes cannot be paired by time or command
    // text without inventing a shared invocation. Preserve those observations.
    else uncorrelated++;
  }
  return invocations.size + uncorrelated;
}

export function trapRows(orders) {
  const definitions = [
    [
      "rule-beating",
      "Read-obligation bytes against diff bytes; Stop refusals and re-announcements",
      ["readAmplification", "stopRefusals", "reAnnouncements"],
    ],
    [
      "seeking-the-wrong-goal",
      "Machinery share of elapsed time; phase durations against code-change size",
      ["machineryShare", "elapsedPerCodeByte"],
    ],
    [
      "shifting-the-burden-to-the-intervenor",
      "Operator corrections and directions, manual closeout steps and emergency planning passes",
      [
        "operatorCorrections",
        "operatorDirections",
        "manualCloseoutSteps",
        "emergencyPasses",
      ],
    ],
    [
      "drift-to-low-performance",
      "Subject length, gate step count and cold-start byte series",
      ["coldStartBytes", "subjectCharacters", "gateStepCount"],
    ],
    [
      "policy-resistance",
      "Guard refusals, bypass tools and ad hoc scripts",
      ["guardRefusals", "bypassTools", "adHocScripts"],
    ],
  ];
  return definitions.map(([id, signal, metrics]) => {
    const metric = metrics[0];
    const series = orders.map((row, index) => ({
      workOrder: row.workOrder,
      value: row.metrics[metric] ?? null,
      delta: delta(row.metrics[metric], orders[index - 1]?.metrics[metric]),
    }));
    const indicators = metrics.map((metric) => ({
      metric,
      series: orders.map((row, index) => ({
        workOrder: row.workOrder,
        value: row.metrics[metric] ?? null,
        delta: delta(row.metrics[metric], orders[index - 1]?.metrics[metric]),
      })),
    }));
    const worsening = indicators
      .filter(
        (row) =>
          row.series.length >= 4 &&
          row.series
            .slice(-3)
            .every((value) => value.delta !== null && value.delta > 0),
      )
      .map((row) => row.metric);
    return {
      id,
      signal,
      ...(id === "shifting-the-burden-to-the-intervenor"
        ? {
            corrections: orders.map((row) => ({
              workOrder: row.workOrder,
              ...row.corrections,
            })),
            directions: orders.map((row) => ({
              workOrder: row.workOrder,
              ...row.directions,
            })),
          }
        : {}),
      metric,
      series,
      indicators,
      worsening,
      reopenCandidate: worsening.length > 0,
    };
  });
}

/** In how many of the last eight closed orders, by close time, the first
 * verification failed (WO-172). Fewer closed orders are counted as they are. No
 * threshold, trap rule or reopen candidate reads it. */
export function firstVerificationSummary(orders) {
  return {
    counted: orders.length,
    failed: orders.filter((row) => row.firstVerification === "fail").length,
    orders,
    source:
      "canonical control fold: the first completed verification of each of the last eight orders by close time",
  };
}
export const firstVerificationPhrase = (summary) =>
  summary.counted >= 8
    ? `first verification failed in ${summary.failed} of the last ${summary.counted} closed orders`
    : `first verification failed in ${summary.failed} of the ${summary.counted} closed orders counted (fewer than eight)`;

/** The planning cost table `npm run meta -- --plan-cost` writes: the subject's
 * rows with the meter's metrics, the trap signals and the first-verification
 * summary. */
export function planCostTable(meta, subject) {
  return {
    ...subject.costTable,
    observedAt: meta.observedAt,
    subjectRevision: subject.revision,
    rows: subject.orders.map((order) => ({
      workOrder: order.workOrderId,
      observedAt: meta.observedAt,
      metrics:
        meta.orders.find((row) => row.workOrder === order.workOrderId)
          ?.metrics ?? null,
    })),
    traps: meta.traps,
    firstVerifications: meta.firstVerifications,
  };
}

/** The table's bytes as `--plan-cost` writes them, whole. The 64 KB cap it
 * once carried was removed on the operator's direction of 2026-11-15: the
 * table holds the meter's whole-record data, the cap guarded nothing the
 * plan's review reads, and it refused every planning pass once WO-276's
 * record entered the meter's window. */
export function planCostText(table) {
  return prettyJson(table);
}

/** A gate row as the meter reads it: the fields `collectMeta` and
 * `reconcileCost` read, with of a timeline each task's `executed` alone and
 * of a dispatch bound its role alone. The rest of a row is a gate's detail,
 * most of the record's bytes, which no figure here reads. A row or a task
 * that is not an object, which no writer records, is kept as it is, so a
 * read of it fails, or does not, as on the whole row.
 * @param {any} row */
export function meterGateRow(row) {
  if (row === null || typeof row !== "object") return row;
  return {
    workOrder: row.workOrder,
    checkId: row.checkId,
    recordedAt: row.recordedAt,
    executed: row.executed,
    exitCode: row.exitCode,
    durationMs: row.durationMs,
    freshSuites: row.freshSuites,
    reusedSuites: row.reusedSuites,
    taskTimeline: Array.isArray(row.taskTimeline)
      ? row.taskTimeline.map((task) =>
          task !== null && typeof task === "object"
            ? { executed: task.executed }
            : task,
        )
      : undefined,
    boundStop: row.boundStop,
    dispatchBound: row.dispatchBound && { role: row.dispatchBound.role },
    role: row.role,
    executionMode: row.executionMode,
    evidenceRef: row.evidenceRef,
  };
}

/** Reconcile an explicit cost promise against recorded outcomes. Ambiguous prose
 * and absent measurements stay unknown; this projection never grants or refuses. */
export function reconcileCost(workOrder, cost, gateRows, observedAt) {
  const rows = gateRows.filter(
    (row) =>
      row.workOrder === workOrder &&
      ["npm test", "npm run test:full"].includes(row.checkId) &&
      row.executed,
  );
  const bound =
    /(?:fresh (?:product )?gate|fresh wall-clock)[^.;]{0,70}?(?:under|below|less than|<)\s*(\d+(?:\.\d+)?)\s*(seconds?|secs?|s|minutes?|mins?|m)\b/i.exec(
      cost,
    );
  const ceilingMs = bound
    ? Number(bound[1]) * (/^m/.test(bound[2]) ? 60000 : 1000)
    : null;
  const fresh = rows.filter(
    (row) =>
      row.exitCode === 0 &&
      Number.isFinite(row.durationMs) &&
      row.durationMs >= 0 &&
      (!row.reusedSuites || row.executionMode === "fresh"),
  );
  const shortfall =
    ceilingMs !== null && fresh.some((row) => row.durationMs >= ceilingMs);
  return {
    workOrder,
    promisedRemoval: cost || "unknown",
    observedAt,
    observedRows: rows.map(
      ({
        checkId,
        recordedAt,
        durationMs,
        exitCode,
        evidenceRef,
        executionMode,
      }) => ({
        checkId,
        recordedAt,
        durationMs,
        exitCode,
        evidenceRef,
        executionMode,
      }),
    ),
    ceilingMs,
    outcome: shortfall
      ? "shortfall"
      : ceilingMs !== null && fresh.length
        ? "met"
        : "unknown",
    planningInput: shortfall
      ? "Measured fresh gate exceeds the promised limit; reconsider at planning."
      : null,
  };
}

/** The meter's observation of a root. `reduceGateRow` stands in for the
 * meter's own reduction of each gate row, for a case that observes when the
 * rows are reduced; the figures read what it returns. */
export async function collectMeta(
  root,
  {
    now = new Date().toISOString(),
    previousEdition,
    reduceGateRow = meterGateRow,
  } = {},
) {
  const control = readControl(root),
    budgets = readBudgets(root),
    decisions = readDecisions(root),
    persisted = persistedCorrectionIds(root);
  const closed = [...control.orders]
    .filter(([, row]) => row.state.phase === "closed")
    .sort(([, a], [, b]) =>
      (a.closeRecordedAt ?? "").localeCompare(b.closeRecordedAt ?? ""),
    );
  // A withdrawn order is settled (WO-158): it is neither recent close
  // evidence nor work in flight.
  const selected = [
    ...closed.slice(-5),
    ...[...control.orders].filter(
      ([, row]) => !["closed", "withdrawn"].includes(row.state.phase),
    ),
  ];
  const coldStart = measureColdStarts(root, previousEdition);
  const sequencePath = docRelative(root, "planning", "sequence.md");
  const sizePaths = [
    sequencePath,
    docRelative(root, "planning", "work-order-map.md"),
    docRelative(root, "workOrders", "README.md"),
    docRelative(root, "workOrders", "HISTORY.md"),
    docRelative(root, "lineage", "idea-ledger.md"),
    "CLAUDE.md",
    ...coldStart.profiles.map((row) => row.path),
  ];
  const sizes = Object.fromEntries(
    sizePaths.map((path) => [path, bytes(root, path)]),
  );
  const manifest = json(root, ".claude/harness-manifest.json", {});
  let declared = {
    promptTokens: null,
    supports: null,
    units: null,
    hooks:
      manifest.installed?.filter((row) => /^\.claude\/hooks\//.test(row.path))
        .length ?? null,
  };
  try {
    const module = await import(
      pathToFileURL(
        join(root, "packages/skeleton/dist/src/loadouts/contributor.js"),
      ).href
    );
    const feedback = await import(
      pathToFileURL(
        join(root, "packages/skeleton/dist/src/loadouts/feedback.js"),
      ).href
    );
    const program = module.contributorConfiguredProgram().loadout;
    declared = {
      ...declared,
      promptTokens: program.supportCosts.reduce(
        (total, row) => total + row.promptTokens,
        0,
      ),
      supports: program.supportCosts.length,
      units: feedback.personalFeedback().units.length,
    };
  } catch {
    /* Missing compilation is explicit, never inferred from prose bytes. */
  }
  // Each gate row is reduced to what the meter reads as the scan hands it
  // on, so a long record's detail is never held whole; the rows are then
  // put in the whole reader's own order.
  const checks = [];
  scanGateChecks(root, (row) => checks.push(reduceGateRow(row)));
  checks.sort(byRecordedAt);
  const titles = mergedSubjects(root, 100);
  // How an order's judgments ended, read from the control fold and the
  // decisions, so an order whose journals are gone still has them (WO-172).
  const judgments = (
    workOrder,
    events = eventsForOrder(control, workOrder),
  ) => {
    const judged = orderJudgments(events).get(workOrder);
    return {
      failedVerifications: judged?.failedVerifications ?? 0,
      failedFinalReviews: judged?.failedFinalReviews ?? 0,
      repairs: judged?.repairs ?? 0,
      recordedCorrections: decisions.filter(
        (decision) =>
          decision.workOrder === workOrder && isCorrection(decision, persisted),
      ).length,
      firstVerification: judged?.firstVerification ?? null,
    };
  };
  const orders = selected.map(([workOrder, row]) => {
    const events = eventsForOrder(control, workOrder);
    const { firstVerification, ...judged } = judgments(workOrder, events);
    const phases = [
      ...completedPhaseAttempts(
        eventsForOrder(control, workOrder, { correctedActors: true }),
      ),
    ].map((attempt) => ({
      phase: attempt.phase,
      role: roleForPhase[attempt.phase],
      actor: projectActor(attempt.actor),
      elapsedMs: attempt.elapsedMs === "unknown" ? null : attempt.elapsedMs,
    }));
    const snapshotPath = ["meta.json", "meta-baseline.json"]
      .map((name) => docRelative(root, "evidence", `${workOrder}/${name}`))
      .find((path) => existsSync(join(root, path)));
    const snapshot = snapshotPath ? json(root, snapshotPath) : null;
    const found = snapshot?.orders?.find(
      (entry) => entry.workOrder === workOrder,
    );
    // A recovered snapshot holds usage totals by role and no metrics.
    const prior = found && { ...found, metrics: found.metrics ?? {} };
    const active = !["closed", "withdrawn"].includes(row.state.phase);
    const contextEdition = json(
      root,
      docRelative(root, "evidence", `${workOrder}/harness-context.json`),
    );
    const historicCold = contextEdition?.profiles?.map((profile) => ({
      role: profile.role,
      skillsRoot: profile.skillsRoot,
      bytes:
        profile.bytes ??
        sumKnown(
          (profile.after?.files ?? [])
            .filter(
              (file) =>
                file.path === "CLAUDE.md" || file.path.endsWith("/SKILL.md"),
            )
            .map((file) => file.bytes),
        ),
    }));
    // Journals leave with the order's worktree; its snapshot, written there by
    // release prepare, holds every session up to its cutoff. After the close a
    // checkout holds at most a later session's journal of the order (release
    // close on main), which is not the order's record, so journal values come
    // from the snapshot and every checkout reads the same: one written from
    // journals, or a closed order's row of an earlier whole-meter snapshot.
    // Corrections count only from journals, never the old decision count; with
    // no snapshot row, a journal-derived value is unavailable, never zero.
    const closedOrder = row.state.phase === "closed";
    const journalSnapshot = prior?.corrections?.source === "session-journal";
    const roots = ["closed", "withdrawn"].includes(row.state.phase)
      ? [root]
      : observationRoots(root);
    const hook = closedOrder ? [] : hookObservations(root, workOrder, roots);
    const held =
      !hook.length &&
      (journalSnapshot ||
        (closedOrder && Object.keys(prior?.metrics ?? {}).length))
        ? prior
        : null;
    const heldSource = `order snapshot ${snapshotPath} (cutoff ${snapshot?.observedAt ?? "unknown"})`;
    const corrections = hook.length
      ? correctionCounts(hook)
      : held && journalSnapshot
        ? prior.corrections
        : unavailableCorrections();
    const directions = operatorDirections(
      decisions.filter((decision) => decision.workOrder === workOrder),
      events,
    );
    // Usage by role: this checkout's observations, then the order's snapshot,
    // then a retained usage copy; a role none of them holds stays unobserved.
    const liveUsage = usageRows(root, workOrder, roots);
    const copies = retainedUsageCopies(root, workOrder);
    const retainedRows = retainedUsage(copies, workOrder);
    const unreadable = copies.reduce((sum, copy) => sum + copy.unreadable, 0);
    const heldUsage = prior?.usageByRole ?? {};
    const usage = [...liveUsage],
      usageByRole = {};
    for (const role of orderedRoles([
      ...liveUsage.map((value) => value.role),
      ...Object.keys(heldUsage),
      ...retainedRows.map((value) => value.role),
    ])) {
      if (liveUsage.some((value) => value.role === role))
        usageByRole[role] = {
          source:
            roots.length > 1
              ? "current and registered main checkout usage observations"
              : "this checkout's usage observations",
          ...usageTotals(liveUsage)[role],
        };
      else if (heldUsage[role])
        usageByRole[role] = { source: heldSource, ...heldUsage[role] };
      else {
        const rows = retainedRows.filter((value) => value.role === role);
        usage.push(...rows.map((value) => ({ ...value, retained: true })));
        usageByRole[role] = {
          source: `retained usage copy ${copies.map((copy) => copy.lanePath).join(", ")}${unreadable ? ` (${unreadable} unreadable line${unreadable === 1 ? "" : "s"} skipped)` : ""}`,
          ...usageTotals(rows)[role],
        };
      }
    }
    const heldRoles = Object.entries(usageByRole)
      .filter(
        ([role, value]) =>
          value.source === heldSource && heldUsage[role].dispatches !== 0,
      )
      .map(([, value]) => value);
    const gateRows = checks.filter(
      (check) =>
        check.workOrder === workOrder &&
        ["npm test", "npm run test:full"].includes(check.checkId),
    );
    const boundStops = [
      ...hook
        .filter((value) => value.boundStop && value.source !== "gate")
        .map((value) => ({
          ...value.boundStop,
          at: value.at ?? value.recordedAt,
          workOrder,
          role: value.role,
          phase: value.phase,
          source: value.source,
        })),
      ...gateRows
        .filter((value) => value.boundStop)
        .map((value) => ({
          ...value.boundStop,
          at: value.recordedAt,
          workOrder,
          role:
            value.dispatchBound?.role ??
            value.role ??
            hook.find((entry) => entry.source === "gate" && entry.boundStop)
              ?.role ??
            "unknown",
          source: "gate",
        })),
    ];
    const boundActivity =
      closedOrder && prior?.boundStops
        ? {
            boundStops: prior.boundStops,
            boundAcceptances: prior.boundAcceptances ?? [],
            afterStop: prior.afterStop ?? [],
          }
        : dispatchBoundActivity(events, boundStops);
    const successfulGate = gateRows.findLast(
      (row) => row.executed === true && row.exitCode === 0,
    );
    // Count observed tasks in the latest successful gate, not gate invocations
    // or top-level suites: release cases can be separate tasks. Historical
    // reuse counts remain part of their aggregate's coverage; new gates are fresh.
    const legacyGateSteps = successfulGate
      ? checks.filter(
          (row) =>
            row.workOrder === workOrder &&
            row.recordedAt === successfulGate.recordedAt &&
            row.checkId.startsWith("suite:"),
        ).length
      : 0;
    const gateSteps =
      Number.isSafeInteger(successfulGate?.freshSuites) &&
      successfulGate.freshSuites >= 0
        ? successfulGate.freshSuites +
          (Number.isSafeInteger(successfulGate.reusedSuites) &&
          successfulGate.reusedSuites >= 0
            ? successfulGate.reusedSuites
            : 0)
        : Array.isArray(successfulGate?.taskTimeline)
          ? successfulGate.taskTimeline.filter((row) => row.executed === true)
              .length
          : legacyGateSteps || null;
    const evidence = events
      .map((event) => event.evidence)
      .filter(Boolean)
      .at(-1);
    const readCount =
      evidence?.readCount ??
      hook.filter((value) => Number.isFinite(value.outputCount)).at(-1)
        ?.outputCount ??
      prior?.metrics.readObligationCount ??
      null;
    const readBytes =
      evidence?.readBytes ??
      hook.filter((value) => Number.isFinite(value.outputBytes)).at(-1)
        ?.outputBytes ??
      prior?.metrics.readObligationBytes ??
      null;
    const diffBytes = active
      ? codeDiffBytes(root)
      : (prior?.metrics.codeDiffBytes ?? null);
    const durationMs = sumKnown(phases.map((value) => value.elapsedMs));
    const machineMs = sumKnown(
      phases
        .filter((value) =>
          ["verification", "finalReview"].includes(value.phase),
        )
        .map((value) => value.elapsedMs),
    );
    const observedUsage = usage.filter(
      (value) => value.observation.scope === "dispatch",
    );
    // Once usage is chosen per role, one unknown dispatch keeps the sum
    // unknown; an order total is read only from a snapshot without roles.
    const perRole = Object.keys(usageByRole).length > 0;
    const usageSum = (rowValue, heldKey, fallback) =>
      perRole
        ? sumKnown([
            ...observedUsage.map(rowValue),
            ...heldRoles.map((value) => value[heldKey]),
          ])
        : (fallback ?? null);
    // With the journals held by the snapshot, their values are the snapshot's.
    const heldMetrics = (computed) =>
      held
        ? Object.fromEntries(
            Object.keys(computed).map((key) => [
              key,
              prior.metrics[key] ?? null,
            ]),
          )
        : computed;
    const metrics = {
      elapsedMs: durationMs,
      attempts: phases.length,
      ...judged,
      gateMs:
        sumKnown(gateRows.map((value) => value.durationMs)) ??
        prior?.metrics.gateMs ??
        null,
      fastGateMs:
        gateRows
          .filter(
            (value) => value.checkId === "npm test" && value.exitCode === 0,
          )
          .at(-1)?.durationMs ??
        prior?.metrics.fastGateMs ??
        null,
      readObligationCount: readCount,
      readObligationBytes: readBytes,
      codeDiffBytes: diffBytes,
      readAmplification:
        readBytes !== null && diffBytes > 0 ? readBytes / diffBytes : null,
      machineryShare:
        durationMs > 0 && machineMs !== null ? machineMs / durationMs : null,
      elapsedPerCodeByte:
        durationMs !== null && diffBytes > 0 ? durationMs / diffBytes : null,
      tokens: usageSum(
        (value) => value.observation.usage.totalTokens,
        "totalTokens",
        prior?.metrics.tokens,
      ),
      costUsd: usageSum(
        (value) => value.observation.usage.costUsd,
        "costUsd",
        prior?.metrics.costUsd,
      ),
      declaredPromptTokens: active
        ? declared.promptTokens
        : (prior?.metrics.declaredPromptTokens ?? null),
      coldStartBytes: active
        ? Math.max(...coldStart.profiles.map((value) => value.bytes ?? 0))
        : (prior?.metrics.coldStartBytes ??
          (historicCold?.some((value) => Number.isFinite(value.bytes))
            ? Math.max(...historicCold.map((value) => value.bytes ?? 0))
            : null)),
      subjectCharacters:
        titles.findLast((value) => value.workOrder === workOrder)?.characters ??
        prior?.metrics.subjectCharacters ??
        null,
      gateStepCount: gateSteps ?? prior?.metrics.gateStepCount ?? null,
      operatorCorrections: corrections.total,
      operatorDirections: directions.total,
      guardRefusals: hook.length
        ? guardRefusalCount(hook)
        : (prior?.metrics.guardRefusals ?? null),
      stopRefusals: hook.length
        ? hook.filter(
            (value) =>
              value.event === "Stop" &&
              (value.refused || value.finished === false),
          ).length
        : (prior?.metrics.stopRefusals ?? null),
      reAnnouncements: prior?.metrics.reAnnouncements ?? null,
      manualCloseoutSteps: prior?.metrics.manualCloseoutSteps ?? null,
      emergencyPasses: prior?.metrics.emergencyPasses ?? null,
      bypassTools: prior?.metrics.bypassTools ?? null,
      adHocScripts: prior?.metrics.adHocScripts ?? null,
      commandsRun: hook.some((value) => value.toolStep)
        ? hook.filter((value) => value.commandRun).length
        : held || closedOrder
          ? (held?.metrics.commandsRun ?? null)
          : usageSum(
              (value) => value.observation.activity?.commandsRun,
              "commandsRun",
              prior?.metrics.commandsRun,
            ),
      bytesReadIntoContext: hook.length
        ? sumKnown(
            hook
              .flatMap((value) => value.byteReads ?? [])
              .map((value) => value.endByte - value.startByte),
          )
        : (prior?.metrics.bytesReadIntoContext ?? null),
      stepCount: hook.some((value) => value.toolStep)
        ? hook.filter((value) => value.toolStep).length
        : held || closedOrder
          ? (held?.metrics.stepCount ?? null)
          : usageSum(
              (value) => value.observation.activity?.stepCount,
              "stepCount",
              prior?.metrics.stepCount,
            ),
      ...heldMetrics(authorshipCost(hook)),
      ...heldMetrics(hookCost(hook)),
      prBodyBytes:
        bytes(root, docRelative(root, "finalReviews", `${workOrder}/PR.md`)) ??
        prior?.metrics.prBodyBytes ??
        null,
    };
    const dispatches = dispatchKinds.map((role) => {
      const rolePhases = phases.filter((value) => value.role === role),
        roleUsage = usage.filter((value) => value.role === role),
        roleHooks = hook.filter((value) => value.role === role),
        heldRole = held?.dispatches?.find((value) => value.role === role),
        roleTotals =
          usageByRole[role]?.source === heldSource &&
          heldUsage[role].dispatches !== 0
            ? usageByRole[role]
            : null;
      const journal = (computed) =>
        held || closedOrder
          ? Object.fromEntries(
              Object.keys(computed).map((key) => [
                key,
                heldRole?.[key] ?? null,
              ]),
            )
          : computed;
      return {
        role,
        ...(closedOrder && heldRole?.boundStops
          ? {
              boundStops: heldRole.boundStops,
              boundAcceptances: heldRole.boundAcceptances ?? [],
              afterStop: heldRole.afterStop ?? [],
            }
          : dispatchBoundActivity(events, boundStops, role)),
        wallClockMs:
          sumKnown(rolePhases.map((value) => value.elapsedMs)) ??
          sumKnown(roleUsage.map((value) => value.durationMs)) ??
          roleTotals?.durationMs ??
          null,
        attempts: rolePhases.length || null,
        ...journal({
          bytesReadIntoContext: sumKnown(
            roleHooks
              .flatMap((value) => value.byteReads ?? [])
              .map((value) => value.endByte - value.startByte),
          ),
          commandsRun: roleHooks.some((value) => value.toolStep)
            ? roleHooks.filter((value) => value.commandRun).length
            : (sumKnown(
                roleUsage.map(
                  (value) => value.observation.activity?.commandsRun,
                ),
              ) ??
              roleTotals?.commandsRun ??
              null),
          stepCount: roleHooks.some((value) => value.toolStep)
            ? roleHooks.filter((value) => value.toolStep).length
            : (sumKnown(
                roleUsage.map((value) => value.observation.activity?.stepCount),
              ) ??
              roleTotals?.stepCount ??
              null),
          ...authorshipCost(roleHooks),
          ...hookCost(roleHooks),
        }),
        observedTokens:
          sumKnown(
            roleUsage
              .filter((value) => value.observation.scope === "dispatch")
              .map((value) => value.observation.usage.totalTokens),
          ) ??
          roleTotals?.totalTokens ??
          null,
        observedCostUsd:
          sumKnown(
            roleUsage
              .filter((value) => value.observation.scope === "dispatch")
              .map((value) => value.observation.usage.costUsd),
          ) ??
          roleTotals?.costUsd ??
          null,
        declaredPromptTokens:
          active && role === "executor"
            ? declared.promptTokens
            : (prior?.dispatches?.find((value) => value.role === role)
                ?.declaredPromptTokens ?? null),
      };
    });
    return {
      workOrder,
      phase: row.state.phase,
      phases,
      metrics,
      corrections,
      directions,
      ...boundActivity,
      dispatches,
      usage,
      usageByRole,
      coldStart: active
        ? coldStart.profiles.map(({ role, skillsRoot, bytes }) => ({
            role,
            skillsRoot,
            bytes,
          }))
        : (historicCold ?? prior?.coldStart ?? null),
      sizes: active ? sizes : (prior?.sizes ?? null),
      declared: active ? declared : (prior?.declared ?? null),
      source: {
        phases: "canonical control fold",
        journals: hook.length
          ? "this checkout's session journals"
          : held
            ? journalSnapshot
              ? heldSource
              : `earlier whole-meter row ${snapshotPath} (cutoff ${snapshot?.observedAt ?? "unknown"}); its corrections are not journal counts`
            : "unavailable",
        usage: Object.keys(usageByRole).length
          ? Object.entries(usageByRole)
              .map(([role, value]) => `${role}: ${value.source}`)
              .join("; ")
          : "unavailable",
        directions: directions.source,
        unobserved: "null means unavailable, never zero",
      },
    };
  });
  for (let index = 0; index < orders.length; index++)
    orders[index].delta = Object.fromEntries(
      Object.entries(orders[index].metrics).map(([key, value]) => [
        key,
        delta(value, orders[index - 1]?.metrics[key]),
      ]),
    );
  for (let index = 0; index < orders.length; index++) {
    const order = orders[index],
      before = orders[index - 1];
    order.sizeDeltas = Object.fromEntries(
      Object.entries(order.sizes ?? {}).map(([path, value]) => [
        path,
        delta(value, before?.sizes?.[path]),
      ]),
    );
    for (const dispatch of order.dispatches)
      dispatch.delta = Object.fromEntries(
        Object.entries(dispatch)
          .filter(([key]) => key !== "role")
          .map(([key, value]) => [
            key,
            delta(
              value,
              before?.dispatches.find((row) => row.role === dispatch.role)?.[
                key
              ],
            ),
          ]),
      );
  }
  const budgetRows = coldStart.profiles.map((row) => ({
    metric: row.metric,
    value: row.bytes,
    ceiling: row.ceiling,
    verdict: row.verdict,
  }));
  for (const [metric, value, ceiling] of [
    ["sequenceBytes", sizes[sequencePath], budgets?.limits.sequenceBytes],
  ])
    budgetRows.push({
      metric,
      value,
      ceiling,
      verdict: budgetVerdict(budgets, metric, value, ceiling),
    });
  for (const order of orders.filter(
    (row) => !["closed", "withdrawn"].includes(row.phase),
  )) {
    for (const metric of ["fastGateMs", "prBodyBytes"])
      budgetRows.push({
        metric,
        scope: order.workOrder,
        value: order.metrics[metric],
        ceiling: budgets?.limits[metric],
        verdict: budgetVerdict(
          budgets,
          metric,
          order.metrics[metric],
          budgets?.limits[metric],
          order.workOrder,
        ),
      });
    for (const role of dispatchKinds)
      for (const [metric, field] of [
        ["tokens", "totalTokens"],
        ["costUsd", "costUsd"],
      ]) {
        const rows = order.usage.filter(
          (row) => row.role === role && row.observation.scope === "dispatch",
        );
        const ceiling = budgets?.dispatches[role]?.[metric];
        for (const row of rows.length ? rows : [null]) {
          const value = row?.observation.usage[field] ?? null;
          budgetRows.push({
            metric: `${role}.${metric}`,
            scope: order.workOrder,
            dispatchStartedAt: row?.startedAt ?? null,
            value,
            ceiling,
            verdict: budgetVerdict(
              budgets,
              `${role}.${metric}`,
              value,
              ceiling,
              order.workOrder,
            ),
          });
        }
      }
  }
  const traps = trapRows(orders);
  const captures = planningCaptures(root);
  traps.find(
    (row) => row.id === "shifting-the-burden-to-the-intervenor",
  ).planningCaptures = captures;
  traps.find((row) => row.id === "drift-to-low-performance").coldStart = {
    comparisonEdition: coldStart.comparisonEdition,
    profiles: coldStart.profiles,
  };
  const decisionConditions = evaluateDecisionConditions(
    decisions,
    orders,
    budgetRows,
  );
  const reopenCandidates = decisionConditions
    .filter((row) => row.holds && !row.reopened)
    .map(({ decision, condition, path }) => ({ decision, condition, path }));
  for (const trap of traps.filter((row) => row.reopenCandidate))
    reopenCandidates.push({
      trap: trap.id,
      condition: "worsened over three consecutive order deltas",
    });
  return {
    schemaVersion: 1,
    observedAt: now,
    revision: git(root, ["rev-parse", "HEAD"]),
    orders,
    costReconciliation: closed.map(([workOrder, row]) => {
      const path = row.state.workOrderPath;
      const authority =
        path && existsSync(join(root, path))
          ? readFileSync(join(root, path), "utf8")
          : "";
      // The order's own Cost header field, as the order format's reader
      // reads it.
      const cost =
        readWorkOrder(authority)
          .headerFields("Cost")[0]
          ?.value.replace(/\s+/g, " ")
          .trim() ?? "";
      const current = reconcileCost(workOrder, cost, checks, now);
      const snapshot =
        json(root, docRelative(root, "evidence", `${workOrder}/meta.json`)) ??
        json(
          root,
          docRelative(root, "evidence", `${workOrder}/meta-baseline.json`),
        );
      const prior = snapshot?.orders?.find(
        (entry) => entry.workOrder === workOrder,
      );
      // A recovered snapshot carries usage totals only: no historical metrics.
      return {
        ...current,
        historicalMetrics: Object.keys(prior?.metrics ?? {}).length
          ? {
              source: docRelative(
                root,
                "evidence",
                `${workOrder}/meta${existsSync(docPath(root, "evidence", `${workOrder}/meta.json`)) ? "" : "-baseline"}.json`,
              ),
              cutoff: snapshot.observedAt,
              metrics: prior.metrics,
            }
          : null,
      };
    }),
    // Computed from committed files, so every checkout reads every closed order.
    closedDirections: closed.map(([workOrder]) => ({
      workOrder,
      ...operatorDirections(
        decisions.filter((decision) => decision.workOrder === workOrder),
        eventsForOrder(control, workOrder),
      ),
    })),
    closedJudgments: closed.map(([workOrder]) => ({
      workOrder,
      ...judgments(workOrder),
    })),
    firstVerifications: firstVerificationSummary(
      closed.slice(-8).map(([workOrder]) => ({
        workOrder,
        firstVerification: judgments(workOrder).firstVerification,
      })),
    ),
    unassignedDispatches: usageRows(root, null),
    coldStart,
    declared,
    sizes,
    subjects: mergedSubjects(root),
    budgets: budgetRows,
    traps,
    reopenCandidates,
    decisionConditions,
  };
}

const displayMetric = (key, value) =>
  /Ms$/u.test(key) ? formatDuration(value) : display(value);
const display = (value) =>
  value === null || value === undefined
    ? "unavailable"
    : typeof value === "number"
      ? Number(value.toFixed(3)).toLocaleString("en-US")
      : String(value);
const unobserved = (value) => value === null || value === undefined;
export function renderMetaTable(meta, { workOrderId } = {}) {
  const index = meta.orders.findIndex((row) => row.workOrder === workOrderId);
  const order = meta.orders[index];
  // Collector deltas can refer to another open order. The body compares only
  // with the latest closed predecessor in the collector's ordered selection.
  const previous = meta.orders
    .slice(0, Math.max(0, index))
    .findLast((row) => row.phase === "closed");
  const cell = (value, duration = false) =>
    unobserved(value)
      ? "unknown"
      : duration
        ? formatDuration(value)
        : display(value);
  // A role gets a row only when some record shows it dispatched for this
  // order: a completed phase attempt, a usage or journal figure, or a bound
  // event. The roles with no record are named below the table instead, so a
  // reader can tell "never dispatched" from "dispatched, cost unobserved".
  const recorded = (row) =>
    !unobserved(row.attempts) ||
    [
      "wallClockMs",
      "observedTokens",
      "observedCostUsd",
      "commandsRun",
      "stepCount",
    ].some((key) => !unobserved(row[key])) ||
    (row.boundStops?.count ?? 0) > 0 ||
    (row.boundAcceptances?.length ?? 0) > 0;
  const rows = order?.dispatches ?? [];
  const dispatches = rows
    .filter(recorded)
    .map(
      (row) =>
        `| ${order.workOrder}/${row.role} | ${cell(row.wallClockMs, true)} | ${cell(row.observedTokens)} | ${cell(row.observedCostUsd)} | ${cell(row.commandsRun)} | ${cell(row.stepCount)} | ${cell(row.boundStops?.count)} | ${cell(row.boundAcceptances?.length)} |`,
    );
  const unrecorded = rows
    .filter((row) => !recorded(row))
    .map((row) => row.role);
  const absence = unrecorded.length
    ? [
        `No dispatch is recorded for ${unrecorded.join(", ")}: no completed phase attempt, usage observation, journal row or bound event names ${unrecorded.length === 1 ? "that role" : "those roles"} for ${order.workOrder}.`,
        "",
      ]
    : [];
  const totals = (row) => ({
    "wall clock": row.metrics?.elapsedMs,
    tokens: row.metrics?.tokens,
    USD: row.metrics?.costUsd,
    commands: row.metrics?.commandsRun,
    steps: row.metrics?.stepCount,
    "bound stops": row.boundStops?.count,
    "bound acceptances": row.boundAcceptances?.length,
  });
  const before = previous ? totals(previous) : {};
  // One sentence lists every metric's delta, or `unknown` where either side
  // was unobserved; the table above already carries the figures.
  const clauses = Object.entries(order ? totals(order) : {}).map(
    ([label, value]) => {
      const difference = delta(value, before[label]);
      if (difference === null) return `${label} unknown`;
      if (difference === 0) return `${label} unchanged`;
      const amount = cell(Math.abs(difference), label === "wall clock");
      const direction =
        difference < 0
          ? ["wall clock", "USD"].includes(label)
            ? "less"
            : "fewer"
          : "more";
      return `${label} ${amount} ${direction}`;
    },
  );
  const comparison =
    order && previous
      ? [
          `Against ${previous.workOrder}, the previous closed order: ${clauses.join("; ")}.`,
          "",
        ]
      : [];
  return [
    "",
    `Observation cutoff: ${meta.observedAt ?? "unknown"}; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.`,
    "",
    "| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |",
    "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
    ...dispatches,
    "",
    ...absence,
    ...comparison,
  ].join("\n");
}
export function renderMeta(meta) {
  const metricRows = meta.orders.flatMap((order) => [
    `${order.workOrder} metrics (value; previous-order delta):`,
    ...Object.entries(order.metrics).map(
      ([key, value]) =>
        `  ${key.replace(/Ms$/u, "")}: ${displayMetric(key, value)}; Δ ${displayMetric(key, order.delta[key])}`,
    ),
    ...order.phases.map(
      (row) => `  phase ${row.phase}: ${formatDuration(row.elapsedMs)}`,
    ),
    ...order.dispatches.map(
      (row) =>
        `  ${row.role}: ${Object.entries(row)
          .filter(
            ([key]) =>
              ![
                "role",
                "delta",
                "boundStops",
                "boundAcceptances",
                "afterStop",
              ].includes(key),
          )
          .map(
            ([key, value]) =>
              `${key.replace(/Ms$/u, "")} ${displayMetric(key, value)} (Δ ${displayMetric(key, row.delta?.[key])})`,
          )
          .join("; ")}`,
    ),
    ...Object.entries(order.sizes ?? {}).map(
      ([path, value]) =>
        `  ${path}: ${display(value)} bytes; Δ ${display(order.sizeDeltas[path])}`,
    ),
  ]);
  return [
    renderMetaTable(meta, {
      workOrderId: meta.orders.findLast(
        (row) => !["closed", "withdrawn"].includes(row.phase),
      )?.workOrder,
    }),
    "",
    ...metricRows,
    "",
    "Per-dispatch usage sources:",
    ...meta.orders.flatMap((order) =>
      order.usage.map(
        (row) =>
          `${order.workOrder}/${row.role}: ${display(row.observation.usage.totalTokens)} tokens; USD ${display(row.observation.usage.costUsd)}; ${row.observation.source}, ${row.observation.scope}${row.retained ? "; retained usage copy" : ""}`,
      ),
    ),
    "",
    "Usage by role (dispatch totals and their source):",
    ...meta.orders.flatMap((order) =>
      Object.entries(order.usageByRole ?? {}).map(
        ([role, row]) =>
          `${order.workOrder}/${role}: ${display(row.totalTokens)} tokens over ${display(row.dispatches)} dispatches; USD ${display(row.costUsd)}; ${row.source}`,
      ),
    ),
    ...(meta.unassignedDispatches ?? []).map(
      (row) =>
        `Unassigned planning ${row.dispatch}/${row.role}: ${display(row.observation.usage.totalTokens)} tokens; USD ${display(row.observation.usage.costUsd)}; ${row.observation.source}`,
    ),
    "",
    `Drift-to-low-performance — installed cold start (previous edition ${meta.coldStart.comparisonEdition ?? "unknown"}):`,
    ...meta.coldStart.profiles.map(
      (row) =>
        `${row.skillsRoot}/${row.role}: ${display(row.bytes)} bytes; fixed reads ${display(row.fixedReadBytes)} bytes; ceiling ${row.ceiling == null ? "unset" : display(row.ceiling)}; previous ${display(row.previousBytes)}; Δ edition ${display(row.delta)}; last acceptance ${row.lastAcceptance?.date ?? "unknown"}: ${display(row.lastAcceptance?.bytes)} bytes, Δ ${display(row.lastAcceptance?.delta)}${row.lastAcceptance?.cause ? ` (${row.lastAcceptance.cause})` : ""}; ${row.verdict}`,
    ),
    "",
    `Declared supports=${display(meta.declared.supports)}, units=${display(meta.declared.units)}, hooks=${display(meta.declared.hooks)}`,
    "",
    "Merged title series (characters; no numeric limit):",
    ...meta.subjects.map((row) => `${row.characters}: ${row.title}`),
    "",
    "Closed-order cost reconciliation (planning input only):",
    ...(meta.costReconciliation ?? []).map(
      (row) =>
        `${row.workOrder}: promised removal: ${row.promisedRemoval}; observed: ${
          row.observedRows.length
            ? row.observedRows
                .map(
                  (gate) =>
                    `${gate.checkId} ${formatDuration(gate.durationMs)} at ${gate.recordedAt} (${gate.evidenceRef})`,
                )
                .join("; ")
            : row.historicalMetrics
              ? `historical metrics ${Object.entries(
                  row.historicalMetrics.metrics,
                )
                  .map(
                    ([key, value]) =>
                      `${key.replace(/Ms$/u, "")}=${displayMetric(key, value)}`,
                  )
                  .join(
                    "; ",
                  )}; source ${row.historicalMetrics.source}; cutoff ${row.historicalMetrics.cutoff}`
              : "unknown"
        }; outcome ${row.outcome}${row.planningInput ? `; PLANNING INPUT: ${row.planningInput}` : ""}`,
    ),
    "",
    "Budget observations:",
    ...meta.budgets.map(
      (row) =>
        `${row.scope ?? "current"}/${row.metric}: ${displayMetric(row.metric, row.value)}; ceiling ${row.ceiling == null ? "unset" : displayMetric(row.metric, row.ceiling)}; ${row.verdict}`,
    ),
    "",
    "Systems-trap signals:",
    ...meta.orders.map(
      (row) =>
        `${row.workOrder} journal corrections: ${display(row.corrections.total)}; per phase ${JSON.stringify(row.corrections.byPhase)}; per unit ${JSON.stringify(row.corrections.byUnit)}; per phase/unit ${JSON.stringify(row.corrections.byPhaseAndUnit)}; ${row.source?.journals ?? row.corrections.source}.`,
    ),
    ...meta.orders
      .filter((row) => row.directions)
      .map(
        (row) =>
          `${row.workOrder} operator directions: ${row.directions.total}; ${
            Object.entries(row.directions.byKind)
              .filter(([, value]) => value)
              .map(([key, value]) => `${key} ${value}`)
              .join(", ") || "none recorded"
          }; ${row.directions.source}.`,
      ),
    ...(meta.closedDirections?.length
      ? [
          `Operator directions per closed order (committed decisions and control events): ${meta.closedDirections
            .map((row) => `${row.workOrder} ${row.total}`)
            .join(", ")}.`,
        ]
      : []),
    ...(meta.closedJudgments?.length
      ? [
          `Failed verifications / failed final reviews / repairs / recorded corrections per closed order (control fold and decisions): ${meta.closedJudgments
            .map(
              (row) =>
                `${row.workOrder} ${row.failedVerifications}/${row.failedFinalReviews}/${row.repairs}/${row.recordedCorrections}`,
            )
            .join(", ")}.`,
        ]
      : []),
    ...(meta.firstVerifications
      ? [
          `${firstVerificationPhrase(meta.firstVerifications).replace(/^f/u, "F")}: ${
            meta.firstVerifications.orders
              .map(
                (row) =>
                  `${row.workOrder} ${row.firstVerification ?? "unverified"}`,
              )
              .join(", ") || "none"
          }.`,
        ]
      : []),
    ...(meta.traps.find(
      (row) => row.id === "shifting-the-burden-to-the-intervenor",
    )?.planningCaptures?.length
      ? [
          `Intake captures cited per planning pass (count only): ${meta.traps
            .find((row) => row.id === "shifting-the-burden-to-the-intervenor")
            .planningCaptures.map((row) => `${row.date} ${row.captures}`)
            .join("; ")}.`,
        ]
      : []),
    ...meta.traps.map(
      (row) =>
        `${row.id}: ${row.indicators.map((indicator) => `${indicator.metric} ${display(indicator.series.at(-1)?.value)} (Δ ${display(indicator.series.at(-1)?.delta)})`).join("; ")}; ${row.reopenCandidate ? "REOPEN CANDIDATE" : "insufficient worsening evidence"}`,
    ),
    ...meta.reopenCandidates.map(
      (row) =>
        `REOPEN ${row.decision ?? row.trap}: ${JSON.stringify(row.condition)}`,
    ),
  ].join("\n");
}

export function metaHealth(meta) {
  const breached = meta.budgets.filter(
    (row) => row.verdict === "breach",
  ).length;
  const latest = meta.orders.at(-1);
  const candidates = meta.decisionConditions?.some(
    (row) => row.holds === null && !row.reopened,
  )
    ? "reopen-candidate count unavailable (metric observation missing)"
    : `${meta.reopenCandidates.length} reopen candidates`;
  return `Process health: ${breached ? `${breached} budget breaches` : "no observed budget breach"}; ${latest?.workOrder ?? "no work"} tokens ${display(latest?.metrics.tokens)}; ${meta.firstVerifications ? `${firstVerificationPhrase(meta.firstVerifications)}; ` : ""}${candidates}; unset limits remain unset.`;
}
export function checkMeta(meta) {
  for (const row of meta.budgets.filter((row) => row.verdict === "breach"))
    console.warn(
      `Advisory: process budget ${row.metric}=${displayMetric(row.metric, row.value ?? row.bytes)} exceeds ${displayMetric(row.metric, row.ceiling)}; planning input.`,
    );
}
