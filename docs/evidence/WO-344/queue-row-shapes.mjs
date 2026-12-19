// Records the rows Claude Code writes when a queued message leaves its queue.
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { stripVTControlCharacters } from "node:util";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "../../../scripts/lib/temporary-roots.mjs";
import {
  ptyBridge,
  starterTrustMenu,
} from "../../../scripts/operator-turn-episode.mjs";

if (process.env.DOTLN_LIVE_HARNESS !== "1")
  throw new Error("this starts a live session; set DOTLN_LIVE_HARNESS=1");

const [scenario = "taken-back", model = "haiku"] = process.argv.slice(2);
const directory = realpathSync(
  createFixtureRoot(join(tmpdir(), "dotln-wo344-queue-rows-")),
);
mkdirSync(join(directory, ".claude/commands"), { recursive: true });
writeFileSync(
  join(directory, "wait.mjs"),
  "setTimeout(() => {}, Number(process.argv[2]) * 1000);\n",
);
writeFileSync(
  join(directory, ".claude/commands/note.md"),
  "Run `node wait.mjs 8` with Bash, then reply with the one word done. $ARGUMENTS\n",
);
writeFileSync(
  join(directory, "log-prompt.mjs"),
  `import { appendFileSync, readFileSync } from "node:fs";
const { hook_event_name, source, prompt = hook_event_name + " " + source } = JSON.parse(readFileSync(0, "utf8"));
appendFileSync("prompts.jsonl", JSON.stringify({ at: new Date(), prompt }) + "\\n");
`,
);
writeFileSync(
  join(directory, ".claude/settings.json"),
  JSON.stringify({
    hooks: Object.fromEntries(
      ["SessionStart", "UserPromptSubmit"].map((event) => [
        event,
        [{ hooks: [{ type: "command", command: "node log-prompt.mjs" }] }],
      ]),
    ),
  }),
);
const sessionId = randomUUID();
const projects = join(homedir(), ".claude/projects");
const env = Object.fromEntries(
  Object.entries(process.env).filter(
    ([name]) => !/^(?:CLAUDE|CODEX_|COPILOT_|DOTLN_|GIT_)/u.test(name),
  ),
);
let child;
let output;
let exited;
let closed;
const launch = (session) => {
  output = "";
  exited = false;
  child = spawn(
    "python3",
    [
      "-u",
      "-c",
      ptyBridge,
      "claude",
      ...[session, sessionId, "--model", model, "--effort", "low"],
      ...["--setting-sources", "project,local", "--strict-mcp-config"],
      ...["--mcp-config", '{"mcpServers":{}}', "--tools", "Bash"],
      ...["--permission-mode", "dontAsk", "--allowedTools"],
      "Bash(node wait.mjs*)",
    ],
    {
      cwd: directory,
      env: { ...env, TERM: "xterm-256color", COLUMNS: "120", LINES: "40" },
    },
  );
  closed = new Promise((done) =>
    child.once("close", () => {
      exited = true;
      done();
    }),
  );
  for (const stream of [child.stdout, child.stderr])
    stream.setEncoding("utf8").on("data", (chunk) => {
      output = (output + chunk).slice(-65536);
    });
  child.stdin.on("error", () => {});
};
launch("--session-id");

const screen = () => stripVTControlCharacters(output).replace(/\s/gu, "");
const rows = () => {
  for (const name of readdirSync(projects)) {
    const file = join(projects, name, `${sessionId}.jsonl`);
    if (existsSync(file))
      return readFileSync(file, "utf8")
        .split("\n")
        .slice(0, -1)
        .map((line) => JSON.parse(line));
  }
  return [];
};
const count = (matches) => rows().filter(matches).length;
const queued = (operation) =>
  count((row) => row.type === "queue-operation" && row.operation === operation);
const toolCall = (row) =>
  row.type === "assistant" &&
  row.message?.content?.some?.((part) => part.type === "tool_use");
const toolResult = (row) =>
  row.type === "user" &&
  row.message?.content?.some?.((part) => part.type === "tool_result");
const until = async (check, label, ms = 90000) => {
  const end = Date.now() + ms;
  while (Date.now() < end && !exited) {
    if (check()) return;
    await delay(100);
  }
  throw new Error(`${label} did not happen`);
};
const type = async (text) => {
  child.stdin.write(text);
  await delay(200);
  child.stdin.write("\r");
};
const words = (content) =>
  typeof content === "string"
    ? content
    : (content ?? [])
        .filter((part) => part.type === "text")
        .map((part) => part.text)
        .join(" ");
let printed = 0;
const print = (label) => {
  console.log(`== ${label}`);
  const all = rows();
  for (const row of all.slice(printed)) {
    const at = row.timestamp?.slice(11, 23);
    if (row.type === "queue-operation") {
      const { type: _type, sessionId: _session, timestamp, ...fields } = row;
      console.log(`${at} queue-operation`, JSON.stringify(fields));
    } else if (row.attachment?.type === "queued_command")
      console.log(`${at} attachment`, JSON.stringify(row.attachment.prompt));
    else if (row.type === "user" && words(row.message?.content))
      console.log(
        `${at} user ${row.promptSource}${row.isMeta ? " meta" : ""}`,
        JSON.stringify(words(row.message.content).slice(0, 200)),
      );
    else if (toolCall(row)) console.log(`${at} tool call`);
    else if (toolResult(row)) console.log(`${at} tool result`);
  }
  printed = all.length;
};

async function takeBack() {
  await type("Alpha fixture note.");
  await until(() => queued("enqueue") === 1, "the first enqueue");
  print("one message queued");
  await delay(500);
  child.stdin.write("\x1b[A");
  await delay(2000);
  print("Up pressed once");
  child.stdin.write("\x15");
  await delay(300);
  await type("Alpha fixture note.");
  await until(() => queued("enqueue") === 2, "the second enqueue");
  await type("Beta fixture note.");
  await until(() => queued("enqueue") === 3, "the third enqueue");
  print("the same words and another message queued");
  await delay(500);
  child.stdin.write("\x1b[A");
  await delay(2000);
  print("Up pressed once");
  await type(" More words.");
  await until(() => queued("enqueue") === 4, "the fourth enqueue");
  print("the draft queued again with words added");
  await delay(500);
  child.stdin.write("\x1b");
  await delay(6000);
  print("Escape pressed while it waits");
}

async function sendNow() {
  await type("Alpha fixture note.");
  await until(() => queued("enqueue") === 1, "the enqueue");
  print("one message queued");
  await delay(500);
  child.stdin.write("\x18\x13");
  await delay(10000);
  print("Ctrl+X Ctrl+S pressed");
}

async function resumeClosed() {
  await type("Alpha fixture note.");
  await until(() => queued("enqueue") === 1, "the enqueue");
  await delay(500);
  child.stdin.end();
  await closed;
  print("one message queued and the terminal closed");
  launch("--resume");
  await until(() => /❯|›/u.test(screen()), "the prompt after the resume");
  await delay(10000);
  print("the session resumed");
  await type("Beta fixture note.");
  await delay(15000);
  print("a new message typed");
}

async function typeBehindCommand() {
  await type("/note Alpha fixture note.");
  await until(() => queued("enqueue") === 1, "the command's enqueue");
  await type("Beta fixture note.");
  await until(() => queued("enqueue") === 2, "the message's enqueue");
  print("a message queued behind a command");
  await delay(500);
  child.stdin.write("\x1b");
  await until(() => count(toolResult) === 2, "the command's tool result");
  await delay(4000);
  print("Escape pressed");
}

async function sendCommand(escape) {
  await type("/note Alpha fixture note.");
  await until(() => queued("enqueue") === 1, "the command's enqueue");
  print("a command queued");
  if (escape) child.stdin.write("\x1b");
  await until(() => queued("dequeue") === 1, "the command's turn");
  await type("Beta fixture note.");
  await delay(1500);
  print("a message typed as the command's turn opens");
  await until(() => queued("remove") === 1, "the message's delivery");
  await delay(3000);
  print("the command's turn ended");
}

try {
  await until(
    () => starterTrustMenu(screen()) || screen().includes("forshortcuts"),
    "the folder question",
  );
  if (starterTrustMenu(screen())) {
    await delay(1000);
    if (/❯(?:\d+\.)?No,exit/u.test(screen())) {
      child.stdin.write("\x1b[B");
      await delay(700);
    }
    output = "";
    child.stdin.write("\r");
  }
  await until(() => /❯|›/u.test(screen()), "the prompt");
  await delay(3000);
  const seconds = scenario === "command" ? 8 : 60;
  await type(
    `Run \`node wait.mjs ${seconds}\` with Bash, then reply with the one word done.`,
  );
  await until(() => count(toolCall) === 1, "the tool call");
  if (scenario === "taken-back") await takeBack();
  else if (scenario === "send-now") await sendNow();
  else if (scenario === "behind-command") await typeBehindCommand();
  else if (scenario === "resumed") await resumeClosed();
  else await sendCommand(scenario === "command-escape");
  console.log("== what the hooks received");
  for (const line of readFileSync(join(directory, "prompts.jsonl"), "utf8")
    .trim()
    .split("\n")) {
    const { at, prompt } = JSON.parse(line);
    console.log(`${at.slice(11, 23)}`, JSON.stringify(prompt));
  }
  console.log(
    "Claude Code",
    rows().find((row) => row.version)?.version,
    "model",
    rows().find((row) => row.type === "assistant")?.message.model,
  );
} catch (error) {
  print("rows so far");
  console.log(screen().slice(-600));
  throw error;
} finally {
  child.stdin.end();
  await closed;
  removeTemporaryPath(directory, { recursive: true, force: true });
}
