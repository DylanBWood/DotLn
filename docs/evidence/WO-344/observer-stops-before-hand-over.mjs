// WO-344 FINAL-001, finding F1. Run from the worktree root with
// node scripts/harness.mjs bounded -- node docs/evidence/WO-344/observer-stops-before-hand-over.mjs
//
// The hook that runs at a call's end records what the call read before it
// looks for held messages. When that record cannot be made, the hook stops
// there, and the message waits for a later call. This happens when a Read
// names a file outside the worktree or an image, and when the session's
// directory has moved below the worktree's root.
//
// Each case queues a message in the order's own fixture, then runs calls of
// the session's own through the emitted hooks with the payload Claude Code
// sends. Criterion 1 expects the message at the end of call 1, with its
// journal time. Controls differ from a counterexample in one fact. Prints
// one line per case and exits 1 while any case differs.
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
  const png = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
    "base64",
  );
  const line = "fixture line";
  const outside = (t) => {
    const directory = realpathSync(
      process
        .getBuiltinModule("node:fs")
        .mkdtempSync(join(tmpdir(), "dotln-wo344-outside-")),
    );
    t.after(() => rmSync(directory, { recursive: true, force: true }));
    return directory;
  };
  const readText = (directory) => {
    const path = join(directory, "read.txt");
    writeFileSync(path, line);
    return {
      tool_name: "Read",
      tool_input: { file_path: path },
      tool_response: {
        type: "text",
        file: {
          filePath: path,
          content: line,
          numLines: 1,
          startLine: 1,
          totalLines: 1,
        },
      },
    };
  };
  const readImage = (directory) => {
    const path = join(directory, "read.png");
    writeFileSync(path, png);
    return {
      tool_name: "Read",
      tool_input: { file_path: path },
      tool_response: {
        type: "image",
        file: {
          base64: png.toString("base64"),
          type: "image/png",
          originalSize: png.length,
          dimensions: { originalWidth: 1, originalHeight: 1 },
        },
      },
    };
  };
  const bash = () => ({
    tool_name: "Bash",
    tool_input: { command: "true" },
    tool_response: { stdout: "", stderr: "" },
  });
  for (const { name, make, calls = 1, ...options } of [
    { name: "control, Bash", make: bash },
    {
      name: "control, Read inside the worktree",
      make: (f) => readText(f.root),
    },
    {
      name: "control, failed Read outside the worktree",
      make: (f, t) => readText(outside(t)),
      failed: true,
    },
    {
      name: "Read outside the worktree",
      make: (f, t) => readText(outside(t)),
    },
    {
      name: "three Reads outside the worktree",
      make: (f, t) => readText(outside(t)),
      calls: 3,
    },
    {
      name: "Read outside the worktree, two messages waiting",
      make: (f, t) => readText(outside(t)),
      second: true,
    },
    {
      name: "Read outside the worktree, the turn's last call",
      make: (f, t) => readText(outside(t)),
      last: true,
    },
    {
      name: "Read of an image inside the worktree",
      make: (f) => readImage(f.root),
    },
    {
      name: "Bash with the session's directory below the root",
      make: bash,
      below: true,
    },
  ])
    test("WO-344 FINAL-001 " + name, (t) => {
      const f = heldPromptFixture(t);
      const waiting = [f.queue().receipt];
      if (options.second) waiting.push(f.queue(otherHeldText).receipt);
      const tool = make(f, t);
      const cwd = options.below ? join(f.root, "docs") : f.root;
      const contexts = [];
      for (let n = 1; n <= calls; n++) {
        const { tool_response, ...call } = tool;
        const fields = {
          ...call,
          cwd,
          transcript_path: f.transcript,
          tool_use_id: "final-tool-" + n,
        };
        invoke(f.root, "write-observer", input(f.root, "PreToolUse", fields));
        const output = options.failed
          ? invoke(
              f.root,
              "failure-observer",
              input(f.root, "PostToolUseFailure", {
                ...fields,
                error: "File does not exist.",
              }),
            )
          : invoke(
              f.root,
              "read-observer",
              input(f.root, "PostToolUse", { ...fields, tool_response }),
            );
        contexts.push(output.hookSpecificOutput?.additionalContext ?? "");
      }
      if (options.last) f.stop();
      else contexts.push(f.call());
      const texts = [heldText, otherHeldText];
      const at = waiting.map(
        (receipt, n) =>
          contexts.findIndex((context) =>
            context.includes(receipt.recordedAt + "\n" + texts[n]),
          ) + 1,
      );
      console.log(
        `WO-344 FINAL-001 ${name}: ` +
          (at.every((call) => call === 1)
            ? "as the criterion says"
            : "counterexample") +
          " | handed over at " +
          at.map((call) => (call ? "call " + call : "no call")).join(" and ") +
          `, expected call 1`,
      );
    });
}

const directory = createFixtureRoot(join(tmpdir(), "dotln-wo344-final-001-"));
try {
  const suite = resolve(
    import.meta.dirname,
    "../../../scripts/test-harness.mjs",
  );
  const home = pathToFileURL(suite).href;
  const copy = join(directory, "observer-stops.test.mjs");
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
    ["--test", "--test-name-pattern", "^WO-344 FINAL-001 ", copy],
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  const lines = run.stdout
    .split("\n")
    .filter((row) => row.startsWith("WO-344 FINAL-001 "));
  const passed = Number(run.stdout.match(/^\S+ pass (\d+)$/mu)?.[1] ?? NaN);
  if (lines.length !== 9 || passed !== 9) {
    console.error("A case did not reach its observation.");
    console.error(run.stdout.slice(-3000), run.stderr.slice(-1000));
    process.exitCode = 2;
  } else {
    console.log(lines.join("\n"));
    const differ = lines.filter((row) => row.includes(": counterexample |"));
    console.log(
      `cases 9, as the criterion says ${9 - differ.length}, counterexamples ${differ.length}`,
    );
    process.exitCode = differ.length ? 1 : 0;
  }
} finally {
  removeTemporaryPath(directory, { recursive: true, force: true });
}
