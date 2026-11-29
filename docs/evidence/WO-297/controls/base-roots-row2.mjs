// Criterion 3, second row, at the base: every committed role root under
// both skill directories at the given commit, judged by the case's own
// test (no root holds "figure is reached").
import { execFileSync } from "node:child_process";
const [root, commit] = process.argv.slice(2);
const git = (...args) =>
  execFileSync("git", ["-C", root, "--no-pager", ...args], {
    encoding: "utf8",
  });
const paths = git(
  "ls-tree",
  "-r",
  "--name-only",
  commit,
  "--",
  ".claude/skills",
  ".agents/skills",
)
  .split("\n")
  .filter((path) => path.endsWith("/SKILL.md"));
let failed = 0;
for (const path of paths) {
  const holds = git("show", `${commit}:${path}`).includes("figure is reached");
  if (holds) failed++;
  console.log(
    `${holds ? "FAIL" : "pass"} ${path}${holds ? ": holds figure is reached" : ""}`,
  );
}
console.log(
  `${paths.length} role roots at ${commit}; ${failed} hold figure is reached`,
);
process.exit(failed ? 1 : 0);
