// WO-353, FINAL-001: what the emitted PreToolUse hook answers for altered
// publication helpers that the committed cases and VER-001 did not try. Each
// row states the answer the order's criteria 4 and 5 call for: the bare
// command with `allow`, or no changed input.
//
//   A: additions to a launchpad order's publish (redirects, printers, `cd`,
//      spellings of the helper and its flags).
//   B: the session's state and the call's other fields.
//   C: a registered target's publish with no flags at each phase, with the
//      `--confirm-terms` retry once, twice, malformed and misplaced, from
//      main's script and the order worktree's, and the flagged forms.
//
// The script builds the harness suite's fixture with a registered target
// beside it under the system temporary directory, emits the fixture's
// harness and runs the emitted permissions hook on each payload. The payload
// is the order's recorded hook input with one fact changed. It prints one
// block for each row, then the unaltered forms for comparison. It exits 1
// when a row differs from its stated answer. It reads the checkout and
// writes nothing in it.
//
//   node scripts/harness.mjs bounded -- node docs/evidence/WO-353/final-review-hook-answers.mjs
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
const identity = [
  "-c",
  "user.name=Fixture",
  "-c",
  "user.email=fixture@example.invalid",
  "-c",
  "commit.gpgsign=false",
  "-c",
  "maintenance.auto=false",
];
const writable = (path) => {
  const info = lstatSync(path);
  if (info.isSymbolicLink()) return;
  chmodSync(path, info.mode | 0o200 | (info.isDirectory() ? 0o700 : 0));
  if (info.isDirectory())
    for (const name of readdirSync(path)) writable(join(path, name));
};
const commitAll = (cwd, message) => {
  runGit(cwd, ["add", "."], gitOptions);
  runGit(cwd, [...identity, "commit", "-qm", message], gitOptions);
};
const control = {
  workOrder: "WO-999",
  workOrderPath: "docs/work-orders/WO-999-fixture.md",
  phase: "closed",
  latestVerdict: "pass",
};

function fixture() {
  const root = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-wo353-final-")),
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
  write(root, "docs/control/fixture-status.json", json(control));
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
  commitAll(root, "Create fixture");
  emitHarness(root);
  return root;
}

// The WO-221 case's registered target: main checked out beside the order's
// launchpad worktree, a clone with a GitHub origin and its order worktree.
function registerTarget(root) {
  const base = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-wo353-final-target-")),
  );
  write(
    root,
    "dotln.config.json",
    json({
      version: 1,
      classes: { fixture: { checks: [], supports: [] } },
      repositories: {
        target: {
          baseBranch: "main",
          worktreeParent: "../Targets",
          repositoryClass: "fixture",
          authorityProfile: {
            authorityEnvelopeId: "fixture.target",
            allowedEffects: ["repo.read", "repo.write", "repo.push", "pr.open"],
            deniedEffects: [],
            resourceLimits: {},
            requiredEvidence: [],
            expiresAt: Number.MAX_SAFE_INTEGER,
            revocationEventTypes: [],
          },
        },
      },
    }),
  );
  const grants = json([
    {
      grantId: "operator.target-publish",
      version: 1,
      grantedBy: "operator",
      repo: "target",
      effects: ["repo.push", "pr.open"],
      operations: ["repo.push", "pr.open"],
      reason: "Operator grant for the fixture target",
    },
  ]);
  write(root, "packages/skeleton/loadouts/grants.json", grants);
  write(root, "b.md", "Public draft body.\n");
  commitAll(root, "Register the target with its grant");
  runGit(root, ["branch", "main"], gitOptions);
  const mainCheckout = join(base, "main-checkout");
  runGit(root, ["worktree", "add", mainCheckout, "main"], gitOptions);
  const origin = join(base, "target.git");
  runGit(base, ["init", "--bare", "-q", "-b", "main", origin], gitOptions);
  const clone = join(base, "clone");
  runGit(
    base,
    ["-c", "maintenance.auto=false", "clone", "-q", origin, clone],
    gitOptions,
  );
  write(clone, "source.txt", "base\n");
  commitAll(clone, "Target base");
  runGit(clone, ["push", "-q", "origin", "main"], gitOptions);
  const selector = "github.com/dotln-fixture/target";
  runGit(
    clone,
    ["remote", "set-url", "origin", `https://${selector}.git`],
    gitOptions,
  );
  const target = join(base, "Targets", "clone-wo999");
  mkdirSync(join(base, "Targets"));
  runGit(
    clone,
    ["worktree", "add", "-q", "-b", "wo-999", target, "main"],
    gitOptions,
  );
  const baseCommit = runGit(clone, ["rev-parse", "HEAD"], gitOptions);
  const registry = json({
    [target]: {
      target,
      clone,
      branch: "wo-999",
      baseBranch: "main",
      baseCommit,
      repositoryId: "target",
      workOrderId: "WO-999",
      launchpad: root,
      runtimeRoot: root,
      origin: selector,
    },
  });
  write(root, "docs/control/local/target-worktrees.json", registry);
  write(mainCheckout, "docs/control/local/target-worktrees.json", registry);
  write(
    mainCheckout,
    "docs/control/local/repository-clones.json",
    json({ target: clone }),
  );
  return { base, mainCheckout, target };
}

const payload = JSON.parse(
  readFileSync(lib("scripts/fixtures/hook-input/altered-publish.json"), "utf8"),
);
const claude = { ...process.env };
delete claude.COPILOT_PROJECT_DIR;
delete claude.COPILOT_AGENT_SESSION_ID;

let used = 0;
function hook(root, { status, session, command, cwd = root, fields = {} }) {
  write(root, "docs/control/fixture-status.json", json(status));
  const id = `wo353-final-${++used}`;
  write(
    root,
    `docs/control/local/harness/${sha256Hex(id)}.json`,
    json({ role: "reviewer", workOrder: "WO-999", reads: [], ...session }),
  );
  const body = {
    ...payload,
    session_id: id,
    cwd,
    transcript_path: join(root, "transcript.jsonl"),
    tool_input: { ...payload.tool_input, command, ...fields },
  };
  const run = spawnSync(
    process.execPath,
    [join(root, ".claude/hooks/permissions.mjs")],
    {
      cwd: root,
      env: claude,
      input: JSON.stringify(body),
      encoding: "utf8",
      timeout: 60000,
    },
  );
  let out = {};
  try {
    out = JSON.parse(run.stdout || "{}");
  } catch {
    out = {
      unparsed: run.stdout.slice(0, 300),
      stderr: run.stderr.slice(0, 300),
    };
  }
  const specific = out.hookSpecificOutput ?? {};
  return {
    exit: run.status,
    decision: specific.permissionDecision ?? null,
    updated: specific.updatedInput ?? null,
    advice: [
      out.systemMessage,
      specific.additionalContext,
      specific.permissionDecisionReason,
    ]
      .filter(Boolean)
      .join(" | "),
    unparsed: out.unparsed,
    stderr: out.stderr,
  };
}

const root = fixture();
let extra;
let differing = 0;
const shown = (value, places) => {
  let text = typeof value === "string" ? value : JSON.stringify(value);
  for (const [path, label] of places) text = text.replaceAll(path, label);
  return text;
};
try {
  const bare = "node scripts/worktree.mjs publish WO-999";
  const pipe = " 2>&1 | tail -20";
  const places = [[root, "<launchpad>"]];
  const closed = control;
  const row = (group, name, expected, call) => {
    const got = hook(root, call);
    const updated = got.updated?.command ?? null;
    const verdict =
      expected === null
        ? got.decision !== "allow" && updated === null
        : got.decision === "allow" && updated === expected;
    if (!verdict) differing++;
    console.log(
      `${verdict ? "ok  " : "DIFF"} ${group} ${name}\n     command: ${shown(call.command, places)}\n     expected: ${expected === null ? "no updatedInput" : shown(expected, places)}; got decision=${got.decision} updated=${updated === null ? "none" : shown(updated, places)}${got.updated ? ` otherFields=${shown(Object.fromEntries(Object.entries(got.updated).filter(([key]) => key !== "command")), places)}` : ""}\n     advice: ${shown(got.advice, places).slice(0, 420)}${got.unparsed ? `\n     UNPARSED ${got.unparsed} ${got.stderr}` : ""}`,
    );
  };

  // A. The launchpad route's grammar.
  for (const [name, addition, admitted] of [
    ["no spaces around the pipe", " 2>&1|tail -5", true],
    [
      "printer chain with a redirect on the last",
      ' 2>&1 | tail -20 | head -5 > out.txt 2>&1 ; echo "exit $?" ; cut -c1-80 out.txt',
      true,
    ],
    ["stdout to stderr", " 1>&2", true],
    ["closing a descriptor", " >&-", true],
    ["tail -f", " | tail -f", true],
    ["clobber redirect", " >| out.txt", false],
    ["trailing semicolon", " | tail -5;", false],
    ["a variable in a printer argument", " | tail -n $LINES", false],
    ["a tilde redirect target", " | cat > ~/out.txt", false],
    ["a quoted printer name", ' | "tail" -5', false],
    ["an assignment before a printer", " ; LC_ALL=C tail -5", false],
    ["a glob in a printer argument", " ; cat *.txt", false],
    ["a brace group after", " ; { echo done; }", false],
    ["a here-string", " <<< yes", false],
    ["a function definition after", " ; echo() { rm -rf x; }", false],
    ["an exit status other than $?", ' ; echo "$$?"', false],
    [
      "a second publish as a later command",
      ` ; ${bare.replace("999", "998")}`,
      false,
    ],
    ["a printer named with a path", " | /bin/cat", false],
    ["sudo before a printer", " | sudo tail", false],
    ["xargs", " | xargs echo", false],
    ["a line continuation", " \\\n | tail -5", false],
    ["a carriage return", " |\r tail -5", false],
    ["a non-breaking space before the pipe", "\u00a0| tail -5", false],
  ])
    row("A", name, admitted ? bare : null, {
      status: closed,
      command: bare + addition,
    });
  for (const [name, command, expected] of [
    ["time before the helper", `time ${bare}${pipe}`, null],
    ["exec before the helper", `exec ${bare}${pipe}`, null],
    ["a brace group around the helper", `{ ${bare}; }${pipe}`, null],
    ["a subshell around the helper", `( ${bare} )${pipe}`, null],
    ["a negation before the helper", `! ${bare}${pipe}`, null],
    ["a redirect before the helper", `> out.txt ${bare}`, null],
    ["a pipe into the helper", `echo y | ${bare}`, null],
    ["yes piped into the helper", `yes | ${bare}${pipe}`, null],
    ["cd . before", `cd . && ${bare}${pipe}`, bare],
    ["cd ./ before", `cd ./ && ${bare}`, bare],
    ["cd with a semicolon", `cd . ; ${bare}${pipe}`, null],
    ["cd -P . before", `cd -P . && ${bare}`, null],
    ["cd $PWD before", `cd "$PWD" && ${bare}`, null],
    ["cd to a subdirectory and back", `cd scripts/.. && ${bare}${pipe}`, bare],
    ["two cds", `cd . && cd . && ${bare}`, null],
    [
      "an absolute launchpad script, launchpad order",
      `node ${join(root, "scripts/worktree.mjs")} publish WO-999${pipe}`,
      null,
    ],
    [
      "a doubled space inside the helper",
      `node  scripts/worktree.mjs publish WO-999${pipe}`,
      null,
    ],
    [
      "a quoted script",
      `node "scripts/worktree.mjs" publish WO-999${pipe}`,
      null,
    ],
    [
      "./scripts spelling",
      `node ./scripts/worktree.mjs publish WO-999${pipe}`,
      null,
    ],
    [
      "a confirm-terms retry on a launchpad order",
      `${bare} --confirm-terms sha256:${"a".repeat(64)}${pipe}`,
      null,
    ],
    [
      "a third flag pair",
      `${bare} --title T --body-file PR.md --extra x${pipe}`,
      null,
    ],
    ["the same flag twice", `${bare} --title T --title U${pipe}`, null],
    [
      "a title with a dollar",
      `${bare} --title "costs $5" --body-file PR.md${pipe}`,
      null,
    ],
    [
      "a title in single quotes with a dollar",
      `${bare} --title 'costs $5' --body-file PR.md${pipe}`,
      `${bare} --title 'costs $5' --body-file PR.md`,
    ],
  ])
    row("A", name, expected, { status: closed, command });

  // B. State and tool fields on the launchpad route.
  row("B", "a session with no order", null, {
    status: closed,
    session: { workOrder: undefined },
    command: bare + pipe,
  });
  row("B", "an executor's session", bare, {
    status: closed,
    session: { role: "executor" },
    command: bare + pipe,
  });
  row("B", "tool cwd names the root", bare, {
    status: closed,
    command: bare + pipe,
    fields: { cwd: root },
  });
  row("B", "tool cwd names another directory", null, {
    status: closed,
    command: bare + pipe,
    fields: { cwd: tmpdir() },
  });
  row("B", "tool cwd is not text", null, {
    status: closed,
    command: bare + pipe,
    fields: { cwd: 7 },
  });
  row("B", "run_in_background and timeout are kept", bare, {
    status: closed,
    command: bare + pipe,
    fields: { run_in_background: true, timeout: 600000 },
  });
  row("B", "phase final-reviewing", null, {
    status: { ...control, phase: "final-reviewing", latestVerdict: "pass" },
    command: bare + pipe,
  });
  row("B", "status names another order", null, {
    status: { ...control, workOrder: "WO-998" },
    command: bare + pipe,
  });

  // C. The registered target's route.
  extra = registerTarget(root);
  const { mainCheckout, target } = extra;
  places.push(
    [mainCheckout, "<main>"],
    [target, "<target>"],
    [extra.base, "<base>"],
  );
  const targetOrder = (phase, latestVerdict = "pass", more = {}) => ({
    ...control,
    repositoryId: "target",
    phase,
    latestVerdict,
    ...more,
  });
  const digest = `sha256:${"0123456789abcdef".repeat(4)}`;
  const mainHelper = `node ${join(mainCheckout, "scripts/worktree.mjs")} publish WO-999`;
  const flaggedDraft = `${mainHelper} --target-worktree --draft --branch feat/x --title "feat: x" --body-file b.md`;
  const flaggedFinal = `${mainHelper} --target-worktree --branch feat/x --title "feat: x" --body-file b.md`;
  for (const [name, status, command, expected, more] of [
    [
      "control: no flags at closed and pass",
      targetOrder("closed"),
      bare + pipe,
      bare,
    ],
    [
      "no flags at verified (the draft)",
      targetOrder("verified"),
      bare + pipe,
      bare,
    ],
    ["no flags at active", targetOrder("active", null), bare + pipe, null],
    [
      "no flags at ready-to-verify",
      targetOrder("ready-to-verify", null),
      bare + pipe,
      null,
    ],
    [
      "no flags at final-reviewing",
      targetOrder("final-reviewing"),
      bare + pipe,
      null,
    ],
    [
      "no flags at repairing after a failed review",
      targetOrder("repairing", "fail"),
      bare + pipe,
      null,
    ],
    [
      "no flags at closed with a failed verdict",
      targetOrder("closed", "fail"),
      bare + pipe,
      null,
    ],
    [
      "no flags, the order names another repository",
      targetOrder("closed", "pass", { repositoryId: "other" }),
      bare + pipe,
      null,
    ],
    [
      "no flags with the digest retry",
      targetOrder("closed"),
      `${bare} --confirm-terms ${digest}${pipe}`,
      `${bare} --confirm-terms ${digest}`,
    ],
    [
      "no flags with a malformed digest",
      targetOrder("closed"),
      `${bare} --confirm-terms sha256:xyz${pipe}`,
      null,
    ],
    [
      "no flags with the digest twice",
      targetOrder("closed"),
      `${bare} --confirm-terms ${digest} --confirm-terms ${digest}${pipe}`,
      null,
    ],
    [
      "no flags, main's absolute script",
      targetOrder("closed"),
      mainHelper + pipe,
      mainHelper,
    ],
    [
      "no flags, the order worktree's absolute script",
      targetOrder("closed"),
      `node ${join(root, "scripts/worktree.mjs")} publish WO-999${pipe}`,
      null,
    ],
    [
      "no flags, shell standing in the target",
      targetOrder("closed"),
      bare + pipe,
      null,
      { cwd: target },
    ],
    [
      "no flags, another order",
      targetOrder("closed"),
      bare.replace("999", "998") + pipe,
      null,
    ],
    [
      "no flags, a session of another order",
      targetOrder("closed"),
      bare + pipe,
      null,
      { session: { workOrder: "WO-998" } },
    ],
    [
      "no flags, a session with no order",
      targetOrder("closed"),
      bare + pipe,
      bare,
      { session: { workOrder: undefined } },
    ],
    [
      "flagged draft at verified",
      targetOrder("verified"),
      flaggedDraft + pipe,
      flaggedDraft,
    ],
    [
      "flagged draft at closed",
      targetOrder("closed"),
      flaggedDraft + pipe,
      null,
    ],
    [
      "flagged final at verified",
      targetOrder("verified"),
      flaggedFinal + pipe,
      null,
    ],
    [
      "flagged final at closed with the digest retry",
      targetOrder("closed"),
      `${flaggedFinal} --confirm-terms ${digest}${pipe}`,
      `${flaggedFinal} --confirm-terms ${digest}`,
    ],
    [
      "flagged final with the digest in the middle",
      targetOrder("closed"),
      `${mainHelper} --target-worktree --confirm-terms ${digest} --branch feat/x --title "feat: x" --body-file b.md${pipe}`,
      null,
    ],
    [
      "records publish with a title and a body",
      targetOrder("closed"),
      `${bare} --title T --body-file b.md${pipe}`,
      `${bare} --title T --body-file b.md`,
    ],
    [
      "the request-file route",
      targetOrder("closed"),
      `${bare} --target request.json | cat`,
      null,
    ],
    [
      "no flags, && git push after",
      targetOrder("closed"),
      `${bare} && git push`,
      null,
    ],
    [
      "no flags, a commit before",
      targetOrder("closed"),
      `git commit -m x && ${bare}`,
      null,
    ],
  ])
    row("C", name, expected, { status, command, ...(more ?? {}) });
  // The unaltered forms, for what the admission itself says.
  for (const [name, status, command] of [
    ["unaltered no flags at verified", targetOrder("verified"), bare],
    ["unaltered no flags at active", targetOrder("active", null), bare],
    ["unaltered no flags at closed", targetOrder("closed"), bare],
    ["unaltered no flags, launchpad order at closed", control, bare],
    [
      "unaltered npm spelling, no flags",
      targetOrder("closed"),
      "npm run worktree -- publish WO-999",
    ],
    [
      "unaltered digest retry",
      targetOrder("closed"),
      `${bare} --confirm-terms ${digest}`,
    ],
  ]) {
    const got = hook(root, { status, command });
    console.log(
      `info C ${name}\n     command: ${shown(command, places)}\n     decision=${got.decision} updated=${got.updated ? "present" : "none"}\n     advice: ${shown(got.advice, places).slice(0, 420)}`,
    );
  }
  console.log(
    differing
      ? `${differing} rows differ from their stated answers.`
      : "Every row gives its stated answer.",
  );
  if (differing) process.exitCode = 1;
} finally {
  removeTemporaryPath(root, { recursive: true, force: true });
  if (extra) removeTemporaryPath(extra.base, { recursive: true, force: true });
}
