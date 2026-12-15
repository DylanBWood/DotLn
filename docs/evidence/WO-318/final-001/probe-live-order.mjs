// WO-318 FINAL-001 F1 (blocking, criterion 2): the owner's grant message in
// the order the live Claude Code host delivers it.
//
// The live host runs the UserPromptSubmit hook before it writes the typed row
// to the transcript (results.json beside this file). The installed prompt
// hook then journals the message as unattributed, and
// `accept-overrun subagentCap --planning` refuses it, although the host's
// transcript holds the owner's row by the time the command runs. The order's
// fixtures and VER-001's V1 write the row before the hook runs.
//
// Control: the row before the hook, the order's fixture shape. The grant is
// recorded and the cap reads 23.
// Reproduction: the hook before the row, the live order. The case asserts that
// the grant is recorded, so it fails on the candidate and passes once an
// owner's message typed in a live session can be recorded.
//
// The two cases differ only in when the transcript row is written.
//
// Run one case at a time from the order's worktree:
//   node scripts/harness.mjs bounded -- node --test --test-name-pattern '^F1 control' docs/evidence/WO-318/final-001/probe-live-order.mjs
//   node scripts/harness.mjs bounded -- node --test --test-name-pattern '^F1 reproduction' docs/evidence/WO-318/final-001/probe-live-order.mjs
// PROBE_SOURCE names another source tree; it defaults to the repository
// holding this file.
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  appendFileSync,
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
const words = "I authorize 23 workers for this planning dispatch.";
const session = "final-planner";

// The launchpad fixture of VER-001's probe-role.mjs: the installed harness
// over the candidate's sources, with the worker-cap stop refusing at 20.
function launchpad(t) {
  const parent = realpathSync(mkdtempSync(join(tmpdir(), "wo318-final-")));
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
  const sessionEnv = { ...env, CLAUDE_CODE_SESSION_ID: session };
  const transcript = join(parent, "transcript.jsonl");
  // The installed prompt hook, invoked as the host's settings invoke it.
  const say = (prompt) => {
    const r = spawnSync(
      process.execPath,
      [join(root, ".claude/hooks/session.mjs")],
      {
        cwd: root,
        env,
        encoding: "utf8",
        input: JSON.stringify({
          cwd: root,
          session_id: session,
          hook_event_name: "UserPromptSubmit",
          prompt,
          transcript_path: transcript,
        }),
      },
    );
    assert.equal(r.status, 0, r.stderr);
  };
  // The host's own transcript row for a message the owner typed.
  const hostWritesTypedRow = (prompt) =>
    appendFileSync(
      transcript,
      JSON.stringify({
        type: "user",
        message: { role: "user", content: prompt },
      }) + "\n",
    );
  const hostWritesReply = () =>
    appendFileSync(
      transcript,
      JSON.stringify({
        type: "assistant",
        message: {
          role: "assistant",
          content: [{ type: "text", text: "The pass is open." }],
        },
      }) + "\n",
    );
  const run = (script, args) =>
    spawnSync("npm", ["run", script, "--silent", "--", ...args], {
      cwd: root,
      encoding: "utf8",
      env: sessionEnv,
    });
  const accept = () => {
    write(root, "docs/intake/grant.txt", words);
    return run("resume", [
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
    ]);
  };
  const journal = () =>
    readFileSync(
      join(root, "docs/control/local/harness", sha(session) + ".jsonl"),
      "utf8",
    )
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line));
  const observed = () => {
    const rows = journal();
    const message = rows.findLast(
      (row) =>
        row.typedEvent === "OperatorMessageObserved" &&
        row.digest === sha(words),
    );
    return {
      journaled: {
        source: message?.source,
        attribution: message?.attribution,
        routeSource: message?.routeSource,
        role: message?.role,
        class: message?.class,
        planningBoundary: Boolean(message?.planningBoundary),
      },
      transcriptHoldsTypedRow: readFileSync(transcript, "utf8")
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line))
        .some(
          (row) =>
            row.type === "user" &&
            row.message?.role === "user" &&
            row.message.content === words,
        ),
      acceptances: rows.filter((row) => row.type === "DispatchBoundAccepted")
        .length,
      cap: JSON.parse(
        spawnSync("node", ["cli/harness.mjs", "usage", session], {
          cwd: root,
          encoding: "utf8",
          env: sessionEnv,
        }).stdout,
      ).subagents.cap,
    };
  };
  // A fresh planner session opens the pass. Each of its rows reaches the
  // transcript after its own hook, as on the live host.
  say("planning: next pass");
  hostWritesTypedRow("planning: next pass");
  const started = run("plan", ["start", "next"]);
  assert.equal(started.status, 0, started.stderr);
  // plan start prunes this fixture's runtime snapshot; reinstall it, as the
  // order's native admission case and VER-001's V1 do.
  preserveHarnessRuntime(root, harnessInstallation());
  hostWritesReply();
  return { say, hostWritesTypedRow, accept, observed };
}

test("F1 control: the typed row is on disk before the hook, and the grant is recorded", (t) => {
  const f = launchpad(t);
  f.hostWritesTypedRow(words);
  f.say(words);
  const r = f.accept();
  const seen = f.observed();
  console.log(
    JSON.stringify({
      case: "F1 control",
      order: "row, then hook",
      status: r.status,
      ...seen,
    }),
  );
  assert.equal(r.status, 0, r.stderr);
  assert.equal(seen.acceptances, 1);
  assert.equal(seen.cap, 23);
});

test("F1 reproduction: the hook runs before the host writes the typed row, and the grant is recorded", (t) => {
  const f = launchpad(t);
  f.say(words);
  f.hostWritesTypedRow(words);
  const r = f.accept();
  const seen = f.observed();
  console.log(
    JSON.stringify({
      case: "F1 reproduction",
      order: "hook, then row",
      status: r.status,
      refusal: r.status ? r.stderr.trim().split("\n").at(-1) : undefined,
      ...seen,
    }),
  );
  assert.equal(r.status, 0, r.stderr);
  assert.equal(seen.acceptances, 1);
  assert.equal(seen.cap, 23);
});
