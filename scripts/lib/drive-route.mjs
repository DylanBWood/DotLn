import {
  existsSync,
  lstatSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import {
  basename,
  dirname,
  isAbsolute,
  join,
  relative,
  resolve,
} from "node:path";
import { fileURLToPath } from "node:url";
import { archivedCloseAttempts } from "./close-history.mjs";
import { checkoutDocPath, docPath, stopLevel } from "./config.mjs";
import { DEFAULT_JUDGMENT_CEILING, isFailedJudgment } from "./control.mjs";
import { stopLine } from "../../packages/skeleton/src/stops.mjs";
import { resolveOrderWorktrees } from "./order-worktrees.mjs";
import { localReleaseRecords } from "./release-tags.mjs";
import {
  HOST_GIT_READ,
  fetchRemoteBranch,
  remoteBranchCommit,
  REMOTE_READ_TIMEOUT_MS,
} from "./github-repository.mjs";
import { parseWorktrees, runGit, shellQuote, spawnGit } from "./git.mjs";
import { containedRegularFile } from "./paths.mjs";
import { actorFlagUsage } from "./control-actor.mjs";
import { readAcceptedPhaseResult } from "./phase-result.mjs";
import { mergedChange, partialClone } from "./merged-change.mjs";
import { LIFECYCLE_ROUTES as lifecycleRoutes } from "./lifecycle-actions.mjs";

// The phrases a drive routes are the lifecycle's own table, kept beside its
// phases and legal actions.
export { lifecycleRoutes };
const phaseAction = {
  active: "next",
  "ready-to-verify": "verify",
  verifying: "verify",
  "needs-fix": "fix",
  repairing: "fix",
  verified: "final-review",
  "final-review": "final-review",
};
const stopped = (reason, next) => ({
  action: null,
  role: null,
  phrase: null,
  stop: { reason, next },
});
export const judgmentReleaseCommand = (
  state,
  failed = state.failedJudgments,
  launchpad,
) => {
  // A drive can be read from main or a target. npm runs the selected
  // launchpad's script in that package's own working directory.
  const runner = launchpad
    ? `DOTLN_LAUNCHPAD=${shellQuote(launchpad)} npm --prefix ${shellQuote(launchpad)} run resume --`
    : "npm run resume --";
  return `${runner} accept-overrun failedJudgments --ceiling ${failed + 1}${state.workOrderId ? " --work-order " + state.workOrderId : ""} --reason <text> --capture <path> --capture-hash sha256:<digest> ${actorFlagUsage}`;
};
// The drive's retained refusal and its account use the same wording.
export const refusalWithReason = (refused, reason) =>
  reason ? `${refused} The kit's reason: ${reason}` : refused;

const requireRuntime = createRequire(import.meta.url);
const localReadTimeout = 10000;

const publishStep = (order, { branch, target }) => {
  const targetFlags = target ? " --target-worktree --branch <type>/<slug>" : "";
  return `${target ? "Target" : "Launchpad"} branch ${branch} has no record in this clone. In the launchpad checkout, supply the reviewed values and run:
  node scripts/worktree.mjs publish ${order}${targetFlags} --title "<title>" --body-file <contained-reviewed-body-path>`;
};

// A close the host declined is not retried. The stop names the attended
// command and, after a Codex decline, the one admitted re-entry, a Claude
// close; the driver and canonical status build the same row from the record
// (WO-247-D004).
export const awaitingCloseStop = (order, awaiting) =>
  stopped(
    "awaiting-close",
    `The ${awaiting?.host ?? "native"} host declined the release close and a declined launcher is not retried. Attend it: in the launchpad's main checkout type resume: release close for ${order}${awaiting?.host === "codex" ? `; or re-enter with node scripts/drive.mjs ${order} --host claude, the one admitted host change, for release close only` : ""}. The drive record's awaitingClose holds the declined item${awaiting?.declined?.reason ? " with the host's reason" : ", for which the host printed no reason"}${awaiting?.retained ? " and the retained observation" : ""}.`,
  );

/** Whether a closed order is merged as release close judges it: the
 * launchpad branch and its pass have reached origin's main, and for a target
 * order the target branch has reached its base too. The drive and a
 * retraction in closed read this one rule. */
export const orderMerged = (state, facts) =>
  Boolean(facts.merged) && (!state.repositoryId || Boolean(facts.targetMerged));

// A single route table serves both status and the driver. Observations are
// explicit inputs, so a fixture never needs a live worker or a remote fetch.
export function routeOrder(state, events = [], facts = {}) {
  if (facts.operatorMode === "analysis")
    return stopped(
      "analysis",
      "Await operator direction; use analysis: off before driving again.",
    );
  if (facts.operatorMode === "override")
    return stopped(
      "operator-override",
      "Finish operator recovery and use operator override: off before driving again.",
    );
  if (facts.unavailable) return stopped("dispatch-refused", facts.unavailable);
  const activation = events.findLastIndex(
    (row) => row.type === "WorkOrderActivated",
  );
  const current = events.slice(activation + 1);
  if (state.phase === "held")
    return stopped(
      "held",
      judgmentReleaseCommand(
        state,
        state.hold?.failed ??
          state.failedJudgments ??
          current.filter(isFailedJudgment).length,
        facts.launchpad,
      ),
    );
  if (state.phase === "withdrawn")
    return stopped(
      "off-ramp",
      "The order is withdrawn; a reviewed reactivation is required.",
    );
  // The operator's recorded directions stop a drive. A defect record is the
  // verifier's or reviewer's judgment, not a direction: the order goes on
  // past it, and the pull-request body names it before the merge.
  const attention = events
    .slice(facts.attentionSince ?? 0)
    .findLast((row) =>
      [
        "RecordCorrected",
        "CriterionWaived",
        "OperatorOverrideRecorded",
        "WorkOrderWithdrawn",
        "OffRampRetracted",
        "HandoffReopened",
      ].includes(row.type),
    );
  if (attention)
    return stopped(
      attention.type === "RecordCorrected" ? "typed-correction" : "off-ramp",
      "Inspect the operator's recorded direction before another drive phrase.",
    );
  if (facts.operatorFinding)
    return stopped(
      "operator-finding",
      "The recorded finding needs the operator's disposition.",
    );
  if (facts.unreadFailure)
    return stopped(
      "operator-finding",
      `${facts.unreadFailure.id} was recorded before a judgment ended with a record, so no command has read whether one of its findings is the operator's. Read ${facts.unreadFailure.report}; where no finding is the operator's to dispose, type resume: fix in the order's worktree.`,
    );
  const awaitingPublication =
    state.phase === "closed" &&
    !orderMerged(state, facts) &&
    facts.unpublished?.length;
  if (facts.refused) return stopped("dispatch-refused", facts.refused);
  if (facts.released)
    return stopped(
      "released",
      "The local release attribution, a no-release close or a target's own published release is recorded.",
    );
  if (facts.awaitingClose && state.phase === "closed")
    return awaitingCloseStop(
      state.workOrderId ?? "WO-NNN",
      facts.awaitingClose,
    );
  if (
    state.phase === "active" &&
    state.planFirst?.proposedAt &&
    !state.planFirst.approvedAt
  )
    return stopped(
      "awaiting-plan-approval",
      "Read the plan, proposal and conversation; answer in the terminal or conversation.md. Resume the executor to record approval of the current proposal, then drive again.",
    );
  // A repair bound limits the repairs still to come, so an order carried past
  // one, by hand or otherwise, finishes normally.
  const repairPending = ["needs-fix", "repairing"].includes(state.phase);
  if (repairPending && facts.judgmentLevel !== "off") {
    const failed = current.filter(isFailedJudgment).length;
    const ceiling =
      state.judgmentCeiling === undefined
        ? DEFAULT_JUDGMENT_CEILING
        : state.judgmentCeiling;
    if (ceiling !== null && failed >= ceiling)
      return stopped(
        "judgment-bound",
        `Failed judgments reached count ${failed} at ceiling ${ceiling}. In the order's worktree the owner can type resume: fix, raise the ceiling with ${judgmentReleaseCommand(state, failed, facts.launchpad)}, or set ${stopLine("judgment-bound", "off")} in dotln.config.json to continue the drive.`,
      );
  }
  const action =
    state.phase === "closed" ? "release-close" : phaseAction[state.phase];
  if ((facts.incomplete?.[action] ?? 0) >= 2)
    return stopped(
      "incomplete-bound",
      "Two workers ended without recording this phase's completion. Repair the cause and run its phrase yourself; a recorded transition clears this stop.",
    );
  if (facts.exhausted)
    return stopped(
      "budget-exhausted",
      "The declared drive budget is exhausted; stop and report spent against the configured keys.",
    );
  if (awaitingPublication)
    return stopped(
      "awaiting-publish",
      facts.unpublished
        .map((branch) => publishStep(state.workOrderId, branch))
        .join("\n"),
    );
  if (state.phase === "closed" && !orderMerged(state, facts))
    return stopped(
      "awaiting-merge",
      // A target whose base holds the change under an edited patch is merged
      // to no reading of Git's: the person who merged it names the commit at
      // an attended close.
      state.repositoryId && facts.merged && !facts.targetMerged
        ? facts.targetUncompared
          ? "The reviewed branch is not in the history of the target's base, and the target's clone is a partial clone, where status compares no patches, so a squash or a rebase of the change is not seen from here. The operator merges the target's pull request; once it is merged by either, the operator types resume: release close in the launchpad's main checkout, where the close fetches and judges it."
          : "The target's base does not hold the reviewed change: not as the branch, as one commit of the same patch or as its commits replayed. The operator merges the target's pull request, then types the same drive phrase again; where it was squashed with an edit, the operator runs the release close with --merged-as <commit>, naming the commit of the base that carries the change."
        : "The operator merges the reviewed pull request(s), then types the same drive phrase again.",
    );
  if (!action)
    return stopped(
      "dispatch-refused",
      "No routable lifecycle action exists for the current phase.",
    );
  const worker =
    facts.worker?.role === lifecycleRoutes[action].role &&
    facts.worker.action === action
      ? facts.worker
      : null;
  return {
    action,
    ...lifecycleRoutes[action],
    stop: null,
    mode: worker?.addressable
      ? "resume"
      : ["verifying", "repairing", "final-review"].includes(state.phase)
        ? "briefing"
        : "dispatch",
    ...(worker?.addressable ? { worker: worker.id } : {}),
    transport: facts.transport ?? "claude-cli-print",
    ...(facts.cwd ? { cwd: facts.cwd, launchpad: facts.launchpad } : {}),
  };
}

// Whether an attempt at an action finished, read from where the order stands
// after it. Anything else counts toward the incomplete bound.
const finishedPhases = {
  next: ["ready-to-verify"],
  fix: ["ready-to-verify"],
  verify: ["verified", "needs-fix", "held"],
  "final-review": ["closed", "needs-fix", "held"],
};
export const attemptFinished = (action, after) =>
  action === "next" && after.route?.stop?.reason === "awaiting-plan-approval"
    ? true
    : action === "release-close"
      ? after.route.stop?.reason === "released"
      : Boolean(finishedPhases[action]?.includes(after.phase));

export const driveRecordPath = (root, id) =>
  checkoutDocPath(root, "control", "local/drives", `${id}.json`);
export const driveOwnerPath = (primary, order) =>
  `${driveRecordPath(primary, order)}.checkout`;
const registrationsRoot = (primary) =>
  resolve(
    primary,
    runGit(primary, ["rev-parse", "--git-common-dir"]),
    "worktrees",
  );
const driveMarker = (directory, order) =>
  join(directory, `dotln-drive-${order}`);

// Git keeps this directory when the checkout goes offline or moves, and
// removes it with the registration. A fresh worktree at the same path
// gets no marker until it actually owns a drive.
export function linkedDriveOwner(primary, worktree, order) {
  const directory = realpathSync(
    runGit(worktree, ["rev-parse", "--absolute-git-dir"]),
  );
  if (dirname(directory) !== realpathSync(registrationsRoot(primary)))
    throw new Error("drive checkout no longer belongs to this repository");
  const marker = driveMarker(directory, order);
  if (!containedRegularFile(marker, directory))
    writeFileSync(marker, "", { flag: "wx", mode: 0o600 });
  return { worktree, registration: basename(directory) };
}

function recordedCheckout(primary, order) {
  const file = driveOwnerPath(primary, order);
  if (!containedRegularFile(file, primary)) {
    if (!existsSync(file)) return null;
    throw new Error("drive checkout record is not a contained file");
  }
  const { worktree, registration } =
    JSON.parse(readFileSync(file, "utf8")) ?? {};
  if (typeof worktree !== "string" || !isAbsolute(worktree))
    throw new Error(
      "drive checkout record must name an absolute worktree path",
    );
  // Earlier owner records name only the path. A drive that writes there
  // again records the registration alongside it.
  if (registration === undefined) return worktree;
  if (
    typeof registration !== "string" ||
    !registration ||
    registration !== basename(registration) ||
    registration === "." ||
    registration === ".."
  )
    throw new Error(
      "invalid Git worktree registration in drive checkout record",
    );
  const root = registrationsRoot(primary);
  const directory = join(root, registration);
  if (!containedRegularFile(driveMarker(directory, order), root)) return null;
  // Git's back-pointer follows a move and can be relative to the entry.
  const gitfile = readFileSync(join(directory, "gitdir"), "utf8").trimEnd();
  return dirname(resolve(directory, gitfile));
}

export class DriveCheckoutUnavailable extends Error {
  constructor(primary, worktree, order) {
    super(
      `Restore the drive checkout ${JSON.stringify(relative(primary, worktree))} (relative to the primary checkout) to read the account for ${order}.`,
    );
  }
}

// Existing releases wrote the account where main was checked out. A new
// drive in a linked main remembers that checkout so a branch switch can
// still find its account, counters and cancellation file.
export function driveRecordRoot({ main, primary = main }, order) {
  let worktree;
  try {
    worktree = recordedCheckout(primary, order);
  } catch (error) {
    // A concurrent drive can clear the pointer, or Git can finish removing
    // the registration, between the file check and the read.
    if (error.code !== "ENOENT") throw error;
  }
  if (
    worktree &&
    (worktree === main ||
      parseWorktrees(primary).some(
        (row) => !row.bare && row.worktree === worktree,
      ))
  ) {
    if (!existsSync(join(worktree, ".git")))
      throw new DriveCheckoutUnavailable(primary, worktree, order);
    if (existsSync(driveRecordPath(worktree, order))) return worktree;
  }
  if (
    primary !== main &&
    !existsSync(driveRecordPath(main, order)) &&
    existsSync(driveRecordPath(primary, order))
  )
    return primary;
  return main;
}
export function readDriveRecord(root, id) {
  const file = driveRecordPath(root, id);
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null;
}
const localGit = (root, args, output = {}) =>
  spawnGit(args, {
    cwd: root,
    stdio: "ignore",
    timeout: localReadTimeout,
    ...output,
  });
const ancestry = (root, branch, base) =>
  localGit(root, ["merge-base", "--is-ancestor", branch, base]).status;

const targetGit = (clone, args, output = {}) =>
  localGit(clone, [...HOST_GIT_READ, "--no-replace-objects", ...args], {
    ...output,
    // A partial clone may try to load a missing object even on a read.
    // Disable transport for these local observations.
    env: { ...process.env, GIT_ALLOW_PROTOCOL: "" },
  });

const targetText = (clone, args, input) => {
  const result = targetGit(clone, args, {
    stdio: "pipe",
    encoding: "utf8",
    input,
  });
  if (result.status === 0 && !result.stderr) return result.stdout;
};

/** Locally readable history can rule out the reviewed change if the base
 * never moved or no base commit touched the paths the review changed.
 * Include earlier base commits so a later revert does not hide a touch. */
function partialBaseLacksChange(clone, head, base, activation) {
  const baseTip = targetText(clone, [
    "rev-parse",
    "--verify",
    `${base}^{commit}`,
  ])?.trim();
  if (!baseTip) return false;
  if (baseTip === activation) return true;

  const fork = targetText(clone, ["merge-base", head, baseTip])?.trim();
  if (!fork) return false;
  const reviewed = targetText(clone, [
    "diff-tree",
    "-r",
    "--no-renames",
    "--name-only",
    "-z",
    fork,
    head,
    "--",
  ]);
  const commits = targetText(clone, ["rev-list", `${fork}..${baseTip}`]);
  if (reviewed === undefined || commits === undefined) return false;
  const history = targetText(
    clone,
    [
      "diff-tree",
      "--stdin",
      "-r",
      "-m",
      "--root",
      "--no-commit-id",
      "--no-renames",
      "--name-only",
      "-z",
    ],
    commits,
  );
  if (history === undefined) return false;
  const reviewedPaths = reviewed.split("\0").filter(Boolean);
  const basePaths = new Set(history.split("\0"));
  return (
    reviewedPaths.length > 0 &&
    reviewedPaths.every((path) => !basePaths.has(path))
  );
}

/** Whether the completed target change reached the base. In a partial clone
 * the history can prove ancestry or rule out the change without reading
 * patches. Other partial-clone cases wait for the close. */
function changeInBase({ clone, branch, baseBranch, baseCommit }) {
  const head = `refs/heads/${branch}`;
  const base = `refs/remotes/origin/${baseBranch}`;
  try {
    const status = targetGit(clone, [
      "merge-base",
      "--is-ancestor",
      head,
      base,
    ]).status;
    if (status === 0) return { merged: true };
    if (partialClone(clone))
      return {
        merged: false,
        uncompared: true,
        unread:
          status !== 1 ||
          !partialBaseLacksChange(clone, head, base, baseCommit),
      };
    if (status !== 1) return { merged: false, unread: true };
    const { merged, unread } = mergedChange(clone, head, base);
    return { merged, unread };
  } catch {
    return { merged: false, unread: true };
  }
}

function launchpadPublicationMissing(main, branch) {
  const ref = `refs/remotes/origin/${branch}`;
  const read = localGit(main, ["for-each-ref", "--format=%(refname)", ref], {
    stdio: ["ignore", "pipe", "pipe"],
    encoding: "utf8",
  });
  // Broken refs can produce warnings even when Git exits successfully.
  return (
    read.status === 0 &&
    !read.stderr &&
    !read.stdout.split(/\r?\n/u).includes(ref)
  );
}

function targetPublicationMissing(main, order) {
  const directory = docPath(
    main,
    "control",
    "local/target-publications",
    order,
  );
  try {
    // The control plane starts without a build. Only a store to inspect
    // needs the publication runtime.
    const store = lstatSync(directory, { throwIfNoEntry: false });
    if (!store) return true;
    if (!store.isDirectory()) return false;
    const { WorkerStore } = requireRuntime(
      "../../packages/skeleton/dist/src/worker-store.js",
    );
    const { decodeLog } = requireRuntime(
      fileURLToPath(import.meta.resolve("@dotln/kernel")),
    );
    return !decodeLog(new WorkerStore(directory).read()).some(
      (event) => event.type === "PullRequestOpened",
    );
  } catch {
    // An unreadable publication record cannot establish absence.
    return false;
  }
}
// The order's control record as one revision holds it, or null when that
// revision has no record of the order at all.
function orderEventsAt(main, revision, order) {
  const segment = relative(main, docPath(main, "orders", `${order}.jsonl`));
  const read = spawnGit(["show", `${revision}:${segment}`], {
    cwd: main,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
    timeout: 10000,
  });
  if (read.error) throw read.error;
  if (read.status !== 0) return null;
  return read.stdout
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

// Read only this order's control segment. A revision may hold events for
// other orders that this checkout does not know how to fold.
function passAtRevision(main, revision, order, passed) {
  return (
    orderEventsAt(main, revision, order)?.some(
      (row) =>
        row.type === "FinalReviewCompleted" &&
        row.verdict === "pass" &&
        row.finalReviewId === passed.finalReviewId &&
        row.recordedAt === passed.recordedAt,
    ) ?? false
  );
}

// Whether a release tag's control record for the order holds the current
// activation, read at the tag: a release from before a reactivation does not.
export function releaseHoldsActivation(main, tag, order, activation) {
  return (
    orderEventsAt(main, tag, order)?.some(
      (row) =>
        row.type === "WorkOrderActivated" &&
        row.recordedAt === activation.recordedAt,
    ) ?? false
  );
}

// A batched status read shares observations only for the life of that read.
export function routeFacts(root, state, events = [], context = {}) {
  if (!state.workOrderId) return {};
  try {
    const trees =
      context.trees ??
      resolveOrderWorktrees(root, state.workOrderId, {
        worktrees: (context.worktrees ??= parseWorktrees(root)),
      });
    const drive = readDriveRecord(
      driveRecordRoot(trees, state.workOrderId),
      state.workOrderId,
    );
    // A drive's refusals and counts describe the log it last saw: a transition
    // recorded since, by hand or otherwise, has already moved past them.
    const current = drive?.factsAt === events.length;
    const facts = {
      ...(["needs-fix", "repairing"].includes(state.phase)
        ? { judgmentLevel: stopLevel(root, "judgment-bound") }
        : {}),
      transport: drive?.transport,
      cwd: trees.cwd,
      launchpad: trees.launchpad,
      ...(current
        ? {
            incomplete: drive.incomplete,
            refused: drive.refused,
            exhausted: drive.exhausted,
            ...(drive.awaitingClose
              ? { awaitingClose: drive.awaitingClose }
              : {}),
          }
        : {}),
      // An order never driven has no operator attention to wait on: a drive
      // starts past its history, so status must not report a stop it ignores.
      attentionSince: drive?.attentionSince ?? events.length,
      worker: drive?.worker?.addressable
        ? {
            id: drive.worker.id,
            role: drive.worker.role,
            action: drive.worker.action,
            addressable: true,
          }
        : null,
    };
    // The canonical projection exposes only a disposition bit from the
    // failure's record, read by the path and the digest its completion
    // bound; the router never receives a report's prose or another actor's
    // case. The record is the failure source's own: a retraction that
    // returned the order to repair is no judgment, so an earlier cycle's
    // record never speaks for it. A record whose bytes changed since its
    // completion is evidence nobody validated, and the route says so.
    if (state.phase === "needs-fix") {
      const failure = events.findLast(
        (row) =>
          ["VerificationCompleted", "FinalReviewCompleted"].includes(
            row.type,
          ) &&
          row.verdict === "fail" &&
          (row.verificationId ?? row.finalReviewId) === state.failureSourceId,
      );
      if (failure?.resultPath && failure.resultHash)
        facts.operatorFinding = readAcceptedPhaseResult(
          root,
          failure,
          docPath(
            root,
            failure.verificationId ? "verifications" : "finalReviews",
            state.workOrderId,
          ),
        ).findings.some((row) => row.route === "operator");
      // A failure that bound a report and no record was recorded before a
      // judgment ended with a record. No command reads a report, so whether
      // one of its findings is the operator's is unread, and the route stops
      // for the operator where it would dispatch a repair over that finding.
      else if (failure?.reportPath && failure.reportHash)
        facts.unreadFailure = {
          id: failure.verificationId ?? failure.finalReviewId,
          report: failure.reportPath,
        };
    }
    if (state.phase !== "closed") {
      if (!trees.present)
        facts.refused =
          "The selected order has no registered worktree; restore its worktree before driving. Main cannot select its phase implicitly.";
      return facts;
    }
    const receipt = docPath(
      trees.main,
      "control",
      `local/retained/${state.workOrderId}/release-close.json`,
    );
    const close = existsSync(receipt)
      ? JSON.parse(readFileSync(receipt, "utf8"))
      : null;
    const releaseCache = (context.releases ??= new Map());
    if (!releaseCache.has(trees.main))
      releaseCache.set(trees.main, localReleaseRecords(trees.main));
    // A reactivated order inherits the receipt and the release that closed an
    // earlier activation; only a close of this activation reads as released.
    const activations = events.filter(
      (row) => row.type === "WorkOrderActivated",
    );
    const activation = activations.at(-1);
    const reactivated = activations.length > 1;
    const thisActivation = (recordedAt) =>
      !reactivated ||
      (typeof recordedAt === "string" && recordedAt === activation.recordedAt);
    // The record holds its own attempt and the eight before it, and the
    // archives it names hold every earlier one, read as the close reads
    // them. A later attempt, a dry run or one stopped in its prerequisites,
    // rewrites the record without undoing what an earlier one did, so what
    // a real attempt of this activation recorded stands however many
    // attempts followed it: the branch it deleted, the target it removed,
    // the close it settled. An archive that cannot be read gives nothing,
    // so the order then routes to the close, which names the archive.
    const list = (value) => (Array.isArray(value) ? value : []);
    const attempts = (
      close
        ? [
            close,
            ...list(close.previousAttempts),
            ...(close.retainedHistoryAttempt
              ? [close.retainedHistoryAttempt]
              : []),
            ...archivedCloseAttempts(
              trees.main,
              state.workOrderId,
              list(close.archivedAttempts),
            ).attempts,
          ]
        : []
    ).filter(
      (attempt) =>
        attempt?.workOrderId === state.workOrderId &&
        attempt.dryRun !== true &&
        thisActivation(attempt.activation?.recordedAt),
    );
    const noRelease = (attempt) =>
      attempt.publication?.outcome === "no-release";
    // A target that declares a release policy: the launchpad publishes
    // nothing for the order and the target's own outcome says whether its
    // tag and Release stand. Prepared is not published. The row is read by
    // the target's block, since a refusal after the target published
    // rewrites the launchpad's own outcome.
    const declared = (attempt) =>
      Boolean(state.repositoryId) &&
      attempt.publication?.target?.policy === "declared" &&
      attempt.publication.target.repositoryId === state.repositoryId;
    const closing = attempts.filter(
      (attempt) => noRelease(attempt) || declared(attempt),
    );
    const targetRemoved = closing.some(
      (attempt) => attempt.targetCleanup?.outcome === "removed",
    );
    const branchDeleted = closing.some(
      (attempt) => attempt.cleanup?.branch?.outcome === "deleted",
    );
    const settledClose = closing.some(
      (attempt) =>
        attempt.cleanup?.outcome === "clean" &&
        (noRelease(attempt) ||
          ["published", "current"].includes(
            attempt.publication.target.outcome,
          )),
    );
    facts.released =
      releaseCache
        .get(trees.main)
        .some(
          (row) =>
            row.workOrders.includes(state.workOrderId) &&
            (!reactivated ||
              releaseHoldsActivation(
                trees.main,
                row.name,
                state.workOrderId,
                activation,
              )),
        ) ||
      (settledClose && (!state.repositoryId || targetRemoved));
    if (facts.released) return facts;
    const branch = `wo-${state.workOrderId.slice(3)}`;
    // Ancestry alone is true of a branch with no commits, so, as close does, ask
    // whether the order's pass reached the base too. Its report is no use for
    // this, since a target order moves that into the target.
    const passed = events.findLast(
      (row) => row.type === "FinalReviewCompleted" && row.verdict === "pass",
    );
    const head = `refs/heads/${branch}`;
    const attempt = drive?.attempts?.at(-1);
    // An attended commit settles the completed review's refusal without
    // appending an event. Keep the original refusal on the drive's attempt.
    if (
      facts.refused &&
      passed &&
      attempt?.action === "final-review" &&
      attempt.completed === true &&
      attempt.phaseAfter === "closed" &&
      facts.refused ===
        refusalWithReason(attempt.refused, attempt.refusedReason) &&
      passAtRevision(trees.main, head, state.workOrderId, passed)
    )
      delete facts.refused;
    const launchpadAncestry = ancestry(
      trees.main,
      head,
      "refs/remotes/origin/main",
    );
    // Without the order's pass in hand there is nothing to find at the base:
    // a closed order always has one, so a read with no events is not merged.
    facts.merged =
      (launchpadAncestry === 0 &&
        passed !== undefined &&
        passAtRevision(trees.main, "origin/main", state.workOrderId, passed)) ||
      // A close that deleted the branch found it merged: what it left
      // undone is its own to finish, never a merge to wait for.
      branchDeleted;
    // Close judges the remote base and moves the local one afterward, so a
    // merge counts only once it is in the clone's remote-tracking branch, and
    // a target branch still at its base has nothing to merge.
    // As the close reads it: the branch itself, one commit of the same
    // patch (a squash) or its commits replayed (a rebase).
    const target = state.repositoryId && !targetRemoved ? trees.target : null;
    const inBase = target ? changeInBase(target) : { merged: false };
    const activationAncestry =
      target?.baseCommit && !inBase.unread
        ? targetGit(target.clone, [
            "merge-base",
            "--is-ancestor",
            `refs/heads/${target.branch}`,
            target.baseCommit,
          ]).status
        : null;
    facts.targetMerged =
      !state.repositoryId ||
      targetRemoved ||
      Boolean(inBase.merged && activationAncestry !== 0);
    if (inBase.uncompared) facts.targetUncompared = true;
    // A records-only child can advance the branch after a review at its base.
    const reviewedTarget = passed?.targetSubject;
    if (
      !orderMerged(state, facts) &&
      localGit(trees.main, ["remote", "get-url", "origin"]).status === 0
    ) {
      const unpublished = [];
      if (
        launchpadAncestry === 1 &&
        !facts.merged &&
        launchpadPublicationMissing(trees.main, branch)
      )
        unpublished.push({ branch });
      if (
        target &&
        activationAncestry === 1 &&
        (!reviewedTarget ||
          reviewedTarget.commit !== reviewedTarget.baseCommit) &&
        !inBase.merged &&
        !inBase.unread &&
        targetPublicationMissing(trees.main, state.workOrderId)
      )
        unpublished.push({ branch: target.branch, target: true });
      if (unpublished.length) facts.unpublished = unpublished;
    }
    if (facts.merged) facts.cwd = facts.launchpad = trees.main;
    return facts;
  } catch (error) {
    return { unavailable: `Route observation unavailable: ${error.message}` };
  }
}

// Status stays a local read. A drive of a closed order fetches first, because a
// hosted merge reaches neither clone by itself and release close would fetch
// them anyway. It fetches as close does, through a host lane, so a clone's own
// transport configuration never runs. That lane starts empty, so a commit the
// clone already holds is named without fetching it. A failed fetch leaves the
// earlier read, not merged yet, and is returned so the stop can name it.
const LOOKUP_TIMEOUT_MS = REMOTE_READ_TIMEOUT_MS;
// A new tip brings whole history into that empty lane. The drive cannot be
// cancelled while it waits, so this stays a bounded minutes, not an open wait.
const HISTORY_TIMEOUT_MS = 300000;
export function fetchMergedBases(root, order) {
  const trees = resolveOrderWorktrees(root, order);
  const failed = [];
  const fetch = (label, cwd, branch) => {
    try {
      const url = runGit(cwd, [
        ...HOST_GIT_READ,
        "remote",
        "get-url",
        "origin",
      ]);
      const tip = remoteBranchCommit(url, branch, {
        timeoutMs: LOOKUP_TIMEOUT_MS,
      });
      if (!tip) throw new Error(`the remote has no ${branch}`);
      const held =
        spawnGit([...HOST_GIT_READ, "cat-file", "-e", `${tip}^{commit}`], {
          cwd,
          stdio: "ignore",
        }).status === 0;
      const commit = held
        ? tip
        : fetchRemoteBranch(cwd, url, branch, {
            timeoutMs: HISTORY_TIMEOUT_MS,
          });
      runGit(cwd, [
        ...HOST_GIT_READ,
        "update-ref",
        `refs/remotes/origin/${branch}`,
        commit,
      ]);
    } catch (error) {
      failed.push({ label, cause: error.message });
    }
  };
  fetch("launchpad", trees.main, "main");
  if (trees.target)
    fetch("target", trees.target.clone, trees.target.baseBranch);
  return failed;
}
