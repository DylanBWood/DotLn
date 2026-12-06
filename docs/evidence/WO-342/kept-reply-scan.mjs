// WO-342-D036: what Claude Code kept and what it replaced among the notes a
// session wrote before a tool call. Reads this machine's session stores and
// prints lengths and counts alone, and no word any session or operator wrote.
//
//   node docs/evidence/WO-342/kept-reply-scan.mjs [--since <ISO time>] [--stores <pattern>]
//
// A store is a directory of ~/.claude/projects, named for a session's working
// directory. The default pattern takes this repository's checkout, its order
// worktrees (the checkout's name and `-wo` with digits) and the recorder's
// disposable starters, and no other checkout whose name begins with the same
// word. The default time is the first one at which a marked row appears in
// them.
//
// A response is the rows of one model reply. A note is a block that stands
// before the response's last tool call: kept where the host filed it as text,
// replaced where it filed a thinking row marked staysIfReplyIsCut, which
// holds the API's summary of the note and not the note. The transcript holds
// no length for a replaced note, so the edge is read from the kept ones.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: { since: { type: "string" }, stores: { type: "string" } },
});
const since = Date.parse(values.since ?? "2026-11-30T18:00:00Z");
const pattern = new RegExp(
  values.stores ??
    "^-Users-[^-]+-Projects-DotLn(?:-wo\\d+)?$|-dotln-operator-turn-[A-Za-z0-9]+-starter-[1-6]$",
  "u",
);
const store = join(homedir(), ".claude/projects");

// What stood before a response: the result of the tool call before it, with
// or without a message the host had queued and delivered beside that result,
// or the prompt that opened its turn, by the source the host recorded for it.
// A row the host wrote into the turn itself (a skill's text, a notice) is
// passed over, since it follows the tool result or the prompt it belongs to.
function before(rows, index) {
  let queued = false;
  for (let i = index - 1; i >= 0 && i > index - 400; i -= 1) {
    const row = rows[i];
    if (row.type === "assistant") return "another reply";
    if (row.type === "attachment") {
      if (row.attachment?.type === "queued_command") queued = true;
      continue;
    }
    if (row.type !== "user" || row.isMeta === true) continue;
    const content = row.message?.content;
    if (
      Array.isArray(content) &&
      content.some((block) => block.type === "tool_result")
    )
      return queued ? "a tool result and a queued message" : "a tool result";
    if (row.promptSource === "typed") return "a prompt the operator typed";
    if (row.promptSource === "queued")
      return "a queued prompt that opened a turn";
    return row.promptSource === "system"
      ? "a notice from the host"
      : "a prompt of an unrecorded source";
  }
  return "nothing this scan reads";
}

const contexts = new Map();
const models = new Map();
const versions = new Map();
const nearEdge = new Map();
const totals = { stores: 0, transcripts: 0, responses: 0, afterLastTool: 0 };
const entry = (map, key) => {
  if (!map.has(key))
    map.set(key, { kept: 0, long: [], longestShort: 0, replaced: 0 });
  return map.get(key);
};

function read(path) {
  const rows = [];
  for (const line of readFileSync(path, "utf8").split("\n")) {
    if (!line) continue;
    try {
      rows.push(JSON.parse(line));
    } catch {
      // The last line of a transcript still being written.
    }
  }
  const responses = new Map();
  rows.forEach((row, index) => {
    if (row.type !== "assistant" || !Array.isArray(row.message?.content))
      return;
    if (row.isSidechain === true || Date.parse(row.timestamp ?? "") < since)
      return;
    const id = row.message.id ?? row.uuid;
    if (!responses.has(id)) responses.set(id, []);
    for (const block of row.message.content)
      responses.get(id).push({ row, block, index });
  });
  if (responses.size) totals.transcripts += 1;
  for (const blocks of responses.values()) {
    totals.responses += 1;
    const lastTool = blocks.findLastIndex((b) => b.block.type === "tool_use");
    const context = before(rows, blocks[0].index);
    blocks.forEach(({ row, block }, at) => {
      const marked =
        block.type === "thinking" && row.staysIfReplyIsCut === true;
      if (marked && at > lastTool) totals.afterLastTool += 1;
      if (at >= lastTool || !(marked || block.type === "text")) return;
      const model = `${row.message.model ?? "unknown"} at ${row.effort ?? "an unrecorded effort"}`;
      for (const group of [
        entry(contexts, context),
        entry(models, model),
        entry(versions, row.version ?? "unknown"),
      ]) {
        if (marked) group.replaced += 1;
        else {
          group.kept += 1;
          const length = block.text.length;
          if (length >= 200) group.long.push(length);
          else group.longestShort = Math.max(group.longestShort, length);
        }
      }
      if (!marked && context.startsWith("a tool result")) {
        const length = block.text.length;
        if (length >= 190 && length < 210)
          nearEdge.set(length, (nearEdge.get(length) ?? 0) + 1);
      }
    });
  }
}

function walk(directory) {
  for (const name of readdirSync(directory)) {
    const path = join(directory, name);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path);
    else if (name.endsWith(".jsonl") && stat.mtimeMs >= since) read(path);
  }
}
for (const name of readdirSync(store)) {
  if (!pattern.test(name)) continue;
  totals.stores += 1;
  walk(join(store, name));
}

const table = (title, map) => {
  console.log(`\n${title}`);
  for (const [key, group] of [...map.entries()].sort()) {
    const long = group.long.sort((a, b) => a - b);
    console.log(
      `  ${key}: kept ${group.kept} (longest under 200: ${group.longestShort}; 200 or more: ${long.length}${long.length ? ` at ${long.join(", ")}` : ""}); replaced ${group.replaced}`,
    );
  }
};
console.log(
  `since ${new Date(since).toISOString()}: ${totals.stores} stores, ${totals.transcripts} transcripts, ${totals.responses} main-thread responses`,
);
table("Notes before a tool call, by what stood before the response", contexts);
table("By model and effort", models);
table("By host version", versions);
console.log(
  `\nKept after a tool result, lengths 190 to 209: ${
    [...nearEdge.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([length, count]) => `${length}: ${count}`)
      .join(", ") || "none"
  }`,
);
console.log(
  `Marked rows after a response's last tool call: ${totals.afterLastTool}`,
);
