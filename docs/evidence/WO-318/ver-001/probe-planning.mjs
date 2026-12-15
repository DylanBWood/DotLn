// WO-318 VER-001 follow-up reproductions on a planning launchpad fixture,
// built as the order's planningFixture builds it: synthetic sessions, a
// local bare origin and a scripted gh, no network.
//
// Each case asserts the behavior a repair should give, so it fails on the
// candidate this verification judged:
//   F2: one unreadable row in the opening session's journal makes
//       `plan publish` refuse; main publishes the same pass.
//   F3: a stop between the opening row and the branch switch strands the slug:
//       plan start refuses as already open, and --resume and cancel cannot run
//       off the branch that was never made.
//   F4: the planning accept-overrun and plan cancel, run from a session that
//       holds another role, refuse naming `plan start`.
//
// Run one case at a time from the order's worktree, for example:
//   node scripts/harness.mjs bounded -- node --test --test-name-pattern '^F2 ' docs/evidence/WO-318/ver-001/probe-planning.mjs
// PROBE_SOURCE names another source tree (main-copy.zsh); F3 and F4 need the
// candidate's planning routes and report a skip elsewhere.
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  appendFileSync,
  mkdirSync,
  mkdtempSync,
  realpathSync,
  readFileSync,
  symlinkSync,
  rmSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
const source =
  process.env.PROBE_SOURCE ?? resolve(import.meta.dirname, "../../../..");
const { makeRepo, commit } = await import(
  source + "/scripts/test-plan-order-fixture.mjs"
);
const { installLaunchpadForge } = await import(
  source + "/scripts/test-target-publication-fixture.mjs"
);
const { runGit } = await import(source + "/scripts/lib/git.mjs");
const { write } = await import(source + "/scripts/lib/helpers.mjs");
const sha = (v) => createHash("sha256").update(v).digest("hex");
const planningRoutes = readFileSync(
  join(source, "scripts/lib/dispatch-bound.mjs"),
  "utf8",
).includes("export function startPlanning");

function launchpad(t, session) {
  const parent = realpathSync(mkdtempSync(join(tmpdir(), "wo318-ver-plan-")));
  t.after(() => rmSync(parent, { recursive: true, force: true }));
  const root = makeRepo(parent, "launchpad");
  runGit(root, ["branch", "-M", "main"]);
  const budget = JSON.parse(
    readFileSync(join(source, "scripts/kit/budgets.template.json")),
  );
  write(
    root,
    "docs/control/budgets.json",
    JSON.stringify({ ...budget, subagentCap: 20 }),
  );
  write(
    root,
    "dotln.config.json",
    JSON.stringify({ version: 1, stops: { "worker-cap": "refuse" } }),
  );
  write(
    root,
    ".gitignore",
    readFileSync(join(root, ".gitignore"), "utf8") +
      "/packages\n/scripts/lib\n/scripts/resume.mjs\n.runtime/\n/cli\n",
  );
  write(
    root,
    "package.json",
    JSON.stringify({
      private: true,
      scripts: {
        plan: "node cli/refute-plan.mjs",
        resume: "node cli/resume.mjs",
        worker: "node cli/worker.mjs",
      },
    }),
  );
  commit(root, "fixture budget");
  for (const [to, from] of [
    ["packages", "packages"],
    ["cli", "scripts"],
    ["scripts/resume.mjs", "scripts/resume.mjs"],
    ["scripts/lib", "scripts/lib"],
  ])
    symlinkSync(join(source, from), join(root, to));
  const env = {
    ...process.env,
    DOTLN_LAUNCHPAD: root,
    DOTLN_PRUNE_SCOPE: "repository",
    DOTLN_WORKER_FIXTURE: "none",
    CODEX_THREAD_ID: session,
  };
  for (const name of [
    "CLAUDE_EFFORT",
    "CLAUDE_SESSION_ID",
    "CLAUDE_CODE_SESSION_ID",
    "COPILOT_AGENT_SESSION_ID",
    "DOTLN_DRIVEN_WORKER",
    "DOTLN_ACCOUNT_LABEL",
    "DOTLN_WORKER_FIXTURE_TOUCH",
    "NODE_TEST_CONTEXT",
  ])
    delete env[name];
  const call = (args) => {
    const r = spawnSync(args[0], args.slice(1), {
      cwd: root,
      encoding: "utf8",
      env,
    });
    return {
      status: r.status,
      last: (r.stdout + r.stderr).trim().split("\n").at(-1),
    };
  };
  const plan = (...args) =>
    call(["npm", "run", "plan", "--silent", "--", ...args]);
  const journal = (name) =>
    join(root, "docs/control/local/harness", sha(name) + ".jsonl");
  const branch = () => runGit(root, ["branch", "--show-current"]);
  return { parent, root, env, call, plan, journal, branch };
}

test("F2 publication after an unreadable row in the opening session's journal", (t) => {
  const f = launchpad(t, "ver-original");
  assert.equal(f.plan("start", "fixture").status, 0);
  const url = "https://github.invalid/dotln-fixture/launchpad.git";
  const forge = installLaunchpadForge(f.parent, f.env, url);
  write(
    f.root,
    "scripts/refute-plan.mjs",
    readFileSync(join(source, "scripts/refute-plan.mjs")),
  );
  runGit(f.root, ["remote", "add", "origin", url]);
  write(f.root, "docs/control/local/terms.txt", "");
  write(f.parent, "body.md", "## The pass\n\nReview the planning fixture.\n");
  commit(f.root, "pass");
  // A row cut short by an interrupted append, planted as the kit's own
  // journal cases plant one (scripts/test-harness.mjs, "{torn").
  mkdirSync(join(f.root, "docs/control/local/harness"), { recursive: true });
  appendFileSync(f.journal("ver-original"), "{torn\n");
  forge.script({});
  const published = f.call([
    "node",
    "scripts/refute-plan.mjs",
    "publish",
    "--title",
    ":memo: Plan the fixture pass",
    "--body-file",
    join(f.parent, "body.md"),
  ]);
  console.log(JSON.stringify({ case: "F2", ...published }));
  assert.equal(published.status, 0, published.last);
});

test("F3 a stop between the opening row and the branch switch", (t) => {
  if (!planningRoutes) return t.skip("no planning routes in this source");
  const f = launchpad(t, "ver-original");
  write(
    f.parent,
    "interrupt.mjs",
    [
      'import { startPlanning } from "./launchpad/cli/lib/dispatch-bound.mjs";',
      "const date = new Date().toISOString().slice(0, 10);",
      'await startPlanning(process.cwd(), "planning/" + date + "-later", {}, () => process.exit(17));',
      "",
    ].join("\n"),
  );
  const stopped = spawnSync(
    process.execPath,
    [join(f.parent, "interrupt.mjs")],
    {
      cwd: f.root,
      encoding: "utf8",
      env: f.env,
    },
  );
  assert.equal(stopped.status, 17, stopped.stderr);
  const retry = f.plan("start", "later");
  const resume = f.plan("start", "later", "--resume");
  const cancel = f.plan("cancel", "later");
  console.log(
    JSON.stringify({ case: "F3", branch: f.branch(), retry, resume, cancel }),
  );
  assert.equal(retry.status, 0, retry.last);
});

test("F4 planning commands from a session that holds another role", (t) => {
  if (!planningRoutes) return t.skip("no planning routes in this source");
  const f = launchpad(t, "ver-original");
  assert.equal(f.plan("start", "fixture").status, 0);
  f.env.CODEX_THREAD_ID = "ver-verifier";
  write(
    f.root,
    "docs/control/local/harness/" + sha("ver-verifier") + ".json",
    JSON.stringify({
      role: "verifier",
      intent: "resume: verify",
      startedAt: new Date().toISOString(),
      reads: [],
      authoredPaths: [],
    }),
  );
  const words = "I authorize 23 workers for this planning dispatch.";
  write(f.root, "docs/intake/fixture.txt", words);
  const accept = f.call([
    "npm",
    "run",
    "resume",
    "--silent",
    "--",
    "accept-overrun",
    "subagentCap",
    "--planning",
    "--ceiling",
    "23",
    "--reason",
    "probe",
    "--capture",
    "docs/intake/fixture.txt",
    "--capture-hash",
    "sha256:" + sha(words),
    "--harness",
    "claude-code",
    "--harness-version",
    "unknown",
    "--model",
    "unknown",
    "--effort",
    "unknown",
    "--source",
    "terminal",
  ]);
  const cancel = f.plan("cancel", "fixture");
  console.log(JSON.stringify({ case: "F4", accept, cancel }));
  assert.notEqual(accept.status, 0);
  assert.notEqual(cancel.status, 0);
  assert.doesNotMatch(accept.last, /plan start requires/u);
  assert.doesNotMatch(cancel.last, /plan start requires/u);
});
