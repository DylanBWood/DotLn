// WO-318 FINAL-002 probe: what the repaired delivery check reads of the mark
// that says who sent a queued command.
//
// The census beside this file counts the rows the live Claude Code host wrote
// in the main checkout's sessions (2.1.325 to 2.1.346). A message the owner
// queued during a turn is delivered as a queued_command attachment with
// commandMode "prompt" and origin kind "human"; a message another session
// sent is delivered as the same attachment with origin kind "peer"; a task
// notification carries commandMode "task-notification".
//
// planningOwnerRow (packages/skeleton/src/harness-host.ts) excludes the
// notification by its command mode and reads no origin on an attachment, so
// the check answers alike for the owner's row and the peer's:
//
// O1  the owner's queued command is confirmed;
// O2  a peer's queued command with the same words is confirmed too;
// O3  a task notification with the same words is refused.
//
// O2 is not a grant on input the host writes. The host wraps every peer
// message in its agent-message envelope (82 of 82 enqueue rows in the
// census), the prompt hook attributes that envelope to the host, so the grant
// route never asks this check about it, and the grant grammar refuses the
// envelope's text. O2 shows the one guard of the three that does not hold on
// its own; WO-318-D021 boards requiring the origin where the host writes it.
//
// Run one case at a time from the order's worktree, for example:
//   node scripts/harness.mjs bounded -- node --test --test-name-pattern '^O2 ' docs/evidence/WO-318/final-002/probe-owner-mark.mjs
// PROBE_SOURCE names another built source tree; it defaults to the repository
// holding this file.
import test from "node:test";
import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import {
  appendFileSync,
  mkdirSync,
  mkdtempSync,
  realpathSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
const source =
  process.env.PROBE_SOURCE ?? resolve(import.meta.dirname, "../../../..");
const { planningPromptDelivery } = await import(
  source + "/packages/skeleton/dist/src/harness-host.js"
);
const sha = (value) => createHash("sha256").update(value).digest("hex");
const words = "I authorize 23 workers for this planning dispatch.";

// One session's transcript as the hook left it, then the rows the host wrote
// after the hook's extent: the enqueue row and the delivery under test.
function delivered(t, attachment) {
  const outer = tmpdir();
  const parent = realpathSync(mkdtempSync(join(outer, "wo318-final002-")));
  // The check finds its locator under the system temporary directory; keep
  // that inside this case's own directory.
  const before = process.env.TMPDIR;
  process.env.TMPDIR = parent;
  t.after(() => {
    if (before === undefined) delete process.env.TMPDIR;
    else process.env.TMPDIR = before;
    rmSync(parent, { recursive: true, force: true });
  });
  const session = randomUUID();
  const key = sha(session);
  const transcript = join(parent, `${session}.jsonl`);
  const base = () => ({
    parentUuid: null,
    isSidechain: false,
    uuid: randomUUID(),
    timestamp: new Date().toISOString(),
    sessionId: session,
    version: "2.1.346",
  });
  const append = (row) =>
    appendFileSync(transcript, JSON.stringify(row) + "\n");
  append({
    ...base(),
    type: "assistant",
    message: {
      role: "assistant",
      content: [{ type: "text", text: "Working." }],
    },
  });
  const extent = statSync(transcript).size;
  append({
    type: "queue-operation",
    operation: "enqueue",
    timestamp: new Date().toISOString(),
    sessionId: session,
    content: words,
  });
  append({
    ...base(),
    type: "attachment",
    attachment: { type: "queued_command", prompt: words, ...attachment },
  });
  const locator = sha(transcript);
  const scratch = join(parent, "dotln", key, "scratch");
  mkdirSync(scratch, { recursive: true });
  writeFileSync(
    join(scratch, `planning-${locator}.json`),
    JSON.stringify(transcript),
  );
  const { dev, ino } = statSync(transcript);
  return planningPromptDelivery(
    key,
    {
      pendingPlanningPrompt: { key: locator, start: extent },
      transcriptCursor: { dev, ino, position: extent },
      routeSource: "host-route-unavailable",
    },
    words,
  );
}

test("O1 the owner's queued command is confirmed", (t) => {
  assert.equal(
    delivered(t, { commandMode: "prompt", origin: { kind: "human" } }),
    "transcript-queued-command",
  );
});

test("O2 a peer's queued command with the same words is confirmed too", (t) => {
  assert.equal(
    delivered(t, { commandMode: "prompt", origin: { kind: "peer" } }),
    "transcript-queued-command",
  );
});

test("O3 a task notification with the same words is refused", (t) => {
  assert.equal(
    delivered(t, {
      commandMode: "task-notification",
      origin: { kind: "task-notification" },
    }),
    undefined,
  );
});
