// Run each acceptance row by itself. On the activation base, compare with
// the specified control. On the candidate, every row must pass.
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../../..");
const candidate = process.argv.includes("--candidate");
const judgmentTests = "scripts/test-judgments.mjs";
const criteria = [
  { count: 8, passing: [3, 4, 8], file: judgmentTests },
  { count: 14, passing: [6, 13], file: judgmentTests },
  { count: 4, passing: [], file: judgmentTests },
  { count: 6, passing: [], file: judgmentTests },
  { count: 19, passing: [13, 14, 15, 16, 17], file: "scripts/test-drive.mjs" },
  { count: 2, passing: [], file: judgmentTests },
  {
    count: 3,
    passing: [],
    file: "packages/skeleton/dist/test/executor-supports.test.js",
  },
];

function runRow(criterion, row, file) {
  const name = `WO-293 criterion ${criterion} row ${row}:`;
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
      file,
    ],
    { cwd: root, encoding: "utf8" },
  );
  if (result.error) throw result.error;
  const output = result.stdout + result.stderr;
  const line = output
    .split("\n")
    .find(
      (s) =>
        s.startsWith("ok 1 - " + name) || s.startsWith("not ok 1 - " + name),
    );
  if (!line || !/^# tests 1$/mu.test(output) || ![0, 1].includes(result.status))
    throw new Error(
      `The bounded run did not judge exactly one case for ${name}.\n${output}`,
    );
  console.log(`${line} (exit ${result.status})`);
  const error = /^  error: (.*(?:\n    [^\n]*)*)/mu.exec(output);
  if (error) console.log(error[1].trimEnd());
  for (const diagnostic of output
    .split("\n")
    .filter((s) => /^# (Recorded VER-|Advisory:)/u.test(s)))
    console.log(diagnostic);
  return result.status === 0;
}

for (const [index, criterion] of criteria.entries()) {
  for (let row = 1; row <= criterion.count; row++) {
    const passed = runRow(index + 1, row, criterion.file);
    if (passed !== (candidate || criterion.passing.includes(row))) {
      console.log(
        `Control differs at criterion ${index + 1} row ${row}. Expected ${passed ? "failure" : "pass"}, observed ${passed ? "pass" : "failure"}.`,
      );
      process.exitCode = 1;
      break;
    }
  }
  if (process.exitCode) break;
}
