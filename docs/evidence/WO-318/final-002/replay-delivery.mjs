// WO-318 FINAL-002: the repaired delivery check replayed on recorded sessions.
//
// VER-003 named as unread a live Claude Code planner session and the rows the
// live host writes when it delivers a queued message or another session's
// message. This script reads recorded sessions instead of fixtures. For every
// prompt a session's hook journaled with a transcript extent, it finds the
// submission's text in that session's transcript at or after the extent, and
// asks the candidate's planningPromptDelivery for it with the journaled
// extent, file identity and route. It then counts the answers by the marks
// of the row that delivered the submission.
//
// The check is asked for every journaled prompt, whatever attribution the
// hook gave it. The grant route asks only for a prompt the hook left
// unattributed, so a count under another attribution shows what the check
// alone would say, not what a grant would do.
//
// Message text is compared in memory only. The output holds counts, journal
// fields, row marks and host versions: no text, path or session identifier.
//
// Arguments: the candidate's root (built), a directory of Claude Code
// transcripts and the harness journal directory of the checkout they ran in.
// TMPDIR must name a private directory: the lookup files the check reads are
// written under it, never into a real session's scratch. For example:
//   TMPDIR=$(mktemp -d) node docs/evidence/WO-318/final-002/replay-delivery.mjs \
//     "$PWD" <transcripts> <checkout>/docs/control/local/harness
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { tmpdir } from "node:os";
const [repo, transcripts, journals] = process.argv.slice(2);
if (!repo || !transcripts || !journals)
  throw new Error(
    "usage: replay-delivery.mjs <candidate root> <transcript directory> <journal directory>",
  );
const { planningPromptDelivery } = await import(
  join(repo, "packages/skeleton/dist/src/harness-host.js")
);
const sha = (value) => createHash("sha256").update(value).digest("hex");
const nativeText = (content) =>
  typeof content === "string"
    ? content
    : Array.isArray(content) &&
        content.every(
          (part) => part?.type === "text" && typeof part.text === "string",
        )
      ? content.map((part) => part.text).join("\n")
      : undefined;
// The submission rows the candidate reads, as its submittedText reads them.
function submittedText(row) {
  let content;
  if (row.type === "queue-operation" && row.operation === "enqueue")
    content = row.content;
  else if (
    row.type === "attachment" &&
    row.attachment?.type === "queued_command"
  )
    content = row.attachment.prompt;
  else if (row.type === "user" && row.message?.role === "user" && !row.isMeta)
    content = row.message.content;
  if (
    Array.isArray(content) &&
    content.every((part) => ["text", "image", "document"].includes(part?.type))
  )
    return nativeText(content.filter((part) => part.type === "text"));
  return nativeText(content);
}
// Only the host's own envelope names are printed; any other markup is one
// class, so no word of a message reaches the output.
const hostEnvelopes = new Set(["agent-message", "task-notification"]);
function wordsKind(text) {
  const tag = /^<([a-z-]+)[ >]/u.exec(text.trim())?.[1];
  return !tag ? "plain" : hostEnvelopes.has(tag) ? tag : "other-markup";
}
const marks = (row) =>
  row.type === "queue-operation"
    ? "enqueue"
    : row.type === "attachment"
      ? `attachment commandMode=${row.attachment?.commandMode ?? "none"} origin=${row.attachment?.origin?.kind ?? "none"}`
      : `user promptSource=${row.promptSource ?? "none"} origin=${row.origin?.kind ?? "none"}`;

const counts = new Map();
const versions = new Set();
let sessions = 0;
let first;
let last;
for (const name of readdirSync(transcripts).filter((n) =>
  n.endsWith(".jsonl"),
)) {
  const path = join(transcripts, name);
  const info = statSync(path);
  const bytes = readFileSync(path);
  const rows = [];
  for (let at = 0; at < bytes.length;) {
    let end = bytes.indexOf(10, at);
    if (end < 0) end = bytes.length;
    let row = null;
    try {
      row = JSON.parse(bytes.subarray(at, end).toString("utf8"));
    } catch {
      // A torn line is no row.
    }
    if (row && typeof row === "object")
      rows.push({ row, at, text: submittedText(row) });
    at = end + 1;
  }
  const sessionId = rows.find((r) => typeof r.row.sessionId === "string")?.row
    .sessionId;
  if (!sessionId) continue;
  const key = sha(sessionId);
  const journal = join(journals, `${key}.jsonl`);
  if (!existsSync(journal)) continue;
  const locator = sha(path);
  const scratch = join(tmpdir(), "dotln", key, "scratch");
  mkdirSync(scratch, { recursive: true });
  writeFileSync(
    join(scratch, `planning-${locator}.json`),
    JSON.stringify(path),
  );
  let counted = false;
  for (const line of readFileSync(journal, "utf8").split("\n")) {
    let observed;
    try {
      observed = JSON.parse(line);
    } catch {
      continue;
    }
    if (
      observed?.typedEvent !== "OperatorMessageObserved" ||
      observed.event !== "UserPromptSubmit" ||
      observed.transcriptCursor?.dev !== info.dev ||
      observed.transcriptCursor?.ino !== info.ino
    )
      continue;
    if (!counted) {
      counted = true;
      sessions++;
    }
    const extent = observed.transcriptCursor.position;
    const after = rows.filter((r) => r.at >= extent && r.text !== undefined);
    const words = after.find((r) => sha(r.text) === observed.digest)?.text;
    const group = {
      source: observed.source,
      route: observed.routeSource ?? "none",
      attribution: observed.attribution,
      role: observed.role,
    };
    if (words === undefined) {
      group.words = "not found at or after the extent";
    } else {
      const delivered = after.find(
        (r) => r.text === words && r.row.type !== "queue-operation",
      );
      if (delivered?.row.version) versions.add(delivered.row.version);
      group.words = wordsKind(words);
      group.extentOnRecordBoundary = extent === 0 || bytes[extent - 1] === 10;
      group.deliveredAs = delivered ? marks(delivered.row) : "not delivered";
      group.check =
        planningPromptDelivery(
          key,
          {
            pendingPlanningPrompt: { key: locator, start: extent },
            transcriptCursor: {
              dev: info.dev,
              ino: info.ino,
              position: extent,
            },
            routeSource: observed.routeSource,
          },
          words,
        ) ?? "refused";
    }
    if (!first || observed.recordedAt < first) first = observed.recordedAt;
    if (!last || observed.recordedAt > last) last = observed.recordedAt;
    const id = JSON.stringify(group);
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
}
console.log(
  JSON.stringify(
    {
      sessions,
      firstObservation: first ?? null,
      lastObservation: last ?? null,
      deliveryRowVersions: [...versions].sort(),
      observations: [...counts]
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(([id, count]) => ({ ...JSON.parse(id), count })),
    },
    null,
    2,
  ),
);
