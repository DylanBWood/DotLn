// Criterion 1, second row, alone: the same figure with a day's use one
// token below it. Run against the built renderDailyUse of the checkout
// named by the first argument.
import assert from "node:assert/strict";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const { renderDailyUse } = await import(
  pathToFileURL(
    join(process.argv[2], "packages/skeleton/dist/src/observed-facts.js"),
  ).href
);
const line = renderDailyUse(
  { tokens: 1_500_000 },
  {
    day: "2026-11-12",
    totalTokens: 1_499_999,
    partial: false,
    estimateUsd: 12.5,
    unpriced: [],
    unattested: false,
  },
);
console.log(`line: ${line}`);
assert.equal(
  line,
  "Day's use (2026-11-12, local calendar day): 1499999 tokens of a daily figure of 1500000 tokens.",
);
assert.doesNotMatch(line, /The daily figure is reached|ends no turn/u);
console.log("second row holds");
