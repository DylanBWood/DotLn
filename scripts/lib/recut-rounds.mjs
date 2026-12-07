// A repair's re-cut is bound to the first two failed completions of its
// activation. The workers judge the report text. These checks compare the
// recorded identities, admitted answers and exact order bytes.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { docPath } from "./config.mjs";
import { recutCommands, recutEpisode } from "./recut.mjs";
import { readControl } from "./control-store.mjs";
import { runGit } from "./git.mjs";
import { sha256Hex } from "./helpers.mjs";
import { containedRegularFile } from "./paths.mjs";
import {
  readAcceptedReview,
  requireRecutProjection,
  validateBoundResult,
} from "./review-record.mjs";

export function orderEpisode(root, order, recordedAt) {
  const episode = recutEpisode(readControl(root), order, recordedAt);
  if (!episode)
    throw new Error(
      `${order}: a re-cut requires two failed judgments in this activation`,
    );
  return episode;
}

export function filedOrderBytes(root, revision, path) {
  const result = runGit(
    root,
    ["--no-replace-objects", "show", revision + ":" + path],
    { raw: true, maxBuffer: 16 * 1024 * 1024 },
  );
  if (result.status !== 0)
    throw new Error("the filed order revision is unavailable");
  return result.stdout;
}

function activationAuthority(root, episode) {
  const { activation, checkpointSha, failures } = episode;
  const path = activation.workOrderPath;
  const blob = (revision) =>
    revision &&
    runGit(root, ["--no-replace-objects", "show", revision + ":" + path], {
      raw: true,
      maxBuffer: 16 * 1024 * 1024,
    });
  const checkpoint = blob(checkpointSha);
  const digest =
    activation.filedDigest ??
    (checkpoint?.status === 0 ? sha256Hex(checkpoint.stdout) : null);
  if (digest) {
    const parent =
      checkpointSha &&
      runGit(
        root,
        [
          "--no-replace-objects",
          "rev-parse",
          "--verify",
          checkpointSha + "^1^{commit}",
        ],
        { onFailure: () => null },
      );
    const candidates = new Set([
      activation.filedRevision,
      parent,
      checkpointSha,
      ...failures.map((row) => row.checkpointSha),
    ]);
    for (const revision of candidates) {
      const candidate =
        revision === checkpointSha ? checkpoint : blob(revision);
      if (candidate?.status === 0 && sha256Hex(candidate.stdout) === digest)
        return { filedRevision: revision, filedDigest: digest };
    }
  }
  throw new Error(
    "the activation has no recoverable filed revision; restore its checkpoint or correct the activation's checkpoint reference",
  );
}

function returnedKeys(event) {
  const report = event.verificationId ?? event.finalReviewId;
  if (!event.returned) return [{ key: "unknown:" + report, criterion: null }];
  const criterionKey = (id) => ({
    key: "criterion:" + id,
    criterion: String(id),
  });
  return [
    ...event.returned.criteria.map(criterionKey),
    ...event.returned.findings.map((finding) =>
      finding.basis?.criterion
        ? criterionKey(finding.basis.criterion)
        : { key: report + ":" + finding.id, criterion: null },
    ),
  ];
}

export function plannerAssignment(root, order, episode) {
  const authority = activationAuthority(root, episode);
  const sources = new Map();
  for (const { event, ordinal, reportPath } of episode.failures) {
    const id = event.verificationId ?? event.finalReviewId;
    const path = join(root, reportPath);
    if (!containedRegularFile(path, root))
      throw new Error(`${id}: original report unavailable at ${reportPath}`);
    const digest = sha256Hex(readFileSync(path));
    if (event.reportHash && event.reportHash !== "sha256:" + digest)
      throw new Error(`${id}: the report digest differs from its completion`);
    const reference = {
      id,
      digest,
      completionId: order + ":" + ordinal,
      completionDigest: sha256Hex(JSON.stringify(event)),
    };
    for (const { key, criterion } of returnedKeys(event)) {
      if (!sources.has(key)) sources.set(key, { key, criterion, reports: [] });
      const reports = sources.get(key).reports;
      if (!reports.some((r) => r.id === id)) reports.push(reference);
    }
  }
  return {
    role: "planner",
    activation: episode.activation.recordedAt,
    ...authority,
    assignments: [...sources.values()],
  };
}

const keyName = (row) =>
  row.criterion === null ? row.key : "criterion " + row.criterion;
const referenceOf = (round) => ({
  id: round.requestId,
  digest: round.acceptedDigest,
});

// Legacy reports have no returned array. The planner's unknown-report answer
// carries its list as JSON in the existing repair field. Each member uses the
// ordinary planner answer shape. The refuter receives and judges these keys
// as well as the completeness of each report's list.
export function plannerAnswers(root, round) {
  const rows = new Map();
  const add = (answer) => {
    const prior = rows.get(answer.key);
    if (!prior) {
      rows.set(answer.key, { ...answer, reports: [...answer.reports] });
      return;
    }
    const { reports, ...choice } = answer;
    const { reports: old, ...existing } = prior;
    if (!isDeepStrictEqual(choice, existing))
      throw new Error(`inconsistent planner answers for ${keyName(answer)}`);
    for (const ref of reports)
      if (!old.some((r) => r.id === ref.id)) old.push(ref);
  };
  for (const row of round.recut) {
    add(row);
    if (!row.key.startsWith("unknown:")) continue;
    let listed;
    try {
      listed = JSON.parse(row.repair);
    } catch {
      /* The list must be structured. */
    }
    if (!Array.isArray(listed))
      throw new Error(
        `${row.key}: list the legacy report's items as planner answers`,
      );
    const keys = new Set();
    for (const item of listed) {
      const key =
        item?.criterion == null
          ? row.reports[0].id + ":" + item?.finding
          : "criterion:" + item.criterion;
      if (
        keys.has(key) ||
        !item ||
        !(
          (typeof item.criterion === "string" && item.criterion.trim()) ||
          (typeof item.finding === "string" && item.finding.trim())
        )
      )
        throw new Error(`${row.key}: invalid or repeated legacy key`);
      keys.add(key);
      const { finding, ...choice } = item;
      const answer = {
        ...choice,
        key,
        criterion: item.criterion ?? null,
        reports: row.reports,
        role: "planner",
      };
      // Use the same acceptance rules (including a cited owner passage) as an
      // ordinary typed answer on a request with this one discovered key.
      validateBoundResult(
        root,
        { ...round.result, recut: [answer] },
        {
          ...round.review,
          requestId: round.requestId,
          priorFindingIds: round.result.rechecks.map((r) => r.id),
          items: [],
          consumerIds: [],
          recut: {
            ...round.recutRequest,
            assignments: [
              { key, criterion: answer.criterion, reports: answer.reports },
            ],
          },
        },
        round.orderPath,
      );
      add(answer);
    }
  }
  return [...rows.values()];
}

export function refuterAssignment(root, original, planner) {
  validatePlanner(original, planner);
  return {
    ...original,
    role: "refuter",
    priorRound: referenceOf(planner),
    assignments: plannerAnswers(root, planner).map(
      ({ key, criterion, reports }) => ({ key, criterion, reports }),
    ),
  };
}

function sameAssignments(expected, actual) {
  const got = new Map(actual.map((row) => [row.key, row]));
  for (const row of expected) {
    if (!isDeepStrictEqual(got.get(row.key), row))
      throw new Error(`re-cut assignment differs for ${keyName(row)}`);
    got.delete(row.key);
  }
  for (const row of got.values())
    throw new Error(`re-cut assigned unreturned ${keyName(row)}`);
}

function validatePlanner(original, planner) {
  const request = planner.recutRequest;
  if (request?.role !== "planner" || request.activation !== original.activation)
    throw new Error("planner round is from another activation");
  if (
    request.filedRevision !== original.filedRevision ||
    request.filedDigest !== original.filedDigest
  )
    throw new Error("planner round's filed order revision or digest differs");
  sameAssignments(original.assignments, request.assignments);
}

function roundsForOrder(root, order, activation) {
  const lane = docPath(root, "control", "local/reviews", order);
  if (!existsSync(lane)) return [];
  const rounds = [];
  for (const entry of readdirSync(lane, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (
      entry.isDirectory() &&
      /^round-[1-9]\d*-criteria\.requests$/u.test(entry.name)
    ) {
      const directory = join(entry.parentPath, entry.name);
      if (!existsSync(directory.slice(0, -".requests".length) + ".json"))
        requireRecutProjection(root, directory, activation);
      continue;
    }
    if (!entry.isFile() || !/^round-[1-9]\d*-criteria\.json$/u.test(entry.name))
      continue;
    const file = join(entry.parentPath, entry.name);
    const round = readAcceptedReview(root, file);
    if (round.recutRequest)
      rounds.push({ ...round, path: relative(root, file) });
  }
  return rounds.sort(
    (a, b) =>
      Date.parse(b.endedAt) - Date.parse(a.endedAt) ||
      b.review.round - a.review.round ||
      b.path.localeCompare(a.path),
  );
}

export function admittedPair(
  root,
  order,
  episode,
  reference,
  original = plannerAssignment(root, order, episode),
) {
  const commands = recutCommands(order);
  const later = (round) =>
    round.workOrder === order &&
    round.recutRequest?.activation === original.activation &&
    Date.parse(round.endedAt) >
      Date.parse(episode.failures[1].event.recordedAt);
  const selected = reference && readAcceptedReview(root, reference);
  if (
    selected &&
    (!later(selected) || selected.recutRequest.role !== "refuter")
  )
    throw new Error(
      `require a planner round and a refuter round for ${order} recorded after its second failure; ${commands.planner}`,
    );
  const rounds = roundsForOrder(root, order, original.activation).filter(later);
  const planner = rounds.find((round) => round.recutRequest.role === "planner");
  if (!planner)
    throw new Error(
      `missing planner round recorded after the second failure for ${order}; ${commands.planner}`,
    );
  const expected = refuterAssignment(root, original, planner);
  const refuter =
    selected ||
    rounds.find(
      (r) =>
        r.recutRequest.role === "refuter" &&
        r.recutRequest.priorRound?.id === planner.requestId,
    );
  if (!refuter)
    throw new Error(
      `missing refuter round; ${commands.refuter.replace("<planner-report>", planner.path)}`,
    );
  if (Date.parse(refuter.endedAt) < Date.parse(planner.endedAt))
    throw new Error("the refuter round predates its accepted planner round");
  const request = refuter.recutRequest;
  if (!isDeepStrictEqual(request.priorRound, expected.priorRound))
    throw new Error(
      `refuter's planner request or digest differs from ${expected.priorRound.digest}`,
    );
  if (
    request.filedRevision !== original.filedRevision ||
    request.filedDigest !== original.filedDigest
  )
    throw new Error("refuter's filed order digest differs");
  sameAssignments(expected.assignments, request.assignments);
  const judgments = new Map(refuter.recut.map((row) => [row.key, row]));
  const incomplete = new Set(
    original.assignments
      .filter(
        (row) =>
          row.key.startsWith("unknown:") &&
          judgments.get(row.key)?.judgment !== "admit",
      )
      .flatMap((row) => row.reports.map((report) => report.id)),
  );
  const answers = plannerAnswers(root, planner).map((row) => ({
    ...row,
    admitted:
      judgments.get(row.key)?.judgment === "admit" &&
      !row.reports.some((report) => incomplete.has(report.id)),
  }));
  return {
    planner: referenceOf(planner),
    refuter: referenceOf(refuter),
    answers,
    original,
  };
}

export async function checkRecutHandoff(root, state, control) {
  const order = state.workOrderId;
  const episode = recutEpisode(control, order);
  const commands = recutCommands(order);
  const waived = new Set(
    (state.waivedCriteria ?? [])
      .filter((row) => row.ordinal > episode.failures[1].ordinal)
      .map((row) => row.criterionId),
  );
  const assignments = episode.failures.flatMap(({ event }) =>
    returnedKeys(event),
  );
  const due = [
    ...new Set(
      assignments.filter((row) => !waived.has(row.criterion)).map(keyName),
    ),
  ];
  if (assignments.length && !due.length) return;
  let pair;
  try {
    pair = admittedPair(root, order, episode);
  } catch (error) {
    throw new Error(
      `${error.message}. Open: ${due.join(", ") || "the two failed reports"}. Run ${commands.planner}, then ${commands.refuter}.`,
    );
  }
  const pending = pair.answers.filter((row) => !waived.has(row.criterion));
  let bound = [];
  if (pending.some((row) => row.admitted && row.decision === "re-evidence")) {
    const { boundRecutKeys } = await import("./plan-receipts.mjs");
    bound = await boundRecutKeys(root, order, pair);
  }
  const open = pending.filter(
    (row) =>
      !row.admitted ||
      (row.decision === "re-evidence" && !bound.includes(row.key)),
  );
  if (open.length)
    throw new Error(
      `Open re-cut items: ${open.map(keyName).join(", ")}. Run ${commands.planner}, then ${commands.refuter}. Bind admitted replacements with ${commands.amend}.`,
    );
}
