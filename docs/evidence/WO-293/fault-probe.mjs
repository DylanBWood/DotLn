// Run the order's paired controls in a disposable copy. Each named case
// must pass on the candidate, then fail with just its stated fault.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  readFileSync,
  realpathSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "../../../scripts/lib/temporary-roots.mjs";

const launchpad = resolve(import.meta.dirname, "../../..");
const source = resolve(process.argv[2] ?? launchpad);
const copy = realpathSync(
  createFixtureRoot(join(tmpdir(), "dotln-judgment-faults-")),
);
const fold = "scripts/lib/control.mjs",
  route = "scripts/lib/drive-route.mjs",
  cli = "scripts/resume.mjs";
const faults = [
  [
    "hold at every level",
    [[fold, 'judgment.level === "refuse" &&', "true &&"]],
    ["1.3", "1.4", "2.6"],
  ],
  [
    "carry the count into reactivation",
    [
      [
        fold,
        "Object.assign(state, initialJudgments());",
        "Object.assign(state, initialJudgments(), { failedJudgments: state.failedJudgments });",
      ],
    ],
    ["1.8"],
  ],
  [
    "ignore the accepted ceiling",
    [[fold, "event.hold === state.lastFailedJudgmentId", "false"]],
    ["1.6", "1.7", "4.1", "4.4", "4.5"],
  ],
  [
    "append the retried completion again",
    [
      [
        cli,
        "return { verdict, actor, adopted: `Already recorded ${id}: ${verdict}.` };",
        "appendTransition(action, { ...recorded, judgment: { ...recorded.judgment, failed: state.failedJudgments + 1 } }); return { verdict, actor, adopted: id };",
      ],
    ],
    ["2.13"],
  ],
  [
    "accept the ceiling without releasing the phase",
    [
      [
        fold,
        'state.phase = "needs-fix";\n            state.hold = undefined;',
        'state.phase = "held";',
      ],
    ],
    ["3.3"],
  ],
  [
    "admit the current count as a new ceiling",
    [
      [cli, "ceiling !== null && ceiling <= count", "false"],
      [
        fold,
        "event.ceiling !== null && event.ceiling <= state.failedJudgments",
        "false",
      ],
    ],
    ["4.2"],
  ],
  [
    "release whatever hold the acceptance names",
    [
      [fold, "event.hold === state.lastFailedJudgmentId", "true"],
      [fold, "state.hold.source === event.hold", "true"],
    ],
    ["4.3"],
  ],
  [
    "read the ceiling from the last judgment",
    [
      [
        route,
        /state\.judgmentCeiling === undefined\s*\? DEFAULT_JUDGMENT_CEILING\s*: state\.judgmentCeiling/u,
        "current.findLast(isFailedJudgment)?.judgment?.ceiling ?? DEFAULT_JUDGMENT_CEILING",
      ],
    ],
    ["4.6", "5.11"],
  ],
  [
    "read the level from the last judgment",
    [
      [
        route,
        'facts.judgmentLevel !== "off"',
        '(current.findLast(isFailedJudgment)?.judgment?.level ?? facts.judgmentLevel) !== "off"',
      ],
    ],
    ["5.12", "5.19"],
  ],
  [
    "stop in every phase",
    [[route, "if (repairPending &&", "if ("]],
    ["5.13", "5.14", "5.15", "5.16", "5.17"],
  ],
];

function run(row, expected) {
  const [criterion, number] = row.split(".");
  const name = `WO-293 criterion ${criterion} row ${number}:`;
  const file = criterion === "5" ? "test-drive.mjs" : "test-judgments.mjs";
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
      join(copy, "scripts", file),
    ],
    { cwd: launchpad, encoding: "utf8" },
  );
  const output = result.stdout + result.stderr;
  const verdict = output
    .split("\n")
    .find(
      (s) =>
        s.startsWith("ok 1 - " + name) || s.startsWith("not ok 1 - " + name),
    );
  assert.ok(verdict && /^# tests 1$/mu.test(output), output);
  console.log(verdict);
  const error = /^  error: (.*(?:\n    [^\n]*)*)/mu.exec(output)?.[1];
  if (error)
    console.log(
      error
        .split("\n")
        .map((line) => line.trimEnd())
        .join("\n"),
    );
  assert.equal(result.status, expected, output);
}

try {
  for (const file of [
    "scripts",
    "packages",
    ".gitignore",
    "package.json",
    "package-lock.json",
    "tsconfig.json",
  ])
    cpSync(join(source, file), join(copy, file), { recursive: true });
  symlinkSync(join(source, "node_modules"), join(copy, "node_modules"));
  for (const [name, changes, rows] of faults) {
    console.log(`\nFault: ${name}`);
    for (const row of rows) run(row, 0);
    const originals = new Map();
    for (const [file, old, replacement] of changes) {
      const path = join(copy, file);
      const bytes = readFileSync(path, "utf8");
      if (!originals.has(path)) originals.set(path, bytes);
      assert.equal(
        bytes.split(old).length,
        2,
        `A single mutation site for ${name} in ${file}`,
      );
      writeFileSync(
        path,
        bytes.replace(old, () => replacement),
      );
    }
    for (const row of rows) run(row, 1);
    for (const [path, bytes] of originals) writeFileSync(path, bytes);
  }
} finally {
  removeTemporaryPath(copy, { recursive: true, force: true });
}
