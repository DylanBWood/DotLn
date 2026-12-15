// WO-318 VER-001: replay the executor's twelve recorded plants
// (docs/evidence/WO-318/qualified.json) on a scratch copy of the candidate.
// Each plant replaces the first occurrence of its span in one copied file,
// runs its one case under the bounded wrapper and restores the file.
//   node docs/evidence/WO-318/ver-001/run-plants.mjs <copy> <worktree>
// Build <copy> as main-copy.zsh describes, from the candidate worktree.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const [copy, worktree] = process.argv.slice(2);
const { plants } = JSON.parse(
  readFileSync(worktree + "/docs/evidence/WO-318/qualified.json", "utf8"),
);
const run = (name) => {
  const r = spawnSync(
    "node",
    [
      worktree + "/scripts/harness.mjs",
      "bounded",
      "--",
      "node",
      "--test",
      "--test-name-pattern",
      `^WO-318 planning cap ${name}$`,
      copy + "/scripts/test-dispatch-bound.mjs",
    ],
    { cwd: worktree, encoding: "utf8" },
  );
  const text = r.stdout + r.stderr;
  return {
    exit: r.status,
    passed: /ℹ pass 1/u.test(text) && /ℹ fail 0/u.test(text),
    assertion:
      text
        .split("\n")
        .find((l) => /AssertionError/u.test(l))
        ?.trim() ?? null,
  };
};
const results = { clean: [], plants: [] };
for (const name of [...new Set(plants.map((p) => p.case))])
  results.clean.push({ case: name, ...run(name) });
for (const p of plants) {
  const path = copy + "/" + p.file;
  const original = readFileSync(path, "utf8");
  const at = original.indexOf(p.replaceFirst);
  if (at < 0) {
    results.plants.push({ row: p.row, case: p.case, applied: false });
    continue;
  }
  writeFileSync(
    path,
    original.slice(0, at) + p.with + original.slice(at + p.replaceFirst.length),
  );
  try {
    results.plants.push({
      row: p.row,
      case: p.case,
      applied: true,
      ...run(p.case),
    });
  } finally {
    writeFileSync(path, original);
  }
}
console.log(JSON.stringify(results, null, 1));
