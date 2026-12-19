// WO-344, VER-001: a message the host holds that no tool call's end hands over.
// The cases below are appended to a temporary copy of scripts/test-harness.mjs,
// so they drive this checkout's emitted hooks through the order's own fixture,
// heldPromptFixture. Each case has a control that differs in one fact. Prints
// a line for each and exits 1 while a counterexample stands. The checkout's
// own files are read and never written.
//
//   node scripts/harness.mjs bounded -- node docs/evidence/WO-344/held-message-counterexamples.mjs
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "../../../scripts/lib/temporary-roots.mjs";

const suite = resolve(import.meta.dirname, "../../../scripts/test-harness.mjs");

// Runs inside the copied suite, so test, assert, heldPromptFixture and the
// other names it does not declare are that suite's own.
function cases() {
  // Which of the own calls that started after the message and ended carried
  // its words with the result: the first is 0, none is -1.
  const handedAt = (contexts, words = heldText) => {
    const at = contexts.flatMap((text, n) => (text.includes(words) ? [n] : []));
    assert.ok(at.length < 2, "the message is handed over twice");
    return at[0] ?? -1;
  };
  const report = (name, at) =>
    console.log(
      `VER-001 ${name}: ${at < 0 ? "never handed over" : `handed over at call ${at + 1}`}`,
    );
  const pair = (name, control, run) => {
    for (const fact of [name, `${name} (control: ${control})`])
      test(`VER-001 ${fact}`, (t) => run(t, fact, fact !== name));
  };
  // The rows Claude Code writes for a call and for what came back from it.
  const hostCall = (f, id, name, content, is_error = false) => {
    const row = (role, block) =>
      f.append({
        type: role,
        timestamp: new Date().toISOString(),
        message: { role, content: [block] },
      });
    row("assistant", { type: "tool_use", id, name, input: {} });
    row("user", { type: "tool_result", tool_use_id: id, content, is_error });
  };

  // F1. A permission rule's denial runs the PreToolUse hooks and no later one.
  pair("F1 an earlier call was denied", "it ended", (t, name, ends) => {
    const f = heldPromptFixture(t);
    f.queue();
    const first = f.start();
    const contexts = [];
    if (ends) contexts.push(first());
    else
      hostCall(
        f,
        first.payload.tool_use_id,
        "Bash",
        "Permission to use Bash has been denied.",
        true,
      );
    contexts.push(f.call(), f.call(), f.call());
    const at = handedAt(contexts);
    report(name, at);
    assert.equal(at, 0);
  });
  // F1. An MCP result is an array of content blocks. The observer refuses the
  // event at $.tool_response and writes no row for the call's end.
  pair(
    "F1 the first call was an MCP call",
    "its result is an object",
    (t, name, object) => {
      const f = heldPromptFixture(t);
      f.queue();
      const content = [{ type: "text", text: "Fixture documentation." }];
      const fields = {
        transcript_path: f.transcript,
        tool_name: "mcp__fixture__query-docs",
        tool_input: { query: "fixture" },
        tool_use_id: "fixture-mcp",
      };
      invoke(f.root, "write-observer", input(f.root, "PreToolUse", fields));
      const end = invoke(
        f.root,
        "read-observer",
        input(f.root, "PostToolUse", {
          ...fields,
          tool_response: object ? { content } : content,
        }),
      );
      hostCall(f, fields.tool_use_id, fields.tool_name, content);
      const at = handedAt([
        end.hookSpecificOutput?.additionalContext ?? "",
        f.call(),
        f.call(),
        f.call(),
      ]);
      report(name, at);
      assert.equal(at, 0, "the MCP call is the first that started after it");
    },
  );
  // F2. The Stop hook blocks the stop and the same turn goes on. Its journal
  // row ends the journal's turn and no prompt row opens another.
  pair(
    "F2 the Stop hook sent the session back",
    "a new prompt opened the turn",
    (t, name, opened) => {
      const f = heldPromptFixture(t);
      write(f.root, "KIT-MANIFEST.json", json({ files: [] }));
      write(
        f.root,
        "docs/control/fixture-status.json",
        json({ ...control, legalNextActions: ["next"] }),
      );
      write(
        f.root,
        "dotln.config.json",
        json({ version: 1, features: { [CONTINUE_UNFINISHED]: true } }),
      );
      emitHarness(f.root);
      f.stop();
      f.submit("resume: next");
      f.user("resume: next");
      f.call();
      const stop = invoke(
        f.root,
        "finish",
        input(f.root, "Stop", { transcript_path: f.transcript }),
      );
      assert.equal(stop.decision, "block", "given: the stop is refused");
      f.append({
        type: "user",
        isMeta: true,
        timestamp: new Date().toISOString(),
        message: {
          role: "user",
          content: "Stop hook feedback:\n" + stop.reason,
        },
      });
      if (opened) {
        f.submit("Fresh opening");
        f.user("Fresh opening");
      }
      f.call();
      f.queue();
      const at = handedAt([f.call(), f.call(), f.call()]);
      report(name, at);
      assert.equal(at, 0);
    },
  );
  // F2. The host sends what is still queued when a turn ends, or when Esc or
  // the send-now key interrupts it, as the next turn. No prompt hook runs then.
  for (const [boundary, end] of [
    ["a Stop", (f) => f.stop()],
    ["an interrupt", (f) => f.user(precedingFixtureInterrupt)],
  ])
    pair(
      `F2 a message queued across ${boundary} opened the turn`,
      "a new prompt opened it",
      (t, name, opened) => {
        const f = heldPromptFixture(t);
        f.call();
        f.queue(otherHeldText);
        end(f);
        if (opened) f.submit("Fresh opening");
        f.user(opened ? "Fresh opening" : otherHeldText);
        f.call();
        f.queue();
        const at = handedAt([f.call(), f.call(), f.call()]);
        report(name, at);
        assert.equal(at, 0);
      },
    );
  // F2. The second message typed in such a turn goes out and the first never.
  pair(
    "F2 two messages in a turn a queued message opened",
    "a new prompt opened it",
    (t, name, opened) => {
      const f = heldPromptFixture(t);
      f.queue("Earlier words");
      f.stop();
      if (opened) f.submit("Fresh opening");
      f.user(opened ? "Fresh opening" : "Earlier words");
      f.call();
      f.queue();
      f.queue(otherHeldText);
      const contexts = [f.call(), f.call()];
      const at = [heldText, otherHeldText].map((words) =>
        handedAt(contexts, words),
      );
      report(`${name}, first message`, at[0]);
      report(`${name}, second message`, at[1]);
      assert.deepEqual(at, [0, 0]);
    },
  );
}

const directory = createFixtureRoot(join(tmpdir(), "dotln-wo344-ver001-"));
try {
  const home = pathToFileURL(suite).href;
  const copy = join(directory, "held-message-counterexamples.test.mjs");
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
    ["--test", "--test-name-pattern", "^VER-001 ", copy],
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  const lines = run.stdout.split("\n");
  const said = lines.filter((line) => line.startsWith("VER-001 "));
  const count = (kind) =>
    Number(
      run.stdout.match(new RegExp(`^\\S+ ${kind} (\\d+)$`, "mu"))?.[1] ?? NaN,
    );
  console.log([...new Set(said)].join("\n"));
  console.log(
    `cases ${count("tests")}, as the criterion says ${count("pass")}, counterexamples ${count("fail")}`,
  );
  // A case that failed before it reached its line failed for another reason.
  if (said.length !== 14 || count("tests") !== 12) {
    console.log("A case did not reach its observation:");
    console.log(run.stdout.slice(-6000) + run.stderr.slice(-2000));
  }
  process.exitCode = run.status ?? 1;
} finally {
  removeTemporaryPath(directory, { recursive: true, force: true });
}
