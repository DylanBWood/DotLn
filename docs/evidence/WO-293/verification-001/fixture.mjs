// Verifier probe fixture for WO-293 (VER-001). Mirrors the executor's checkout
// helper so the real lifecycle commands run in an owned temporary checkout.
// Run each probe from the repository root under the bounded wrapper:
// node scripts/harness.mjs bounded -- node docs/evidence/WO-293/verification-001/<probe>.mjs
import assert from "node:assert/strict";
import { execFile, spawnSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
export const W = resolve(import.meta.dirname, "../../../..");
const load = (path) => import(pathToFileURL(join(W, path)).href);
const { fold, parseControlEvents } = await load("scripts/lib/control.mjs");
const { copyFixtureFiles } = await load("scripts/lib/fixture-inputs.mjs");
const { isolatedGitEnvironment, spawnGit } = await load("scripts/lib/git.mjs");
const { sha256Bytes } = await load("scripts/lib/off-ramps.mjs");
const { createFixtureRoot } = await load("scripts/lib/temporary-roots.mjs");
const { installBeaconFixture } = await load("scripts/test-beacon-fixture.mjs");
export { fold, parseControlEvents, sha256Bytes, assert };
export const order = "WO-999";
export const orderPath = `docs/work-orders/${order}-fixture.md`;
export const segment = `docs/control/orders/${order}.jsonl`;
export const capture = "docs/intake/judgment-ceiling.txt";
export const words = "Admit one more failed judgment in this fixture.\n";
export const actor = {
  harness: "human",
  harnessVersion: "not-applicable",
  model: "human",
  effort: "unknown",
  source: "operator-attested",
};
export const actorFlags = [
  "--harness",
  actor.harness,
  "--harness-version",
  actor.harnessVersion,
  "--model",
  actor.model,
  "--effort",
  actor.effort,
  "--source",
  actor.source,
];
export const captureArgs = (reason = "Fixture direction") => [
  "--reason",
  reason,
  "--capture",
  capture,
  "--capture-hash",
  sha256Bytes(words),
  ...actorFlags,
];
export const authority = (
  criteria = ["The fixture records its result."],
  extra = "",
) =>
  [
    "# WO-999 — judgment fixture",
    "",
    "**Model:** any.",
    "**Effort:** executor any; verifier any; reviewer any.",
    "**Objective:** exercise a judgment.",
    extra,
    "",
    "**Acceptance criteria (all required)**",
    "",
    ...criteria.map((text, i) => `${i + 1}. ${text}`),
    "",
  ].join("\n");
const event = (type, fields = {}) => ({
  schemaVersion: 1,
  type,
  workOrderId: order,
  recordedAt: "2026-11-29T00:00:00.000Z",
  ...fields,
});
export const activation = event("WorkOrderActivated", {
  workOrderPath: orderPath,
  effortDeclarationValidated: true,
});
export const ready = event("ImplementationReady", { actor, unmetCriteria: [] });
export function reportPath(id) {
  return `docs/${id.startsWith("VER-") ? "verifications" : "final-reviews"}/${order}/${id}.md`;
}
export function report({ lines, findings = [] }) {
  return [
    "# Fixture judgment",
    "",
    `**Actor attestation:** ${JSON.stringify(actor)}`,
    "",
    "**Process cost:** unknown; cause no-session",
    "",
    ...lines.flatMap((l) => [l, ""]),
    "<!-- dotln-findings:start -->",
    JSON.stringify(findings),
    "<!-- dotln-findings:end -->",
    "",
  ].join("\n");
}
export const simple = (verdict) =>
  report({
    lines: [
      verdict === "pass"
        ? "**Criterion 1:** met. The fixture recorded its result."
        : "**Criterion 1:** unmet. The fixture lost its result.",
    ],
  });
export function legacyHistory(count, { judgments = {} } = {}) {
  const events = [activation, ready];
  for (let n = 1; n <= count; n++) {
    const id = `VER-${String(n).padStart(3, "0")}`;
    const identity = { verificationId: id, reportPath: reportPath(id) };
    events.push(
      event("VerificationRequested", identity),
      event("VerificationCompleted", {
        ...identity,
        verdict: "fail",
        actor,
        reportHash: sha256Bytes(simple("fail")),
        ...(judgments[n]
          ? {
              judgment: judgments[n],
              returned: { criteria: ["1"], findings: [], report: id },
            }
          : {}),
      }),
    );
    if (n < count)
      events.push(
        event("RepairRequested", {
          sourceFindingId: id,
          sourceReportPath: reportPath(id),
        }),
        event("RepairCompleted", { actor, unmetCriteria: [] }),
      );
  }
  return events;
}
const cleanups = [];
export function cleanup() {
  for (const p of cleanups.splice(0))
    rmSync(p, { recursive: true, force: true });
}
export function checkout({
  level,
  history = [activation, ready],
  criteria,
  extraAuthority = "",
} = {}) {
  const parent = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-ver-wo293-")),
  );
  cleanups.push(parent);
  const root = join(parent, "repo");
  mkdirSync(root);
  copyFixtureFiles(
    W,
    root,
    "scripts/test-verification-review.fixture-inputs.json",
  );
  cpSync(join(W, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  cpSync(join(W, ".gitignore"), join(root, ".gitignore"));
  installBeaconFixture(root);
  const write = (file, bytes) => {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), bytes);
  };
  if (level)
    write(
      "dotln.config.json",
      JSON.stringify({ version: 1, stops: { "judgment-bound": level } }) + "\n",
    );
  write(orderPath, authority(criteria, extraAuthority));
  write(
    `docs/evidence/${order}/handoff.md`,
    (criteria ?? [1])
      .map((_, i) => `**Criterion ${i + 1}:** met. Recorded.\n`)
      .join(""),
  );
  write(`docs/evidence/${order}/repro.txt`, "Fixture reproduction.\n");
  write(capture, words);
  for (const item of history)
    if (item.verdict) write(item.reportPath, simple(item.verdict));
  write(segment, history.map((r) => JSON.stringify(r)).join("\n") + "\n");
  const env = {
    ...Object.fromEntries(
      Object.entries(process.env).filter(
        ([n]) => !/^(?:CLAUDE|CODEX|COPILOT|DOTLN_|GIT_)/u.test(n),
      ),
    ),
    ...isolatedGitEnvironment(parent),
    GIT_AUTHOR_NAME: "fixture",
    GIT_AUTHOR_EMAIL: "fixture@example.invalid",
    GIT_COMMITTER_NAME: "fixture",
    GIT_COMMITTER_EMAIL: "fixture@example.invalid",
  };
  for (const args of [
    ["init", "-q", "-b", "main"],
    ["add", "-A"],
    ["commit", "-qm", "fixture"],
    ["checkout", "-qb", "wo-999"],
  ]) {
    const g = spawnGit(args, { cwd: root, env, encoding: "utf8" });
    assert.equal(g.status, 0, g.stderr);
  }
  const run = (args, { cwd = root } = {}) =>
    spawnSync(process.execPath, [join(root, "scripts/resume.mjs"), ...args], {
      cwd,
      env,
      encoding: "utf8",
    });
  const call = (...args) => {
    const r = run(args);
    assert.equal(r.status, 0, `${args[0]}: ${r.stderr}`);
    return r;
  };
  const runAsync = (...args) =>
    new Promise((resolve) =>
      execFile(
        process.execPath,
        [join(root, "scripts/resume.mjs"), ...args],
        { cwd: root, env, encoding: "utf8" },
        (error, stdout, stderr) =>
          resolve({ code: error ? error.code : 0, stdout, stderr }),
      ),
    );
  const events = () =>
    parseControlEvents(readFileSync(join(root, segment), "utf8"));
  const status = () => JSON.parse(call("status", "--json").stdout);
  const judge = (id, verdict, text) => {
    call(id.startsWith("VER-") ? "verify" : "final-review");
    write(reportPath(id), text ?? simple(verdict));
    return run([
      id.startsWith("VER-") ? "verification-result" : "final-review-result",
      verdict,
      ...actorFlags,
    ]);
  };
  const repair = () => {
    call("fix");
    call("repair-complete", ...actorFlags);
  };
  const accept = (ceiling, metric = "failedJudgments") =>
    run([
      "accept-overrun",
      metric,
      "--ceiling",
      String(ceiling),
      ...captureArgs("one more"),
    ]);
  return {
    root,
    env,
    write,
    run,
    call,
    runAsync,
    events,
    status,
    judge,
    repair,
    accept,
  };
}
