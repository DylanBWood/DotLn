// WO-344, VER-002: a prompt Claude Code has already delivered that a tool
// call's end hands over again. On 2.1.341 a turn ended in a rate-limit error
// and Claude Code ran no Stop hook. It later resumed the work with an
// auto-continuation prompt: it queued and dequeued the prompt, delivered it as
// a user row marked isMeta and then ran the prompt hook. The cases below are
// appended to a temporary copy of scripts/test-harness.mjs, so they drive this
// checkout's emitted hooks through the order's own fixture, heldPromptFixture.
// The case has a control that differs in one fact. Prints a line for each
// and exits 1 while the counterexample stands. The checkout's own files are
// read and never written.
//
//   node scripts/harness.mjs bounded -- node docs/evidence/WO-344/delivered-prompt-handed-over.mjs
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
  const continuation = "Continue from where you left off.";
  // Which of the calls carried the words with its result: the first is 0,
  // none is -1.
  const handedAt = (contexts, words) => {
    const at = contexts.flatMap((text, n) => (text.includes(words) ? [n] : []));
    assert.ok(at.length < 2, "the words are handed over twice");
    return at[0] ?? -1;
  };
  const outcome = (at) =>
    at < 0 ? "never handed over" : `handed over at call ${at + 1}`;
  const pair = (name, control, run) => {
    for (const fact of [name, `${name} (control: ${control})`])
      test(`WO-344 VER-002 ${fact}`, (t) => run(t, fact, fact !== name));
  };
  // The rows Claude Code wrote when it resumed after the error, then the
  // prompt hook. The control delivers the same words in a plain user row.
  const resume = (f, plain) => {
    f.enqueue(continuation);
    f.append({ type: "queue-operation", operation: "dequeue" });
    f.append({
      type: "user",
      ...(plain ? {} : { isMeta: true, origin: { kind: "auto-continuation" } }),
      promptSource: "system",
      timestamp: new Date().toISOString(),
      message: { role: "user", content: continuation },
    });
    f.submit(continuation);
  };
  // A question typed during the continuation's first request is held. It
  // must go out at the first call and the delivered continuation never.
  const judge = (f, name) => {
    f.queue();
    const contexts = [f.call(), f.call(), f.call()];
    const at = [continuation, heldText].map((words) =>
      handedAt(contexts, words),
    );
    console.log(
      `WO-344 VER-002 ${name}: continuation ${outcome(at[0])}; question ${outcome(at[1])}`,
    );
    assert.deepEqual(at, [-1, 0]);
  };

  // F1. The error ends the work without a Stop row, so the journal's turn
  // goes on and the continuation's prompt row is one typed during the work.
  pair(
    "F1 a rate-limit error, then an auto-continuation delivered as an isMeta row",
    "delivered as a plain user row",
    (t, name, plain) => {
      const f = heldPromptFixture(t);
      f.call();
      f.append({
        type: "assistant",
        isApiErrorMessage: true,
        error: "rate_limit",
        timestamp: new Date().toISOString(),
        message: {
          role: "assistant",
          model: "<synthetic>",
          stop_reason: "stop_sequence",
          content: [{ type: "text", text: "Fixture rate limit." }],
        },
      });
      resume(f, plain);
      judge(f, name);
    },
  );
}

const directory = createFixtureRoot(join(tmpdir(), "dotln-wo344-ver002-"));
try {
  const home = pathToFileURL(suite).href;
  const copy = join(directory, "delivered-prompt-handed-over.test.mjs");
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
    ["--test", "--test-name-pattern", "^WO-344 VER-002 ", copy],
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  const lines = run.stdout.split("\n");
  const said = lines.filter((line) => line.startsWith("WO-344 VER-002 "));
  const count = (kind) =>
    Number(
      run.stdout.match(new RegExp(`^\\S+ ${kind} (\\d+)$`, "mu"))?.[1] ?? NaN,
    );
  console.log([...new Set(said)].join("\n"));
  console.log(
    `cases ${count("tests")}, as the criterion says ${count("pass")}, counterexamples ${count("fail")}`,
  );
  // A case that failed before it reached its line failed for another reason.
  if (new Set(said).size !== 2 || count("tests") !== 2) {
    console.log("A case did not reach its observation:");
    console.log(run.stdout.slice(-6000) + run.stderr.slice(-2000));
  }
  process.exitCode = run.status ?? 1;
} finally {
  removeTemporaryPath(directory, { recursive: true, force: true });
}
