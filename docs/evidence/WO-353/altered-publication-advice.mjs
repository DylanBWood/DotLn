// WO-353, VER-001: what the emitted PreToolUse hook says about a publication
// helper that it does not run as the kit wrote it. It reproduces two
// follow-ups, and each one has a control that differs from it in one fact.
//
//   WO-353-D014: a redirect written between the helper's own words. The hook
//     correctly withholds the replacement. Its advice, however, ends the
//     command before the order: `node scripts/worktree.mjs publish`.
//     Control: with the same redirect after the order, the call is admitted
//     and the bare command keeps the order.
//   WO-353-D015: a Copilot CLI session (COPILOT_PROJECT_DIR set) puts the
//     order's publish or the dispatched release close inside a pipe. The
//     hook gives no advice. On main (packages/skeleton/src/harness-host.ts
//     at ba18ac451, lines 3352-3408 and 9286-9292), the near-miss advisory
//     told any harness that the shell syntax hid the helper and to run the
//     plain spelling. For the dispatched close it gave both exact spellings.
//     Control: in a Claude Code session the piped publish is admitted, and
//     the piped close is advised with its exact spelling.
//
// The script builds a fixture under the system temporary directory. It uses
// this checkout's built packages and the harness suite's fixture inputs, then
// emits the fixture's harness and runs the emitted permissions hook on each
// payload. The payload is the order's recorded hook input with the command
// replaced. It prints one line for each case. It exits 1 while a follow-up
// stands and 2 when a control fails. It reads the checkout and writes
// nothing in it.
//
//   node scripts/harness.mjs bounded -- node docs/evidence/WO-353/altered-publication-advice.mjs
import { spawnSync } from "node:child_process";
import {
  chmodSync,
  cpSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  symlinkSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

const repo = resolve(import.meta.dirname, "../../..");
const lib = (path) => join(repo, path);
const { createFixtureRoot, excludeFixtureOwnership, removeTemporaryPath } =
  await import(lib("scripts/lib/temporary-roots.mjs"));
const { runGit, shellQuote } = await import(lib("scripts/lib/git.mjs"));
const { write, json, sha256Hex } = await import(lib("scripts/lib/helpers.mjs"));
const { emitHarness } = await import(lib("scripts/lib/harness.mjs"));

const gitOptions = { exec: true, stdio: ["ignore", "pipe", "pipe"] };
const writable = (path) => {
  const info = lstatSync(path);
  if (info.isSymbolicLink()) return;
  chmodSync(path, info.mode | 0o200 | (info.isDirectory() ? 0o700 : 0));
  if (info.isDirectory())
    for (const name of readdirSync(path)) writable(join(path, name));
};

// The harness suite's fixture, with order WO-999 closed on a passing review.
function fixture() {
  const root = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-ver353-advice-")),
  );
  runGit(root, ["init", "-b", "wo-999"], gitOptions);
  excludeFixtureOwnership(root);
  mkdirSync(join(root, "node_modules/@dotln"), { recursive: true });
  for (const name of ["compiler", "skeleton", "kernel"]) {
    cpSync(
      lib(`packages/${name}/dist/src`),
      join(root, `packages/${name}/dist/src`),
      { recursive: true },
    );
    writable(join(root, `packages/${name}/dist`));
    cpSync(
      lib(`packages/${name}/package.json`),
      join(root, `packages/${name}/package.json`),
    );
    symlinkSync(
      `../../packages/${name}`,
      join(root, `node_modules/@dotln/${name}`),
    );
  }
  cpSync(lib("packages/beacons"), join(root, "packages/beacons"), {
    recursive: true,
  });
  writable(join(root, "packages/beacons"));
  symlinkSync(
    "../../packages/beacons",
    join(root, "node_modules/@dotln/beacons"),
  );
  symlinkSync(
    lib("node_modules/typescript"),
    join(root, "node_modules/typescript"),
  );
  write(
    root,
    ".gitignore",
    "node_modules/\n**/dist/\ndocs/control/local/\n.runtime/\n.dotln-owner.json\n",
  );
  write(
    root,
    "CLAUDE.md",
    "# Fixture locked floor\nKeep fixture source isolated.\n",
  );
  write(root, "package.json", json({ private: true }));
  write(
    root,
    "scripts/resume.mjs",
    'import {readFileSync} from "node:fs"; console.log(readFileSync("docs/control/fixture-status.json", "utf8"));\n',
  );
  cpSync(lib("scripts/lib"), join(root, "scripts/lib"), { recursive: true });
  const inputs = JSON.parse(
    readFileSync(lib("scripts/test-harness.fixture-inputs.json"), "utf8"),
  );
  for (const path of inputs.files) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    cpSync(lib(path), join(root, path));
  }
  write(
    root,
    "docs/control/fixture-status.json",
    json({
      workOrder: "WO-999",
      workOrderPath: "docs/work-orders/WO-999-fixture.md",
      phase: "closed",
      latestVerdict: "pass",
    }),
  );
  write(
    root,
    "docs/discovery/environment.json",
    json({
      effortReadbackProbe: {
        harnesses: Object.fromEntries(
          ["codex-cli", "copilot-cli"].map((harness) => [
            harness,
            { versions: [{ classification: "observed", value: "fixture" }] },
          ]),
        ),
      },
    }),
  );
  write(
    root,
    "docs/control/orders/WO-999.jsonl",
    '{"type":"WorkOrderActivated","workOrderId":"WO-999"}\n',
  );
  write(root, "docs/work-orders/WO-999-fixture.md", "# Synthetic work order\n");
  runGit(root, ["add", "."], gitOptions);
  runGit(
    root,
    [
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=fixture@example.invalid",
      "-c",
      "commit.gpgsign=false",
      "-c",
      "maintenance.auto=false",
      "commit",
      "-m",
      "Create fixture",
    ],
    gitOptions,
  );
  emitHarness(root);
  return root;
}

const payload = JSON.parse(
  readFileSync(lib("scripts/fixtures/hook-input/altered-publish.json"), "utf8"),
);
const bare = "node scripts/worktree.mjs publish WO-999";
const sessions = {
  reviewer: { role: "reviewer", workOrder: "WO-999", reads: [] },
  close: {
    role: "release-close",
    workOrder: "WO-999",
    releaseCloseDispatch: { workOrder: "WO-999" },
    reads: [],
  },
};
let used = 0;
const root = fixture();

// One call of the emitted hook in a session of its own: what it returned.
function hook(state, command, harness = {}) {
  const session = `ver353-advice-${++used}`;
  write(
    root,
    `docs/control/local/harness/${sha256Hex(session)}.json`,
    json(sessions[state]),
  );
  const body = {
    ...payload,
    session_id: session,
    cwd: root,
    transcript_path: join(root, "transcript.jsonl"),
    tool_input: { ...payload.tool_input, command },
  };
  const run = spawnSync(
    process.execPath,
    [join(root, ".claude/hooks/permissions.mjs")],
    {
      cwd: root,
      env: { ...claude, ...harness },
      input: JSON.stringify(body),
      encoding: "utf8",
      timeout: 30000,
    },
  );
  const out = JSON.parse(run.stdout || "{}");
  return {
    decision: out.hookSpecificOutput?.permissionDecision ?? null,
    updated: out.hookSpecificOutput?.updatedInput?.command ?? null,
    advice: [out.systemMessage, out.hookSpecificOutput?.additionalContext]
      .filter(Boolean)
      .join("\n"),
  };
}

// A Claude Code session's environment has no Copilot variable in it.
const claude = { ...process.env };
delete claude.COPILOT_PROJECT_DIR;
delete claude.COPILOT_AGENT_SESSION_ID;
const copilot = { COPILOT_PROJECT_DIR: root };
const lines = [];
let standing = 0;
let failed = 0;
const shown = (got) => JSON.stringify(got).replaceAll(root, "<fixture>");
const control = (name, held, what, got) => {
  if (!held) failed++;
  lines.push(
    `${held ? "ok" : "CONTROL FAILED"} ${name}: ${what}; ${shown(got)}`,
  );
};
const report = (name, defect, what, got) => {
  if (defect) standing++;
  lines.push(`${defect ? "FOLLOW-UP" : "ok"} ${name}: ${what}; ${shown(got)}`);
};

try {
  const close = `${shellQuote(process.execPath)} ${shellQuote(join(root, "scripts/release.mjs"))} close WO-999 --publish`;

  // WO-353-D014: the advice for a redirect inside the helper's words.
  let got = hook("reviewer", `${bare} > out.txt`);
  control(
    "D014 control",
    got.decision === "allow" && got.updated === bare,
    "a redirect after the order is admitted and keeps the order",
    got,
  );
  got = hook("reviewer", "node scripts/worktree.mjs publish > out.txt WO-999");
  const advised = got.advice.split("\n").at(-1) ?? "";
  report(
    "D014",
    got.decision !== "allow" &&
      advised.startsWith("node ") &&
      !advised.includes("WO-999"),
    "a redirect between the helper's words is not admitted, and the command the advice names should hold the order",
    got,
  );

  // WO-353-D015: a Copilot session's hidden helper.
  got = hook("reviewer", `${bare} | tail -20`);
  control(
    "D015 control",
    got.decision === "allow" && got.updated === bare,
    "in a Claude Code session a piped publish is admitted as the bare command",
    got,
  );
  got = hook("close", `${close} | cat`);
  control(
    "D015 control",
    got.advice.includes(close),
    "in a Claude Code session a piped close is advised with the exact close",
    got,
  );
  got = hook("reviewer", `${bare} | tail -20`, copilot);
  report(
    "D015",
    !got.advice.includes(bare),
    "in a Copilot session a piped publish should be advised with the bare command; main's near-miss advisory said to run the plain spelling",
    got,
  );
  got = hook("close", `${close} | cat`, copilot);
  report(
    "D015",
    !got.advice.includes(close),
    "in a Copilot session a piped close should be advised with the exact close, as main's near-miss advisory did",
    got,
  );
} finally {
  removeTemporaryPath(root, { recursive: true, force: true });
}
console.log(lines.join("\n"));
console.log(
  failed
    ? `${failed} control${failed === 1 ? "" : "s"} failed; the cases above show nothing.`
    : standing
      ? `${standing} follow-up case${standing === 1 ? "" : "s"} still stand.`
      : "No follow-up case stands.",
);
process.exitCode = failed ? 2 : standing ? 1 : 0;
