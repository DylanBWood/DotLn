// The root the meter's figures are frozen over, and the figures the meter
// takes from its gate record (WO-299): orders, decisions and a budgets file
// beside the record of test-gate-record-fixture.mjs. The process-debt cases
// and the base's frozen figures (scripts/fixtures/meter-base.json) build
// the same root from here.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join, sep } from "node:path";
import {
  excludeFixtureOwnership,
  TEMPORARY_OWNER_FILE,
} from "./lib/temporary-roots.mjs";
import { runGit } from "./lib/git.mjs";
import { write, json } from "./lib/helpers.mjs";
import {
  archiveDirectory,
  writeMeterRecord,
} from "./test-gate-record-fixture.mjs";

/** The time the meter's cases pass as `now`, so a frozen figure that holds
 * it stays the same in every run. */
export const meterNow = "2026-09-22T00:00:00.000Z";

const at = (day, time) => `2026-09-${day}T${time}:00.000Z`;

// One order's lifecycle events, closed or left active.
const lifecycle = (workOrder, hour, { closed, after = [] }) =>
  [
    [
      "WorkOrderActivated",
      { workOrderPath: `docs/work-orders/${workOrder}-fixture.md` },
    ],
    ...(closed
      ? [
          ["ImplementationReady"],
          ["VerificationRequested", { verificationId: "VER-001" }],
          [
            "VerificationCompleted",
            { verificationId: "VER-001", verdict: "pass" },
          ],
          ["FinalReviewRequested", { finalReviewId: "FINAL-001" }],
          [
            "FinalReviewCompleted",
            { finalReviewId: "FINAL-001", verdict: "pass" },
          ],
        ]
      : []),
  ]
    .map(([type, fields = {}], minute) => ({
      schemaVersion: 1,
      type,
      workOrderId: workOrder,
      ...fields,
      recordedAt: at(closed ? "21" : "20", `0${hour}:0${minute}`),
    }))
    .concat(
      after.map(([type, recordedAt]) => ({
        schemaVersion: 1,
        type,
        workOrderId: workOrder,
        recordedAt,
      })),
    );
// A decision whose reopening condition is a bound on one of the meter's
// figures, met by the figure the base computes, so the health line counts
// it while the figure holds.
const bound = (number, reopenWhen) =>
  `## WO-805-D00${number}\n\n\`\`\`json\n${json({
    id: `WO-805-D00${number}`,
    date: "2026-09-20",
    dispatch: "resume: next",
    decision: "Fixture decision bounding one gate figure.",
    evidence: ["fixture"],
    rejected: [],
    reopenWhen,
  })}\`\`\`\n`;

/** The dispatch kinds the kit had when the base's figures were frozen. The
 * budgets file names these and no later kind, as a file an instance wrote
 * then still does, so the root's bytes stay the input those figures were
 * frozen over when the kit adds a kind; the budgets reader must still accept
 * such a file. */
const meterDispatchKinds = [
  "executor",
  "verifier",
  "reviewer",
  "release-close",
  "planner",
  "refuter",
  "router",
];

/** A budgets file that sets one limit, the fast gate's, and no acceptance,
 * so the only budget the meter can find breached is that one. */
export function writeMeterBudgets(root) {
  write(
    root,
    "docs/control/budgets.json",
    json({
      schemaVersion: 1,
      source: "fixture",
      acceptances: [],
      dispatches: Object.fromEntries(
        meterDispatchKinds.map((role) => [
          role,
          { tokens: null, costUsd: null },
        ]),
      ),
      limits: {
        fastGateMs: 4500,
        readCapBytes: null,
        sequenceBytes: null,
        prBodyBytes: null,
        passRefutationMs: null,
        coldStartBytes: Object.fromEntries(
          meterDispatchKinds.map((role) => [role, null]),
        ),
      },
    }),
  );
}

/** A root the meter reads in full: a Git repository with the budgets file
 * above, four closed orders and one active order, the orders' promised
 * costs, and six decisions whose reopening conditions bound the active
 * order's gate figures from both sides, so the health line moves with each
 * figure. Its gate record is `record(root)`. */
export function writeMeterRoot(root, record = writeMeterRecord) {
  runGit(root, ["init", "-q", "-b", "main"]);
  excludeFixtureOwnership(root);
  runGit(root, ["config", "user.name", "Fixture"]);
  runGit(root, ["config", "user.email", "fixture@example.invalid"]);
  write(root, ".gitignore", "docs/control/local/\n");
  writeMeterBudgets(root);
  const orders = [
    ["WO-801", 1, "One fresh gate under 5 minutes."],
    ["WO-802", 2, "One fresh gate under 5 minutes."],
    ["WO-803", 3, "One fresh gate under 5 minutes."],
    ["WO-804", 4, "One fresh gate under 10 minutes."],
  ];
  for (const [workOrder, hour, cost] of orders) {
    write(
      root,
      `docs/control/orders/${workOrder}.jsonl`,
      lifecycle(workOrder, hour, { closed: true })
        .map((event) => JSON.stringify(event))
        .join("\n") + "\n",
    );
    write(
      root,
      `docs/work-orders/${workOrder}-fixture.md`,
      `# ${workOrder} fixture\n\n**Cost:** ${cost}\n`,
    );
  }
  write(
    root,
    "docs/control/orders/WO-805.jsonl",
    lifecycle("WO-805", 9, {
      closed: false,
      after: [["ImplementationReady", at("20", "12:30")]],
    })
      .map((event) => JSON.stringify(event))
      .join("\n") + "\n",
  );
  write(
    root,
    "docs/work-orders/WO-805-fixture.md",
    "# WO-805 fixture\n\n**Cost:** One fresh gate under 10 minutes.\n",
  );
  write(
    root,
    "docs/evidence/WO-805/decisions.md",
    `# WO-805 decisions\n\n${[
      bound(1, { metric: "fastGateMs", operator: ">=", value: 5000 }),
      bound(2, { metric: "fastGateMs", operator: "<", value: 5001 }),
      bound(3, { metric: "gateMs", operator: ">=", value: 11800 }),
      bound(4, { metric: "gateMs", operator: "<", value: 11801 }),
      bound(5, {
        metric: "gateStepCount",
        operator: ">=",
        value: 3,
        consecutive: 2,
      }),
      bound(6, {
        metric: "gateStepCount",
        operator: "<",
        value: 4,
        consecutive: 2,
      }),
    ].join("\n")}`,
  );
  runGit(root, ["add", "."]);
  runGit(root, ["-c", "maintenance.auto=false", "commit", "-qm", "Fixture"]);
  record(root);
}

/** The SHA-256 of what the meter can read in `root`: each file's path and
 * bytes, in path order, leaving out Git's own directory and the temporary
 * root's owner file. The base's figures were frozen over the input with
 * this digest. */
export function meterInputDigest(root) {
  const digest = createHash("sha256");
  const paths = readdirSync(root, { recursive: true })
    .map((path) => String(path).split(sep).join("/"))
    .filter(
      (path) =>
        !/^\.git(?:\/|$)/.test(path) &&
        path !== TEMPORARY_OWNER_FILE &&
        statSync(join(root, path)).isFile(),
    )
    .sort();
  for (const path of paths) {
    const bytes = readFileSync(join(root, path));
    digest.update(`${path}\0${bytes.length}\0`).update(bytes);
  }
  return digest.digest("hex");
}

/** The figures `collectMeta` takes from the gate record: each order's gate
 * time, fast gate, step count and bound stops, with each role a stop or an
 * after-stop event names, each closed order's cost reconciliation, the fast
 * gate budget's verdicts and the decision conditions on those figures. A
 * role with neither is left out, since the roles come from the dispatch
 * kinds, not the record. Read through JSON, as they are frozen. */
export const meterGateFigures = (meta) =>
  JSON.parse(
    JSON.stringify({
      orders: meta.orders.map((order) => ({
        workOrder: order.workOrder,
        gateMs: order.metrics.gateMs,
        fastGateMs: order.metrics.fastGateMs,
        gateStepCount: order.metrics.gateStepCount,
        boundStops: order.boundStops,
        afterStop: order.afterStop,
        dispatches: order.dispatches
          .filter((row) => row.boundStops.count > 0 || row.afterStop.length > 0)
          .map((row) => ({
            role: row.role,
            boundStops: row.boundStops,
            afterStop: row.afterStop,
          })),
      })),
      costReconciliation: meta.costReconciliation.map((row) => ({
        workOrder: row.workOrder,
        observedRows: row.observedRows,
        ceilingMs: row.ceilingMs,
        outcome: row.outcome,
        planningInput: row.planningInput,
      })),
      budgets: meta.budgets.filter((row) => row.metric === "fastGateMs"),
      decisionConditions: meta.decisionConditions.map((row) => ({
        decision: row.decision,
        values: row.values,
        holds: row.holds,
      })),
      reopenCandidates: meta.reopenCandidates,
    }),
  );

/** What the meter returns over the meter root, and over the same root with
 * its archive directory removed: the gate figures and the health line,
 * from the `collectMeta` and `metaHealth` given. */
export async function meterReadings(root, { collectMeta, metaHealth }) {
  const read = async () => {
    const meta = await collectMeta(root, { now: meterNow });
    return { figures: meterGateFigures(meta), health: metaHealth(meta) };
  };
  const record = await read();
  rmSync(archiveDirectory(root), { recursive: true, force: true });
  return { record, hotIndexOnly: await read() };
}
