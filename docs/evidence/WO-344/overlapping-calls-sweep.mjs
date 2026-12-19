// WO-344 FINAL-001. Run from the worktree root with
// node scripts/harness.mjs bounded -- node docs/evidence/WO-344/overlapping-calls-sweep.mjs [seed] [count] [options]
//
// Seeded scenarios drive the order's emitted hooks with what
// host-shape-sweep.mjs leaves out: calls that overlap and end in any order,
// MCP results, reads, calls that a rule or the host denies, a worker's calls,
// and a Stop that the hook sends back. The rows have Claude Code's shapes.
//
// The oracle is criterion 1. A message typed in the turn and not delivered is
// handed over at the end of the first own call that started after it, once,
// with its journal time, in typing order. Where several such calls still run,
// the first to start carries it.
//
// Options are JSON. "unique" is the share of messages in words of their own.
// "absorb" is the chance that the host takes the queue in after a batch.
// "unrecorded" adds the calls of finding F1: a Read outside the worktree, a
// Read of an image, and a call made from a directory below the root.
//
// Prints each scenario that differs, then the totals. Exits 1 while any
// differs, and 2 when a scenario does not reach its end.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "../../../scripts/lib/temporary-roots.mjs";

function cases() {
  const seed = Number(process.env.WO344_SWEEP_SEED);
  const count = Number(process.env.WO344_SWEEP_COUNT);
  const options = JSON.parse(process.env.WO344_SWEEP_OPTIONS);
  const repeated = [
    "Alpha fixture question?",
    "Beta fixture question?",
    "Gamma fixture question?",
  ];
  const kinds = [
    "bash",
    "bash",
    "failed",
    "mcp",
    "read",
    "rule-denied",
    "auto-denied",
    ...(options.unrecorded ? ["outside", "image", "below"] : []),
  ];
  const png =
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
  const outsideFile = join(import.meta.dirname, "outside.txt");
  writeFileSync(outsideFile, "line");

  let state = (seed * 2654435761) >>> 0 || 1;
  const rand = () => {
    state ^= state << 13;
    state >>>= 0;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const chance = (share) => rand() < share;
  const upTo = (most) => 1 + Math.floor(rand() * most);
  const shuffled = (list) => {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };
  const typing = (share) =>
    chance(share)
      ? [
          {
            op: "type",
            words: Math.floor(rand() * 3),
            unique: chance(options.unique ?? 0.5),
            order: pick(["hook-first", "enqueue-first"]),
          },
        ]
      : [];
  const planTurn = () => {
    const events = typing(0.5);
    let id = 0;
    for (let batch = upTo(3); batch > 0; batch--) {
      const calls = Array.from({ length: upTo(3) }, () => ({
        id: ++id,
        kind: pick(kinds),
      }));
      if (chance(0.4)) events.push({ op: "worker-start" });
      if (chance(0.6)) {
        for (const call of calls)
          events.push({ op: "start", call }, ...typing(0.35));
        for (const call of shuffled(calls))
          events.push({ op: "end", call }, ...typing(0.25));
      } else
        for (const call of calls) {
          events.push({ op: "start", call }, ...typing(0.3));
          events.push({ op: "end", call }, ...typing(0.2));
        }
      if (chance(0.4)) events.push({ op: "worker-end" });
      if (chance(options.absorb ?? 0.35)) events.push({ op: "absorb" });
      events.push(...typing(0.4));
      if (chance(0.25)) events.push({ op: "send-back" });
    }
    const end = pick(["stop", "stop", "interrupt"]);
    const opening = pick(["hook-first", "row-first"]);
    // The unused draw keeps each seed's scenarios those of FINAL-001.
    rand();
    return { events, end, opening };
  };
  const plans = Array.from({ length: count }, () =>
    Array.from({ length: upTo(3) }, planTurn),
  );

  for (const [number, plan] of plans.entries())
    test(`WO-344 FINAL-001 sweep ${seed}:${number}`, (t) => {
      const sendsBack = plan.some((turn) =>
        turn.events.some(({ op }) => op === "send-back"),
      );
      const f = sendsBack ? continuingPromptFixture(t) : heldPromptFixture(t);
      const sessionId = "synthetic-session";
      const messages = [];
      const queue = [];
      const running = new Map();
      const workers = [];
      const log = [];
      const problems = [];
      let clock = 0;
      let turnNumber = 1;
      let tools = 0;
      let uniques = 0;
      let asked = false;
      let ended = false;

      const append = (row) =>
        f.append({ timestamp: new Date().toISOString(), ...row });
      const userRow = (content, more = {}) =>
        append({ type: "user", message: { role: "user", content }, ...more });
      const resultRow = (id, denied, failed = denied) =>
        userRow([
          {
            type: "tool_result",
            tool_use_id: id,
            is_error: failed,
            content: denied
              ? "Permission to use this tool has been denied."
              : "",
          },
        ]);
      const textResult = (path) => ({
        type: "text",
        file: {
          filePath: path,
          content: "line",
          numLines: 1,
          startLine: 1,
          totalLines: 1,
        },
      });
      const imageResult = {
        type: "image",
        file: {
          base64: png,
          type: "image/png",
          originalSize: Buffer.from(png, "base64").length,
          dimensions: { originalWidth: 1, originalHeight: 1 },
        },
      };
      const tool = (kind) => {
        if (kind === "mcp")
          return {
            name: "mcp__fixture__lookup",
            input: { query: "x" },
            response: [{ type: "text", text: "Fixture" }],
          };
        if (kind === "outside")
          return {
            name: "Read",
            input: { file_path: outsideFile },
            response: textResult(outsideFile),
          };
        if (kind === "read" || kind === "image") {
          const path = join(f.root, kind === "read" ? "read.txt" : "read.png");
          writeFileSync(
            path,
            kind === "read" ? "line" : Buffer.from(png, "base64"),
          );
          return {
            name: "Read",
            input: { file_path: path },
            response: kind === "read" ? textResult(path) : imageResult,
          };
        }
        return {
          name: "Bash",
          input: {
            command:
              kind === "failed" ? "grep -rn p --include=*.nomatch ." : "true",
          },
          response: { stdout: "", stderr: "" },
        };
      };
      const begin = (kind, more = {}) => {
        const { name, input: toolInput, response } = tool(kind);
        const fields = {
          ...(kind === "below" ? { cwd: join(f.root, "docs") } : {}),
          transcript_path: f.transcript,
          tool_use_id: "sweep-tool-" + ++tools,
          tool_name: name,
          tool_input: toolInput,
          ...more,
        };
        invoke(f.root, "write-observer", input(f.root, "PreToolUse", fields));
        return { fields, response };
      };
      const finish = ({ fields, response }, failed = false) =>
        (failed
          ? invoke(
              f.root,
              "failure-observer",
              input(f.root, "PostToolUseFailure", {
                ...fields,
                error:
                  "Exit code 1\nzsh:1: no matches found: --include=*.nomatch",
              }),
            )
          : invoke(
              f.root,
              "read-observer",
              input(f.root, "PostToolUse", {
                ...fields,
                tool_response: response,
              }),
            )
        ).hookSpecificOutput?.additionalContext ?? "";
      // The hook asks for more work once in a dispatch, and not in a turn
      // that a new typed message opened.
      const sentBack = () => {
        const answer = invoke(
          f.root,
          "finish",
          input(f.root, "Stop", { transcript_path: f.transcript }),
        );
        if (answer.decision !== "block") return false;
        asked = true;
        userRow("Stop hook feedback:\n" + answer.reason, { isMeta: true });
        return true;
      };
      const deliver = (message, attached) => {
        message.delivered = true;
        if (!attached) {
          append({ type: "queue-operation", operation: "dequeue", sessionId });
          userRow(message.text, { promptSource: "queued" });
          return;
        }
        const ids = { delivery: message.id, command: "command-" + message.id };
        append({
          type: "queue-operation",
          operation: "remove",
          sessionId,
          content: message.text,
          deliveryId: ids.delivery,
          commandUuid: ids.command,
          reason: "absorbed_mid_turn",
        });
        append({
          type: "attachment",
          attachment: {
            type: "queued_command",
            prompt: message.text,
            commandMode: "prompt",
            delivery_id: ids.delivery,
            source_uuid: ids.command,
            origin: { kind: "human" },
          },
        });
      };

      const act = {
        type({ words, unique, order }) {
          const text = unique
            ? `Unique fixture question ${++uniques}?`
            : repeated[words];
          const enqueue = () =>
            append({
              type: "queue-operation",
              operation: "enqueue",
              sessionId,
              content: text,
            });
          if (order === "enqueue-first") enqueue();
          f.submit(text);
          if (order === "hook-first") enqueue();
          const receipt = wo178Rows(f.root).findLast(
            (row) => row.typedEvent === "OperatorMessageObserved",
          );
          const message = {
            number: messages.length + 1,
            id: "delivery-" + (messages.length + 1),
            text,
            observedAt: receipt.recordedAt,
            at: ++clock,
            turn: turnNumber,
          };
          messages.push(message);
          queue.push(message);
          log.push("type #" + message.number);
        },
        start({ call }) {
          Object.assign(call, begin(call.kind));
          log.push(`start ${call.id} ${call.kind}`);
          ++clock;
          const { tool_use_id, tool_name, tool_input } = call.fields;
          if (call.kind === "auto-denied")
            invoke(
              f.root,
              "permission-denied",
              input(f.root, "PermissionDenied", {
                tool_name,
                tool_use_id,
                tool_input,
                reason: "Fixture",
              }),
            );
          if (call.kind.endsWith("denied")) resultRow(tool_use_id, true);
          else running.set(call, clock);
        },
        end({ call }) {
          if (!running.has(call)) return;
          const began = running.get(call);
          const earlier = [...running.values()].filter((at) => at < began);
          const want = messages.filter(
            (message) =>
              message.turn === turnNumber &&
              !message.delivered &&
              !message.handedOver &&
              message.at < began &&
              !earlier.some((at) => message.at < at),
          );
          const failed = call.kind === "failed";
          const context = finish(call, failed);
          running.delete(call);
          resultRow(call.fields.tool_use_id, false, failed);
          const names = want.map(({ number }) => "#" + number).join(" ");
          log.push(`end ${call.id}${names ? " hands over " + names : ""}`);
          let last = -1;
          let inOrder = true;
          for (const message of want) {
            message.handedOver = true;
            const at = context.indexOf(
              message.observedAt + "\n" + message.text,
            );
            if (at <= last) inOrder = false;
            last = Math.max(last, at);
          }
          const once = messages.every(
            ({ text }) =>
              context.split("\n" + text).length - 1 ===
              want.filter((message) => message.text === text).length,
          );
          if (!inOrder || !once)
            problems.push(
              `call ${call.id} (${call.kind}) owed ${names || "nothing"}`,
            );
        },
        "worker-start"() {
          workers.push(
            begin("bash", {
              agent_id: "fixture-worker",
              agent_type: "general-purpose",
            }),
          );
          log.push("worker starts");
        },
        "worker-end"() {
          const call = workers.shift();
          if (!call) return;
          if (finish(call)) problems.push("a worker's result held a message");
          log.push("worker ends");
        },
        absorb() {
          if (running.size) return;
          for (const message of queue.splice(0)) deliver(message, true);
          log.push("host takes the queue in");
        },
        "send-back"() {
          if (asked || running.size) return;
          ended = !sentBack();
          log.push(ended ? "Stop accepted" : "Stop sent back");
        },
      };

      for (const [index, turn] of plan.entries()) {
        ended = false;
        for (const event of turn.events) {
          act[event.op](event);
          if (ended) break;
        }
        if (index === plan.length - 1) break;
        if (!ended && turn.end === "interrupt") {
          userRow([{ type: "text", text: precedingFixtureInterrupt }]);
          log.push("interrupt");
        } else if (!ended) {
          if (!sendsBack) f.stop();
          else if (sentBack()) {
            log.push("Stop sent back");
            continue;
          }
          log.push("Stop accepted");
        }
        turnNumber++;
        if (queue.length) {
          for (const message of queue.splice(0)) deliver(message, false);
          log.push("queued opening");
          continue;
        }
        const text = "Opening " + turnNumber;
        if (turn.opening === "hook-first") f.submit(text);
        userRow(text, { promptSource: "typed" });
        if (turn.opening === "row-first") f.submit(text);
        log.push("typed opening");
      }

      const owed = messages.filter((message) => message.handedOver).length;
      const receipts = wo178Rows(f.root).filter(
        (row) => row.typedEvent === "OperatorMessageHandedOver",
      );
      const once = new Set(receipts.map((row) => row.promptIndex)).size;
      if (receipts.length !== owed || once !== owed)
        problems.push(`${receipts.length} receipts for ${owed} messages`);
      if (/fixture question/u.test(readFileSync(f.journal, "utf8")))
        problems.push("the journal holds message text");
      console.log(
        `WO-344 FINAL-001 sweep ${seed}:${number} ${problems.length ? "differs" : "agrees"} | typed ${messages.length}, owed ${owed} | ${log.join(", ")}${problems.length ? " | " + problems.join("; ") : ""}`,
      );
    });
}

const [seed = "1", count = "20", options = "{}"] = process.argv.slice(2);
const directory = createFixtureRoot(join(tmpdir(), "dotln-wo344-overlap-"));
try {
  const suite = resolve(
    import.meta.dirname,
    "../../../scripts/test-harness.mjs",
  );
  const home = pathToFileURL(suite).href;
  const copy = join(directory, "overlapping-calls.test.mjs");
  writeFileSync(
    copy,
    readFileSync(suite, "utf8")
      .replaceAll("import.meta.url", JSON.stringify(home))
      .replace(
        /(\bfrom\s+|\bimport\s+|\bimport\()"(\.\.?\/[^"]+)"/gu,
        (_, lead, path) => lead + JSON.stringify(new URL(path, home).href),
      ) + `\n(${cases})();\n`,
  );
  const run = spawnSync(
    process.execPath,
    ["--test", "--test-name-pattern", "^WO-344 FINAL-001 sweep ", copy],
    {
      encoding: "utf8",
      maxBuffer: 256 * 1024 * 1024,
      env: {
        ...process.env,
        WO344_SWEEP_SEED: seed,
        WO344_SWEEP_COUNT: count,
        WO344_SWEEP_OPTIONS: options,
      },
    },
  );
  const lines = run.stdout
    .split("\n")
    .filter((row) => row.startsWith("WO-344 FINAL-001 sweep "));
  const total = (name) =>
    lines.reduce(
      (sum, row) =>
        sum + Number(row.match(new RegExp(name + " (\\d+)", "u"))[1]),
      0,
    );
  const differ = lines.filter((row) => / differs \|/u.test(row));
  if (differ.length) console.log(differ.join("\n"));
  console.log(
    `seed ${seed}, options ${options}: ${lines.length} scenarios, ${differ.length} differ, ${total("typed")} typed, ${total("owed")} owed`,
  );
  const passed = Number(run.stdout.match(/^\S+ pass (\d+)$/mu)?.[1] ?? NaN);
  if (lines.length !== Number(count) || passed !== Number(count)) {
    console.error("A scenario did not reach its end.");
    console.error(run.stdout.slice(-3000), run.stderr.slice(-1000));
    process.exitCode = 2;
  } else process.exitCode = differ.length ? 1 : 0;
} finally {
  removeTemporaryPath(directory, { recursive: true, force: true });
}
