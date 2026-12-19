import {
  createScratchRoot,
  removeTemporaryPath as rmSync,
} from "./temporary-roots.mjs";
import { spawnGit, spawnGitLimited, runGit, shellQuote } from "./git.mjs";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { formatDuration } from "./duration.mjs";

const failure =
  "origin must identify exactly one matching GitHub HOST/OWNER/REPO fetch and push target";
export const HOST_GIT_READ = [
  "-c",
  "core.hooksPath=/dev/null",
  "-c",
  "core.fsmonitor=false",
  "-c",
  "log.showSignature=false",
  "-c",
  "gpg.program=/usr/bin/false",
  "-c",
  "gpg.ssh.program=/usr/bin/false",
];

const remoteUrls = (root, push) => {
  const resolved = spawnGit(
    [
      "-C",
      root,
      ...HOST_GIT_READ,
      "remote",
      "get-url",
      ...(push ? ["--push"] : []),
      "--all",
      "origin",
    ],
    { encoding: "utf8" },
  );
  const urls =
    resolved.status === 0
      ? resolved.stdout.trim().split("\n").filter(Boolean)
      : [];
  if (urls.length !== 1) throw new Error(failure);
  return urls[0];
};

export const parseGitHubTarget = (remote) => {
  let host;
  let pathname;
  const scp = /^(?:([^@/:]+)@)?([^/:]+):(.+)$/.exec(remote);
  if (scp && !remote.includes("://")) {
    if (scp[1] && scp[1] !== "git") throw new Error(failure);
    host = scp[2].toLowerCase();
    pathname = scp[3];
  } else {
    try {
      const parsed = new URL(remote);
      const https = parsed.protocol === "https:";
      const ssh = parsed.protocol === "ssh:";
      if (
        (!https && !ssh) ||
        parsed.port ||
        parsed.password ||
        parsed.search ||
        parsed.hash ||
        (https && parsed.username) ||
        (ssh && parsed.username && parsed.username !== "git")
      )
        throw new Error(failure);
      host = parsed.hostname.toLowerCase();
      pathname = parsed.pathname.replace(/^\//, "");
    } catch {
      throw new Error(failure);
    }
  }

  const parts = pathname.replace(/\.git$/, "").split("/");
  if (
    !/^[A-Za-z0-9.-]+$/.test(host ?? "") ||
    parts.length !== 2 ||
    parts.some((part) => !/^[A-Za-z0-9_.-]+$/.test(part))
  )
    throw new Error(failure);
  const target = {
    host,
    selector: `${host}/${parts[0]}/${parts[1]}`,
  };
  return { ...target, identity: target.selector.toLowerCase() };
};

export const resolveGitHubPushTarget = (root) => {
  const fetch = parseGitHubTarget(remoteUrls(root, false));
  const push = parseGitHubTarget(remoteUrls(root, true));
  if (fetch.identity !== push.identity) throw new Error(failure);
  return { host: push.host, selector: push.selector };
};

export const environmentWithoutGhRepo = (environment = process.env) => {
  const clean = { ...environment };
  delete clean.GH_REPO;
  delete clean.GH_HOST;
  return clean;
};

export const executeGh = (cwd, args, { maxBuffer } = {}) =>
  spawnSync("gh", args, {
    cwd,
    encoding: "utf8",
    env: environmentWithoutGhRepo(),
    ...(maxBuffer === undefined ? {} : { maxBuffer }),
  });

// Every remote mutation first proves the push target, gh and its login.
export const ensureGh = (path) =>
  ensureGhFor(path, resolveGitHubPushTarget(path));
/** The gh preflight for a repository the caller has already bound from the
 * raw push URL, where Git's URL rewriting must not re-enter (WO-221). */
export const ensureGhFor = (path, repository) => {
  const available = executeGh(path, ["--version"]);
  if (available.status !== 0)
    throw new Error(
      "gh is required before any remote mutation; install and authenticate GitHub CLI, then retry publish",
    );
  const authenticated = executeGh(path, [
    "auth",
    "status",
    "--hostname",
    repository.host,
  ]);
  if (authenticated.status !== 0)
    throw new Error(
      "gh authentication is required before any remote mutation; authenticate GitHub CLI, then retry publish",
    );
  return repository;
};

// The bare reason travels with the error, so another publish names it as its own.
const publishRefusal = (reason) =>
  Object.assign(new Error(`target publish refused: ${reason}`), { reason });
/** The push URL origin's configuration names, before any URL rewrite, which
 * must be the GitHub repository ensureGh resolved: a rewrite the target's
 * configuration adds cannot redirect the push (WO-157). */
export const pushUrl = (repo, repository) => {
  const values = (key) =>
    spawnGit(["-C", repo, ...HOST_GIT_READ, "config", "--get-all", key], {
      encoding: "utf8",
    })
      .stdout.split("\n")
      .filter(Boolean);
  const pushed = values("remote.origin.pushurl");
  const urls = pushed.length ? pushed : values("remote.origin.url");
  if (urls.length !== 1)
    throw publishRefusal("origin must name exactly one push URL");
  let target;
  try {
    target = parseGitHubTarget(urls[0]);
  } catch {
    throw publishRefusal(
      "origin's configured push URL is not a GitHub repository",
    );
  }
  if (repository && target.identity !== repository.selector.toLowerCase())
    throw publishRefusal(
      `origin's configured push URL names ${target.selector}, but its resolved target is ${repository.selector}`,
    );
  return urls[0];
};
/** Push the observed commit from a host-created bare repository, so neither
 * the target's hooks nor its repository configuration (core.sshCommand,
 * include.path, remote.<name>.receivepack, credential helpers, URL rewrites)
 * runs in the operator's publish process; only the operator's global and
 * system configuration apply (WO-157). */
export function pushObservedCommit(
  repo,
  url,
  branch,
  commit,
  destination = branch,
  {
    sourceRef = `refs/heads/${branch}`,
    lease,
    leases = [],
    allowAbsent = false,
    pullRequest,
  } = {},
) {
  withPublishLane((inLane) => {
    inLane([
      "fetch",
      "--quiet",
      "--no-tags",
      repo,
      `+${sourceRef}:refs/heads/${branch}`,
    ]);
    if (
      inLane(["rev-parse", "--verify", `refs/heads/${branch}^{commit}`]) !==
      commit
    )
      throw publishRefusal(
        `branch ${branch} no longer names the observed commit`,
      );
    if (lease) {
      const remote =
        inLane([
          "ls-remote",
          "--heads",
          url,
          `refs/heads/${destination}`,
        ]).split(/\s+/u)[0] || null;
      if (
        remote !== lease &&
        !leases.includes(remote) &&
        remote !== commit &&
        !(allowAbsent && remote === null)
      )
        throw publishRefusal(
          `remote draft branch ${destination}${pullRequest ? ` for pull request #${pullRequest}` : ""} moved from the recorded head ${lease} to ${remote ?? "absent"}; ${remote ? `preserve it with git -C ${shellQuote(repo)} fetch --no-tags origin ${shellQuote(`refs/heads/${destination}:refs/dotln/preserved-draft/${destination}/${remote}`)}, inspect that retained ref, then restore the recorded head with ` : "recreate the absent recorded branch with "}git -C ${shellQuote(repo)} push ${remote ? `--force-with-lease=${shellQuote(`refs/heads/${destination}:${remote}`)} ` : ""}origin ${shellQuote(`${lease}:refs/heads/${destination}`)} and rerun the publication command`,
        );
      if (remote === commit) return;
      if (remote !== null && leases.includes(remote)) lease = remote;
      if (remote === null && allowAbsent) lease = "";
    }
    // A reuse of a draft branch moves it only from the recorded draft head;
    // any other remote state refuses the push (WO-221).
    inLane([
      "push",
      "--no-follow-tags",
      ...(lease !== undefined
        ? [`--force-with-lease=refs/heads/${destination}:${lease}`]
        : []),
      url,
      `${commit}:refs/heads/${destination}`,
    ]);
  });
}
/** The two host-created bare lanes: only the operator's global and system Git
 * configuration apply inside either. The publish lane is pushObservedCommit's;
 * the read lane (fetch, ls-remote) names itself as one, because its failures
 * reach drive records that publish nothing (WO-192-D099). */
const PUBLISH_LANE = Object.freeze({
  name: "publish lane",
  prefix: "dotln-target-push-",
  refusal: (reason) => publishRefusal(reason),
});
const READ_LANE = Object.freeze({
  name: "host read lane",
  prefix: "dotln-remote-read-",
  refusal: (reason) => new Error(`remote read refused: ${reason}`),
});
function withHostLane(run, { name, prefix, refusal }, objectFormat) {
  const lane = createScratchRoot(join(tmpdir(), prefix));
  try {
    const init = spawnGit(
      [
        "init",
        "--quiet",
        "--bare",
        "--template=",
        ...(objectFormat ? [`--object-format=${objectFormat}`] : []),
        lane,
      ],
      {
        encoding: "utf8",
      },
    );
    if (init.status !== 0)
      throw refusal(`git init failed for the ${name}: ${init.stderr}`);
    const inLane = (args, { boundMs, ...options } = {}) => {
      // A detached repack can recreate files while finally removes the lane,
      // masking a refusal. These bare repositories last only for this call.
      const command =
        args[0] === "fetch"
          ? ["fetch", "--no-auto-maintenance", ...args.slice(1)]
          : args;
      // A time-limited read ends its transport helper with the limit; an
      // unlimited call, the publish push among them, keeps the caller's group.
      const result = spawnGitLimited(
        ["-C", lane, ...HOST_GIT_READ, ...command],
        {
          encoding: "utf8",
          maxBuffer: 16 * 1024 * 1024,
          ...options,
        },
      );
      // A call past its limit says so and carries the bound it was given, so a
      // caller can name it and its remedy instead of a failed transport.
      if (result.error?.code === "ETIMEDOUT") {
        const bound = boundMs ?? options.timeout;
        throw Object.assign(
          refusal(
            `git ${args[0]} failed in the ${name}: it passed its bound of ${formatDuration(bound)}`,
          ),
          { boundMs: bound },
        );
      }
      if (result.status !== 0)
        throw refusal(
          `git ${args[0]} failed in the ${name}: ${String(result.stderr ?? "").trim() || result.error?.message || `ended by ${result.signal}`}`,
        );
      return result.stdout.trim();
    };
    return run(inLane, lane);
  } finally {
    rmSync(lane, { recursive: true, force: true });
  }
}
const withPublishLane = (run) => withHostLane(run, PUBLISH_LANE);
const withReadLane = (run, objectFormat) =>
  withHostLane(run, READ_LANE, objectFormat);
/** The bound fetchIntoCheckout puts on a checkout's fetch of its own remote, the
 * read before it included: ten minutes, half the nineteen-minute stall that set
 * it and above every recorded fetch. The drive route's merged-base fetch keeps
 * its own five-minute bound. */
export const REMOTE_FETCH_TIMEOUT_MS = 10 * 60 * 1000;
/** The bound on a remote read that has its own deadline, apart from any fetch
 * that follows it: the publish helper's and the drive route's lookup. */
export const REMOTE_READ_TIMEOUT_MS = 60 * 1000;
const branchTip = (inLane, url, branch, limit) => {
  const ref = `refs/heads/${branch}`;
  const row = inLane(["ls-remote", "--heads", url, ref], limit)
    .split("\n")
    .find((line) => line.endsWith(`\t${ref}`));
  return row ? row.split("\t")[0] : null;
};
/** Fetch through a host-owned lane, then import its bundle without consulting
 * the clone's transport configuration or moving any branch in the clone.
 * `alternates` lends the lane the clone's object store, read only: the lane
 * reads the remote's commit first and fetches nothing when the clone already
 * holds it whole, downloads only what the clone lacks otherwise, and the import
 * carries only those objects. A `timeoutMs` bounds the read and the fetch
 * together; past it the refusal carries `boundMs`. */
export function fetchRemoteBranch(
  repo,
  url,
  branch,
  { beforeImport, timeoutMs, alternates = false, objectFormat } = {},
) {
  return withReadLane((inLane, lane) => {
    // Each call is given what the last one left of the one bound.
    const deadline = timeoutMs ? Date.now() + timeoutMs : null;
    const limit = () =>
      deadline === null
        ? {}
        : { timeout: Math.max(1, deadline - Date.now()), boundMs: timeoutMs };
    // Whole means every object is there: a commit left by an interrupted
    // import may lack its history, and the walk stops at what refs reach.
    const held = (commit) =>
      alternates &&
      spawnGit(
        [
          "-C",
          repo,
          ...HOST_GIT_READ,
          "rev-list",
          "--objects",
          "--quiet",
          commit,
          "--not",
          "--all",
        ],
        { stdio: "ignore" },
      ).status === 0;
    if (alternates) {
      const store = runGit(repo, [
        ...HOST_GIT_READ,
        "rev-parse",
        "--git-path",
        "objects",
      ]);
      writeFileSync(
        join(lane, "objects/info/alternates"),
        `${resolve(repo, store)}\n`,
      );
    }
    const tip = alternates ? branchTip(inLane, url, branch, limit()) : null;
    const fetched = !(tip && held(tip));
    if (fetched)
      inLane(
        [
          "fetch",
          "--quiet",
          "--no-tags",
          url,
          `refs/heads/${branch}:refs/heads/fetched`,
        ],
        limit(),
      );
    else inLane(["update-ref", "refs/heads/fetched", tip]);
    const commit = inLane(["rev-parse", "refs/heads/fetched^{commit}"]);
    // A caller can judge the fetched history before any object or reference
    // is written to its checkout. The lane is removed on refusal as well.
    beforeImport?.(inLane, commit, { fetched, timeoutMs });
    // A borrowing lane reaches the clone's whole history, so its bundle stops
    // at what the clone's refs already reach; with nothing past them Git
    // refuses an empty bundle, and there is nothing to import.
    if (held(commit)) return commit;
    const scratch = createScratchRoot(join(tmpdir(), "dotln-target-fetch-"));
    try {
      const bundle = join(scratch, "fetched.bundle");
      inLane([
        "bundle",
        "create",
        bundle,
        "refs/heads/fetched",
        ...(alternates ? ["--not", "--alternate-refs"] : []),
      ]);
      runGit(repo, [...HOST_GIT_READ, "bundle", "unbundle", bundle]);
    } finally {
      rmSync(scratch, { recursive: true, force: true });
    }
    return commit;
  }, objectFormat);
}
/** A checkout's fetch of a branch of its own remote, which update --finish, the
 * target close and the target publish share: the lane borrows the checkout's
 * objects and the fetch is bounded, ten minutes unless the caller says. */
export const fetchIntoCheckout = (
  repo,
  url,
  branch,
  {
    beforeImport,
    timeoutMs = REMOTE_FETCH_TIMEOUT_MS,
    alternates = true,
    objectFormat,
  } = {},
) =>
  fetchRemoteBranch(repo, url, branch, {
    beforeImport,
    timeoutMs,
    alternates,
    objectFormat,
  });
/** The commit a remote branch names, or null without one, read through the
 * lane, which costs no objects when the commit is already held. */
export function remoteBranchCommit(url, branch, { timeoutMs } = {}) {
  return withReadLane((inLane) =>
    branchTip(inLane, url, branch, timeoutMs ? { timeout: timeoutMs } : {}),
  );
}
/** The commit a remote tag names, peeled, or null when the tag is absent;
 * read through the lane so the checkout's transport configuration stays out. */
/** Every tag of the remote at `url`, read through the lane: `object` is the
 * tag's own object and `target` the commit it names (an annotated tag's
 * peeled row, or the object itself for a lightweight tag). */
export function remoteTags(url) {
  return withReadLane((inLane) => {
    const tags = new Map();
    for (const row of inLane(["ls-remote", "--tags", url])
      .split("\n")
      .filter(Boolean)) {
      const [object, ref] = row.split("\t");
      if (!ref?.startsWith("refs/tags/")) continue;
      const peeled = ref.endsWith("^{}");
      const name = ref.slice("refs/tags/".length).replace(/\^\{\}$/u, "");
      const prior = tags.get(name) ?? { name, object, target: object };
      tags.set(
        name,
        peeled
          ? { ...prior, target: object }
          : { ...prior, object, target: prior.target ?? object },
      );
    }
    return tags;
  });
}
/** The commit a remote tag names, or null when the tag is absent. */
export function remoteTagTarget(url, tag) {
  return remoteTags(url).get(tag)?.target ?? null;
}
/** The pull-request number a `gh pr create` printed for `forge`, or null
 * when its last line is not that repository's pull-request URL. */
export function parsePullRequestUrl(stdout, forge) {
  const url =
    /^https:\/\/([^/\s]+)\/([^/\s]+)\/([^/\s]+)\/pull\/([1-9][0-9]*)$/u.exec(
      stdout.trim().split("\n").at(-1) ?? "",
    );
  if (!url || `${url[1]}/${url[2]}/${url[3]}`.toLowerCase() !== forge.identity)
    return null;
  return Number(url[4]);
}
/** An open pull request for this exact repository, head, branch and base. */
export function publishedPullRequest(root, forge, branch, commit, base) {
  const found = executeGh(root, [
    "pr",
    "view",
    branch,
    "--repo",
    forge.selector,
    "--json",
    "url,state,headRefOid,headRefName,baseRefName",
  ]);
  let observed = null;
  try {
    if (found.status === 0) observed = JSON.parse(found.stdout);
  } catch {
    /* An unreadable answer adopts nothing. */
  }
  if (
    observed?.state === "OPEN" &&
    observed.headRefOid === commit &&
    observed.headRefName === branch &&
    observed.baseRefName === base &&
    parsePullRequestUrl(String(observed.url), {
      identity: forge.selector.toLowerCase(),
    }) !== null
  ) {
    return observed.url;
  }
  return null;
}
/** The repository's GitHub Release for `tag`: current when one exists with
 * this title and body, created otherwise, refused when it differs. A Release
 * published under an earlier title or body shape stays current through
 * `admittedTitles`, `admittedBodies` and `admittedBodyDigests` (sha256:<hex>
 * of bodies an earlier attempt bound); a published Release is never edited.
 * `bindBody` receives the admitted existing bytes or the bytes about to be
 * created, so a caller's retry record binds the actual publication. */
export function ensureRelease(
  cwd,
  repository,
  tag,
  title,
  body,
  {
    matchTitle = true,
    admittedTitles = [title],
    admittedBodies = [body],
    admittedBodyDigests = [],
    bindBody = () => {},
  } = {},
) {
  const viewed = executeGh(cwd, [
    "release",
    "view",
    tag,
    "--repo",
    repository.selector,
    "--json",
    "body,name,isDraft,isPrerelease,assets",
  ]);
  if (viewed.status === 0) {
    let release;
    try {
      release = JSON.parse(viewed.stdout);
    } catch {
      throw publishRefusal(`${tag} GitHub Release returned invalid metadata`);
    }
    if (
      release.isDraft ||
      release.isPrerelease ||
      (Array.isArray(release.assets) && release.assets.length)
    )
      throw publishRefusal(
        `${tag} GitHub Release on ${repository.selector} is a draft, a prerelease or carries assets; the kit never edits a published Release`,
      );
    if (
      (matchTitle && !admittedTitles.includes(release.name)) ||
      !(
        admittedBodies.includes(release.body) ||
        admittedBodyDigests.includes(
          `sha256:${createHash("sha256").update(release.body).digest("hex")}`,
        )
      )
    )
      throw publishRefusal(
        `${tag} GitHub Release on ${repository.selector} differs from the expected ${matchTitle ? "title and body" : "body"}`,
      );
    bindBody(release.body);
    return "existing";
  }
  if (!/\brelease not found\b/iu.test(`${viewed.stderr}${viewed.stdout}`))
    throw publishRefusal(
      `${tag} GitHub Release state not verified: ${String(viewed.stderr ?? "").trim()}`,
    );
  const notes = join(
    createScratchRoot(join(tmpdir(), "dotln-release-notes-")),
    "RELEASE.md",
  );
  try {
    writeFileSync(notes, body);
    bindBody(body);
    const created = executeGh(cwd, [
      "release",
      "create",
      tag,
      "--repo",
      repository.selector,
      "--verify-tag",
      "--title",
      title,
      "--notes-file",
      notes,
    ]);
    if (created.status !== 0)
      throw publishRefusal(
        `tag published; GitHub Release not created; rerun the same command: ${String(created.stderr ?? "").trim()}`,
      );
  } finally {
    rmSync(join(notes, ".."), { recursive: true, force: true });
  }
  return "created";
}
/** Create an annotated tag object for `commit` in the lane and push it to
 * `url` as `refs/tags/<tag>`, never touching the checkout's refs (WO-221).
 * Returns the tag object's id. */
export function pushAnnotatedTag(
  repo,
  url,
  { sourceRef, commit, tag, message, tagger },
) {
  return withPublishLane((inLane) => {
    inLane([
      "fetch",
      "--quiet",
      "--no-tags",
      repo,
      `+${sourceRef}:refs/heads/tagged`,
    ]);
    if (
      inLane(["rev-parse", "--verify", "refs/heads/tagged^{commit}"]) !== commit
    )
      throw publishRefusal(`${sourceRef} no longer names the commit to tag`);
    const object = inLane(["mktag"], {
      input: `object ${commit}\ntype commit\ntag ${tag}\ntagger ${tagger}\n\n${message}\n`,
    });
    inLane(["push", "--no-follow-tags", url, `${object}:refs/tags/${tag}`]);
    return object;
  });
}
