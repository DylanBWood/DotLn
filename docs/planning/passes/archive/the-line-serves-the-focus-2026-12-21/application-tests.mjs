// Shows what an application's own tests can and cannot tell about a new test and a documented example. It works in a temporary folder of its own.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const sound =
  "export const total = (prices, off = 0) => prices.reduce((sum, price) => sum + price, 0) * (1 - off);\n";
const twice =
  "export const total = (prices, off = 0) => prices.reduce((sum, price) => sum + price * (1 - off), 0) * (1 - off);\n";
const assertsNothing = `import test from "node:test";
import { total } from "../src/total.mjs";
test("a discounted basket has a total", () => { total([40, 60], 0.1); });
`;
const assertsTotal = `import test from "node:test";
import assert from "node:assert/strict";
import { total } from "../src/total.mjs";
test("a ten percent discount is taken once", () => { assert.equal(total([40, 60], 0.1), 90); });
`;
const page = (example) =>
  `# Totals\n\nA basket of 40 and 60 with ten percent off:\n\n\`\`\`js\n${example}\n\`\`\`\n`;
// Every line of every example is run, and one that the test cannot run fails.
const runsThePage = String.raw`import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { total } from "../src/total.mjs";
const blocks = readFileSync("docs/guide.md", "utf8").matchAll(/^${"```"}js\n([\s\S]*?)^${"```"}$/gmu);
const lines = [...blocks].flatMap((block) => block[1].split("\n").filter(Boolean));
test("the page holds an example", () => { assert.ok(lines.length > 0); });
for (const line of lines)
  test("the page is right: " + line, () => {
    const example = /^(total\(.*\));? \/\/ (.*)$/u.exec(line);
    assert.ok(example, "this test cannot run the line");
    assert.equal(String(new Function("total", "return " + example[1])(total)), example[2]);
  });
`;

const root = mkdtempSync(join(tmpdir(), "dotln-application-tests-"));
let made = 0;
const run = (label, files) => {
  const app = join(root, String((made += 1)));
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(app, path)), { recursive: true });
    writeFileSync(join(app, path), text);
  }
  const { status, stdout } = spawnSync(process.execPath, ["--test"], {
    cwd: app,
    encoding: "utf8",
  });
  const count = (name) => new RegExp(`${name} (\\d+)`, "u").exec(stdout)?.[1];
  console.log(
    `${label}: exit ${status}, ${count("pass")} passed, ${count("fail")} failed`,
  );
};
const code = "src/total.mjs",
  held = { "test/total.test.mjs": assertsTotal },
  ran = { "test/guide.test.mjs": runsThePage };
try {
  const empty = { "test/total.test.mjs": assertsNothing };
  run("a test that asserts nothing, sound code", { [code]: sound, ...empty });
  run("the same test, the discount taken twice", { [code]: twice, ...empty });
  run("a test that asserts the total, sound code", { [code]: sound, ...held });
  run("the same test, the discount taken twice", { [code]: twice, ...held });
  const wrong = { "docs/guide.md": page("total([40, 60], 0.1); // 81") };
  run("a wrong page that no test runs", { [code]: sound, ...held, ...wrong });
  run("the same page, run by a test", {
    [code]: sound,
    ...held,
    ...wrong,
    ...ran,
  });
  run("the same page without the semicolon", {
    [code]: sound,
    ...held,
    ...ran,
    "docs/guide.md": page("total([40, 60], 0.1) // 81"),
  });
  run("a page whose example the test cannot run", {
    [code]: sound,
    ...held,
    ...ran,
    "docs/guide.md": page("const sum = total([40, 60], 0.1); // 90"),
  });
  run("the right page, run by a test", {
    [code]: sound,
    ...held,
    ...ran,
    "docs/guide.md": page("total([40, 60], 0.1); // 90"),
  });
} finally {
  rmSync(root, { recursive: true, force: true });
}
