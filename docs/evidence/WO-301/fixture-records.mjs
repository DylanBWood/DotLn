#!/usr/bin/env node
// Runs a fixture order through an implementation's handoff, a failed
// verification, a repair's handoff, a passing verification and a passing
// final review with the worktree's own commands, each phase ending with a
// record, and keeps one accepted record of each kind beside this file with
// the digest its completion event bound.
//   node docs/evidence/WO-301/fixture-records.mjs
// The fixture root is temporary and removed; the worktree gains only the
// files under docs/evidence/WO-301/records/.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { parseControlEvents } from "../../../scripts/lib/control.mjs";
import { copyFixtureFiles } from "../../../scripts/lib/fixture-inputs.mjs";
import { isolatedGitEnvironment, spawnGit } from "../../../scripts/lib/git.mjs";
import { sha256Bytes } from "../../../scripts/lib/off-ramps.mjs";
import { phaseRecordFixture } from "../../../scripts/lib/phase-result-fixture.mjs";
import {
  createFixtureRoot,
  removeTemporaryPath,
} from "../../../scripts/lib/temporary-roots.mjs";
import { installBeaconFixture } from "../../../scripts/test-beacon-fixture.mjs";

const source = resolve(import.meta.dirname, "../../..");
const kept = join(import.meta.dirname, "records");
const order = "WO-999";
const segment = `docs/control/orders/${order}.jsonl`;
const actorFlags = [
  "--harness",
  "human",
  "--harness-version",
  "not-applicable",
  "--model",
  "human",
  "--effort",
  "unknown",
  "--source",
  "operator-attested",
];

const parent = realpathSync(
  createFixtureRoot(join(tmpdir(), "dotln-fixture-records-")),
);
try {
  const root = join(parent, "repo");
  mkdirSync(root, { recursive: true });
  copyFixtureFiles(
    source,
    root,
    "scripts/test-verification-review.fixture-inputs.json",
  );
  cpSync(join(source, "scripts/lib"), join(root, "scripts/lib"), {
    recursive: true,
  });
  cpSync(join(source, ".gitignore"), join(root, ".gitignore"));
  installBeaconFixture(root);
  const write = (file, bytes) => {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), bytes);
  };
  write(
    `docs/work-orders/${order}-fixture.md`,
    [
      `# ${order} — record fixture`,
      "",
      "**Model:** any.",
      "**Effort:** executor any; verifier any; reviewer any.",
      "**Objective:** exercise a phase's record.",
      "",
      "**Acceptance criteria (all required)**",
      "",
      "1. The fixture records its result.",
      "2. The fixture keeps its record.",
      "",
    ].join("\n"),
  );
  write(
    segment,
    JSON.stringify({
      schemaVersion: 1,
      type: "WorkOrderActivated",
      workOrderId: order,
      recordedAt: "2026-11-29T00:00:00.000Z",
      workOrderPath: `docs/work-orders/${order}-fixture.md`,
      effortDeclarationValidated: true,
    }) + "\n",
  );
  const env = {
    ...Object.fromEntries(
      Object.entries(process.env).filter(
        ([name]) => !/^(?:CLAUDE|CODEX|COPILOT|DOTLN_|GIT_)/u.test(name),
      ),
    ),
    ...isolatedGitEnvironment(parent),
    GIT_AUTHOR_NAME: "fixture",
    GIT_AUTHOR_EMAIL: "fixture@example.invalid",
    GIT_COMMITTER_NAME: "fixture",
    GIT_COMMITTER_EMAIL: "fixture@example.invalid",
    DOTLN_LAUNCHPAD: root,
  };
  for (const args of [
    ["init", "-q", "-b", "main"],
    ["add", "-A"],
    ["commit", "-qm", "fixture"],
    ["checkout", "-qb", "wo-999"],
  ]) {
    const git = spawnGit(args, { cwd: root, env, encoding: "utf8" });
    assert.equal(git.status, 0, git.stderr);
  }
  const resume = join(root, "scripts/resume.mjs");
  const run = (...args) => {
    const result = spawnSync(process.execPath, [resume, ...args], {
      cwd: root,
      env,
      encoding: "utf8",
    });
    assert.equal(result.status, 0, `${args[0]}: ${result.stderr}`);
    return result.stdout;
  };
  // A role writes its record, then runs its completion.
  const complete = (args, choices) => {
    phaseRecordFixture([...args, ...actorFlags], {
      resume,
      choices,
      cwd: root,
      env,
    });
    return run(...args, ...actorFlags);
  };
  complete(["implementation-ready"]);
  run("verify");
  complete(["verification-result", "fail"], {
    regression: true,
    criteria: {
      1: { judgment: "unmet", evidence: ["The fixture lost its result."] },
    },
  });
  run("fix");
  complete(["repair-complete"]);
  run("verify");
  complete(["verification-result", "pass"]);
  run("final-review");
  complete(["final-review-result", "pass"]);

  const events = parseControlEvents(readFileSync(join(root, segment), "utf8"));
  const completions = events.filter((event) => event.resultPath);
  mkdirSync(kept, { recursive: true });
  const lines = [
    "One accepted record of each kind, from the fixture order's lifecycle run by fixture-records.mjs with the worktree's commands.",
    "kind | file kept | completion event | verdict | the event's resultHash | sha256 of the file kept",
  ];
  const kinds = new Set();
  for (const event of completions) {
    const bytes = readFileSync(join(root, event.resultPath));
    const record = JSON.parse(bytes);
    const name = `${record.kind}-${record.id}.json`;
    writeFileSync(join(kept, name), bytes);
    const digest = sha256Bytes(readFileSync(join(kept, name)));
    assert.equal(digest, event.resultHash, `${name}: the digest differs`);
    kinds.add(record.kind);
    lines.push(
      `${record.kind} | records/${name} | ${event.type} | ${record.verdict} | ${event.resultHash} | ${digest}`,
    );
  }
  assert.deepEqual(
    [...kinds].sort(),
    ["final-review", "implementation", "repair", "verification"],
    "a kind has no record",
  );
  writeFileSync(join(kept, "index.txt"), lines.join("\n") + "\n");
  console.log(lines.join("\n"));
} finally {
  removeTemporaryPath(parent, { recursive: true, force: true });
}
