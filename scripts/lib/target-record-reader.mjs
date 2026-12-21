import { createHash } from "node:crypto";
import { posix } from "node:path";
import { docRelative } from "./config.mjs";
import { readControl, eventsForOrder } from "./control-store.mjs";
import { gitTreeEntry, runGit } from "./git.mjs";
import { HOST_GIT_READ } from "./github-repository.mjs";
import {
  physicalDirectory,
  resolveRecordedClone,
  targetRecordSources,
} from "./target-worktrees.mjs";

/** Location metadata is available even after the local report is moved. */
export const targetRecordReference = (root, state, source, events, roots) => {
  const binding = state.targetRecords;
  if (!binding || !source) return undefined;
  const declared = targetRecordSources(
    root,
    state,
    events,
    {
      documentationRoot: binding.root,
    },
    roots,
  ).find((row) => row.source === source);
  const record = binding.records.find(
    (row) => row.path === declared?.path && row.kind === declared?.kind,
  );
  return record
    ? {
        repositoryId: binding.repositoryId,
        commit: binding.commit,
        path: record.path,
        sha256: record.sha256,
      }
    : undefined;
};
export const formatTargetRecord = (record) =>
  `${record.repositoryId}@${record.commit}:${record.path}`;

/** Read only the immutable regular blob bound by the lifecycle receipt.
 * The clone's working copy, replacement refs and current branch are irrelevant. */
export function readTargetRecord(root, state, record) {
  const binding = state.targetRecords,
    subject = state.targetSubject;
  if (
    !binding ||
    !subject ||
    binding.repositoryId !== state.repositoryId ||
    binding.repositoryId !== subject.repositoryId ||
    record.repositoryId !== binding.repositoryId ||
    binding.parent !== subject.commit ||
    binding.branch !== subject.branch ||
    record.commit !== binding.commit ||
    !binding.records.some(
      (row) => row.path === record.path && row.sha256 === record.sha256,
    ) ||
    posix.normalize(record.path) !== record.path ||
    !record.path.startsWith(`${binding.root}/`) ||
    record.path.includes("\\")
  )
    throw new Error("target record binding differs from its reviewed subject");
  const { clone } = resolveRecordedClone(root, state.repositoryId);
  if (!clone)
    throw new Error(
      `${state.workOrderId}: recorded target clone unavailable; checked the running checkout, the primary checkout (common Git directory owner), and the main-branch worktree when present. Keep the ignored local clone mapping in one of those launchpad checkouts; the primary checkout may be on any branch`,
    );
  physicalDirectory(clone);
  const git = (args, options) =>
    runGit(clone, ["--no-replace-objects", ...HOST_GIT_READ, ...args], options);
  if (
    git(["rev-list", "--parents", "-n", "1", binding.commit]) !==
    `${binding.commit} ${binding.parent}`
  )
    throw new Error(
      `${state.workOrderId}: moved records commit differs from its recorded parent`,
    );
  const entry = gitTreeEntry(clone, binding.commit, record.path, [
    "--no-replace-objects",
    ...HOST_GIT_READ,
  ]);
  if (entry?.mode !== "100644" || entry.type !== "blob")
    throw new Error(
      `${state.workOrderId}: moved record is not a regular committed blob`,
    );
  const bytes = git(["cat-file", "blob", entry.object], {
    encoding: null,
    trim: false,
  });
  if (createHash("sha256").update(bytes).digest("hex") !== record.sha256)
    throw new Error(
      `${state.workOrderId}: moved record bytes differ from their recorded hash`,
    );
  return bytes.toString("utf8");
}

export function movedDecisions(root, workOrder, revision, roots) {
  const control = readControl(root, revision, roots),
    rows = [];
  for (const [name, { state }] of control.orders) {
    if (!state.targetRecords || (workOrder && name !== workOrder)) continue;
    const path = posix.join(
      roots?.evidence ?? docRelative(root, "evidence"),
      name,
      "decisions.md",
    );
    const record = targetRecordReference(
      root,
      state,
      path,
      eventsForOrder(control, name),
      roots,
    );
    if (record) rows.push({ name, path, record, state });
  }
  return rows;
}
