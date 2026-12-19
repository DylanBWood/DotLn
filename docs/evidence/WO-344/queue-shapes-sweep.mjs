// Drives the emitted hooks through seeded turns in Claude Code's queue shapes.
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
  const seed = Number(process.env.QUEUE_SWEEP_SEED);
  const scenarios = Number(process.env.QUEUE_SWEEP_COUNT);
  const questions = ["Alpha fixture question?", "Beta fixture question?"];
  const controls = ["analysis: Epsilon fixture words", "analysis: off"];
  const textless = "Delta fixture question?";
  const command = "/note Gamma fixture words";
  let state = seed >>> 0 || 1;
  const random = () => {
    state ^= state << 13;
    state >>>= 0;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
  const pick = (values) => values[Math.floor(random() * values.length)];
  const chance = (share) => random() < share;

  for (let scenario = 0; scenario < scenarios; scenario++)
    test(`WO-344 queue sweep ${seed}:${scenario}`, (t) => {
      useOwnTemporaryRoot(t);
      const f = heldPromptFixture(t);
      let controlled = false;
      const words = () => {
        if (!chance(0.15)) return pick(questions);
        controlled = !controlled;
        return controls[controlled ? 0 : 1];
      };
      const log = [];
      const problems = [];
      const messages = [];
      let queue = [];
      let turn = 1;
      let calls = 0;
      const append = (row) =>
        f.append({ timestamp: new Date().toISOString(), ...row });
      const operation = (name, content, fields) =>
        append({
          type: "queue-operation",
          operation: name,
          content,
          ...fields,
        });
      // Claude Code can be writing a row while a prompt hook reads the file.
      const during = (row, step) => {
        const line = JSON.stringify({
          timestamp: new Date().toISOString(),
          ...row,
        });
        const cut = 1 + Math.floor(random() * line.length);
        appendFileSync(f.transcript, line.slice(0, cut));
        step();
        appendFileSync(f.transcript, `${line.slice(cut)}\n`);
      };
      const user = (content, fields) =>
        append({ type: "user", message: { role: "user", content }, ...fields });
      const commandRows = () => {
        user(
          "<command-message>note</command-message>\n<command-name>/note</command-name>\n<command-args>Gamma fixture words</command-args>",
        );
        user("Expanded fixture command.", { isMeta: true });
      };

      const type = (where) => {
        const kind = chance(0.15)
          ? "command"
          : chance(0.15)
            ? "textless"
            : "question";
        const m = { kind, turn, from: calls + 1, n: messages.length + 1 };
        m.typedAt = new Date().toISOString();
        if (kind === "command") operation("enqueue", command);
        else {
          m.text = kind === "textless" ? textless : words();
          const content = kind === "textless" ? undefined : m.text;
          const positioned = !chance(0.2);
          const submit = () => f.submit(m.text, positioned);
          const shape = random();
          if (shape < 0.2) {
            m.cut = true;
            during(
              { type: "queue-operation", operation: "enqueue", content },
              submit,
            );
          } else {
            if (shape < 0.4) operation("enqueue", content);
            if (shape > 0.85) during({ type: "progress" }, submit);
            else submit();
            if (shape >= 0.4) operation("enqueue", content);
          }
          m.receipt = wo178Rows(f.root).findLast(
            (row) => row.typedEvent === "OperatorMessageObserved",
          );
        }
        messages.push(m);
        queue.push(m);
        log.push(
          `${controls.includes(m.text) ? m.text.slice(0, 13) : kind}#${m.n}${m.receipt && !m.receipt.transcriptCursor ? "~" : ""}${m.cut ? "/" : ""}${where}`,
        );
      };
      const takeBack = (where) => {
        if (!queue.length) return;
        for (const m of queue) {
          operation(
            "popAll",
            m.kind === "textless" ? undefined : (m.text ?? command),
          );
          m.gone = true;
        }
        log.push(`back(${queue.map((m) => `#${m.n}`).join("")})${where}`);
        queue = [];
      };
      const act = (where) => {
        for (let left = Math.floor(random() * 3); left > 0; left--)
          if (chance(0.25)) takeBack(where);
          else type(where);
      };

      const call = () => {
        const number = ++calls;
        const failed = chance(0.15);
        const { payload } = f.start({ failed });
        if (chance(0.4)) act("@call");
        const prompts = queue.filter((m) => m.kind !== "command");
        const absorbed = chance(0.4) ? prompts : [];
        queue = queue.filter((m) => !absorbed.includes(m));
        const remove = () => {
          for (const m of absorbed)
            operation("remove", m.kind === "textless" ? undefined : m.text, {
              reason: "absorbed_mid_turn",
              deliveryId: `delivery-${m.n}`,
            });
        };
        const deliver = () => {
          for (const m of absorbed) {
            m.gone = true;
            append({
              timestamp: m.typedAt,
              type: "attachment",
              attachment: {
                type: "queued_command",
                prompt: m.text,
                commandMode: "prompt",
                delivery_id: `delivery-${m.n}`,
              },
            });
          }
        };
        const late = chance(0.3);
        const removed = !late || chance(0.5);
        if (removed) remove();
        if (!late) deliver();
        const expected = messages.filter(
          (m) =>
            m.kind === "question" &&
            m.turn === turn &&
            m.from <= number &&
            !m.gone &&
            !m.handed,
        );
        for (const m of expected) m.handed = true;
        const context =
          invoke(f.root, failed ? "failure-observer" : "read-observer", payload)
            .hookSpecificOutput?.additionalContext ?? "";
        if (!removed) remove();
        if (late) deliver();
        log.push(
          `call${number}${absorbed.length ? `(takes ${absorbed.map((m) => `#${m.n}`).join("")}${late ? " late" : ""})` : ""}`,
        );
        const want = expected.map((m) => `${m.receipt.recordedAt}\n${m.text}`);
        const at = want.map((block) => context.indexOf(block));
        const texts = [...questions, ...controls];
        const counted = texts.map((text) => context.split(text).length - 1);
        const wanted = texts.map(
          (text) => expected.filter((m) => m.text === text).length,
        );
        if (
          at.some((place, index) => place <= (at[index - 1] ?? -1)) ||
          counted.join() !== wanted.join() ||
          /Gamma|Delta/u.test(context)
        )
          problems.push(
            `call${number} expected ${expected.map((m) => `#${m.n}`).join("") || "nothing"}, got ${counted.join("+")} copies`,
          );
      };

      const openTyped = () => {
        const kind = pick(["question", "command", "notice"]);
        if (kind === "command") {
          f.submit(command);
          commandRows();
        } else if (kind === "notice") {
          operation("enqueue", precedingFixtureNotice);
          operation("dequeue");
          f.submit(precedingFixtureNotice);
          user(precedingFixtureNotice, {
            promptSource: "system",
            origin: { kind: "task-notification" },
          });
        } else {
          const text = words();
          const submit = () => f.submit(text, !chance(0.2));
          const shape = random();
          if (shape < 0.2)
            during(
              {
                type: "user",
                promptSource: "typed",
                message: { role: "user", content: text },
              },
              submit,
            );
          else {
            if (shape < 0.45) user(text, { promptSource: "typed" });
            submit();
            if (shape >= 0.45) user(text, { promptSource: "typed" });
          }
        }
        log.push(`opens(typed ${kind}${controlled ? " under analysis" : ""})`);
      };

      const endTurn = () => {
        if (chance(0.2)) {
          // The queue of a session that ended leaves no row behind.
          for (const m of queue) m.gone = true;
          queue = [];
          resumeSession(f);
          turn++;
          log.push("RESUME");
          openTyped();
          return;
        }
        const stopped = chance(0.5);
        const commandAt = queue.findIndex((m) => m.kind === "command");
        const first = queue.splice(
          0,
          commandAt < 0 ? queue.length : Math.max(commandAt, 1),
        );
        if (stopped) f.stop();
        for (const _ of first) operation("dequeue");
        if (!stopped) f.user(precedingFixtureInterrupt);
        turn++;
        log.push(stopped ? "STOP" : "ESCAPE");
        if (first[0]?.kind === "command") {
          f.submit(command);
          commandRows();
          first[0].gone = true;
          log.push(`opens(command#${first[0].n})`);
        } else if (first.length) {
          for (const m of first) {
            user(m.text, { promptSource: "queued" });
            m.gone = true;
          }
          log.push(`opens(${first.map((m) => `#${m.n}`).join("")})`);
        } else openTyped();
      };

      const turns = 1 + Math.floor(random() * 4);
      for (let left = turns; left > 0; left--) {
        act("");
        for (let more = Math.floor(random() * 4); more > 0; more--) {
          call();
          if (chance(0.5)) act("");
        }
        if (left > 1) endTurn();
      }
      const rows = wo178Rows(f.root)
        .filter((row) => row.typedEvent === "OperatorMessageHandedOver")
        .map((row) => row.observedAt);
      const handed = messages
        .filter((m) => m.handed)
        .map((m) => m.receipt.recordedAt);
      if (rows.join() !== handed.join())
        problems.push(
          `hand-over rows ${rows.length}, expected ${handed.length}`,
        );
      console.log(
        `WO-344 queue sweep ${seed}:${scenario} ${problems.length ? "differs" : "ok"} | ${log.join(" ")}${problems.length ? ` || ${problems.join("; ")}` : ""}`,
      );
    });
}

const [seed = "1", count = "60"] = process.argv.slice(2);
const directory = createFixtureRoot(join(tmpdir(), "dotln-wo344-queue-"));
try {
  const suite = resolve(
    import.meta.dirname,
    "../../../scripts/test-harness.mjs",
  );
  const home = pathToFileURL(suite).href;
  const copy = join(directory, "queue-shapes-sweep.test.mjs");
  writeFileSync(
    copy,
    `${readFileSync(suite, "utf8")
      .replaceAll("import.meta.url", JSON.stringify(home))
      .replace(
        /(\bfrom\s+|\bimport\s+|\bimport\()"(\.\.?\/[^"]+)"/gu,
        (_, lead, path) => lead + JSON.stringify(new URL(path, home).href),
      )}\n(${cases})();\n`,
  );
  const run = spawnSync(
    process.execPath,
    ["--test", "--test-name-pattern", "^WO-344 queue sweep ", copy],
    {
      encoding: "utf8",
      maxBuffer: 256 * 1024 * 1024,
      env: {
        ...process.env,
        QUEUE_SWEEP_SEED: seed,
        QUEUE_SWEEP_COUNT: count,
      },
    },
  );
  const lines = run.stdout
    .split("\n")
    .filter((line) => line.startsWith("WO-344 queue sweep "));
  const differs = lines.filter((line) => line.includes(" differs | "));
  for (const line of lines) console.log(line);
  console.log(
    `seed ${seed}: ${lines.length} of ${count} scenarios finished, ${differs.length} differ`,
  );
  process.exitCode = differs.length ? 1 : 0;
  if (lines.length !== Number(count)) {
    console.error(run.stdout.slice(-4000), run.stderr.slice(-1000));
    process.exitCode = 2;
  }
} finally {
  removeTemporaryPath(directory, { recursive: true, force: true });
}
