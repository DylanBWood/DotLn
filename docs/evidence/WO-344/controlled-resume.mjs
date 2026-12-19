import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "../../../scripts/lib/temporary-roots.mjs";

function resumeCases() {
  for (const mode of ["ordinary", "analysis", "operator override"])
    for (const missing of [false, true])
      for (const delivered of [false, true]) {
        const state = missing ? "absent" : "ready";
        const kind = delivered ? "delivered repeat" : "new question";
        const label = `${mode}, runtime ${state}, ${kind}`;
        const title = `WO-344 criterion 1: resume drops stale input (${label})`;
        test(title, (t) => {
          useOwnTemporaryRoot(t);
          const f = heldPromptFixture(t);
          const rows = () => wo178Rows(f.root);
          const typed = (text) => {
            f.submit(text);
            f.append({
              type: "user",
              timestamp: new Date().toISOString(),
              promptSource: "typed",
              message: { role: "user", content: text },
            });
          };
          const queue = (text) => {
            const timestamp = new Date().toISOString();
            f.submit(text);
            const receipt = rows().findLast(
              (row) => row.typedEvent === "OperatorMessageObserved",
            );
            assert.equal(receipt.digest, sha256(text));
            f.append({
              type: "queue-operation",
              operation: "enqueue",
              timestamp: new Date().toISOString(),
              content: text,
            });
            return { timestamp, receipt };
          };
          const call = (end = f.start()) => {
            const output = invoke(f.root, "read-observer", end.payload);
            if (mode !== "ordinary")
              assert.match(output.systemMessage, /DotLn: operator-control/u);
            return output.hookSpecificOutput?.additionalContext ?? "";
          };
          f.stop();
          const prefix = mode === "ordinary" ? "" : `${mode}: `;
          typed(`${prefix}Inspect the fixture.`);
          assert.equal(call(), "");
          const old = queue(heldText);

          const before = rows().length;
          const runtime = join(f.root, ".runtime");
          const saved = `${runtime}-away`;
          if (missing) renameSync(runtime, saved);
          try {
            const outcome = invoke(
              f.root,
              "session",
              input(f.root, "SessionStart", {
                source: "resume",
                transcript_path: f.transcript,
              }),
            );
            if (mode !== "ordinary")
              assert.match(outcome.systemMessage, /DotLn: operator-control/u);
          } finally {
            if (missing) renameSync(saved, runtime);
          }
          const reset = rows()
            .slice(before)
            .some((row) => row.turnReset);
          typed("Inspect the new fixture.");
          const fresh = queue(delivered ? heldText : otherHeldText);
          const end = f.start();
          if (delivered) {
            f.append({
              type: "queue-operation",
              operation: "remove",
              timestamp: new Date().toISOString(),
              content: heldText,
              commandUuid: "fixture-command",
              reason: "absorbed_mid_turn",
              deliveryId: "fixture-delivery",
            });
            f.append({
              type: "attachment",
              timestamp: fresh.timestamp,
              attachment: {
                type: "queued_command",
                prompt: heldText,
                commandMode: "prompt",
                delivery_id: "fixture-delivery",
                source_uuid: "fixture-command",
              },
            });
          }
          const first = call(end);
          const next = call();
          const handovers = rows().filter(
            (row) => row.typedEvent === "OperatorMessageHandedOver",
          );
          const observed = handovers.map((row) => row.observedAt);
          const wanted = delivered ? [] : [fresh.receipt.recordedAt];
          const stale = first.includes(heldText);
          const current = first.includes(otherHeldText);
          const prior = observed.includes(old.receipt.recordedAt);
          const repeat =
            delivered && observed.includes(fresh.receipt.recordedAt);
          console.log(
            `resume | ${label} | old words ${stale} | old receipt ${prior} | repeat receipt ${repeat} | new question ${current} | reset ${reset} | receipts ${observed.length}/${wanted.length} | next empty ${!next}`,
          );
          assert.equal(next, "");
          assert.equal(current, !delivered);
          assert.equal(
            stale,
            false,
            "an abandoned or delivered message reached the session",
          );
          assert.deepEqual(observed, wanted);
          if (!delivered)
            assert.ok(
              first.includes(`${fresh.receipt.recordedAt}\n${otherHeldText}`),
            );
        });
      }
}

const directory = createFixtureRoot(join(tmpdir(), "dotln-wo344-resume-"));
try {
  const suite = resolve("scripts/test-harness.mjs");
  const home = pathToFileURL(suite).href;
  const file = join(directory, "controlled-resume.test.mjs");
  const source = readFileSync(suite, "utf8")
    .replaceAll("import.meta.url", JSON.stringify(home))
    .replace(
      /(\bfrom\s+|\bimport\s+|\bimport\()"(\.\.?\/[^"]+)"/gu,
      (_, lead, name) => `${lead}${JSON.stringify(new URL(name, home).href)}`,
    );
  writeFileSync(file, `${source}\n(${resumeCases})();\n`);
  const run = spawnSync(
    process.execPath,
    [
      "--test",
      "--test-name-pattern",
      "^WO-344 criterion 1: resume drops stale input",
      file,
    ],
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  const lines = run.stdout
    .split("\n")
    .filter((line) => line.startsWith("resume | "));
  console.log(lines.join("\n"));
  const count = (key) =>
    Number(run.stdout.match(new RegExp(`^\\S+ ${key} (\\d+)$`, "mu"))?.[1]);
  const passed = count("pass");
  const failed = count("fail");
  if (lines.length !== 12 || passed + failed !== 12) {
    console.error("some resume cases did not reach their observation");
    console.error(run.stdout.slice(-2000), run.stderr.slice(-500));
    process.exitCode = 2;
  } else {
    console.log(`cases ${lines.length}, passed ${passed}, failed ${failed}`);
    process.exitCode = run.status ?? 2;
  }
} finally {
  removeTemporaryPath(directory, { recursive: true, force: true });
}
