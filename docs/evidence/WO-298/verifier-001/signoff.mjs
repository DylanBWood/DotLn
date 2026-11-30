// Verifier probe: the sign-off judgment at levels and rosters the fixture held constant.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
const [, , repo, scratch] = process.argv;
const runner = join(
  dirname(new URL(import.meta.url).pathname),
  "signoff-run.mjs",
);
const git = (cwd, ...args) => {
  const r = spawnSync("git", args, {
    cwd,
    encoding: "utf8",
    env: {
      ...process.env,
      GIT_CONFIG_GLOBAL: "/dev/null",
      GIT_CONFIG_SYSTEM: "/dev/null",
      GIT_AUTHOR_NAME: "Fixture Operator",
      GIT_AUTHOR_EMAIL: "operator@example.invalid",
      GIT_COMMITTER_NAME: "Fixture Operator",
      GIT_COMMITTER_EMAIL: "operator@example.invalid",
    },
  });
  if (r.status !== 0) throw new Error(`git ${args.join(" ")}: ${r.stderr}`);
  return r.stdout.trim();
};
const operator = "Fixture Operator <operator@example.invalid>";
const outside = "Outside Contributor <outside@example.invalid>";
function root({ instance, config, commits }) {
  const dir = mkdtempSync(join(scratch, "signoff-"));
  git(dir, "init", "-q", "-b", "main");
  writeFileSync(join(dir, "README.md"), "fixture\n");
  git(dir, "add", "-A");
  git(dir, "commit", "-qm", "base");
  git(dir, "update-ref", "refs/remotes/origin/main", "HEAD");
  git(dir, "checkout", "-qb", "wo-001");
  if (instance) writeFileSync(join(dir, "KIT-MANIFEST.json"), "{}\n");
  if (config)
    writeFileSync(
      join(dir, "dotln.config.json"),
      JSON.stringify({ version: 1, ...config }),
    );
  for (const [author, message] of commits)
    git(
      dir,
      "commit",
      "-q",
      "--allow-empty",
      `--author=${author}`,
      ...message.flatMap((m) => ["-m", m]),
    );
  return dir;
}
const cases = [
  [
    "A core, no stops line, outside unsigned (default refuse)",
    {
      instance: false,
      config: { contributions: { operatorAuthor: operator } },
      commits: [[outside, ["unsigned"]]],
    },
  ],
  [
    "B instance, no stops line, operatorAuthor declared, outside unsigned (default advise)",
    {
      instance: true,
      config: { contributions: { operatorAuthor: operator } },
      commits: [[outside, ["unsigned"]]],
    },
  ],
  [
    "C instance, no config file at all, outside unsigned",
    { instance: true, config: null, commits: [[outside, ["unsigned"]]] },
  ],
  [
    "D instance, authors only (no operatorAuthor), outside unsigned",
    {
      instance: true,
      config: { contributions: { authors: [operator] } },
      commits: [
        [operator, ["own"]],
        [outside, ["unsigned"]],
      ],
    },
  ],
  [
    "E instance set to refuse, no author declared, own unsigned commit",
    {
      instance: true,
      config: { stops: { "contribution-signoff": "refuse" } },
      commits: [[operator, ["own"]]],
    },
  ],
  [
    "F instance at advise, declared, every commit passes",
    {
      instance: true,
      config: { contributions: { operatorAuthor: operator } },
      commits: [
        [operator, ["own"]],
        [outside, ["signed", `Signed-off-by: ${outside}`]],
      ],
    },
  ],
  [
    "G core set to off, outside unsigned",
    {
      instance: false,
      config: { stops: { "contribution-signoff": "off" } },
      commits: [[outside, ["unsigned"]]],
    },
  ],
  [
    'H instance with a level that is no level ("warn"), declared, outside unsigned',
    {
      instance: true,
      config: {
        contributions: { operatorAuthor: operator },
        stops: { "contribution-signoff": "warn" },
      },
      commits: [[outside, ["unsigned"]]],
    },
  ],
  [
    "I core, two outside unsigned commits at advise: one advisory",
    {
      instance: false,
      config: {
        contributions: { operatorAuthor: operator },
        stops: { "contribution-signoff": "advise" },
      },
      commits: [
        [outside, ["one"]],
        [outside, ["two"]],
      ],
    },
  ],
  [
    "J core, no commits on the branch (default refuse)",
    {
      instance: false,
      config: { contributions: { operatorAuthor: operator } },
      commits: [],
    },
  ],
];
for (const [label, spec] of cases) {
  const dir = root(spec);
  try {
    for (const which of ["publish", "start"]) {
      const r = spawnSync(process.execPath, [runner, repo, dir, which], {
        encoding: "utf8",
        cwd: dir,
        env: { ...process.env, DOTLN_LAUNCHPAD: dir },
      });
      const out = `${r.stdout}${r.stderr}`.replaceAll(dir, "<root>");
      const count = (text) =>
        out.split("\n").filter((line) => line.includes(text)).length;
      console.log(
        `${label} [${which}]: ${out.match(/RESULT (went on|refused)/u)?.[1] ?? `exit ${r.status}`}; PASS lines ${count("PASS contribution-signoff")}; FAIL lines ${count("FAIL contribution-signoff")}; advises ${count("Stop contribution-signoff advises in this root")}; no-author ${count("names no author of its own")}; names stop ${count("This is stop contribution-signoff")}; DCO start advisory ${count("Advisory: every commit on this branch")}; other advisories ${out.split("\n").filter((line) => /sets nothing|no level/u.test(line)).length}`,
      );
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
