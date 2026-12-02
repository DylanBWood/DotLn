// Final-review probe for WO-316 criterion 1: release preparation WITHOUT
// --local, which reads origin's tags. VER-001 named this path as not run.
// Each fixture root has no local release tag, so only the origin observation
// can supply the baseline. Usage: node prepare-remote-tags.mjs <worktree> <scratch>
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";

const [worktree, scratch] = process.argv.slice(2);
const checks = [];
const check = (name, ok, detail = "") => {
  checks.push(ok);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` :: ${detail}`}`);
};
const git = (cwd, ...args) =>
  execFileSync(
    "git",
    [
      "-C",
      cwd,
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=fixture@example.invalid",
      ...args,
    ],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  );

function fixture(kind, target, classification) {
  const root = realpathSync(mkdtempSync(join(scratch, `prep-${kind}-`)));
  execFileSync("git", ["init", "--quiet", "-b", "wo-099", root]);
  const heading = target
    ? `# WO-099 — fixture (${target})`
    : "# WO-099 — fixture (version assigned at activation)";
  const sources = {
    "docs/work-orders/WO-099-fixture.md": `${heading}\n\n**Release classification:** ${classification}. Existing scope.\n\n**Objective:** Keep this exact paragraph.\n`,
    "README.md":
      "# Fixture\n\n<!-- DOTLN-RELEASE-BEGIN -->\nThis source prepares DotLn `v0.13.2`.\n<!-- DOTLN-RELEASE-END -->\n",
    "docs/product/06-roadmap.md": "# Roadmap\n",
    "packages/skeleton/package.json": '{"version":"0.12.1"}\n',
    "package.json": JSON.stringify({
      scripts: { release: "node scripts/release.mjs" },
    }),
  };
  for (const id of ["WO-099", "WO-100", "WO-101"])
    sources[`docs/control/orders/${id}.jsonl`] =
      JSON.stringify({
        schemaVersion: 1,
        type: "WorkOrderActivated",
        workOrderId: id,
        workOrderPath: `docs/work-orders/${id}-fixture.md`,
      }) + "\n";
  for (const [path, source] of Object.entries(sources)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), source);
  }
  symlinkSync(join(worktree, "scripts"), join(root, "scripts"));
  git(root, "add", "-A");
  git(root, "commit", "-qm", "Fixture release baseline");
  // Origin holds the published tag; the local repository keeps none.
  const origin = join(root, "..", `origin-${kind}.git`);
  execFileSync("git", ["init", "--quiet", "--bare", origin]);
  git(root, "remote", "add", "origin", origin);
  git(root, "tag", "-a", "v0.13.2", "-m", "Fixture release");
  git(root, "push", "-q", "origin", "wo-099:main", "v0.13.2");
  git(root, "tag", "-d", "v0.13.2");
  return { root, origin };
}

const prepare = (root) =>
  execFileSync("npm", ["run", "release", "--", "prepare"], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, DOTLN_LAUNCHPAD: root },
    stdio: ["ignore", "pipe", "pipe"],
  });

const decisionsIn = (text) =>
  [...text.matchAll(/^```json\n([\s\S]*?)^```/gm)].map((match) =>
    JSON.parse(match[1]),
  );
const strings = (value) =>
  typeof value === "string"
    ? [value]
    : value && typeof value === "object"
      ? Object.values(value).flatMap(strings)
      : [];

for (const [kind, target, classification, expected, title] of [
  ["assignment", null, "patch", "v0.13.3", "Assign application target v0.13.3"],
  [
    "collision",
    "v0.13.2",
    "minor",
    "v0.14.0",
    "Retime application target v0.13.2 to v0.14.0",
  ],
]) {
  const { root, origin } = fixture(kind, target, classification);
  try {
    check(
      `${kind}: the fixture holds no local tag`,
      git(root, "tag", "--list").trim() === "",
    );
    const output = prepare(root);
    check(
      `${kind}: the command reports the origin observation`,
      output.includes("Tag observation: origin."),
      output,
    );
    const file = join(root, "docs/evidence/WO-099/decisions.md");
    const bytes = readFileSync(file);
    const text = bytes.toString("utf8");
    const headings = text.split("\n").filter((line) => line.startsWith("## "));
    check(
      `${kind}: one titled heading, exactly "## WO-099-D001 — ${title}"`,
      headings.length === 1 && headings[0] === `## WO-099-D001 — ${title}`,
      JSON.stringify(headings),
    );
    const [decision, ...others] = decisionsIn(text);
    check(`${kind}: one decision`, others.length === 0 && Boolean(decision));
    const foreign = strings(decision).flatMap((value) =>
      (value.match(/WO-\d+/gu) ?? []).filter((id) => id !== "WO-099"),
    );
    check(
      `${kind}: no string of the decision names another order`,
      foreign.length === 0,
      JSON.stringify(foreign),
    );
    check(
      `${kind}: the evidence names the origin observation`,
      decision.evidence[0] === "release baseline v0.13.2 (origin tags)",
      JSON.stringify(decision.evidence),
    );
    check(
      `${kind}: the heading carries ${expected}`,
      readFileSync(join(root, "docs/work-orders/WO-099-fixture.md"), "utf8")
        .split("\n")[0]
        .endsWith(`(${expected})`),
    );
    check(
      `${kind}: the README claims ${expected}`,
      readFileSync(join(root, "README.md"), "utf8").includes(
        `This source prepares DotLn \`${expected}\`.`,
      ),
    );
    const again = prepare(root);
    check(
      `${kind}: a second preparation reports the target current`,
      again.includes(`WO-099 target ${expected} remains current.`),
      again,
    );
    check(
      `${kind}: a second preparation keeps the decisions file's bytes`,
      readFileSync(file).equals(bytes),
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(origin, { recursive: true, force: true });
  }
}
const failed = checks.filter((ok) => !ok).length;
console.log(`${checks.length - failed} of ${checks.length} checks passed`);
process.exit(failed ? 1 : 0);
