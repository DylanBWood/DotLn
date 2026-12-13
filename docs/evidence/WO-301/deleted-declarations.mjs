#!/usr/bin/env node
// Lists every top-level declaration of the modules the order cuts that stood
// at a commit and that the working tree no longer declares, with the lines
// it took there (the comment above it included), then searches the working
// tree for each deleted name outside the tests.
//   node docs/evidence/WO-301/deleted-declarations.mjs [<commit>]
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const commit = process.argv[2] ?? "ef8665384";
const modules = [
  "scripts/lib/off-ramps.mjs",
  "scripts/lib/review-findings.mjs",
  "scripts/lib/receipt-cost.mjs",
  "scripts/lib/handoff-ledger.mjs",
  "scripts/resume.mjs",
  "scripts/lib/drive-route.mjs",
  "scripts/meta.mjs",
  "scripts/lib/markdown-screen.mjs",
];
const DECLARES =
  /^(?:export\s+)?(?:async\s+)?(?:function\*?|const|let|class)\s+([A-Za-z_$][\w$]*)/u;
const COMMENT = /^(?:\/\/|\/\*| \*)/u;
const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 28 });

// A declaration's extent: from the comment block above it to the last
// non-blank line before the next declaration's comment block.
function declarations(text) {
  const lines = text.split("\n");
  const found = [];
  for (const [index, line] of lines.entries()) {
    const name = DECLARES.exec(line)?.[1];
    if (!name) continue;
    let first = index;
    while (first > 0 && COMMENT.test(lines[first - 1])) first--;
    found.push({ name, first, exported: line.startsWith("export") });
  }
  return found.map((entry, position) => {
    let last = (found[position + 1]?.first ?? lines.length) - 1;
    while (last > entry.first && lines[last].trim() === "") last--;
    return { ...entry, first: entry.first + 1, last: last + 1 };
  });
}

const deleted = [];
let sum = 0;
console.log(
  `Top-level declarations at ${commit} that the working tree no longer declares, each with the comment above it.`,
);
for (const path of modules) {
  const now = new Set(
    declarations(readFileSync(path, "utf8")).map((entry) => entry.name),
  );
  let lines = 0;
  for (const entry of declarations(git("show", `${commit}:${path}`))) {
    if (now.has(entry.name)) continue;
    const count = entry.last - entry.first + 1;
    lines += count;
    if (entry.exported) deleted.push(entry.name);
    console.log(
      `  ${path}:${entry.first}-${entry.last}  ${entry.name}  ${count} lines${entry.exported ? "  (exported)" : ""}`,
    );
  }
  const [added, removed] = git("diff", "--numstat", commit, "--", path)
    .trim()
    .split("\t");
  sum += lines;
  console.log(
    `${path}: ${lines} lines in deleted declarations; the file's diff since ${commit} removes ${removed} lines and adds ${added}.`,
  );
}
console.log(`Sum of the deleted declarations: ${sum} lines.`);
console.log(
  "A declaration that was renamed is listed as deleted: judgeReport's waiver and defect rules stand as judgeCriteria, which judges a record's entries, so off-ramps.mjs lists more lines than its diff removes. Each file's diff gives the lines the tree lost.",
);

// The order's check for the deletions: no deleted name is left in scripts/
// or packages/*/src outside the tests. The names searched are the ones the
// order's Cost line lists and every deleted declaration another module could
// have imported; a deleted local helper has no user outside its own module.
const listed = [
  "criterionJudgments",
  "requireCriterionLines",
  "judgeReport",
  "readFindingsBlock",
  "reviewFindings",
  "findingsAdvisory",
  "costLines",
  "judgeCostLine",
  "requiredCostReceipts",
  "requireReceiptCostLine",
  "checkReceiptCostLines",
  "handoffLedgerPath",
  "criterionReceipts",
  "readReportGateClaims",
  "readHandoffLedger",
  "requireReportActor",
];
const walk = (directory) =>
  readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    if (name === "node_modules" || name === "dist") return [];
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
const isTest = (path) =>
  /(?:^|\/)test-[^/]*$|\.test\.[a-z]+$|(?:^|\/)(?:test|fixtures)\//u.test(path);
const sources = [
  ...walk("scripts"),
  ...readdirSync("packages").flatMap((name) => {
    try {
      return walk(join("packages", name, "src"));
    } catch {
      return [];
    }
  }),
].filter((path) => /\.(?:mjs|js|ts|sh)$/u.test(path));
const names = [...new Set([...listed, ...deleted])];
const hits = [];
for (const path of sources) {
  const text = readFileSync(path, "utf8");
  for (const name of names)
    if (
      new RegExp(
        `(?<![\\w$])${name.replace(/\$/gu, "\\$")}(?![\\w$])`,
        "u",
      ).test(text)
    )
      hits.push({ path, name, test: isTest(path) });
}
const outside = hits.filter((hit) => !hit.test);
console.log(
  `Search of scripts/ and packages/*/src for ${names.length} names (${names.join(", ")}): ${outside.length} uses outside the tests, ${hits.length - outside.length} in tests and fixtures.`,
);
for (const hit of hits)
  console.log(`  ${hit.test ? "test" : "SOURCE"}  ${hit.path}  ${hit.name}`);
process.exitCode = outside.length ? 1 : 0;
