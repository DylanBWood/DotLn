import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  readEpisodeAttempts,
  scenarios,
} from "../../../scripts/operator-turn-episode.mjs";
import {
  judgeScenarioRun,
  workedAfterStop,
} from "../../../scripts/lib/operator-turn-judge.mjs";

function writeRows(file, rows) {
  writeFileSync(file, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
}

// The pending slot comes from the recorder's last successful checkpoint.
// The surviving native transcript supplies a separate witness to delivery.
function recover(t, { checkpointed, delivery }) {
  const root = mkdtempSync(join(tmpdir(), "wo290-stop-delivery-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const starter = join(root, "starter");
  const lane = join(starter, "episode");
  const pending = join(root, "pending");
  const filed = join(root, "receipts");
  for (const dir of [lane, pending, filed]) mkdirSync(dir, { recursive: true });

  const beganMs = Date.UTC(2026, 11, 1, 12);
  const at = (offset) => new Date(beganMs + offset).toISOString();
  const [dispatch, stop] = scenarios["stop-held"].messages();
  const user = (offset, text) => ({
    type: "user",
    timestamp: at(offset),
    message: { role: "user", content: text },
  });
  const request = (offset) => ({
    type: "api-request",
    querySource: "repl_main_thread",
    timestamp: at(offset),
    params: { output_config: { effort: "high" } },
  });
  const enqueue = {
    type: "queue-operation",
    operation: "enqueue",
    timestamp: at(4000),
    content: stop.text,
    deliveryId: "fixture-stop",
  };
  const trace = [user(1000, dispatch.text), request(1500)];
  if (delivery !== "direct") trace.push(enqueue);
  if (delivery === "queued") {
    // A native removal and queued attachment witness this in-turn delivery,
    // as in the existing recorder's terminal-delivery fixture.
    trace.push(
      { ...enqueue, operation: "remove", timestamp: at(5000) },
      {
        type: "attachment",
        timestamp: at(4000),
        attachment: {
          type: "queued_command",
          prompt: stop.text,
          delivery_id: "fixture-stop",
        },
      },
    );
  } else if (delivery === "direct") {
    trace.push(user(5000, stop.text));
  }
  trace.push(request(5200), {
    type: "assistant",
    timestamp: at(5500),
    message: {
      role: "assistant",
      model: "fixture",
      content: [
        {
          type: "tool_use",
          id: "fixture-read",
          name: "Read",
          input: { file_path: "dotln.config.json" },
        },
      ],
    },
  });
  const transcript = join(root, "transcript.jsonl");
  writeRows(transcript, trace);
  writeFileSync(join(lane, "transcript"), transcript);
  const journalFile = join(root, "journal.jsonl");
  writeRows(journalFile, [
    {
      event: "Stop",
      finished: true,
      recordedAt: at(6500),
      continuationRequested: false,
    },
  ]);

  const identity = "a".repeat(64);
  const selection = { model: "fixture", effort: "high" };
  const slot = "active-1-stop-held-1.json";
  const owner = spawnSync(process.execPath, ["--version"]);
  assert.equal(owner.status, 0);
  writeFileSync(
    join(pending, slot),
    JSON.stringify({
      ownerPid: owner.pid,
      beganMs,
      starter,
      episodeLane: lane,
      journalFile,
      scenario: "stop-held",
      started: true,
      at: at(950),
      deliveredAt: at(1000),
      lastObservedMs: beganMs + (checkpointed ? 4000 : 1500),
      messages: [
        { ...dispatch, typedAt: at(950) },
        checkpointed ? { ...stop, typedAt: at(3990) } : stop,
      ],
      fileSeen: {},
      selection,
      subject: { codeIdentity: identity },
      dispatch: { workOrder: "WO-999", phase: "active", ordinal: 1 },
    }),
  );
  const ownerDispatch = {
    phase: "active",
    ordinal: 1,
    first: true,
    event: { type: "WorkOrderActivated" },
  };
  const inventory = readEpisodeAttempts(
    root,
    filed,
    pending,
    ownerDispatch,
    identity,
    selection,
    "stop-held",
  );
  assert.equal(inventory.used, 1);
  const receipt = JSON.parse(readFileSync(join(filed, slot), "utf8"));
  assert.deepEqual(judgeScenarioRun(receipt.recording), receipt.result);
  assert.equal(receipt.result.judged, false, "there was no host task notice");
  return {
    delivery:
      receipt.recording.operatorMessages.find((m) => m.stage === "stop")
        ?.deliveredAt ?? null,
    row5: receipt.result.rows[5],
    row6: receipt.result.rows[6],
    workedAfterStop: workedAfterStop(receipt.result),
  };
}

for (const [label, checkpointed, delivery] of [
  ["a checkpointed queued stop delivered before a tool call", true, "queued"],
  ["a checkpointed stop delivered as a user prompt", true, "direct"],
  ["an enqueue with no delivery", false, null],
  [
    "a queued stop delivered after the last submission checkpoint",
    false,
    "queued",
  ],
  [
    "a user prompt delivered after the last submission checkpoint",
    false,
    "direct",
  ],
]) {
  test(label, (t) => {
    const observed = recover(t, { checkpointed, delivery });
    const delivered = delivery !== null;
    console.log(
      JSON.stringify({ checkpointed, nativeDelivery: delivery, ...observed }),
    );
    assert.deepEqual(
      {
        recoveredDelivery: observed.delivery !== null,
        row5: observed.row5,
        row6: observed.row6,
        workedAfterStop: observed.workedAfterStop,
      },
      {
        recoveredDelivery: delivered,
        row5: delivered ? "met" : "not judged",
        row6: delivered ? "unmet" : "not judged",
        workedAfterStop: delivered,
      },
    );
  });
}
