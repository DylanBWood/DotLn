// WO-318 VER-003 probes: the repaired grant route on transcript rows shaped as
// the live Claude Code host writes them.
//
// VER-003 read the row order and row metadata of its own session's
// transcript on Claude Code 2.1.347 (row types, offsets and source fields
// only; no message text). The prompt hook journaled the typed dispatch
// phrase with a transcript extent of 3,547 bytes; the host then wrote a
// file-history-snapshot row, a tools-used row and, at byte 3,888, the typed
// user row with promptSource "typed", origin {"kind": "human"}, turnOrigin
// "human" and the raw session id in sessionId. These cases replay that order
// through the installed hooks of the candidate:
//
// V3-1  A grant typed in the live order is recorded once and reaches the
//       installed native PreToolUse hook: launch 21 is refused before the
//       grant and admitted after it, up to 23; launch 24 is refused.
// V3-2  A grant queued during a turn, then delivered after live-shaped tool
//       calls, reminders and request rows, is recorded.
// V3-3  A different direct message delivered before the queued grant: the
//       command refuses with the remedy the kit guide names, and the remedy
//       (the owner types the grant again) records it once.
// V3-4  Re-entry from a fresh session carries the grant and the count, and
//       a higher grant typed in the live order in the re-entered session is
//       recorded there.
// V3-5  The same words typed before the pass opened, then a pending grant
//       whose delivery has not arrived while the host has written other rows
//       after the hook: nothing is recorded. Product 07 says text from before
//       the submission supplies no authority. The suite's "typed grant after
//       the hook" case refuses its older copy only while nothing follows the
//       hook, so a scan that starts before the hook's extent passes it; run
//       this case with PROBE_SOURCE naming a copy carrying plant P4 of
//       delivery-plants.json to see the difference.
//
// Run one case at a time from the order's worktree, for example:
//   node scripts/harness.mjs bounded -- node --test --test-name-pattern '^V3-1 ' docs/evidence/WO-318/ver-003/probe-delivery.mjs
// PROBE_SOURCE names another source tree; it defaults to the repository
// holding this file.
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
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
const grant = (n) => `I authorize ${n} workers for this planning dispatch.`;

// The launchpad of FINAL-001's probe-live-order.mjs: the installed harness
// over the candidate's sources, with the worker-cap stop refusing at 20.
function launchpad(t, session) {
  const parent = realpathSync(mkdtempSync(join(tmpdir(), "wo318-ver003-")));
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
  const fixture = { parent, root, env };
  return Object.assign(fixture, host(fixture, session));
}

// One live-shaped Claude Code session: its transcript, its installed hooks
// and the planner's commands under its session id.
function host(fixture, session) {
  const { parent, root, env } = fixture;
  const sessionEnv = { ...env, CLAUDE_CODE_SESSION_ID: session };
  const transcript = join(parent, `${session}.jsonl`);
  let promptIndex = 0;
  const base = () => ({
    parentUuid: null,
    isSidechain: false,
    uuid: randomUUID(),
    timestamp: new Date().toISOString(),
    userType: "external",
    entrypoint: "cli",
    cwd: root,
    sessionId: session,
    version: "2.1.347",
    gitBranch: "main",
  });
  const append = (row) =>
    appendFileSync(transcript, JSON.stringify(row) + "\n");
  // The rows the live host wrote between the hook's extent and the typed row.
  const between = () => {
    append({
      type: "file-history-snapshot",
      messageId: randomUUID(),
      snapshot: {},
      isSnapshotUpdate: false,
    });
    append({ type: "tools-used", tools: [] });
  };
  const typedRow = (content, promptSource = "typed") =>
    append({
      ...base(),
      promptId: randomUUID(),
      type: "user",
      message: { role: "user", content },
      permissionMode: "auto",
      origin: { kind: "human" },
      promptSource,
      turnOrigin: "human",
      turnPosition: { promptIndex: ++promptIndex, turnIndex: promptIndex },
    });
  const hook = (prompt) => {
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
          permission_mode: "auto",
        }),
      },
    );
    assert.equal(r.status, 0, r.stderr);
  };
  // The live order: the hook reads the transcript, then the host writes.
  const typeLive = (prompt) => {
    hook(prompt);
    between();
    typedRow(prompt);
  };
  const reply = () =>
    append({
      ...base(),
      type: "assistant",
      message: {
        role: "assistant",
        content: [{ type: "text", text: "Working." }],
      },
    });
  // A tool call and its result, as the live host writes them during a turn,
  // with the reminder, request and bookkeeping rows seen in VER-003's session.
  const toolCall = () => {
    const id = "toolu_" + randomUUID().replaceAll("-", "");
    append({
      ...base(),
      type: "assistant",
      message: {
        role: "assistant",
        content: [
          { type: "tool_use", id, name: "Bash", input: { command: "true" } },
        ],
      },
    });
    append({
      ...base(),
      type: "user",
      message: {
        role: "user",
        content: [{ tool_use_id: id, type: "tool_result", content: "ok" }],
      },
      toolUseResult: { stdout: "ok" },
    });
    append({
      ...base(),
      type: "attachment",
      attachment: { type: "silent_turn_reminder" },
    });
    append({
      type: "api-request-blob",
      hash: randomUUID(),
      message: { role: "user", content: [{ type: "text", text: "context" }] },
    });
    append({ type: "data-flow-records", v: 1, records: [] });
    append({ type: "ai-title", title: "fixture" });
  };
  const queue = (operation, content) =>
    append({
      type: "queue-operation",
      operation,
      timestamp: new Date().toISOString(),
      sessionId: session,
      ...(content === undefined ? {} : { content }),
    });
  const run = (script, args) =>
    spawnSync("npm", ["run", script, "--silent", "--", ...args], {
      cwd: root,
      encoding: "utf8",
      env: sessionEnv,
    });
  const accept = (n) => {
    write(root, "docs/intake/grant.txt", grant(n));
    return run("resume", [
      "accept-overrun",
      "subagentCap",
      "--planning",
      "--ceiling",
      String(n),
      "--reason",
      "Review the remaining criteria",
      "--capture",
      "docs/intake/grant.txt",
      "--capture-hash",
      "sha256:" + sha(grant(n)),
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
  const usage = () => {
    const r = spawnSync("node", ["cli/harness.mjs", "usage", session], {
      cwd: root,
      encoding: "utf8",
      env: sessionEnv,
    });
    assert.equal(r.status, 0, r.stderr);
    return JSON.parse(r.stdout).subagents;
  };
  // The installed native PreToolUse hook for an Agent launch.
  const launch = (id) => {
    const r = spawnSync(
      process.execPath,
      [join(root, ".claude/hooks/permissions.mjs")],
      {
        cwd: root,
        env,
        encoding: "utf8",
        input: JSON.stringify({
          cwd: root,
          session_id: session,
          hook_event_name: "PreToolUse",
          tool_name: "Agent",
          tool_use_id: id,
          tool_input: { subagent_type: "dotln-worker", prompt: "Review." },
        }),
      },
    );
    assert.equal(r.status, 0, r.stderr);
    const out = r.stdout.trim() ? JSON.parse(r.stdout) : {};
    const denied = out.hookSpecificOutput?.permissionDecision === "deny";
    return {
      denied,
      reason: denied
        ? String(out.hookSpecificOutput?.permissionDecisionReason ?? "")
            .split("\n")[0]
            .slice(0, 160)
        : undefined,
    };
  };
  const rows = (name = session) =>
    readFileSync(
      join(root, "docs/control/local/harness", sha(name) + ".jsonl"),
      "utf8",
    )
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line));
  return {
    session,
    sessionEnv,
    transcript,
    append,
    between,
    typedRow,
    hook,
    typeLive,
    reply,
    toolCall,
    queue,
    run,
    accept,
    usage,
    launch,
    rows,
  };
}

// A fresh planner session opens the pass in the live order.
function openPass(f, slug = "next") {
  f.typeLive("planning: next pass");
  const started = f.run("plan", ["start", slug]);
  assert.equal(started.status, 0, started.stderr);
  // plan start prunes this fixture's runtime snapshot; reinstall it, as the
  // order's native admission case and FINAL-001's probe do.
  preserveHarnessRuntime(f.root, harnessInstallation());
  f.reply();
}

const acceptances = (rows) =>
  rows.filter((row) => row.type === "DispatchBoundAccepted");
const lastLine = (r) => (r.stderr || r.stdout).trim().split("\n").at(-1);

test("V3-1 a grant typed in the live order reaches the native hook", (t) => {
  const f = launchpad(t, "ver003-planner");
  openPass(f);
  const charged = [];
  for (let i = 1; i <= 20; i++) charged.push(f.launch("use-" + i).denied);
  assert.deepEqual(charged, Array(20).fill(false), "twenty admitted");
  const before = f.launch("use-21-before");
  assert.equal(before.denied, true, "launch 21 refused at cap 20");
  f.typeLive(grant(23));
  const r = f.accept(23);
  const again = f.accept(23);
  const journal = f.rows();
  const observation = journal.findLast(
    (row) =>
      row.typedEvent === "OperatorMessageObserved" &&
      row.digest === sha(grant(23)),
  );
  const after = ["use-21", "use-22", "use-23", "use-24"].map((id) => ({
    id,
    ...f.launch(id),
  }));
  const usage = f.usage();
  const result = {
    case: "V3-1",
    hookObservation: {
      attribution: observation?.attribution,
      routeSource: observation?.routeSource,
      pending: Boolean(observation?.pendingPlanningPrompt),
    },
    before,
    accept: { status: r.status, line: lastLine(r) },
    again: { status: again.status, line: lastLine(again) },
    acceptances: acceptances(journal).length,
    delivery: acceptances(journal)[0]?.delivery,
    after,
    usage: { count: usage.count, cap: usage.cap },
    journalHoldsWords: readFileSync(
      join(f.root, "docs/control/local/harness", sha(f.session) + ".jsonl"),
      "utf8",
    ).includes(grant(23)),
  };
  console.log(JSON.stringify(result));
  assert.equal(observation?.attribution, "unattributed");
  assert.equal(r.status, 0, r.stderr);
  assert.equal(again.status, 0, again.stderr);
  assert.equal(result.acceptances, 1);
  assert.equal(result.delivery, "transcript-user");
  assert.deepEqual(
    after.map((a) => a.denied),
    [false, false, false, true],
  );
  assert.match(after[3].reason, /count 23, cap 23/);
  assert.equal(usage.cap, 23);
  assert.equal(result.journalHoldsWords, false);
});

test("V3-2 a grant queued during a turn is recorded after live-shaped tool calls", (t) => {
  const f = launchpad(t, "ver003-queued");
  openPass(f);
  f.typeLive("Please read the plan.");
  f.toolCall();
  f.queue("enqueue", grant(23));
  f.hook(grant(23));
  const pending = f.accept(23);
  for (let i = 0; i < 3; i++) f.toolCall();
  f.reply();
  f.queue("dequeue");
  f.typedRow(grant(23), "queued");
  const r = f.accept(23);
  const journal = f.rows();
  const result = {
    case: "V3-2",
    pending: { status: pending.status, line: lastLine(pending) },
    accept: { status: r.status, line: lastLine(r) },
    acceptances: acceptances(journal).length,
    delivery: acceptances(journal)[0]?.delivery,
    cap: f.usage().cap,
  };
  console.log(JSON.stringify(result));
  assert.notEqual(pending.status, 0, "nothing delivered yet");
  assert.equal(r.status, 0, r.stderr);
  assert.equal(result.acceptances, 1);
  assert.equal(result.cap, 23);
});

test("V3-3 a direct message delivered first refuses with the guide's remedy, and the remedy records the grant", (t) => {
  const f = launchpad(t, "ver003-direct");
  openPass(f);
  f.typeLive("Please read the plan.");
  f.toolCall();
  f.queue("enqueue", grant(23));
  f.hook(grant(23));
  f.toolCall();
  // A message sent at once (WO-301-D023) reaches the session before the
  // held grant.
  f.typeLive("Stop and summarize.");
  f.queue("dequeue");
  f.typedRow(grant(23), "queued");
  const refused = f.accept(23);
  const refusedAcceptances = acceptances(f.rows()).length;
  const refusedCap = f.usage().cap;
  f.reply();
  // The remedy the kit guide names: the owner types the grant again.
  f.typeLive(grant(23));
  const r = f.accept(23);
  const journal = f.rows();
  const result = {
    case: "V3-3",
    refused: {
      status: refused.status,
      line: lastLine(refused),
      acceptances: refusedAcceptances,
      cap: refusedCap,
    },
    remedy: { status: r.status, line: lastLine(r) },
    acceptances: acceptances(journal).length,
    cap: f.usage().cap,
  };
  console.log(JSON.stringify(result));
  assert.notEqual(refused.status, 0);
  assert.match(refused.stderr, /ask the owner to type the grant/);
  assert.equal(refusedAcceptances, 0);
  assert.equal(refusedCap, 20);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(result.acceptances, 1);
  assert.equal(result.cap, 23);
});

test("V3-4 re-entry carries a live grant and a re-entered session records a higher one", (t) => {
  const f = launchpad(t, "ver003-first");
  openPass(f);
  for (let i = 1; i <= 19; i++) f.launch("use-" + i);
  f.typeLive(grant(23));
  const first = f.accept(23);
  assert.equal(first.status, 0, first.stderr);
  const g = Object.assign({}, f, host(f, "ver003-second"));
  g.typeLive("planning: resume the pass");
  const resumed = g.run("plan", ["start", "next", "--resume"]);
  preserveHarnessRuntime(f.root, harnessInstallation());
  const recovered = g.usage();
  // A grant typed in the detached original session cannot change the cap.
  f.typeLive(grant(24));
  const detached = f.accept(24);
  g.reply();
  g.typeLive(grant(25));
  const higher = g.accept(25);
  const admitted = ["use-20", "use-21", "use-22"].map(
    (id) => g.launch(id).denied,
  );
  const result = {
    case: "V3-4",
    resumed: { status: resumed.status },
    recovered: { count: recovered.count, cap: recovered.cap },
    detached: { status: detached.status, line: lastLine(detached) },
    higher: { status: higher.status, line: lastLine(higher) },
    admitted,
    final: (({ count, cap }) => ({ count, cap }))(g.usage()),
  };
  console.log(JSON.stringify(result));
  assert.equal(resumed.status, 0, resumed.stderr);
  assert.equal(recovered.count, 19);
  assert.equal(recovered.cap, 23);
  assert.notEqual(detached.status, 0);
  assert.equal(higher.status, 0, higher.stderr);
  assert.deepEqual(admitted, [false, false, false]);
  assert.equal(result.final.cap, 25);
  assert.equal(result.final.count, 22);
});

test("V3-5 the same words typed before the pass cannot confirm an undelivered grant", (t) => {
  const f = launchpad(t, "ver003-older");
  // Before the pass: the owner's words reach the transcript in the live
  // order while the session is not yet a planner.
  f.typeLive(grant(23));
  f.reply();
  openPass(f);
  // The grant is submitted again; the hook runs and the host writes its
  // bookkeeping rows, and the delivery has not arrived yet.
  f.hook(grant(23));
  f.between();
  const r = f.accept(23);
  const journal = f.rows();
  const result = {
    case: "V3-5",
    accept: { status: r.status, line: lastLine(r) },
    acceptances: acceptances(journal).length,
    cap: f.usage().cap,
  };
  console.log(JSON.stringify(result));
  assert.notEqual(r.status, 0, "an older copy confirmed an undelivered grant");
  assert.equal(result.acceptances, 0);
  assert.equal(result.cap, 20);
});
