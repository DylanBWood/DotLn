// WO-318 VER-001 variation: ceiling spellings, the guide's short review task, and a
// capture whose bytes differ from the message by a final newline.
import test from "node:test";
// Run from the order's worktree:
//   node scripts/harness.mjs bounded -- node --test docs/evidence/WO-318/ver-001/probe-grant.mjs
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
const { write } = await import(source + "/scripts/lib/helpers.mjs");
const { recordOperatorMessage } = await import(
  source + "/packages/skeleton/dist/src/harness-host.js"
);
const sha = (v) => createHash("sha256").update(v).digest("hex");
test("grant forms", (t) => {
  const parent = realpathSync(mkdtempSync(join(tmpdir(), "wo318-ver-grant-")));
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
    CODEX_THREAD_ID: "ver-g",
  };
  for (const n of [
    "CLAUDE_EFFORT",
    "CLAUDE_SESSION_ID",
    "CLAUDE_CODE_SESSION_ID",
    "COPILOT_AGENT_SESSION_ID",
    "DOTLN_DRIVEN_WORKER",
    "NODE_TEST_CONTEXT",
  ])
    delete env[n];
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
  assert.equal(
    call(["npm", "run", "plan", "--silent", "--", "start", "fixture"]).status,
    0,
  );
  const prompt = (words) => {
    write(
      parent,
      "t.jsonl",
      JSON.stringify({
        type: "user",
        message: { role: "user", content: words },
      }) + "\n",
    );
    recordOperatorMessage(root, {
      session_id: "ver-g",
      hook_event_name: "UserPromptSubmit",
      cwd: root,
      prompt: words,
      transcript_path: join(parent, "t.jsonl"),
    });
  };
  const accept = (ceiling, captureBytes) => {
    write(root, "docs/intake/c.txt", captureBytes);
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
      ceiling,
      "--reason",
      "probe",
      "--capture",
      "docs/intake/c.txt",
      "--capture-hash",
      "sha256:" + sha(captureBytes),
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
  const out = {};
  for (const spelling of ["0", "023", "23.0"]) {
    const w =
      "I authorize " + spelling + " workers for this planning dispatch.";
    prompt(w);
    out["ceiling " + spelling] = accept(spelling, w);
  }
  const w1 = "I authorize 23 workers for this planning dispatch.";
  prompt(w1);
  out["capture with final newline"] = accept("23", w1 + "\n");
  const w2 =
    "I authorize 23 workers for this planning dispatch. Review criteria 1 and 2.";
  prompt(w2);
  out["guide review task"] = accept("23", w2);
  console.log(JSON.stringify(out));
});
