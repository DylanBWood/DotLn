// WO-318 FINAL-001: how the installed Claude prompt hook attributed the
// prompts of live sessions, counted from a checkout's harness journals.
//
// A journal row holds constrained metadata and no prompt text. This prints
// counts only: no session, digest or row is printed.
//
//   node docs/evidence/WO-318/final-001/live-attribution-census.mjs <harness-lane-directory> <label>
//
// The lane is docs/control/local/harness of the checkout whose sessions are
// counted. The label names it in the output in place of its path.
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
const [lane, label = "lane"] = process.argv.slice(2);
const bump = (counts, key) => (counts[key] = (counts[key] ?? 0) + 1);
const span = () => ({ rows: 0, first: null, last: null });
const widen = (seen, day) => {
  seen.rows++;
  if (!seen.first || day < seen.first) seen.first = day;
  if (!seen.last || day > seen.last) seen.last = day;
};
const out = {
  label,
  journals: 0,
  // Every OperatorMessageObserved row the Claude prompt hook wrote.
  promptRows: span(),
  // The same rows by what the hook found in the transcript when it ran.
  byRouteSource: {},
  byAttribution: {},
  byRouteSourceAndAttribution: {},
  operator: span(),
  sinceNovember: {
    from: "2026-11-01",
    rows: 0,
    operator: 0,
    plannerRows: 0,
    plannerSessions: 0,
    plannerOperator: 0,
    byRouteSourceAndAttribution: {},
  },
};
const plannerSessions = new Set();
for (const name of readdirSync(lane)) {
  if (!/^[a-f0-9]{64}\.jsonl$/u.test(name)) continue;
  const file = join(lane, name);
  if (!lstatSync(file).isFile()) continue;
  out.journals++;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (!line) continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }
    if (
      row.typedEvent !== "OperatorMessageObserved" ||
      row.event !== "UserPromptSubmit" ||
      row.source !== "claude-prompt-hook"
    )
      continue;
    const day = String(row.recordedAt).slice(0, 10);
    widen(out.promptRows, day);
    bump(out.byRouteSource, row.routeSource ?? "(no field)");
    bump(out.byAttribution, row.attribution ?? "(no field)");
    const both = `${row.routeSource ?? "(no field)"}, ${row.attribution ?? "(no field)"}`;
    bump(out.byRouteSourceAndAttribution, both);
    if (row.attribution === "operator") widen(out.operator, day);
    if (day < out.sinceNovember.from) continue;
    out.sinceNovember.rows++;
    bump(out.sinceNovember.byRouteSourceAndAttribution, both);
    if (row.attribution === "operator") out.sinceNovember.operator++;
    if (row.role !== "planner") continue;
    out.sinceNovember.plannerRows++;
    plannerSessions.add(name);
    if (row.attribution === "operator") out.sinceNovember.plannerOperator++;
  }
}
out.sinceNovember.plannerSessions = plannerSessions.size;
console.log(JSON.stringify(out, null, 2));
