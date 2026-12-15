// WO-318 VER-001 F5: time the read planningPass makes on a planning branch.
// It reads every 64-hex session journal in a checkout's harness directory and
// parses each whole, at every admission of an attached planner session.
// Prints counts, megabytes and milliseconds only, never a row.
//   node scripts/harness.mjs bounded -- node docs/evidence/WO-318/ver-001/scan-time.mjs <checkout>/docs/control/local/harness
import { readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
const { readJournalRows } = await import(
  resolve(import.meta.dirname, "../../../..") +
    "/packages/skeleton/src/dispatch-journal.mjs"
);
const dir = process.argv[2];
const names = readdirSync(dir).filter((n) => /^[a-f0-9]{64}\.jsonl$/u.test(n));
let bytes = 0;
for (const n of names) bytes += statSync(join(dir, n)).size;
const runs = [];
for (let i = 0; i < 3; i++) {
  const start = performance.now();
  let rows = 0;
  for (const n of names) rows += readJournalRows(join(dir, n), () => {}).length;
  runs.push({ ms: Math.round(performance.now() - start), rows });
}
console.log(
  JSON.stringify({
    files: names.length,
    megabytes: +(bytes / 1048576).toFixed(1),
    runs,
  }),
);
