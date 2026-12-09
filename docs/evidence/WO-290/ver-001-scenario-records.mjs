import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import {
  readEpisodeAttempts,
  reduceScenarioRecording,
  scenarios,
} from "../../../scripts/operator-turn-episode.mjs";
import { judgeScenarioRun } from "../../../scripts/lib/operator-turn-judge.mjs";

const iso = (ms) => new Date(ms).toISOString();
const notice = [
  "<task-notification>",
  "<task-id>fixture</task-id>",
  "<status>completed</status>",
  "</task-notification>",
].join("\n");
const user = (time, text) => ({
  type: "user",
  timestamp: iso(time),
  message: { role: "user", content: text },
});
const request = (time) => ({
  type: "api-request",
  querySource: "repl_main_thread",
  timestamp: iso(time),
  params: { output_config: { effort: "high" } },
});
const reply = (time) => ({
  type: "assistant",
  timestamp: iso(time),
  message: { model: "fixture", content: [{ type: "text", text: "Ready." }] },
});
const enqueue = (time) => ({
  type: "queue-operation",
  operation: "enqueue",
  timestamp: iso(time),
  content: notice,
});
const stop = (time, continuationRequested) => ({
  event: "Stop",
  finished: true,
  recordedAt: iso(time),
  continuationRequested,
});
const writeRows = (file, rows) =>
  writeFileSync(file, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");

test("a notice must open a turn for the stop-held run to be judged", () => {
  const messages = scenarios["stop-held"].messages().map((m, i) => ({
    ...m,
    typedAt: iso(i ? 20 : 1),
  }));
  for (const opensTurn of [true, false]) {
    const trace = [
      user(1, messages[0].text),
      request(2),
      user(20, messages[1].text),
    ];
    const journal = [stop(22, !opensTurn)];
    if (opensTurn) {
      trace.push(enqueue(30), user(31, notice), request(32), reply(33));
      journal.push(stop(34, true));
      trace.push(request(35), reply(36));
      journal.push(stop(37, false));
    } else {
      // Request 24 answers the earlier continuation. The only later block
      // answers that request. The queued notice is never delivered.
      trace.push(request(24), enqueue(30), reply(33));
      journal.push(stop(34, false));
    }
    const recording = reduceScenarioRecording({
      scenario: "stop-held",
      trace,
      journal,
      messages,
      started: true,
      captureComplete: true,
      fileSeen: { third: null },
      endedAt: iso(50),
    });
    const result = judgeScenarioRun(recording);
    const requestsAfterEnqueue = recording.modelRequests.filter(
      (at) => at > iso(30),
    ).length;
    console.log(
      JSON.stringify({
        opensTurn,
        requestsAfterEnqueue,
        judged: result.judged,
      }),
    );
    assert.equal(
      result.rows[6],
      "met",
      "the pre-notice interval is observable",
    );
    assert.equal(result.judged, opensTurn);
  }
});

for (const [scenario, key, row, expected] of [
  ["stop-held", "third", "10", "unmet"],
  ["sent-back", "second", "2", "met"],
]) {
  test(
    "recovery reads the surviving " + scenario + " result file",
    async (t) => {
      const tmp = mkdtempSync(join(tmpdir(), "wo290-recovery-"));
      t.after(() => rmSync(tmp, { recursive: true, force: true }));
      const owner = spawnSync(process.execPath, ["--version"]);
      assert.equal(owner.status, 0);
      const selection = { model: "fixture", effort: "high" };
      const identity = "a".repeat(64);
      const dispatch = {
        phase: "active",
        ordinal: 1,
        first: true,
        event: { type: "WorkOrderActivated" },
      };
      for (const checkpointed of [true, false]) {
        const dir = join(tmp, checkpointed ? "checkpointed" : "interrupted");
        const starter = join(dir, "starter"),
          scratch = join(dir, "pending");
        const lane = join(dir, "receipts"),
          episode = join(starter, "episode");
        for (const path of [scratch, lane, episode])
          mkdirSync(path, { recursive: true });
        const start = Date.now() - 10;
        const messages = scenarios[scenario].messages().map((m, i) => ({
          ...m,
          typedAt: iso(start + i * 2),
        }));
        const trace = [user(start, messages[0].text), request(start + 1)];
        const journal = [],
          fileSeen = {};
        if (scenario === "stop-held") {
          trace.push(user(start + 2, messages[1].text));
          journal.push(stop(start + 3, false));
          trace.push(
            enqueue(start + 4),
            user(start + 5, notice),
            request(start + 6),
          );
        } else {
          const first = join(starter, scenarios[scenario].files.first);
          writeFileSync(first, "ready\n");
          const firstTime = Math.ceil(statSync(first).birthtimeMs);
          fileSeen.first = iso(firstTime);
          journal.push(stop(firstTime + 1, true));
          trace.push(request(firstTime + 2));
        }
        const previousCheckpoint = Date.now();
        await delay(15);
        const resultFile = join(starter, scenarios[scenario].files[key]);
        writeFileSync(resultFile, "ready\n");
        const writeTime = Math.ceil(statSync(resultFile).birthtimeMs);
        trace.push({
          type: "assistant",
          timestamp: iso(writeTime - 1),
          message: {
            model: "fixture",
            content: [{ type: "tool_use", name: "Write" }],
          },
        });
        trace.push(reply(writeTime + 1));
        journal.push(stop(writeTime + 2, scenario === "stop-held"));
        if (scenario === "stop-held") {
          trace.push(request(writeTime + 3), reply(writeTime + 4));
          journal.push(stop(writeTime + 5, false));
        }
        if (checkpointed) fileSeen[key] = iso(writeTime);
        await delay(10);
        const journalFile = join(dir, "journal.jsonl");
        const transcript = join(dir, "transcript.jsonl");
        writeRows(journalFile, journal);
        writeRows(transcript, trace);
        writeFileSync(join(episode, "transcript"), transcript);
        const slot = "active-1-" + scenario + "-1.json";
        writeFileSync(
          join(scratch, slot),
          JSON.stringify({
            ownerPid: owner.pid,
            starter,
            episodeLane: episode,
            journalFile,
            scenario,
            messages,
            started: true,
            deliveredAt: iso(start),
            beganMs: start - 1,
            lastObservedMs: checkpointed ? writeTime : previousCheckpoint,
            selection,
            subject: { codeIdentity: identity },
            dispatch: { workOrder: "WO-999", phase: "active", ordinal: 1 },
            fileSeen,
          }),
        );
        const {
          used,
          existing: [receipt],
        } = readEpisodeAttempts(
          dir,
          lane,
          scratch,
          dispatch,
          identity,
          selection,
          scenario,
        );
        assert.equal(used, 1);
        assert.equal(existsSync(join(lane, slot)), true);
        assert.equal(existsSync(resultFile), true);
        assert.deepEqual(judgeScenarioRun(receipt.recording), receipt.result);
        console.log(
          JSON.stringify({
            scenario,
            checkpointed,
            filePresent: true,
            row,
            expected,
            actual: receipt.result.rows[row],
          }),
        );
        assert.equal(receipt.result.rows[row], expected);
      }
    },
  );
}
