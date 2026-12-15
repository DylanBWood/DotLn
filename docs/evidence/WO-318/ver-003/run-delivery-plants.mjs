// WO-318 VER-003: plant each fault of delivery-plants.json in a scratch copy
// of the candidate, run its one case under the bounded wrapper and restore
// the file. The clean copy runs each named case first.
//   node docs/evidence/WO-318/ver-003/run-delivery-plants.mjs <copy> <worktree> <out.json>
// Build <copy> with docs/evidence/WO-318/ver-001/main-copy.zsh from the
// candidate worktree.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const [copy, worktree, out] = process.argv.slice(2);
const { plants } = JSON.parse(
  readFileSync(
    worktree + "/docs/evidence/WO-318/ver-003/delivery-plants.json",
    "utf8",
  ),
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
    { cwd: worktree, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  const text = r.stdout + r.stderr;
  return {
    exit: r.status,
    passed: /ℹ pass 1/u.test(text) && /ℹ fail 0/u.test(text),
    assertion:
      text
        .split("\n")
        .find((l) => /AssertionError|expected refusal/u.test(l))
        ?.trim()
        .slice(0, 200) ?? null,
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
    results.plants.push({ id: p.id, case: p.case, applied: false });
    continue;
  }
  writeFileSync(
    path,
    original.slice(0, at) + p.with + original.slice(at + p.replaceFirst.length),
  );
  try {
    results.plants.push({
      id: p.id,
      case: p.case,
      applied: true,
      ...run(p.case),
    });
  } finally {
    writeFileSync(path, original);
  }
}
writeFileSync(out, JSON.stringify(results, null, 1) + "\n");
console.log(JSON.stringify(results));
