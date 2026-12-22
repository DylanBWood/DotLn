// The kit's change review, `npm run worker -- review`. It renders one
// canonical brief from the role text, launches one review worker on Codex or
// Claude through the shared worker launch, writes the worker's report where
// the verifier and the close find it, journals the launch in the session's
// harness journal and, in an unhooked Codex session, counts the launch against
// the subagent cap itself (a hooked Claude session counts the command).
import { randomUUID } from "node:crypto";
import {
  appendFileSync,
  closeSync,
  constants,
  copyFileSync,
  cpSync,
  fstatSync,
  openSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, relative, resolve } from "node:path";
import { docPath, docRelative, stopLevel } from "./config.mjs";
import { installedUnequippedRules } from "./build-overlay.mjs";
import {
  stopAdvisory,
  stopRefusal,
} from "../../packages/skeleton/src/stops.mjs";
import { runGit, runGitPathList } from "./git.mjs";
import { buildFreshness } from "./build-freshness.mjs";
import { installReviewDependencies } from "./review-dependencies.mjs";
import {
  hasPackageSources,
  isKitRoot,
  runtimePackageNames,
} from "../../packages/skeleton/src/runtime-inputs.mjs";
import { workingTree } from "./checkpoint.mjs";
import { containedRegularFile, workOrderAuthorityPath } from "./paths.mjs";
import {
  createScratchRoot,
  createTemporaryRoot,
  removeTemporaryPath,
} from "./temporary-roots.mjs";
import { dispatchSession } from "./dispatch-bound.mjs";
import {
  eventsForOrder,
  latestActivationAt,
  readControl,
} from "./control-store.mjs";
import { readGateChecks } from "./gate-evidence.mjs";
import {
  orderEpisode,
  plannerAssignment,
  refuterAssignment,
} from "./recut-rounds.mjs";
import { formatDuration } from "./duration.mjs";
import { sha256Hex as sha256 } from "./helpers.mjs";
import { parseMarkdown } from "./markdown-links.mjs";
import { screenPlanPassage } from "./plan-first-screen.mjs";
import { privatePathLines } from "./private-paths.mjs";
import {
  acceptPart,
  acceptedPart,
  bindReview,
  contextFor,
  digestOf,
  lookupReview,
  parseReviewJson,
  projection,
  qualifyFindings,
  readAcceptedReview,
  reviewDirectory,
  reviewRepository,
  withReviewWriter,
} from "./review-record.mjs";
export { readAcceptedReview };
import { HOST_GIT_READ } from "./github-repository.mjs";
import { boundTargetWorktree } from "./target-worktrees.mjs";
import {
  launchWorker,
  modelKeyNote,
  readWire,
  resolveLaunch,
} from "./worker-launch.mjs";
import { dispatchJournalDirectory } from "../../packages/skeleton/src/dispatch-journal.mjs";

const skeleton = (name) =>
  import(`../../packages/skeleton/dist/src/${name}.js`);
const compiler = (name) =>
  import(`../../packages/compiler/dist/src/${name}.js`);

export const REVIEW_HOSTS = {
  claude: "claude-cli-print",
  codex: "codex-cli-exec",
};
const KINDS = ["criteria", "design", "consistency", "combined"];
const refuse = (message) => {
  throw new Error(message);
};

export const REVIEW_USAGE =
  "usage: npm run worker -- review --kind criteria|design|consistency|combined [--host codex|claude | --prepare] [--model <worker or model>] [--effort <level>] [--order WO-NNN [--target <repository-id>] [--part <letter>|<letter>-<letter>] | --subject planning [--capture <file>]...] [--since <tree>] [--round N] [--recut | --recheck <report>...] [--dry-run] [--batch N]";

/** @param {readonly string[]} args @param {string} [usage] */
export function parseReviewArgs(args, usage = REVIEW_USAGE) {
  const options = { recheck: [], capture: [] };
  for (let index = 0; index < args.length; index++) {
    const arg = args[index];
    const value = () => {
      const next = args[++index];
      if (next === undefined || next.startsWith("--"))
        refuse(`${arg} needs a value; ${usage}`);
      return next;
    };
    if (arg === "--kind") options.kind = value();
    else if (arg === "--host") options.host = value();
    else if (arg === "--model") options.model = value();
    else if (arg === "--effort") options.effort = value();
    else if (arg === "--order") options.order = value();
    else if (arg === "--target") options.target = value();
    else if (arg === "--part") options.part = value();
    else if (arg === "--subject") options.subject = value();
    else if (arg === "--capture") options.capture.push(value());
    else if (arg === "--since") options.since = value();
    else if (arg === "--round") options.round = value();
    else if (arg === "--recut") options.recut = true;
    else if (arg === "--recheck") options.recheck.push(value());
    else if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--prepare") options.prepare = true;
    else if (arg === "--batch") options.batch = value();
    else refuse(`unknown option ${arg}; ${usage}`);
  }
  if (!KINDS.includes(options.kind ?? ""))
    refuse(`--kind must be one of ${KINDS.join(", ")}; ${usage}`);
  if (
    options.recut &&
    (!options.order ||
      options.kind !== "criteria" ||
      options.recheck.length ||
      options.part ||
      options.since ||
      (options.round && options.round !== "1"))
  )
    refuse("--recut requires a fresh criteria round over one whole --order");
  if (options.prepare && options.dryRun)
    refuse("--prepare and --dry-run are exclusive");
  if (options.batch && (!options.prepare || !/^[1-9]\d*$/u.test(options.batch)))
    refuse("--batch selects a prepared batch by number");
  if (options.prepare && !options.host)
    options.host = process.env.CODEX_THREAD_ID ? "codex" : "claude";
  if (!Object.hasOwn(REVIEW_HOSTS, options.host ?? ""))
    refuse(`--host must be codex or claude; ${usage}`);
  if (options.order && options.subject)
    refuse(`--order and --subject are exclusive; ${usage}`);
  if (options.subject !== undefined && options.subject !== "planning")
    refuse(`--subject accepts planning only; ${usage}`);
  if (options.order !== undefined && !/^WO-\d{3}$/u.test(options.order))
    refuse(`--order names a work order WO-NNN; ${usage}`);
  if (options.target !== undefined) {
    if (!options.order)
      refuse(
        `--target binds a registered target's order: name it with --order WO-NNN; ${usage}`,
      );
    if (
      options.target === "self" ||
      !/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/u.test(options.target)
    )
      refuse(`--target names a registered repository id; ${usage}`);
  }
  // An order whose execution plan is divided into parts is reviewed a part
  // at a time; the launch names the part whose criteria are due.
  if (options.part !== undefined) {
    if (options.subject)
      refuse(
        `--part names a part of an order, never of a planning subject; ${usage}`,
      );
    const range = /^([A-Z])(?:-([A-Z]))?$/u.exec(options.part);
    if (!range || (range[2] !== undefined && range[2] <= range[1]))
      refuse(
        `--part names a part by its capital letter, or the parts done so far as a range such as A-C; ${usage}`,
      );
  }
  if (
    options.capture.length &&
    (options.subject !== "planning" || options.kind !== "criteria")
  )
    refuse(
      `--capture carries the operator's dispatch to a planning subject's criteria review: use it with --kind criteria --subject planning; ${usage}`,
    );
  if (options.round !== undefined) {
    if (!/^[1-9]\d{0,2}$/u.test(options.round))
      refuse(`--round is a positive whole number; ${usage}`);
    options.round = Number(options.round);
  }
  if (options.since !== undefined && !/^[0-9a-f]{7,64}$/u.test(options.since))
    refuse(`--since names a commit or tree by its object id; ${usage}`);
  return options;
}

/** The checkout's working tree written as a Git tree; a registered target's
 * worktree is read with the host's safe Git options, since its repository
 * is not the kit's own. */
const snapshot = (resolved, checkout) =>
  workingTree(checkout, resolved.target ? HOST_GIT_READ : []);

const branchOf = (root) =>
  runGit(root, ["rev-parse", "--abbrev-ref", "HEAD"]).trim();

/** The tree an object id names in the checkout's repository, or a refusal
 * naming the flag that gave it. */
function treeOf(checkout, object, flag) {
  const tree = runGit(
    checkout,
    [...HOST_GIT_READ, "rev-parse", "--verify", "--quiet", `${object}^{tree}`],
    { onFailure: () => "" },
  ).trim();
  if (!/^[0-9a-f]{40,64}$/u.test(tree))
    refuse(`${flag} ${object} names no commit or tree in this repository`);
  return tree;
}

/** A registered target's order: its activation names the repository and the
 * base, and the binding release close and target publication use names the
 * worktree on the order's branch. The reviewer reads that worktree, and
 * nothing writes to it. */
function resolveTarget(root, workOrder, repositoryId) {
  let state;
  try {
    state = readControl(root).orders.get(workOrder)?.state;
  } catch (error) {
    refuse(
      `the control record cannot be read, so ${workOrder}'s target cannot be bound: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
  if (!state?.repositoryId)
    refuse(
      `${workOrder} is not an activated target order; --target reviews a registered target's order`,
    );
  if (state.repositoryId !== repositoryId)
    refuse(
      `${workOrder} is activated for target ${state.repositoryId}, not ${repositoryId}`,
    );
  const { target, branch } = boundTargetWorktree(
    root,
    state,
    `then run the review again`,
  );
  return {
    repositoryId,
    worktree: target,
    baseCommit: state.baseCommit,
    branch,
  };
}

/** What is reviewed: the order the flags or the branch name (with the target
 * worktree it changes, for a registered target's order), or a planning
 * branch's documents. */
function resolveSubject(root, options) {
  const branch = branchOf(root);
  if (options.subject === "planning") {
    if (!branch.startsWith("planning/"))
      refuse(
        `--subject planning reviews a planning/ branch; this checkout is on ${branch}`,
      );
    return { subject: "planning", workOrder: null, branch, target: null };
  }
  const workOrder =
    options.order ??
    (/^wo-(\d{3})$/u.exec(branch)?.[1]
      ? `WO-${/^wo-(\d{3})$/u.exec(branch)[1]}`
      : null);
  if (!workOrder)
    refuse(
      `name the reviewed order with --order WO-NNN (branch ${branch} names none) or use --subject planning`,
    );
  const directory = docPath(root, "workOrders");
  const name = existsSync(directory)
    ? readdirSync(directory).find(
        (entry) => entry.startsWith(`${workOrder}-`) && entry.endsWith(".md"),
      )
    : undefined;
  if (!name) refuse(`${workOrder} has no order file under ${directory}`);
  const path = relative(root, join(directory, name));
  workOrderAuthorityPath(root, workOrder, path);
  const target = options.target
    ? resolveTarget(root, workOrder, options.target)
    : null;
  return {
    subject: workOrder,
    workOrder,
    branch: target?.branch ?? branch,
    orderPath: path,
    target,
  };
}

/** The repair a review belongs to, or 0 for the order's execution. A repair
 * starts with each fix dispatch recorded since the order's latest activation
 * and with each failed complete run in this checkout since then, after which
 * the executor's repair takes the ladder again. An unreadable record reads
 * as the execution, where the overwrite refusal still holds. */
export function reviewCycle(root, workOrder) {
  let control;
  try {
    control = readControl(root);
  } catch {
    return 0;
  }
  const events = eventsForOrder(control, workOrder);
  const activation = events.findLastIndex(
    (event) => event.type === "WorkOrderActivated",
  );
  const fixes = events
    .slice(activation + 1)
    .filter((event) => event.type === "RepairRequested").length;
  const since = latestActivationAt(control, workOrder);
  let failedRuns = 0;
  if (since)
    try {
      failedRuns = readGateChecks(root).filter(
        (row) =>
          row.checkId === "npm test" &&
          ["review", "plain"].includes(row.gateSelection) &&
          row.executed === true &&
          row.exitCode !== 0 &&
          String(row.recordedAt ?? "") >= since,
      ).length;
    } catch {
      // An unreadable gate index counts no failed run.
    }
  return fixes + failedRuns;
}

/** The longest name one directory takes on the file systems the kit runs on. */
const MAX_LANE_BYTES = 255;

/** A planning pass's lane is named by its branch, so every pass, a second
 * one on the same day or one that crosses midnight, keeps its own rounds.
 * The lane is `planning-` and the branch's name after `planning/` with each
 * byte of any other character than a letter, digit, dot, underscore or hyphen
 * written as `%` and two hexadecimal digits, as a URL escapes it. A name of
 * those characters alone keeps its spelling, and every lane decodes back to
 * exactly one branch, so two branches never share a lane, whatever either is
 * named. A name too long for one directory is refused before any worker
 * starts. */
function planningLane(branch) {
  const tail = branch.replace(/^planning\//u, "");
  if (!tail) refuse(`the planning branch ${branch} names no reviews lane`);
  const lane = `planning-${tail.replace(/[^A-Za-z0-9._-]/gu, (character) =>
    [...Buffer.from(character, "utf8")]
      .map((byte) => `%${byte.toString(16).toUpperCase().padStart(2, "0")}`)
      .join(""),
  )}`;
  if (lane.length > MAX_LANE_BYTES)
    refuse(
      `the planning branch ${branch} names a reviews lane of ${lane.length} bytes, longer than the ${MAX_LANE_BYTES} a directory name holds; a shorter branch name has a lane`,
    );
  return lane;
}

/** The newest report record in a subject's lane, its since-<tree>/ ladders
 * included and a repair's own lane left out, or null when the lane holds
 * none. */
function lastReview(root, lane) {
  const paths = [];
  const visit = (directory, nested) => {
    if (!existsSync(directory)) return;
    for (const name of readdirSync(directory)) {
      const path = join(directory, name);
      if (name.endsWith(".json")) paths.push(path);
      else if (!nested && name.startsWith("since-")) visit(path, true);
    }
  };
  visit(lane, false);
  return (
    paths
      .flatMap((path) => {
        try {
          const record = readAcceptedReview(root, path);
          return record?.kind === "change-review-report" &&
            typeof record.reviewedTree === "string"
            ? [{ path, record }]
            : [];
        } catch {
          return [];
        }
      })
      .sort((a, b) =>
        String(a.record.endedAt).localeCompare(String(b.record.endedAt)),
      )
      .at(-1) ?? null
  );
}

/** The reviews lane: the order's (a repair's under `repair-<n>/`, so its
 * ladder never replaces the execution's reports), or the planning branch's.
 * A ladder whose round 1 named its base with --since keeps its reports under
 * `since-<tree>/` inside it. Ignored local state; release close moves an
 * order's lane into its retained lane. */
export const reviewsLane = (root, subject, { branch = "", cycle = 0 } = {}) =>
  docRelative(
    root,
    "control",
    `local/reviews/${subject === "planning" ? planningLane(branch) : `${subject}${cycle ? `/repair-${cycle}` : ""}`}`,
  );

/** An earlier report this recheck confirms or refutes, read from its `.json`
 * record, with its findings named by kind and round so several reports'
 * findings stay distinct in one brief, and the digest of the record it read. */
function readPrior(root, path) {
  const absolute = resolve(root, path.replace(/\.md$/u, ".json"));
  if (!containedRegularFile(absolute, root))
    refuse(`--recheck ${path}: no readable report record at ${absolute}`);
  const text = readFileSync(absolute, "utf8");
  const record = readAcceptedReview(root, absolute);
  if (
    ![1, 2].includes(record?.schemaVersion) ||
    record.kind !== "change-review-report" ||
    !Array.isArray(record.findings) ||
    !KINDS.includes(record.review?.kind) ||
    !Number.isSafeInteger(record.review?.round) ||
    typeof record.reviewedTree !== "string"
  )
    refuse(`--recheck ${path}: not a change review report record`);
  return {
    path: relative(root, absolute),
    record,
    recordSha256: sha256(text),
    findings: qualifyFindings(
      record.findings,
      record.review.kind + "." + record.review.round + ".",
    ),
  };
}

const MAX_DOCUMENT_BYTES = 200_000;
/** The most characters one brief carries, a worker's context bound: the
 * figure validateChangeReviewRequest in change-review-protocol.ts refuses a
 * brief past, named here so the helper measures against it and splits a round
 * whose brief would pass it into batches over more workers, each under it,
 * never refusing or narrowing the round for its size (operator direction,
 * 2026-11-05). The protocol's check keeps its own literal because it is a
 * feedback-judged source. */
export const CHANGE_REVIEW_BRIEF_CEILING = 400_000;
const fence = (text) => {
  const longest = Math.max(
    2,
    ...[...text.matchAll(/`+/gu)].map((match) => match[0].length),
  );
  const marks = "`".repeat(longest + 1);
  return `${marks}\n${text.replace(/\n?$/u, "\n")}${marks}`;
};

/** The operator's dispatch captures a planning criteria review carries. Their
 * bytes reach the worker in the brief; a record keeps only their digests. */
function readCaptures(root, paths) {
  return paths.map((path) => {
    const absolute = resolve(root, path);
    let stat;
    try {
      stat = lstatSync(absolute);
    } catch {
      refuse(`--capture ${path}: no such file`);
    }
    if (!stat.isFile()) refuse(`--capture ${path} is not a regular file`);
    if (stat.size > MAX_DOCUMENT_BYTES)
      refuse(
        `--capture ${path} is ${stat.size} bytes; a brief carries at most ${MAX_DOCUMENT_BYTES}`,
      );
    const bytes = readFileSync(absolute);
    return {
      name: basename(absolute),
      text: bytes.toString("utf8"),
      sha256: sha256(bytes),
      bytes: bytes.length,
    };
  });
}

/** The documents a brief carries: the order's text, or the planning
 * branch's planning documents and orders changed since the round's base. A
 * base since which nothing changed (a fresh --since ladder over the branch's
 * own tree) falls back to the branch's base, so the round reviews the whole
 * branch rather than nothing. */
function subjectDocuments(root, resolved, since, fallback, reviewedTree) {
  if (resolved.workOrder)
    return [
      {
        path: resolved.orderPath,
        text: resolved.target
          ? readFileSync(join(root, resolved.orderPath), "utf8")
          : runGit(root, ["show", reviewedTree + ":" + resolved.orderPath], {
              trim: false,
            }),
      },
    ];
  const roots = ["planning", "workOrders"].map((key) =>
    relative(root, docPath(root, key)),
  );
  const changed = (base) =>
    runGit(root, [
      "diff",
      "--name-only",
      "--diff-filter=AM",
      base,
      reviewedTree,
      "--",
      ...roots,
    ])
      .split("\n")
      .filter((path) => path.endsWith(".md"))
      .sort();
  let paths = changed(since);
  if (!paths.length && fallback !== since) paths = changed(fallback);
  if (!paths.length)
    refuse(
      "this planning branch changes no planning document or work order since its base",
    );
  return paths.map((path) => ({
    path,
    text: runGit(root, ["show", reviewedTree + ":" + path], { trim: false }),
  }));
}

/**
 * The round's documents, its whole brief measured, and the batches it takes,
 * each rendered under the ceiling: one for a brief under it, or the batches
 * a brief past it is split into. The launch and the record route plan the
 * same briefs, so a split round is recorded batch by batch on either route.
 */
async function planRoundBriefs(
  root,
  checkout,
  {
    options,
    resolved,
    plan,
    priors,
    captures,
    reviewedTree,
    filedOrder,
    address,
    recut,
    episode,
    items,
    consumerIds,
    changeReviewInstructions,
  },
) {
  const { round, since, sinceSource } = plan;
  const stat = runGit(checkout, [
    ...HOST_GIT_READ,
    "diff",
    "--stat=160,120",
    "--find-renames",
    since,
    reviewedTree,
  ]);
  // A round's documents are those the branch changed since the round's
  // base: the merge base for round 1 and a recheck, the tree the earlier
  // round reviewed for the combined round, or what --since names; a base
  // since which nothing changed falls back to the branch's own base.
  const documents = filedOrder
    ? [{ path: resolved.orderPath, text: filedOrder }]
    : subjectDocuments(root, resolved, since, plan.documentsBase, reviewedTree);
  const render = (batch) =>
    renderReviewBrief(root, {
      kind: options.kind,
      round,
      resolved,
      since,
      sinceSource,
      reviewedTree,
      priorTree: plan.priorTree,
      stat,
      priors,
      documents: batch
        ? documents
            .filter((document) => batch.paths.includes(document.path))
            .map((document) =>
              batch.pointers?.includes(document.path)
                ? { ...document, pointer: true }
                : document,
            )
        : documents,
      captures,
      part: options.part ?? null,
      filedOrder: Boolean(filedOrder),
      recut,
      episode,
      ...(batch?.brief
        ? { batch: batch.brief, ceiling: CHANGE_REVIEW_BRIEF_CEILING }
        : {}),
    });
  // The whole brief is measured first; past the ceiling the round is split
  // into batches over more workers, never refused or narrowed for its size.
  const whole = await render(null);
  const measured = whole.brief.length;
  const priorFindingIds = priors.flatMap((p) => p.findings.map((f) => f.id));
  const assignment = (count, index) => ({
    items: items.filter((_, n) => n % count === index),
    consumerIds,
    ...(recut
      ? {
          recut: {
            ...recut,
            assignments: recut.assignments.filter(
              (_, n) => n % count === index,
            ),
          },
        }
      : {}),
  });
  // The final digest has a known width. Size the exact output instructions
  // with that width before allocating any worker or return slot.
  const instructions = (count, index) =>
    changeReviewInstructions({
      kind: options.kind,
      round,
      subject: resolved.subject,
      priorFindingIds,
      requestId: address + "/" + (index + 1) + "-" + "0".repeat(64),
      ...assignment(count, index),
    }).length;
  let count = 1,
    reserve = instructions(1, 0);
  if (measured + reserve > CHANGE_REVIEW_BRIEF_CEILING) {
    const index = documents.map((d, at) => ({
      path: d.path,
      batch: at + 1,
      bytes: Buffer.byteLength(d.text),
    }));
    const fixed = (
      await render({
        paths: [],
        brief: { number: 1, count: index.length, index },
      })
    ).brief.length;
    const maxCount = Math.max(items.length, recut?.assignments.length ?? 0, 1);
    while (fixed + reserve >= CHANGE_REVIEW_BRIEF_CEILING && count < maxCount) {
      count = Math.min(count * 2, maxCount);
      reserve = Array.from({ length: count }, (_, i) =>
        instructions(count, i),
      ).reduce((max, n) => Math.max(max, n), 0);
    }
  }
  const planned = await planBatches(
    render,
    documents,
    measured,
    CHANGE_REVIEW_BRIEF_CEILING - reserve,
  );
  if (planned.length < count) {
    const index = planned.flatMap((b) =>
      b.paths.map((path) => ({
        path,
        batch: b.number,
        bytes: Buffer.byteLength(documents.find((d) => d.path === path).text),
      })),
    );
    while (planned.length < count)
      planned.push({ number: planned.length + 1, paths: [] });
    for (const batch of planned) Object.assign(batch, { count, index });
  }
  const batches = [];
  for (const batch of planned) {
    // One batch that points at a document is rendered again: the whole
    // brief carried that document in full.
    const rendered =
      planned.length === 1 && !planned[0].pointers?.length
        ? whole
        : await render({
            paths: batch.paths,
            pointers: batch.pointers,
            brief: {
              number: batch.number,
              count: batch.count,
              index: batch.index,
            },
          });
    const promptLength =
      rendered.brief.trimEnd().length +
      instructions(planned.length, batch.number - 1);
    if (promptLength > CHANGE_REVIEW_BRIEF_CEILING)
      refuse(
        `batch ${batch.number} of ${batch.count} renders ${promptLength} characters against the ceiling of ${CHANGE_REVIEW_BRIEF_CEILING}; shorten the captures before launching`,
      );
    batches.push({
      ...batch,
      ...rendered,
      promptLength,
      ...assignment(planned.length, batch.number - 1),
    });
  }
  return { stat, documents, measured, batches };
}

/** The inputs a round needs, required rather than defaulted, so a round's
 * brief and record state what it carried: round 1 reviews the whole change, a
 * later round rechecks a named report, and the combined round names an earlier
 * report or its base. The review and record commands apply the same rules. */
function requireRoundInputs(options, round, priors, usage) {
  if (priors.length && round === 1)
    refuse(
      `round 1 reviews the whole change; a recheck is round 2 or later; ${usage}`,
    );
  if (options.kind !== "combined" && round > 1 && !priors.length)
    refuse(
      `round ${round} rechecks an earlier report: name it with --recheck <report>; ${usage}`,
    );
  if (
    options.kind === "combined" &&
    round !== 1 &&
    !priors.length &&
    !options.since
  )
    refuse(
      `the combined round reads the change since the tree an earlier round reviewed: name that round's report with --recheck or the tree with --since; ${usage}`,
    );
}

/**
 * The round a launch or a record is, its base, its ladder and its lane. Round
 * 1 reviews the whole change against the merge base with main (a registered
 * target's activation base), or against a base named with --since, which
 * starts a ladder of its own under `since-<tree>/`. A recheck reviews the
 * whole change again against its ladder's base and names the tree its earlier
 * round reviewed. The combined round reads the change since that tree, or
 * since its --since base.
 */
function roundPlan(root, checkout, options, resolved, priors, usage) {
  // The combined round is the ladder's third, so it takes that number when
  // nothing it rechecks says otherwise.
  const round =
    options.round ??
    (priors.length
      ? Math.max(...priors.map((report) => report.record.review.round)) + 1
      : options.kind === "combined"
        ? 3
        : 1);
  requireRoundInputs(options, round, priors, usage);
  const latest = priors
    .slice()
    .sort((a, b) =>
      String(a.record.endedAt).localeCompare(String(b.record.endedAt)),
    )
    .at(-1);
  const changeBase = resolved.target
    ? {
        since: resolved.target.baseCommit,
        sinceSource: `the activation base of target ${resolved.target.repositoryId}`,
      }
    : {
        since: runGit(root, ["merge-base", "HEAD", "main"]).trim(),
        sinceSource: "the merge base with main",
      };
  const subjectLane = join(
    root,
    reviewsLane(root, resolved.subject, {
      branch: resolved.branch,
      cycle: resolved.workOrder ? reviewCycle(root, resolved.workOrder) : 0,
    }),
  );
  // Only a round 1 that names its base starts a ladder of its own, whatever
  // its kind: a combined round 1 is round one of a combined or a paired
  // ladder. A later combined round with --since stays the last round of the
  // ladder it ends.
  let ladder = latest?.record.ladder ?? null;
  const opensLadder = round === 1 && Boolean(options.since);
  if (opensLadder) {
    const tree = treeOf(checkout, options.since, "--since");
    ladder = { base: tree, lane: `since-${tree.slice(0, 12)}` };
  }
  // The combined worker's own recheck: round 2 of a ladder whose round 1
  // was the combined review it names, in a combined ladder or as the
  // combined arm of a paired one. It reads the whole change again, as every
  // recheck does; only a later combined round is the ladder's last, over
  // what round 2's fixes changed.
  const combinedRecheck =
    options.kind === "combined" &&
    round === 2 &&
    !options.since &&
    priors.length > 0 &&
    priors.every(
      (report) =>
        report.record.review.kind === "combined" &&
        report.record.review.round === 1,
    );
  const base = options.since
    ? { since: options.since, sinceSource: "named with --since" }
    : options.kind === "combined" && latest && !combinedRecheck
      ? {
          since: latest.record.reviewedTree,
          sinceSource: `the tree ${latest.path} reviewed`,
        }
      : ladder
        ? {
            since: ladder.base,
            sinceSource: "the base its round 1 named with --since",
          }
        : changeBase;
  treeOf(
    checkout,
    base.since,
    options.since ? "--since" : `the base (${base.sinceSource})`,
  );
  return {
    round,
    latest,
    ladder,
    ...base,
    // A recheck names the tree its earlier round reviewed, so the worker can
    // read what the fixes changed inside the whole change it reviews again.
    priorTree:
      (options.kind !== "combined" || combinedRecheck) && latest
        ? latest.record.reviewedTree
        : null,
    documentsBase: changeBase.since,
    // A fresh ladder over the very tree the lane last reviewed is a re-roll,
    // which the launch and the record name in an advisory.
    // Another kind's round 1 in this same ladder is the paired round's own
    // design, four blind launches over one tree, and no re-roll.
    lastReview: opensLadder
      ? ((last) =>
          last &&
          last.record.ladder?.lane === ladder.lane &&
          last.record.review.round === 1 &&
          last.record.review.kind !== options.kind
            ? null
            : last)(lastReview(root, subjectLane))
      : null,
    lane: ladder ? join(subjectLane, ladder.lane) : subjectLane,
  };
}

/** The advisory a fresh --since round 1 earns when it reviews the tree its
 * lane's last report already reviewed: nothing in it is newer. */
const rerollAdvisory = (root, plan, reviewedTree) =>
  plan.lastReview && plan.lastReview.record.reviewedTree === reviewedTree
    ? `DotLn advisory: this fresh round 1 reviews tree ${reviewedTree}, which ${relative(root, plan.lastReview.path)} already reviewed; nothing in it is newer than that review.\n`
    : "";

/** The round's instruction, stated from what this launch actually carries: a
 * recheck names its earlier findings and reads the whole change again, and
 * the combined round names its base and lists earlier findings only when a
 * report was given. */
const ladderRule = (
  { kind, round, priors, sinceSource, recheck = kind !== "combined" },
  admission,
  blocking,
) => {
  const sentence = (text) => `${text[0].toUpperCase()}${text.slice(1)}.`;
  const rule = sentence(admission);
  // What blocks is one standard, told to every reviewer from round one.
  const blocks = sentence(blocking);
  if (round === 1)
    return `This is round 1: ${kind === "combined" ? `one combined review carrying all three briefs over the whole change against the base below (${sinceSource})` : "review the whole change against its base under your brief"}. ${blocks} For each finding, say which writer produces the input it names, or that you found none.`;
  if (!recheck)
    return `This is the last round: one combined review carrying all three briefs over the change since the base below (${sinceSource}). ${rule}${priors.length ? " Recheck the earlier findings listed below where they bear on that change." : ""} ${blocks}`;
  return `This is round ${round}, a recheck: first confirm or refute the fixes of the earlier findings listed below on the current tree, then review the whole current change against the base below again under ${kind === "combined" ? "the three briefs you carry" : "your brief"}. ${rule} ${blocks}`;
};

/** What a launch that names a part tells its worker: which part's text
 * judges the change, and that the other parts' criteria are not due. The
 * order travels whole, or as a pointer when it is past the brief's bound, so
 * without this a reviewer cannot tell a part not yet begun from a part done
 * badly. */
const partRule = (part) =>
  part.length === 1
    ? `This launch reviews Part ${part} of an order whose execution plan is divided into parts. Judge the change against the order's design frame (the Design items before its first part) and Part ${part}'s own design, steps, acceptance criteria, Preflight line, known issues and non-goals. The other parts' criteria are not due: a criterion of another part that the change does not meet is no finding.`
    : `This launch reviews Parts ${part[0]} to ${part.at(-1)} of an order whose execution plan is divided into parts and is still being executed, part by part. Judge the change against the order's design frame (the Design items before its first part) and the design, steps, acceptance criteria, Preflight lines, known issues and non-goals of Parts ${part[0]} to ${part.at(-1)}. The later parts are not built yet and their criteria are not due: a criterion of a later part that the change does not meet is no finding. Part ${part.at(-1)} may be in progress while you read: say so where a finding may be work not yet finished.`;

/** One finding as a Markdown list item, in the brief and in the report. */
const findingLine = (finding) =>
  `- **${finding.id}** (${finding.severity}${finding.basis ? `; ${"criterion" in finding.basis ? `criterion ${finding.basis.criterion}` : `regression: ${finding.basis.regression}`}` : ""}) \`${finding.file || "no single file"}${finding.line ? `:${finding.line}` : ""}\`: ${finding.summary}`;

const reportRules = (kind, captured) => [
  ...(["consistency", "combined"].includes(kind)
    ? [
        "Return tracedConsumers as typed rows. Name the changed contract, consumer, command run and observation. Include generated-pages and fixture-manifests.",
      ]
    : []),
  ...(captured
    ? [
        "Answer the assigned capture items in items. Name each by its assigned id, with one disposition, its location or reason, and a separate note. Paraphrase the operator.",
      ]
    : []),
];

/** The canonical brief, rendered from the generated worker definition, the
 * executor's reviewer briefs and admission rule, the subject and its diff; a
 * planning criteria review given the operator's dispatch ends with it. The
 * record keeps `recordedBrief`, the same brief with the dispatch's bytes
 * replaced by their digests. */
export async function renderReviewBrief(
  root,
  {
    kind,
    round,
    resolved,
    since,
    sinceSource,
    reviewedTree,
    priorTree = null,
    stat,
    priors,
    documents,
    captures = [],
    part = null,
    filedOrder = false,
    recut,
    episode,
    batch = null,
    ceiling = null,
  },
) {
  const {
    reviewerBriefs,
    reviewAdmissionRule,
    reviewBlockingRule,
    contributorConfiguredProgram,
  } = await skeleton("loadouts/contributor");
  const { workerSpecification } = await compiler("harness");
  const worker = contributorConfiguredProgram().workers.find(
    (entry) => entry.name === "dotln-worker",
  );
  if (!worker) refuse("the generated dotln-worker definition is missing");
  if (part && !resolved.workOrder)
    refuse(
      "--part names a part of an order; this subject is a planning branch",
    );
  const briefs =
    kind === "combined"
      ? ["criteria", "design", "consistency"].map(
          (name) => `- **${name}:** ${reviewerBriefs[name]}`,
        )
      : [reviewerBriefs[kind]];
  const prior = priors.flatMap((report) => report.findings);
  const rules = reportRules(kind, captures.length > 0);
  const head = [
    `# Change review: ${kind}, round ${round}, ${resolved.workOrder ?? `planning branch ${resolved.branch}`}`,
    "",
    "## Worker",
    "",
    workerSpecification(worker, {
      unequippedRules: installedUnequippedRules(root),
    }).prompt,
    "",
    "You are one fresh, independent review worker launched by the kit's change review helper. You read this checkout and change nothing in it: no edits, no commits, no index or ref writes, and no command that writes outside your system temporary directory. Under a read-only sandbox a probe that must write may be refused; then judge by reading and say so in your report.",
    "",
    `## Brief${kind === "combined" ? "s" : ""}`,
    "",
    ...(episode ? recutDirections(recut, episode) : briefs),
    "",
    "## Round",
    "",
    episode
      ? "Judge each assigned key from the two failed completions. Put the per-key answers in the result object's recut array."
      : ladderRule(
          {
            kind,
            round,
            priors,
            sinceSource,
            recheck: kind !== "combined" || Boolean(priorTree),
          },
          reviewAdmissionRule,
          reviewBlockingRule,
        ),
    ...(part ? ["", partRule(part)] : []),
    "",
    "## Change",
    "",
    ...(resolved.target
      ? [
          `This is ${resolved.workOrder}'s change in registered target ${resolved.target.repositoryId}: the assigned checkout holds the target branch ${resolved.target.branch}. The brief carries the launchpad's order.`,
          "",
        ]
      : []),
    `The assigned working directory contains the pinned checkout. The reviewed tree is ${reviewedTree}: this checkout's working tree, untracked files included and ignored files left out, written as a Git tree. The base is ${since} (${sinceSource}). Read the change with \`git diff ${since} ${reviewedTree} -- <path>\` and a file as that tree holds it with \`git --no-pager show ${reviewedTree}:<path>\`, since another writer may change the checkout while you read.${priorTree ? ` The earlier round reviewed tree ${priorTree}; \`git diff ${priorTree} ${reviewedTree}\` shows what its fixes changed.` : ""} The stat is:`,
    "",
    fence(stat.trim() || "(no change)"),
    ...(prior.length
      ? [
          "",
          "## Earlier findings",
          "",
          ...priors.map(
            (report) =>
              `From ${report.path} (${report.record.review.kind}, round ${report.record.review.round}, tree ${report.record.reviewedTree}):`,
          ),
          "",
          ...prior.map(findingLine),
        ]
      : []),
    "",
    `## ${resolved.workOrder ? "The order" : "The planning documents"}`,
    "",
    // A round split into batches tells each worker which batch it holds and
    // where the rest of the round's documents are.
    ...(batch
      ? [
          `This round's documents are split into ${batch.count} batches by their size, each under the brief ceiling of ${ceiling} characters; this is batch ${batch.number} of ${batch.count}. Review the documents below in full. The index names every document in the round and the batch that carries it; read the other batches' documents in the checkout where your review needs them, and judge the round's whole change.`,
          "",
          ...batch.index.map(
            (entry) =>
              `- batch ${entry.batch}: ${entry.path} (${entry.bytes} bytes${entry.batch === batch.number ? ", below" : ", in the checkout"})`,
          ),
          "",
        ]
      : []),
    ...(filedOrder
      ? [
          "Read the whole bound order at ../filed-order.md in the assigned review input.",
          "",
        ]
      : []),
    ...documents.flatMap(documentBlock),
    ...(rules.length ? ["## Report", "", ...rules] : []),
  ].join("\n");
  if (!captures.length) return { brief: head, recordedBrief: head };
  const label = (capture) =>
    `Capture of ${capture.bytes} bytes, sha256 ${capture.sha256}:`;
  const dispatch = (body) =>
    [
      "",
      "## The operator's dispatch",
      "",
      ...captures.flatMap((capture, index) => [
        ...(index ? [""] : []),
        label(capture),
        "",
        body(capture),
      ]),
    ].join("\n");
  return {
    // The dispatch closes the brief exactly as the operator wrote it.
    brief: `${head}${dispatch((capture) => capture.text)}`,
    recordedBrief: `${head}${dispatch(() => "(carried to the worker; its bytes are not recorded)")}`,
  };
}

/** One document's lines in a brief: its text fenced, or a pointer to the
 * checkout when it is past the per-document cap. */
const documentBlock = (document) =>
  Buffer.byteLength(document.text) > MAX_DOCUMENT_BYTES || document.pointer
    ? [
        `${document.path} is ${Buffer.byteLength(document.text)} bytes; read it from the checkout.`,
        "",
      ]
    : [`${document.path}:`, "", fence(document.text), ""];

/**
 * The batches a round's documents take when the whole brief would pass the
 * ceiling: the documents are divided in order into the fewest groups whose
 * blocks fit beside the preamble, the captures and the round's index, and
 * each group gets a brief of its own. A document that cannot fit beside the
 * preamble even alone stays a pointer to the checkout, as the per-document
 * cap already makes a larger document, so a round is never refused for its
 * documents' size; only a preamble and captures past the ceiling on their own
 * refuse, since a capture is the operator's dispatch and cannot be pointed at.
 */
async function planBatches(render, documents, measured, ceiling) {
  if (measured <= ceiling)
    return [
      {
        number: 1,
        count: 1,
        paths: documents.map((document) => document.path),
      },
    ];
  const blocks = documents.map((document) => ({
    path: document.path,
    bytes: Buffer.byteLength(document.text),
    length: documentBlock(document).join("\n").length + 1,
  }));
  // The preamble, the captures and the index are what every batch carries.
  const index = blocks.map((block, at) => ({
    path: block.path,
    batch: at + 1,
    bytes: block.bytes,
  }));
  const fixed = (
    await render({
      paths: [],
      brief: { number: 1, count: blocks.length, index },
    })
  ).brief.length;
  const room = ceiling - fixed;
  if (room <= 0)
    refuse(
      `the brief's preamble, captures and document index alone are ${fixed} characters against the ceiling of ${ceiling}; shorten the captures before launching`,
    );
  const groups = [];
  let current = [];
  let used = 0;
  for (const block of blocks) {
    if (block.length > room) {
      block.pointer = true;
      block.length =
        documentBlock({ path: block.path, text: "", pointer: true }).join("\n")
          .length + 1;
    }
    if (used + block.length > room && current.length) {
      groups.push(current);
      current = [];
      used = 0;
    }
    current.push(block);
    used += block.length;
  }
  if (current.length) groups.push(current);
  return groups.map((group, at) => ({
    number: at + 1,
    count: groups.length,
    paths: group.map((block) => block.path),
    pointers: group.filter((block) => block.pointer).map((block) => block.path),
    index: groups.flatMap((members, batch) =>
      members.map((block) => ({
        path: block.path,
        batch: batch + 1,
        bytes: block.bytes,
      })),
    ),
  }));
}

const OMITTED = "[the operator's words, omitted]";
const ITEM_MARKER =
  /^\s*(?:>\s*)*(?<marker>[-*+]|\(?(?<number>\d{1,3}(?:\.\d{1,3})*)[.)]?|\(?(?<letter>[a-z])[.)])\s+/u;
/** A text's words, lowercased, with their spans. A JSON escape reads as a
 * space, so words quoted inside a findings object's report field match as
 * they do in prose. */
const wordSpans = (text) => {
  const view = text.replace(/\\(?:u[0-9a-fA-F]{4}|[nrtbf"\\/])/gu, (escape) =>
    " ".repeat(escape.length),
  );
  return [...view.matchAll(/[\p{L}\p{N}]+(?:['\u2019-][\p{L}\p{N}]+)*/gu)].map(
    (match) => ({
      word: match[0].toLowerCase(),
      start: match.index,
      end: match.index + match[0].length,
    }),
  );
};
// Fingerprints let a prepared recorder screen passages even after the original
// capture moves. The allocation retains no capture text.
function captureFingerprints(captures, kind) {
  const RUN = 6;
  // A phrase shared with the public instructions can remain in the report.
  const protocol = new Set();
  const ruled = wordSpans(reportRules(kind, true).join("\n")).map(
    (span) => span.word,
  );
  for (let size = 3; size <= RUN; size++)
    for (let index = 0; index + size <= ruled.length; index++)
      protocol.add(ruled.slice(index, index + size).join(" "));
  const runs = new Set();
  const lines = new Set();
  for (const capture of captures)
    for (const line of capture.text.split(/\r?\n/u)) {
      // An item's marker (a bullet, a number such as 1. or 6.1, a letter
      // such as a)) is not one of its words, so the item's own text quoted
      // without it is found.
      const item = line.replace(ITEM_MARKER, "");
      const words = wordSpans(item).map((span) => span.word);
      if (words.length >= RUN)
        for (let index = 0; index + RUN <= words.length; index++) {
          const run = words.slice(index, index + RUN).join(" ");
          if (!protocol.has(run)) runs.add(sha256(run));
        }
      else if (
        words.length >= 3 &&
        line.trim().length >= 20 &&
        !protocol.has(words.join(" "))
      )
        lines.add(sha256(words.join(" ")));
    }
  return { runs: [...runs], lines: [...lines] };
}

function captureOmission(fingerprints) {
  const RUN = 6;
  const runs = new Set(fingerprints.runs),
    lines = new Set(fingerprints.lines);
  return (value) => {
    if (!runs.size && !lines.size) return { body: value, count: 0 };
    const body = String(value ?? "");
    const spans = wordSpans(body);
    const joined = (from, size) =>
      spans
        .slice(from, from + size)
        .map((span) => span.word)
        .join(" ");
    const cuts = [];
    for (let index = 0; index < spans.length;) {
      // The longest run of overlapping quoted windows that starts here.
      let last = -1;
      for (
        let window = index;
        window + RUN <= spans.length && runs.has(sha256(joined(window, RUN)));
        window++
      )
        last = window + RUN - 1;
      if (last < 0)
        for (const size of [5, 4, 3])
          if (
            index + size <= spans.length &&
            lines.has(sha256(joined(index, size)))
          ) {
            last = index + size - 1;
            break;
          }
      if (last < 0) {
        index++;
        continue;
      }
      cuts.push([spans[index].start, spans[last].end]);
      index = last + 1;
    }
    let kept = "";
    let at = 0;
    for (const [from, to] of cuts) {
      kept += `${body.slice(at, from)}${OMITTED}`;
      at = to;
    }
    return { body: `${kept}${body.slice(at)}`, count: cuts.length };
  };
}
/** One row in the session's harness journal, the same file the hooks write,
 * so `harness usage` and a verifier read the launch beside the session's
 * other calls. Without a session variable there is no journal to write. */
function journalLaunch(root, row) {
  const session = dispatchSession();
  if (!session) return null;
  const directory = dispatchJournalDirectory(root);
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const key = sha256(session);
  const path = join(directory, `${key}.jsonl`);
  if (existsSync(path) && !lstatSync(path).isFile())
    refuse("the session journal is not a regular file");
  appendFileSync(
    path,
    JSON.stringify({
      recordedAt: new Date().toISOString(),
      event: "WorkerLaunched",
      // The session by the key its journal is filed under, never its raw id.
      session: key,
      ...row,
    }) + "\n",
    { mode: 0o600 },
  );
  return path;
}

/** One cap's admission, answered at the level of its stop in this root, as
 * the hook's is: past the cap the launch is withheld at `refuse`, and at
 * `advise` the worker starts, the use is counted and the stop's line joins
 * what the admission already had to say (a count that is a minimum says so
 * in a line of its own). */
export const capAnswer = (root, stop, result) => {
  if (result?.refusal)
    return {
      ...result,
      refusal: stopRefusal(stop, result.refusal, { hook: true }),
    };
  if (!result?.exceeded) return result;
  return stopLevel(root, stop) === "advise"
    ? {
        ...result,
        advisory: [
          result.advisory,
          `DotLn advisory: ${stopAdvisory(stop, result.exceeded)}.`,
        ]
          .filter(Boolean)
          .join("\n"),
      }
    : result;
};
/** Under Codex no hook sees the command, so the helper charges its own launch
 * to the session's counter before any process starts, with the hook's refusal
 * past the cap. A hooked session has already counted the command. */
export async function admitCodexLaunch(root, host, input) {
  const session = input.session_id;
  if (!session) return null;
  const { admitSubagentTool, admitDrivenTool, initializeSubagentCounter } =
    await skeleton("subagent-budget");
  // A Codex session that began no lifecycle dispatch has no counter yet;
  // creating it keeps any existing counts and makes the count hold anyway.
  const missing = initializeSubagentCounter(
    dispatchJournalDirectory(root),
    session,
  );
  if (missing) return { advisory: `DotLn advisory: subagent ${missing}.` };
  const kit = { uses: 1, host };
  const answer = (stop, result) => capAnswer(root, stop, result);
  const admission = answer(
    "worker-cap",
    admitSubagentTool(root, dispatchJournalDirectory(root), input, false, {
      kit,
      enforce: stopLevel(root, "worker-cap") === "refuse",
    }),
  );
  if (admission.refusal) return admission;
  const driven = answer(
    "driven-budget",
    admitDrivenTool(input, false, {
      kit,
      enforce: stopLevel(root, "driven-budget") === "refuse",
    }),
  );
  if (driven?.refusal) return driven;
  // Both advisories, where both caps were passed.
  const advisories = [admission.advisory, driven?.advisory].filter(Boolean);
  return advisories.length
    ? { ...admission, advisory: advisories.join("\n") }
    : admission;
}

const SOURCE_TEXT = {
  "command-line": "pinned on the command line",
  "generated-definition": "from the generated worker definition",
  "host-default": "the host's default",
  "recorder-attested": "as the recorder attests",
};
const SELECTION_TEXT = {
  "model-flag": "named with --model",
  "dispatch-word": "named by the session's dispatch line",
  "host-default": "the host's default",
  "recorder-attested": "named with --model on record",
};

/** The Markdown report of one record, the helper's own and the one an
 * executor writes for an Agent-route worker's returned text. */
export function renderReport(record, viewPath, screen = (text) => text) {
  const counts = (severity) =>
    record.findings.filter((finding) => finding.severity === severity).length;
  const tokens = record.tokens.value ?? "unknown";
  const priorLinks = record.prior.map((path) => {
    if (!viewPath) return path;
    const href = relative(dirname(viewPath), path)
      .split("/")
      .map(encodeURIComponent)
      .join("/");
    return (
      "[" + basename(path).replace(/[\[\]\\]/g, "\\$&") + "](" + href + ")"
    );
  });
  const header = [
    `# Change review: ${record.review.kind}, round ${record.review.round}, ${record.workOrder ?? `planning branch ${record.branch}`}`,
    "",
    `- Host: ${record.host} (\`${record.transport}\` ${record.harnessVersion}); model \`${record.model.value}\` at effort \`${record.effort.value}\`, ${SOURCE_TEXT[record.model.source] ?? record.model.source}${record.option ? `; name \`${record.option.name}\`, ${SELECTION_TEXT[record.option.selection] ?? record.option.selection}` : ""}; host readback: ${record.readback ? record.readback.models.join(", ") : "none printed"}; effective effort unknown.`,
    ...(record.target
      ? [
          `- Target: ${record.target.repositoryId}, worktree \`${record.target.worktree ?? record.target.worktreeDigest}\`, activation base \`${record.target.baseCommit}\`.`,
        ]
      : []),
    `- Reviewed tree \`${record.reviewedTree}\`${record.reviewedTreeSource ? ` (${record.reviewedTreeSource})` : ""} against \`${record.since}\` (${record.sinceSource})${record.priorReviewedTree ? `; the earlier round reviewed \`${record.priorReviewedTree}\`` : ""}${record.ladder ? `; its ladder's base \`${record.ladder.base}\`` : ""}.`,
    `- Started ${record.startedAt ?? "at an unknown time"}, ended ${record.endedAt}: ${record.durationMs === null ? "duration unknown" : formatDuration(record.durationMs)}; tokens ${tokens} (${record.tokens.source}).`,
    `- Findings: ${record.findings.length} (${counts("blocking")} blocking, ${counts("should-fix")} should-fix, ${counts("note")} notes).`,
    `- Checkout: ${record.checkout.unchanged === null ? "the worker used the prepared input; the mutable checkout was not observed" : record.checkout.unchanged ? "unchanged across the episode" : `its contents changed during the episode, by the worker or another writer: ${record.checkout.changed.join(", ")}`}.`,
  ];
  const body = [
    ...(record.captures?.length
      ? [
          `- The operator's dispatch: ${record.captures.map((capture) => `${capture.bytes} bytes, sha256 \`${capture.sha256}\``).join("; ")}; its bytes are not recorded.`,
        ]
      : []),
    ...(record.batches?.length
      ? [
          `- Batches: ${record.batches.map((batch) => `${batch.number} of ${batch.count} (${batch.documents.join(", ")}; brief ${batch.briefLength} characters; ${batch.durationMs === null ? "duration unknown" : formatDuration(batch.durationMs)})`).join("; ")}; each finding is keyed by its batch.`,
        ]
      : []),
    "",
    "## Findings",
    "",
    ...(record.findings.length ? record.findings.map(findingLine) : ["None."]),
    ...(record.priorFindingIds.length
      ? [
          "",
          "## Rechecks",
          "",
          ...record.priorFindingIds.map((id) => {
            const judged = record.rechecks.find((row) => row.id === id);
            return judged
              ? `- ${id}: ${judged.outcome}. ${judged.note}`
              : `- ${id}: not judged by the worker.`;
          }),
        ]
      : []),
    "",
    ...(record.items?.length
      ? [
          "## Items",
          "",
          ...record.items.map(
            (row) =>
              `- **${row.id}** — ${row.disposition}. ${row.location}${row.note ? " — " + row.note : ""}`,
          ),
          "",
        ]
      : []),
    ...(record.tracedConsumers?.length
      ? [
          "## Traced consumers",
          "",
          ...record.tracedConsumers.map(
            (row) =>
              `- **${row.consumer}** — ${row.contract}. ${row.command}. ${row.observation}`,
          ),
          "",
        ]
      : []),
    ...(record.recut?.length
      ? [
          "## Re-cut answers",
          "",
          ...record.recut.flatMap((row) => [
            "- **" +
              row.key +
              "** — " +
              (row.decision ?? row.judgment) +
              ". " +
              (row.repair ?? row.reason ?? row.replacement),
            ...(row.retiredEvidence
              ? ["  Evidence retired: " + row.retiredEvidence]
              : []),
            ...(row.ownerCut
              ? [
                  "  Filed order " +
                    row.ownerCut.revision +
                    ": " +
                    row.ownerCut.passage,
                ]
              : []),
            "  Source reports: " +
              row.reports
                .map(
                  (ref) =>
                    ref.id +
                    " (" +
                    ref.digest +
                    ", completion " +
                    ref.completionId +
                    ")",
                )
                .join(", ") +
              ".",
            ...(row.priorRound
              ? [
                  "  Planner round " +
                    row.priorRound.id +
                    " (" +
                    row.priorRound.digest +
                    ").",
                ]
              : []),
          ]),
          "",
        ]
      : []),
    "## Files read",
    "",
    ...(record.filesRead.length
      ? record.filesRead.map((path) => `- \`${path}\``)
      : ["None reported."]),
    "",
    "## The worker's report",
    "",
    record.report.trim() || "(empty)",
    "",
  ];
  if (!priorLinks.length) return screen([...header, ...body].join("\n"));
  // These destinations come from the accepted prior identities. Screen the
  // assembled worker text on either side of the generated provenance link.
  return [
    screen(header.join("\n")),
    `- Rechecked: ${priorLinks.join(", ")}.`,
    screen(body.join("\n")),
  ].join("\n");
}

/** The record fields every route writes for one round: its base, ladder,
 * target, the reports it answered and the dispatch it carried by digest. */
const roundFields = (plan, resolved, priors, captures) => ({
  since: plan.since,
  sinceSource: plan.sinceSource,
  priorReviewedTree: plan.priorTree,
  ladder: plan.ladder,
  target: resolved.target
    ? {
        repositoryId: resolved.target.repositoryId,
        worktreeDigest: sha256(resolved.target.worktree),
        baseCommit: resolved.target.baseCommit,
      }
    : null,
  prior: priors.map((report) => report.path),
  answered: priors.map((report) => ({
    path: report.path,
    recordSha256: report.recordSha256,
  })),
  captures: captures.map(({ sha256: digest, bytes }) => ({
    sha256: digest,
    bytes,
  })),
});

function assignedItems(captures) {
  const repeats = new Map();
  return captures.flatMap((capture) => {
    const occurrence = repeats.get(capture.sha256) ?? 0;
    repeats.set(capture.sha256, occurrence + 1);
    const positions = new Map();
    const visit = (node) => {
      if (node.type === "list") {
        node.children.forEach((item, index) => {
          const offset = item.position.start.offset;
          const marker = ITEM_MARKER.exec(capture.text.slice(offset));
          positions.set(
            offset,
            marker?.groups.number ?? String((node.start ?? 1) + index),
          );
        });
      } else if (node.type === "paragraph") {
        // CommonMark keeps continued numbering after a preamble and markers
        // such as (2) inside prose. Only paragraph lines can contribute here.
        const start = node.position.start.offset;
        let offset = capture.text.lastIndexOf("\n", start - 1) + 1;
        for (const line of capture.text
          .slice(offset, node.position.end.offset)
          .split("\n")) {
          const marker = ITEM_MARKER.exec(line);
          if (marker?.groups.number || marker?.groups.letter) {
            const at = offset + marker[0].indexOf(marker.groups.marker);
            if (!positions.has(at))
              positions.set(at, marker.groups.number ?? marker.groups.letter);
          }
          offset += line.length + 1;
        }
      }
      node.children?.forEach(visit);
    };
    visit(parseMarkdown(capture.text));
    const entries = [...positions]
      .sort(([left], [right]) => left - right)
      .map(([offset, display]) => ({ offset, display }));
    if (!entries.length) entries.push({ offset: 0, display: "message" });
    return entries.map(({ offset, display }) => ({
      id: "I" + digestOf([capture.sha256, occurrence, offset]).slice(0, 24),
      display,
      captureSha256: capture.sha256,
      offset,
    }));
  });
}

function incomplete(root, failure, write) {
  const level = stopLevel(root, "record-input");
  const line = "review incomplete: " + failure;
  if (level === "refuse") write(stopRefusal("record-input", line) + "\n");
  else if (level === "advise")
    write("DotLn advisory: " + stopAdvisory("record-input", line) + "\n");
  return {
    status: "incomplete",
    failure,
    report: null,
    record: null,
    ...(level === "refuse" ? { refused: failure } : {}),
  };
}

// Screen before validation so an unknown key or a bad reference cannot leak
// through a diagnostic. A re-cut is exact text, including its source passage.
function screenReturn(root, bound, value, exact = false) {
  const omit = captureOmission(bound.value.fingerprints);
  const fields = new Set([
    "schemaVersion",
    "requestId",
    "findings",
    "id",
    "severity",
    "summary",
    "file",
    "line",
    "basis",
    "criterion",
    "regression",
    "rechecks",
    "outcome",
    "note",
    "filesRead",
    "report",
    "items",
    "disposition",
    "location",
    "tracedConsumers",
    "consumer",
    "contract",
    "command",
    "observation",
    "recut",
    "key",
    "reports",
    "digest",
    "completionId",
    "completionDigest",
    "role",
    "decision",
    "repair",
    "replacement",
    "retiredEvidence",
    "ownerCut",
    "revision",
    "passage",
    "priorRound",
    "judgment",
    "reason",
  ]);
  const inspect = (text, field, exact) => {
    const kept = omit(text);
    if (
      (exact && kept.count) ||
      privatePathLines("review.md", text).length ||
      privatePathLines("review.json", text).length ||
      screenPlanPassage(root, {}, text).status === "refused"
    )
      refuse("protected content in " + field);
    return kept.body;
  };
  const visit = (v, field, exact) => {
    if (typeof v === "string") return inspect(v, field, exact);
    if (Array.isArray(v)) return v.map((row) => visit(row, field, exact));
    if (!v || typeof v !== "object") return v;
    return Object.fromEntries(
      Object.entries(v).map(([key, row]) => {
        inspect(key, "field name", true);
        return [
          key,
          visit(
            row,
            fields.has(key) ? key : "unknown field",
            exact ||
              [
                "recut",
                "id",
                "requestId",
                "file",
                "filesRead",
                "consumer",
                "criterion",
                "location",
                "disposition",
                "outcome",
                "severity",
              ].includes(key),
          ),
        ];
      }),
    );
  };
  return visit(value, "result", exact);
}

function safeFailure(root, bound, error) {
  const text = error instanceof Error ? error.message : String(error);
  if (
    captureOmission(bound.value.fingerprints)(text).count ||
    screenPlanPassage(root, {}, text).status === "refused" ||
    privatePathLines("review.md", text).length ||
    privatePathLines("review.json", text).length
  )
    return "review input or transport unavailable";
  return text;
}

const slotName = (mode, host) =>
  mode === "session"
    ? "reply.json"
    : host === "codex"
      ? "last-message.txt"
      : "result.json";
function gitlinks(input, tree) {
  const entries = runGitPathList(input, [
    ...HOST_GIT_READ,
    "ls-tree",
    "-r",
    "-z",
    tree,
  ]);
  return entries.flatMap((entry) => {
    const link = /^160000 commit ([a-f0-9]{40,64})\t(.+)$/su.exec(entry);
    return link ? [{ commit: link[1], path: link[2] }] : [];
  });
}

function pinnedTreeMatches(input, tree) {
  const refsPath = join(input, ".git", "dotln-unpopulated-gitlinks.json");
  const unpopulated = existsSync(refsPath)
    ? JSON.parse(readFileSync(refsPath, "utf8"))
    : [];
  const links = gitlinks(input, tree);
  if (
    !Array.isArray(unpopulated) ||
    unpopulated.some((path) => !links.some((link) => link.path === path))
  )
    return false;
  const only = new Set(unpopulated);
  if (unpopulated.some((path) => !emptyGitlink(join(input, path))))
    return false;
  if (
    workingTree(
      input,
      HOST_GIT_READ,
      links.filter((link) => only.has(link.path)),
    ) !== tree
  )
    return false;
  return links
    .filter((link) => !only.has(link.path))
    .every(({ path, commit }) => {
      const nested = join(input, path);
      return (
        runGit(nested, [...HOST_GIT_READ, "rev-parse", "HEAD"]) === commit &&
        pinnedTreeMatches(nested, treeOf(nested, commit, "submodule"))
      );
    });
}

function emptyGitlink(path) {
  const entry = lstatSync(path, { throwIfNoEntry: false });
  return !entry || (entry.isDirectory() && readdirSync(path).length === 0);
}

function materializeGitlinks(checkout, input, tree) {
  const unpopulated = [];
  for (const { commit, path } of gitlinks(input, tree)) {
    const source = join(checkout, path),
      destination = join(input, path);
    if (emptyGitlink(source)) {
      unpopulated.push(path);
      continue;
    }
    if (
      runGit(source, [...HOST_GIT_READ, "rev-parse", "--show-toplevel"]) !==
      realpathSync(source)
    )
      refuse("pinned submodule unavailable");
    runGit(source, [
      ...HOST_GIT_READ,
      "clone",
      "--local",
      "--no-checkout",
      "--quiet",
      "--",
      source,
      destination,
    ]);
    runGit(destination, [...HOST_GIT_READ, "remote", "remove", "origin"]);
    runGit(destination, [
      ...HOST_GIT_READ,
      "checkout",
      "--quiet",
      "--detach",
      commit,
    ]);
    materializeGitlinks(source, destination, commit);
  }
  if (unpopulated.length)
    writeFileSync(
      join(input, ".git", "dotln-unpopulated-gitlinks.json"),
      JSON.stringify(unpopulated),
      { flag: "wx", mode: 0o400 },
    );
}

function provideProbeRuntime(checkout, input) {
  if (
    !containedRegularFile(join(input, "scripts/harness.mjs"), input) ||
    !containedRegularFile(join(input, "package-lock.json"), input)
  )
    return;
  if (hasPackageSources(input)) {
    if (!buildFreshness(checkout).current) return;
    for (const name of runtimePackageNames(input)) {
      const dist = "packages/" + name + "/dist";
      if (existsSync(join(checkout, dist)) && !existsSync(join(input, dist)))
        cpSync(join(checkout, dist), join(input, dist), { recursive: true });
    }
    mkdirSync(join(input, ".runtime"), { recursive: true });
    copyFileSync(
      join(checkout, ".runtime/build-freshness.json"),
      join(input, ".runtime/build-freshness.json"),
    );
    if (!buildFreshness(input).current)
      refuse("probe build differs from the pinned sources");
  } else if (!isKitRoot(input)) return;
  // Install the pinned public package archives in the copy. A workspace
  // link then resolves inside this checkout, and package scripts never run.
  if (!installReviewDependencies(checkout, input))
    process.stderr.write(
      "DotLn advisory: the pinned source is available; its bounded-test dependencies could not be provisioned from the active cache or the verified archives retained at build time.\n",
    );
}

function pinnedInput(checkout, tree, directory, withKitRuntime) {
  const input = join(directory, "subject");
  if (!existsSync(input)) {
    runGit(checkout, [
      ...HOST_GIT_READ,
      "clone",
      "--local",
      "--no-checkout",
      "--quiet",
      "--",
      checkout,
      input,
    ]);
    runGit(input, [...HOST_GIT_READ, "remote", "remove", "origin"]);
    runGit(input, [...HOST_GIT_READ, "read-tree", "--reset", "-u", tree]);
    materializeGitlinks(checkout, input, tree);
    if (withKitRuntime) provideProbeRuntime(checkout, input);
  }
  if (!pinnedTreeMatches(input, tree)) refuse("pinned input unavailable");
  return realpathSync(input);
}

function attestation(extra) {
  const host = extra.host ?? "unknown",
    model = extra.model ?? "unknown",
    effort = extra.effort ?? "unknown";
  const durationMs =
    extra.durationMs === undefined ? null : Number(extra.durationMs);
  const endedAt = new Date();
  return {
    host,
    transport: "agent-tool",
    harnessVersion: "unknown",
    model: {
      value: model,
      source: extra.model ? "recorder-attested" : "unavailable",
    },
    effort: {
      value: effort,
      source: extra.effort ? "recorder-attested" : "unavailable",
    },
    readback: null,
    startedAt:
      durationMs === null
        ? null
        : new Date(+endedAt - durationMs).toISOString(),
    endedAt: endedAt.toISOString(),
    durationMs,
    tokens: {
      value: extra.tokens === undefined ? null : Number(extra.tokens),
      source: extra.tokens === undefined ? "unavailable" : "agent-tool-usage",
    },
    costUsd: null,
    turns: null,
    checkout: { unchanged: null, changed: [] },
  };
}

function decodeWhole(bytes) {
  try {
    return parseReviewJson(
      new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes),
    );
  } catch (error) {
    if (error.message.includes("duplicate JSON member"))
      refuse("duplicate JSON member");
    refuse("one whole JSON result required");
  }
}
function readSlot(slot) {
  if (realpathSync(slot) !== slot) refuse("return channel differs");
  const fd = openSync(
    slot,
    constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK,
  );
  try {
    const info = fstatSync(fd);
    if (!info.isFile() || info.nlink !== 1) refuse("return channel differs");
    return readFileSync(fd);
  } finally {
    closeSync(fd);
  }
}
function inputAvailable(bound, index) {
  const input = join(bound.value.scratch, "subject");
  const recut = bound.value.batches[index].recut;
  try {
    return (
      pinnedTreeMatches(input, bound.value.common.reviewedTree) &&
      (bound.value.recutInputs ?? []).every(({ name, digest }) => {
        const file = join(bound.value.scratch, name);
        return (
          containedRegularFile(file, bound.value.scratch) &&
          sha256(readFileSync(file)) === digest
        );
      }) &&
      (!recut ||
        sha256(readFileSync(join(bound.value.scratch, "filed-order.md"))) ===
          recut.filedDigest)
    );
  } catch {
    return false;
  }
}
function admitBytes(root, store, bound, index, bytes, observation) {
  return acceptPart(
    root,
    store,
    bound,
    index,
    bytes,
    () => {
      if (!inputAvailable(bound, index)) refuse("pinned input unavailable");
      const value = decodeWhole(bytes);
      const result = screenReturn(root, bound, value);
      return { result, scrub: digestOf(result) !== digestOf(value) };
    },
    observation,
  ).scrub;
}
function reportLine(bound, row, recorded = false) {
  const review = bound.value.common.review;
  return `review: ${review.kind} round ${review.round} found ${row.findings} (${row.blocking} blocking); ${recorded ? "recorded from the Agent route" : formatDuration(row.durationMs)}${row.batches ? "; " + row.batches + " batches" : ""}`;
}

function projectReview(root, directory, bound, write) {
  try {
    return projection(root, directory, bound, (record, path) =>
      renderReport(record, path, (text) => screenReturn(root, bound, text)),
    );
  } catch {
    // Filesystem errors may identify a private directory. The binding is
    // sufficient to retry the view without reading or launching a worker.
    return incomplete(
      root,
      "review view unavailable; recover with npm run worker -- record --request " +
        contextFor(bound, 0).requestId +
        " --recover",
      write,
    );
  }
}

function removeSessionInputs(binding) {
  removeTemporaryPath(join(binding.scratch, "subject"), {
    recursive: true,
    force: true,
  });
  for (const name of [
    "filed-order.md",
    ...(binding.recutInputs ?? []).map((input) => input.name),
  ])
    removeTemporaryPath(join(binding.scratch, name), { force: true });
}

async function recoverReview(
  root,
  directory,
  bound,
  write,
  missing = "no complete accepted result",
) {
  const row = await withReviewWriter(directory, () => {
    for (const [index, batch] of bound.value.batches.entries()) {
      const part = acceptedPart(root, directory, bound, index);
      if (!part?.scrub) continue;
      try {
        if (sha256(readSlot(batch.returnSlot)) === part.submissionDigest)
          removeTemporaryPath(batch.returnSlot, { force: true });
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
      }
    }
    return projectReview(root, directory, bound, write);
  }).catch(() => incomplete(root, "review store unavailable", write));
  if (row.failure) return row;
  if (!row.report) return incomplete(root, missing, write);
  if (bound.value.mode === "launch")
    removeTemporaryPath(bound.value.scratch, { recursive: true, force: true });
  else {
    removeSessionInputs(bound.value);
  }
  const line = reportLine(bound, row, bound.value.mode === "session");
  write(line + "\n");
  return { ...row, line };
}

export const RECORD_USAGE =
  "usage: npm run worker -- record --request <request-id> --from <assigned-slot> [--host claude|codex] [--model <actual model>] [--effort <actual effort>] [--duration-ms N] [--tokens N] | npm run worker -- record --request <request-id> --recover";

export async function recordAgentReview(
  root,
  args,
  { write = (text) => process.stdout.write(text) } = {},
) {
  root = realpathSync(root);
  if (
    !args.includes("--request") ||
    args.includes("--format") ||
    args.includes("--kind")
  ) {
    const kind = args[args.indexOf("--kind") + 1],
      round = args[args.indexOf("--round") + 1];
    return incomplete(
      root,
      `run npm run worker -- review --kind ${KINDS.includes(kind) ? kind : "criteria"} --round ${/^[1-9]\d{0,2}$/u.test(round) ? round : 1} --prepare and submit the worker's whole JSON result with npm run worker -- record --request <request-id> --from <assigned-slot>`,
      write,
    );
  }
  const extra = {};
  const flags = {
    "--request": "request",
    "--from": "from",
    "--host": "host",
    "--model": "model",
    "--effort": "effort",
    "--tokens": "tokens",
    "--duration-ms": "durationMs",
  };
  const recover = args.includes("--recover");
  if (recover) {
    args = args.filter((word) => word !== "--recover");
    if (args.length !== 2 || args[0] !== "--request") refuse(RECORD_USAGE);
  }
  for (let i = 0; i < args.length; i += 2) {
    if (
      !Object.hasOwn(flags, args[i]) ||
      !args[i + 1] ||
      args[i + 1].startsWith("--")
    )
      refuse(RECORD_USAGE);
    extra[flags[args[i]]] = args[i + 1];
  }
  if (
    (!recover && !extra.from) ||
    !extra.request ||
    (extra.host && !Object.hasOwn(REVIEW_HOSTS, extra.host)) ||
    (extra.model && !/^[a-z0-9][a-z0-9.-]{0,99}$/u.test(extra.model)) ||
    (extra.effort &&
      !["low", "medium", "high", "xhigh", "max", "unknown"].includes(
        extra.effort,
      )) ||
    [extra.tokens, extra.durationMs].some(
      (x) => x !== undefined && !/^\d{1,15}$/u.test(x),
    )
  )
    refuse(RECORD_USAGE);
  let allocation;
  try {
    allocation = lookupReview(root, extra.request);
  } catch {
    return incomplete(root, "unknown or unavailable request binding", write);
  }
  const { directory, bound, index } = allocation;
  if (recover) return recoverReview(root, directory, bound, write);
  const slot = bound.value.batches[index].returnSlot;
  if (
    bound.value.mode !== "session" ||
    resolve(dirname(slot), extra.from) !== slot
  )
    return incomplete(root, "return channel differs", write);
  let bytes;
  try {
    bytes = readSlot(slot);
  } catch (error) {
    if (error.code === "ENOENT" && !lstatSync(slot, { throwIfNoEntry: false }))
      return recoverReview(
        root,
        directory,
        bound,
        write,
        "final output absent",
      );
    return incomplete(
      root,
      error.message === "return channel differs"
        ? "return channel differs"
        : "final output absent",
      write,
    );
  }
  let scrub = false;
  let response;
  try {
    await withReviewWriter(directory, (store) => {
      try {
        scrub = admitBytes(
          root,
          store,
          bound,
          index,
          bytes,
          screenReturn(root, bound, attestation(extra)),
        );
      } catch (error) {
        response = incomplete(root, safeFailure(root, bound, error), write);
        return;
      }
      response = projectReview(root, directory, bound, write);
    });
  } catch {
    response = incomplete(root, "review store unavailable", write);
  } finally {
    if (scrub || response?.failure) {
      // Leave a replacement delivered by another submitter in its slot.
      try {
        if (readSlot(slot).equals(bytes))
          removeTemporaryPath(slot, { force: true });
      } catch {
        /* The submitting session already removed the ephemeral file. */
      }
    }
  }
  if (response.failure) return response;
  if (response.report) {
    removeSessionInputs(bound.value);
  }
  const line = response.report
    ? reportLine(bound, response, true)
    : "review incomplete: batch accepted; waiting for the remaining assigned batches";
  write(line + "\n");
  return { ...response, line };
}

function pinRecutInput(scratch, name, bytes, existing) {
  const path = join(scratch, name);
  if (existing) {
    if (
      !containedRegularFile(path, scratch) ||
      !readFileSync(path).equals(bytes)
    )
      refuse("pinned re-cut input differs: " + name);
  } else writeFileSync(path, bytes, { flag: "wx", mode: 0o400 });
}

function recutInputs(root, episode, priorPlanner) {
  if (!episode) return [];
  const inputs = episode.failures.map(({ event, reportPath }) => {
    const id = event.verificationId ?? event.finalReviewId;
    if (!/^(?:VER|FINAL)-\d+$/u.test(id))
      refuse("failed judgment has no report identity");
    const file = join(root, reportPath);
    if (!containedRegularFile(file, root))
      refuse(id + ": failed report unavailable");
    return { name: id + ".md", bytes: readFileSync(file) };
  });
  if (priorPlanner)
    inputs.push({
      name: "planner-round.json",
      bytes: Buffer.from(JSON.stringify(priorPlanner.record.result, null, 2)),
    });
  return inputs;
}

function recutDirections(request, episode) {
  const reports =
    episode?.failures.map(
      ({ event, reportPath }) =>
        `${reportPath} (pinned at ../${event.verificationId ?? event.finalReviewId}.md)`,
    ) ?? [];
  return [
    "## Re-cut of the returned judgments",
    "Read the entire filed order at ../filed-order.md and the two failed reports. " +
      reports.join(" and "),
    request.role === "planner"
      ? "For each assigned key name the repair if it stands, or give its exact numbered replacement including all scenario rows and the evidence it retires. Keep the supported inputs, observable, command and objective. Cite the exact passage and revision of any smaller promise the owner filed. For unknown:<report>, list that report’s returned items in the repair of a stands answer as a JSON array. Each member names criterion (number as a string) or finding (id), decision, and the ordinary fields for that decision."
      : "Read the accepted planner result at ../planner-round.json. Judge each key independently against the original filed order and both reports. Check that each list is complete, the repair addresses the actual finding, and each replacement preserves the supported inputs, observable, command and objective. Judge any owner passage as an exact smaller promise. Return each deficient key with the reason.",
  ];
}

export async function runChangeReview(
  root,
  args,
  { write = (text) => process.stdout.write(text), recut, afterPrepare } = {},
) {
  root = realpathSync(root);
  const options = parseReviewArgs(args);
  const resolved = resolveSubject(root, options);
  const checkout = resolved.target?.worktree ?? root;
  const priors = options.recheck.map((path) => readPrior(root, path));
  const priorPlanner = priors.find(
    (prior) => prior.record.recutRequest?.role === "planner",
  );
  let episode;
  if (!recut && (options.recut || priorPlanner)) {
    if (
      !options.order ||
      options.kind !== "criteria" ||
      (priorPlanner &&
        (priors.length !== 1 ||
          priorPlanner.record.workOrder !== options.order))
    )
      refuse(
        "a planner re-cut is rechecked by one fresh criteria worker for the same order",
      );
    episode = orderEpisode(root, options.order);
    const assignment = plannerAssignment(root, options.order, episode);
    if (
      priorPlanner &&
      Date.parse(priorPlanner.record.endedAt) <=
        Date.parse(episode.failures[1].event.recordedAt)
    )
      refuse("the planner round must be recorded after the second failure");
    recut = priorPlanner
      ? refuterAssignment(root, assignment, priorPlanner.record)
      : assignment;
  }
  const plan = roundPlan(
    root,
    checkout,
    options,
    resolved,
    priors,
    REVIEW_USAGE,
  );
  const { round } = plan;
  let lane = plan.lane;
  if (options.recut) {
    const base = join(lane, "recut-" + sha256(recut.activation).slice(0, 12));
    let attempt = 1;
    while (existsSync(join(base, String(attempt), "round-1-criteria.json")))
      attempt++;
    lane = join(base, String(attempt));
  } else if (episode && priorPlanner) {
    lane = dirname(join(root, priorPlanner.path));
  }
  const name = `round-${round}-${options.kind}`;
  const address = relative(
    docPath(root, "control", "local/reviews"),
    join(lane, name),
  );
  const directory = reviewDirectory(root, address);
  const reportPath = join(lane, name + ".md");
  const mode = options.prepare ? "session" : "launch";
  const oldPath = join(directory, "binding.json");
  const option = resolveLaunch(root, options.model, {
    provider: options.host,
    effort: options.effort,
  });
  const captures = readCaptures(root, options.capture);
  const selection = digestOf({
    mode,
    host: options.host,
    model: option.model,
    effort: option.effort,
    subject: resolved.subject,
    branch: resolved.branch,
    target: resolved.target?.repositoryId ?? null,
    part: options.part ?? null,
    kind: options.kind,
    round,
    since: plan.since,
    rechecks: priors.map((p) => p.recordSha256),
    captures: captures.map((c) => c.sha256),
    recut: recut ?? null,
  });
  let old;
  if (!options.dryRun && existsSync(oldPath)) {
    let stored;
    try {
      stored = JSON.parse(readFileSync(oldPath, "utf8"));
    } catch {
      return incomplete(root, "request binding unavailable", write);
    }
    if (
      !stored ||
      stored.value?.repository !== reviewRepository(root) ||
      stored.value.address !== address ||
      digestOf(stored.value) !== stored.digest
    )
      return incomplete(root, "request binding unavailable", write);
    old = stored;
    if (old.value.selection !== selection)
      return incomplete(
        root,
        "this round already has a different prepared request",
        write,
      );
    if (
      !options.prepare &&
      old.value.mode === "launch" &&
      !existsSync(reportPath) &&
      old.value.host === options.host
    ) {
      const recovered = await withReviewWriter(directory, () =>
        projectReview(root, directory, old, write),
      ).catch(() => incomplete(root, "review store unavailable", write));
      if (recovered.failure) return recovered;
      if (recovered.report) {
        write(reportLine(old, recovered) + "\n");
        removeTemporaryPath(old.value.scratch, {
          recursive: true,
          force: true,
        });
        return recovered;
      }
    }
  }
  if (!options.dryRun && existsSync(reportPath))
    refuse(
      relative(root, reportPath) +
        " already holds this round's " +
        options.kind +
        " report; use a later round; a fresh round 1 names its base with --since",
    );
  if (!options.dryRun && !old && existsSync(join(lane, name + ".json")))
    refuse("this round already holds a filed result");
  const reviewedTree =
    old?.value.common.reviewedTree ?? snapshot(resolved, checkout);
  const {
    CHANGE_REVIEW_TOOLS,
    CHANGE_REVIEW_EFFECT,
    changeReviewPrompt,
    changeReviewInstructions,
    validateRecutRequest,
  } = await skeleton("change-review-protocol");
  let filedOrder;
  if (recut) {
    validateRecutRequest(recut);
    if (resolved.orderPath)
      filedOrder = runGit(
        root,
        [
          "--no-replace-objects",
          "show",
          recut.filedRevision + ":" + resolved.orderPath,
        ],
        { trim: false },
      );
    if (!filedOrder || sha256(filedOrder) !== recut.filedDigest)
      return incomplete(root, "filed order revision differs", write);
  }
  const items = assignedItems(captures);
  const consumerIds = ["combined", "consistency"].includes(options.kind)
    ? ["generated-pages", "fixture-manifests"]
    : [];
  const { measured, batches } = await planRoundBriefs(root, checkout, {
    options,
    resolved,
    plan,
    priors,
    captures,
    reviewedTree,
    filedOrder,
    address,
    recut,
    episode,
    items,
    consumerIds,
    changeReviewInstructions,
  });
  if (options.batch && Number(options.batch) > batches.length)
    refuse("no such prepared batch");
  const preview = options.dryRun;
  const scratch = preview
    ? join(tmpdir(), "dotln-review-preview")
    : (old?.value.scratch ??
      realpathSync(
        options.prepare
          ? // The session's workers read it after this command has ended.
            createTemporaryRoot(join(tmpdir(), "dotln-review-allocation-"), {
              class: "session-scratch",
              owner: (await skeleton("harness-host")).sessionHostIdentity(root),
            })
          : createScratchRoot(join(tmpdir(), "dotln-review-allocation-")),
      ));
  const common = {
    workOrder: resolved.workOrder,
    subject: resolved.subject,
    branch: resolved.branch,
    orderPath: resolved.orderPath ?? null,
    part: options.part ?? null,
    review: { kind: options.kind, round },
    ...roundFields(plan, resolved, priors, captures),
    reviewedTree,
    priorFindingIds: priors.flatMap((p) => p.findings.map((f) => f.id)),
  };
  const guard = {
    value: { fingerprints: captureFingerprints(captures, options.kind) },
  };
  const pinnedRecut = recutInputs(root, episode, priorPlanner);
  if (episode) {
    for (const report of recut.assignments.flatMap((row) => row.reports)) {
      const bytes = pinnedRecut.find(
        (file) => file.name === report.id + ".md",
      )?.bytes;
      if (!bytes || sha256(bytes) !== report.digest)
        refuse(report.id + ": failed report digest differs");
    }
  }
  // A local path is optional evidence. Its digest always binds the intended checkout.
  if (
    common.target &&
    !privatePathLines("review.md", resolved.target.worktree).length
  )
    common.target.worktree = resolved.target.worktree;
  const keptBrief = (text) => {
    try {
      return screenReturn(root, guard, text);
    } catch {
      return "(The retained brief is identified by its digest.)";
    }
  };
  try {
    screenReturn(
      root,
      guard,
      {
        common,
        address,
        documents: batches.flatMap((b) => b.paths),
        model: option.model,
        effort: option.effort,
      },
      true,
    );
    if (recut) screenReturn(root, guard, { recut });
  } catch {
    return incomplete(
      root,
      "protected content in the request assignment",
      write,
    );
  }
  const binding = {
    version: 2,
    repository: reviewRepository(root),
    selection,
    address,
    scratch,
    mode,
    host: options.host,
    model: option.model,
    effort: option.effort,
    common,
    fingerprints: guard.value.fingerprints,
    ...(episode
      ? {
          recutInputs: pinnedRecut.map(({ name, bytes }) => ({
            name,
            digest: sha256(bytes),
          })),
        }
      : {}),
    batches: batches.map((b) => ({
      number: b.number,
      documents: b.paths,
      briefLength: b.brief.length,
      brief: keptBrief(b.recordedBrief),
      briefSha256: sha256(b.brief),
      items: b.items,
      consumerIds: b.consumerIds,
      ...(b.recut ? { recut: b.recut } : {}),
      returnSlot: join(
        scratch,
        "batch-" + b.number,
        slotName(mode, options.host),
      ),
    })),
  };
  if (!preview && old && old.digest !== digestOf(binding))
    return incomplete(
      root,
      "this round already has a different prepared request",
      write,
    );
  let input = checkout;
  if (!preview) {
    try {
      input = pinnedInput(checkout, reviewedTree, scratch, !resolved.target);
      for (const { name, bytes } of pinnedRecut)
        pinRecutInput(scratch, name, bytes, old);
      if (filedOrder) {
        const filedPath = join(scratch, "filed-order.md");
        if (old) {
          if (
            !containedRegularFile(filedPath, scratch) ||
            sha256(readFileSync(filedPath)) !== recut.filedDigest
          )
            refuse("pinned filed order unavailable");
        } else
          writeFileSync(filedPath, filedOrder, { flag: "wx", mode: 0o400 });
      }
    } catch {
      if (!old) removeTemporaryPath(scratch, { recursive: true, force: true });
      return incomplete(root, "pinned input unavailable", write);
    }
  }
  let bound;
  try {
    bound = preview
      ? { value: binding, digest: digestOf(binding) }
      : await withReviewWriter(directory, (store) =>
          bindReview(store, binding),
        );
  } catch (error) {
    if (!preview && !old)
      removeTemporaryPath(scratch, { recursive: true, force: true });
    return incomplete(root, safeFailure(root, guard, error), write);
  }
  const requests = batches.map((b, i) => {
    const review = contextFor(bound, i),
      id = sha256(review.requestId).slice(0, 24) + "_b" + b.number;
    const capture = join(scratch, "batch-" + b.number);
    if (!preview) mkdirSync(capture, { recursive: true, mode: 0o700 });
    return {
      kind: "change-review",
      command: {
        commandId: "cmd_review_" + id,
        workstreamId: "ws_change_review",
        intent: {
          kind: "Act",
          effect: CHANGE_REVIEW_EFFECT,
          payload: { subject: resolved.subject, kind: options.kind, round },
        },
      },
      episodeId: "ep_review_" + id,
      model: option.model,
      effort: option.effort,
      cwd: input,
      capture,
      review,
      brief: b.brief,
      profile: {
        profileId: "change-review-v2",
        modelTools: [...CHANGE_REVIEW_TOOLS],
      },
    };
  });
  if (preview || options.prepare) {
    const selections = batches.map((b, i) => {
      const prompt = changeReviewPrompt(requests[i]);
      return {
        ...requests[i].review,
        reviewedTree,
        number: b.number,
        count: b.count,
        documents: b.paths,
        pointers: b.pointers ?? [],
        briefSha256: sha256(b.brief),
        promptSha256: sha256(prompt),
        prompt,
        ...(!preview
          ? { returnSlot: binding.batches[i].returnSlot, inputDirectory: input }
          : {}),
      };
    });
    const { canonicalWorkerArgs, OBSERVED_CLI_VERSIONS } =
      await skeleton("worker-transport");
    const advisory = rerollAdvisory(root, plan, reviewedTree).trim();
    const response = {
      option: { name: option.name, selection: option.selection },
      dryRun: Boolean(preview),
      prepared: Boolean(options.prepare),
      report: relative(root, reportPath),
      since: plan.since,
      reviewedTree,
      briefSha256: binding.batches[0].briefSha256,
      brief: batches[0].brief,
      measured: {
        brief: measured,
        ceiling: CHANGE_REVIEW_BRIEF_CEILING,
        batches: batches.map((b) => ({
          number: b.number,
          documents: b.paths,
          brief: b.brief.length,
          prompt: b.promptLength,
        })),
      },
      ...(preview
        ? {
            argv: canonicalWorkerArgs(
              REVIEW_HOSTS[options.host],
              requests[0],
              "<output schema file>",
              OBSERVED_CLI_VERSIONS[options.host],
            ),
            batches: selections,
          }
        : {
            requests: options.batch
              ? [selections[Number(options.batch) - 1]]
              : selections,
          }),
      ...(advisory ? { advisory } : {}),
    };
    write(JSON.stringify(response) + "\n");
    return response;
  }
  // Each launched process opens the private checkout of the pinned tree.
  // A missing copy or a changed copy cannot attest a read of that tree.
  return withReviewWriter(directory, async (store) => {
    await afterPrepare?.({ checkout, input, reviewedTree });
    const fixture = process.env.DOTLN_WORKER_FIXTURE;
    for (const [index, request] of requests.entries()) {
      if (existsSync(join(directory, "accepted-" + (index + 1) + ".json")))
        continue;
      if (!existsSync(input) || !pinnedTreeMatches(input, reviewedTree)) {
        journalLaunch(root, {
          event: "ReviewInputIncomplete",
          requestId: request.review.requestId,
          outcome: "incomplete",
          failure: "pinned input unavailable",
        });
        return incomplete(root, "pinned input unavailable", write);
      }
      // The CLI has no host invocation id. Each actual launch is distinct.
      const admission = await admitCodexLaunch(root, options.host, {
        session_id: process.env.CODEX_THREAD_ID,
        tool_use_id: `worker-review:${randomUUID()}`,
      });
      if (admission?.refusal) {
        write(admission.refusal + "\n");
        return { refused: admission.refusal };
      }
      if (admission?.advisory) write(admission.advisory + "\n");
      const slot = binding.batches[index].returnSlot;
      // A retry of an unsuccessful transport cannot consume an earlier final file.
      if (existsSync(slot)) removeTemporaryPath(slot, { force: true });
      const startedAt = new Date().toISOString();
      let launched;
      const journal = {
        workOrder: resolved.workOrder,
        subject: resolved.subject,
        branch: resolved.branch,
        kind: options.kind,
        round,
        ...(resolved.target ? { target: resolved.target.repositoryId } : {}),
        ...(batches.length > 1
          ? {
              batch: {
                number: index + 1,
                count: batches.length,
                documents: batches[index].paths,
              },
            }
          : {}),
      };
      let observation;
      try {
        launched = await launchWorker(root, request, {
          transport: fixture ? "fake" : REVIEW_HOSTS[options.host],
          role: "review-" + options.kind,
          dispatch: request.episodeId,
          workOrder: resolved.workOrder,
          label: "review worker",
          modelKey: option.modelKey,
          fake: async () =>
            (await import("./review-worker-fake.mjs")).fakeReviewTransport(
              fixture,
              request,
              { launch: index + 1, host: options.host },
            ),
        });
        if (!pinnedTreeMatches(input, reviewedTree))
          refuse("pinned input changed during the review");
        const wire = readWire(request.capture, launched.transport);
        let checkoutObservation = { unchanged: null, changed: [] };
        try {
          const after = snapshot(resolved, checkout);
          const changed =
            after === reviewedTree
              ? []
              : runGit(checkout, [
                  ...HOST_GIT_READ,
                  "diff",
                  "--name-only",
                  reviewedTree,
                  after,
                ])
                  .split("\n")
                  .filter(Boolean);
          checkoutObservation = { unchanged: after === reviewedTree, changed };
        } catch {
          // The source checkout can move independently of the verified input.
        }
        observation = screenReturn(root, bound, {
          host: options.host,
          transport: launched.transport,
          harnessVersion: launched.harnessVersion,
          model: { value: option.model, source: "command-line" },
          effort: { value: option.effort, source: "command-line" },
          option: { name: option.name, selection: option.selection },
          episodeId: request.episodeId,
          readback: wire?.models?.length
            ? { models: wire.models, source: "claude-print-result-modelUsage" }
            : null,
          startedAt: launched.startedAt,
          endedAt: launched.endedAt,
          durationMs: launched.durationMs,
          tokens: {
            value: launched.usage?.usage?.totalTokens ?? null,
            source: launched.usage?.source ?? "unavailable",
          },
          costUsd: wire?.costUsd ?? null,
          turns: wire?.turns ?? null,
          checkout: checkoutObservation,
        });
        if (!existsSync(slot)) refuse("final output absent");
        admitBytes(root, store, bound, index, readSlot(slot), observation);
      } catch (error) {
        let failure = safeFailure(root, bound, error);
        if (
          failure === "review input or transport unavailable" &&
          option.modelKey
        )
          failure = safeFailure(
            root,
            bound,
            new Error(failure + modelKeyNote(option.model, option.modelKey)),
          );
        const endedAt = new Date().toISOString();
        journalLaunch(root, {
          ...journal,
          host: options.host,
          transport:
            launched?.transport ??
            (fixture ? "fake" : REVIEW_HOSTS[options.host]),
          harnessVersion: launched?.harnessVersion ?? "unknown",
          model: { value: option.model, source: "command-line" },
          effort: { value: option.effort, source: "command-line" },
          episodeId: request.episodeId,
          startedAt,
          endedAt,
          durationMs: Date.parse(endedAt) - Date.parse(startedAt),
          tokens: {
            value: launched?.usage?.usage?.totalTokens ?? null,
            source: launched?.usage?.source ?? "unavailable",
          },
          costUsd: null,
          turns: null,
          ...observation,
          outcome: "no-report",
          failure,
        });
        return incomplete(root, failure, write);
      } finally {
        removeTemporaryPath(request.capture, { recursive: true, force: true });
      }
      journalLaunch(root, {
        ...journal,
        ...observation,
        outcome: "report",
        findings: launched.returned.findings.length,
        blocking: launched.returned.findings.filter(
          (f) => f.severity === "blocking",
        ).length,
        report: relative(root, reportPath),
      });
    }
    const row = projectReview(root, directory, bound, write);
    if (row.failure) return row;
    const line = reportLine(bound, row);
    write(line + "\n" + rerollAdvisory(root, plan, reviewedTree));
    removeTemporaryPath(scratch, { recursive: true, force: true });
    return { ...row, line };
  }).catch(() => incomplete(root, "review store unavailable", write));
}
