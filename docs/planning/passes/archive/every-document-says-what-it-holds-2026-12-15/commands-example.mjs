// Runs the count over a made-up transcript that holds each spelling of a command once.
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const DENIED =
  "Permission for this action was denied by the Claude Code auto mode classifier. Reason: replaced.";
const SCRIPT = "/launchpad/scripts/worktree.mjs";
const CALLS = [
  ["node scripts/worktree.mjs publish WO-999", "replaced"],
  [`node ${SCRIPT} publish WO-999`, "replaced"],
  [`node '${SCRIPT}' publish WO-999`, "replaced"],
  [`DOTLN_LAUNCHPAD=/launchpad node ${SCRIPT} publish WO-999`, "replaced"],
  [
    "node scripts/resume.mjs verification-result pass --model replaced",
    "actor differs from the completion flags; expected: replaced",
  ],
  ["node scripts/worktree.mjs publish WO-999 2>&1 | tail -20", DENIED],
];

function row(type, minute, content, stop) {
  return {
    type,
    timestamp: new Date(Date.UTC(2026, 0, 1, 0, minute)).toISOString(),
    message: { role: type, content, ...(stop && { stop_reason: stop }) },
  };
}

const rows = CALLS.flatMap(([command, content], minute) => {
  const id = `toolu_${minute}`;
  const call = { type: "tool_use", id, name: "Bash", input: { command } };
  const result = { type: "tool_result", tool_use_id: id, content };
  return [
    row("assistant", minute, [call], "tool_use"),
    row("user", minute, [result]),
  ];
});
rows.push(
  row("assistant", 6, [{ type: "text", text: "replaced" }], "end_turn"),
  row("user", 30, "replaced"),
);

const folder = mkdtempSync(join(tmpdir(), "count-hosts-"));
try {
  const lines = rows.map((entry) => `${JSON.stringify(entry)}\n`);
  writeFileSync(join(folder, "session.jsonl"), lines.join(""));
  const count = join(import.meta.dirname, "count-hosts.mjs");
  const run = [count, "--commands", "--from", folder];
  spawnSync(process.execPath, run, { stdio: "inherit" });
} finally {
  rmSync(folder, { recursive: true });
}
