// Verifier probe: which retained refusals the committed pass retires.
import assert from "node:assert/strict";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { realpathSync, rmSync } from "node:fs";
const repo = process.argv[2];
const lib = (p) => import(`${repo}/scripts/lib/${p}`);
const { fixture, git } = await lib("target-worktree-fixture.mjs");
const { routeFacts, routeOrder, refusalWithReason } =
  await lib("drive-route.mjs");
const { write } = await lib("helpers.mjs");
const { createFixtureRoot } = await lib("temporary-roots.mjs");
const pass = {
  type: "FinalReviewCompleted",
  workOrderId: "WO-999",
  verdict: "pass",
  recordedAt: "2026-11-25T00:00:00.000Z",
};
const order = { phase: "closed", workOrderId: "WO-999" };
const base = realpathSync(
  createFixtureRoot(join(tmpdir(), "dotln-verify-refusal-")),
);
try {
  const f = fixture(base);
  git(f.main, "worktree", "add", "-qb", "wo-999", f.orderRoot);
  write(
    f.orderRoot,
    "records/state/orders/WO-999.jsonl",
    `${JSON.stringify(pass)}\n`,
  );
  git(f.orderRoot, "add", "-A");
  git(f.orderRoot, "commit", "-qm", "Reviewed launchpad branch");
  const save = (record) =>
    write(
      f.main,
      "records/state/local/drives/WO-999.json",
      JSON.stringify({ workOrder: "WO-999", factsAt: 1, ...record }),
    );
  const reason = () =>
    routeOrder(order, [pass], routeFacts(f.orderRoot, order, [pass])).stop
      .reason;
  const review = {
    action: "final-review",
    completed: true,
    phaseAfter: "closed",
  };
  const cases = [
    [
      "the final review's own refusal, pass committed",
      { refused: "R", attempts: [{ ...review, refused: "R" }] },
      "awaiting-publish",
    ],
    [
      "the same with the kit's reason kept",
      {
        refused: refusalWithReason("R", "why"),
        refusedReason: "why",
        attempts: [{ ...review, refused: "R", refusedReason: "why" }],
      },
      "awaiting-publish",
    ],
    [
      "a refusal that is not the last attempt's",
      { refused: "Another refusal", attempts: [{ ...review, refused: "R" }] },
      "dispatch-refused",
    ],
    [
      "a refusal of an attempt that did not complete",
      {
        refused: "R",
        attempts: [{ ...review, completed: false, refused: "R" }],
      },
      "dispatch-refused",
    ],
    [
      "a refusal of a release-close attempt",
      {
        refused: "R",
        attempts: [
          {
            action: "release-close",
            completed: false,
            phaseAfter: "closed",
            refused: "R",
          },
        ],
      },
      "dispatch-refused",
    ],
    [
      "a refusal with no attempt recorded",
      { refused: "R", attempts: [] },
      "dispatch-refused",
    ],
    [
      "a refusal stamped at an earlier log (stale)",
      { factsAt: 0, refused: "R", attempts: [] },
      "awaiting-publish",
    ],
  ];
  for (const [label, record, expected] of cases) {
    save(record);
    const got = reason();
    console.log(
      `${got === expected ? "as expected" : `UNEXPECTED (wanted ${expected})`}: ${label}: ${got}`,
    );
  }
} finally {
  rmSync(base, { recursive: true, force: true });
}
