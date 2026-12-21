import { moveIndex } from "./document-moves.mjs";
import { json as encode } from "./helpers.mjs";
import {
  checkoutRoots,
  defaultDocRelative,
  defaultRoots,
  docRelative,
  loadConfig,
} from "./config.mjs";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmdirSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { containedRegularFile } from "./paths.mjs";
import {
  recordingSession,
  sessionHarness,
  sessionJournalKey,
} from "./off-ramps.mjs";
import { createHash } from "node:crypto";

import { readDecisions } from "./meta.mjs";
import { runGit, runGitPathList, spawnGit } from "./git.mjs";
import { readAdjacentQueue } from "./adjacent-queue.mjs";
import { screenLocalTerms } from "./terms.mjs";
import { withoutHomeDirectories } from "./private-paths.mjs";
import {
  markdownFields,
  markdownListItems,
  markdownSections,
  parseMarkdown,
} from "./markdown-links.mjs";

// The default-layout name peers and fixtures use; `followupsPath` resolves the
// same record under a launchpad's configured planning root.
export const FOLLOWUPS = defaultDocRelative("planning", "followups.json");
export const followupsPath = (root, relativePath = docRelative) =>
  relativePath(root, "planning", "followups.json");
const closed = new Set(["allocated", "declined", "duplicate", "settled"]);
const statuses = new Set(["open", "deferred", ...closed]);
const hash = (value) =>
  createHash("sha256")
    .update(typeof value === "string" ? value : encode(value))
    .digest("hex");
const requireFollowup = (condition, reason) => {
  if (!condition) throw new Error(`Planning follow-ups: ${reason}`);
};
const text = (value, limit = 2000) =>
  typeof value === "string" &&
  Boolean(value.trim()) &&
  value.length <= limit &&
  !/[\u0000-\u001f\u007f]/u.test(value);
const exact = (value, keys) =>
  value &&
  !Array.isArray(value) &&
  typeof value === "object" &&
  Object.keys(value).sort().join(",") === [...keys].sort().join(",");
const compact = (value, limit) =>
  value.replace(/\s+/g, " ").trim().slice(0, limit);
const titleExcerpt = (value) => {
  const title = compact(value, Infinity);
  if (title.length <= 200) return title;
  const prefix = title.slice(0, 199);
  const boundary = /\s/u.test(title[199])
    ? prefix.length
    : prefix.lastIndexOf(" ");
  // The source ref and hash retain the complete source. A visible ellipsis
  // distinguishes this bounded display title from an accidental clipped word.
  return `${boundary > 0 ? prefix.slice(0, boundary) : prefix.replace(/[\uD800-\uDBFF]$/u, "")}…`;
};
const anchor = (value) =>
  value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_\s-]/gu, "")
    .replace(/\s/g, "-");

// A request may also live in the running session's equipped scratch roots.
// The installed role grants and any active correction decide authority; the
// shared harness helper judges ownership and symlinks before a file is read.
export async function readFollowupRequest(root, name, env = process.env) {
  const path = resolve(root, name);
  if (containedRegularFile(path, root))
    return JSON.parse(readFileSync(path, "utf8"));
  const refusal = `Follow-up request must be a contained regular file in this checkout or the current session's granted scratchpad; use ${docRelative(root, "control", "local/followup-request.json")}.`;
  try {
    const key = sessionJournalKey(env);
    if (!key) throw new Error(refusal);
    const sessionId = [
      env.CODEX_THREAD_ID,
      env.COPILOT_AGENT_SESSION_ID,
      env.CLAUDE_CODE_SESSION_ID,
      env.CLAUDE_SESSION_ID,
    ].find((id) => typeof id === "string" && id.trim());
    const manifestPath = join(root, ".claude/harness-manifest.json");
    if (!containedRegularFile(manifestPath, root)) throw new Error(refusal);
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    const profile = manifest.profiles.find(
      (row) => row.profile?.harness === sessionHarness(env),
    );
    const role = recordingSession(root, env).role;
    const grants =
      profile?.outsideWriteGrants?.find((row) => row.role === role)?.grants ??
      [];
    const correctionPath = docRelative(
      root,
      "control",
      `local/harness/${key}.correction.json`,
    );
    if (
      existsSync(join(root, correctionPath)) &&
      !containedRegularFile(join(root, correctionPath), root)
    )
      throw new Error(refusal);
    const correction = existsSync(join(root, correctionPath))
      ? JSON.parse(readFileSync(join(root, correctionPath), "utf8"))
      : null;
    const { claudeHostScratchpad, grantedSessionRoot, harnessSessionScratch } =
      await import("../../packages/skeleton/dist/src/harness-host.js");
    for (const grant of grants) {
      if (!["session-scratch", "host-scratchpad"].includes(grant.kind))
        continue;
      const effect = `outside.write:${grant.kind}`;
      if (
        !profile.grants?.some(
          (authority) =>
            authority.grantId === grant.authorityGrantId &&
            authority.effects?.includes(effect),
        ) ||
        (correction && !correction.allowedEffects?.includes(effect))
      )
        continue;
      let scratch;
      if (grant.kind === "session-scratch")
        scratch = harnessSessionScratch(sessionId);
      else if (sessionHarness(env) === "claude-code") {
        const { sessionTranscript } =
          await import("../../packages/skeleton/src/usage-observation.mjs");
        scratch = claudeHostScratchpad({
          cwd: root,
          session_id: sessionId,
          transcript_path: sessionTranscript(root, { sessionKey: key, env }),
        });
      }
      if (!scratch) continue;
      const granted = grantedSessionRoot(
        scratch,
        grant.kind === "host-scratchpad" ? "/tmp" : tmpdir(),
      );
      if (
        !granted.cause &&
        existsSync(granted.physical) &&
        containedRegularFile(path, granted.physical)
      )
        return JSON.parse(readFileSync(path, "utf8"));
    }
  } catch {
    // Unavailable session or grant evidence grants no outside request path.
  }
  throw new Error(refusal);
}

// Public sources only. Refuse links rather than traversing into private intake or
// outside the checkout. The collector never reads local adjacent-item prose.
function safePath(root, path) {
  requireFollowup(
    !path.startsWith("/") &&
      path.split("/").every((part) => part && part !== "." && part !== ".."),
    "invalid public path",
  );
  let current = root;
  for (const part of path.split("/")) {
    current = join(current, part);
    let info;
    try {
      info = lstatSync(current);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    if (info)
      requireFollowup(!info.isSymbolicLink(), `symbolic link at ${path}`);
  }
  return current;
}
function markdownFiles(root, directory) {
  const path = safePath(root, directory);
  if (!existsSync(path)) return [];
  return readdirSync(path, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const child = `${directory}/${entry.name}`;
      safePath(root, child);
      if (entry.isDirectory())
        return ["archive", "refutations"].includes(entry.name)
          ? []
          : markdownFiles(root, child);
      return entry.isFile() && entry.name.endsWith(".md") ? [child] : [];
    });
}

const decisionKey = (row) => `decision:${row.path}#${row.id.toLowerCase()}`;
const decisionBody = (decision, observations) =>
  encode(
    observations.length
      ? { ...decision, reopeningObservations: observations }
      : decision,
  );

export function collectFollowupSources(root) {
  const found = new Map();
  const add = (
    kind,
    path,
    locator,
    title,
    body,
    fragment = locator.split("::")[0],
  ) => {
    const key = `${kind}:${path}#${locator}`;
    requireFollowup(
      !found.has(key),
      `ambiguous source identity at ${path}#${locator}`,
    );
    found.set(key, {
      key,
      kind,
      source: {
        hash: hash(body),
        ref: `${path}#${fragment}`,
        title: withoutHomeDirectories(titleExcerpt(title.replace(/\*|`/g, ""))),
        summary: withoutHomeDirectories(compact(body, 700)),
        missing: false,
      },
    });
  };
  const files = [
    ...markdownFiles(root, docRelative(root, "product")),
    ...markdownFiles(root, docRelative(root, "planning")),
  ];
  // A moved document keeps its candidates' identities: the register names
  // the path each was written at, and the move map says where it is now.
  const moved = moveIndex(root).from;
  for (const file of files) {
    const path = moved.get(file) ?? file;
    const body = readFileSync(safePath(root, file), "utf8");
    // The pinned parser reads the document, so a candidate is a real heading
    // and an item a real list item, never a line of a fenced example.
    const tree = parseMarkdown(body);
    // A candidate item is a dash or numbered item at the left margin; any
    // other line up to the next one is part of its text.
    const items = markdownListItems(body, tree).filter(
      (item) =>
        (item.start === 0 || body[item.start - 1] === "\n") &&
        (item.marker === "-" || (item.ordered && item.marker.endsWith("."))),
    );
    // The bold text that opens an item names it.
    const leads = markdownFields(body, tree);
    const leadTitle = (item) =>
      leads.find(
        (field) =>
          field.start > item.start &&
          field.start < item.end &&
          !body.slice(item.start + item.marker.length, field.start).trim(),
      )?.raw;
    const seenAnchors = new Map();
    for (const heading of markdownSections(body, tree)) {
      const label = heading.title;
      const stem = anchor(label),
        ordinal = seenAnchors.get(stem) ?? 0;
      seenAnchors.set(stem, ordinal + 1);
      const locator = `${stem}${ordinal ? `-${ordinal}` : ""}`;
      if (
        !/^(?:candidates?\b|follow-ups?(?:\s*[—:–-]|$)|(?:preserved )?unallocated\b|deferred work\b|declined candidates\b)/i.test(
          label,
        ) &&
        !/\(candidate\)$|—.*\bcandidate(?: trial)?$/i.test(label)
      )
        continue;
      const end = heading.bodyEnd;
      const section = body.slice(heading.start, end).trim();
      if (
        /\b(candidates|follow-ups?|deferred work|unallocated)\b/i.test(label)
      ) {
        const listed = items.filter(
          (item) => item.start > heading.start && item.start < end,
        );
        if (listed.length) {
          listed.forEach((entry, j) => {
            const item = body
              .slice(entry.start, listed[j + 1]?.start ?? end)
              .trim();
            const title = leadTitle(entry) ?? entry.text.split("\n")[0];
            add(
              "candidate",
              path,
              `${locator}::${hash(compact(title, 2000))}`,
              title,
              item,
            );
          });
          continue;
        }
      }
      add("candidate", path, locator, label, section);
    }
  }
  const evidence = safePath(root, docRelative(root, "evidence"));
  if (existsSync(evidence))
    for (const name of readdirSync(evidence).filter((name) =>
      /^WO-\d{3}$/.test(name),
    ))
      safePath(root, docRelative(root, "evidence", `${name}/decisions.md`));
  const decisions = readDecisions(root);
  for (const row of decisions.filter((row) => row.reopens))
    requireFollowup(
      decisions.some((decision) => decision.id === row.reopens.decisionId),
      `${row.id}: reopened decision ${row.reopens.decisionId} is missing`,
    );
  for (const decision of decisions) {
    const observations = decisions.filter(
      (row) => row.reopens?.decisionId === decision.id,
    );
    if (!decision.followup && !observations.length) continue;
    add(
      "decision",
      decision.path,
      decision.id.toLowerCase(),
      `${decision.id}: ${decision.followup ?? decision.decision}`,
      decisionBody(decision, observations),
      decision.anchor ?? decision.id.toLowerCase(),
    );
  }
  return [...found.values()].sort((a, b) => a.key.localeCompare(b.key));
}

const empty = () => ({ schemaVersion: 1, entries: [] });
const sourceId = (key) => `FUP-${hash(key).slice(0, 16)}`;
export function followupStatus(entry) {
  const disposition = entry.dispositions.at(-1);
  return disposition?.sourceRevision === entry.revisions.length
    ? disposition.status
    : entry.dispositions.length || entry.revisions.at(-1).missing
      ? "needs-review"
      : "untriaged";
}
function validate(state, roots) {
  requireFollowup(
    exact(state, ["schemaVersion", "entries"]) &&
      state.schemaVersion === 1 &&
      Array.isArray(state.entries),
    "invalid register",
  );
  const sourceRoots = ["product", "planning", "evidence"].map((key) =>
    RegExp.escape(roots[key]),
  );
  const sourceRef = new RegExp(`^(?:${sourceRoots.join("|")})/.+\\.md#`);
  const keys = new Set();
  const ids = new Set();
  for (const [index, entry] of state.entries.entries()) {
    requireFollowup(
      exact(entry, ["id", "key", "kind", "revisions", "dispositions"]) &&
        (entry.id === `FUP-${String(index + 1).padStart(4, "0")}` ||
          entry.id === sourceId(entry.key)) &&
        !ids.has(entry.id) &&
        text(entry.key) &&
        !keys.has(entry.key) &&
        ["candidate", "decision"].includes(entry.kind) &&
        Array.isArray(entry.revisions) &&
        entry.revisions.length &&
        Array.isArray(entry.dispositions),
      "invalid or duplicate entry identity",
    );
    keys.add(entry.key);
    ids.add(entry.id);
    for (const rev of entry.revisions)
      requireFollowup(
        exact(rev, ["hash", "ref", "title", "summary", "missing"]) &&
          (rev.hash === null
            ? rev.missing === true
            : /^[a-f0-9]{64}$/.test(rev.hash)) &&
          text(rev.ref) &&
          sourceRef.test(rev.ref) &&
          text(rev.title, 200) &&
          text(rev.summary, 700) &&
          typeof rev.missing === "boolean",
        `${entry.id}: invalid source revision`,
      );
    for (const disposition of entry.dispositions)
      requireFollowup(
        exact(disposition, [
          "sourceRevision",
          "status",
          "reason",
          "reopenWhen",
          "targets",
          "at",
        ]) &&
          Number.isSafeInteger(disposition.sourceRevision) &&
          disposition.sourceRevision > 0 &&
          disposition.sourceRevision <= entry.revisions.length &&
          statuses.has(disposition.status) &&
          text(disposition.reason) &&
          (disposition.status === "open"
            ? disposition.reopenWhen === null
            : text(disposition.reopenWhen)) &&
          Array.isArray(disposition.targets) &&
          disposition.targets.every((target) => text(target, 100)) &&
          text(disposition.at, 40) &&
          Number.isFinite(Date.parse(disposition.at)),
        `${entry.id}: invalid disposition or reopening condition`,
      );
  }
  for (const entry of state.entries) {
    for (const disposition of entry.dispositions) {
      const targets = disposition.targets;
      requireFollowup(
        disposition.status === "allocated"
          ? targets.length > 0 &&
              targets.every((target) => /^WO-\d{3}$/.test(target))
          : disposition.status === "duplicate"
            ? targets.length === 1 &&
              targets[0] !== entry.id &&
              state.entries.some((other) => other.id === targets[0])
            : targets.length === 0,
        `${entry.id}: invalid disposition targets`,
      );
    }
    const seen = new Set([entry.id]);
    let next = entry;
    while (followupStatus(next) === "duplicate") {
      const target = next.dispositions.at(-1).targets[0];
      requireFollowup(!seen.has(target), "duplicate cycle");
      seen.add(target);
      next = state.entries.find((other) => other.id === target);
    }
  }
  return state;
}
function committedState(
  root,
  revision = "HEAD",
  roots = loadConfig(root).roots,
) {
  const result = spawnGit(
    ["show", `${revision}:${roots.planning}/followups.json`],
    {
      cwd: root,
      encoding: "utf8",
      maxBuffer: 32 * 1024 * 1024,
    },
  );
  return result.status === 0
    ? validate(JSON.parse(result.stdout), roots)
    : empty();
}
const projectedRevision = (revision) => ({
  ...revision,
  title: withoutHomeDirectories(revision.title),
  summary: withoutHomeDirectories(revision.summary),
});

function retained(previous, current) {
  for (const before of previous.entries) {
    const after = current.entries.find((entry) => entry.id === before.id);
    requireFollowup(
      after &&
        after.key === before.key &&
        after.kind === before.kind &&
        before.revisions.every(
          (revision, index) =>
            encode(after.revisions[index]) === encode(revision) ||
            encode(after.revisions[index]) ===
              encode(projectedRevision(revision)),
        ) &&
        encode(after.dispositions.slice(0, before.dispositions.length)) ===
          encode(before.dispositions),
      `${before.id}: committed source or disposition history was removed or rewritten`,
    );
  }
}
/** The register as it is on disk. `targets: false` leaves out the check
 * that every allocation names a filed order: a batch reads the register that
 * way and makes the check once, on the state it produces. */
export function readFollowups(root, { targets = true } = {}) {
  const path = safePath(root, followupsPath(root));
  const state = existsSync(path)
    ? validate(JSON.parse(readFileSync(path, "utf8")), loadConfig(root).roots)
    : empty();
  retained(committedState(root), state);
  if (targets) requireAllocationTargets(root, state);
  return state;
}

/** Lists follow-ups without a settlement for the current decision and its reopenings. */
export function openDecisionIds(root, decisions, revision, roots) {
  const actions = decisions.filter((row) => row.followup);
  if (!actions.length) return [];
  const register = revision
    ? committedState(root, revision, roots)
    : readFollowups(root, { targets: false });
  const settled = new Map(
    register.entries
      .filter(
        (entry) =>
          entry.kind === "decision" && followupStatus(entry) === "settled",
      )
      .map((entry) => [entry.key, entry.revisions.at(-1).hash]),
  );
  if (!actions.some((row) => settled.has(decisionKey(row))))
    return actions.map((row) => row.id);
  const observations = readDecisions(root, { revision, roots }).filter(
    (row) => row.reopens,
  );
  return actions
    .filter((row) => {
      const reopenings = observations.filter(
        (other) => other.reopens?.decisionId === row.id,
      );
      return (
        settled.get(decisionKey(row)) !== hash(decisionBody(row, reopenings))
      );
    })
    .map((row) => row.id);
}

// Entry identities, not line positions, define the register union. Histories
// must be compatible prefixes; divergent edits to the same history require
// an explicit disposition rather than renumbering past source revisions.
export function unionFollowups(primary, secondary, root) {
  const roots = root ? checkoutRoots(root) : defaultRoots();
  const result = structuredClone(validate(primary, roots));
  for (const entry of result.entries)
    entry.revisions = entry.revisions.map(projectedRevision);
  validate(secondary, roots);
  const longer = (a, b, id) => {
    const length = Math.min(a.length, b.length);
    requireFollowup(
      encode(a.slice(0, length)) === encode(b.slice(0, length)),
      `${id}: divergent history needs authored resolution`,
    );
    return structuredClone(a.length >= b.length ? a : b);
  };
  for (const source of secondary.entries) {
    const entry = {
      ...source,
      revisions: source.revisions.map(projectedRevision),
    };
    const prior = result.entries.find((row) => row.id === entry.id);
    if (!prior) result.entries.push(structuredClone(entry));
    else {
      requireFollowup(
        prior.key === entry.key && prior.kind === entry.kind,
        `${entry.id}: incompatible identity`,
      );
      prior.revisions = longer(prior.revisions, entry.revisions, entry.id);
      prior.dispositions = longer(
        prior.dispositions,
        entry.dispositions,
        entry.id,
      );
    }
  }
  return validate(result, roots);
}
function requireAllocationTargets(root, state) {
  for (const entry of state.entries.filter(
    (entry) => followupStatus(entry) === "allocated",
  ))
    for (const target of entry.dispositions.at(-1).targets) {
      const directory = safePath(root, docRelative(root, "workOrders"));
      requireFollowup(
        existsSync(directory) &&
          readdirSync(directory).some(
            (name) =>
              name.startsWith(`${target}-`) &&
              name.endsWith(".md") &&
              lstatSync(
                safePath(root, docRelative(root, "workOrders", `${name}`)),
              ).isFile(),
          ),
        `allocation target ${target} has no filed work order (row ${entry.id})`,
      );
    }
}
function projected(root, options) {
  const state = readFollowups(root, options),
    sources = collectFollowupSources(root),
    present = new Set(sources.map((row) => row.key));
  const created = [],
    retired = [];
  // Displayed excerpts are projections; source identity and disposition history
  // stay unchanged when a private home prefix is replaced with its placeholder.
  for (const entry of state.entries)
    entry.revisions = entry.revisions.map(projectedRevision);
  for (const row of sources) {
    let entry = state.entries.find((entry) => entry.key === row.key);
    if (!entry) {
      entry = {
        // Source-derived identities keep new items distinct across worktrees.
        // The first imported register's numeric identities remain valid.
        id: sourceId(row.key),
        key: row.key,
        kind: row.kind,
        revisions: [],
        dispositions: [],
      };
      state.entries.push(entry);
      if (entry.kind === "candidate") created.push(entry);
    }
    // A title-excerpt change alone must not reopen a disposition. The raw
    // source hash continues to carry identity after display normalization.
    const identity = (source) =>
      source &&
      Object.fromEntries(
        Object.entries(source).filter(([key]) => key !== "title"),
      );
    if (
      encode(identity(entry.revisions.at(-1))) !== encode(identity(row.source))
    )
      entry.revisions.push(row.source);
  }
  for (const entry of state.entries)
    // Migration decision rows retain their source history until explicitly
    // nominated or reopened. Removing the old harvest rule is not a missing source.
    if (
      entry.kind !== "decision" &&
      !present.has(entry.key) &&
      !entry.revisions.at(-1).missing
    ) {
      entry.revisions.push({
        ...entry.revisions.at(-1),
        hash: null,
        missing: true,
      });
      if (entry.kind === "candidate") retired.push(entry);
    }
  // A reader can change a title's key without changing the source item.
  // Carry only a unique pair created and retired by this projection, with
  // a disposition that was current before retirement. Older missing rows
  // and changed bodies remain for an explicit judgment.
  const sameSource = (old, fresh) => {
    const before = old.revisions.at(-2),
      after = fresh.revisions[0];
    return before.ref === after.ref && before.hash === after.hash;
  };
  for (const old of retired) {
    const matches = created.filter((fresh) => sameSource(old, fresh));
    const latest = old.dispositions.at(-1);
    if (
      matches.length !== 1 ||
      latest?.sourceRevision !== old.revisions.length - 1
    )
      continue;
    const fresh = matches[0];
    if (retired.filter((entry) => sameSource(entry, fresh)).length !== 1)
      continue;
    fresh.dispositions = old.dispositions.map((disposition) => ({
      ...disposition,
      sourceRevision: 1,
      targets: [...disposition.targets],
    }));
    old.dispositions.push({
      sourceRevision: old.revisions.length,
      status: "duplicate",
      reason:
        "The candidate's key changed while its source body and section stayed the same.",
      reopenWhen: "The candidate's source changes.",
      targets: [fresh.id],
      at: latest.at,
    });
  }
  return validate(state, loadConfig(root).roots);
}
function persist(root, state) {
  const path = safePath(root, followupsPath(root)),
    temporary = safePath(root, `${followupsPath(root)}.tmp`);
  screenLocalTerms(root, [{ name: followupsPath(root), text: encode(state) }]);
  writeFileSync(temporary, encode(state), { flag: "wx" });
  renameSync(temporary, path);
}
function withLock(root, fn) {
  const directory = safePath(root, docRelative(root, "planning"));
  mkdirSync(directory, { recursive: true });
  const lock = safePath(root, `${followupsPath(root)}.lock`);
  try {
    mkdirSync(lock);
  } catch {
    throw new Error(
      "Planning follow-ups: writer active; inspect interrupted writer before retrying",
    );
  }
  try {
    return fn();
  } finally {
    rmdirSync(lock);
  }
}
export function syncFollowups(root, { check = false, targets = true } = {}) {
  const run = () => {
    const state = projected(root, { targets }),
      path = safePath(root, followupsPath(root));
    if (
      !existsSync(path) &&
      !state.entries.length &&
      !committedState(root).entries.length
    )
      return state;
    if (check)
      requireFollowup(
        existsSync(path) && readFileSync(path, "utf8") === encode(state),
        "register is stale; run npm run meta or npm run plan -- followups --sync",
      );
    else if (!existsSync(path) || readFileSync(path, "utf8") !== encode(state))
      persist(root, state);
    return state;
  };
  return check ? run() : withLock(root, run);
}
const timestamp = () => new Date().toISOString();
// One request against the state in hand and the revision its planner read.
function dispose(root, state, revision, request, at) {
  requireFollowup(
    exact(request, [
      "expectedRevision",
      "id",
      "sourceRevision",
      "status",
      "reason",
      "reopenWhen",
      "targets",
    ]) && request.expectedRevision === revision,
    `stale register revision or request shape; reread follow-ups at register revision ${revision}`,
  );
  const entry = state.entries.find((row) => row.id === request.id);
  requireFollowup(
    entry && request.sourceRevision === entry.revisions.length,
    "missing item or stale source revision",
  );
  const { expectedRevision, id, ...disposition } = request;
  entry.dispositions.push({ ...disposition, at });
  validate(state, loadConfig(root).roots);
  return entry;
}
// One request is a batch of one: its allocation targets are judged on the
// register it produces, so a request that re-disposes the one row naming a
// removed order applies, and one that leaves such a row is refused.
export function disposeFollowup(root, request, { now = timestamp } = {}) {
  return withLock(root, () => {
    const state = syncFollowups(root, { check: true, targets: false });
    const entry = dispose(root, state, hash(state), request, now());
    try {
      requireAllocationTargets(root, state);
    } catch (error) {
      throw new Error(`${error.message}; nothing was written`);
    }
    persist(root, state);
    return {
      id: entry.id,
      status: followupStatus(entry),
      revision: hash(state),
    };
  });
}
// A batch binds every request to the one revision its planner read. Each is
// judged against the state the earlier ones produce; the register is written
// once, after the last, so one invalid request writes nothing. Allocation
// targets are judged on the register the whole batch produces, once, before
// it is written: a batch that re-disposes a row and the change that removes
// the order the row named can then land together, and a batch whose result
// still names an order with no file is refused naming the row.
export function disposeFollowups(root, requests, { now = timestamp } = {}) {
  return withLock(root, () => {
    const state = syncFollowups(root, { check: true, targets: false }),
      revision = hash(state);
    requireFollowup(
      Array.isArray(requests) && requests.length > 0,
      "a batch names at least one request",
    );
    const applied = requests.map((request, index) => {
      try {
        const entry = dispose(root, state, revision, request, now());
        // The register is screened whole when it is written; screening each
        // request's own text first lets a refusal name the request.
        screenLocalTerms(root, [
          {
            name: `request index ${index}`,
            text: `${request.reason}\n${request.reopenWhen ?? ""}`,
          },
        ]);
        return { id: entry.id, status: followupStatus(entry) };
      } catch (error) {
        throw new Error(
          `${error.message} (request index ${index}; nothing was written)`,
        );
      }
    });
    try {
      requireAllocationTargets(root, state);
    } catch (error) {
      throw new Error(`${error.message}; nothing was written`);
    }
    persist(root, state);
    return { applied, revision: hash(state) };
  });
}
// Current decision records by register key, with the link their heading resolves.
const decisionSources = (root) =>
  new Map(
    readDecisions(root).map((row) => [
      decisionKey(row),
      { row, ref: `${row.path}#${row.anchor ?? row.id.toLowerCase()}` },
    ]),
  );
const feedRow = (entry, decisions) => {
  const source = entry.revisions.at(-1),
    disposition = entry.dispositions.at(-1);
  return {
    id: entry.id,
    status: followupStatus(entry),
    sourceRevision: entry.revisions.length,
    title: source.title,
    source: decisions.get(entry.key)?.ref ?? source.ref,
    sourceMissing: source.missing,
    reason: disposition ? compact(disposition.reason, 220) : null,
    reopenWhen: disposition?.reopenWhen
      ? compact(disposition.reopenWhen, 220)
      : null,
  };
};
const pendingRank = { "needs-review": 0, open: 1, deferred: 2, untriaged: 3 };
const pendingOrder = (a, b) =>
  pendingRank[followupStatus(a)] - pendingRank[followupStatus(b)] ||
  a.id.localeCompare(b.id);
export function planningFollowups(root, { cursor = null, all = false } = {}) {
  const state = syncFollowups(root, { check: true }),
    revision = hash(state);
  const selected = state.entries.filter(
    (entry) => all || !closed.has(followupStatus(entry)),
  );
  if (!all) selected.sort(pendingOrder);
  let offset = 0;
  if (cursor !== null) {
    const match = /^([a-f0-9]{64}):(pending|all):(\d+)$/.exec(cursor);
    requireFollowup(
      match &&
        match[1] === revision &&
        match[2] === (all ? "all" : "pending") &&
        Number.isSafeInteger(Number(match[3])) &&
        Number(match[3]) <= selected.length,
      "stale or invalid page cursor; restart follow-ups",
    );
    offset = Number(match[3]);
  }
  const counts = {};
  for (const entry of state.entries)
    counts[followupStatus(entry)] = (counts[followupStatus(entry)] ?? 0) + 1;
  const decisions = decisionSources(root);
  const rows = selected
    .slice(offset, offset + 8)
    .map((entry) => feedRow(entry, decisions));
  const page = {
    revision,
    coverage:
      "Formal candidate/follow-up/deferred headings in current product and planning documents, their top-level list items, and decision records naming an action or an observed reopening. Historical register rows are retained. Archive snapshots, refutation receipts, private intake and unstructured legacy prose are not claimed as reconciled.",
    total: state.entries.length,
    counts,
    pending: state.entries.filter((entry) => !closed.has(followupStatus(entry)))
      .length,
    showing: all ? "all" : "pending",
    rows,
    next: null,
  };
  const next = () =>
    offset + rows.length < selected.length
      ? `npm run plan -- followups${all ? " --all" : ""} --cursor ${revision}:${all ? "all" : "pending"}:${offset + rows.length}`
      : null;
  return bounded(page, next);
}
// Rows drop from the end until the page fits its budget; the continuation
// then names the first row that was dropped. `plan failures` pages under the
// same bound (WO-172).
export function bounded(
  page,
  next,
  row = "one follow-up",
  require = requireFollowup,
) {
  page.next = next();
  while (Buffer.byteLength(encode(page)) > 8192 && page.rows.length > 1) {
    page.rows.pop();
    page.next = next();
  }
  require(Buffer.byteLength(encode(page)) <=
    8192, `${row} exceeds the planning page budget`);
  return page;
}

// The files a worktree changes: tracked differences from its merge base with
// main, and untracked files, because an order's work stays uncommitted until
// final review. A stale local main and origin/main are read together so the
// base is the nearest one.
export function changedAgainstMain(root, { required = true } = {}) {
  const refs = ["main", "origin/main"].filter(
    (ref) =>
      spawnGit(["rev-parse", "--verify", "--quiet", `${ref}^{commit}`], {
        cwd: root,
      }).status === 0,
  );
  if (!refs.length && !required) return { base: null, paths: [] };
  requireFollowup(refs.length, "no main to compare with; name the paths");
  const base = runGit(root, ["merge-base", "HEAD", ...refs]);
  return {
    base,
    paths: [
      ...new Set([
        // Both names of a renamed file, whatever diff.renames is set to.
        ...runGitPathList(root, [
          "diff",
          "--name-only",
          "--no-renames",
          "-z",
          base,
          "--",
        ]),
        ...runGitPathList(root, [
          "ls-files",
          "--others",
          "--exclude-standard",
          "-z",
        ]),
      ]),
    ].sort(),
  };
}
// A path is named where its base name stands as a whole name and the path
// written around it agrees with the path's own trailing components: the whole
// path or a shorter tail of it such as its base name. A written path's leading
// parent steps (../) are dropped first, so a relative link names the path it
// resolves to. A given path may be a tail itself, so a longer written path
// that ends in it names it too; a changed file is whole, and a longer written
// path is another file. Another file of the same base name, or a longer name,
// is never named.
const namesPath = (value, path, whole) => {
  const parts = path.split("/"),
    base = parts.at(-1);
  for (
    let at = value.indexOf(base);
    at !== -1;
    at = value.indexOf(base, at + 1)
  ) {
    if (/^(?:[\w-]|\.\w)/.test(value.slice(at + base.length))) continue;
    let start = at;
    while (start > 0 && /[\w@./-]/.test(value[start - 1])) start--;
    const written = value
      .slice(start, at + base.length)
      .split("/")
      .filter((part) => part && part !== ".");
    while (written[0] === "..") written.shift();
    if (whole && written.length > parts.length) continue;
    const length = Math.min(written.length, parts.length);
    if (written.slice(-length).join("/") === parts.slice(-length).join("/"))
      return true;
  }
  return false;
};
const namesOrder = (value, order) =>
  new RegExp(`(?<![\\w-])${order}(?!\\d)`).test(value);
const matchNote =
  "Textual match, a pointer for judgment and never a verdict: a pending row is listed when its source title or summary, its decision's followup or reopenWhen, or its latest disposition names a given path, a trailing part of it such as its base name, or a given order. A false match costs one row read; a row that names its seam in other words is not listed.";

// The pending rows a change, a file list or an order touches (WO-169). `whole`
// says the paths are this checkout's own files, as a change's are.
export function touchingFollowups(
  root,
  {
    paths = [],
    orders = [],
    whole = false,
    cursor = null,
    continuation = null,
  } = {},
) {
  const state = syncFollowups(root, { check: true }),
    revision = hash(state);
  const terms = {
    paths: [
      ...new Set(
        paths.map((path) => path.replace(/^(?:\.\/)+/, "").replace(/\/+$/, "")),
      ),
    ].sort(),
    orders: [...new Set(orders)].sort(),
  };
  // A changed file's name is what Git reports; only a given term is judged.
  requireFollowup(
    (whole ||
      terms.paths.every((path) => text(path) && !path.startsWith("-"))) &&
      terms.orders.every((order) => /^WO-\d{3}$/.test(order)),
    "touching takes paths and WO-NNN identifiers",
  );
  const decisions = decisionSources(root);
  const pending = state.entries.filter(
    (entry) => !closed.has(followupStatus(entry)),
  );
  const selected = pending.sort(pendingOrder).flatMap((entry) => {
    const source = entry.revisions.at(-1),
      decision = decisions.get(entry.key)?.row,
      disposition = entry.dispositions.at(-1);
    const named = [
      source.title,
      source.summary,
      decision?.followup,
      typeof decision?.reopenWhen === "object"
        ? JSON.stringify(decision.reopenWhen)
        : decision?.reopenWhen,
      disposition?.reason,
      disposition?.reopenWhen,
    ]
      .filter((value) => typeof value === "string")
      .join("\n");
    const matched = [
      ...terms.paths.filter((path) => namesPath(named, path, whole)),
      ...terms.orders.filter((order) => namesOrder(named, order)),
    ];
    return matched.length ? [{ entry, matched }] : [];
  });
  const identity = hash({ ...terms, whole }).slice(0, 16);
  let offset = 0;
  if (cursor !== null) {
    const match = /^([a-f0-9]{64}):touching-([a-f0-9]{16}):(\d+)$/.exec(cursor);
    requireFollowup(
      match &&
        match[1] === revision &&
        match[2] === identity &&
        Number.isSafeInteger(Number(match[3])) &&
        Number(match[3]) <= selected.length,
      "stale or invalid page cursor; restart follow-ups --touching",
    );
    offset = Number(match[3]);
  }
  const page = {
    revision,
    match: matchNote,
    touching: { paths: terms.paths.length, orders: terms.orders },
    pending: pending.length,
    matched: selected.length,
    // A row lists its first terms and counts the rest, so its size does not
    // grow with the change and one row cannot exceed the page.
    rows: selected.slice(offset, offset + 8).map(({ entry, matched }) => ({
      ...feedRow(entry, decisions),
      matched: matched.slice(0, 4),
      ...(matched.length > 4 ? { matchedCount: matched.length } : {}),
    })),
    next: null,
  };
  return bounded(page, () =>
    offset + page.rows.length < selected.length
      ? `npm run plan -- followups --touching${continuation ? ` ${continuation}` : ""} --cursor ${revision}:touching-${identity}:${offset + page.rows.length}`
      : null,
  );
}

// Every pending row whole, for a pass that must read the register: the page
// bound and the 220-character clip belong to the feed, not to this file.
export function exportFollowups(root, { all = false } = {}) {
  const state = syncFollowups(root, { check: true });
  const decisions = decisionSources(root);
  const counts = {};
  for (const entry of state.entries)
    counts[followupStatus(entry)] = (counts[followupStatus(entry)] ?? 0) + 1;
  const selected = state.entries.filter(
    (entry) => all || !closed.has(followupStatus(entry)),
  );
  if (!all) selected.sort(pendingOrder);
  return {
    revision: hash(state),
    total: state.entries.length,
    counts,
    pending: state.entries.filter((entry) => !closed.has(followupStatus(entry)))
      .length,
    showing: all ? "all" : "pending",
    rows: selected.map((entry) => {
      const source = entry.revisions.at(-1),
        decision = decisions.get(entry.key);
      return {
        id: entry.id,
        status: followupStatus(entry),
        kind: entry.kind,
        sourceRevision: entry.revisions.length,
        source: decision?.ref ?? source.ref,
        sourceMissing: source.missing,
        title: source.title,
        ...(decision
          ? {
              decision: decision.row.decision,
              followup: decision.row.followup ?? null,
              reopenWhen: decision.row.reopenWhen,
            }
          : { summary: source.summary }),
        dispositions: entry.dispositions,
      };
    }),
  };
}
export function requirePlanningHandoffs(root, workOrder) {
  const queue = readAdjacentQueue(root, workOrder);
  const pending = queue.items.filter((item) =>
    ["queued", "running"].includes(item.status),
  );
  requireFollowup(
    pending.length === 0,
    `unresolved adjacent work: ${pending.map((item) => `${item.id} (${item.status})`).join(", ")}; complete or explicitly dispose each item before handoff`,
  );
  const deferred = queue.items.filter((item) => item.status === "deferred");
  if (!deferred.length) return [];
  const state = syncFollowups(root, { check: true });
  return deferred.map((item) => {
    requireFollowup(
      currentFollowupTarget(state, item.disposition?.target),
      `${item.id}: deferred work needs a current public FUP identifier as its target; synthesize a public candidate or decision, sync, then link it (a retarget action, also at final review) without copying local prose`,
    );
    return { item: item.id, followup: item.disposition.target };
  });
}
// A deferral's public destination: present, live and not closed, following
// duplicate dispositions to the row that carries the work.
export function currentFollowupTarget(state, id) {
  const entry = state.entries.find((row) => row.id === id);
  let destination = entry;
  while (destination && followupStatus(destination) === "duplicate")
    destination = state.entries.find(
      (row) => row.id === destination.dispositions.at(-1).targets[0],
    );
  return Boolean(
    entry &&
    destination &&
    !entry.revisions.at(-1).missing &&
    !destination.revisions.at(-1).missing &&
    !["settled", "declined"].includes(followupStatus(destination)),
  );
}
