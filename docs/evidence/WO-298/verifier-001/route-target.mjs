// Verifier probe: variations on the target half of criterion 1.
import assert from "node:assert/strict";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import {
  mkdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
const repo = process.argv[2];
const lib = (p) => import(`${repo}/scripts/lib/${p}`);
const { fixture, git, closeOrder, commitInstanceRecords } = await lib(
  "target-worktree-fixture.mjs",
);
const { routeFacts, routeOrder } = await lib("drive-route.mjs");
const { write } = await lib("helpers.mjs");
const { createFixtureRoot } = await lib("temporary-roots.mjs");
const { docPath } = await lib("config.mjs");
const { appendEvent } = await import(
  `${repo}/node_modules/@dotln/kernel/dist/src/index.js`
);
const { WorkerStore } = await import(
  `${repo}/packages/skeleton/dist/src/worker-store.js`
);

const launchpadCommand =
  'npm run worktree -- publish WO-999 --title "<title>" --body-file <contained-reviewed-body-path>';
const targetCommand =
  'npm run worktree -- publish WO-999 --target-worktree --branch <type>/<slug> --title "<title>" --body-file <contained-reviewed-body-path>';
const results = [];
const base = realpathSync(
  createFixtureRoot(join(tmpdir(), "dotln-verify-target-")),
);
try {
  const f = fixture(base);
  f.mapClone();
  f.start();
  write(f.target, "reviewed.txt", "Reviewed target change.\n");
  git(f.target, "add", "reviewed.txt");
  git(f.target, "commit", "-qm", "fix: reviewed target branch");
  closeOrder(f);
  commitInstanceRecords(f, "Passing final review");
  const state = {
    phase: "closed",
    workOrderId: "WO-999",
    repositoryId: "target",
  };
  const events = readFileSync(
    docPath(f.orderRoot, "orders", "WO-999.jsonl"),
    "utf8",
  )
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
  const stopFrom = (root) =>
    routeOrder(state, events, routeFacts(root, state, events)).stop;
  const note = (label, stop) => {
    results.push(`${label}: ${stop.reason}`);
    return stop;
  };
  results.push(
    `target base tip equals the activation commit: ${git(f.clone, "rev-parse", "origin/main") === f.baseCommit}`,
  );

  // T1: neither branch published: two accounts, the launchpad's first.
  const both = note("T1 neither branch published", stopFrom(f.orderRoot));
  assert.equal(both.reason, "awaiting-publish");
  results.push(
    both.next
      .split("\n")
      .map((line) => `    | ${line}`)
      .join("\n"),
  );
  assert.ok(
    both.next.indexOf(launchpadCommand) >= 0 &&
      both.next.indexOf(targetCommand) > both.next.indexOf(launchpadCommand),
  );
  assert.match(both.next.split("\n")[0], /^Launchpad branch wo-999 /u);
  assert.match(both.next.split("\n")[2], /^Target branch wo-999 /u);
  assert.doesNotMatch(both.next, /merge/iu);

  // T2: the launchpad pushed; a full clone whose base moved on unrelated paths.
  git(f.orderRoot, "push", "-qu", "origin", "wo-999");
  const targetOnly = note(
    "T2 launchpad pushed, target log absent, full clone, base ahead of activation",
    stopFrom(f.orderRoot),
  );
  assert.equal(targetOnly.reason, "awaiting-publish");
  assert.ok(
    targetOnly.next.includes(targetCommand) &&
      !targetOnly.next.includes(launchpadCommand),
  );
  // T6: the same from the main checkout and from the target worktree.
  assert.deepEqual(stopFrom(f.main), targetOnly);
  results.push(
    "T6 the main checkout reads the same stop as the order worktree: true",
  );
  results.push(
    `T6b read with the target worktree as root (no caller passes it; resume uses its launchpad): ${stopFrom(f.target).next.split("\n")[0]}`,
  );
  // T5: what one read costs.
  const started = performance.now();
  for (let i = 0; i < 5; i += 1) routeFacts(f.orderRoot, state, events);
  results.push(
    `T5 routeFacts mean over 5 reads: ${Math.round((performance.now() - started) / 5)} ms`,
  );
  // T7: canonical status in a subprocess.
  const json = JSON.parse(f.ok(f.resume(["status", "--json"])));
  results.push(
    `T7 resume status --json route stop: ${json.route.stop?.reason}`,
  );
  assert.equal(json.route.stop?.reason, "awaiting-publish");
  assert.ok(json.route.stop.next.includes(targetCommand));

  const directory = docPath(
    f.main,
    "control",
    "local/target-publications",
    "WO-999",
  );
  // T4: a log that cannot be decoded (a recorded known issue: stays awaiting-merge).
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "events.jsonl"), "not json\n");
  note("T4 undecodable log (known issue)", stopFrom(f.orderRoot));
  rmSync(directory, { recursive: true, force: true });
  // T12: the log's path is a file.
  writeFileSync(directory, "a file\n");
  note("T12 log path is a file", stopFrom(f.orderRoot));
  rmSync(directory, { force: true });
  assert.equal(
    note("T2b log removed again", stopFrom(f.orderRoot)).reason,
    "awaiting-publish",
  );
  // T3: a draft pull request only (a recorded known issue: stays awaiting-merge).
  const store = new WorkerStore(directory);
  const { event } = appendEvent(store.read(), {
    schemaVersion: 1,
    type: "PullRequestOpened",
    occurredAt: Date.parse("2026-11-25T00:00:00.000Z"),
    actorId: "target-publish-host",
    workstreamId: "WO-999",
    correlationId: "WO-999",
    payload: {
      repositoryId: "dotln-fixture/target",
      number: 1,
      headSha: git(f.target, "rev-parse", "HEAD"),
      draft: true,
      branch: "fix/x",
    },
  });
  store.acquire();
  try {
    store.append(event);
  } finally {
    store.release();
  }
  note(
    "T3 only a draft pull request in the log (known issue)",
    stopFrom(f.orderRoot),
  );
} finally {
  rmSync(base, { recursive: true, force: true });
}
console.log(results.join("\n"));
