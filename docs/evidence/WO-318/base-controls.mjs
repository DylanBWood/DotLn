import { createHash } from "node:crypto";
import {
  symlinkSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
  realpathSync,
  rmSync,
} from "node:fs";
import { join, dirname } from "node:path";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import test from "node:test";
const source = process.cwd();
const digest = (v) => createHash("sha256").update(v).digest("hex");
const session = "planner-fixture",
  key = digest(session);
for (const adapter of ["native", "helper"])
  test("WO-318 planning cap base " + adapter, (t) => {
    const root = realpathSync(
      mkdtempSync(join(import.meta.dirname, "control-")),
    );
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const file = (p) => join(root, p);
    const read = (p) => readFileSync(file(p), "utf8");
    const write = (p, t) => {
      mkdirSync(dirname(file(p)), { recursive: true });
      writeFileSync(file(p), t);
    };
    const json = (p, v) => write(p, JSON.stringify(v) + "\n");
    const env = {
      ...process.env,
      DOTLN_LAUNCHPAD: root,
      DOTLN_WORKER_FIXTURE: "none",
    };
    for (const name of [
      "CODEX_THREAD_ID",
      "DOTLN_DRIVEN_WORKER",
      "NODE_TEST_CONTEXT",
      "CLAUDE_CODE_SESSION_ID",
      "CLAUDE_SESSION_ID",
      "COPILOT_AGENT_SESSION_ID",
    ])
      delete env[name];
    const run = (args, extra = {}) =>
      spawnSync(args[0], args.slice(1), {
        cwd: root,
        env,
        encoding: "utf8",
        ...extra,
      });
    const ok = (...args) => {
      const r = run(args);
      assert.equal(r.status, 0, r.stderr + r.stdout);
      return r.stdout.trim();
    };
    const git = (...args) => ok("git", ...args);
    for (const p of [
      "scripts",
      "packages/beacons",
      "packages/skeleton/src",
      ...["compiler", "kernel", "skeleton", "browser-evidence", "console"].map(
        (n) => "packages/" + n + "/dist",
      ),
      "packages/skeleton/package.json",
      "package.json",
      ".claude/hooks",
      ".claude/harness-manifest.json",
      ".runtime/harness",
    ])
      cpSync(join(source, p), file(p), { recursive: true });
    mkdirSync(file("node_modules/@dotln"), { recursive: true });
    for (const name of [
      "beacons",
      "compiler",
      "kernel",
      "skeleton",
      "browser-evidence",
      "console",
    ]) {
      const pack = "packages/" + name + "/package.json";
      cpSync(join(source, pack), file(pack));
      symlinkSync(
        "../../packages/" + name,
        file("node_modules/" + JSON.parse(read(pack)).name),
      );
    }
    const fake = "scripts/lib/review-worker-fake.mjs";
    const original = read(fake);
    const counted = original.replace(
      "dispatch(request, now) {",
      'dispatch(request, now) {\n      appendFileSync("fixture-calls", "call\\n");',
    );
    assert.notEqual(original, counted);
    write(fake, counted);
    write(
      ".gitignore",
      "node_modules/\nscripts/\npackages/\n.claude/\n.runtime/\ndocs/control/local/\nfixture-calls\n",
    );
    json("dotln.config.json", {
      version: 1,
      stops: { "worker-cap": "refuse" },
    });
    json("docs/control/budgets.json", { subagentCap: 20 });
    git("init", "-q", "-b", "main");
    const commit = () => {
      git("add", "-A");
      git(
        "-c",
        "user.name=Fixture",
        "-c",
        "user.email=fixture@example.invalid",
        "-c",
        "commit.gpgsign=false",
        "commit",
        "-qm",
        "fixture",
      );
    };
    commit();
    const branch = "planning/2030-01-02-fixture";
    git("switch", "-qc", branch);
    write(
      "docs/planning/fixture-pass.md",
      "# Fixture pass\n\nReview the plan.\n",
    );
    commit();
    const lane = "docs/control/local/harness/" + key;
    ok("node", "scripts/harness.mjs", "begin", session, "planner");
    const journal = JSON.parse(read(lane + ".json"));
    assert.equal(journal.boundDispatch.role, "planner");
    assert.equal(journal.boundDispatch.workOrder, null);
    const { startedAt, phaseBoundary } = journal.boundDispatch;
    const accepted = {
      type: "DispatchBoundAccepted",
      phase: "planner",
      metric: "subagentCap",
      ceiling: 23,
      branch,
      phaseBoundary,
      startedAt,
    };
    Object.assign(journal.boundDispatch, { branch, events: [accepted] });
    json(lane + ".json", journal);
    write(
      lane + ".jsonl",
      read(lane + ".jsonl") + JSON.stringify(accepted) + "\n",
    );
    const counter = JSON.parse(read(lane + ".subagents.json"));
    counter.direct = Array.from({ length: 19 }, (_, i) => ({
      invocation: digest("use-" + i),
      childrenBefore: 0,
    }));
    counter.retasks = [{ invocation: digest("task-20") }];
    json(lane + ".subagents.json", counter);
    const before = JSON.parse(
      ok("node", "scripts/harness.mjs", "usage", session),
    ).subagents;
    assert.equal(before.count, 20);
    const request = {
      session_id: session,
      hook_event_name: "PreToolUse",
      tool_use_id: "use-21",
      tool_name: "Agent",
      tool_input: { subagent_type: "dotln-worker", prompt: "Review." },
    };
    const command =
      adapter === "native"
        ? ["node", ".claude/hooks/permissions.mjs"]
        : [
            "npm",
            "run",
            "worker",
            "--",
            "review",
            "--kind",
            "criteria",
            "--host",
            "codex",
            "--subject",
            "planning",
          ];
    const result = run(
      command,
      adapter === "native"
        ? { input: JSON.stringify({ cwd: root, ...request }) }
        : { env: { ...env, CODEX_THREAD_ID: session } },
    );
    const calls = existsSync(file("fixture-calls"))
      ? read("fixture-calls").trim().split("\n").length
      : 0;
    const trace = {
      adapter,
      branch,
      accepted,
      budgetDigest: digest(read("docs/control/budgets.json")),
      before,
      command: command.join(" "),
      ...(adapter === "native" ? { request } : { calls }),
      exit: result.status,
      stdout: result.stdout.trim(),
      stderr: result.stderr.trim(),
      after: JSON.parse(ok("node", "scripts/harness.mjs", "usage", session))
        .subagents,
    };
    console.log(JSON.stringify(trace, null, 2));
    assert.match(
      result.stdout + result.stderr,
      /DOTLN_SUBAGENT_CAP_REFUSED: count 20, cap 20;/,
    );
    assert.equal(calls, 0);
    assert.equal(trace.after.count, 20);
    writeFileSync(
      join(import.meta.dirname, adapter + ".json"),
      JSON.stringify(trace, null, 2) + "\n",
    );
  });
