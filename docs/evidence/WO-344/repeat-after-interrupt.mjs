// WO-344 VER-003. Run from the root with
// node scripts/harness.mjs bounded -- node docs/evidence/WO-344/repeat-after-interrupt.mjs
//
// Drive the installed hook fixture in a temporary copy of the suite. The
// first queue entry opens the next turn. The operator types the same words
// again and the host records their enqueue before the prompt hook runs.
// Only the new copy is waiting when the first eligible own call ends.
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
  const variants = [
    "repeat",
    "repeat and a second question",
    "repeat after an own call",
    "repeat on failure",
    "control with Stop",
    "control with later enqueue",
    "control with different words",
    "control with native delivery",
  ];
  for (const name of variants) {
    test("WO-344 VER-003 " + name, (t) => {
      const f = heldPromptFixture(t);
      const enqueue = (content) =>
        f.append({
          type: "queue-operation",
          operation: "enqueue",
          commandMode: "prompt",
          timestamp: new Date().toISOString(),
          content,
        });
      f.submit(heldText);
      enqueue(heldText);
      if (name === "control with Stop") f.stop();
      else f.user(precedingFixtureInterrupt);
      f.append({
        type: "queue-operation",
        operation: "dequeue",
        timestamp: new Date().toISOString(),
      });
      f.user(heldText);
      if (name === "repeat after an own call") assert.equal(f.call(), "");

      const text =
        name === "control with different words" ? otherHeldText : heldText;
      const late = name === "control with later enqueue";
      if (!late) enqueue(text);
      f.submit(text);
      const receipt = wo178Rows(f.root).findLast(
        (row) => row.typedEvent === "OperatorMessageObserved",
      );
      assert.equal(receipt.source, "claude-prompt-hook");
      assert.equal(
        receipt.routeSource,
        late ? "transcript-user" : "transcript-enqueue",
      );
      if (late) enqueue(text);
      const delivered = name === "control with native delivery";
      if (delivered) f.user(text);
      const expected = delivered ? [] : [[receipt, text]];
      if (name === "repeat and a second question")
        expected.push([f.queue(otherHeldText).receipt, otherHeldText]);

      const first = f.call({ failed: name === "repeat on failure" });
      const next = f.call();
      const receipts = wo178Rows(f.root).filter(
        (row) => row.typedEvent === "OperatorMessageHandedOver",
      );
      const count = (context, words) => context.split(words).length - 1;
      const actual = [count(first, text), count(next, text)];
      console.log(
        "WO-344 VER-003 " +
          name +
          " | copies at first and next call " +
          actual.join(", ") +
          " | hand-over rows " +
          receipts.length +
          (expected.length === 2
            ? " | second question at first call " + count(first, otherHeldText)
            : ""),
      );
      assert.deepEqual(actual, delivered ? [0, 0] : [1, 0]);
      let last = -1;
      for (const [row, words] of expected) {
        const at = first.indexOf(row.recordedAt + "\n" + words);
        assert.ok(at > last, "missing message, wrong time or wrong order");
        last = at;
      }
      assert.equal(next, "");
      assert.deepEqual(
        receipts.map((r) => [r.observedAt, r.digest]),
        expected.map(([r]) => [r.recordedAt, r.digest]),
      );
    });
  }
}

const directory = createFixtureRoot(join(tmpdir(), "dotln-wo344-ver003-"));
try {
  const suite = resolve(
    import.meta.dirname,
    "../../../scripts/test-harness.mjs",
  );
  const home = pathToFileURL(suite).href;
  const copy = join(directory, "repeat-after-interrupt.test.mjs");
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
    ["--test", "--test-name-pattern", "^WO-344 VER-003 ", copy],
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  const lines = new Set(
    run.stdout.split("\n").filter((line) => line.startsWith("WO-344 VER-003 ")),
  );
  const count = (kind) =>
    Number(
      run.stdout.match(new RegExp(`^\\S+ ${kind} (\\d+)$`, "mu"))?.[1] ?? NaN,
    );
  if (lines.size !== 8 || count("tests") !== 8) {
    console.error("A case did not reach its observation.");
    console.error(run.stdout.slice(-2000), run.stderr.slice(-1000));
    process.exitCode = 2;
  } else {
    console.log([...lines].join("\n"));
    console.log(
      `cases ${count("tests")}, passed ${count("pass")}, failed ${count("fail")}`,
    );
    process.exitCode = run.status ?? 1;
  }
} finally {
  removeTemporaryPath(directory, { recursive: true, force: true });
}
