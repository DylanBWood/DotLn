// Probe for WO-298 final review: what the route says of an order whose pass
// is recorded while nothing is committed on its branch. It reads the order's
// own worktree and control record, adds a pass in memory and writes nothing.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [root, order] = process.argv.slice(2);
const { routeFacts, routeOrder } = await import(
  pathToFileURL(join(root, "scripts/lib/drive-route.mjs"))
);
const events = readFileSync(
  join(root, "docs/control/orders", `${order}.jsonl`),
  "utf8",
)
  .trim()
  .split("\n")
  .map((line) => JSON.parse(line));
events.push({
  type: "FinalReviewCompleted",
  workOrderId: order,
  verdict: "pass",
  finalReviewId: "FINAL-001",
  recordedAt: "2026-11-30T00:00:00.000Z",
});
const state = { phase: "closed", workOrderId: order };
const facts = routeFacts(root, state, events);
const { stop } = routeOrder(state, events, facts);
console.log(`unpublished: ${JSON.stringify(facts.unpublished ?? null)}`);
console.log(`${stop.reason}: ${stop.next}`);
