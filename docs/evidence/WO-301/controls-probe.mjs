// Run WO-301's acceptance rows one at a time, each alone under the bounded
// wrapper, and print each row's verdict with the first lines of its failure.
//
//   node docs/evidence/WO-301/controls-probe.mjs controls
//     compares each row with the order's control: the rows it says hold at
//     the start commit pass, and every other row fails.
//   node docs/evidence/WO-301/controls-probe.mjs controls --candidate
//     every row passes.
//   node docs/evidence/WO-301/controls-probe.mjs faults <table.json>
//     runs each planted fault of the table in a disposable copy of the
//     scripts and packages: its rows pass there, then fail with the fault
//     alone, and the copy is removed. The worktree's own files are read
//     and never written.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  readFileSync,
  realpathSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "../../../scripts/lib/temporary-roots.mjs";

const root = resolve(import.meta.dirname, "../../..");
const records = "scripts/test-phase-result.mjs";
const drive = "scripts/test-drive.mjs";
const roots = "packages/skeleton/dist/test/executor-supports.test.js";
// Each criterion's rows by the file that holds them, and the rows its
// control says hold at the start commit.
const criteria = [
  { rows: [[records, 1, 8]], holding: [4, 6, 8] },
  { rows: [[records, 1, 11]], holding: [] },
  { rows: [[records, 1, 4]], holding: [] },
  { rows: [[records, 1, 1]], holding: [] },
  { rows: [[records, 1, 8]], holding: [] },
  { rows: [[records, 1, 2]], holding: [] },
  {
    rows: [
      [drive, 1, 3],
      [records, 4, 7],
    ],
    holding: [],
  },
  {
    rows: [
      [records, 1, 2],
      [roots, 3, 10],
      [records, 11, 11],
    ],
    holding: [],
  },
];
const fileOf = (criterion, row) =>
  criteria[criterion - 1].rows.find(
    ([, first, last]) => row >= first && row <= last,
  )[0];

// A failure's message can name where the run happened; the record keeps
// what failed and not this machine's directories.
const places = [
  [realpathSync(tmpdir()), "<tmp>"],
  [tmpdir(), "<tmp>"],
  [root, "<repository>"],
  [homedir(), "<home>"],
];
const placeless = (text) =>
  places.reduce((value, [place, name]) => value.split(place).join(name), text);

/** One row alone: its verdict line, and its failure cut to twelve lines. */
function runRow(criterion, row, { from = root } = {}) {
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
      join(from, fileOf(criterion, row)),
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
      `The bounded run did not judge exactly one case for ${name}\n${output}`,
    );
  console.log(`${line} (exit ${result.status})`);
  const error = /^  error: (.*(?:\n    [^\n]*)*)/mu.exec(output)?.[1];
  if (error) {
    const lines = placeless(error)
      .split("\n")
      .map((text) => text.trimEnd());
    console.log(lines.slice(0, 12).join("\n"));
    if (lines.length > 12) console.log(`    (${lines.length - 12} more lines)`);
  }
  return result.status === 0;
}

function controls(candidate) {
  for (const [index, { rows, holding }] of criteria.entries()) {
    const criterion = index + 1;
    for (const [, first, last] of [...rows].sort((a, b) => a[1] - b[1]))
      for (let row = first; row <= last; row++) {
        const passed = runRow(criterion, row);
        if (passed !== (candidate || holding.includes(row))) {
          console.log(
            `Control differs at criterion ${criterion} row ${row}: expected ${passed ? "a failure" : "a pass"}, observed ${passed ? "a pass" : "a failure"}.`,
          );
          process.exitCode = 1;
        }
      }
  }
}

function faults(table) {
  const copy = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-phase-result-faults-")),
  );
  try {
    for (const file of [
      "scripts",
      "packages",
      ".gitignore",
      "package.json",
      "package-lock.json",
      "tsconfig.json",
    ])
      cpSync(join(root, file), join(copy, file), { recursive: true });
    symlinkSync(join(root, "node_modules"), join(copy, "node_modules"));
    for (const { name, changes, rows } of table) {
      console.log(`\nFault: ${name}`);
      const run = (expected) => {
        for (const row of rows) {
          const [criterion, number] = row.split(".").map(Number);
          assert.equal(
            runRow(criterion, number, { from: copy }),
            expected,
            `${row} ${expected ? "fails without" : "passes with"} the fault "${name}"`,
          );
        }
      };
      run(true);
      const originals = new Map();
      for (const [file, old, replacement] of changes) {
        const path = join(copy, file);
        const bytes = readFileSync(path, "utf8");
        if (!originals.has(path)) originals.set(path, bytes);
        assert.equal(
          bytes.split(old).length,
          2,
          `one site for the fault "${name}" in ${file}`,
        );
        writeFileSync(
          path,
          bytes.replace(old, () => replacement),
        );
      }
      run(false);
      for (const [path, bytes] of originals) writeFileSync(path, bytes);
    }
  } finally {
    removeTemporaryPath(copy, { recursive: true, force: true });
  }
}

const [command, ...rest] = process.argv.slice(2);
if (command === "controls") controls(rest.includes("--candidate"));
else if (command === "faults" && rest[0])
  faults(JSON.parse(readFileSync(resolve(rest[0]), "utf8")));
else {
  console.error(
    "usage: controls-probe.mjs controls [--candidate] | faults <table.json>",
  );
  process.exitCode = 1;
}
