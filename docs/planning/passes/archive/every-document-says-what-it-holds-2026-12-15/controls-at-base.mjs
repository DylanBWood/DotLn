// Runs the controls of WO-353 to WO-358 that need no fixture order, at the commit checked out.
import { spawnSync } from "node:child_process";
import fs, { readFileSync } from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { join, resolve } from "node:path";
import {
  sourceTreeStarts,
  sourceTrees,
} from "../../../../../packages/skeleton/src/source-reading.mjs";
import { commentLabelFindings } from "../../../../../scripts/lib/comment-labels.mjs";
import { validatePhaseResult } from "../../../../../scripts/lib/phase-result.mjs";
import { planningSkeleton } from "../../../../../scripts/lib/planning-document.mjs";
import { parseActor } from "../../../../../scripts/resume.mjs";

const root = resolve(import.meta.dirname, "../../../../..");
const READER = "packages/skeleton/src/loadouts/contributor.ts";
const DEPARTURES = {
  "a source file with no comment at its top": "export const a = 1;\n",
  "an exported function with no comment":
    "// Adds.\n\nexport function add(a, b) {\n  return a + b;\n}\n",
  "a private function with a comment":
    "// Adds.\n\n// It adds.\nfunction add(a, b) {\n  return a + b;\n}\n\n/** Adds. */\nexport const sum = add;\n",
  "two comments in one function":
    "// Adds.\n\n/** Adds. */\nexport function add(a, b) {\n  // The first.\n  const c = a + b;\n  // The second.\n  return c;\n}\n",
  "a comment over two lines":
    "// Adds.\n\n/** Adds the first number\n * to the second. */\nexport const add = (a, b) => a + b;\n",
};

function ran(args) {
  const run = spawnSync(process.execPath, args, {
    cwd: root,
    encoding: "utf8",
  });
  return `${run.status}: ${`${run.stdout}${run.stderr}`.trim().split("\n")[0]}`;
}

function judged(added) {
  const path = "docs/final-reviews/WO-318/FINAL-002.json";
  const record = JSON.parse(readFileSync(join(root, path), "utf8"));
  const { kind, workOrderId, id, verdict, subject, actor, report } = record;
  try {
    validatePhaseResult(
      { ...record, ...added },
      {
        path,
        kind,
        workOrderId,
        id,
        verdict,
        subject,
        actor,
        report,
        evidenceRoot: `docs/evidence/${workOrderId}`,
        exists: () => true,
      },
    );
    return "accepted";
  } catch (error) {
    return error.message.replace(`${path}: `, "refused: ");
  }
}

function actorOf(args) {
  try {
    return JSON.stringify(parseActor("implementation-ready", args));
  } catch (error) {
    return `refused: ${error.message}`;
  }
}

function planted(name, failing) {
  const real = fs[name];
  const before = sourceTreeStarts();
  let calls = 0;
  fs[name] = (...args) => {
    calls += 1;
    if (calls !== failing) return real(...args);
    throw Object.assign(new Error("EBADF: planted"), { code: "EBADF" });
  };
  syncBuiltinESMExports();
  try {
    return `read: ${sourceTrees([{ path: "a.mjs", source: "" }]).length}`;
  } catch (error) {
    return `thrown with code ${error.code} after ${sourceTreeStarts() - before} start`;
  } finally {
    fs[name] = real;
    syncBuiltinESMExports();
  }
}

const role = readFileSync(join(root, READER), "utf8");
const exported = readFileSync(join(root, "scripts/launchpad.mjs"), "utf8");
const rows = [
  ["WO-353 1", ran(["scripts/worktree.mjs", "publish", "WO-999"])],
  ["WO-353 2", ran(["scripts/refute-plan.mjs", "publish"])],
  ["WO-353 2", ran(["scripts/launchpad.mjs", "update", "--publish"])],
  ["WO-353 6", `ends the turn: ${role.includes("then end the turn")}`],
  ["WO-354 1, no publication", judged({})],
  ["WO-354 1, a publication", judged({ publication: {} })],
  ["WO-354 6", `carried: ${exported.includes("15-what-each-document-says")}`],
  ["WO-356 1", judged({ why: "It holds.", duties: [] })],
  [
    "WO-357 3",
    `headings: ${planningSkeleton("fixture", "2026-12-15").match(/^## /gmu)?.length}`,
  ],
  ["WO-358 1", actorOf([])],
  ...Object.entries(DEPARTURES).map(([name, source]) => [
    `WO-355 1, ${name}`,
    `findings: ${commentLabelFindings("scripts/lib/fixture.mjs", source).length}`,
  ]),
  ["WO-355 5, a read that fails", planted("readSync", 1)],
  ["WO-355 5, an answer that fails", planted("writeSync", 3)],
];
for (const [name, result] of rows)
  console.log(`${name} — ${result.slice(0, 160)}`);
