// Final-review probe for WO-316's first known issue: does the index
// generator write a core order number into an instance's history page?
// The instance is an archive copy of the exported starter's HEAD (a kit
// writer's own output). The copy's own generator runs; whether its bytes
// equal this worktree's generator is reported and nothing is replaced.
// Usage: node instance-history-page.mjs <worktree> <starter> <scratch>
import { execFileSync, spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
} from "node:fs";
import { join } from "node:path";
const [worktree, starter, scratch] = process.argv.slice(2);
const root = realpathSync(mkdtempSync(join(scratch, "history-")));
try {
  const archive = execFileSync(
    "git",
    ["-C", starter, "archive", "--format=tar", "HEAD"],
    { maxBuffer: 512 << 20 },
  );
  execFileSync("tar", ["-x", "-C", root], { input: archive });
  execFileSync("git", ["init", "--quiet", "-b", "main", root]);
  execFileSync("git", ["-C", root, "add", "-A"]);
  execFileSync("git", [
    "-C",
    root,
    "-c",
    "user.name=Fixture",
    "-c",
    "user.email=fixture@example.invalid",
    "commit",
    "-qm",
    "Instance",
  ]);
  const same = readFileSync(join(root, "scripts/work-orders.mjs")).equals(
    readFileSync(join(worktree, "scripts/work-orders.mjs")),
  );
  console.log(
    `the starter's index generator equals this worktree's bytes: ${same}`,
  );
  const run = spawnSync(
    process.execPath,
    ["scripts/work-orders.mjs", "index"],
    { cwd: root, encoding: "utf8" },
  );
  console.log(`generator exit ${run.status}`);
  if (run.status !== 0) console.log(run.stderr.slice(0, 1500));
  const page = join(root, "docs/work-orders/HISTORY.md");
  if (existsSync(page)) {
    const text = readFileSync(page, "utf8");
    const named = [...new Set(text.match(/WO-\d{3}/gu) ?? [])].sort();
    console.log(
      `history page written: ${text.split("\n").length} lines; order numbers it names: ${named.join(", ")}`,
    );
    for (const line of text.split("\n"))
      if (/WO-(?!001)\d{3}/u.test(line)) console.log(`  ${line.slice(0, 96)}…`);
  } else console.log("history page not written");
} finally {
  rmSync(root, { recursive: true, force: true });
}
