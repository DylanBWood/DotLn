// WO-344 VER-004. Run from the worktree root with
// node scripts/harness.mjs bounded -- node docs/evidence/WO-344/host-shape-sweep.mjs [seed] [count] [options]
// where options is JSON such as {"words":1,"nocursor":0.25,"late":true,"turns":4}.
//
// Seeded scenarios drive the emitted hooks of the order's fixture with rows
// in the shapes Claude Code writes: enqueue rows without a delivery ID, a
// removal row (reason absorbed_mid_turn, deliveryId) and a queued-command
// attachment (delivery_id) when the host takes queued messages in at a
// call's end, either before or after the call's hook reads the transcript,
// and user rows with promptSource "queued" or "typed" for a turn's opening.
// A prompt's hook runs before or after its enqueue, and sometimes without a
// transcript. Turns end with an accepted Stop or an interrupt; whatever is
// still queued opens the next turn. Messages repeat each other's words.
//
// The oracle is criterion 1: a message typed during a turn, enqueued and
// not delivered when a call of the session's own that started after it
// ends, is handed over at that call, once, with its journal time, in typing
// order; a delivered message never is; the journal holds no message text.
// Each scenario prints its events and any difference. Exit 1 on any.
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
  const SEED = Number(process.env.WO344_SWEEP_SEED);
  const N = Number(process.env.WO344_SWEEP_COUNT);
  const OPTS = JSON.parse(process.env.WO344_SWEEP_OPTIONS);
  const ALL = ["Alpha fixture question?", "Beta fixture question?"];
  const WORDS = OPTS.words === 1 ? ALL.slice(0, 1) : ALL;
  let state = SEED >>> 0 || 1;
  const rand = () => {
    state ^= state << 13;
    state >>>= 0;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
  const pick = (xs) => xs[Math.floor(rand() * xs.length)];
  const chance = (p) => rand() < p;
  const typeOrder = () =>
    chance(OPTS.nocursor ?? 0.1)
      ? pick(["hook-first-nocursor", "enqueue-first-nocursor"])
      : pick(["hook-first", "enqueue-first"]);
  const typing = (max) => {
    const out = [];
    const k = Math.floor(rand() * (max + 1));
    for (let i = 0; i < k; i++)
      out.push({ text: pick(WORDS), order: typeOrder() });
    return out;
  };
  const plans = [];
  for (let s = 0; s < N; s++) {
    const turns = [];
    const turnCount = 1 + Math.floor(rand() * (OPTS.turns ?? 3));
    for (let tn = 0; tn < turnCount; tn++) {
      const calls = 1 + Math.floor(rand() * 3);
      const steps = [{ op: "type", list: typing(2) }];
      for (let c = 0; c < calls; c++) {
        steps.push({
          op: "call",
          failed: chance(0.15),
          during: chance(0.35) ? typing(1) : [],
          absorb: chance(OPTS.absorb ?? 0.45)
            ? pick(
                OPTS.late
                  ? ["before-hook", "after-hook"]
                  : ["before-hook", "before-hook", "after-hook"],
              )
            : "none",
        });
        if (chance(0.4)) steps.push({ op: "type", list: typing(2) });
      }
      const end = {
        kind: pick(["stop", "interrupt"]),
        dequeue: chance(0.5),
        opening: {
          text: pick(WORDS),
          order: chance(OPTS.nocursor ?? 0.1)
            ? "row-first-nocursor"
            : pick(["hook-first", "row-first"]),
        },
      };
      turns.push({ steps, end: tn < turnCount - 1 ? end : null });
    }
    plans.push(turns);
  }

  for (const [s, plan] of plans.entries())
    test(`WO-344 VER-004 sweep ${SEED}:${s}`, (t) => {
      const f = heldPromptFixture(t);
      const sessionId = "synthetic-session";
      const ts = () => new Date().toISOString();
      let ids = 0,
        tools = 0,
        started = 0,
        turn = 1;
      const queue = [];
      const messages = [];
      const log = [];
      const problems = [];
      const append = (row) => f.append({ timestamp: ts(), ...row });
      const enqueueRow = (content) =>
        append({
          type: "queue-operation",
          operation: "enqueue",
          sessionId,
          content,
        });
      const removeRow = (m) =>
        append({
          type: "queue-operation",
          operation: "remove",
          sessionId,
          content: m.text,
          deliveryId: m.id,
          commandUuid: "command-" + m.id,
          reason: "absorbed_mid_turn",
        });
      const attachRow = (m) =>
        append({
          type: "attachment",
          attachment: {
            type: "queued_command",
            prompt: m.text,
            commandMode: "prompt",
            delivery_id: m.id,
            source_uuid: "command-" + m.id,
            origin: { kind: "human" },
            timestamp: ts(),
          },
        });
      const userRow = (content, promptSource) =>
        append({
          type: "user",
          promptSource,
          message: { role: "user", content },
        });
      const label = (text) => (text === ALL[0] ? "A" : "B");
      const type = ({ text, order }, where) => {
        const cursor = !order.endsWith("nocursor");
        if (order.startsWith("enqueue-first")) {
          enqueueRow(text);
          f.submit(text, cursor);
        } else {
          f.submit(text, cursor);
          enqueueRow(text);
        }
        const receipt = wo178Rows(f.root).findLast(
          (row) => row.typedEvent === "OperatorMessageObserved",
        );
        assert.equal(receipt.digest, sha256(text));
        const m = {
          text,
          receipt,
          eligibleFrom: started + 1,
          delivered: false,
          handed: null,
          turn,
          id: "delivery-" + ++ids,
          n: messages.length + 1,
        };
        messages.push(m);
        queue.push(m);
        log.push(`type#${m.n}(${label(text)},${order},${where})`);
      };
      const call = (step) => {
        const k = ++started;
        const id = "sweep-tool-" + ++tools;
        const fields = {
          transcript_path: f.transcript,
          tool_name: "Bash",
          tool_input: {
            command: step.failed
              ? "grep -rn pattern --include=*.nomatch ."
              : "true",
          },
          tool_use_id: id,
        };
        invoke(f.root, "write-observer", input(f.root, "PreToolUse", fields));
        for (const typed of step.during) type(typed, `in-call${k}`);
        const absorbed = step.absorb === "none" ? [] : queue.splice(0);
        for (const m of absorbed) removeRow(m);
        append({
          type: "user",
          message: {
            role: "user",
            content: [
              {
                type: "tool_result",
                tool_use_id: id,
                is_error: step.failed,
                content: "",
              },
            ],
          },
        });
        const deliver = () => {
          for (const m of absorbed) {
            attachRow(m);
            m.delivered = true;
          }
        };
        if (step.absorb === "before-hook") deliver();
        const expected = messages.filter(
          (m) =>
            m.turn === turn &&
            !m.delivered &&
            m.handed === null &&
            m.eligibleFrom <= k,
        );
        for (const m of expected) m.handed = k;
        const event = step.failed ? "PostToolUseFailure" : "PostToolUse";
        const output = invoke(
          f.root,
          step.failed ? "failure-observer" : "read-observer",
          input(f.root, event, {
            ...fields,
            ...(step.failed
              ? {
                  error:
                    "Exit code 1\nzsh:1: no matches found: --include=*.nomatch",
                }
              : { tool_response: { stdout: "", stderr: "" } }),
          }),
        );
        const context = output.hookSpecificOutput?.additionalContext ?? "";
        const advisory = wo178Rows(f.root).at(-1).advisory;
        if (step.absorb === "after-hook") deliver();
        log.push(
          `call${k}${step.failed ? "!" : ""}[absorb=${step.absorb}${absorbed.length ? ":" + absorbed.map((m) => "#" + m.n).join("") : ""}]`,
        );
        let last = -1,
          ordered = true;
        for (const m of expected) {
          const at = context.indexOf(m.receipt.recordedAt + "\n" + m.text);
          if (at <= last) ordered = false;
          last = Math.max(last, at);
        }
        const counts = ALL.map((w) => context.split(w).length - 1);
        const want = ALL.map(
          (w) => expected.filter((m) => m.text === w).length,
        );
        if (
          !ordered ||
          counts.join() !== want.join() ||
          advisory ||
          output.systemMessage
        )
          problems.push(
            `call${k}: expected ${expected.map((m) => "#" + m.n + label(m.text)).join(",") || "nothing"} | got A×${counts[0]} B×${counts[1]}` +
              (ordered ? "" : " (missing, wrong time or wrong order)") +
              (advisory ? " with an advisory" : "") +
              (output.systemMessage ? " with a system message" : ""),
          );
      };
      const end = (e) => {
        if (e.kind === "stop") f.stop();
        else
          append({
            type: "user",
            message: {
              role: "user",
              content: [{ type: "text", text: precedingFixtureInterrupt }],
            },
          });
        turn++;
        log.push(e.kind === "stop" ? "STOP" : "INTERRUPT");
        if (queue.length) {
          for (const m of queue.splice(0)) {
            if (e.dequeue)
              append({
                type: "queue-operation",
                operation: "dequeue",
                sessionId,
              });
            userRow(m.text, "queued");
            m.delivered = true;
            log.push(`queued-opening(#${m.n})`);
          }
          return;
        }
        const { text, order } = e.opening;
        if (order === "hook-first") {
          f.submit(text);
          userRow(text, "typed");
        } else {
          userRow(text, "typed");
          f.submit(text, order === "row-first");
        }
        log.push(`typed-opening(${label(text)},${order})`);
      };
      for (const { steps, end: e } of plan) {
        for (const step of steps)
          if (step.op === "type")
            for (const typed of step.list) type(typed, "request");
          else call(step);
        if (e) end(e);
      }
      const rows = wo178Rows(f.root).filter(
        (row) => row.typedEvent === "OperatorMessageHandedOver",
      );
      const wanted = messages
        .filter((m) => m.handed !== null)
        .map((m) => m.receipt.recordedAt + ":" + m.receipt.digest);
      const got = rows.map((row) => row.observedAt + ":" + row.digest);
      if (wanted.join() !== got.join())
        problems.push(
          `hand-over rows: want ${wanted.length} got ${got.length}`,
        );
      const journal = readFileSync(f.journal, "utf8");
      if (ALL.some((w) => journal.includes(w)))
        problems.push("the journal holds message text");
      console.log(
        `WO-344 VER-004 sweep ${SEED}:${s} ${problems.length ? "differs" : "ok"} | ${log.join(" ")}` +
          (problems.length ? " || " + problems.join(" ; ") : ""),
      );
    });
}

const [seed = "2", count = "60", options = "{}"] = process.argv.slice(2);
const directory = createFixtureRoot(
  join(tmpdir(), "dotln-wo344-ver004-sweep-"),
);
try {
  const suite = resolve(
    import.meta.dirname,
    "../../../scripts/test-harness.mjs",
  );
  const home = pathToFileURL(suite).href;
  const copy = join(directory, "host-shape-sweep.test.mjs");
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
    ["--test", "--test-name-pattern", "^WO-344 VER-004 sweep ", copy],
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
    .filter((line) => line.startsWith("WO-344 VER-004 sweep "));
  const total = (kind) =>
    Number(
      run.stdout.match(new RegExp(`^\\S+ ${kind} (\\d+)$`, "mu"))?.[1] ?? NaN,
    );
  for (const line of lines) console.log(line);
  const differs = lines.filter((line) => line.includes(" differs | "));
  console.log(
    `seed ${seed}, options ${options}: scenarios ${lines.length}, differ ${differs.length}, tests ${total("tests")}, passed ${total("pass")}, failed ${total("fail")}`,
  );
  if (lines.length !== Number(count) || total("fail")) {
    console.error(run.stdout.slice(-4000), run.stderr.slice(-1000));
    process.exitCode = 2;
  } else process.exitCode = differs.length ? 1 : 0;
} finally {
  removeTemporaryPath(directory, { recursive: true, force: true });
}
