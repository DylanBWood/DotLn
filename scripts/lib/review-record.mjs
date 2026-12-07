// A review is accepted under the worker store's lock. Its human-readable
// projections can be reproduced from the binding and the admitted batches.
import { createRequire } from "node:module";
import {
  existsSync,
  lstatSync,
  readFileSync,
  realpathSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { docPath } from "./config.mjs";
import { containedRegularFile } from "./paths.mjs";
import { sha256Hex as sha256 } from "./helpers.mjs";
import { runGit } from "./git.mjs";
import { journalLane } from "./worktree-removal.mjs";

const require = createRequire(import.meta.url);
const protocol = () =>
  require("../../packages/skeleton/dist/src/change-review-protocol.js");
export const parseReviewJson = (text) => protocol().parseChangeReviewJson(text);
export const reviewRepository = (root) =>
  sha256(
    realpathSync(
      resolve(root, runGit(root, ["rev-parse", "--git-common-dir"])),
    ),
  );
export const digestOf = (value) => sha256(JSON.stringify(value));
const seal = (value) => ({ digest: digestOf(value), value });
const unavailable = (reason) => {
  throw new Error("review result unavailable: " + reason);
};

function readSealed(directory, name) {
  const file = join(directory, name);
  if (!containedRegularFile(file, directory)) unavailable("missing " + name);
  try {
    const record = JSON.parse(readFileSync(file, "utf8"));
    if (record.digest === digestOf(record.value)) return record;
  } catch {
    /* A torn value cannot identify accepted bytes. */
  }
  return unavailable("digest differs for " + name);
}

export function reviewDirectory(root, address) {
  const base = docPath(root, "control", "local/reviews");
  const directory = resolve(base, address + ".requests");
  if (
    !directory.startsWith(resolve(base) + sep) ||
    relative(base, directory) !== address + ".requests"
  )
    unavailable("request address");
  // Check existing ancestors even when a not-yet-created leaf has none.
  let cursor = root;
  for (const part of relative(root, directory).split(sep)) {
    cursor = join(cursor, part);
    const stat = lstatSync(cursor, { throwIfNoEntry: false });
    if (stat && !stat.isDirectory()) unavailable("request directory");
  }
  return directory;
}

export async function withReviewWriter(directory, act) {
  const {
    WorkerStore,
  } = require("../../packages/skeleton/dist/src/worker-store.js");
  const store = new WorkerStore(directory);
  for (let attempt = 0; ; attempt++) {
    try {
      store.acquire();
      break;
    } catch (error) {
      if (
        attempt >= 200 ||
        !/already has a live host|recovery is busy/u.test(error.message)
      )
        throw error;
      await delay(10);
    }
  }
  try {
    return await act(store);
  } finally {
    store.release();
  }
}

export function bindReview(store, binding) {
  const sealed = seal(binding);
  if (existsSync(join(store.directory, "binding.json"))) {
    const old = readSealed(store.directory, "binding.json");
    if (old.digest !== sealed.digest)
      throw new Error("this round already has a different prepared request");
    return old;
  }
  store.saveReviewRecord("binding.json", sealed);
  return sealed;
}

export function contextFor(bound, index) {
  const { value: binding, digest } = bound;
  const batch = binding.batches[index];
  if (!batch) unavailable("batch assignment");
  return {
    ...binding.common.review,
    subject: binding.common.subject,
    requestId: binding.address + "/" + batch.number + "-" + digest,
    priorFindingIds: binding.common.priorFindingIds,
    items: batch.items,
    consumerIds: batch.consumerIds,
    ...(batch.recut ? { recut: batch.recut } : {}),
  };
}

export function lookupReview(root, requestId) {
  const parts = /^(.*)\/([1-9]\d*)-([0-9a-f]{64})$/u.exec(requestId);
  if (!parts) unavailable("unknown request");
  const directory = reviewDirectory(root, parts[1]);
  const bound = readSealed(directory, "binding.json");
  const index = Number(parts[2]) - 1;
  if (
    bound.value.repository !== reviewRepository(root) ||
    bound.value.address !== parts[1] ||
    contextFor(bound, index).requestId !== requestId
  )
    unavailable("request binding differs");
  return { directory, bound, index };
}

export function validateBoundResult(root, value, review, orderPath) {
  const result = protocol().validateChangeReviewResult(value, { review });
  const cuts =
    result.recut?.flatMap((row) => (row.ownerCut ? [row.ownerCut] : [])) ?? [];
  if (cuts.length) {
    const text = runGit(
      root,
      [
        "--no-replace-objects",
        "show",
        review.recut.filedRevision + ":" + orderPath,
      ],
      { trim: false },
    );
    if (
      sha256(text) !== review.recut.filedDigest ||
      cuts.some((cut) => !text.includes(cut.passage))
    )
      throw new Error("owner passage is absent from the bound filed order");
  }
  return result;
}

export function acceptedPart(root, directory, bound, index) {
  const name = "accepted-" + (index + 1) + ".json";
  if (!existsSync(join(directory, name))) return null;
  const { value } = readSealed(directory, name);
  const review = contextFor(bound, index);
  if (
    value.bindingDigest !== bound.digest ||
    value.result?.requestId !== review.requestId ||
    !/^[0-9a-f]{64}$/u.test(value.submissionDigest)
  )
    unavailable("accepted binding differs");
  validateBoundResult(root, value.result, review, bound.value.common.orderPath);
  return value;
}

export function acceptPart(
  root,
  store,
  bound,
  index,
  bytes,
  readSubmission,
  observation,
) {
  // Reload the binding while holding the writer lock, immediately before
  // comparing the digest and publishing the sole acceptance at this address.
  if (readSealed(store.directory, "binding.json").digest !== bound.digest)
    unavailable("request binding differs");
  const submissionDigest = sha256(bytes);
  const existing = acceptedPart(root, store.directory, bound, index);
  if (existing) {
    if (existing.submissionDigest !== submissionDigest)
      throw new Error("conflicting result for request");
    return existing;
  }
  const { result, scrub } = readSubmission();
  const kept = validateBoundResult(
    root,
    result,
    contextFor(bound, index),
    bound.value.common.orderPath,
  );
  const acceptance = {
    bindingDigest: bound.digest,
    submissionDigest,
    scrub,
    result: kept,
    observation,
  };
  store.saveReviewRecord("accepted-" + (index + 1) + ".json", seal(acceptance));
  return acceptance;
}

// Reserve the short names first so an overlong name cannot take the ordinal
// of a later declared F1. Use the same rule for historical recheck prefixes.
export function qualifyFindings(findings, prefix, room = 64) {
  const ids = findings.map((row) => prefix + row.id);
  const used = new Set(ids.filter((id) => id.length <= room));
  return findings.map((finding, index) => {
    let id = ids[index];
    if (id.length > room) {
      let ordinal = index + 1;
      do id = prefix + "F" + ordinal++;
      while (used.has(id));
      used.add(id);
    }
    return { ...finding, id };
  });
}
function batchFindings(parts) {
  const room = 64 - "consistency.999.".length;
  return parts.flatMap(({ result }, i) =>
    qualifyFindings(result.findings, "b" + (i + 1) + ".", room),
  );
}
function aggregate(root, bound, parts) {
  if (parts.length === 1) return parts[0].result;
  const { common, batches, address } = bound.value;
  const rechecks = new Map();
  parts.forEach(({ result }, i) => {
    for (const row of result.rechecks) {
      const earlier = rechecks.get(row.id);
      rechecks.set(row.id, {
        id: row.id,
        outcome: earlier?.outcome === "not-held" ? "not-held" : row.outcome,
        note: [earlier?.note, "batch " + (i + 1) + ": " + row.note]
          .filter(Boolean)
          .join("\n"),
      });
    }
  });
  const review = {
    ...contextFor(bound, 0),
    requestId: address + "/" + bound.digest,
    items: batches.flatMap((batch) => batch.items),
    consumerIds: [...new Set(batches.flatMap((batch) => batch.consumerIds))],
  };
  const result = {
    schemaVersion: 2,
    requestId: review.requestId,
    findings: batchFindings(parts),
    rechecks: [...rechecks.values()],
    filesRead: [...new Set(parts.flatMap((part) => part.result.filesRead))],
    report: parts
      .map(
        (part, i) =>
          "## Batch " +
          (i + 1) +
          " of " +
          parts.length +
          "\n\nDocuments: " +
          batches[i].documents.join(", ") +
          ".\n\n" +
          part.result.report,
      )
      .join("\n\n"),
    items: parts.flatMap((part) => part.result.items),
    tracedConsumers: parts.flatMap((part) => part.result.tracedConsumers),
  };
  if (review.recut) {
    review.recut = {
      ...review.recut,
      assignments: batches.flatMap((b) => b.recut.assignments),
    };
    result.recut = parts.flatMap((part) => part.result.recut);
  }
  return validateBoundResult(root, result, review, common.orderPath);
}

function buildRound(root, directory, bound) {
  const { common, batches } = bound.value;
  const parts = batches.map((_, i) => acceptedPart(root, directory, bound, i));
  if (parts.some((part) => !part)) return null;
  const result = aggregate(root, bound, parts);
  const observations = parts.map((p) => p.observation);
  const sum = (xs) =>
    xs.some((x) => x == null) ? null : xs.reduce((n, x) => n + x, 0);
  const first = observations[0];
  const tokens = sum(observations.map((o) => o.tokens.value));
  const changed = [...new Set(observations.flatMap((o) => o.checkout.changed))];
  const witnessed = observations.every((o) => o.checkout.unchanged !== null);
  const record = {
    ...common,
    kind: "change-review-report",
    ...first,
    ...result,
    reviewedTreeSource: "the prepared request",
    bindingDigest: bound.digest,
    submissionDigests: parts.map((p) => p.submissionDigest),
    startedAt: first.startedAt,
    endedAt: observations.at(-1).endedAt,
    durationMs: sum(observations.map((o) => o.durationMs)),
    tokens: {
      value: tokens,
      source: tokens === null ? "unavailable" : first.tokens.source,
    },
    costUsd: sum(observations.map((o) => o.costUsd)),
    turns: sum(observations.map((o) => o.turns)),
    checkout: { unchanged: witnessed ? !changed.length : null, changed },
    brief: batches[0].brief,
    briefSha256: batches[0].briefSha256,
    ...(parts.length > 1
      ? {
          batches: batches.map((b, i) => ({
            number: b.number,
            count: batches.length,
            documents: b.documents,
            brief: b.brief,
            briefLength: b.briefLength,
            briefSha256: b.briefSha256,
            episodeId: observations[i].episodeId,
            ...observations[i],
          })),
        }
      : {}),
  };
  return { record, result };
}

export function projection(root, directory, bound, renderReport) {
  const record = buildRound(root, directory, bound)?.record;
  if (!record) return { status: "incomplete", report: null, record: null };
  const base = directory.slice(0, -".requests".length);
  for (const [ext, contents] of [
    ["json", JSON.stringify(record, null, 2) + "\n"],
    ["md", renderReport(record, relative(root, base + ".md"))],
  ]) {
    const file = base + "." + ext;
    if (existsSync(file)) {
      if (!lstatSync(file).isFile())
        throw new Error("review view requires a regular file");
      if (readFileSync(file, "utf8") === contents) continue;
      if (ext === "json") unavailable("filed result differs from acceptance");
    }
    const temporary = file + "." + randomUUID() + ".prepare";
    writeFileSync(temporary, contents, { flag: "wx", mode: 0o600 });
    renameSync(temporary, file);
  }
  return {
    status: "completed",
    record: relative(root, base + ".json"),
    report: relative(root, base + ".md"),
    findings: record.findings.length,
    blocking: record.findings.filter((f) => f.severity === "blocking").length,
    ...(record.batches ? { batches: record.batches.length } : {}),
    durationMs: record.durationMs,
  };
}

/** A crash can leave all accepted batches on disk before the report view
 * is filed. That completed re-cut cannot silently give way to an older pair. */
export function requireRecutProjection(root, directory, activation) {
  if (!containedRegularFile(join(directory, "binding.json"), root)) return;
  const bound = readSealed(directory, "binding.json");
  const batches = bound.value.batches;
  if (batches[0]?.recut?.activation !== activation) return;
  if (
    batches.every((_, i) =>
      existsSync(join(directory, "accepted-" + (i + 1) + ".json")),
    )
  )
    throw new Error(
      "accepted " +
        batches[0].recut.role +
        " round needs its report: npm run worker -- record --recover --request " +
        contextFor(bound, 0).requestId,
    );
}

export function readAcceptedReview(root, path) {
  const file = resolve(root, path.replace(/\.md$/u, ".json"));
  if (!containedRegularFile(file, root)) unavailable("missing report record");
  let record;
  try {
    record = JSON.parse(readFileSync(file, "utf8"));
  } catch {
    unavailable("damaged filed result");
  }
  const directory = file.slice(0, -5) + ".requests";
  // The allocation selects the current reader even if the filed version was damaged.
  if (
    !existsSync(directory) &&
    record?.schemaVersion === 1 &&
    record.kind === "change-review-report" &&
    !Object.hasOwn(record, "bindingDigest") &&
    !Object.hasOwn(record, "requestId")
  )
    return record;
  if (!containedRegularFile(join(directory, "binding.json"), root))
    unavailable("missing request binding");
  const bound = readSealed(directory, "binding.json");
  const active = reviewDirectory(root, bound.value.address);
  const order = bound.value.common.workOrder;
  const retained =
    order && bound.value.address.startsWith(order + "/")
      ? join(
          root,
          journalLane(root, order),
          "reviews",
          bound.value.address.slice(order.length + 1) + ".requests",
        )
      : null;
  if (
    bound.value.repository !== reviewRepository(root) ||
    (directory !== active && directory !== retained)
  )
    unavailable("request binding differs");
  const accepted = buildRound(root, directory, bound);
  if (!accepted || digestOf(record) !== digestOf(accepted.record))
    unavailable("filed result differs from acceptance");
  const batches = bound.value.batches;
  const recut = batches[0].recut;
  return {
    ...record,
    result: accepted.result,
    ...(recut
      ? {
          acceptedDigest: digestOf(accepted.result),
          recutRequest: {
            ...recut,
            assignments: batches.flatMap((batch) => batch.recut.assignments),
          },
        }
      : {}),
  };
}
