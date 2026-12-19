// WO-344 VER-004, follow-up F1. Run from the worktree root with
// node scripts/harness.mjs bounded -- node docs/evidence/WO-344/host-shape-delivery-ids.mjs
//
// The repair's eight cases "held prompt keeps repeats distinct across ..."
// in scripts/test-harness.mjs write the delivery ID on the enqueue row.
// Claude Code writes it on the removal row (deliveryId, with commandUuid and
// reason absorbed_mid_turn) and on the queued-command attachment
// (delivery_id, with source_uuid), never on the enqueue. A queued opening is
// a user row with promptSource "queued". This file runs the same eight cases
// in those shapes through the emitted hooks of the order's fixture. It
// prints one line per case and exits 1 when a case differs from what the
// suite's case expects.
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
  for (const boundary of ["Stop", "interrupt"])
    for (const delivery of ["older", "older and new", "new only", "unkeyed"])
      test(`WO-344 VER-004 ${boundary} with ${delivery} delivery`, (t) => {
        const f = heldPromptFixture(t);
        const sessionId = "synthetic-session";
        const ts = () => new Date().toISOString();
        const enqueue = (content) =>
          f.append({
            type: "queue-operation",
            operation: "enqueue",
            timestamp: ts(),
            sessionId,
            content,
          });
        const remove = (content, id) =>
          f.append({
            type: "queue-operation",
            operation: "remove",
            timestamp: ts(),
            sessionId,
            content,
            deliveryId: id,
            commandUuid: "command-" + id,
            reason: "absorbed_mid_turn",
          });
        const attach = (prompt, id, timestamp) =>
          f.append({
            type: "attachment",
            timestamp: ts(),
            attachment: {
              type: "queued_command",
              prompt,
              commandMode: "prompt",
              delivery_id: id,
              source_uuid: "command-" + id,
              origin: { kind: "human" },
              timestamp,
            },
          });
        const user = (content, promptSource) =>
          f.append({
            type: "user",
            timestamp: ts(),
            promptSource,
            message: { role: "user", content },
          });
        const last = () =>
          wo178Rows(f.root).findLast(
            (row) => row.typedEvent === "OperatorMessageObserved",
          );
        const keyed = delivery !== "unkeyed";
        // Two copies wait in the old turn; the first opens the next one.
        f.submit(heldText);
        enqueue(heldText);
        f.submit(heldText);
        const olderAt = ts();
        enqueue(heldText);
        if (boundary === "Stop") f.stop();
        else f.user(precedingFixtureInterrupt);
        f.append({
          type: "queue-operation",
          operation: "dequeue",
          timestamp: ts(),
          sessionId,
        });
        user(heldText, "queued");
        if (keyed) {
          const end = f.start();
          remove(heldText, "older");
          assert.equal(end(), "");
        }
        const freshAt = ts();
        enqueue(heldText);
        f.submit(heldText);
        const repeat = last();
        f.submit(otherHeldText);
        enqueue(otherHeldText);
        const later = last();
        const end = f.start();
        if (!keyed) user(heldText, "queued");
        else if (delivery !== "new only") attach(heldText, "older", olderAt);
        const delivered =
          delivery === "older and new" || delivery === "new only";
        if (delivered) {
          remove(heldText, "new");
          attach(heldText, "new", freshAt);
        }
        const context = end();
        const copies = context.split(heldText).length - 1;
        const question = context.includes(
          later.recordedAt + "\n" + otherHeldText,
        );
        const next = f.call();
        const rows = wo178Rows(f.root)
          .filter((row) => row.typedEvent === "OperatorMessageHandedOver")
          .map((row) => row.observedAt);
        const expected = (delivered ? [later] : [repeat, later]).map(
          (row) => row.recordedAt,
        );
        const same =
          copies === (delivered ? 0 : 1) &&
          question &&
          (delivered ||
            context.includes(repeat.recordedAt + "\n" + heldText)) &&
          next === "" &&
          rows.join() === expected.join();
        console.log(
          `WO-344 VER-004 ${boundary} with ${delivery} delivery: ` +
            (same ? "as the suite's case expects" : "differs") +
            ` | repeat copies ${copies} (suite expects ${delivered ? 0 : 1})` +
            `, question ${question ? "present" : "absent"}` +
            `, next call ${next === "" ? "empty" : "not empty"}` +
            `, hand-over rows ${rows.length} (suite expects ${expected.length})`,
        );
      });
}

const directory = createFixtureRoot(join(tmpdir(), "dotln-wo344-ver004-ids-"));
try {
  const suite = resolve(
    import.meta.dirname,
    "../../../scripts/test-harness.mjs",
  );
  const home = pathToFileURL(suite).href;
  const copy = join(directory, "host-shape-delivery-ids.test.mjs");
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
    ["--test", "--test-name-pattern", "^WO-344 VER-004 ", copy],
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  const lines = run.stdout
    .split("\n")
    .filter((line) => line.startsWith("WO-344 VER-004 "));
  const count = (kind) =>
    Number(
      run.stdout.match(new RegExp(`^\\S+ ${kind} (\\d+)$`, "mu"))?.[1] ?? NaN,
    );
  if (lines.length !== 8 || count("pass") !== 8) {
    console.error("A case did not reach its observation.");
    console.error(run.stdout.slice(-2000), run.stderr.slice(-1000));
    process.exitCode = 2;
  } else {
    console.log(lines.join("\n"));
    const differs = lines.filter((line) => line.includes(": differs |"));
    console.log(
      `cases 8, as the suite's cases expect ${8 - differs.length}, differ ${differs.length}`,
    );
    process.exitCode = differs.length ? 1 : 0;
  }
} finally {
  removeTemporaryPath(directory, { recursive: true, force: true });
}
