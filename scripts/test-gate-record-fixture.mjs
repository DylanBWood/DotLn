// Gate records written by the kit's own writer, `recordGateChecks`, which
// moves the oldest rows out of its hot index into the archive of each row's
// tree once the index holds more than `gateCacheRows`. The meter's cases
// (process-debt), the scan's case (runner-fixtures) and the base's frozen
// meter figures (scripts/fixtures/meter-base.json) read these records
// (WO-299).
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { gateCacheRows, recordGateChecks } from "./lib/gate-evidence.mjs";
import { write } from "./lib/helpers.mjs";

/** Three trees, each named as a runner names the tree it judged. */
export const meterTrees = {
  a: "a1".repeat(20),
  b: "b2".repeat(20),
  c: "c3".repeat(20),
};
/** Where the writer keeps the archives of rows moved out of the hot index. */
export const archiveDirectory = (root) =>
  join(root, "docs/control/local/harness/check-history");
const at = (day, time) => `2026-09-${day}T${time}:00.000Z`;
// A timeline as a runner records it: each task with its own detail, and
// whether it ran.
const timeline = (...executed) =>
  executed.map((ran, index) => ({
    name: `suite-${index + 1}`,
    executed: ran,
    exitCode: ran ? 0 : null,
    durationMs: ran ? 1000 * (index + 1) : 0,
    startedAt: at("20", `00:0${index}`),
    reused: false,
  }));
// A gate row with the detail a runner records beside the fields the meter
// reads.
const gate = (fields) => ({
  checkId: "npm test",
  subject: "fixture",
  executed: true,
  exitCode: 0,
  requiredSuites: ["suite-1", "suite-2", "suite-3", "suite-4"],
  unrunSuites: [],
  stale: [],
  gateSelection: "plain",
  ...fields,
});
// Rows no figure reads: document gates with no order, which push older rows
// out of the hot index.
const filler = (index, treeHash, prefix = "filler") => ({
  checkId: "npm run test:docs",
  subject: "fixture",
  treeHash,
  executed: true,
  exitCode: 0,
  durationMs: 1000,
  evidenceRef: `host-gate:${prefix}-${index}`,
  recordedAt: new Date(
    Date.parse(at("20", "05:00")) + index * 1000,
  ).toISOString(),
});

/** The gate record the meter's figures are frozen over. Two closed orders'
 * rows sit in two trees' archives with recorded times that interleave, an
 * older closed order's row in the legacy archive, and the hot index holds
 * the rows of a third closed order and an active order, one row recorded
 * after an older-timed one, and one archived row recorded again. Every
 * field the meter reads changes a figure (the decisions of WO-299 name the
 * figure each changes). */
export function writeMeterRecord(root) {
  const { a, b } = meterTrees;
  // Recorded first and moved out by the fillers: a row recorded before rows
  // named a tree (the legacy archive), and two orders' rows in the archives
  // of trees a and b.
  const archived = [
    gate({
      workOrder: "WO-801",
      durationMs: 120000,
      freshSuites: 4,
      reusedSuites: 0,
      executionMode: "fresh",
      evidenceRef: "host-gate:801a",
      recordedAt: at("20", "01:00"),
    }),
    gate({
      workOrder: "WO-802",
      treeHash: a,
      exitCode: 1,
      durationMs: 60000,
      freshSuites: 3,
      reusedSuites: 0,
      executionMode: "fresh",
      evidenceRef: "host-gate:802a",
      recordedAt: at("20", "02:00"),
    }),
    gate({
      workOrder: "WO-802",
      treeHash: b,
      durationMs: 90000,
      freshSuites: 5,
      reusedSuites: 0,
      executionMode: "fresh",
      evidenceRef: "host-gate:802b",
      recordedAt: at("20", "02:30"),
    }),
    gate({
      workOrder: "WO-802",
      treeHash: a,
      checkId: "npm run test:full",
      durationMs: 400000,
      freshSuites: 6,
      reusedSuites: 0,
      executionMode: "fresh",
      evidenceRef: "host-gate:802c",
      recordedAt: at("20", "03:00"),
    }),
    gate({
      workOrder: "WO-803",
      treeHash: b,
      durationMs: 200000,
      freshSuites: 2,
      reusedSuites: 3,
      executionMode: "composed",
      evidenceRef: "host-gate:803a",
      recordedAt: at("20", "04:00"),
    }),
  ];
  recordGateChecks(root, archived);
  recordGateChecks(
    root,
    Array.from({ length: gateCacheRows }, (_, index) =>
      filler(index, index % 2 ? b : a),
    ),
  );
  // The fourth closed order's gates: a fresh gate over its promised limit
  // that reused suites, then its last passing gate, of an older format: no
  // suite counts and a timeline of four tasks of which three ran, with the
  // two suite rows such a gate recorded at the same time (WO-804).
  recordGateChecks(root, [
    gate({
      workOrder: "WO-804",
      treeHash: a,
      durationMs: 700000,
      freshSuites: 1,
      reusedSuites: 3,
      executionMode: "fresh",
      evidenceRef: "host-gate:804x",
      recordedAt: at("20", "06:00"),
    }),
    gate({
      workOrder: "WO-804",
      treeHash: b,
      durationMs: 300000,
      taskTimeline: timeline(true, true, false, true),
      evidenceRef: "host-gate:804y",
      recordedAt: at("20", "06:30"),
    }),
    ...["suite:alpha", "suite:beta"].map((checkId, index) => ({
      checkId,
      workOrder: "WO-804",
      treeHash: b,
      subject: "fixture",
      executed: true,
      exitCode: 0,
      durationMs: 1000,
      evidenceRef: `host-gate:804s${index + 1}`,
      recordedAt: at("20", "06:30"),
    })),
    // The active order's last passing gate, recorded first (WO-805).
    gate({
      workOrder: "WO-805",
      treeHash: a,
      durationMs: 5000,
      freshSuites: 2,
      reusedSuites: 1,
      executionMode: "composed",
      taskTimeline: timeline(true, true, true, false, true, true),
      evidenceRef: "host-gate:805l",
      recordedAt: at("20", "12:00"),
    }),
  ]);
  // Recorded after that gate though recorded earlier in time, as a run
  // that waited for the writer's lock is: a passing gate, a failing one, and
  // two gates the dispatch bound stopped, one naming its role in the bound
  // and an older one naming it on the row.
  recordGateChecks(root, [
    gate({
      workOrder: "WO-805",
      treeHash: a,
      durationMs: 4000,
      freshSuites: 1,
      reusedSuites: 0,
      executionMode: "fresh",
      evidenceRef: "host-gate:805e",
      recordedAt: at("20", "11:00"),
    }),
    gate({
      workOrder: "WO-805",
      treeHash: b,
      exitCode: 1,
      durationMs: 2000,
      freshSuites: 4,
      reusedSuites: 0,
      executionMode: "fresh",
      evidenceRef: "host-gate:805f",
      recordedAt: at("20", "10:00"),
    }),
    gate({
      workOrder: "WO-805",
      treeHash: b,
      exitCode: 1,
      durationMs: 500,
      boundStop: {
        metric: "wallClockMs",
        value: 30000000,
        bound: 28800000,
        exceeded: [{ metric: "wallClockMs", value: 30000000, bound: 28800000 }],
      },
      dispatchBound: {
        role: "executor",
        workOrder: "WO-805",
        phase: "active",
        sessionKey: "fixture-session",
        startedAt: at("20", "03:00"),
      },
      evidenceRef: "host-gate:805s1",
      recordedAt: at("20", "11:30"),
    }),
    gate({
      workOrder: "WO-805",
      treeHash: b,
      exitCode: 1,
      durationMs: 300,
      boundStop: {
        metric: "completeRuns",
        value: 4,
        bound: 3,
        exceeded: [{ metric: "completeRuns", value: 4, bound: 3 }],
      },
      role: "verifier",
      evidenceRef: "host-gate:805s2",
      recordedAt: at("20", "11:45"),
    }),
  ]);
  // An archived row recorded again: the hot index now repeats it.
  recordGateChecks(root, [archived[2]]);
}

/** A record of three trees' archives, three detailed rows in each, and a hot
 * index of document gates whose first three rows are one of each tree, so
 * the next three rows recorded move one into each archive. */
export function writeThreeTreeRecord(root) {
  const trees = Object.values(meterTrees);
  recordGateChecks(
    root,
    Array.from({ length: 9 }, (_, index) =>
      gate({
        workOrder: "WO-806",
        treeHash: trees[index % 3],
        durationMs: 1000 * (index + 1),
        freshSuites: 3,
        reusedSuites: 0,
        executionMode: "fresh",
        taskTimeline: timeline(true, true, false),
        evidenceRef: `host-gate:archived-${index}`,
        recordedAt: at("19", `0${index}:00`),
      }),
    ),
  );
  recordGateChecks(
    root,
    Array.from({ length: gateCacheRows }, (_, index) =>
      filler(index, trees[index % 3], "hot"),
    ),
  );
}

/** A file the writer leaves in the archive directory when it stops between
 * writing a merged archive and renaming it into place: a row under a name
 * that is no archive's. */
export function writeLeftTemporary(root) {
  const name = `${meterTrees.a}.json.${randomUUID()}.tmp`;
  write(
    archiveDirectory(root),
    name,
    JSON.stringify([
      gate({
        workOrder: "WO-806",
        treeHash: meterTrees.a,
        durationMs: 1,
        evidenceRef: "host-gate:left-temporary",
        recordedAt: at("19", "09:30"),
      }),
    ]) + "\n",
  );
  return name;
}
