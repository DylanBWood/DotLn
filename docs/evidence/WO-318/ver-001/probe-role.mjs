// WO-318 VER-001 probes on a launchpad fixture with the installed harness.
//
// F1 (blocking, regression): `npm run plan -- start <slug>` on clean main in
// a Claude Code session whose harness role came from an earlier documented
// phrase. Main opens the pass; the candidate refuses with "plan start requires
// a planner session" and leaves main selected. The two F1 cases assert main's
// behavior, so they fail on the candidate and pass on main.
//
// V1 (passing variation): the grant recorded through the installed Claude
// prompt hook rather than an in-process call, then re-entry from a second
// Claude session through the installed permission hook.
//
// Run one case at a time from the order's worktree:
//   node scripts/harness.mjs bounded -- node --test --test-name-pattern '^F1 ' docs/evidence/WO-318/ver-001/probe-role.mjs
// PROBE_SOURCE names another source tree, such as a copy of main built as
// main-copy.zsh describes; it defaults to the repository holding this file.
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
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
const { runGit } = await import(source + "/scripts/lib/git.mjs");
const { harnessInstallation, preserveHarnessRuntime } = await import(
  source + "/scripts/lib/harness.mjs"
);
const { write } = await import(source + "/scripts/lib/helpers.mjs");
const sha = (v) => createHash("sha256").update(v).digest("hex");

function launchpad(t) {
  const parent = realpathSync(mkdtempSync(join(tmpdir(), "wo318-ver-role-")));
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
  const installation = harnessInstallation();
  preserveHarnessRuntime(root, installation);
  for (const file of installation.files) write(root, file.path, file.contents);
  commit(root, "fixture launchpad with installed harness");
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
  };
  for (const name of [
    "CODEX_THREAD_ID",
    "CLAUDE_EFFORT",
    "CLAUDE_SESSION_ID",
    "CLAUDE_CODE_SESSION_ID",
    "COPILOT_AGENT_SESSION_ID",
    "DOTLN_DRIVEN_WORKER",
    "DOTLN_ACCOUNT_LABEL",
    "NODE_TEST_CONTEXT",
  ])
    delete env[name];
  const hook = (name, payload) => {
    const r = spawnSync(
      process.execPath,
      [join(root, ".claude/hooks", name + ".mjs")],
      { cwd: root, env, input: JSON.stringify(payload), encoding: "utf8" },
    );
    assert.equal(r.status, 0, r.stderr);
    return JSON.parse(r.stdout || "{}");
  };
  const say = (session, prompt, extra = {}) =>
    hook("session", {
      cwd: root,
      session_id: session,
      hook_event_name: "UserPromptSubmit",
      prompt,
      ...extra,
    });
  const state = (session) =>
    JSON.parse(
      readFileSync(
        join(root, "docs/control/local/harness", sha(session) + ".json"),
        "utf8",
      ),
    );
  const sessionEnv = (session) => ({ ...env, CLAUDE_CODE_SESSION_ID: session });
  const plan = (session, args) =>
    spawnSync("npm", ["run", "plan", "--silent", "--", ...args], {
      cwd: root,
      encoding: "utf8",
      env: sessionEnv(session),
    });
  const usage = (session) =>
    JSON.parse(
      spawnSync("node", ["cli/harness.mjs", "usage", session], {
        cwd: root,
        encoding: "utf8",
        env: sessionEnv(session),
      }).stdout,
    ).subagents;
  const branch = () => runGit(root, ["branch", "--show-current"]);
  return { root, env, say, state, plan, usage, sessionEnv, branch };
}

test("F1 control: a session whose first phrase is planning: opens the pass", (t) => {
  const f = launchpad(t);
  f.say("ver-planner", "planning: next pass");
  assert.equal(f.state("ver-planner").role, "planner");
  const r = f.plan("ver-planner", ["start", "next"]);
  console.log(
    JSON.stringify({
      case: "F1 control",
      status: r.status,
      branch: f.branch(),
    }),
  );
  assert.equal(r.status, 0, r.stderr);
  assert.match(f.branch(), /^planning\/\d{4}-\d\d-\d\d-next$/u);
});

// Product 07's phrase table: resume: status reports at any time, and
// resume: release close runs in a main-checkout session, where a planning
// pass opens. The installed prompt hook keeps a session's earlier role when an
// auxiliary phrase such as planning: follows, and tells it to load the
// planner skill.
for (const first of ["resume: status", "resume: release close"]) {
  test(`F1 reproduction: after ${first}, planning: and plan start open the pass`, (t) => {
    const f = launchpad(t);
    f.say("ver-session", first);
    const told = f.say("ver-session", "planning: next pass");
    const s = f.state("ver-session");
    const r = f.plan("ver-session", ["start", "next"]);
    console.log(
      JSON.stringify({
        case: "F1 reproduction",
        first,
        role: s.role,
        toldPlanner: /resolved role planner/u.test(
          told.hookSpecificOutput?.additionalContext ?? "",
        ),
        status: r.status,
        branch: f.branch(),
        refusal: r.stderr.trim().split("\n").at(-1),
      }),
    );
    assert.equal(r.status, 0, r.stderr);
    assert.match(f.branch(), /^planning\/\d{4}-\d\d-\d\d-next$/u);
  });
}

test("V1 Claude path: grant through the installed prompt hook, re-entry from a second session", (t) => {
  const f = launchpad(t);
  const words = "I authorize 23 workers for this planning dispatch.";
  f.say("ver-a", "planning: next pass");
  assert.equal(f.plan("ver-a", ["start", "next"]).status, 0);
  // plan start prunes this fixture's runtime snapshot; reinstall it after the
  // start, as the order's native admission case does.
  preserveHarnessRuntime(f.root, harnessInstallation());
  const launch = (session, id) => {
    const r = spawnSync(
      process.execPath,
      [join(f.root, ".claude/hooks/permissions.mjs")],
      {
        cwd: f.root,
        encoding: "utf8",
        env: f.sessionEnv(session),
        input: JSON.stringify({
          cwd: f.root,
          session_id: session,
          hook_event_name: "PreToolUse",
          tool_name: "Agent",
          tool_use_id: id,
          tool_input: { subagent_type: "dotln-worker", prompt: "Review." },
        }),
      },
    );
    assert.equal(r.status, 0, r.stderr);
    return JSON.parse(r.stdout || "{}");
  };
  launch("ver-a", "a-1");
  launch("ver-a", "a-2");
  assert.equal(f.usage("ver-a").count, 2);
  write(f.root, "docs/intake/grant.txt", words);
  write(
    join(f.root, ".."),
    "ver-a.jsonl",
    JSON.stringify({
      type: "user",
      message: { role: "user", content: words },
    }) + "\n",
  );
  f.say("ver-a", words, { transcript_path: join(f.root, "..", "ver-a.jsonl") });
  const accept = spawnSync(
    "npm",
    [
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
      "Review the remaining criteria",
      "--capture",
      "docs/intake/grant.txt",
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
    ],
    { cwd: f.root, encoding: "utf8", env: f.sessionEnv("ver-a") },
  );
  assert.equal(accept.status, 0, accept.stderr);
  f.say("ver-b", "planning: resume the pass");
  const resumed = f.plan("ver-b", ["start", "next", "--resume"]);
  assert.equal(resumed.status, 0, resumed.stderr);
  const before = f.usage("ver-b");
  const admitted = launch("ver-b", "b-1");
  const after = f.usage("ver-b");
  console.log(
    JSON.stringify({
      case: "V1",
      accept: accept.stdout.trim().split("\n")[0],
      before: { count: before.count, cap: before.cap },
      admitted: admitted.hookSpecificOutput?.permissionDecision ?? "allow",
      after: { count: after.count, cap: after.cap },
    }),
  );
  assert.equal(before.count, 2);
  assert.equal(before.cap, 23);
  assert.equal(after.count, 3);
});
