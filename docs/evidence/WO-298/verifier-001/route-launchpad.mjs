// Verifier probe: variations on the launchpad half of criterion 1.
import assert from "node:assert/strict";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { realpathSync, rmSync } from "node:fs";
const repo = process.argv[2];
const lib = (p) => import(`${repo}/scripts/lib/${p}`);
const { fixture, git } = await lib("target-worktree-fixture.mjs");
const { routeFacts, routeOrder } = await lib("drive-route.mjs");
const { write } = await lib("helpers.mjs");
const { createFixtureRoot } = await lib("temporary-roots.mjs");
const { driveAccount, stopNeedsAccount } = await lib("drive-account.mjs");
const { driveLoop } = await lib("drive-session.mjs");

const pass = {
  type: "FinalReviewCompleted",
  workOrderId: "WO-999",
  verdict: "pass",
  recordedAt: "2026-11-25T00:00:00.000Z",
};
const order = { phase: "closed", workOrderId: "WO-999" };
const command =
  'npm run worktree -- publish WO-999 --title "<title>" --body-file <contained-reviewed-body-path>';
const results = [];
const note = (label, stop) => {
  results.push(`${label}: ${stop.reason}`);
  return stop;
};
const stopFrom = (root, events = [pass]) =>
  routeOrder(order, events, routeFacts(root, order, events)).stop;
const withFixture = async (run, { commit = true } = {}) => {
  const base = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-verify-route-")),
  );
  try {
    const f = fixture(base);
    git(f.main, "worktree", "add", "-qb", "wo-999", f.orderRoot);
    write(
      f.orderRoot,
      "records/state/orders/WO-999.jsonl",
      `${JSON.stringify(pass)}\n`,
    );
    if (commit) {
      git(f.orderRoot, "add", "-A");
      git(f.orderRoot, "commit", "-qm", "Reviewed launchpad branch");
    }
    return await run(f);
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
};

await withFixture(async (f) => {
  // V1: the answer does not depend on which checkout reads it.
  const fromOrder = note(
    "V1 unpushed, read from the order worktree",
    stopFrom(f.orderRoot),
  );
  const fromMain = note(
    "V1 unpushed, read from the main checkout",
    stopFrom(f.main),
  );
  assert.equal(fromOrder.reason, "awaiting-publish");
  assert.deepEqual(fromMain, fromOrder);
  assert.ok(
    fromOrder.next.includes(command) &&
      /wo-999/u.test(fromOrder.next) &&
      /no record in this clone/u.test(fromOrder.next),
  );
  assert.doesNotMatch(fromOrder.next, /merge/iu);
  // V2a: packed refs with no tracking ref for the branch.
  git(f.main, "pack-refs", "--all");
  assert.equal(
    note("V2a unpushed after pack-refs", stopFrom(f.orderRoot)).reason,
    "awaiting-publish",
  );
  // V13: a drive of the closed order launches nothing and stops with the account.
  let launched = 0;
  const status = () => {
    const route = routeOrder(
      order,
      [pass],
      routeFacts(f.orderRoot, order, [pass]),
    );
    return { phase: "closed", route: { ...route, eventCount: 1 } };
  };
  const result = await driveLoop({
    record: {
      workOrder: "WO-999",
      host: "claude",
      attempts: [],
      incomplete: {},
    },
    status,
    launch: () => {
      launched += 1;
      return {};
    },
  });
  assert.equal(launched, 0);
  assert.equal(
    note("V13 drive of a closed unpublished order", result.stop).reason,
    "awaiting-publish",
  );
  assert.equal(stopNeedsAccount(result.stop), true);
  const account = driveAccount({
    order: "WO-999",
    record: result,
    status: status(),
  });
  results.push(
    `V13 account lines:\n${account.map((line) => `    | ${line}`).join("\n")}`,
  );
  assert.ok(account.join("\n").includes(command));
  assert.doesNotMatch(account.join("\n"), /merge/iu);
  // V4: a ref whose name only starts with the branch's name is not the branch's.
  git(f.orderRoot, "push", "-q", "origin", "wo-999:refs/heads/wo-9991");
  results.push(
    `V4 tracking refs now: ${git(f.main, "for-each-ref", "--format=%(refname)", "refs/remotes/origin").split("\n").join(" ")}`,
  );
  assert.equal(
    note("V4 a longer-named branch pushed", stopFrom(f.orderRoot)).reason,
    "awaiting-publish",
  );
  // V3: a plain push without -u leaves the ref the route reads.
  git(f.orderRoot, "push", "-q", "origin", "wo-999");
  assert.equal(
    note("V3 plain push of the branch", stopFrom(f.orderRoot)).reason,
    "awaiting-merge",
  );
  // V2b: the tracking ref packed.
  git(f.main, "pack-refs", "--all");
  assert.equal(
    note("V2b pushed, ref packed", stopFrom(f.main)).reason,
    "awaiting-merge",
  );
  // V5: the ref at an earlier commit than the tip (a recorded known issue).
  write(f.orderRoot, "later.txt", "later\n");
  git(f.orderRoot, "add", "-A");
  git(f.orderRoot, "commit", "-qm", "A later commit");
  note("V5 ref behind the tip (known issue)", stopFrom(f.orderRoot));
});
// V6: the pass recorded and nothing committed (the tip is origin/main's).
await withFixture(
  (f) => {
    note(
      "V6 pass recorded, nothing committed (design: tip in origin/main)",
      stopFrom(f.orderRoot),
    );
  },
  { commit: false },
);
// V7: origin configured, origin/main tracking ref absent.
await withFixture((f) => {
  git(f.main, "update-ref", "-d", "refs/remotes/origin/main");
  note("V7 origin without an origin/main ref", stopFrom(f.orderRoot));
});
console.log(results.join("\n"));
