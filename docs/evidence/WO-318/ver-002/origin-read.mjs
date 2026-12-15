// WO-318 VER-002: time the journal read of a repaired attached planner
// admission, which reads its origin's journal alone, against the scan of
// every session journal that opening, re-entry and publication still make.
// Prints counts, megabytes and milliseconds only, never a row.
//   node scripts/harness.mjs bounded -- node docs/evidence/WO-318/ver-002/origin-read.mjs <checkout>/docs/control/local/harness
import { readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
const { readJournalRows } = await import(
  resolve(import.meta.dirname, "../../../..") +
    "/packages/skeleton/src/dispatch-journal.mjs"
);
const dir = process.argv[2];
const names = readdirSync(dir).filter((n) => /^[a-f0-9]{64}\.jsonl$/u.test(n));
const sizes = names
  .map((n) => ({ n, size: statSync(join(dir, n)).size }))
  .sort((a, b) => a.size - b.size);
const total = sizes.reduce((sum, entry) => sum + entry.size, 0);
const largest = sizes.at(-1);
const median = sizes[Math.floor(sizes.length / 2)];
const time = (list) => {
  const runs = [];
  for (let i = 0; i < 3; i++) {
    const start = performance.now();
    for (const n of list) readJournalRows(join(dir, n), () => {});
    runs.push(Math.round(performance.now() - start));
  }
  return runs;
};
console.log(
  JSON.stringify({
    files: names.length,
    totalMegabytes: +(total / 1048576).toFixed(1),
    largestMegabytes: +(largest.size / 1048576).toFixed(2),
    medianKilobytes: +(median.size / 1024).toFixed(1),
    largestReadMs: time([largest.n]),
    medianReadMs: time([median.n]),
    fullScanMs: time(names),
  }),
);
