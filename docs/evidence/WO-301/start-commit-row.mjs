// Run one acceptance row of WO-301 alone at the start commit, after the
// worktree has moved on from it: an extracted copy of that commit's scripts
// and packages, holding this order's test file as it now stands, with the
// worktree's node_modules linked in. Prints the row's verdict line and the
// first lines of its failure, then removes the copy. The worktree's own
// files are read and never written.
//
//   node docs/evidence/WO-301/start-commit-row.mjs <criterion> <row>
import { spawnSync } from "node:child_process";
import { cpSync, realpathSync, symlinkSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "../../../scripts/lib/temporary-roots.mjs";

const root = resolve(import.meta.dirname, "../../..");
const commit = "ef8665384ae437c126a5e33fadc5d2e6944bc7e7";
const file = "scripts/test-phase-result.mjs";
const [criterion, row] = process.argv.slice(2).map(Number);
if (!Number.isInteger(criterion) || !Number.isInteger(row)) {
  console.error("usage: start-commit-row.mjs <criterion> <row>");
  process.exit(2);
}

const copy = realpathSync(
  createFixtureRoot(join(tmpdir(), "dotln-phase-result-start-")),
);
// A failure's message can name where the run happened; the record keeps
// what failed and not this machine's directories.
const places = [
  [copy, "<start-commit>"],
  [realpathSync(tmpdir()), "<tmp>"],
  [tmpdir(), "<tmp>"],
  [root, "<repository>"],
  [homedir(), "<home>"],
];
const placeless = (text) =>
  places.reduce((value, [place, name]) => value.split(place).join(name), text);

try {
  const archive = spawnSync(
    "git",
    [
      "archive",
      "--format=tar",
      commit,
      "scripts",
      "packages",
      ".gitignore",
      "package.json",
      "package-lock.json",
      "tsconfig.json",
    ],
    { cwd: root, maxBuffer: 1024 * 1024 * 1024 },
  );
  if (archive.status !== 0) throw new Error(String(archive.stderr));
  const extract = spawnSync("tar", ["-x", "-C", copy], {
    input: archive.stdout,
  });
  if (extract.status !== 0) throw new Error(String(extract.stderr));
  cpSync(join(root, file), join(copy, file));
  symlinkSync(join(root, "node_modules"), join(copy, "node_modules"));

  const name = `WO-301 criterion ${criterion} row ${row}:`;
  const result = spawnSync(
    process.execPath,
    [
      "scripts/harness.mjs",
      "bounded",
      "--",
      "node",
      "--test",
      "--test-name-pattern",
      "^" + name,
      "--test-reporter=tap",
      join(copy, file),
    ],
    { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  if (result.error) throw result.error;
  const output = result.stdout + result.stderr;
  const line = output
    .split("\n")
    .find(
      (text) =>
        text.startsWith("ok 1 - " + name) ||
        text.startsWith("not ok 1 - " + name),
    );
  if (!line || !/^# tests 1$/mu.test(output) || ![0, 1].includes(result.status))
    throw new Error(
      `The bounded run did not judge exactly one case for ${name}\n${placeless(output)}`,
    );
  console.log(`commit ${commit}, ${file} as the worktree holds it`);
  console.log(`${line} (exit ${result.status})`);
  const error = /^  error: (.*(?:\n    [^\n]*)*)/mu.exec(output)?.[1];
  if (error) {
    const lines = placeless(error)
      .split("\n")
      .map((text) => text.trimEnd());
    console.log(lines.slice(0, 16).join("\n"));
    if (lines.length > 16) console.log(`    (${lines.length - 16} more lines)`);
  }
} finally {
  removeTemporaryPath(copy, { recursive: true, force: true });
}
