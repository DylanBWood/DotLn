// Shows what a gate that runs the application's own tests can and cannot tell about new tests and a documented example.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const sound =
  "export const total = (prices, off = 0) => prices.reduce((sum, price) => sum + price, 0) * (1 - off);\n";
const regression =
  "export const total = (prices, off = 0) => prices.reduce((sum, price) => sum + price * (1 - off), 0) * (1 - off);\n";
const empty =
  'import test from "node:test";\nimport { total } from "../src/total.mjs";\ntest("a discounted basket has a total", () => { total([40, 60], 0.1); });\n';
const pinned =
  'import test from "node:test";\nimport assert from "node:assert/strict";\nimport { total } from "../src/total.mjs";\ntest("a ten percent discount is taken once", () => { assert.equal(total([40, 60], 0.1), 90); });\n';
const guide = (value) =>
  `# Totals\n\nA basket of 40 and 60 with ten percent off:\n\n\`\`\`js\ntotal([40, 60], 0.1); // ${value}\n\`\`\`\n`;
const example =
  'import test from "node:test";\nimport assert from "node:assert/strict";\nimport { readFileSync } from "node:fs";\nimport { total } from "../src/total.mjs";\nfor (const [, call, shown] of readFileSync("docs/guide.md", "utf8").matchAll(/^(total\\(.*\\)); \\/\\/ (.*)$/gmu))\n  test(`the guide shows what ${call} returns`, () => { assert.equal(String(new Function("total", `return ${call}`)(total)), shown); });\n';
const run = (label, files) => {
  rmSync("app", { recursive: true, force: true });
  for (const d of ["app/src", "app/test", "app/docs"])
    mkdirSync(d, { recursive: true });
  for (const [path, text] of Object.entries(files))
    writeFileSync(`app/${path}`, text);
  const { status, stdout } = spawnSync(process.execPath, ["--test"], {
    cwd: "app",
    encoding: "utf8",
  });
  const count = (name) =>
    /** @type {any} */ (new RegExp(`${name} (\\d+)`, "u").exec(stdout))?.[1];
  console.log(
    `${label}: gate exit ${status}, ${count("pass")} passed, ${count("fail")} failed`,
  );
};
run("a test that asserts nothing, sound code       ", {
  "src/total.mjs": sound,
  "test/total.test.mjs": empty,
});
run("a test that asserts nothing, discount twice   ", {
  "src/total.mjs": regression,
  "test/total.test.mjs": empty,
});
run("a test that pins the discount, sound code     ", {
  "src/total.mjs": sound,
  "test/total.test.mjs": pinned,
});
run("a test that pins the discount, discount twice ", {
  "src/total.mjs": regression,
  "test/total.test.mjs": pinned,
});
run("a guide with a wrong value, not run by a test ", {
  "src/total.mjs": sound,
  "test/total.test.mjs": pinned,
  "docs/guide.md": guide("81"),
});
run("a guide with a wrong value, run by a test     ", {
  "src/total.mjs": sound,
  "test/total.test.mjs": pinned,
  "test/guide.test.mjs": example,
  "docs/guide.md": guide("81"),
});
run("a guide with the right value, run by a test   ", {
  "src/total.mjs": sound,
  "test/total.test.mjs": pinned,
  "test/guide.test.mjs": example,
  "docs/guide.md": guide("90"),
});
