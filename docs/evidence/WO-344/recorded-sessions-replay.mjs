// Replays recorded Claude Code sessions through the order's tool-end hook.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "../../../scripts/lib/temporary-roots.mjs";

const title =
  "WO-344 criterion 1: the hook hands a recorded message over when it waits";
const usage =
  "usage: node docs/evidence/WO-344/recorded-sessions-replay.mjs <checkout>... [--from <n>] [--to <n>] [--window <n>]";

function replayCases() {
  test(process.env.WO344_REPLAY_TITLE, async (t) => {
    const fs = process.getBuiltinModule("node:fs");
    const url = process.getBuiltinModule("node:url");
    const crypto = process.getBuiltinModule("node:crypto");
    const hex = (text) =>
      crypto.createHash("sha256").update(text).digest("hex");
    const call16 = (id) => hex(id).slice(0, 16);
    const plan = JSON.parse(
      fs.readFileSync(process.env.WO344_REPLAY_PLAN, "utf8"),
    );
    const window = Number(process.env.WO344_REPLAY_WINDOW);
    const f = heldPromptFixture(t);
    const root = f.root;
    const host = await import(
      url.pathToFileURL(
        join(root, "packages/skeleton/dist/src/harness-host.js"),
      ).href
    );
    const config = configFor(root, "read-observer");
    f.queue();
    const first = {
      cwd: root,
      transcript_path: f.transcript,
      tool_name: "Bash",
      tool_input: { command: "true" },
      tool_use_id: "replay-selftest-1",
    };
    invoke(root, "write-observer", input(root, "PreToolUse", first));
    assert.ok(
      host
        .controlledHookAnswer(
          {},
          `${root}/`,
          input(root, "PostToolUse", {
            ...first,
            tool_response: { stdout: "", stderr: "" },
          }),
          config,
        )
        .hookSpecificOutput?.additionalContext?.includes(heldText),
      "the in-process route hands nothing over in the order's own fixture",
    );
    const journalPath = f.journal;
    const transcriptPath = join(root, "replay-transcript.jsonl");

    const nativeText = (content) =>
      typeof content === "string"
        ? content
        : Array.isArray(content) &&
            content.every(
              (part) => part?.type === "text" && typeof part.text === "string",
            )
          ? content.map((part) => part.text).join("\n")
          : undefined;
    const promptWords = (content) =>
      Array.isArray(content) &&
      content.every((part) =>
        ["text", "image", "document"].includes(part?.type),
      )
        ? nativeText(content.filter((part) => part.type === "text"))
        : nativeText(content);
    const interruptText = (text) =>
      text === "[Request interrupted by user]" ||
      text === "[Request interrupted by user for tool use]";

    function readTranscript(path) {
      const bytes = fs.readFileSync(path);
      const rows = [];
      const ids = new Map();
      const results = new Map();
      let position = 0;
      let written = -Infinity;
      while (position < bytes.length) {
        const newline = bytes.indexOf(10, position);
        const end = newline < 0 ? bytes.length : newline + 1;
        let row = null;
        if (newline >= 0)
          try {
            row = JSON.parse(bytes.toString("utf8", position, newline));
          } catch {}
        // Claude Code stamps a delivery with the time its message was typed.
        const stamp = Date.parse(row?.timestamp);
        if (Number.isFinite(stamp) && stamp > written) written = stamp;
        const item = { start: position, end, written, stamp, kind: "other" };
        if (row?.type === "assistant") {
          item.kind = "assistant";
          item.side = Boolean(row.isSidechain);
          for (const part of Array.isArray(row.message?.content)
            ? row.message.content
            : [])
            if (
              part?.type === "tool_use" &&
              typeof part.id === "string" &&
              !row.isSidechain
            )
              ids.set(call16(part.id), part.id);
        } else if (row?.type === "queue-operation") {
          const text = promptWords(row.content);
          if (row.operation === "enqueue" && text !== undefined) {
            item.kind =
              row.commandMode === "task-notification" ? "notice" : "enqueue";
            item.digest = hex(text);
          } else if (row.operation === "popAll" && text !== undefined) {
            item.kind = "taken-back";
            item.digest = hex(text);
          }
        } else if (
          row?.type === "attachment" &&
          row.attachment?.type === "queued_command"
        ) {
          const text = promptWords(row.attachment.prompt);
          if (text !== undefined) {
            item.kind = "delivery";
            item.by = "attachment";
            item.digest = hex(text);
          }
        } else if (row?.type === "user" && row.message?.role === "user") {
          const content = row.message.content;
          if (Array.isArray(content))
            for (const part of content)
              if (
                part?.type === "tool_result" &&
                typeof part.tool_use_id === "string" &&
                !row.isSidechain
              )
                results.set(call16(part.tool_use_id), rows.length);
          const meta = Boolean(row.isMeta);
          const text = promptWords(content);
          if (text !== undefined && interruptText(text))
            item.kind = "interrupt";
          else if (
            text !== undefined &&
            (!meta || row.origin?.kind === "auto-continuation")
          ) {
            item.kind = row.promptSource === "typed" ? "typed" : "delivery";
            item.by = meta ? "continuation" : "user";
            item.digest = hex(text);
          }
        }
        rows.push(item);
        position = end;
      }
      return { bytes, rows, ids, results };
    }

    const endEvent = (row) =>
      row?.event === "PostToolUse" || row?.event === "PostToolUseFailure";
    const endsTurn = (row) =>
      Boolean(
        row &&
        (row.turnReset ||
          (row.event === "Stop" &&
            (row.finished === true || row.hookTiming || row.dispatchStopped))),
      );
    function turnStart(rows) {
      let turn = rows.length;
      while (turn > 0) {
        const row = rows[turn - 1];
        if (!endsTurn(row)) {
          turn--;
          continue;
        }
        if (row.event !== "Stop") return turn;
        let decision = turn - 1;
        while (
          decision > 0 &&
          !rows[decision]?.finished &&
          !rows[decision]?.dispatchStopped &&
          rows[decision - 1]?.event === "Stop"
        )
          decision--;
        if (!rows[decision]?.continuationRequested) return turn;
        turn = decision;
      }
      return 0;
    }

    const totals = {
      sessions: 0,
      prompts: 0,
      promptsWithCursor: 0,
      ownEnds: 0,
      evaluated: 0,
      evaluations: 0,
      unresolvedCalls: 0,
      recordedHandOvers: 0,
      handedAtCut: 0,
      handedAfterResult: 0,
      blocksChecked: 0,
      journalsChecked: 0,
      spawnChecks: 0,
      spawnJoined: 0,
      spawnDiffers: 0,
      flags: 0,
    };
    const where = {};
    const later = [];
    for (const pair of plan) {
      const session = pair.key.slice(0, 12);
      const flag = (name, facts) => {
        totals.flags++;
        console.log(
          `WO-344 replay flag ${session} ${name} ${JSON.stringify(facts)}`,
        );
      };
      const transcript = readTranscript(pair.transcript);
      const real = fs.statSync(pair.transcript);
      const tfd = fs.openSync(transcriptPath, "w+");
      const mine = fs.fstatSync(tfd);
      let size = 0;
      const cut = (to) => {
        if (to > size)
          fs.writeSync(tfd, transcript.bytes, size, to - size, size);
        else if (to < size) fs.ftruncateSync(tfd, to);
        size = to;
      };
      const rowsUpTo = (field, limit) => {
        let low = 0;
        let high = transcript.rows.length;
        while (low < high) {
          const middle = (low + high) >> 1;
          if (transcript.rows[middle][field] <= limit) low = middle + 1;
          else high = middle;
        }
        return low;
      };
      const offsetOf = (count) => (count ? transcript.rows[count - 1].end : 0);
      const wordsAt = (position) => {
        const item = transcript.rows.find((row) => row.start === position);
        return promptWords(
          JSON.parse(transcript.bytes.toString("utf8", item.start, item.end))
            .content,
        );
      };

      const journal = [];
      for (const line of fs
        .readFileSync(pair.journal, "utf8")
        .split("\n")
        .filter(Boolean)) {
        let row = null;
        try {
          row = JSON.parse(line);
        } catch {}
        if (row?.typedEvent === "OperatorMessageHandedOver") {
          totals.recordedHandOvers++;
          continue;
        }
        let changed = false;
        if (
          row?.event === "PreToolUse" &&
          row.call &&
          !row.workerCall &&
          !transcript.ids.has(row.call)
        ) {
          row.workerCall = true;
          changed = true;
        }
        if (row?.typedEvent === "OperatorMessageObserved") {
          totals.prompts++;
          const cursor = row.transcriptCursor;
          if (cursor) totals.promptsWithCursor++;
          if (cursor?.dev === real.dev && cursor.ino === real.ino) {
            row.transcriptCursor = { ...cursor, dev: mine.dev, ino: mine.ino };
            changed = true;
          }
        }
        journal.push({ row, line: changed ? JSON.stringify(row) : line });
      }

      fs.writeFileSync(journalPath, "");
      let pending = [];
      const written = [];
      const push = (entry) => {
        pending.push(entry.line);
        written.push(entry.row);
      };
      const sent = new Set();
      const endedCalls = new Set();
      const startIndex = new Map();
      let budget = 0;
      let quiet = 0;

      const pendingEnqueues = (present, since) => {
        const waiting = new Map();
        const pairing = new Map();
        for (const [at, item] of transcript.rows.entries()) {
          if (item.kind === "enqueue" && !(item.stamp < since)) {
            const list = waiting.get(item.digest) ?? [];
            list.push(item.start);
            waiting.set(item.digest, list);
          } else if (item.kind === "delivery" || item.kind === "taken-back") {
            const list = waiting.get(item.digest) ?? [];
            const oldest =
              at < present
                ? list.shift()
                : list.find((position) => !pairing.has(position));
            if (oldest !== undefined)
              pairing.set(oldest, { row: at, kind: item.kind, by: item.by });
          }
        }
        const end = offsetOf(present);
        for (const [digest, list] of waiting)
          waiting.set(
            digest,
            list.filter((position) => position < end),
          );
        return { waiting, pairing };
      };

      const run = (payload, spawned) => {
        if (pending.length)
          fs.appendFileSync(journalPath, `${pending.join("\n")}\n`);
        pending = [];
        const before = fs.statSync(journalPath).size;
        let context = "";
        let failure;
        try {
          const answer = spawned
            ? invoke(
                root,
                payload.hook_event_name === "PostToolUse"
                  ? "read-observer"
                  : "failure-observer",
                payload,
              )
            : host.controlledHookAnswer({}, `${root}/`, payload, config);
          context = answer.hookSpecificOutput?.additionalContext ?? "";
        } catch (error) {
          failure = String(error?.message ?? error).slice(0, 200);
        }
        const added = fs
          .readFileSync(journalPath)
          .subarray(before)
          .toString("utf8");
        fs.truncateSync(journalPath, before);
        const handed = added
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line))
          .filter((row) => row.typedEvent === "OperatorMessageHandedOver");
        return { handed, context, added, failure };
      };

      totals.sessions++;
      for (const [at, entry] of journal.entries()) {
        const row = entry.row;
        if (
          row?.event === "PreToolUse" &&
          row.call &&
          !row.workerCall &&
          !startIndex.has(row.call)
        )
          startIndex.set(row.call, written.length);
        if (row?.typedEvent === "OperatorMessageObserved")
          budget = window || Infinity;
        const firstEnd = endEvent(row) && row.call && !endedCalls.has(row.call);
        if (firstEnd) endedCalls.add(row.call);
        if (!firstEnd || !startIndex.has(row.call)) {
          push(entry);
          continue;
        }
        totals.ownEnds++;
        const id = transcript.ids.get(row.call);
        if (!id) totals.unresolvedCalls++;
        if (!id || budget <= 0) {
          push(entry);
          continue;
        }
        budget--;
        totals.evaluated++;
        const timing = journal
          .slice(at, at + 40)
          .find(
            (next) =>
              next.row?.call === row.call &&
              endEvent(next.row) &&
              next.row.hookTiming,
          );
        const time = Date.parse((timing?.row ?? row).recordedAt);
        const payload = {
          cwd: root,
          session_id: "synthetic-session",
          hook_event_name: row.event,
          transcript_path: transcriptPath,
          tool_name: "Bash",
          tool_input: { command: "true" },
          tool_use_id: id,
          ...(row.event === "PostToolUse"
            ? { tool_response: { stdout: "", stderr: "" } }
            : { error: "Exit code 1" }),
        };
        const turn = turnStart(written);
        let since = -Infinity;
        for (const earlier of written.slice(0, turn))
          if (earlier?.turnReset) since = Date.parse(earlier.recordedAt);
        const started = startIndex.get(row.call);
        let floor = 0;
        for (const earlier of written)
          if (earlier?.transcriptCursor?.ino === mine.ino)
            floor = Math.max(floor, earlier.transcriptCursor.position);
        const atCut = rowsUpTo("written", time);
        const resultRow = transcript.results.get(row.call) ?? -1;
        let afterResult;
        if (resultRow >= 0) {
          afterResult = resultRow + 1;
          while (
            afterResult < transcript.rows.length &&
            !(
              transcript.rows[afterResult].kind === "assistant" &&
              !transcript.rows[afterResult].side
            )
          )
            afterResult++;
        }
        const variants = [["cut", atCut]];
        if (afterResult !== undefined && afterResult !== atCut)
          variants.push(["after-result", afterResult]);
        let commit = [];
        for (const [variant, count] of variants) {
          const offset = Math.max(offsetOf(count), floor);
          const present = rowsUpTo("end", offset);
          cut(offset);
          totals.evaluations++;
          const outcome = run(payload, false);
          const { waiting, pairing } = pendingEnqueues(present, since);
          const handedIndexes = new Set(
            outcome.handed.map((item) => item.promptIndex),
          );
          let earlierRunning = false;
          for (const [other, index] of startIndex)
            if (
              other !== row.call &&
              index < started &&
              index >= turn &&
              !endedCalls.has(other) &&
              !(transcript.results.get(other) < present)
            )
              earlierRunning = true;
          const taken = new Map();
          const held = new Map();
          for (let index = turn; index < started; index++) {
            const prompt = written[index];
            if (
              prompt?.typedEvent !== "OperatorMessageObserved" ||
              prompt.source !== "claude-prompt-hook"
            )
              continue;
            const from =
              prompt.transcriptCursor?.ino === mine.ino
                ? prompt.transcriptCursor.position
                : 0;
            const list = (waiting.get(prompt.digest) ?? []).filter(
              (position) => position >= from,
            );
            const used = taken.get(prompt.digest) ?? 0;
            if (list.length > used) {
              held.set(index, list[used]);
              taken.set(prompt.digest, used + 1);
            }
            const handed = handedIndexes.has(index);
            const facts = {
              variant,
              at,
              index,
              digest: prompt.digest.slice(0, 8),
              cursor: Boolean(prompt.transcriptCursor),
            };
            if (handed && sent.has(index)) flag("twice", facts);
            if (handed && !held.has(index)) flag("not-waiting", facts);
            if (
              !handed &&
              held.has(index) &&
              !sent.has(index) &&
              !earlierRunning
            )
              flag("left-waiting", facts);
          }
          let last = -1;
          for (const item of outcome.handed) {
            const prompt = written[item.promptIndex];
            const facts = { variant, at, index: item.promptIndex };
            if (
              item.promptIndex < turn ||
              item.promptIndex >= started ||
              prompt?.typedEvent !== "OperatorMessageObserved" ||
              prompt.source !== "claude-prompt-hook"
            ) {
              flag("outside-turn-or-not-operator", facts);
              continue;
            }
            if (item.digest !== prompt.digest || "text" in item)
              flag("receipt-differs", facts);
            const position = held.get(item.promptIndex);
            if (position === undefined) continue;
            const words = wordsAt(position);
            totals.blocksChecked++;
            const found = outcome.context.indexOf(
              `${prompt.recordedAt}\n${words}`,
            );
            if (found < 0) flag("block-lacks-time-or-text", facts);
            if (found < last) flag("out-of-order", facts);
            last = found;
            if (
              !outcome.context.includes("one sentence under 200 characters") ||
              !outcome.context.includes("needs no second answer")
            )
              flag("block-lacks-request", facts);
            if (words.length >= 12) {
              totals.journalsChecked++;
              if (outcome.added.includes(JSON.stringify(words).slice(1, -1)))
                flag("journal-holds-text", facts);
            }
          }
          if (outcome.failure)
            flag("hook-failed", { variant, at, failure: outcome.failure });
          if (variant !== "cut") {
            totals.handedAfterResult += outcome.handed.length;
            continue;
          }
          totals.handedAtCut += outcome.handed.length;
          commit = outcome.handed;
          if (outcome.handed.length > 0 || quiet++ % 40 === 0) {
            totals.spawnChecks++;
            const spawned = run(payload, true);
            const block = "DotLn: queued operator input";
            if (spawned.context.length > outcome.context.length)
              totals.spawnJoined++;
            if (
              spawned.failure ||
              !spawned.context.includes(outcome.context) ||
              spawned.context.includes(block) !== outcome.handed.length > 0 ||
              spawned.handed.length !== outcome.handed.length ||
              !spawned.handed.every((item) =>
                handedIndexes.has(item.promptIndex),
              )
            ) {
              totals.spawnDiffers++;
              const facts = JSON.stringify({
                at,
                inProcess: outcome.handed.length,
                spawned: spawned.handed.length,
                failure: spawned.failure,
              });
              console.log(`WO-344 replay spawn differs ${session} ${facts}`);
            }
          }
          for (const item of outcome.handed) {
            const delivered = pairing.get(held.get(item.promptIndex));
            let place = "never";
            if (delivered?.kind === "taken-back") place = "taken back";
            else if (delivered && delivered.row < afterResult)
              place = "with the same result";
            else if (delivered) {
              place =
                delivered.by === "attachment"
                  ? "with a later result"
                  : "as a later prompt";
              later.push(
                [...transcript.results.values()].filter(
                  (result) => result > resultRow && result < delivered.row,
                ).length,
              );
            }
            where[place] = (where[place] ?? 0) + 1;
          }
        }
        for (const item of commit) {
          sent.add(item.promptIndex);
          push({ row: item, line: JSON.stringify(item) });
        }
        push(entry);
      }
      fs.closeSync(tfd);
    }
    const report = JSON.stringify({
      ...totals,
      where,
      ownCallsBeforeTheHostsLaterCopy: later.sort((a, b) => a - b),
    });
    console.log(`WO-344 replay totals ${report}`);
  });
}

const options = { from: 0, to: Infinity, window: 0 };
const checkouts = [];
const args = process.argv.slice(2);
for (let at = 0; at < args.length; at++) {
  const name = args[at].replace(/^--/u, "");
  if (args[at].startsWith("--") && name in options)
    options[name] = Number(args[++at]);
  else checkouts.push(resolve(args[at]));
}
if (!checkouts.length || Object.values(options).some(Number.isNaN)) {
  console.error(usage);
  process.exit(2);
}
const projects = join(homedir(), ".claude/projects");
const pairs = new Map();
for (const project of readdirSync(projects, { withFileTypes: true })) {
  if (!project.isDirectory()) continue;
  for (const file of readdirSync(join(projects, project.name))) {
    if (!file.endsWith(".jsonl")) continue;
    const key = createHash("sha256").update(file.slice(0, -6)).digest("hex");
    const journal = checkouts
      .map((root) => join(root, "docs/control/local/harness", `${key}.jsonl`))
      .filter((path) => existsSync(path))
      .sort((a, b) => statSync(b).size - statSync(a).size)[0];
    if (!journal) continue;
    const transcript = join(projects, project.name, file);
    const bytes = statSync(transcript).size;
    if (!(pairs.get(key)?.bytes >= bytes))
      pairs.set(key, { key, transcript, journal, bytes });
  }
}
const plan = [...pairs.values()]
  .sort((a, b) => a.bytes - b.bytes || a.key.localeCompare(b.key))
  .slice(options.from, options.to);
const directory = createFixtureRoot(join(tmpdir(), "dotln-wo344-replay-"));
try {
  const suite = resolve(
    import.meta.dirname,
    "../../../scripts/test-harness.mjs",
  );
  const home = pathToFileURL(suite).href;
  const copy = join(directory, "replay.test.mjs");
  const planPath = join(directory, "plan.json");
  writeFileSync(planPath, JSON.stringify(plan));
  writeFileSync(
    copy,
    `${readFileSync(suite, "utf8")
      .replaceAll("import.meta.url", JSON.stringify(home))
      .replace(
        /(\bfrom\s+|\bimport\s+|\bimport\()"(\.\.?\/[^"]+)"/gu,
        (_, lead, path) => `${lead}${JSON.stringify(new URL(path, home).href)}`,
      )}\n(${replayCases})();\n`,
  );
  const run = spawnSync(
    process.execPath,
    ["--test", "--test-name-pattern", `^${title}$`, copy],
    {
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
      env: {
        ...process.env,
        WO344_REPLAY_TITLE: title,
        WO344_REPLAY_PLAN: planPath,
        WO344_REPLAY_WINDOW: String(options.window),
      },
    },
  );
  const lines = run.stdout
    .split("\n")
    .filter((row) => row.startsWith("WO-344 replay "));
  const totals = lines.filter((row) => row.startsWith("WO-344 replay totals "));
  const passed = Number(run.stdout.match(/^\S+ pass (\d+)$/mu)?.[1] ?? NaN);
  console.log(`sessions paired ${pairs.size}, replayed ${plan.length}`);
  if (totals.length !== 1 || passed !== 1) {
    console.error("the replay did not reach its observation; read its output");
    console.error(run.stdout.slice(-4000), run.stderr.slice(-2000));
    process.exitCode = 2;
  } else {
    console.log(lines.join("\n"));
    process.exitCode = lines.length > 1 ? 1 : 0;
  }
} finally {
  removeTemporaryPath(directory, { recursive: true, force: true });
}
