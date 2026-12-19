#!/usr/bin/env node
import { partialClone } from "./lib/merged-change.mjs";
import { markdownMarkerBlocks } from "./lib/markdown-links.mjs";
import { pathToFileURL } from "node:url";
import {
  capturePendingReceipts,
  readPendingReceipts,
} from "./lib/siblings.mjs";
import { refreshHarnessRuntime } from "./lib/harness-runtime.mjs";
import { isKitRoot } from "../packages/skeleton/src/runtime-inputs.mjs";
import { timeLimit } from "../packages/skeleton/src/time-limits.mjs";
import { checksPath } from "./lib/gate-evidence.mjs";
import {
  CONFIG_FILENAME,
  TOOL_ROOT,
  docPath,
  findLaunchpad,
  loadConfig,
  recordsStayInInstance,
} from "./lib/config.mjs";
import {
  appendFileSync,
  chmodSync,
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmdirSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";

import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  absoluteBodyLinks,
  assertGitHubBodyProfile,
  assertPullRequestBodyShape,
  criterionRecordRefusal,
  criterionRecordsApply,
  expectedCriterionRecordLines,
  withTemporaryBody,
} from "./lib/github-body.mjs";
import {
  parseReleaseNotes,
  releaseNotesPathFor,
  targetReleaseNotesSource,
} from "./lib/release-notes.mjs";
import {
  ensureGh,
  fetchIntoCheckout,
  executeGh,
  parseGitHubTarget,
  publishedPullRequest,
  pushUrl,
  resolveGitHubPushTarget,
  HOST_GIT_READ,
} from "./lib/github-repository.mjs";
import {
  gitlinkPaths,
  ensureClean,
  shellQuote,
  mainWorktree,
  parseWorktrees,
  removeMergedBranch,
  releaseCloseCommand,
  runGit,
  runGitPathList,
  spawnGit,
  gitTreeEntry,
} from "./lib/git.mjs";
import {
  containedRegularFile,
  describeIgnoredMaterial,
  workOrderAuthorityPath,
  isMainModule,
} from "./lib/paths.mjs";
import { statusProjection, refreshControlProjection } from "./resume.mjs";
import {
  carryPendingOverrides,
  pendingOverridesPath,
} from "./lib/pending-overrides.mjs";
import { readControl } from "./lib/control-store.mjs";
import { constellation, prepareBeaconDisposal } from "./lib/beacons.mjs";
import {
  journalLane,
  recordWorktreeRemoval,
  restoreOwnedDirectoryWrites,
  retainWorktreeJournals,
} from "./lib/worktree-removal.mjs";
import {
  advisePublicationAtStart,
  checkPublicationSignoff,
} from "./lib/contributions.mjs";
import {
  reviewedProductGate,
  reviewedLaunchpadIdentity,
  productGateBody,
} from "./lib/release-records.mjs";
import {
  inventoryMaterial,
  parseMaterialFlags,
  removeScratchRepositories,
} from "./lib/worktree-material.mjs";
import { scratchMaterial } from "./lib/intake-reconciliation.mjs";
import { parseRepositoryDeclaration } from "./lib/work-order-repository.mjs";
import {
  publishCommand,
  publicationBranch,
  publicationTitle,
  orderCommand,
} from "./lib/publish-command.mjs";
import { takeConfirmTerms } from "./lib/confirm-terms.mjs";
import { umbrellaRecord } from "./lib/dependencies.mjs";
import {
  recordRepositoryClone,
  recordTargetWorktree,
  forgetTargetWorktree,
  targetStartLocation,
  resolveTargetStartBase,
  targetStartPlan,
  physicalDirectory,
  readTargetStart,
  recordTargetStart,
  forgetTargetStart,
  launchpadInvocation,
  orderHostRules,
  removeOrderHostRules,
  targetWorktreeForOrder,
  registeredOrder,
  directoryIdentity,
  writeOrderHostRules,
  validateOrderHostRules,
} from "./lib/target-worktrees.mjs";
import {
  blockerClassOf,
  closeBlocker,
  isRemovalChild,
  withBlockerClass,
} from "./lib/release-steps.mjs";

// What a finish or settle spends on each part of release close's
// worktree-removal step. The parts never nest, and the total is printed once
// as `Removal timings:` for the close record's step children.
const removalTimings = {};
const timed = (name, operation) => {
  if (!isRemovalChild(name)) throw new Error(`Unknown removal part: ${name}`);
  const started = performance.now();
  try {
    return operation();
  } finally {
    removalTimings[name] =
      (removalTimings[name] ?? 0) + performance.now() - started;
  }
};

/** The order's reviewed release notes at HEAD: present, a contained regular
 * file, parsed as the five-section edition and laid out for the forge. */
const requireReleaseNotes = (subject, workOrderId) => {
  const releaseNotesPath = releaseNotesPathFor(workOrderId, subject);
  const releaseNotesFile = resolve(subject, releaseNotesPath);
  if (!existsSync(releaseNotesFile))
    throw new Error(`${releaseNotesPath}: release-notes file is missing`);
  if (!lstatSync(releaseNotesFile).isFile())
    throw new Error(
      `${releaseNotesPath}: release-notes path is not a regular file`,
    );
  if (
    !realpathSync(releaseNotesFile).startsWith(`${realpathSync(subject)}${sep}`)
  )
    throw new Error(
      `${releaseNotesPath}: release-notes file escapes its repository`,
    );
  const releaseNotes = readTrackedTextAtHead(
    subject,
    releaseNotesPath,
    releaseNotesPath,
  );
  parseReleaseNotes(releaseNotes, releaseNotesPath);
  assertGitHubBodyProfile(releaseNotes, releaseNotesPath);
  return releaseNotes;
};
// Scratch repositories leave once every preserved byte is proven and just
// before the worktree itself; each removal is printed as it lands, with its
// head commit and whether a remote held it, for the close record.
const removeScratch = (path, receipt) => {
  removeScratchRepositories(path, scratchMaterial(receipt), {
    prepare: (directory) => restoreOwnedDirectoryWrites(directory),
    onRemoved: (row) =>
      process.stdout.write(`Scratch removal: ${JSON.stringify(row)}\n`),
  });
};
// Git removes a worktree whose index holds a submodule only with --force,
// which would discard the submodule's unpushed commits. Refuse before any
// scratch repository leaves, so that "source retained" is the whole truth.
const refuseSubmoduleWorktree = (subject) => {
  const submodules = gitlinkPaths(
    runGitPathList(subject, ["ls-files", "-z", "--stage"]),
  );
  if (submodules.length)
    throw new Error(
      `Worktree holds a submodule (${submodules.join(", ")}); Git removes it only with --force, which would discard its unpushed commits; source retained. Push the submodule's commits, then remove this worktree from an operator terminal with git worktree remove --force ${shellQuote(subject)} and retry`,
    );
};

const toolRoot = findLaunchpad();
/** A committed text file's bytes at HEAD, refused unless HEAD tracks the path
 * as a regular or executable file. Exported for the below-floor Git cases. */
export const readTrackedTextAtHead = (root, path, displayPath) => {
  let entry = null;
  try {
    entry = gitTreeEntry(root, "HEAD", path, HOST_GIT_READ);
  } catch {
    // A Git that cannot read the entry reports the same refusal as an
    // untracked path: neither is a committed file this command may read.
  }
  if (
    !entry ||
    entry.type !== "blob" ||
    !["100644", "100755"].includes(entry.mode)
  )
    throw new Error(`${displayPath}: file is not tracked as a regular file`);
  const object = entry.object;
  const blob = spawnGit([
    "-C",
    root,
    ...HOST_GIT_READ,
    "cat-file",
    "blob",
    object,
  ]);
  if (blob.status !== 0)
    throw new Error(`${displayPath}: committed file cannot be read`);
  try {
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
      blob.stdout,
    );
  } catch {
    throw new Error(`${displayPath}: committed file is not valid UTF-8`);
  }
};
// Every blocker is reported at once with its lane and that lane's remedy, so
// clearing N entries costs one run, not N. Only disposable material may leave;
// a scratch repository is disposable and was removed by the reconciliation.
const ensureNoIgnoredMaterial = (
  path,
  receipt = { files: [], nestedRepositories: [] },
) => {
  const reconciled = new Set([
    ...receipt.files.map((row) => row.source),
    ...(receipt.nestedRepositories ?? []).map((row) => `${row.source}/`),
  ]);
  // The unchanged gate store still owns its canonical cache when an instance
  // moves the control root. Only its index and addressed history are derived;
  // other ignored files retain the ordinary preservation/refusal rule.
  const gateIndex = relative(path, checksPath(path));
  const gateHistory = `${dirname(gateIndex)}/check-history/`;
  const gateCache = (entry) =>
    entry.kind === "file" &&
    containedRegularFile(join(path, entry.path), path) &&
    (entry.path === gateIndex ||
      (entry.path.startsWith(gateHistory) &&
        /^(?:[a-f0-9]{40}|[a-f0-9]{64}|legacy)\.json$/u.test(
          entry.path.slice(gateHistory.length),
        )));
  const blockers = runGitPathList(path, [
    "ls-files",
    "-z",
    "--others",
    "--ignored",
    "--exclude-standard",
  ])
    .filter((candidate) => !reconciled.has(candidate))
    .map((candidate) => describeIgnoredMaterial(path, candidate))
    .filter((entry) => !entry.disposable && !gateCache(entry));
  if (blockers.length > 0)
    throw closeBlocker(
      "undeclared-ignored-material",
      `worktree contains ignored material and will not be removed (${blockers.length} ${blockers.length === 1 ? "entry" : "entries"}; only scratch repositories are removed):\n${blockers
        .map(
          (entry) =>
            `  ${entry.path}: ${entry.classification}; ${entry.remedy}`,
        )
        .join("\n")}`,
    );
};
// An inventoried nested repository is never dirt in a worktree about to go: a
// scratch one leaves with a record and a preserved one is byte-proven before
// removal. Main keeps every repository it holds, so only its protected intake
// units are excused there.
const ensureMaterialClean = (root, material, { leaving = true } = {}) => {
  const protectedUnits = new Set(
    material
      .filter(
        (row) =>
          leaving || (row.lane === "intake" && row.disposition === "preserve"),
      )
      .map((row) => `${row.path}/`),
  );
  // Every refusal here is a dirty tree, whichever pass of the finish asks.
  if (!protectedUnits.size)
    return withBlockerClass("not-clean", () => ensureClean(root));
  const tracked = runGit(root, [
    "status",
    "--porcelain",
    "--untracked-files=no",
  ]);
  const untracked = runGitPathList(root, [
    "ls-files",
    "-z",
    "--others",
    "--exclude-standard",
  ]).filter((path) => !protectedUnits.has(path));
  if (tracked || untracked.length)
    throw closeBlocker(
      "not-clean",
      `working tree is not clean: ${root} (${tracked.split("\n")[0] || untracked[0]})`,
    );
};
const removePreservedWorktree = (
  mainPath,
  subject,
  material,
  reconciliation,
) => {
  // Git sees a re-included intake repository, and any preserved repository no
  // ignore rule covers, as untracked. Only these byte-proven units may require
  // --force: each was archived and verified just before this call, and every
  // scratch repository has already left. Writer/gate and dirt checks still
  // hold under the reservation lock.
  const units = new Set(
    material
      .filter((row) => row.disposition === "preserve")
      .map((row) => `${row.path}/`),
  );
  const untracked = runGitPathList(subject, [
    "ls-files",
    "-z",
    "--others",
    "--exclude-standard",
  ]);
  if (untracked.some((path) => !units.has(path)))
    throw closeBlocker(
      "preservation-refused",
      "Unpreserved untracked material; source retained",
    );
  withBlockerClass("preservation-refused", () =>
    refuseSubmoduleWorktree(subject),
  );
  const receipt = timed("preservation", () =>
    withBlockerClass("preservation-refused", () =>
      recordWorktreeRemoval(mainPath, subject, reconciliation),
    ),
  );
  process.stdout.write(
    `Worktree removal proof: ${JSON.stringify({ subject, receipt })}\n`,
  );
  const restoreWrites = restoreOwnedDirectoryWrites(subject);
  try {
    timed("git-worktree-remove", () =>
      runGit(mainPath, [
        "worktree",
        "remove",
        ...(untracked.length ? ["--force"] : []),
        subject,
      ]),
    );
    if (existsSync(subject))
      throw new Error(`Subject directory remains: ${subject}`);
  } catch (error) {
    // Git can unregister a worktree before its filesystem removal fails.
    // The release helper recovers it under the retained proof in this run or
    // a retry. Do not report removal or delete the branch here.
    restoreWrites();
    throw error;
  }
};
// A closing worktree's session journals, states and gate index move into
// main's retained lane after every other removal check and just before the
// worktree goes. Each outcome prints one line that the release close copies
// onto the worktree's cleanup row; a failed move keeps the worktree.
const retainJournals = (
  mainPath,
  subject,
  workOrderId,
  { dryRun = false } = {},
) => {
  let result;
  subject = realpathSync(subject);
  try {
    result = retainWorktreeJournals(mainPath, subject, workOrderId, {
      dryRun,
    });
  } catch (error) {
    process.stdout.write(
      `Journal retention: ${JSON.stringify({ subject, lane: journalLane(mainPath, workOrderId), outcome: "failed", error: error.message })}\n`,
    );
    throw error;
  }
  process.stdout.write(
    `Journal retention: ${JSON.stringify({ subject, ...result })}\n`,
  );
  return result;
};
// Derived worktrees: measurement siblings and temporary subjects that name the
// closing order (WO-044). A detached derivative that is clean and idle has its
// non-disposable control and intake material preserved like the subject's and
// is then removed; a missing directory is pruned; anything else is reported
// with its blocker and the exact command. Only scratch repositories are
// removed; other ignored bytes stay.
const derivedWorktree = (path, suffix) =>
  path
    .split(sep)
    .some((part) =>
      new RegExp(`(?:^|[^0-9a-z])wo${suffix}(?![0-9])`, "i").test(part),
    );
const reconcileDerivedWorktrees = (
  mainPath,
  workOrderId,
  {
    dryRun,
    listMaterial = false,
    reconcileWorktreeMaterial,
    renderIntakeReconciliation,
    verifyPreservedMaterial,
    activeGateRuns,
    withWriterReservationLock,
    writerTeardownBlocker,
    overrides = [],
    overrideWorktree = null,
  },
) => {
  const suffix = workOrderId.slice(workOrderId.indexOf("-") + 1);
  const lines = [];
  // A kept derivative's blocker class, assigned where its refusal is raised,
  // goes on a line of its own after the kept line, where release close reads
  // it for that worktree's blocker.
  const keep = (path, line, blockerClass) =>
    lines.push(
      line,
      `Derived worktree blocker: ${JSON.stringify({ path, class: blockerClassOf(blockerClass) })}`,
    );
  let pruned = false;
  for (const item of parseWorktrees(mainPath)) {
    if (typeof item.worktree !== "string") continue;
    const path = resolve(item.worktree);
    if (path === mainPath || !derivedWorktree(path, suffix)) continue;
    if (!existsSync(path) || item.prunable) {
      if (!dryRun && !pruned) {
        runGit(mainPath, ["worktree", "prune"]);
        pruned = true;
      }
      lines.push(
        `Derived worktree ${path}: ${dryRun ? "would prune" : "pruned"} (directory missing)`,
      );
      continue;
    }
    if (item.detached !== true) {
      lines.push(
        `Derived worktree ${path}: kept (checked out on ${String(item.branch ?? "a branch").replace(/^refs\/heads\//, "")}, not a detached derivative)`,
      );
      continue;
    }
    // Each refusal with its class; the first one's class is the worktree's.
    const blockers = [];
    const block = (reason, blockerClass) =>
      blockers.push({ reason, blockerClass });
    const writerBlocker = writerTeardownBlocker(path);
    if (writerBlocker) block(writerBlocker, "writer-held");
    let material;
    try {
      material = withBlockerClass("preservation-refused", () =>
        inventoryMaterial(path, { overrides, overrideWorktree }),
      );
    } catch (error) {
      keep(
        path,
        `Derived worktree ${path}: kept (${error.message})`,
        error.blockerClass,
      );
      continue;
    }
    try {
      ensureMaterialClean(path, material);
    } catch {
      block("uncommitted changes", "not-clean");
    }
    if (activeGateRuns(path).length > 0) block("active gate run", "other");
    let receipt = null;
    if (!blockers.length)
      try {
        receipt = withBlockerClass("preservation-refused", () =>
          reconcileWorktreeMaterial(path, mainPath, workOrderId, {
            dryRun: true,
            material,
          }),
        );
        ensureNoIgnoredMaterial(path, receipt);
      } catch (error) {
        block(error.message, error.blockerClass);
      }
    if (blockers.length) {
      // Dirt is the operator's to settle: nothing here commits, stashes or
      // discards their changes.
      const reasons = blockers.map((row) => row.reason);
      const operator = reasons.includes("uncommitted changes")
        ? `operator: commit, stash or discard the changes in ${shellQuote(path)} from an operator terminal, then `
        : "";
      keep(
        path,
        `Derived worktree ${path}: kept (${reasons.join("; ")}); ${operator}retry with node ${shellQuote(join(mainPath, "scripts/worktree.mjs"))} settle ${workOrderId}`,
        blockers[0].blockerClass,
      );
      continue;
    }
    if (!dryRun) {
      try {
        // The same classes and timed parts as the order's own worktree in
        // finish, so a derivative's removal is attributed like it.
        withWriterReservationLock(path, () => {
          const writer = writerTeardownBlocker(path);
          if (writer) throw closeBlocker("writer-held", writer);
          // Inventoried again under the lock, so a repository that appeared
          // since the preview is removed with a record, never silently.
          const locked = withBlockerClass("preservation-refused", () =>
            inventoryMaterial(path, {
              overrides,
              overrideWorktree,
            }),
          );
          ensureMaterialClean(path, locked);
          if (activeGateRuns(path).length) throw new Error("active gate run");
          const preserved = timed("preservation", () =>
            withBlockerClass("preservation-refused", () =>
              reconcileWorktreeMaterial(path, mainPath, workOrderId, {
                material: locked,
              }),
            ),
          );
          process.stdout.write(
            renderIntakeReconciliation(preserved, { listMaterial }),
          );
          ensureNoIgnoredMaterial(path, preserved);
          timed("preservation", () =>
            withBlockerClass("preservation-refused", () => {
              verifyPreservedMaterial(path, mainPath, preserved);
              refuseSubmoduleWorktree(path);
              removeScratch(path, preserved);
            }),
          );
          timed("journal-retention", () =>
            withBlockerClass("preservation-refused", () =>
              retainJournals(mainPath, path, workOrderId),
            ),
          );
          const restoreBeaconPermissions = prepareBeaconDisposal(path);
          try {
            removePreservedWorktree(mainPath, path, locked, preserved);
          } catch (error) {
            restoreBeaconPermissions();
            throw error;
          }
        });
      } catch (error) {
        keep(
          path,
          `Derived worktree ${path}: kept (${error.message})`,
          error.blockerClass,
        );
        continue;
      }
    } else
      try {
        withBlockerClass("preservation-refused", () =>
          retainJournals(mainPath, path, workOrderId, { dryRun: true }),
        );
      } catch (error) {
        // The preview printed the failed retention line; the close would
        // keep this worktree, so the preview does too.
        keep(
          path,
          `Derived worktree ${path}: kept (${error.message})`,
          error.blockerClass,
        );
        continue;
      }
    lines.push(
      `Derived worktree ${path}: ${dryRun ? "would remove" : "removed"} (detached, clean, idle; ${receipt.files.length} preserved files, disposable material only)`,
    );
  }
  return lines;
};
// The private local-terms list is ignored by Git, so a new worktree starts
// without one. The main checkout's list is carried into the order worktree
// when it has one; otherwise the session registers its own.
const carryLocalTerms = (mainPath, target) => {
  const source = docPath(mainPath, "control", "local/terms.txt");
  const destination = docPath(target, "control", "local/terms.txt");
  if (existsSync(destination)) return;
  if (!existsSync(source) || !lstatSync(source).isFile()) {
    process.stdout.write(
      `No local-terms list at ${mainPath}; register ${relative(target, destination)} in the new worktree before its first outward check.\n`,
    );
    return;
  }
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(source, destination);
  process.stdout.write(`Carried the local-terms list into ${target}.\n`);
};
// A refusal the host's sandbox or file permissions raise, in a thrown error
// or in a child command's reported output.
const hostDenial = (error) =>
  /\b(?:EPERM|EACCES)\b|operation not permitted|permission denied/iu.test(
    `${error?.code ?? ""} ${error?.message ?? error}`,
  );

// Before a start creates anything, the host must admit its writes where the
// worktree will stand: an exclusive directory there is made and removed. A
// sandbox or permission refusal stops the start with nothing created.
const admitStartWrites = (target) => {
  try {
    mkdirSync(target);
  } catch (error) {
    if (!hostDenial(error)) throw error;
    throw new Error(
      `worktree start: the host does not admit writes at ${target} (${error.code ?? error.message}); nothing was created. Grant this one command write approval for ${dirname(target)} through the host's permission flow and rerun it.`,
    );
  }
  rmdirSync(target);
};

// The records a self start moves out of main into its new worktree: pending
// sibling receipts and pending post-close override records. A denied start
// writes back any it moved before removing the worktree that holds them.
const startCarriedRecords = (mainPath, siblingReceipts) => {
  const lane = pendingOverridesPath(mainPath);
  const overrides = existsSync(join(mainPath, lane))
    ? readdirSync(join(mainPath, lane))
        .filter((name) => /^WO-\d{3}-[0-9a-f-]{36}\.json$/u.test(name))
        .map((name) => `${lane}/${name}`)
    : [];
  return [...siblingReceipts.map((row) => row.path), ...overrides].flatMap(
    (path) => {
      const file = join(mainPath, path);
      return lstatSync(file, { throwIfNoEntry: false })?.isFile()
        ? [{ path, bytes: readFileSync(file) }]
        : [];
    },
  );
};

/**
 * The host denied a step after this start created a worktree: restore the
 * records it carried out of main, remove each worktree and branch this run
 * created, and record the denial in main's ignored lane, so nothing the start
 * made is left behind for the operator. Every step is attempted on its own
 * and none can replace the denial: a step that fails is named in the result.
 * A worktree is kept when a record it carried could not be put back, since
 * removing it would lose that record.
 */
const undoDeniedStart = (
  mainPath,
  { worktrees, workOrderId, carried, cause },
) => {
  const failures = [];
  const failed = (step, error) =>
    failures.push(`${step}: ${String(error?.code ?? error?.message ?? error)}`);
  const restored = [];
  let recordsSafe = true;
  for (const { path, bytes } of carried) {
    try {
      const file = join(mainPath, path);
      if (existsSync(file)) continue;
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, bytes, { flag: "wx", mode: 0o600 });
      restored.push(path);
    } catch (error) {
      recordsSafe = false;
      failed(`restoring ${path}`, error);
    }
  }
  const attempt = (root, args) => {
    try {
      runGit(root, args);
    } catch (error) {
      failed(`git ${args.slice(0, 2).join(" ")}`, error);
    }
  };
  // This start made the tree, so its directories take back the owner's write
  // permission a denied step left them without before Git removes them.
  const writable = (path) => {
    const info = lstatSync(path, { throwIfNoEntry: false });
    if (!info?.isDirectory()) return;
    try {
      chmodSync(path, info.mode | 0o700);
    } catch {
      // Git's removal below names what this left.
      return;
    }
    for (const name of readdirSync(path)) writable(join(path, name));
  };
  const outcomes = worktrees.map(
    ({ root, worktree, branch, createdBranch }) => {
      if (recordsSafe) {
        try {
          writable(worktree);
        } catch (error) {
          failed(`restoring write permission in ${worktree}`, error);
        }
        // A worktree whose add was itself denied may not exist to remove.
        if (existsSync(worktree))
          attempt(root, ["worktree", "remove", "--force", worktree]);
        attempt(root, ["worktree", "prune"]);
        try {
          if (
            createdBranch &&
            runGit(root, ["branch", "--list", branch]) !== ""
          )
            attempt(root, ["branch", "-D", branch]);
        } catch (error) {
          failed(`listing ${branch}`, error);
        }
      } else
        failures.push(
          `kept ${worktree}: a record it carried is not back in main`,
        );
      let removed = { worktree: false, branch: false };
      try {
        removed = {
          worktree:
            !existsSync(worktree) &&
            !parseWorktrees(root).some((row) => row.worktree === worktree),
          branch:
            !createdBranch || runGit(root, ["branch", "--list", branch]) === "",
        };
      } catch (error) {
        failed(`inspecting ${worktree}`, error);
      }
      return { worktree, branch, removed, kept: !recordsSafe };
    },
  );
  let lane = null;
  let recorded = true;
  try {
    lane = docPath(mainPath, "control", "local/worktree-start-denials.jsonl");
    mkdirSync(dirname(lane), { recursive: true, mode: 0o700 });
    appendFileSync(
      lane,
      `${JSON.stringify({
        at: new Date().toISOString(),
        workOrderId,
        worktree: outcomes[0]?.worktree ?? null,
        branch: outcomes[0]?.branch ?? null,
        removed: outcomes[0]?.removed ?? null,
        worktrees: outcomes,
        cause: String(cause).replace(/\s+/gu, " ").trim().slice(0, 600),
        restored,
        failures,
      })}\n`,
      { mode: 0o600 },
    );
  } catch (error) {
    recorded = false;
    failed("recording the denial", error);
  }
  return { outcomes, restored, lane, recorded, failures };
};

/** The refusal a denied start prints: what the host denied, what was undone,
 * what was not, where it is recorded and the grant to request. */
const deniedStartMessage = (mainPath, place, error, undone) => {
  const kept = undone.outcomes.filter((outcome) => outcome.kept);
  const left = undone.outcomes
    .filter((outcome) => !outcome.kept)
    .flatMap(({ worktree, branch, removed }) => [
      ...(removed.worktree ? [] : [`the worktree ${worktree}`]),
      ...(removed.branch ? [] : [`the branch ${branch}`]),
    ]);
  const plural = undone.outcomes.length > 1;
  return [
    `worktree start: the host denied a step after ${place} was created (${error.message}).`,
    ...(kept.length
      ? [
          `${kept.map(({ worktree }) => worktree).join(" and ")} ${kept.length > 1 ? "are" : "is"} kept because a record it carried could not be put back in main; move that record back to main, then remove the worktree and its branch before retrying.`,
        ]
      : []),
    left.length
      ? `Removing ${left.join(" and ")} failed; remove ${left.length > 1 ? "them" : "it"} before retrying.`
      : kept.length
        ? null
        : plural
          ? "The worktrees and their branches are removed."
          : "The worktree and its branch are removed.",
    ...(undone.restored.length
      ? [
          `${undone.restored.length} carried record${undone.restored.length > 1 ? "s are" : " is"} back in main.`,
        ]
      : []),
    ...(undone.failures.length
      ? [`Not undone: ${undone.failures.join("; ")}.`]
      : []),
    undone.recorded
      ? `The denial is recorded in ${relative(mainPath, undone.lane)}.`
      : "The denial could not be recorded.",
    "Grant this command the host's write approval and rerun it.",
  ]
    .filter(Boolean)
    .join(" ");
};

const carrySiblingReceipts = async (mainPath, target, pending) => {
  if (!pending.length) return;
  const { carryPendingReceipts } = await import("./siblings.mjs");
  const carried = carryPendingReceipts(mainPath, target, pending);
  process.stdout.write(`Carried sibling receipts: ${carried.join(", ")}.\n`);
};

// A registry failure preserves the new worktree. The printed recovery invokes
// the same finish sequence with the branch, base and authority bound to the
// initial creation, rather than creating a second branch or discarding files.
export async function completeSelfStart(
  mainPath,
  target,
  branch,
  base,
  workOrderId,
  workOrderPath,
  authorityHash,
  siblingReceipts,
) {
  physicalDirectory(mainPath);
  if (
    runGit(mainPath, ["rev-parse", "--show-toplevel"]) !== mainPath ||
    mainWorktree(mainPath) !== mainPath ||
    runGit(mainPath, ["symbolic-ref", "--short", "HEAD"]) !== "main"
  )
    throw new Error("preserved start main identity differs");
  const registered = parseWorktrees(mainPath).find(
    (row) => row.worktree === target,
  );
  physicalDirectory(target);
  if (
    registered?.branch !== `refs/heads/${branch}` ||
    runGit(target, ["rev-parse", "--show-toplevel"]) !== target ||
    runGit(target, ["rev-parse", "HEAD"]) !== base ||
    runGit(target, ["symbolic-ref", "--short", "HEAD"]) !== branch
  )
    throw new Error(
      "preserved start worktree differs from its creation identity",
    );
  if (
    createHash("sha256")
      .update(
        readFileSync(
          workOrderAuthorityPath(target, workOrderId, workOrderPath),
        ),
      )
      .digest("hex") !== authorityHash
  )
    throw new Error("preserved start authority differs");
  await carrySiblingReceipts(mainPath, target, siblingReceipts);
  carryLocalTerms(mainPath, target);
  carryPendingOverrides(mainPath, target, refreshControlProjection);
  const state = readControl(target).orders.get(workOrderId)?.state;
  let output = "";
  if (!state || ["closed", "withdrawn"].includes(state.phase)) {
    const activated = spawnSync(
      process.execPath,
      [
        join(target, "scripts/resume.mjs"),
        "activate",
        workOrderId,
        workOrderPath,
      ],
      {
        cwd: target,
        encoding: "utf8",
        env: { ...process.env, DOTLN_LAUNCHPAD: target },
      },
    );
    if (activated.error || activated.status !== 0)
      throw childFailure(activated, "resume activation");
    output = activated.stdout;
  } else if (state.phase !== "active" || state.workOrderPath !== workOrderPath)
    throw new Error("preserved start activation differs");
  await runPreparation(target, "worktree preparation");
  return output;
}

// A child the host refused to start carries only its spawn error; one that
// ran and failed carries its status and output. The thrown message keeps
// both, so the start's denial judgment reads what the host said.
const childFailure = (result, step) => {
  const detail = [
    result.error?.code,
    result.error?.message,
    String(result.stderr ?? "").slice(-4000),
    String(result.stdout ?? "").slice(-4000),
  ]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/gu, " ")
    .trim();
  return new Error(`${step} failed${detail ? `: ${detail}` : ""}`, {
    cause: result.error,
  });
};

// The bootstrap's output reaches the operator as it runs, and the last part
// of each stream is also kept, so that a host denial it reports on either,
// or a spawn the host refuses, reaches the start's denial judgment.
const runPreparation = async (root, step) => {
  const bootstrap = join(root, "scripts/bootstrap.mjs");
  if (!existsSync(bootstrap)) return;
  const kept = { stdout: "", stderr: "" };
  const outcome = await new Promise((settle) => {
    let child;
    try {
      child = spawn(process.execPath, [bootstrap], {
        cwd: root,
        stdio: ["inherit", "pipe", "pipe"],
        env: { ...process.env, DOTLN_LAUNCHPAD: root },
      });
    } catch (error) {
      settle({ status: null, error });
      return;
    }
    for (const name of /** @type {const} */ (["stdout", "stderr"]))
      child[name].on("data", (chunk) => {
        process[name].write(chunk);
        kept[name] = (kept[name] + chunk.toString("utf8")).slice(-4000);
      });
    child.on("error", (error) => settle({ status: null, error }));
    child.on("close", (status, signal) => settle({ status, signal }));
  });
  if (outcome.error || outcome.status !== 0)
    throw childFailure({ ...outcome, ...kept }, step);
};

// Executor sessions start in the launchpad, where lifecycle and role skills
// live. Codex adds the target directory; Claude's executor grant resolves it
// from the registry. Copilot takes the publication tools for the session.
// Under the registration's literal fallback the order's exact rules are also
// written to the main checkout's local settings and its Codex rules file;
// release close removes them.
const hostLaunchLines = (mainPath, entry, repository) => {
  let selector;
  try {
    selector = parseGitHubTarget(pushUrl(entry.target)).selector;
  } catch {
    // Editing the registered target does not require a publication origin.
  }
  const copilotRules = selector
    ? orderHostRules(mainPath, entry, selector)
        .copilot.map((rule) => `--allow-tool ${shellQuote(rule)}`)
        .join(" ")
    : "";
  const lines = [
    "Host launch lines for this target order:",
    `  Codex workspace-write session: cd ${shellQuote(entry.launchpad)} && codex --add-dir ${shellQuote(entry.target)}`,
    `  Copilot default mode: cd ${shellQuote(entry.launchpad)} && copilot${copilotRules ? ` ${copilotRules}` : ""}`,
    `  Claude Code: cd ${shellQuote(entry.launchpad)} && claude; enter: resume: next. The executor's target-worktree grant admits ${shellQuote(entry.target)} for this order while active or repairing;${selector ? " the hook admits the registered publication commands at verified and closed;" : ""} host deny and ask rules still apply.`,
  ];
  if (!selector)
    lines.push(
      "  Publication host rules: unavailable; the target's origin is not one GitHub push URL.",
    );
  if (selector && repository.hostRules === "literal") {
    const written = writeOrderHostRules(mainPath, entry, selector);
    lines.push(
      `  Literal rules written for ${entry.workOrderId}: ${written.settings} (Claude Code local settings) and ${written.codex} (Codex rules); release close removes them.`,
    );
  }
  return `${lines.join("\n")}\n`;
};

// Git fetch uses the first configured URL. Read it before any clone-local
// rewrite and resolve a relative file remote against the clone.
function fetchTargetStartCommit(root, { clone, baseBranch }) {
  const urls = runGit(
    clone,
    [...HOST_GIT_READ, "config", "-z", "--get-all", "remote.origin.url"],
    {
      trim: false,
      onFailure: () => "",
    },
  ).split("\0");
  const [url] = urls;
  if (!url || url.startsWith("-")) return undefined;
  // The clone may name a remote, but may not select an external Git helper.
  const scheme = /^([^/:]+):\/\//u.exec(url)?.[1];
  if (
    /^[^/:]+::/u.test(url) ||
    (scheme && !["file", "git", "http", "https", "ssh"].includes(scheme))
  )
    return undefined;
  const address = /^[^/:]+:/u.test(url) ? url : resolve(clone, url);
  const timeoutMs = timeLimit(root, "worktree.target-start-fetch");
  try {
    // A partial clone can contact its own remote just by walking objects.
    // Fetch its whole branch in the host lane before checking out the target.
    const objectFormat = runGit(clone, [
      ...HOST_GIT_READ,
      "rev-parse",
      "--show-object-format",
    ]);
    return fetchIntoCheckout(clone, address, baseBranch, {
      timeoutMs,
      objectFormat,
      alternates: !partialClone(clone),
    });
  } catch {
    return undefined;
  }
}

// Report the first object missing from this commit's checkout. The Git walk
// skips parent commits, suppresses present objects and disables lazy fetching.
function firstMissingCheckoutObject(clone, commit, options) {
  const result = spawnGit(
    [
      ...HOST_GIT_READ,
      "rev-list",
      "--no-walk",
      "--objects",
      "--quiet",
      "--missing=print",
      commit,
    ],
    { ...options, cwd: clone, encoding: "utf8", maxBuffer: 64 * 1024 },
  );
  // A heavily filtered clone can list more than the capture holds. One
  // complete object id is sufficient to explain why it cannot check out.
  const missing = /^\?([0-9a-f]{40}|[0-9a-f]{64})$/mu.exec(
    result.stdout ?? "",
  )?.[1];
  if (result.status !== 0 && !(missing && result.error?.code === "ENOBUFS"))
    throw childFailure(result, "checking the cached target tree");
  return missing;
}

// A host denial takes back what this run made, both worktrees and their
// branches when it made them and the records it carried, and keeps what an
// earlier attempt of a pending start made; a fresh start it fully undid
// forgets its pending record, so nothing is left for the operator.
const startTargetWorktree = async (
  mainPath,
  entry,
  { fresh = false, unpinned = false, fetched = false } = {},
) => {
  const made = [];
  let carried = [];
  let registered = false;
  let missingObject;
  const {
    target,
    clone,
    branch,
    baseCommit,
    launchpad,
    launchpadBase,
    workOrderId,
    workOrderPath,
  } = entry;
  const ensureWorktree = (
    root,
    directory,
    base,
    gitOptions = [],
    execution = {},
  ) => {
    const worktrees = parseWorktrees(root);
    const registered = worktrees.find((item) => item.worktree === directory);
    if (existsSync(directory)) {
      physicalDirectory(directory);
      if (
        registered?.branch !== `refs/heads/${branch}` ||
        runGit(directory, ["rev-parse", "--show-toplevel"]) !== directory ||
        runGit(directory, ["symbolic-ref", "--short", "HEAD"]) !== branch
      )
        throw new Error(
          "pending start worktree identity differs; source retained",
        );
      runGit(
        directory,
        [...gitOptions, "merge-base", "--is-ancestor", base, "HEAD"],
        execution,
      );
      return;
    }
    if (
      registered ||
      worktrees.some((item) => item.branch === `refs/heads/${branch}`)
    )
      throw new Error(
        "pending start has a missing or differently registered worktree; source retained",
      );
    const existing = runGit(root, ["branch", "--list", branch]);
    if (existing) {
      if (runGit(root, ["rev-parse", branch]) !== base)
        throw new Error(
          "pending start branch differs from its base; source retained",
        );
      made.push({ root, worktree: directory, branch, createdBranch: false });
      runGit(
        root,
        [...gitOptions, "worktree", "add", directory, branch],
        execution,
      );
    } else {
      made.push({ root, worktree: directory, branch, createdBranch: true });
      runGit(
        root,
        [...gitOptions, "worktree", "add", "-b", branch, directory, base],
        execution,
      );
    }
  };
  try {
    if (
      loadConfig(mainPath).repositories[entry.repositoryId]?.hostRules ===
      "literal"
    )
      validateOrderHostRules(mainPath, workOrderId, { creating: true });
    // The host fetch is the unpinned start's only target transport. If a
    // missed fetch leaves required blobs absent, checkout cannot fetch them.
    const checkoutOptions = unpinned
      ? { env: { ...process.env, GIT_ALLOW_PROTOCOL: "" } }
      : {};
    if (unpinned && !fetched && !existsSync(target) && partialClone(clone)) {
      missingObject = firstMissingCheckoutObject(
        clone,
        baseCommit,
        checkoutOptions,
      );
      if (missingObject)
        throw new Error(
          "The registered clone lacks content needed to check out the saved commit",
        );
    }
    ensureWorktree(clone, target, baseCommit, HOST_GIT_READ, checkoutOptions);
    ensureWorktree(mainPath, launchpad, launchpadBase);
    advisePublicationAtStart(launchpad);
    const source = readFileSync(
      workOrderAuthorityPath(launchpad, workOrderId, workOrderPath),
      "utf8",
    );
    if (
      createHash("sha256").update(source).digest("hex") !== entry.authorityHash
    )
      throw new Error("pending start authority differs; source retained");
    const receipts = entry.siblingReceipts ?? capturePendingReceipts(mainPath);
    carried = startCarriedRecords(mainPath, receipts);
    await carrySiblingReceipts(mainPath, launchpad, receipts);
    carryLocalTerms(mainPath, launchpad);
    carryPendingOverrides(mainPath, launchpad, refreshControlProjection);
    // Activation takes an unpinned order's base from its own worktree
    // registration. Main advertises the pair only after preparation succeeds.
    recordTargetWorktree(launchpad, entry);
    const state = readControl(launchpad).orders.get(workOrderId)?.state;
    if (!state || ["closed", "withdrawn"].includes(state.phase)) {
      const activated = spawnSync(
        process.execPath,
        [
          join(launchpad, "scripts/resume.mjs"),
          "activate",
          workOrderId,
          workOrderPath,
        ],
        {
          cwd: launchpad,
          encoding: "utf8",
          env: { ...process.env, DOTLN_LAUNCHPAD: launchpad },
        },
      );
      if (activated.error || activated.status !== 0)
        throw childFailure(activated, "resume activation");
    } else if (
      state.phase !== "active" ||
      state.repositoryId !== entry.repositoryId ||
      state.baseCommit !== baseCommit
    ) {
      throw new Error("pending start activation differs; source retained");
    }
    await runPreparation(launchpad, "launchpad preparation");
    const { emitTargetHarness, checkTargetHarness } =
      await import("./lib/harness.mjs");
    const options = { runtimeRoot: mainPath };
    emitTargetHarness(target, options);
    checkTargetHarness(target, options);
    registered = true;
    recordTargetWorktree(mainPath, entry);
    const repository = loadConfig(mainPath).repositories[entry.repositoryId];
    const launchLines = hostLaunchLines(mainPath, entry, repository);
    forgetTargetStart(mainPath, workOrderId);
    process.stdout.write(
      `Target worktree ${target} on ${branch}.\nAuthority profile: ${JSON.stringify(repository.authorityProfile)}\nTarget status: ${launchpadInvocation(launchpad, "resume")} status\nCreated ${launchpad} on ${branch}.\nActivated ${workOrderId}.\nPhase: active.\n${launchLines}Next (run manually):\n  cd ${shellQuote(launchpad)}\n  codex --add-dir ${shellQuote(target)}\n  enter: resume: next\n`,
    );
  } catch (error) {
    if (hostDenial(error) && made.length) {
      if (registered)
        try {
          forgetTargetWorktree(mainPath, target);
        } catch {
          // The registry entry then names a removed worktree; harness check reports it.
        }
      const undone = undoDeniedStart(mainPath, {
        worktrees: made,
        workOrderId,
        carried,
        cause: error.message,
      });
      if (
        fresh &&
        undone.outcomes.every(
          ({ removed }) => removed.worktree && removed.branch,
        )
      )
        try {
          forgetTargetStart(mainPath, workOrderId);
        } catch (forgetError) {
          undone.failures.push(
            `forgetting the pending start: ${forgetError.code ?? forgetError.message}`,
          );
        }
      throw new Error(
        deniedStartMessage(
          mainPath,
          made.map(({ worktree }) => worktree).join(" and "),
          error,
          undone,
        ),
        { cause: error },
      );
    }
    const promised =
      missingObject ??
      (unpinned &&
        /could not fetch ([0-9a-f]{40}|[0-9a-f]{64}) from promisor remote/u.exec(
          error.message,
        )?.[1]);
    const remedy = promised
      ? `restore the missing objects for ${baseCommit} in the registered clone, including ${promised},`
      : "correct the reported condition";
    throw new Error(
      `${error.message}. Target start is preserved; ${remedy} and retry from ${mainPath}: node ${shellQuote(join(mainPath, "scripts/worktree.mjs"))} start ${workOrderId} ${shellQuote(workOrderPath)}`,
    );
  }
};

const main = async () => {
  const [action, workOrderId, ...actionArgs] = process.argv.slice(2);
  // A driven phase's launchpad can be the subject of a qualified integrate.
  // The implementation performing the integration owns its configuration.
  loadConfig(action === "integrate" ? TOOL_ROOT : toolRoot);
  if (action === "integrate") {
    const { integrateWorktree } =
      await import("./lib/worktree-integration.mjs");
    const cwd = directoryIdentity(process.cwd());
    const targetOrder = registeredOrder(toolRoot, cwd);
    let integrationRoot = cwd;
    if (targetOrder) {
      const entry = targetWorktreeForOrder(toolRoot, targetOrder);
      if (targetOrder !== workOrderId || entry.target !== cwd)
        throw new Error(
          "integrate requires the selected order's registered target root",
        );
      // The paired launchpad owns lifecycle records and their integration.
      // The target's reviewed commit remains bound to its declared base.
      integrationRoot = entry.launchpad;
    }
    const result = await integrateWorktree(
      integrationRoot,
      workOrderId,
      actionArgs,
    );
    if (!result.complete) process.exitCode = 1;
    return;
  }
  const repoRoot = ["finish", "settle"].includes(action)
    ? resolve(process.cwd())
    : toolRoot;
  if (action === "host-rules") {
    // The drift remedies `harness check` prints: remove the rules of an order
    // that no longer has a target worktree, or rewrite an order's rules from
    // its committed registration after a hand edit. Validate the rewrite
    // before removing any existing rule; removal remains a recovery route.
    const [mode, order] = [workOrderId, actionArgs[0]];
    const main = mainWorktree(toolRoot);
    if (
      !["--remove", "--rewrite"].includes(mode) ||
      !/^WO-\d{3}$/u.test(order ?? "") ||
      actionArgs.length !== 1
    )
      throw new Error(
        "usage: worktree host-rules --remove WO-NNN | worktree host-rules --rewrite WO-NNN",
      );
    if (mode === "--remove") {
      const removed = removeOrderHostRules(main, order);
      process.stdout.write(
        removed
          ? `Removed the literal host rules of ${order}.\n`
          : `No literal host rules are recorded for ${order}.\n`,
      );
      return;
    }
    const entry = targetWorktreeForOrder(main, order);
    if (!entry) throw new Error(`${order} has no registered target worktree`);
    const committed = readTrackedTextAtHead(
      main,
      CONFIG_FILENAME,
      CONFIG_FILENAME,
    );
    if (
      !containedRegularFile(join(main, CONFIG_FILENAME), main) ||
      readFileSync(join(main, CONFIG_FILENAME), "utf8") !== committed
    )
      throw new Error(
        `host-rule rewrite requires main's committed ${CONFIG_FILENAME}; merge the intended registration before rewriting`,
      );
    const repository = loadConfig(main).repositories[entry.repositoryId];
    if (repository?.hostRules !== "literal")
      throw new Error(
        `repository ${entry.repositoryId} has not opted into hostRules literal; no host rules changed`,
      );
    const planned = targetStartPlan(
      main,
      { id: entry.repositoryId, baseCommit: entry.baseCommit },
      order,
      { recovery: true },
    );
    if (
      Object.keys(planned).some((key) => planned[key] !== entry[key]) ||
      !parseWorktrees(entry.clone).some(
        (worktree) =>
          worktree.worktree === entry.target &&
          worktree.branch === `refs/heads/${entry.branch}`,
      )
    )
      throw new Error(
        "host-rule rewrite target differs from its registration; no host rules changed",
      );
    const forge = parseGitHubTarget(pushUrl(entry.clone));
    if (!entry.origin || forge.identity !== entry.origin)
      throw new Error(
        "host-rule rewrite origin differs from the origin recorded at start; no host rules changed",
      );
    const selector = forge.selector;
    pushUrl(entry.target, { selector });
    if (validateOrderHostRules(main, order)?.removal)
      throw new Error(
        `host-rule removal is incomplete; run node ${shellQuote(join(main, "scripts/worktree.mjs"))} host-rules --remove ${order}, then retry the rewrite`,
      );
    removeOrderHostRules(main, order);
    const written = writeOrderHostRules(main, entry, selector);
    process.stdout.write(
      `Rewrote the literal host rules of ${order}: ${written.settings} and ${written.codex}.\n`,
    );
    return;
  }
  if (action === "constellation") {
    if (!workOrderId && !actionArgs.length)
      process.stdout.write(`${constellation(repoRoot)}\n`);
    else {
      if (
        workOrderId !== "--agent" ||
        actionArgs.length !== 3 ||
        actionArgs[1] !== "--log"
      )
        throw new Error(
          "usage: worktree constellation [--agent <host-request.json> --log docs/observations/<name>.jsonl]",
        );
      const { agentConstellation } = await import("./lib/beacon-observe.mjs");
      const result = await agentConstellation(
        repoRoot,
        actionArgs[0],
        actionArgs[2],
      );
      process.stdout.write(`${result.text}\n`);
      if (!result.authorized) process.exitCode = 1;
    }
    return;
  }
  if (action === "observe-pr") {
    const args = process.argv.slice(3);
    const flags = new Map();
    for (let i = 0; i < args.length; i += 2) {
      if (
        !["--store", "--number", "--repository", "--request"].includes(
          args[i],
        ) ||
        !args[i + 1] ||
        flags.has(args[i])
      )
        throw new Error(
          "usage: worktree observe-pr --store <episode-store> --number <N> [--repository HOST/OWNER/REPO] [--request <target-request.json>]",
        );
      flags.set(args[i], args[i + 1]);
    }
    if (
      !flags.has("--store") ||
      !/^[1-9][0-9]*$/u.test(flags.get("--number") ?? "")
    )
      throw new Error(
        "usage: worktree observe-pr --store <episode-store> --number <N> [--repository HOST/OWNER/REPO] [--request <target-request.json>]",
      );
    const { observePullRequest, observationErrorMessage } =
      await import("./lib/pull-request-observer.mjs");
    try {
      const { readTargetPublishRequest } =
        await import("./lib/target-publish.mjs");
      const request = flags.has("--request")
        ? readTargetPublishRequest(flags.get("--request"), toolRoot)
        : undefined;
      if (
        request &&
        (request.store !== resolve(flags.get("--store")) ||
          (flags.has("--repository") &&
            request.repositoryId !== flags.get("--repository")))
      )
        throw new Error(
          "observation target request differs from the selected store or repository",
        );
      observePullRequest({
        cwd: toolRoot,
        store: resolve(flags.get("--store")),
        number: Number(flags.get("--number")),
        repositoryId: request?.repositoryId ?? flags.get("--repository"),
        automationLogins: request?.automationLogins,
        linkHosts: request?.linkHosts,
        log: (line) => process.stdout.write(`${line}\n`),
      });
    } catch (error) {
      throw new Error(observationErrorMessage(error));
    }
    return;
  }
  if (action === "resolve-pr") {
    if (workOrderId !== "--request" || actionArgs.length !== 1)
      throw new Error(
        "usage: worktree resolve-pr --request <review-loop-request.json>",
      );
    const { runReviewLoopRequest } =
      await import("./lib/review-comment-loop.mjs");
    const { readAuthorityGrantRegistry } =
      await import("./lib/authority-grants.mjs");
    const result = await runReviewLoopRequest(
      toolRoot,
      actionArgs[0],
      readAuthorityGrantRegistry(toolRoot),
    );
    process.stdout.write(`${JSON.stringify(result)}\n`);
    return;
  }
  // Usage is independent of whether this checkout has a main worktree.
  if (action === "clone") {
    if (!workOrderId || actionArgs.length !== 1)
      throw new Error(
        "usage: worktree clone <repository-or-export-sibling-id> <absolute-path>",
      );
  } else if (!/^WO-[0-9]{3}$/.test(workOrderId ?? "")) {
    throw new Error("work order id must look like WO-003");
  }
  const confirmTerms =
    action === "publish" &&
    ["--target", "--target-worktree", "--confirm-terms"].includes(actionArgs[0])
      ? takeConfirmTerms(actionArgs)
      : undefined;
  if (action === "publish" && actionArgs.length) {
    if (actionArgs[0] === "--target") {
      if (
        ![2, 3].includes(actionArgs.length) ||
        !actionArgs[1] ||
        (actionArgs.length === 3 &&
          actionArgs[2] !== "--require-deliverable-ready")
      )
        throw new Error(
          "usage: worktree publish WO-NNN --target <target-publish-request.json> [--require-deliverable-ready] [--confirm-terms sha256:<digest>]",
        );
    } else if (actionArgs[0] === "--target-worktree") {
      // `--draft`, the opt-in form at verified, comes right after
      // `--target-worktree`; the three valued flags are the same either way.
      const draftForm = actionArgs[1] === "--draft";
      const pairs = actionArgs.slice(draftForm ? 2 : 1);
      const flags = pairs.filter((_, index) => index % 2 === 0);
      if (
        pairs.length !== 6 ||
        new Set(flags).size !== 3 ||
        flags.some(
          (flag) => !["--branch", "--title", "--body-file"].includes(flag),
        ) ||
        pairs.some((value, index) => index % 2 === 1 && !value)
      )
        throw new Error(
          'usage: worktree publish WO-NNN --target-worktree [--draft] --branch <type>/<slug> --title "<title>" --body-file <contained reviewed path> [--confirm-terms sha256:<digest>]\nRun the finished command on its own line.\n' +
            orderCommand(toolRoot, workOrderId),
        );
    } else if (
      actionArgs.length !== 4 ||
      !["--title", "--body-file"].includes(actionArgs[0]) ||
      !["--title", "--body-file"].includes(actionArgs[2]) ||
      actionArgs[0] === actionArgs[2] ||
      !actionArgs[1] ||
      !actionArgs[3]
    ) {
      throw new Error(
        'usage: worktree publish WO-NNN --title "<title>" --body-file <contained regular-file path>; quote titles with spaces\nRun the finished command on its own line.\n' +
          orderCommand(toolRoot, workOrderId),
      );
    }
  }
  const mainPath = mainWorktree(toolRoot);

  if (action === "clone") {
    recordRepositoryClone(mainPath, workOrderId, actionArgs[0], {
      declaredIn: toolRoot,
    });
    process.stdout.write(`Recorded local clone for ${workOrderId}.\n`);
    return;
  }

  const workOrderPath = actionArgs[0];
  const suffix = workOrderId.slice(workOrderId.indexOf("-") + 1);
  const branch = `wo-${suffix}`;
  const target = join(dirname(mainPath), `${basename(mainPath)}-wo${suffix}`);

  // Both spellings use the same subject, body checks and publication lanes.
  let subject, next;
  if (action === "publish" && actionArgs[0] !== "--target") {
    const item = parseWorktrees(repoRoot).find(
      (candidate) => candidate.branch === `refs/heads/${branch}`,
    );
    if (!item?.worktree) throw new Error(`no worktree found for ${branch}`);
    subject = resolve(item.worktree);
    if (!actionArgs.length) next = publishCommand(subject, workOrderId);
    if (
      confirmTerms &&
      (next?.kind === "order" ||
        (!next && actionArgs[0] !== "--target-worktree"))
    )
      throw new Error("--confirm-terms requires a target publication");
  }

  if (action === "start") {
    if (repoRoot !== mainPath)
      throw new Error(
        `run start from the main control-plane checkout: ${mainPath}`,
      );
    if (!workOrderPath)
      throw new Error(
        "usage: worktree start WO-NNN docs/work-orders/<file>.md",
      );
    const pending = readTargetStart(mainPath, workOrderId);
    const readStartAuthority = () => {
      const source = readFileSync(
        workOrderAuthorityPath(mainPath, workOrderId, workOrderPath),
        "utf8",
      );
      const umbrella = umbrellaRecord(source, workOrderPath, workOrderId);
      if (umbrella)
        throw new Error(
          `${workOrderId} is an umbrella record superseded by ${umbrella.successors.join(", ")}; activate a successor instead`,
        );
      return parseRepositoryDeclaration(source, workOrderPath);
    };
    const initial = readStartAuthority();
    if (initial && !pending)
      targetStartLocation(mainPath, initial, workOrderId);
    ensureClean(mainPath);
    readPendingReceipts(mainPath);
    if (pending) {
      const plan =
        initial &&
        targetStartPlan(
          mainPath,
          {
            id: initial.id,
            baseCommit: initial.baseCommit ?? pending.baseCommit,
          },
          workOrderId,
          { recovery: true },
        );
      if (
        !plan ||
        Object.entries(plan).some(([key, value]) => pending[key] !== value) ||
        pending.launchpad !== target ||
        pending.runtimeRoot !== mainPath ||
        pending.workOrderPath !== workOrderPath ||
        createHash("sha256")
          .update(readFileSync(join(mainPath, workOrderPath)))
          .digest("hex") !== pending.authorityHash
      )
        throw new Error(
          "pending target start differs from the current authority; source retained",
        );
      await startTargetWorktree(mainPath, pending, {
        unpinned: !initial.baseCommit,
      });
      return;
    }
    if (existsSync(target)) throw new Error(`target already exists: ${target}`);
    if (runGit(mainPath, ["branch", "--list", branch]) !== "")
      throw new Error(`branch already exists: ${branch}`);
    runGit(mainPath, ["fetch", "origin", "main"]);
    runGit(mainPath, ["merge", "--ff-only", "origin/main"]);
    // Re-read the authority after fast-forwarding, before either worktree exists.
    const declaration = readStartAuthority();
    const siblingReceipts = capturePendingReceipts(mainPath);
    admitStartWrites(target);
    if (declaration) {
      const location = targetStartLocation(mainPath, declaration, workOrderId);
      if (
        loadConfig(mainPath).repositories[location.repositoryId]?.hostRules ===
        "literal"
      )
        validateOrderHostRules(mainPath, workOrderId, { creating: true });
      // The clone's forge identity at start binds the hook's admission to
      // this origin for the order's lifetime; a non-GitHub origin records
      // null and the admission then binds nothing extra.
      let origin = null;
      try {
        origin = parseGitHubTarget(pushUrl(location.clone)).identity;
      } catch (error) {
        const remote = runGit(
          location.clone,
          ["config", "--get", "remote.origin.url"],
          { onFailure: () => "" },
        );
        if (/^(?:https?:|ssh:|git@)/u.test(remote))
          throw new Error(
            `target origin cannot be bound to a GitHub repository; correct the origin before starting: ${error.message}`,
          );
        origin = null;
      }
      const { resolvedFrom, ...binding } = resolveTargetStartBase(
        location,
        declaration,
        (validated) => fetchTargetStartCommit(mainPath, validated),
      );
      if (resolvedFrom && resolvedFrom !== "origin") {
        // Read the commit alone. A diff can ask a partial clone for blobs
        // from the parent even when the caller only needs the date.
        const date = runGit(
          binding.clone,
          [
            ...HOST_GIT_READ,
            "log",
            "--no-walk",
            "--no-patch",
            "--format=%cI",
            binding.baseCommit,
          ],
          { env: { ...process.env, GIT_ALLOW_PROTOCOL: "" } },
        );
        console.warn(
          `Advisory: could not fetch origin/${binding.baseBranch} for repository ${binding.repositoryId}. Starting from ${resolvedFrom} at ${binding.baseCommit} (${date}).`,
        );
      }
      const entry = {
        ...binding,
        origin,
        siblingReceipts,
        launchpad: target,
        runtimeRoot: mainPath,
        workOrderPath,
        launchpadBase: runGit(mainPath, ["rev-parse", "origin/main"]),
        authorityHash: createHash("sha256")
          .update(readFileSync(join(mainPath, workOrderPath)))
          .digest("hex"),
      };
      recordTargetStart(mainPath, entry);
      await startTargetWorktree(mainPath, entry, {
        fresh: true,
        unpinned: !declaration.baseCommit,
        fetched: resolvedFrom === "origin",
      });
      return;
    }
    // Everything from the worktree's creation on is undone when the host
    // denies a step of it; any other failure keeps the recovery below.
    const carried = startCarriedRecords(mainPath, siblingReceipts);
    let bindings;
    let activatedOutput;
    try {
      runGit(mainPath, [
        "worktree",
        "add",
        target,
        "-b",
        branch,
        "origin/main",
      ]);
      advisePublicationAtStart(target);
      const base = runGit(target, ["rev-parse", "HEAD"]);
      const authorityHash = createHash("sha256")
        .update(readFileSync(join(target, workOrderPath)))
        .digest("hex");
      bindings = [
        mainPath,
        target,
        branch,
        base,
        workOrderId,
        workOrderPath,
        authorityHash,
        siblingReceipts,
      ];
      activatedOutput = await completeSelfStart(...bindings);
    } catch (error) {
      if (hostDenial(error)) {
        const undone = undoDeniedStart(mainPath, {
          worktrees: [
            { root: mainPath, worktree: target, branch, createdBranch: true },
          ],
          workOrderId,
          carried,
          cause: error.message,
        });
        throw new Error(deniedStartMessage(mainPath, target, error, undone), {
          cause: error,
        });
      }
      if (!bindings) throw error;
      const program = `import {completeSelfStart} from ${JSON.stringify(pathToFileURL(join(mainPath, "scripts/worktree.mjs")).href)}; process.stdout.write(await completeSelfStart(...${JSON.stringify(bindings)})); console.log(${JSON.stringify(`Phase: active.\nNext: cd ${shellQuote(target)}; start codex and enter resume: next`)});`;
      throw new Error(
        `worktree created and preserved at ${target}; ${error.message}. Correct the reported condition and retry: node --input-type=module -e ${shellQuote(program)}`,
      );
    }
    process.stdout.write(
      `Created ${target} on ${branch}.\n${activatedOutput}Phase: active.\nNext (run manually):\n  cd ${shellQuote(target)}\n  codex\n  enter: resume: next\n`,
    );
  } else if (action === "publish" && actionArgs[0] === "--target") {
    // A target order publishes its source-change episode in the target
    // repository under an operator grant (WO-064); no launchpad branch moves.
    const { publishTargetOrder, readTargetPublishRequest } =
      await import("./lib/target-publish.mjs");
    const { readAuthorityGrantRegistry } =
      await import("./lib/authority-grants.mjs");
    publishTargetOrder({
      launchpad: toolRoot,
      workOrderId,
      request: readTargetPublishRequest(actionArgs[1]),
      registry: readAuthorityGrantRegistry(toolRoot),
      requireDeliverableReady: actionArgs.includes(
        "--require-deliverable-ready",
      ),
      confirmTerms,
    });
  } else if (
    action === "publish" &&
    (actionArgs[0] === "--target-worktree" ||
      next?.kind === "target" ||
      next?.kind === "draft")
  ) {
    // The draft form runs at verified, before the order worktree's records
    // are committed, so it reads the body's working bytes and needs no clean
    // launchpad; the final publish keeps both requirements (WO-221).
    const draft = next?.kind === "draft" || actionArgs[1] === "--draft";
    if (!draft) ensureClean(subject);
    const flag = (name) => actionArgs[actionArgs.indexOf(name) + 1];
    const bodyFile = next?.bodyFile ?? flag("--body-file");
    const bodyPath = resolve(subject, bodyFile);
    if (
      !bodyPath.startsWith(`${subject}${sep}`) ||
      !containedRegularFile(bodyPath, subject)
    )
      throw new Error(
        `${bodyFile}: body must be a contained regular file of the order worktree`,
      );
    const body = draft
      ? readFileSync(bodyPath, "utf8")
      : readTrackedTextAtHead(subject, relative(subject, bodyPath), bodyFile);
    if (draft) {
      const intake = docPath(subject, "intake");
      const physical = realpathSync(bodyPath);
      if (
        [bodyPath, physical].some(
          (file) => file === intake || file.startsWith(`${intake}${sep}`),
        ) ||
        runGit(
          subject,
          [
            "check-ignore",
            "--no-index",
            "--",
            relative(subject, bodyPath),
            relative(subject, physical),
          ],
          { onFailure: () => "" },
        )
      )
        throw new Error("draft body must not be ignored or intake material");
    }
    const { publishTargetWorktree, publishTargetDraft } =
      await import("./lib/target-publish.mjs");
    const title = next ? publicationTitle(body, bodyFile) : flag("--title");
    try {
      (draft ? publishTargetDraft : publishTargetWorktree)({
        launchpad: subject,
        workOrderId,
        branch: next ? publicationBranch(next, title) : flag("--branch"),
        title,
        body,
        confirmTerms,
      });
    } catch (error) {
      if (next && error?.confirmationDigest) error.retry = next.command;
      throw error;
    }
  } else if (action === "publish") {
    // The order branch is published only after its final review passed, as
    // the order's committed control record shows, like the target forms.
    {
      const committed = readControl(subject, "HEAD");
      const phase =
        committed.orders.get(workOrderId)?.state?.phase ?? "not activated";
      const { eventsForOrder } = await import("./lib/control-store.mjs");
      const review = eventsForOrder(committed, workOrderId)
        .filter((event) => event.type === "FinalReviewCompleted")
        .at(-1);
      if (phase !== "closed" || review?.verdict !== "pass")
        throw new Error(
          `${workOrderId} has no committed passing final review: its committed control record reads phase ${phase}; record final-review-result pass and commit the reviewed state before publishing`,
        );
    }
    // A successful push alone is not proof that gh opened the request.
    if (next) {
      const remote = runGit(
        subject,
        ["rev-parse", "--verify", `refs/remotes/origin/${branch}`],
        { onFailure: () => null },
      );
      if (remote && remote === runGit(subject, ["rev-parse", "HEAD"])) {
        const open = publishedPullRequest(
          subject,
          resolveGitHubPushTarget(subject),
          branch,
          remote,
          "main",
        );
        if (open) {
          process.stdout.write(
            `Already published ${branch} at ${remote}: ${open}. No push needed.\n`,
          );
          return;
        }
      }
    }
    ensureClean(subject);
    // The files the branch carries are screened as the document gate's terms
    // task screens them, before anything reaches the remote: a refuse-mode
    // match refuses, and a context-mode match is listed for the stage to read.
    {
      const { branchChanges } = await import("./lib/branch-changes.mjs");
      const { branchTermClasses, branchTermFindings, branchTermLines } =
        await import("./lib/branch-terms.mjs");
      const changed = branchTermFindings(subject, {
        changes: branchChanges(subject, { committed: true }),
      });
      if (changed.status === "unavailable")
        process.stdout.write(
          `local-terms list: unavailable; the ${changed.files} files ${branch} changes were not screened\n`,
        );
      const { refused, context } = branchTermClasses(changed.findings);
      if (refused.length)
        throw new Error(
          `the local-terms list refuses lines ${branch} adds: ${branchTermLines(refused).join("; ")}`,
        );
      for (const line of branchTermLines(context))
        process.stdout.write(`CONTEXT ${line}\n`);
    }
    resolveGitHubPushTarget(subject);
    const surfaces = spawnSync(
      process.execPath,
      [
        join(subject, "scripts/release.mjs"),
        "check-surfaces",
        "--committed",
        workOrderId,
      ],
      { cwd: subject, encoding: "utf8" },
    );
    process.stdout.write(surfaces.stdout ?? "");
    process.stderr.write(surfaces.stderr ?? "");
    if (surfaces.status !== 0) {
      process.exitCode = surfaces.status ?? 1;
      return;
    }
    const titleAt = actionArgs.indexOf("--title");
    const bodyAt = actionArgs.indexOf("--body-file");
    const bodyFile = next?.bodyFile ?? actionArgs[bodyAt + 1];
    const bodyPath = bodyFile ? resolve(subject, bodyFile) : undefined;
    if (
      !bodyPath ||
      !bodyPath.startsWith(`${subject}${sep}`) ||
      !containedRegularFile(bodyPath, subject)
    )
      throw new Error(
        `${bodyFile}: body must be a contained regular file of the order worktree`,
      );
    const bodyRelativePath = relative(subject, bodyPath);
    const body = readTrackedTextAtHead(subject, bodyRelativePath, bodyFile);
    const title = next
      ? publicationTitle(body, bodyFile)
      : actionArgs[titleAt + 1];
    assertGitHubBodyProfile(body, bodyFile);
    assertPullRequestBodyShape(body, bodyFile);
    const { hasAiAttribution } =
      await import("../packages/compiler/src/attribution.mjs");
    if (hasAiAttribution(title) || hasAiAttribution(body))
      throw new Error(
        "PR title or body contains AI attribution or a session trailer/URL",
      );
    // The title is the one published text no file of the branch holds, so
    // the branch screen above never read it: it is screened here against the
    // same list, named by its place and never by the entry.
    {
      const { localTermFindings, localTermLine } =
        await import("./lib/terms.mjs");
      const found =
        localTermFindings(subject, [{ name: "pr-title", text: title }])
          .findings ?? [];
      const refused = found.filter(({ mode }) => mode === "refuse");
      if (refused.length)
        throw new Error(
          `the local-terms list refuses the pull request's title: ${refused.map(localTermLine).join("; ")}`,
        );
      for (const finding of found)
        process.stdout.write(`CONTEXT ${localTermLine(finding)}\n`);
    }
    const control = readControl(subject, "HEAD");
    const state = control.orders.get(workOrderId)?.state;
    // The operator merges by hand and reads the order's waived and defective
    // criteria above the body's process table, so the body names exactly the
    // lines release preparation writes for the committed record. The pass
    // already refused stale lines while preparation could rewrite them, so a
    // refusal here means the body changed after it (WO-249).
    const recordProblem = criterionRecordRefusal(subject, body, state);
    if (recordProblem)
      throw new Error(
        `${bodyFile}: ${recordProblem}\n${criterionRecordsApply(subject, state) ? (state?.repositoryId ? (expectedCriterionRecordLines(subject, state).length ? "Add the lines, commit" : "Remove the lines, commit") : "Restore the reviewed lines, commit") : "Commit"} the body and publish again.`,
      );
    let gateBlock;
    if (state?.repositoryId) {
      // Where records go is the registration's, as main holds it, and a
      // records binding the order has committed decides an order in flight:
      // records already filed are published from the target whatever the
      // registration now says.
      // An order with a binding needs the registration only to say that it
      // has changed since: a main configuration that does not load stops a
      // publish that depends on it and no other.
      let registration;
      try {
        registration = loadConfig(mainPath).repositories[state.repositoryId];
      } catch (error) {
        if (!state.targetRecords) throw error;
      }
      const inInstance = recordsStayInInstance(registration, state);
      if (!state.targetRecords && !inInstance)
        throw new Error(
          `${workOrderId}: committed control has no TargetRecordsCommitted`,
        );
      if (state.targetRecords) {
        const { targetRecordSources } =
          await import("./lib/target-records.mjs");
        const { eventsForOrder } = await import("./lib/control-store.mjs");
        const moved = targetRecordSources(
          subject,
          state,
          eventsForOrder(control, workOrderId),
        )
          .filter((row) => row.kind !== "order")
          .map((row) => row.source);
        const added = new Set(
          runGitPathList(subject, [
            "diff",
            "--name-only",
            "--diff-filter=A",
            "-z",
            "origin/main...HEAD",
            "--",
          ]),
        );
        const copies = moved.filter((path) => added.has(path));
        if (copies.length)
          throw new Error(
            `records branch adds moved target records: ${copies.join(", ")}`,
          );
      }
      // An order whose Release carries the reviewed notes has them reviewed
      // here, beside the body, before the close reads them.
      if (
        targetReleaseNotesSource(
          readTrackedTextAtHead(
            subject,
            state.workOrderPath,
            state.workOrderPath,
          ),
          state.workOrderPath,
        ) === "reviewed"
      )
        requireReleaseNotes(subject, workOrderId);
      gateBlock = reviewedLaunchpadIdentity(subject, workOrderId).body;
      process.stdout.write(
        inInstance
          ? `${workOrderId}: target order records no release; its records are in this instance (repositories.${state.repositoryId}.records is "instance") and this pull request publishes them.\n`
          : `${workOrderId}: target order records no release; records live in ${state.targetRecords.repositoryId} at ${state.targetRecords.commit}.${registration?.records === "instance" ? ` repositories.${state.repositoryId}.records is now "instance": this order's records were already filed into the target at that commit and are published from there.` : ""}\n`,
      );
    } else {
      requireReleaseNotes(subject, workOrderId);
      gateBlock = productGateBody(
        reviewedProductGate(subject, workOrderId, "HEAD", {
          liveInstance: true,
        }),
      );
    }
    checkPublicationSignoff(subject);
    const repository = ensureGh(subject);
    const { mergedSubjects } = await import("./lib/meta.mjs");
    process.stdout.write(
      "Last five merged subjects (characters; visibility only):\n",
    );
    for (const row of mergedSubjects(mainPath))
      process.stdout.write(`  ${row.characters}: ${row.title}\n`);
    process.stdout.write(`Proposed ${[...title].length}: ${title}\n`);
    const { writingGuidance } = await import("./lib/reader-profiles.mjs");
    process.stdout.write(
      `${writingGuidance("prTitle", subject)}\n${writingGuidance("prBody", subject)}\n`,
    );
    const [gateInBody] = markdownMarkerBlocks(
      body,
      "dotln-product-gate:start",
      "dotln-product-gate:end",
    );
    const publicationBody = gateInBody
      ? `${body.slice(0, gateInBody.start)}${gateBlock}${body.slice(gateInBody.end)}`
      : `${body.trimEnd()}\n\n${gateBlock}\n`;
    // The stored body links file-relative, the form the document gate
    // resolves; on the forge those resolve nowhere, so the published body
    // links absolute to the repository at the reviewed revision.
    const publishedBody = absoluteBodyLinks(publicationBody, {
      from: bodyRelativePath,
      repository,
      revision: runGit(subject, ["rev-parse", "HEAD"]),
    });
    assertGitHubBodyProfile(publishedBody, bodyFile, { links: true });
    assertPullRequestBodyShape(publishedBody, bodyFile, { published: true });
    const opened = withTemporaryBody(publishedBody, (committedBodyPath) => {
      // A single-branch clone may only map main. Git needs a mapping for this
      // push to leave the branch's tracking ref as its publication record.
      runGit(subject, [
        "-c",
        `remote.origin.fetch=+refs/heads/${branch}:refs/remotes/origin/${branch}`,
        "push",
        "--no-follow-tags",
        "-u",
        "origin",
        branch,
      ]);
      return executeGh(subject, [
        "pr",
        "create",
        "--repo",
        repository.selector,
        "--head",
        branch,
        "--base",
        "main",
        "--title",
        title,
        "--body-file",
        committedBodyPath,
      ]);
    });
    if (opened.status !== 0)
      throw new Error(
        `branch pushed but PR creation failed: ${(opened.stderr || opened.stdout).trim()}`,
      );
    const releaseHandoff = `  Start a session in main (${shellQuote(mainPath)}); run exactly:\n  ${releaseCloseCommand(mainPath, workOrderId)}`;
    process.stdout.write(
      `Pushed ${branch} and opened ${opened.stdout.trim()}\nAfter the operator merges the PR, update main first (git pull --ff-only in the main checkout), then the operator types resume: release close there, which authorizes the close; run:\n${releaseHandoff}\nThe authorized close needs network egress to the GitHub host; run the printed --publish command once. --dry-run is optional when a prerequisite is in doubt; host permissions govern execution.\n`,
    );
  } else if (action === "finish") {
    const { flags, material: overrides } = parseMaterialFlags(actionArgs, [
      "--dry-run",
      "--list-material",
    ]);
    if (repoRoot !== mainPath)
      throw new Error(
        `run finish from the main control-plane checkout: ${mainPath}`,
      );
    const item = parseWorktrees(repoRoot).find(
      (candidate) => candidate.branch === `refs/heads/${branch}`,
    );
    if (!item?.worktree) throw new Error(`no worktree found for ${branch}`);
    const subject = resolve(item.worktree);
    const material = inventoryMaterial(subject, {
      overrides,
      overrideWorktree: subject,
    });
    ensureMaterialClean(mainPath, inventoryMaterial(mainPath), {
      leaving: false,
    });
    ensureMaterialClean(subject, material);
    const {
      reconcileWorktreeMaterial,
      renderIntakeReconciliation,
      verifyPreservedMaterial,
    } = await import("./lib/intake-reconciliation.mjs");
    const { activeGateRuns } = await import("./lib/gate-evidence.mjs");
    const writerTeardown =
      await import("../packages/skeleton/src/writer-teardown.mjs");
    const preview = withBlockerClass("preservation-refused", () =>
      reconcileWorktreeMaterial(subject, mainPath, workOrderId, {
        dryRun: true,
        material,
      }),
    );
    process.stdout.write(
      renderIntakeReconciliation(preview, {
        listMaterial: flags.includes("--list-material"),
      }),
    );
    ensureNoIgnoredMaterial(subject, preview);
    const control = statusProjection(readControl(subject, "HEAD"), workOrderId);
    if (control?.phase !== "closed" || control.workOrder !== workOrderId)
      throw new Error(`${workOrderId} has not passed final review and closed`);
    if (flags.includes("--dry-run")) {
      for (const line of reconcileDerivedWorktrees(mainPath, workOrderId, {
        dryRun: true,
        listMaterial: flags.includes("--list-material"),
        reconcileWorktreeMaterial,
        renderIntakeReconciliation,
        verifyPreservedMaterial,
        activeGateRuns,
        ...writerTeardown,
        overrides,
        overrideWorktree: subject,
      }))
        process.stdout.write(`${line}\n`);
      // A preview whose journal retention fails fails as the close would.
      retainJournals(mainPath, subject, workOrderId, { dryRun: true });
      process.stdout.write(
        `Dry run: would fetch main, verify merge and closed state, preserve intake and retained control state, move session journals into the retained lane, and remove merged ${branch}. No changes made.\n`,
      );
      return;
    }
    timed("base-fetch", () =>
      withBlockerClass("base-fetch", () =>
        runGit(mainPath, ["fetch", "origin", "main"]),
      ),
    );
    runGit(mainPath, ["merge", "--ff-only", "origin/main"]);
    const merged = spawnGit([
      "-C",
      mainPath,
      "merge-base",
      "--is-ancestor",
      branch,
      "origin/main",
    ]);
    if (merged.status !== 0)
      throw new Error(
        `${branch} is not merged into origin/main; merge the PR first`,
      );
    const integrated = statusProjection(
      readControl(mainPath, "origin/main"),
      workOrderId,
    );
    if (integrated.phase !== "closed")
      throw new Error(`${workOrderId} is not closed in merged control state`);
    refreshHarnessRuntime(
      mainPath,
      isKitRoot(mainPath)
        ? undefined
        : () => {
            const built = spawnSync("npm", ["run", "build"], {
              cwd: mainPath,
              stdio: "inherit",
            });
            if (built.status !== 0)
              throw new Error(
                "Pinned runtime build failed; worktree preserved; run node scripts/bootstrap.mjs",
              );
          },
    );
    const { readGateChecks, recordGateChecks } =
      await import("./lib/gate-evidence.mjs");
    writerTeardown.withWriterReservationLock(subject, () => {
      const blocker = writerTeardown.writerTeardownBlocker(subject);
      if (blocker) throw closeBlocker("writer-held", blocker);
      // Inventoried again under the lock, so a repository that appeared since
      // the preview is removed with a record, never silently.
      const locked = inventoryMaterial(subject, {
        overrides,
        overrideWorktree: subject,
      });
      ensureMaterialClean(subject, locked);
      if (activeGateRuns(subject).length)
        throw new Error("active gate run; source retained");
      const reconciliation = timed("preservation", () =>
        withBlockerClass("preservation-refused", () =>
          reconcileWorktreeMaterial(subject, mainPath, workOrderId, {
            material: locked,
          }),
        ),
      );
      process.stdout.write(
        renderIntakeReconciliation(reconciliation, {
          listMaterial: flags.includes("--list-material"),
        }),
      );
      const checks = readGateChecks(subject);
      if (checks.length)
        recordGateChecks(mainPath, checks, { sourceRoot: subject });
      ensureNoIgnoredMaterial(subject, reconciliation);
      timed("preservation", () =>
        withBlockerClass("preservation-refused", () => {
          verifyPreservedMaterial(subject, mainPath, reconciliation);
          refuseSubmoduleWorktree(subject);
          removeScratch(subject, reconciliation);
        }),
      );
      timed("journal-retention", () =>
        withBlockerClass("preservation-refused", () =>
          retainJournals(mainPath, subject, workOrderId),
        ),
      );
      const restoreBeaconPermissions = prepareBeaconDisposal(subject);
      try {
        removePreservedWorktree(mainPath, subject, locked, reconciliation);
      } catch (error) {
        restoreBeaconPermissions();
        throw error;
      }
    });
    timed("branch-delete", () => removeMergedBranch(mainPath, branch));
    for (const line of reconcileDerivedWorktrees(mainPath, workOrderId, {
      dryRun: false,
      listMaterial: flags.includes("--list-material"),
      reconcileWorktreeMaterial,
      renderIntakeReconciliation,
      verifyPreservedMaterial,
      activeGateRuns,
      ...writerTeardown,
      overrides,
      overrideWorktree: subject,
    }))
      process.stdout.write(`${line}\n`);
    process.stdout.write(
      `Updated main and removed merged ${branch} worktree/branch.\n`,
    );
  } else if (action === "settle") {
    // A release close whose subject worktree is already gone still settles
    // the order's derived worktrees (WO-044).
    const { flags, material: overrides } = parseMaterialFlags(actionArgs, [
      "--dry-run",
      "--list-material",
    ]);
    if (repoRoot !== mainPath)
      throw new Error(
        `run settle from the main control-plane checkout: ${mainPath}`,
      );
    const {
      reconcileWorktreeMaterial,
      renderIntakeReconciliation,
      verifyPreservedMaterial,
    } = await import("./lib/intake-reconciliation.mjs");
    const { activeGateRuns } = await import("./lib/gate-evidence.mjs");
    const writerTeardown =
      await import("../packages/skeleton/src/writer-teardown.mjs");
    const lines = reconcileDerivedWorktrees(mainPath, workOrderId, {
      dryRun: flags.includes("--dry-run"),
      listMaterial: flags.includes("--list-material"),
      reconcileWorktreeMaterial,
      verifyPreservedMaterial,
      renderIntakeReconciliation,
      activeGateRuns,
      ...writerTeardown,
      overrides,
      overrideWorktree:
        parseWorktrees(mainPath).find(
          (item) => item.branch === `refs/heads/${branch}`,
        )?.worktree ?? null,
    });
    process.stdout.write(
      lines.length
        ? `${lines.join("\n")}\n`
        : `No derived worktrees for ${workOrderId}.\n`,
    );
  } else {
    throw new Error(
      "usage: worktree clone <repository-or-export-sibling-id> <absolute-path> | worktree start WO-NNN <work-order-path> | worktree integrate WO-NNN [--intake-backup <archive.zip>] [--continue] | worktree publish WO-NNN [--confirm-terms sha256:<digest>] | worktree publish WO-NNN --title <title> --body-file <path> | worktree publish WO-NNN --target <request.json> [--require-deliverable-ready] [--confirm-terms sha256:<digest>] | worktree publish WO-NNN --target-worktree [--draft] --branch <type>/<slug> --title <title> --body-file <path> [--confirm-terms sha256:<digest>] | worktree observe-pr --store <episode-store> --number <N> [--repository HOST/OWNER/REPO] | worktree resolve-pr --request <review-loop-request.json> | worktree finish WO-NNN [--dry-run] [--list-material] | worktree settle WO-NNN [--dry-run] [--list-material]",
    );
  }
};

if (isMainModule(import.meta.url))
  try {
    await main();
  } catch (error) {
    // The class a refusal took where it was raised reaches the release close
    // that ran this command, which records it as its blocker's class.
    if (error instanceof Error && typeof error.blockerClass === "string")
      process.stdout.write(`Close blocker class: ${error.blockerClass}\n`);
    process.stderr.write(
      `error: ${error instanceof Error ? error.message : String(error)}\n`,
    );
    if (error?.confirmationDigest) {
      const [, , , id, ...flags] = process.argv;
      takeConfirmTerms(flags);
      const command = error.retry ?? orderCommand(toolRoot, id);
      const original = flags.map((word) =>
        /^[a-zA-Z0-9_./-]+$/u.test(word) ? word : shellQuote(word),
      );
      process.stderr.write(
        [
          command,
          ...original,
          "--confirm-terms",
          error.confirmationDigest,
        ].join(" ") + "\n",
      );
    }
    process.exitCode = 1;
  } finally {
    if (Object.keys(removalTimings).length)
      process.stdout.write(
        `Removal timings: ${JSON.stringify(removalTimings)}\n`,
      );
  }
