// The launchpad's own pull requests: a planning pass and a kit update each end
// by pushing their branch and opening a pull request on the repository origin
// names. A session that spells `git push` and `gh pr create` itself meets a
// host classifier that may deny the push, and in a fork a `gh` that resolves to
// the parent. This helper is the one form the emitted allow rule covers: it does
// for these two branches what the target publish does for a registered target's.
// An order's branch keeps its own publish, whose lifecycle preconditions this
// has none of.
import { existsSync, lstatSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { hasAiAttribution } from "../../packages/compiler/src/attribution.mjs";
import { isKitRoot } from "../../packages/skeleton/src/runtime-inputs.mjs";
import {
  checkOutwardArtifact,
  readOutwardVocabulary,
} from "../outward-lint.mjs";
import { branchChanges } from "./branch-changes.mjs";
import {
  branchTermClasses,
  branchTermFindings,
  branchTermLines,
} from "./branch-terms.mjs";
import { publishCommand, publicationTitle } from "./publish-command.mjs";
import { containedRegularFile } from "./paths.mjs";
import { docPath } from "./config.mjs";
import { runGit } from "./git.mjs";
import { assertGitHubBodyProfile, withTemporaryBody } from "./github-body.mjs";
import {
  ensureGh,
  executeGh,
  HOST_GIT_READ,
  parseGitHubTarget,
  parsePullRequestUrl,
  publishedPullRequest,
  pushObservedCommit,
  pushUrl,
  remoteBranchCommit,
  REMOTE_READ_TIMEOUT_MS,
} from "./github-repository.mjs";
import { conventionalTypes, outwardFindingText } from "./outward-lint.mjs";
import { PLANNING_BRANCH } from "./planning-document.mjs";

const KINDS = Object.freeze({
  planning: {
    door: "plan publish",
    shape: PLANNING_BRANCH,
    named: "planning/<date>-<slug>",
  },
  update: {
    door: "update --publish",
    shape: /^chore\/[a-z0-9][a-z0-9._-]*$/u,
    named: "chore/<slug>",
  },
});

/** The instance's vocabulary when it has one. The kit carries none: the file
 * comes with a registered target, and this lint needs only the types. */
const ownVocabulary = (root) =>
  existsSync(docPath(root, "control", "outward-vocabulary.json"))
    ? readOutwardVocabulary(root)
    : {
        types: conventionalTypes,
        reviewTerms: [],
        ...(isKitRoot(root) && { conventions: false }),
      };

/** What refuses this repository's own title or body, and what is listed
 * for the stage to read. The public review words name the launchpad and its
 * parts, which is what its own pull request is about, so they pass. A
 * refuse-mode private term refuses; a context-mode one is listed by artifact
 * and line and refuses nothing. */
const lintFailures = (root, artifacts) => {
  const vocabulary = ownVocabulary(root);
  const failures = [];
  const listed = [];
  for (const { kind, text } of artifacts) {
    const result = checkOutwardArtifact(root, { kind, text, vocabulary });
    if (result.checks.localTerms.status === "unavailable")
      failures.push(
        `${kind}: the local-terms list is absent; register it at ${docPath(root, "control", "local/terms.txt")}, where an empty list refuses nothing`,
      );
    for (const finding of result.findings)
      if (finding.rule === "vocabulary.local" && finding.mode === "context")
        listed.push(
          `${kind}:${finding.span.line}: a local term in context mode${finding.count > 1 ? `, ${finding.count} matches` : ""}`,
        );
      else if (finding.rule !== "vocabulary.review")
        failures.push(
          `${kind}: ${outwardFindingText(finding, text)}${finding.span ? ` (line ${finding.span.line})` : ""}`,
        );
    if (result.checks.format.status === "refused")
      failures.push(...result.advisories);
  }
  return { failures, listed };
};

/** Publish the checkout's planning or update branch: every refusal precedes
 * the first remote mutation, the repository is origin's push URL and nothing
 * else, and a retry after a failed create repeats no push and opens no second
 * pull request. `ready` is the door's own proof the branch holds its work. */
export function publishLaunchpadBranch(
  root,
  { kind, title, bodyFile, base = "main", ready },
) {
  const { door, shape, named } = KINDS[kind];
  const fail = (reason) => new Error(`${door} refused: ${reason}`);
  const read = (args, options) =>
    runGit(root, [...HOST_GIT_READ, ...args], options);
  const branch = read(["symbolic-ref", "--quiet", "--short", "HEAD"], {
    onFailure: () => "",
  });
  if (!branch) throw fail("HEAD names no branch");
  if (branch === base || branch === "main")
    throw fail(
      `${branch} is not published here; switch to its ${named} branch`,
    );
  if (!shape.test(branch))
    throw fail(`branch ${branch} is not a ${named} branch`);
  if (read(["status", "--porcelain"]))
    throw fail(
      "the tree has uncommitted changes, and a pull request carries only commits; commit them and retry",
    );
  ready(branch, fail);
  const commit = read(["rev-parse", "HEAD^{commit}"]);
  const automatic = bodyFile === undefined;
  if (automatic) bodyFile = publishCommand(root, kind).bodyFile;
  const bodyPath = resolve(bodyFile);
  if (
    !lstatSync(bodyPath, { throwIfNoEntry: false })?.isFile() ||
    (automatic && !containedRegularFile(bodyPath, root))
  )
    throw fail(`the body ${bodyFile} is not a regular file`);
  const body = readFileSync(bodyPath, "utf8");
  if (automatic) {
    try {
      title = publicationTitle(body, bodyFile);
    } catch (error) {
      throw fail(error.message);
    }
  }
  // The files the branch carries are screened as the document gate's terms
  // task screens them: a refuse-mode term in a line the branch adds refuses
  // by file, line and mode, and a context-mode one is listed before the push
  // for the stage to read. A malformed list refuses naming its line, never a
  // term.
  let changed;
  try {
    changed = branchTermFindings(root, {
      changes: branchChanges(root, { main: base, committed: true }),
    });
  } catch (error) {
    throw fail(
      `${error.message}; npm run terms -- check <path> reads the same list`,
    );
  }
  if (changed.status === "no merge base")
    throw fail(
      `${changed.reason}, so the files this branch changes cannot be screened`,
    );
  const { refused, context } = branchTermClasses(changed.findings);
  if (refused.length)
    throw fail(
      `the local-terms list refuses lines this branch adds: ${branchTermLines(refused).join("; ")}`,
    );
  const { failures, listed } = lintFailures(root, [
    { kind: "pr-title", text: title },
    { kind: "pr-body", text: body },
  ]);
  if (failures.length) throw fail(`outward lint: ${failures.join("; ")}`);
  for (const line of [...branchTermLines(context), ...listed])
    console.log(`CONTEXT ${line}`);
  try {
    assertGitHubBodyProfile(body, bodyFile);
  } catch (error) {
    throw fail(error.message);
  }
  if (hasAiAttribution(title) || hasAiAttribution(body))
    throw fail("the title or body contains AI attribution");
  let url, forge;
  try {
    url = pushUrl(root);
    forge = parseGitHubTarget(url);
    if (ensureGh(root).selector.toLowerCase() !== forge.identity)
      throw new Error("origin differs from the repository its push URL names");
    if (
      remoteBranchCommit(url, branch, { timeoutMs: REMOTE_READ_TIMEOUT_MS }) !==
      commit
    )
      pushObservedCommit(root, url, branch, commit);
    else if (automatic) {
      const open = publishedPullRequest(root, forge, branch, commit, base);
      if (open) {
        console.log(`Already published ${branch} at ${commit}: ${open}.`);
        return { url: open, branch, commit, repository: forge.selector };
      }
    }
  } catch (error) {
    throw fail(error.reason ?? error.message);
  }
  const created = withTemporaryBody(body, (path) =>
    executeGh(root, [
      "pr",
      "create",
      "--repo",
      forge.selector,
      "--head",
      branch,
      "--base",
      base,
      "--title",
      title,
      "--body-file",
      path,
    ]),
  );
  const printed =
    created.status === 0 ? created.stdout.trim().split("\n").at(-1) : null;
  if (printed && parsePullRequestUrl(printed, forge) !== null) {
    console.log(
      `Pushed ${branch} at ${commit} and opened ${printed} on ${forge.selector}.`,
    );
    return { url: printed, branch, commit, repository: forge.selector };
  }
  // The create failed or printed something else: a pull request that already
  // holds this head from this branch is this publication, from an earlier
  // attempt; a closed one or another's is not.
  const observed = publishedPullRequest(root, forge, branch, commit, base);
  if (observed) {
    console.log(
      `${branch} at ${commit} is on origin; pull request ${observed} was already open on ${forge.selector} and keeps its title and body, which this command does not edit.`,
    );
    return { url: observed, branch, commit, repository: forge.selector };
  }
  const said = String(created.stderr || created.stdout || "").trim();
  throw fail(
    `branch ${branch} is pushed at ${commit} but no pull request was opened or found on ${forge.selector}${said ? ` (gh: ${said})` : ""}; inspect the repository, then rerun the same command, which repeats no push`,
  );
}
