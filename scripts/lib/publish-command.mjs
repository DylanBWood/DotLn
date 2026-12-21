import { lstatSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  PUBLISH_HELPERS,
  orderPublish,
} from "../../packages/compiler/src/publish-helpers.mjs";
import { docPath, docRelative } from "./config.mjs";
import { readControl } from "./control-store.mjs";
import { mainWorktree, shellQuote } from "./git.mjs";
import { isPullRequestHeading } from "./github-body.mjs";
import { inlineSource, parseMarkdown } from "./markdown-links.mjs";
import { registeredOrder } from "./target-worktrees.mjs";

const bodies = {
  planning: "pr-body.md",
  update: "update-body.md",
  draft: "draft-body.md",
  target: "TARGET-PR.md",
  order: "PR.md",
};

// The caller supplies the very bytes it will send. In particular a title
// cannot come from a different revision of an order's committed body.
export function publicationTitle(body, file) {
  const [first] = parseMarkdown(body).children;
  const title = isPullRequestHeading(first)
    ? inlineSource(body, first).trim()
    : "";
  if (!title)
    throw new Error(
      `${file}: open the body with # followed by the pull request title`,
    );
  return title;
}

const branchTypes = new Map([
  ["sparkles", "feat"],
  ["✨", "feat"],
  ["bug", "fix"],
  ["🐛", "fix"],
  ["adhesive_bandage", "fix"],
  ["🩹", "fix"],
  ["ambulance", "fix"],
  ["🚑", "fix"],
  ["lock", "fix"],
  ["🔒", "fix"],
  ["memo", "docs"],
  ["📝", "docs"],
  ["recycle", "refactor"],
  ["♻", "refactor"],
  ["zap", "perf"],
  ["⚡", "perf"],
  ["white_check_mark", "test"],
  ["✅", "test"],
  ["lipstick", "style"],
  ["💄", "style"],
  ["construction_worker", "ci"],
  ["👷", "ci"],
  ["rewind", "revert"],
  ["⏪", "revert"],
  ["package", "build"],
  ["📦", "build"],
  ["arrow_up", "chore"],
  ["⬆", "chore"],
  ["wrench", "chore"],
  ["🔧", "chore"],
]);

export function publicationBranch({ branch, orderPath }, title, vocabulary) {
  if (branch) return branch;
  const symbol = title.split(" ")[0].replace(/^:|:$|\uFE0F/gu, "");
  // The outward screen also accepts a conventional title without an emoji.
  const conventional = /^([a-z]+)(?:\([a-z0-9][a-z0-9._/-]*\))?!?: /u.exec(
    title,
  );
  const inferred = conventional?.[1] ?? branchTypes.get(symbol) ?? "chore";
  const type =
    vocabulary &&
    vocabulary.conventions?.branch !== false &&
    !vocabulary.types.includes(inferred)
      ? vocabulary.types[0]
      : inferred;
  return `${type}/${basename(orderPath, ".md").replace(/^WO-\d{3}-/u, "")}`;
}

// The control plane can run before a build. Load the store only if there
// is a log to read. A draft and a publication of an earlier head leave the
// current reviewed change due, including a bound records-only child.
const runtime = createRequire(import.meta.url);
export function targetPublication(main, id, head) {
  const directory = docPath(main, "control", "local/target-publications", id);
  const store = lstatSync(directory, { throwIfNoEntry: false });
  if (!store) return {};
  if (!store.isDirectory()) throw new Error(`${id}: invalid publication store`);
  const { WorkerStore } = runtime(
    "../../packages/skeleton/dist/src/worker-store.js",
  );
  const { decodeLog } = runtime(
    fileURLToPath(import.meta.resolve("@dotln/kernel")),
  );
  const events = decodeLog(new WorkerStore(directory).read());
  const published = events.findLast(
    ({ type, payload }) =>
      type === "PullRequestOpened" &&
      !payload.draft &&
      payload.headSha === head,
  );
  const draft = events.findLast(
    ({ type, payload }) =>
      type === "DraftPrepared" ||
      (type === "PullRequestOpened" && payload.draft),
  );
  return { published: published?.payload, branch: draft?.payload.branch };
}

// A briefing can precede both the body and the commit. Rendering the
// command needs neither. Only the invocation resolves what is due.
export function orderCommand(root, id) {
  const command = orderPublish(id);
  if (!root || registeredOrder(root, process.cwd()) !== id) return command;
  const script = join(root, "scripts/worktree.mjs");
  return `node ${/^[\w./-]+$/u.test(script) ? script : shellQuote(script)} publish ${id}`;
}

// Filing a records-only child after a review at the base does not create
// a source change to publish. Older incomplete control facts leave it due.
export const hasTargetChange = (reviewed) =>
  !reviewed || reviewed.commit !== reviewed.baseCommit;

export function publishCommand(root, subject) {
  if (subject === "planning" || subject === "update")
    return {
      kind: subject,
      command: PUBLISH_HELPERS[subject],
      bodyFile: docPath(root, "control", "local/plan", bodies[subject]),
    };
  const current = readControl(root).orders.get(subject)?.state;
  const draft = current?.repositoryId && current.phase === "verified";
  const state = draft
    ? current
    : readControl(root, "HEAD").orders.get(subject)?.state;
  if (!draft && state?.phase !== "closed")
    throw new Error(
      `${subject} has no committed passing final review and no verified target draft`,
    );
  const head = state.targetRecords?.commit ?? state.targetSubject?.commit;
  const publication = state.repositoryId
    ? targetPublication(mainWorktree(root), subject, head)
    : {};
  const target =
    state.repositoryId &&
    !publication.published &&
    hasTargetChange(state.targetSubject);
  const kind = draft ? "draft" : target ? "target" : "order";
  const directory = draft
    ? docRelative(root, "evidence", subject)
    : dirname(state.finalReviewPath);
  return {
    kind,
    get command() {
      return orderCommand(root, subject);
    },
    bodyFile: join(directory, bodies[kind]),
    orderPath: state.workOrderPath,
    repositoryId: state.repositoryId,
    branch: publication.branch,
  };
}
