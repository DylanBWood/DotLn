import { readFileSync, writeFileSync } from "node:fs";
const [, , repo, out] = process.argv;
const source = readFileSync(`${repo}/scripts/lib/drive-route.mjs`, "utf8");
const swap = (text, from, to) => {
  if (!text.includes(from))
    throw new Error(`fault site missing: ${from.slice(0, 60)}`);
  return text.replace(from, to);
};
// Fault A: stop as awaiting-publish whenever the order is closed and not merged.
let a = swap(
  source,
  "  if (awaitingPublication)\n",
  '  if (state.phase === "closed" && !orderMerged(state, facts))\n',
);
a = swap(
  a,
  "      facts.unpublished\n        .map(",
  '      (facts.unpublished ?? [{ branch: "planted" }])\n        .map(',
);
writeFileSync(`${out}/fault-always.mjs`, a);
// Fault B: the target question asks the log alone.
const b = swap(
  source,
  `        target &&
        activationAncestry === 1 &&
        (!reviewedTarget ||
          reviewedTarget.commit !== reviewedTarget.baseCommit) &&
        !inBase.merged &&
        !inBase.unread &&
        targetPublicationMissing(trees.main, state.workOrderId)`,
  `        target &&
        targetPublicationMissing(trees.main, state.workOrderId)`,
);
writeFileSync(`${out}/fault-log-alone.mjs`, b);
console.log("faults written");
