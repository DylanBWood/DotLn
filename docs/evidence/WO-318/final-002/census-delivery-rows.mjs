// WO-318 FINAL-002: a census of the rows a Claude Code transcript holds for a
// submission: enqueue rows, queued-command attachments and user rows.
//
// The repaired grant route tells the owner's delivery from other rows by the
// marks counted here (planningOwnerRow in packages/skeleton/src/harness-host.ts).
// The census shows which marks the live host writes for the owner, for a
// task notification and for another session's message.
//
// Only marks and counts are printed. A row's text is classed as plain, as one
// of the host's own envelopes or as other markup, and nothing else of it is
// kept: no text, path or session identifier reaches the output.
//
// Argument: a directory of Claude Code transcripts. For example:
//   node docs/evidence/WO-318/final-002/census-delivery-rows.mjs <transcripts>
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const [transcripts] = process.argv.slice(2);
if (!transcripts)
  throw new Error("usage: census-delivery-rows.mjs <transcript directory>");
const nativeText = (content) =>
  typeof content === "string"
    ? content
    : Array.isArray(content) &&
        content.every(
          (part) => part?.type === "text" && typeof part.text === "string",
        )
      ? content.map((part) => part.text).join("\n")
      : undefined;
const hostEnvelopes = new Set([
  "agent-message",
  "task-notification",
  "command-name",
  "command-message",
  "local-command-stdout",
  "local-command-caveat",
  "system-reminder",
]);
function wordsKind(text) {
  if (text === undefined) return "no text";
  const tag = /^<([a-z-]+)[ >]/u.exec(text.trim())?.[1];
  return !tag ? "plain" : hostEnvelopes.has(tag) ? tag : "other-markup";
}
const counts = new Map();
const versions = new Set();
let files = 0;
let first;
let last;
for (const name of readdirSync(transcripts).filter((n) =>
  n.endsWith(".jsonl"),
)) {
  files++;
  for (const line of readFileSync(join(transcripts, name), "utf8").split(
    "\n",
  )) {
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }
    if (!row || typeof row !== "object") continue;
    let shape;
    if (row.type === "queue-operation") {
      // A dequeue row carries no content; a remove row repeats it.
      shape = {
        row: `queue-operation ${row.operation}`,
        commandMode: row.commandMode ?? "none",
        words: wordsKind(nativeText(row.content)),
      };
    } else if (
      row.type === "attachment" &&
      row.attachment?.type === "queued_command"
    ) {
      shape = {
        row: "attachment queued_command",
        commandMode: row.attachment.commandMode ?? "none",
        origin: row.attachment.origin?.kind ?? "none",
        words: wordsKind(nativeText(row.attachment.prompt)),
      };
    } else if (
      row.type === "user" &&
      row.message?.role === "user" &&
      !row.isMeta
    ) {
      const content = row.message.content;
      if (
        Array.isArray(content) &&
        content.some((part) => part?.type === "tool_result")
      )
        continue;
      shape = {
        row: "user",
        promptSource: row.promptSource ?? "none",
        origin: row.origin?.kind ?? "none",
        turnOrigin: row.turnOrigin ?? "none",
        sidechain: row.isSidechain === true,
        compactSummary: row.isCompactSummary === true,
        words: wordsKind(
          nativeText(
            Array.isArray(content)
              ? content.filter((part) => part?.type === "text")
              : content,
          ),
        ),
      };
    } else continue;
    if (row.version) versions.add(row.version);
    if (row.timestamp && (!first || row.timestamp < first))
      first = row.timestamp;
    if (row.timestamp && (!last || row.timestamp > last)) last = row.timestamp;
    const id = JSON.stringify(shape);
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
}
console.log(
  JSON.stringify(
    {
      transcripts: files,
      firstRow: first?.slice(0, 10) ?? null,
      lastRow: last?.slice(0, 10) ?? null,
      hostVersions: [...versions].sort(),
      shapes: [...counts]
        .sort(([, a], [, b]) => b - a)
        .map(([id, count]) => ({ ...JSON.parse(id), count })),
    },
    null,
    2,
  ),
);
