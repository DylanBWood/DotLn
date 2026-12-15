// WO-318 VER-002 probes of the repair after VER-001, on a planning launchpad
// fixture built as ver-001/probe-planning.mjs builds it: synthetic Codex
// sessions, a local bare origin and a scripted gh, no network.
//
// Each case asserts the behavior observed at the VER-002 subject and prints
// one JSON line of observations:
//   R1: a second planner session retries an opening that a first session
//       stranded before its branch switch. The first session's opening is
//       retired in its own journal and the second session's pass is bound.
//   R2: a session that kept an earlier role opens an unbound pass. The
//       planning accept-overrun and plan cancel refusals name re-entry, and a
//       fresh planner's re-entry then finds no dispatch on that branch.
//   R3: a damaged line written in a planner session's journal before it opens
//       a pass. The opening is bound, the higher cap is withheld, the grant,
//       re-entry and cancellation are refused, and publication still
//       succeeds and ends the pass.
//
// Run one case at a time from the order's worktree, for example:
//   node scripts/harness.mjs bounded -- node --test --test-name-pattern '^R1 ' docs/evidence/WO-318/ver-002/probe-repair.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  appendFileSync,
  existsSync,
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
const today = () => new Date().toISOString().slice(0, 10);

function launchpad(t, session) {
  const parent = realpathSync(mkdtempSync(join(tmpdir(), "wo318-ver2-")));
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
  const harness = join(root, "docs/control/local/harness");
  const journal = (name) => join(harness, sha(name) + ".jsonl");
  const rows = (name) =>
    existsSync(journal(name))
      ? readFileSync(journal(name), "utf8")
          .split("\n")
          .filter(Boolean)
          .flatMap((line) => {
            try {
              return [JSON.parse(line)];
            } catch {
              return [];
            }
          })
      : [];
  const planning = (name) =>
    rows(name)
      .filter((row) =>
        /^(?:PlanningDispatch|DispatchBoundAccepted)/u.test(row.type ?? ""),
      )
      .map(({ type, branch, phaseBoundary, sessionKey }) => ({
        type,
        branch,
        phaseBoundary,
        sessionKey: sessionKey && sessionKey.slice(0, 12),
      }));
  const usage = (name) => {
    const r = spawnSync("node", ["cli/harness.mjs", "usage", name], {
      cwd: root,
      encoding: "utf8",
      env: { ...env, CODEX_THREAD_ID: name },
    });
    if (r.status !== 0 || !r.stdout.trim())
      return {
        status: r.status,
        error: (r.stdout + r.stderr).trim().split("\n").at(-1),
      };
    const { count, cap } = JSON.parse(r.stdout).subagents;
    return { count, cap };
  };
  const accept = () => {
    const words = "I authorize 23 workers for this planning dispatch.";
    write(root, "docs/intake/fixture.txt", words);
    return call([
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
  };
  const branch = () => runGit(root, ["branch", "--show-current"]);
  return {
    parent,
    root,
    env,
    call,
    plan,
    harness,
    journal,
    planning,
    usage,
    accept,
    branch,
  };
}

test("R1 a second planner session retries an opening the first stranded", (t) => {
  const f = launchpad(t, "ver-first");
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
    { cwd: f.root, encoding: "utf8", env: f.env },
  );
  assert.equal(stopped.status, 17, stopped.stderr);
  const stranded = f.planning("ver-first");
  f.env.CODEX_THREAD_ID = "ver-second";
  const retry = f.plan("start", "later");
  const second = f.planning("ver-second");
  const first = f.planning("ver-first");
  const reentry = f.plan("start", "later", "--resume");
  const usage = f.usage("ver-second");
  console.log(
    JSON.stringify({
      case: "R1",
      stranded,
      retry,
      branch: f.branch(),
      first,
      second,
      reentry,
      usage,
    }),
  );
  assert.equal(retry.status, 0, retry.last);
  assert.equal(f.branch(), `planning/${today()}-later`);
  assert.equal(stranded.length, 1);
  assert.deepEqual(
    first.map((row) => row.type),
    ["PlanningDispatchStarted", "PlanningDispatchCancelled"],
  );
  assert.equal(first[1].phaseBoundary, stranded[0].phaseBoundary);
  assert.equal(second.length, 1);
  assert.equal(second[0].type, "PlanningDispatchStarted");
  assert.equal(second[0].sessionKey, sha("ver-second").slice(0, 12));
  assert.notEqual(second[0].phaseBoundary, stranded[0].phaseBoundary);
  assert.equal(reentry.status, 0, reentry.last);
  assert.deepEqual(usage, { count: 0, cap: 20 });
});

test("R2 an unbound pass refuses accept and cancel and has no dispatch to resume", (t) => {
  const f = launchpad(t, "ver-status");
  mkdirSync(f.harness, { recursive: true });
  // The role a session keeps after resume: status, as the installed prompt
  // hook records it (ver-001/probe-role.mjs F1 reproduction).
  write(
    f.root,
    "docs/control/local/harness/" + sha("ver-status") + ".json",
    JSON.stringify({
      role: "executor",
      intent: "resume: status",
      startedAt: new Date().toISOString(),
      reads: [],
      authoredPaths: [],
    }),
  );
  const opened = f.plan("start", "next");
  const unbound = f.planning("ver-status");
  const accept = f.accept();
  const cancel = f.plan("cancel", "next");
  f.env.CODEX_THREAD_ID = "ver-fresh";
  const resume = f.plan("start", "next", "--resume");
  const usage = f.usage("ver-status");
  console.log(
    JSON.stringify({
      case: "R2",
      opened,
      branch: f.branch(),
      unbound,
      accept,
      cancel,
      resume,
      usage,
    }),
  );
  assert.equal(opened.status, 0, opened.last);
  assert.equal(f.branch(), `planning/${today()}-next`);
  assert.deepEqual(unbound, []);
  assert.equal(accept.status, 1);
  assert.match(accept.last, /requires the attached planner session/u);
  assert.match(accept.last, /plan start <slug> --resume/u);
  assert.equal(cancel.status, 1);
  assert.match(cancel.last, /plan start <slug> --resume/u);
  assert.equal(resume.status, 1);
  assert.match(resume.last, /no planning dispatch for this branch/u);
  // The usage readback is printed, not judged: this hand-written executor
  // state names no work order, and the unchanged usage attribution
  // (packages/skeleton/src/usage-observation.mjs) refuses such a row.
  assert.ok(usage);
});

test("R3 a damaged line before the opening withholds the grant, not publication", (t) => {
  const f = launchpad(t, "ver-torn");
  mkdirSync(f.harness, { recursive: true });
  // An interrupted hook append, cut short with no line ending, written
  // before the pass opens.
  appendFileSync(f.journal("ver-torn"), '{"event":"PreToolUse","to');
  const opened = f.plan("start", "fixture");
  const bound = f.planning("ver-torn");
  const usage = f.usage("ver-torn");
  const accept = f.accept();
  const resume = f.plan("start", "fixture", "--resume");
  const cancel = f.plan("cancel", "fixture");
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
  const after = f.planning("ver-torn");
  const reentry = f.plan("start", "fixture", "--resume");
  console.log(
    JSON.stringify({
      case: "R3",
      opened,
      bound,
      usage,
      accept,
      resume,
      cancel,
      published,
      after,
      reentry,
    }),
  );
  assert.equal(opened.status, 0, opened.last);
  assert.equal(bound.length, 1);
  assert.equal(bound[0].type, "PlanningDispatchStarted");
  assert.deepEqual(usage, { count: 0, cap: 20 });
  assert.equal(accept.status, 1);
  assert.match(accept.last, /incomplete planning journal/u);
  assert.equal(resume.status, 1);
  assert.match(resume.last, /incomplete planning journal/u);
  assert.equal(cancel.status, 1);
  assert.match(cancel.last, /incomplete planning journal/u);
  assert.equal(published.status, 0, published.last);
  assert.deepEqual(
    after.map((row) => row.type),
    ["PlanningDispatchStarted", "PlanningDispatchPublished"],
  );
  assert.equal(reentry.status, 1);
  assert.match(reentry.last, /planning dispatch ended/u);
});
