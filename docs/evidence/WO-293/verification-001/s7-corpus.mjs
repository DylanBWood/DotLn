// S7: replay every control segment of this checkout through the base fold
// and the candidate fold, plus any further logs named on the command line
// (VER-001 named WO-288's untracked log in that order's own worktree).
// Usage, from the repository root:
//   git archive <base> scripts/lib packages/skeleton/src packages/beacons/src package.json | tar -x -C <base-dir>
//   node scripts/harness.mjs bounded -- node docs/evidence/WO-293/verification-001/s7-corpus.mjs <base-dir> [<extra.jsonl> ...]
import { readdirSync, readFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const W = resolve(import.meta.dirname, "../../../..");
const [B, ...extra] = process.argv.slice(2);
if (!B) throw new Error("usage: s7-corpus.mjs <base-dir> [<extra.jsonl> ...]");
const cand = await import(
  pathToFileURL(join(W, "scripts/lib/control.mjs")).href
);
const base = await import(
  pathToFileURL(join(resolve(B), "scripts/lib/control.mjs")).href
);
const files = readdirSync(join(W, "docs/control/orders"))
  .filter((n) => n.endsWith(".jsonl"))
  .map((n) => join(W, "docs/control/orders", n));
files.push(...extra.map((path) => resolve(path)));
const summary = {
  segments: files.length,
  phaseDiffs: [],
  candidateErrors: [],
  baseErrors: [],
  held: [],
  withFailures: 0,
  maxFailed: null,
  named: {},
};
for (const file of files) {
  const text = readFileSync(file, "utf8");
  const id = basename(file);
  let b, c;
  try {
    b = base.fold(base.parseControlEvents(text));
  } catch (e) {
    summary.baseErrors.push([id, String(e.message).slice(0, 160)]);
  }
  try {
    c = cand.fold(cand.parseControlEvents(text));
  } catch (e) {
    summary.candidateErrors.push([id, String(e.message).slice(0, 160)]);
  }
  if (!b || !c) continue;
  if (b.phase !== c.phase) summary.phaseDiffs.push([id, b.phase, c.phase]);
  if (c.phase === "held") summary.held.push(id);
  if (c.failedJudgments > 0) summary.withFailures++;
  if (!summary.maxFailed || c.failedJudgments > summary.maxFailed[1])
    summary.maxFailed = [
      id,
      c.failedJudgments,
      c.judgmentCeiling,
      c.lastFailedJudgmentId,
      c.phase,
    ];
  // Every base state field keeps its value; the candidate only adds fields.
  for (const [k, v] of Object.entries(b))
    if (JSON.stringify(v) !== JSON.stringify(c[k]))
      summary.phaseDiffs.push([id, "field", k]);
  if (extra.some((path) => resolve(path) === file))
    summary.named[id] = {
      phase: c.phase,
      failed: c.failedJudgments,
      ceiling: c.judgmentCeiling,
      last: c.lastFailedJudgmentId,
      level: c.judgmentLevel ?? null,
    };
}
console.log(JSON.stringify(summary, null, 1));
