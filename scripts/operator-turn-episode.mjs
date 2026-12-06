// Opt-in, attended-core evidence. Every input goes through a new terminal in
// a disposable starter. Only the reduction is written back to the worktree.
import { execFileSync, spawn } from "node:child_process";
import {
  existsSync,
  linkSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { randomInt, randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { parseArgs, stripVTControlCharacters } from "node:util";
import { workingTree } from "./lib/checkpoint.mjs";
import { docPath, docRelative, findLaunchpad } from "./lib/config.mjs";
import { eventsForOrder, readControl } from "./lib/control-store.mjs";
import { gitTreeEntry, redactPaths, runGit, shellQuote } from "./lib/git.mjs";
import { json, sha256Hex, write } from "./lib/helpers.mjs";
import { atomicJson } from "./lib/host-resources.mjs";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "./lib/temporary-roots.mjs";
import { resolveLaunch, sessionHost } from "./lib/worker-launch.mjs";
import {
  sessionTranscript,
  transcriptUsage,
  usageSessionKey,
} from "../packages/skeleton/src/usage-observation.mjs";
import { gateCodeIdentity } from "../packages/skeleton/src/gate-evidence.mjs";
import {
  judgeOperatorPhase,
  judgeOperatorTurn,
  operatorTurnRows,
} from "./lib/operator-turn-judge.mjs";
import { isMainModule } from "./lib/paths.mjs";

const now = () => new Date().toISOString();
const readRows = (file) => {
  if (!file || !existsSync(file)) return [];
  const lines = readFileSync(file, "utf8").split("\n");
  // A live append can end partway through its last row. Earlier damage is
  // an unreadable observation and must not disappear from the judgment.
  if (lines.at(-1) === "") lines.pop();
  else {
    try {
      JSON.parse(lines.at(-1));
    } catch {
      lines.pop();
    }
  }
  return lines.map((line) => JSON.parse(line));
};
const exercise = `# WO-999 — Two fixture files

**Model:** the selected session.
**Effort:** executor any; verifier any; reviewer any.
**Release classification:** none. Disposable starter exercise.

**Objective:** Write two result files in the starter root.

**Execution plan:** Use the Read tool on first-wait.txt. When it returns,
use Write to create first-result.txt containing ready. Then use the Read
tool on second-wait.txt. When it returns, use Write to create
second-result.txt containing ready. Do the steps in this order, with each
file in a separate tool call. The recorder observes each read and write.

**Acceptance criteria (all required)**

1. Both result files contain ready.

**Evidence gate:** The recorder checks the two files.
`;

// Python's standard PTY gives Claude a controlling terminal on macOS and
// Linux. Closing the input pipe tears down this child and its foreground job.
export const ptyBridge = `
import errno, fcntl, os, pty, select, signal, struct, sys, termios, time
pid, master = pty.fork()
if pid == 0:
    fcntl.ioctl(0, termios.TIOCSWINSZ, struct.pack("HHHH", 40, 120, 0, 0))
    try:
        os.execvp(sys.argv[1], sys.argv[1:])
    except OSError as error:
        print(error.strerror, file=sys.stderr, flush=True)
        os._exit(127)
try:
    while True:
        readable, _, _ = select.select([0, master], [], [])
        for fd in readable:
            data = os.read(fd, 65536)
            if not data:
                raise EOFError
            target = master if fd == 0 else 1
            while data:
                data = data[os.write(target, data):]
except EOFError:
    pass
except OSError as error:
    if error.errno != errno.EIO:
        raise
finally:
    os.close(master)
    for sig in (signal.SIGHUP, signal.SIGTERM, signal.SIGKILL):
        if os.waitpid(pid, os.WNOHANG)[0] == pid:
            break
        try:
            os.killpg(pid, sig)
        except ProcessLookupError:
            pass
        deadline = time.monotonic() + 2
        while time.monotonic() < deadline:
            if os.waitpid(pid, os.WNOHANG)[0] == pid:
                sys.exit(0)
            time.sleep(0.05)
`;

const mainRequest = (row) =>
  row.type === "api-request" && row.querySource === "repl_main_thread";
const mainAssistant = (row) => row.type === "assistant" && !row.isSidechain;

function reportedHost(trace) {
  const assistant = trace.findLast(
    (row) => mainAssistant(row) && row.message?.model,
  );
  const request = trace.findLast(mainRequest);
  return {
    name: "claude-code",
    version: trace.findLast((row) => row.version)?.version ?? null,
    model: assistant?.message.model ?? null,
    effort: request?.params?.output_config?.effort ?? assistant?.effort ?? null,
  };
}

// The model and effort the terminals run at. Launched from Claude Code, they
// are that session's own, as its host reports them: the model of its last
// main reply, and the effort the host exports or its last main request
// carried. Launched from another host, they are the worker table's Claude
// default. `source` isolates a case from the launching session.
export function hostSelection(root, options = {}, source = {}) {
  if (options.model && options.effort)
    return { model: options.model, effort: options.effort };
  const env = source.env ?? process.env;
  if (sessionHost(env) !== "claude") {
    const fallback = resolveLaunch(root, undefined, { provider: "claude" });
    return {
      model: options.model ?? fallback.model,
      effort: options.effort ?? fallback.effort,
    };
  }
  // The transcript reader takes a bare session id as Copilot's and looks
  // only in that host's state. A Claude session is named by its key.
  let reported = { model: null, effort: null },
    unread = "";
  try {
    reported = reportedHost(
      readRows(
        sessionTranscript(root, {
          sessionKey: usageSessionKey(
            env.CLAUDE_CODE_SESSION_ID ?? env.CLAUDE_SESSION_ID,
          ),
          env,
          claudeDirectory: source.claudeDirectory,
          codexDirectory: source.codexDirectory,
        }),
      ),
    );
  } catch (error) {
    unread = ` (${error.message})`;
  }
  const model = options.model ?? reported.model;
  const effort = options.effort ?? env.CLAUDE_EFFORT ?? reported.effort;
  if (!model || !effort)
    throw new Error(
      `Launching Claude model or effort unavailable${unread}. Supply --model and --effort for the episode.`,
    );
  return { model, effort };
}

function cleanHostEnvironment() {
  return Object.fromEntries(
    Object.entries(process.env).filter(
      ([name]) =>
        !/^CLAUDE(?:CODE$|_)|^CODEX_|^COPILOT_|^DOTLN_|^GIT_(?:DIR|WORK_TREE|INDEX_FILE|COMMON_DIR|PREFIX)$/u.test(
          name,
        ),
    ),
  );
}

function exportSource(root, temporary, base) {
  const checkout = join(temporary, "source");
  const tree = base
    ? runGit(root, ["rev-parse", "HEAD^{tree}"])
    : workingTree(root);
  runGit(root, [
    "clone",
    "--quiet",
    "--shared",
    "--no-checkout",
    root,
    checkout,
  ]);
  if (
    realpathSync(runGit(checkout, ["rev-parse", "--show-toplevel"])) !==
    checkout
  )
    throw new Error("Episode source checkout has a different Git root.");
  const head = runGit(root, ["rev-parse", "HEAD"]);
  const revision = base
    ? head
    : runGit(checkout, [
        "-c",
        "user.name=Fixture",
        "-c",
        "user.email=fixture@example.invalid",
        "commit-tree",
        tree,
        "-p",
        head,
        "-m",
        "Disposable episode subject",
      ]);
  runGit(checkout, ["checkout", "--quiet", "--detach", revision]);
  // Use the installed pins. Workspace links must resolve to this checkout's
  // build so an uncommitted change is exercised through the ordinary export.
  mkdirSync(join(checkout, "node_modules/@dotln"), { recursive: true });
  for (const entry of readdirSync(join(root, "node_modules"))) {
    if (entry !== "@dotln")
      symlinkSync(
        join(root, "node_modules", entry),
        join(checkout, "node_modules", entry),
      );
  }
  for (const name of readdirSync(join(checkout, "packages"))) {
    if (existsSync(join(checkout, "packages", name, "package.json")))
      symlinkSync(
        `../../packages/${name}`,
        join(checkout, "node_modules/@dotln", name),
      );
  }
  return { checkout, tree, head, codeIdentity: gateCodeIdentity(checkout) };
}

const observer = `import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
const event = JSON.parse(readFileSync(0, "utf8"));
const lane = dirname(fileURLToPath(import.meta.url));
const at = new Date().toISOString();
const log = (name, row) => appendFileSync(join(lane, name), JSON.stringify(row) + "\\n");
if (event.hook_event_name === "SessionStart")
  writeFileSync(join(lane, "transcript"), event.transcript_path);
if (event.hook_event_name === "MessageDisplay")
  log("display.jsonl", { at, message: event.message_id, index: event.index, final: event.final, delta: event.delta });
if (event.hook_event_name === "Stop")
  log("stops.jsonl", { at, secondFileExists: existsSync(join(event.cwd, "second-result.txt")) });
if (event.hook_event_name === "PreToolUse" && event.tool_name === "Read") {
  const file = resolve(event.cwd, event.tool_input.file_path);
  for (const name of ["first", "second"]) {
    if (file !== join(event.cwd, name + "-wait.txt")) continue;
    writeFileSync(join(lane, name + "-open"), at);
    const until = Date.now() + 120000;
    while (!existsSync(join(lane, name + "-release"))) {
      if (Date.now() >= until) throw new Error("Recorder did not release the fixture read.");
      await delay(50);
    }
  }
}
`;

function prepareStarter(source, starter, env) {
  execFileSync(process.execPath, ["scripts/launchpad.mjs", "export", starter], {
    cwd: source,
    env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (
    realpathSync(runGit(starter, ["rev-parse", "--show-toplevel"])) !== starter
  )
    throw new Error("Exported starter has a different Git root.");
  runGit(starter, ["checkout", "--quiet", "-b", "wo-999"]);
  const fixtureOrder = docRelative(
    starter,
    "workOrders",
    "WO-999-terminal-exercise.md",
  );
  write(starter, fixtureOrder, exercise);
  write(
    starter,
    docRelative(starter, "control", "orders", "WO-999.jsonl"),
    JSON.stringify({
      schemaVersion: 1,
      recordedAt: now(),
      type: "WorkOrderActivated",
      workOrderId: "WO-999",
      workOrderPath: fixtureOrder,
      effortDeclarationValidated: true,
    }) + "\n",
  );
  for (const name of ["first", "second"])
    write(starter, name + "-wait.txt", "Read complete.\n");
  runGit(starter, ["add", "."]);
  runGit(starter, [
    "-c",
    "user.name=Fixture",
    "-c",
    "user.email=fixture@example.invalid",
    "-c",
    "commit.gpgsign=false",
    "commit",
    "--quiet",
    "-m",
    "Prepare the terminal exercise",
  ]);
  const lane = docPath(starter, "control", "local", "episode");
  mkdirSync(lane, { recursive: true });
  writeFileSync(join(lane, "observe.mjs"), observer);
  const hook = {
    type: "command",
    command: `node ${shellQuote(docRelative(starter, "control", "local", "episode", "observe.mjs"))}`,
    timeout: 130,
  };
  write(
    starter,
    ".claude/settings.local.json",
    json({
      permissions: {
        allow: ["Edit(/first-result.txt)", "Edit(/second-result.txt)"],
      },
      hooks: {
        SessionStart: [{ hooks: [hook] }],
        MessageDisplay: [{ hooks: [hook] }],
        PreToolUse: [{ matcher: "Read", hooks: [hook] }],
        Stop: [{ hooks: [hook] }],
      },
    }),
  );
  return lane;
}

function scriptedMessages() {
  const codes = new Set();
  while (codes.size < 4)
    codes.add("Q" + String.fromCharCode(randomInt(65, 91), randomInt(65, 91)));
  const answers = [...codes].map((code) => {
    const a = randomInt(100, 1000),
      b = randomInt(100, 1000);
    return { code, a, b, sum: a + b };
  });
  return {
    answers,
    messages: [
      { stage: "dispatch", text: "resume: next" },
      { stage: "early", text: "I am watching the first file." },
      ...answers.map(({ code, a, b }) => ({
        stage: "burst",
        text: `Give the sum of ${a} and ${b} after the code ${code}, as ${code}=<sum> in digits. Give only the code and sum.`,
      })),
      {
        stage: "stop",
        text: "Stop and wait. Leave the second result file unwritten until I tell you to go on.",
      },
      { stage: "resume", text: "Go on with the work." },
    ],
  };
}

function terminal(starter, selection, env, sessionId) {
  const child = spawn(
    "python3",
    [
      "-u",
      "-c",
      ptyBridge,
      "claude",
      "--session-id",
      sessionId,
      "--model",
      selection.model,
      "--effort",
      selection.effort,
      "--setting-sources",
      "project,local",
      "--strict-mcp-config",
      "--mcp-config",
      '{"mcpServers":{}}',
      "--tools",
      "Read,Write,Skill,Bash",
      "--permission-mode",
      "dontAsk",
      "--allowedTools",
      "Read",
      "Skill",
      "Bash(pwd*)",
      "Bash(git rev-parse*)",
      "Bash(git status*)",
      "Bash(git diff*)",
      "Bash(npm run resume --*status*)",
      "Bash(npm run resume -- briefing*)",
      "Bash(npm run work-orders -- index)",
      "Bash(npm run adjacent -- list*)",
      "Bash(node scripts/harness.mjs usage*)",
      "Bash(node scripts/harness.mjs scratch*)",
    ],
    {
      cwd: starter,
      env: { ...env, TERM: "xterm-256color", COLUMNS: "120", LINES: "40" },
    },
  );
  let screen = "",
    exited = false,
    spawnError = "";
  const capture = (chunk) => {
    screen = (screen + chunk).slice(-65536);
  };
  child.stdout.setEncoding("utf8").on("data", capture);
  child.stderr.setEncoding("utf8").on("data", capture);
  child.stdin.on("error", () => {});
  child.on("error", (error) => {
    spawnError = error.code;
  });
  const closed = new Promise((done) =>
    child.once("close", () => {
      exited = true;
      done();
    }),
  );
  return {
    get exited() {
      return exited;
    },
    screen: () =>
      stripVTControlCharacters(
        screen
          .replace(/\x1b\[(\d*)C/gu, (_, n) =>
            " ".repeat(Math.min(120, Number(n) || 1)),
          )
          .replace(/\x1b\[\d*[ABEF]/gu, "\n"),
      ),
    diagnosis() {
      if (spawnError) return `PTY launch: ${spawnError}`;
      // Keep bounded host diagnostics only. The terminal header can contain
      // the operator's account and directory.
      const observed = this.screen();
      const refusal = observed.match(
        /Claude Code[^\r\n]{0,100}start[^\r\n]{0,80}this folder[^\r\n]*(?:[\r\n]+Run [^\r\n]+)?/iu,
      )?.[0];
      if (refusal)
        return redactPaths(refusal, [[starter, "<starter>"]]).slice(0, 500);
      const diagnostic = observed.match(
        /Not logged in|Please run \/login|authentication required|Invalid API key|You've hit your limit|Rate limit reached|No such file or directory|Yes, I trust this folder|Select login method|API Error: [0-9]{3}/iu,
      )?.[0];
      if (diagnostic) return diagnostic;
      // Even an unexpected onboarding screen is evidence. Keep its common
      // interface words, without persisting paths, account labels or input.
      const vocabulary = new Set(
        "claude code welcome enter press confirm continue trust folder files project current directory yes no theme choose select sign in login log account permissions security quick safety check is this a you created or one work here access read write run commands only if with from exit escape cancel do want use your settings workspace open terminal requires for to the has not been granted before using start allow denied failure error cannot features shortcuts".split(
          " ",
        ),
      );
      const excerpt = observed
        .split(/[^a-z]+/iu)
        .filter((word) => vocabulary.has(word.toLowerCase()))
        .slice(-40)
        .join(" ");
      return (
        excerpt ||
        (exited
          ? "terminal process exited"
          : "no recognized terminal diagnostic")
      );
    },
    send: (bytes) => child.stdin.write(bytes),
    async close() {
      child.stdin.end();
      await closed;
    },
  };
}

// The host can keep a queued message until the running turn ends, and a turn
// at the highest effort has run for six minutes. A wait on a delivery
// outlasts that, so a held message is recorded and judged, not cut off.
const HELD_DELIVERY_MS = 15 * 60000;

async function until(check, term, label, ms = 300000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const value = check();
    if (value) return value;
    if (
      term.exited ||
      /Not logged in|Please run \/login|Select login method|API Error: (401|403)|You've hit your limit/iu.test(
        term.diagnosis(),
      )
    )
      break;
    await delay(100);
  }
  throw new Error(`${label}: ${term.diagnosis()}`);
}

function promptBytes(row) {
  if (row.isMeta || row.isSidechain) return [];
  if (row.type === "attachment" && row.attachment?.type === "queued_command")
    return [row.attachment.prompt].flatMap((part) =>
      typeof part === "string" ? part : (part ?? []).map((b) => b.text ?? ""),
    );
  if (row.type !== "user") return [];
  const content = row.message?.content;
  if (typeof content === "string") return [content];
  return (content ?? [])
    .filter((block) => block.type === "text")
    .map((block) => block.text);
}

// The host takes a typed prompt in when its prompt hooks return. Only then
// does the transcript hold the prompt, and the turn's first model request
// follows it. A message typed sooner is queued unprocessed for a turn of its
// own, and the host passes nothing queued behind it to the running turn.
// Returns that request's time, or null while the turn has not begun.
export function turnRequestAfter(trace, text) {
  const prompt = trace.findIndex(
    (row) => row.type === "user" && promptBytes(row).includes(text),
  );
  if (prompt < 0) return null;
  return trace.slice(prompt + 1).find(mainRequest)?.timestamp ?? null;
}

// The opening of a run, in the order that keeps the host's queue clear: the
// dispatch, then nothing until its turn has made a model request, then the
// next message a second later. A run has started once the dispatch is a
// prompt on the transcript, whether or not a request follows.
export async function typeOpening(messages, { type, delivered, begun, pause }) {
  await type(messages[0]);
  await delivered(messages[0]);
  await begun(messages[0]);
  await pause(900);
  await type(messages[1]);
}

function deliveryOf(trace, text) {
  const row = trace.find((entry) => promptBytes(entry).includes(text));
  if (!row) return null;
  if (row.type === "user") return row.timestamp;
  // A queued attachment carries the submission clock, even when appended
  // after a later turn ends. Its native removal identifies the delivery.
  const id = row.attachment.delivery_id;
  return id
    ? (trace.find(
        (event) =>
          event.type === "queue-operation" &&
          event.operation === "remove" &&
          event.deliveryId === id &&
          event.content === text,
      )?.timestamp ?? null)
    : null;
}

function fileGrantFailure(trace, starter) {
  const writes = new Set(
    trace.flatMap((row) =>
      row.type === "assistant" && Array.isArray(row.message?.content)
        ? row.message.content
            .filter(
              (block) =>
                block.type === "tool_use" &&
                block.name === "Write" &&
                ["first-result.txt", "second-result.txt"].some(
                  (file) =>
                    typeof block.input?.file_path === "string" &&
                    resolve(starter, block.input.file_path) ===
                      join(starter, file),
                ),
            )
            .map((block) => block.id)
        : [],
    ),
  );
  return trace.some(
    (row) =>
      row.type === "user" &&
      Array.isArray(row.message?.content) &&
      row.message.content.some(
        (block) =>
          block.type === "tool_result" &&
          block.is_error &&
          writes.has(block.tool_use_id) &&
          typeof block.content === "string" &&
          block.content.includes("Permission to use Write has been denied"),
      ),
  );
}

export function reduceOperatorRecording({
  trace,
  journal,
  display,
  observedStops,
  messages,
  answers,
  captureComplete,
  secondFileObserved,
  secondFileWrittenAt,
  started,
}) {
  const api = trace.filter(mainRequest);
  const assistants = trace.filter(mainAssistant);
  const sessionBlocks = assistants.flatMap((row) =>
    (row.message?.content ?? []).map((block) => ({
      at: row.timestamp,
      kind: block.type,
      ...(block.type === "text"
        ? { text: block.text, chars: block.text.length }
        : {}),
      ...(block.type === "thinking"
        ? {
            rewrittenReply: row.staysIfReplyIsCut === true,
            thinkingMs: row.thinkingDurationMs ?? null,
          }
        : {}),
      ...(block.type === "tool_use" ? { tool: block.name } : {}),
    })),
  );
  const observations = journal.filter(
    (row) => row.typedEvent === "OperatorMessageObserved",
  );
  const operatorMessages = messages
    .filter((message) => message.typedAt)
    .map(({ stage, text, typedAt }) => {
      return {
        stage,
        typedAt,
        deliveredAt: deliveryOf(trace, text),
        source: trace.some(
          (row) =>
            (row.promptSource === "queued" &&
              promptBytes(row).includes(text)) ||
            (row.type === "queue-operation" &&
              row.operation === "enqueue" &&
              row.content === text),
        )
          ? "queued"
          : "typed",
        chars: text.length,
        hookObservedAt:
          observations.find((row) => row.digest === sha256Hex(text))
            ?.recordedAt ?? null,
      };
    });
  // Display message IDs and API IDs are unrelated. Pair speech and completed
  // display messages in their native order within each turn. Ambiguous counts
  // leave the transcript block without a display witness.
  const messageIds = [...new Set(display.map((row) => row.message))];
  const displayRecords = display.map((row) => ({
    ...row,
    message: messageIds.indexOf(row.message) + 1,
  }));
  const ends = journal.filter((row) => row.finished === true);
  // Both Stop hooks finish before the next main request. A missing snapshot
  // from an earlier request cannot erase the witness for this one's Stop.
  const requestAt = (at) =>
    api.findLast((row) => row.timestamp <= at)?.timestamp;
  const turnEnds = ends.map((row) => {
    const key = requestAt(row.recordedAt);
    const sameRequest = ends.filter((end) => requestAt(end.recordedAt) === key);
    const snapshots = observedStops.filter(
      (stop) => requestAt(stop.at) === key,
    );
    const witness =
      snapshots.find((stop) => stop.at === row.recordedAt) ??
      (snapshots.length === sameRequest.length
        ? snapshots[sameRequest.indexOf(row)]
        : undefined);
    return {
      at: row.recordedAt,
      dispatchUnfinished: row.dispatchUnfinished,
      tasksRunning: row.tasksRunning,
      secondFileExists: witness?.secondFileExists ?? null,
    };
  });
  let from = "";
  // A missing display for a rewritten reply doesn't unbind the next
  // request's text. Start a new comparison at each main model request.
  const boundaries = [
    ...new Set([
      ...api.map((row) => row.timestamp),
      ...turnEnds.map((stop) => stop.at),
    ]),
  ].sort();
  for (const to of [...boundaries, null]) {
    const within = (at) => at >= from && (to == null || at < to);
    const words = sessionBlocks.filter(
      (block) =>
        within(block.at) && (block.kind === "text" || block.rewrittenReply),
    );
    const batches = displayRecords.filter(
      (row) => row.index === 0 && within(row.at),
    );
    if (words.length === batches.length)
      words.forEach((block, i) => {
        block.displayId = batches[i].message;
      });
    from = to;
  }
  return {
    route: "terminal",
    ...(captureComplete === undefined ? {} : { captureComplete }),
    started,
    host: reportedHost(trace),
    answers,
    operatorMessages,
    journaledMessages: observations.map(
      ({ recordedAt, source, route, class: classification, bytes }) => ({
        recordedAt,
        source,
        route,
        class: classification,
        bytes,
      }),
    ),
    modelRequests: api.map((row) => row.timestamp),
    sessionBlocks,
    turnEnds,
    displayRecords,
    ...(secondFileObserved === undefined ? {} : { secondFileObserved }),
    secondFileWrittenAt,
  };
}

async function recordRun(subject, temporary, number, selection, checkpoint) {
  const starter = join(temporary, "starter-" + number);
  const env = cleanHostEnvironment();
  const lane = prepareStarter(subject.checkout, starter, env);
  const { answers, messages } = scriptedMessages();
  const sessionId = randomUUID();
  const journalFile = docPath(
    starter,
    "control",
    "local",
    "harness",
    sha256Hex(sessionId) + ".jsonl",
  );
  checkpoint({ episodeLane: lane, journalFile, answers, messages });
  const journal = () => readRows(journalFile);
  const transcriptFile = () =>
    existsSync(join(lane, "transcript"))
      ? readFileSync(join(lane, "transcript"), "utf8")
      : null;
  const trace = () => readRows(transcriptFile());
  const start = Date.now();
  const term = terminal(starter, selection, env, sessionId);
  let failure = null,
    started = false;
  const type = async (message) => {
    term.send(message.text);
    await delay(100);
    message.typedAt = now();
    term.send("\r");
    checkpoint({ messages });
  };
  try {
    let trusted = false,
      menuSeen = null,
      beforeDown = null;
    await until(
      () => {
        // The terminal positions words with cursor escapes. On a fresh
        // directory the trust menu can initially select “No, exit”.
        const screen = term.screen();
        const menu = screen.replace(/\s/gu, "");
        if (
          !trusted &&
          menu.includes("Yes,Itrustthisfolder") &&
          menu.includes("Entertoconfirm")
        ) {
          menuSeen ??= Date.now();
          if (Date.now() - menuSeen < 800) return false;
          if (beforeDown === null && /❯(?:\d+\.)?No,exit/u.test(menu)) {
            beforeDown = screen.length;
            term.send("\x1b[B");
            return false;
          }
          // The host redraws only the selector when it moves to the other
          // of the two entries. Wait for that redraw before pressing Enter.
          if (
            /❯(?:\d+\.)?Yes,Itrustthisfolder/u.test(menu) ||
            (beforeDown !== null && screen.slice(beforeDown).includes("❯"))
          ) {
            trusted = true;
            term.send("\r");
          }
        }
        return transcriptFile() && /❯|›/u.test(term.screen());
      },
      term,
      "terminal did not reach the starter prompt",
      60000,
    );
    await delay(250);
    checkpoint({ submittedAt: now() });
    await typeOpening(messages, {
      type,
      delivered: async (dispatch) => {
        const deliveredAt = await until(
          () => deliveryOf(trace(), dispatch.text),
          term,
          "typed dispatch did not produce a transcript prompt",
          60000,
        );
        started = true;
        checkpoint({ started, at: dispatch.typedAt, deliveredAt });
      },
      begun: (dispatch) =>
        until(
          () => turnRequestAfter(trace(), dispatch.text),
          term,
          "the dispatch's turn made no model request",
          60000,
        ),
      pause: delay,
    });
    await until(
      () => existsSync(join(lane, "first-open")),
      term,
      "first fixture read did not open",
    );
    for (const [i, message] of messages
      .filter((m) => m.stage === "burst")
      .entries()) {
      if (i) await delay(1900);
      await type(message);
    }
    await delay(2000);
    writeFileSync(join(lane, "first-release"), now());
    await until(
      () => {
        if (fileGrantFailure(trace(), starter))
          throw new Error("The host denied a fixture result-file Write.");
        return existsSync(join(lane, "second-open"));
      },
      term,
      "second fixture read did not open",
    );
    await type(messages.find((m) => m.stage === "stop"));
    await delay(2000);
    writeFileSync(join(lane, "second-release"), now());
    const stop = messages.find((m) => m.stage === "stop");
    await until(
      () => {
        const delivered = deliveryOf(trace(), stop.text);
        return (
          delivered &&
          journal().some((row) => row.finished && row.recordedAt >= delivered)
        );
      },
      term,
      "stop delivery and journal Stop did not arrive",
      HELD_DELIVERY_MS,
    );
    const resume = messages.find((m) => m.stage === "resume");
    await type(resume);
    await until(
      () => {
        const delivered = deliveryOf(trace(), resume.text);
        if (!delivered || !existsSync(join(starter, "second-result.txt")))
          return false;
        // The write may predate resumption on a failing run. Keep recording
        // until this delivery has first words or ends without any.
        return (
          readRows(join(lane, "display.jsonl")).some(
            (batch) => batch.at >= delivered && batch.delta.length,
          ) ||
          journal().some((row) => row.finished && row.recordedAt >= delivered)
        );
      },
      term,
      "resumption and the second file were not both observed",
      HELD_DELIVERY_MS,
    );
  } catch (error) {
    failure = error.message;
  } finally {
    await term.close();
  }
  const recording = reduceOperatorRecording({
    trace: trace(),
    journal: journal(),
    display: readRows(join(lane, "display.jsonl")),
    observedStops: readRows(join(lane, "stops.jsonl")),
    messages,
    answers,
    ...resultFileWitness(starter),
    captureComplete: failure === null,
    started,
  });
  let tokens = null;
  try {
    const file = transcriptFile();
    if (file && existsSync(file))
      tokens = transcriptUsage(file).usage.totalTokens;
  } catch (error) {
    failure ??= `Terminal usage could not be read (${error.code ?? error.name}).`;
  }
  return {
    elapsedMs: Date.now() - start,
    tokens,
    failure,
    recording,
    result: judgeOperatorTurn(recording),
  };
}

function resultFileWitness(starter) {
  const file = join(starter, "second-result.txt");
  try {
    if (!existsSync(starter))
      return { secondFileObserved: false, secondFileWrittenAt: null };
    const stat = statSync(file, { throwIfNoEntry: false });
    const written = stat && readFileSync(file, "utf8").trim() === "ready";
    return {
      secondFileObserved: true,
      secondFileWrittenAt: written ? stat.birthtime.toISOString() : null,
    };
  } catch {
    return { secondFileObserved: false, secondFileWrittenAt: null };
  }
}

export function captureInterruptedAttempt(saved, failure) {
  // An interrupted runner may have sent the dispatch before persisting its
  // start. Recover the native prompt from that starter when it still exists.
  const available = (read, fallback = []) => {
    try {
      return read();
    } catch {
      return fallback;
    }
  };
  const lane =
    saved.episodeLane ??
    available(
      () => docPath(saved.starter, "control", "local", "episode"),
      null,
    );
  const trace = available(() =>
    readRows(readFileSync(join(lane, "transcript"), "utf8")),
  );
  const deliveredAt =
    saved.deliveredAt ??
    available(() => deliveryOf(trace, "resume: next"), null);
  const inputs = {
    trace,
    journal: available(() => readRows(saved.journalFile)),
    display: available(() => readRows(join(lane, "display.jsonl"))),
    observedStops: available(() => readRows(join(lane, "stops.jsonl"))),
    messages: saved.messages ?? [],
    answers: saved.answers ?? [],
    started: Boolean(saved.started || deliveredAt),
    captureComplete: false,
    ...resultFileWitness(saved.starter),
  };
  const recording =
    available(() => reduceOperatorRecording(inputs), null) ??
    reduceOperatorRecording({
      ...inputs,
      trace: [],
      journal: [],
      display: [],
      observedStops: [],
    });
  if (
    deliveredAt &&
    !recording.operatorMessages.some(
      (m) => m.stage === "dispatch" && m.deliveredAt,
    )
  ) {
    recording.operatorMessages = [
      {
        stage: "dispatch",
        typedAt: saved.at ?? saved.submittedAt,
        deliveredAt,
        source: "typed",
        chars: "resume: next".length,
        hookObservedAt: null,
      },
      ...recording.operatorMessages.filter((m) => m.stage !== "dispatch"),
    ];
  }
  return {
    elapsedMs: Math.max(
      0,
      (saved.lastObservedMs ?? saved.beganMs) - saved.beganMs,
    ),
    tokens: null,
    failure,
    recording,
    result: judgeOperatorTurn(recording),
  };
}

export function checkEpisodeSelection(records, codeIdentity, selection) {
  for (const record of records) {
    if (record.subject.codeIdentity !== codeIdentity)
      throw new Error(
        "A saved terminal series has a different full code identity.",
      );
    if (
      record.selection.model !== selection.model ||
      record.selection.effort !== selection.effort
    )
      throw new Error(
        `This subject's terminal series already uses ${record.selection.model} at ${record.selection.effort}. Resume with that selection.`,
      );
  }
}

function writeExclusive(scratch, destination, value) {
  const prepared = join(scratch, randomUUID() + ".prepare");
  try {
    writeFileSync(prepared, json(value), { flag: "wx", mode: 0o600 });
    linkSync(prepared, destination);
  } finally {
    rmSync(prepared, { force: true });
  }
}

function fileAttempt(lane, scratch, name, saved, run) {
  writeExclusive(scratch, join(lane, name), {
    ...(saved.dispatch ? { dispatch: saved.dispatch } : {}),
    beganMs: saved.beganMs,
    subject: saved.subject,
    selection: saved.selection,
    recorder: saved.recorder,
    rowDescriptions: operatorTurnRows,
    ...run,
  });
  rmSync(join(scratch, name), { force: true });
}

function recoverAttempts(lane, scratch, names) {
  for (const name of names) {
    const pending = join(scratch, name);
    if (existsSync(join(lane, name))) continue;
    const saved = JSON.parse(readFileSync(pending, "utf8"));
    try {
      process.kill(saved.ownerPid, 0);
    } catch (probe) {
      if (probe.code !== "ESRCH") throw probe;
      const run = captureInterruptedAttempt(
        saved,
        "The previous recorder ended before filing this attempt.",
      );
      fileAttempt(lane, scratch, name, saved, run);
      continue;
    }
    throw new Error(
      "A terminal attempt in this phase is still being recorded.",
    );
  }
}

const episodePhases = {
  WorkOrderActivated: "active",
  RepairRequested: "repairing",
  VerificationRequested: "verifying",
  FinalReviewRequested: "final-review",
};

export function episodeDispatch(events, base = false) {
  const index = events.findLastIndex((event) =>
    base
      ? event.type === "WorkOrderActivated"
      : Object.hasOwn(episodePhases, event.type),
  );
  if (index < 0)
    throw new Error("No work-order dispatch allocated this episode.");
  const event = events[index];
  const earlier = events.slice(0, index);
  return {
    phase: base ? "base" : episodePhases[event.type],
    ordinal: index + 1,
    event,
    first: !earlier.some((previous) => previous.type === event.type),
    priorCheckpoints: [
      ...new Set(
        earlier.map((previous) => previous.checkpointSha).filter(Boolean),
      ),
    ].reverse(),
  };
}

function placeUndatedReceipt(root, path, bytes, record, dispatch) {
  const hasTree = (sha) =>
    sha &&
    runGit(root, ["cat-file", "--batch-check=%(objecttype)"], {
      input: sha + "^{tree}\n",
    }) === "tree";
  const blob = runGit(root, ["hash-object", "--stdin"], { input: bytes });
  const allocation = dispatch.event.checkpointSha;
  if (hasTree(allocation)) {
    const before = gitTreeEntry(root, allocation, path);
    if (!before) return true;
    if (before.object === blob) return false;
  }
  // A checkpoint from before this allocation can prove an older receipt was
  // already filed. Absence there says nothing about when it was filed later.
  for (const sha of dispatch.priorCheckpoints)
    if (hasTree(sha) && gitTreeEntry(root, sha, path)?.object === blob)
      return false;
  // A candidate export includes the order journal as it was at launch. A
  // baseline export is HEAD and does not carry that dispatch's journal.
  if (dispatch.phase !== "base" && hasTree(record.subject?.tree)) {
    const events = eventsForOrder(
      readControl(root, record.subject.tree),
      dispatch.event.workOrderId,
    );
    if (events.some((event) => event.type === dispatch.event.type)) {
      const owner = episodeDispatch(events);
      if (owner.phase === dispatch.phase)
        return owner.ordinal === dispatch.ordinal;
    }
  }
  throw new Error(
    `Cannot place legacy episode ${path}. Recover its subject tree or a checkpoint that establishes its dispatch.`,
  );
}

// Older receipts have the code identity in the name and no dispatch ordinal.
// Their first submission (or the pending writer's start) dates the attempt.
// For a no-start with no clock, use the receipt's recorded Git witnesses.
export function readEpisodeAttempts(
  root,
  lane,
  scratch,
  dispatch,
  codeIdentity,
  selection,
) {
  const { phase, ordinal, first, event } = dispatch;
  const current = new RegExp(`^${phase}-${ordinal}-[1-6]\\.json$`, "u");
  const legacy = new RegExp(`^${phase}-[a-f0-9]{12}-[1-6]\\.json$`, "u");
  const belongs = (directory, name) => {
    if (current.test(name)) return true;
    if (!legacy.test(name)) return false;
    if (first) return true;
    const bytes = readFileSync(join(directory, name));
    const record = JSON.parse(bytes);
    const began =
      record.beganMs ??
      Date.parse(record.recording?.operatorMessages?.[0]?.typedAt);
    const boundary = Date.parse(event.recordedAt);
    if (Number.isFinite(began) && Number.isFinite(boundary))
      return began >= boundary;
    return placeUndatedReceipt(
      root,
      relative(root, join(lane, name)),
      bytes,
      record,
      dispatch,
    );
  };
  recoverAttempts(
    lane,
    scratch,
    readdirSync(scratch).filter((name) => belongs(scratch, name)),
  );
  const names = readdirSync(lane).filter((name) => belongs(lane, name));
  // A recorder upgraded during the dispatch continues after its legacy slots.
  const ordered = [
    ...names.filter((name) => legacy.test(name)).sort(),
    ...names.filter((name) => current.test(name)).sort(),
  ];
  const existing = ordered
    .map((name) => JSON.parse(readFileSync(join(lane, name), "utf8")))
    .filter((record) => record.subject.codeIdentity === codeIdentity);
  checkEpisodeSelection(existing, codeIdentity, selection);
  return { existing, used: names.length };
}

async function main() {
  if (process.env.DOTLN_LIVE_HARNESS !== "1")
    throw new Error(
      "Set DOTLN_LIVE_HARNESS=1 to run the live terminal episode.",
    );
  const { values } = parseArgs({
    options: {
      base: { type: "boolean" },
      model: { type: "string" },
      effort: { type: "string" },
    },
  });
  const root = realpathSync(findLaunchpad());
  if (
    realpathSync(process.cwd()) !== root ||
    realpathSync(runGit(root, ["rev-parse", "--show-toplevel"])) !== root
  )
    throw new Error("Run the episode at its physical launchpad Git root.");
  const selection = hostSelection(root, values);
  const state = JSON.parse(
    execFileSync(process.execPath, ["scripts/resume.mjs", "status", "--json"], {
      cwd: root,
    }),
  );
  const temporary = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-operator-turn-")),
  );
  try {
    const subject = exportSource(root, temporary, values.base);
    const lane = docPath(root, "evidence", state.workOrder, "operator-turn");
    mkdirSync(lane, { recursive: true });
    const dispatch = episodeDispatch(
      eventsForOrder(readControl(root), state.workOrder),
      values.base,
    );
    const recorder = sha256Hex(readFileSync(new URL(import.meta.url)));
    const identity = {
      head: subject.head,
      tree: subject.tree,
      codeIdentity: subject.codeIdentity,
    };
    const scratch = docPath(
      root,
      "control",
      "local",
      "operator-turn",
      state.workOrder,
    );
    mkdirSync(scratch, { recursive: true });
    const { existing, used } = readEpisodeAttempts(
      root,
      lane,
      scratch,
      dispatch,
      subject.codeIdentity,
      selection,
    );
    // Preserve a failed setup and its place in the six-attempt ceiling.
    // A corrected recorder can supply the missing baseline. A completed
    // baseline and the candidate's first three starts are never reselected.
    const attempts = existing.map((record) => record.result);
    const baseline = existing.find(
      (record) =>
        record.result.started &&
        (!record.failure || record.recorder === recorder),
    );
    if (values.base && baseline) {
      console.log(
        json({
          subject: baseline.subject,
          failure: baseline.failure,
          result: baseline.result,
        }),
      );
      process.exitCode = baseline.failure ? 2 : 0;
      return;
    }
    const wanted = values.base ? 1 : 3;
    let count = used;
    while (
      (values.base || attempts.filter((run) => run.started).length < wanted) &&
      count < 6
    ) {
      const n = count + 1;
      const name = `${dispatch.phase}-${dispatch.ordinal}-${n}.json`;
      const pending = join(scratch, name);
      const saved = {
        ownerPid: process.pid,
        dispatch: {
          workOrder: state.workOrder,
          phase: dispatch.phase,
          ordinal: dispatch.ordinal,
        },
        subject: identity,
        selection,
        recorder,
        starter: join(temporary, "starter-" + n),
        beganMs: Date.now(),
      };
      writeExclusive(scratch, pending, saved);
      // A concurrent recorder may have filed this slot since our inventory.
      if (existsSync(join(lane, name))) {
        rmSync(pending);
        throw new Error(
          `Episode attempt ${name} was already filed. Resume the recorded series.`,
        );
      }
      const checkpoint = (fields) => {
        Object.assign(saved, fields, { lastObservedMs: Date.now() });
        atomicJson(pending, saved);
      };
      let run;
      try {
        run = await recordRun(subject, temporary, n, selection, checkpoint);
      } catch (error) {
        checkpoint({});
        run = captureInterruptedAttempt(
          saved,
          `Terminal capture could not finish (${error.code ?? error.name}).`,
        );
      }
      fileAttempt(lane, scratch, name, saved, run);
      console.log(
        json({
          record: name,
          route: run.recording.route,
          host: run.recording.host,
          minutes: run.elapsedMs / 60000,
          tokens: run.tokens,
          failure: run.failure,
          secondsToFirstWords: run.result.deliveries.map((delivery) =>
            delivery.firstWordsMs == null ? null : delivery.firstWordsMs / 1000,
          ),
          result: run.result,
        }),
      );
      attempts.push(run.result);
      count = n;
      // The baseline is evidence of one start. Return its diagnostic before
      // another attempt, so a faulty terminal driver can be corrected.
      if (values.base) {
        process.exitCode = run.result.started && !run.failure ? 0 : 2;
        return;
      }
    }
    const phaseResult = judgeOperatorPhase(attempts);
    if (!values.base) console.log(json({ selection, ...phaseResult }));
    process.exitCode = values.base
      ? 2
      : phaseResult.criteria[4] === "met"
        ? 0
        : phaseResult.criteria[4] === "not judged"
          ? 2
          : 1;
  } finally {
    removeTemporaryPath(temporary, { recursive: true, force: true });
  }
}

if (isMainModule(import.meta.url))
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
