# WO-291 — VER-001 probes

The verifier's own probes for [VER-001](../../verifications/WO-291/VER-001.md), run on 2026-12-01 UTC against branch `wo-291` at `46c291445` with the order's uncommitted change, code identity `66ce74fff4bbbc0ede1441c5ab6a914d66cdf2d5079a7719bcc186708f25cdd1`. Each probe ran alone under `node scripts/harness.mjs bounded -- node --test`. The probe files stood in session scratch and imported the worktree's modules by absolute path, written here as `<worktree>`. Fixture paths are written as `<fixture>`. Git on the host is 2.55.0.

## The order's own cases, run again

| Selection in `scripts/test-target-worktree-start.mjs` | Result |
| --- | --- |
| `target start base and activation when` (eleven scenarios, the six rows of criterion 1 among them) | 11 pass |
| the two incomplete-cache cases, the direct activation, the start plan and the interrupted retry | 5 pass |

| Other named case | Result |
| --- | --- |
| `a changed judged order names the first changed line and the amendment routes` in `scripts/test-plan-refutation.mjs --fixtures-only` | pass |
| `a derived target heading is final as filed and the compiled base is pinned` in `scripts/test-derived-orders.mjs` | pass |
| `target release preparation keeps its filed heading and reports that outcome` in `scripts/test-release-preparation.mjs` | pass |

## Planted-fault controls

The controls ran in a scratch copy of `scripts/` beside links to the worktree's packages and modules, so the fixture copied the faulted source. The three scenarios passed in the unedited copy first. The worktree's files were not edited, and the copy was restored and compared byte for byte afterwards.

| Fault planted in the copy | Scenario | Result |
| --- | --- | --- |
| `resolveTargetStartBase` ignores a declared commit | explicit pin (criterion 1, row 5) | fails: `HEAD` is the fetched tip, not the pin |
| the advisory prints whenever a base was resolved | remote advanced (criterion 3, row 3) | fails: one advisory where none is expected |
| the start runs the clone's own `git fetch origin <branch>` | clone hooks and upload program (criterion 1, row 6) | fails: `HEAD` is the cached commit, because the clone's upload program ran in place of the transfer |

## Start probes

`probe-start.test.mjs`, with what each printed:

| Probe | Input the order's fixtures held constant | Observed |
| --- | --- | --- |
| A pinned | the clone's `core.hooksPath` holds a `post-checkout` hook | exit 0, `HEAD` is the pin, the hook did not run |
| A unpinned | the same hook | exit 0, the hook did not run |
| B | the clone already holds origin's tip | `HEAD` and the activation are the tip, no advisory |
| C | origin no longer has the base branch | exit 0, one advisory, `HEAD` is the cached remote-tracking commit |
| D | only origin has the base branch | exit 0, `HEAD` is origin's tip, no advisory, no remote-tracking ref created |
| E | neither origin nor the clone has the base branch | exit 1 naming `refs/remotes/origin/absent` and the retry, no pending start, no worktree, no event |
| G | origin rewound behind the cached tip | `HEAD` and the activation are origin's rewound tip, no advisory |
| I | `remote.origin.url` is an `ext::` helper that leaves a marker | exit 0, the helper did not run, one advisory, `HEAD` is the cached commit |
| O | twelve spellings of the line | the id alone and the id with a 40- or 64-hex commit parse; a dangling `@`, a missing space, upper-case hex, 41 hex digits, a short commit, a trailing word and an empty value are refused |

Probe C's advisory read: `Advisory: could not fetch origin/delivery for repository target. Starting from refs/remotes/origin/delivery at <commit> (2026-11-30T21:00:40-05:00).` Probe I printed one advisory as well, and the start has the one advisory form in `scripts/worktree.mjs`, so the line does not tell an unsupported address from a missing branch.

As first run, this file held one more case, which stopped on the probe script’s own error before it reached the kit. It ran again as the withdrawal probe below and is left out of this listing. The board probes likewise ran again after their temporary root was given its physical path.

```js
import test from "node:test";
import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
const R = "<worktree>";
const { git, withFixture } = await import(
  `${R}/scripts/lib/target-worktree-fixture.mjs`
);
const { write } = await import(`${R}/scripts/lib/helpers.mjs`);
const { eventsForOrder, readControl } = await import(
  `${R}/scripts/lib/control-store.mjs`
);
const { readTargetStart, targetRegistryPath } = await import(
  `${R}/scripts/lib/target-worktrees.mjs`
);
const { parseRepositoryDeclaration } = await import(
  `${R}/scripts/lib/work-order-repository.mjs`
);

const unpin = (f) =>
  write(
    f.main,
    f.order,
    readFileSync(join(f.main, f.order), "utf8").replace(
      ` @ ${f.baseCommit}`,
      "",
    ),
  );
const file = (f, subject = "File order") => {
  git(f.main, "add", "-A");
  git(f.main, "commit", "-qm", subject);
  git(f.main, "push", "-q", "origin", "main");
};
const advisories = (run) =>
  (run.stdout + run.stderr)
    .split("\n")
    .filter((line) => /advisory.*fetch/iu.test(line));
const activation = (f) =>
  eventsForOrder(readControl(f.orderRoot), "WO-999").find(
    (e) => e.type === "WorkOrderActivated",
  );
const startRun = (f, env = {}) =>
  f.call(f.main, f.main, "worktree", ["start", "WO-999", f.order], env);
const report = (label, value) =>
  console.log(`PROBE ${label}: ${JSON.stringify(value)}`);

for (const form of ["pinned", "unpinned"])
  test(`A: ${form} start and the clone's post-checkout hook`, () =>
    withFixture((f) => {
      const hooks = join(f.base, "hooks");
      const marker = join(f.base, "post-checkout-ran");
      mkdirSync(hooks);
      writeFileSync(
        join(hooks, "post-checkout"),
        `#!/bin/sh\ntouch "${marker}"\n`,
        { mode: 0o700 },
      );
      git(f.clone, "config", "core.hooksPath", hooks);
      if (form === "unpinned") {
        unpin(f);
        file(f);
      }
      f.mapClone();
      const run = startRun(f);
      report(`A ${form}`, {
        status: run.status,
        hookRan: existsSync(marker),
        head: git(f.target, "rev-parse", "HEAD"),
        pinned: f.baseCommit,
      });
      assert.equal(run.status, 0, run.stderr);
    }));

test("B: unpinned start when the clone already holds origin's tip", () =>
  withFixture((f) => {
    unpin(f);
    file(f);
    f.mapClone();
    const tip = git(f.clone, "rev-parse", "origin/main");
    const run = startRun(f);
    assert.equal(run.status, 0, run.stderr);
    report("B", {
      head: git(f.target, "rev-parse", "HEAD") === tip,
      advisories: advisories(run).length,
      event: activation(f).baseCommit === tip,
    });
  }));

test("C: unpinned start when origin no longer has the base branch", () =>
  withFixture((f) => {
    const remote = git(f.clone, "remote", "get-url", "origin");
    git(f.clone, "checkout", "-qb", "delivery");
    git(f.clone, "push", "-qu", "origin", "delivery");
    const cached = git(f.clone, "rev-parse", "refs/remotes/origin/delivery");
    git(remote, "update-ref", "-d", "refs/heads/delivery");
    f.config.repositories.target.baseBranch = "delivery";
    write(f.main, "dotln.config.json", JSON.stringify(f.config));
    unpin(f);
    file(f);
    f.mapClone();
    const run = startRun(f);
    report("C", {
      status: run.status,
      advisories: advisories(run),
      head:
        run.status === 0 ? git(f.target, "rev-parse", "HEAD") === cached : null,
      stderr: run.status === 0 ? "" : run.stderr.slice(0, 400),
    });
  }));

test("D: unpinned start when only origin has the base branch", () =>
  withFixture((f) => {
    const remote = git(f.clone, "remote", "get-url", "origin");
    const peer = join(f.base, "peer");
    git(f.base, "clone", "-q", remote, peer);
    git(peer, "checkout", "-qb", "delivery");
    write(peer, "delivery.txt", "from origin only\n");
    git(peer, "add", "delivery.txt");
    git(
      peer,
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=fixture@example.invalid",
      "commit",
      "-qm",
      "Delivery",
    );
    git(peer, "push", "-q", "origin", "delivery");
    const tip = git(peer, "rev-parse", "HEAD");
    f.config.repositories.target.baseBranch = "delivery";
    write(f.main, "dotln.config.json", JSON.stringify(f.config));
    unpin(f);
    file(f);
    f.mapClone();
    const run = startRun(f);
    report("D", {
      status: run.status,
      advisories: advisories(run).length,
      head: run.status === 0 ? git(f.target, "rev-parse", "HEAD") === tip : null,
      trackingRefCreated:
        git(f.clone, "for-each-ref", "refs/remotes/origin/delivery") !== "",
      stderr: run.status === 0 ? "" : run.stderr.slice(0, 400),
    });
  }));

test("E: unpinned start when neither origin nor the clone has the base branch", () =>
  withFixture((f) => {
    f.config.repositories.target.baseBranch = "absent";
    write(f.main, "dotln.config.json", JSON.stringify(f.config));
    unpin(f);
    file(f);
    f.mapClone();
    const run = startRun(f);
    report("E", {
      status: run.status,
      stderr: run.stderr.trim().split("\n").slice(-2),
      pending: readTargetStart(f.main, "WO-999") ?? null,
      target: existsSync(f.target),
      orderRoot: existsSync(f.orderRoot),
      events: eventsForOrder(readControl(f.main), "WO-999").length,
    });
    assert.notEqual(run.status, 0);
  }));

test("G: unpinned start when origin was rewound behind the cached tip", () =>
  withFixture((f) => {
    const remote = git(f.clone, "remote", "get-url", "origin");
    const cached = git(f.clone, "rev-parse", "origin/main");
    git(remote, "update-ref", "refs/heads/main", f.baseCommit);
    unpin(f);
    // The launchpad's own origin is separate; only the target's was rewound.
    file(f);
    f.mapClone();
    const run = startRun(f);
    assert.equal(run.status, 0, run.stderr);
    report("G", {
      headIsRewoundTip: git(f.target, "rev-parse", "HEAD") === f.baseCommit,
      headIsCached: git(f.target, "rev-parse", "HEAD") === cached,
      advisories: advisories(run).length,
      event: activation(f).baseCommit === f.baseCommit,
    });
  }));

test("I: unpinned start with an ext:: origin runs no helper", () =>
  withFixture((f) => {
    const marker = join(f.base, "ext-ran");
    const cached = git(f.clone, "rev-parse", "origin/main");
    unpin(f);
    file(f);
    f.mapClone();
    git(f.clone, "remote", "set-url", "origin", `ext::sh -c touch% ${marker}`);
    const run = startRun(f);
    report("I", {
      status: run.status,
      extRan: existsSync(marker),
      advisories: advisories(run).length,
      head: run.status === 0 ? git(f.target, "rev-parse", "HEAD") === cached : null,
      stderr: run.status === 0 ? "" : run.stderr.slice(0, 300),
    });
  }));

test("O: declaration parser variants", () => {
  const sha = "a".repeat(40);
  const parse = (line) => {
    try {
      return parseRepositoryDeclaration(
        `# WO-999 — x\n\n**Model:** any.\n${line}\n`,
        "p.md",
      );
    } catch (error) {
      return `ERR ${error.message.slice(0, 60)}`;
    }
  };
  for (const line of [
    "**Repository:** target",
    "**Repository:** target   ",
    "**Repository:** target @",
    `**Repository:** target@${sha}`,
    `**Repository:** target @ ${sha}`,
    `**Repository:** target @ ${sha.toUpperCase()}`,
    "**Repository:** target @ abc",
    "**Repository:** target extra",
    "**Repository:** self",
    "**Repository:**",
    `**Repository:** target @ ${"b".repeat(64)}`,
    `**Repository:** target @ ${"b".repeat(41)}`,
  ])
    report(`O ${JSON.stringify(line)}`, parse(line));
});
```

Plain Git on the same host, outside the kit: `git worktree add -b` in a repository whose `core.hooksPath` holds a `post-checkout` hook ran the hook once, and the same command with `-c core.hooksPath=/dev/null` did not. `git show 46c291445:scripts/worktree.mjs` creates the target worktree with the plain form at lines 1016 and 1019.

## Withdrawal before any start

`probe-withdraw.test.mjs` withdrew a never-activated order from the main checkout and then started it.

| Form | Withdrawal event | Start afterwards |
| --- | --- | --- |
| pinned | exit 0, `WorkOrderWithdrawn` with `repositoryId` and `baseCommit` | exit 1: a withdrawn order needs a reactivation note, as before the change |
| unpinned | exit 0, `WorkOrderWithdrawn` with `repositoryId` and no `baseCommit` | the same refusal |

```js
import test from "node:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
const R = "<worktree>";
const { git, withFixture, actorArgs } = await import(
  `${R}/scripts/lib/target-worktree-fixture.mjs`
);
const { write } = await import(`${R}/scripts/lib/helpers.mjs`);
const { eventsForOrder, readControl } = await import(
  `${R}/scripts/lib/control-store.mjs`
);
const report = (label, value) =>
  console.log(`PROBE ${label}: ${JSON.stringify(value)}`);
const file = (f, subject) => {
  git(f.main, "add", "-A");
  git(f.main, "commit", "-qm", subject);
  git(f.main, "push", "-q", "origin", "main");
};
for (const form of ["pinned", "unpinned"])
  test(`L: ${form} order withdrawn before any start, then started`, () =>
    withFixture((f) => {
      if (form === "unpinned") {
        write(
          f.main,
          f.order,
          readFileSync(join(f.main, f.order), "utf8").replace(
            ` @ ${f.baseCommit}`,
            "",
          ),
        );
        file(f, "File order");
      }
      write(f.main, ".gitignore", readFileSync(join(f.main, ".gitignore"), "utf8") + "/records/intake/\n");
      file(f, "Ignore intake");
      f.mapClone();
      const words = "Operator: drop WO-999 before it begins.\n";
      const capture = "records/intake/notes/withdraw.md";
      write(f.main, capture, words);
      const withdrawn = f.call(f.main, f.main, "resume", [
        "withdraw",
        "--disposition",
        "abandoned",
        "--reason",
        "set aside before it began",
        "--capture",
        capture,
        "--capture-hash",
        `sha256:${createHash("sha256").update(words).digest("hex")}`,
        ...actorArgs,
        "--work-order",
        "WO-999",
      ]);
      const first =
        withdrawn.status === 0
          ? eventsForOrder(readControl(f.main), "WO-999")
          : [];
      report(`L ${form} withdrawal`, {
        status: withdrawn.status,
        stderr: withdrawn.status === 0 ? "" : withdrawn.stderr.slice(0, 400),
        events: first.map((e) => ({
          type: e.type,
          repositoryId: e.repositoryId,
          hasBase: Object.hasOwn(e, "baseCommit"),
        })),
      });
      const status = f.call(f.main, f.main, "resume", [
        "status",
        "--work-order",
        "WO-999",
      ]);
      report(`L ${form} status`, {
        status: status.status,
        repository: (status.stdout + status.stderr)
          .split("\n")
          .filter((line) => /Repository|Phase/u.test(line)),
      });
      file(f, "Record the withdrawal");
      const run = f.call(f.main, f.main, "worktree", [
        "start",
        "WO-999",
        f.order,
      ]);
      report(`L ${form} start after withdrawal`, {
        status: run.status,
        stderr: run.status === 0 ? "" : run.stderr.slice(-600),
        events:
          run.status === 0
            ? eventsForOrder(readControl(f.orderRoot), "WO-999").map((e) => ({
                type: e.type,
                hasBase: Object.hasOwn(e, "baseCommit"),
              }))
            : null,
      });
    }));
```

## Incomplete partial-clone cache, both forms

`probe-incomplete.test.mjs` registers a blobless clone whose base branch names a commit with one file the clone never fetched, and points `origin` at a path that does not exist.

| Form | Exit | What the start printed | Left behind |
| --- | --- | --- | --- |
| unpinned | 1 | one advisory with the cached commit and its date, then `The registered clone lacks content needed to check out the saved commit. Target start is preserved; restore the missing objects for <commit> in the registered clone, including <blob>, and retry from <fixture>/launchpad: node '<fixture>/launchpad/scripts/worktree.mjs' start WO-999 'records/work-orders/WO-999-fixture.md'` | the pending start with the cached commit; no worktree, no order checkout, no `wo-999` branch |
| pinned to the same commit | 1 | `fatal: could not fetch <blob> from promisor remote. Target start is preserved; correct the reported condition and retry from …` | the pending start; no worktree, no order checkout; the `wo-999` branch |

The pinned form is the one `main` has. It cannot start on this clone either.

```js
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, renameSync } from "node:fs";
import { join } from "node:path";
const R = "<worktree>";
const { git, withFixture } = await import(
  `${R}/scripts/lib/target-worktree-fixture.mjs`
);
const { write } = await import(`${R}/scripts/lib/helpers.mjs`);
const { readTargetStart } = await import(
  `${R}/scripts/lib/target-worktrees.mjs`
);
const report = (label, value) =>
  console.log(`PROBE ${label}: ${JSON.stringify(value)}`);

for (const form of ["unpinned", "pinned"])
  test(`incomplete partial-clone cache with an unreachable origin: ${form}`, () =>
    withFixture((f) => {
      const remote = git(f.clone, "remote", "get-url", "origin");
      git(f.clone, "checkout", "-qb", "delivery");
      write(f.clone, "delivery-only.txt", "cached content\n");
      git(f.clone, "add", "delivery-only.txt");
      git(f.clone, "commit", "-qm", "Add delivery file");
      git(f.clone, "push", "-qu", "origin", "delivery");
      const cached = git(f.clone, "rev-parse", "HEAD");
      renameSync(f.clone, join(f.base, "seed-target"));
      git(remote, "config", "uploadpack.allowFilter", "true");
      git(f.base, "clone", "-q", "--filter=blob:none", `file://${remote}`, f.clone);
      git(f.clone, "remote", "set-url", "origin", join(f.base, "offline.git"));
      f.config.repositories.target.baseBranch = "delivery";
      write(f.main, "dotln.config.json", JSON.stringify(f.config));
      const order = readFileSync(join(f.main, f.order), "utf8");
      write(
        f.main,
        f.order,
        form === "unpinned"
          ? order.replace(` @ ${f.baseCommit}`, "")
          : order.replace(f.baseCommit, cached),
      );
      git(f.main, "add", "-A");
      git(f.main, "commit", "-qm", "File delivery order");
      git(f.main, "push", "-q", "origin", "main");
      f.mapClone();
      const run = f.call(f.main, f.main, "worktree", ["start", "WO-999", f.order]);
      const text = (run.stdout + run.stderr).replaceAll(f.base, "<fixture>");
      report(form, {
        status: run.status,
        lines: text
          .split("\n")
          .filter((line) => /advisory|error|preserved|restore/iu.test(line))
          .map((line) => line.slice(0, 520)),
        pendingKept: readTargetStart(f.main, "WO-999")?.baseCommit === cached,
        target: existsSync(f.target),
        orderRoot: existsSync(f.orderRoot),
        orderBranchLeft: git(f.clone, "branch", "--list", "wo-999") !== "",
      });
      assert.notEqual(run.status, 0);
    }));
```

## What an unpinned start imports into a partial clone

`probe-partial.test.mjs` registers a blobless clone that already holds origin's tip. One file exists only in an older commit.

| | Loose | In packs | Packs | The older commit's blob |
| --- | --- | --- | --- | --- |
| before the start | 0 | 9 | 2 | absent |
| after the start | 0 | 19 | 3 | present |

The start exited 0 at the tip.

```js
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, renameSync } from "node:fs";
import { join } from "node:path";
const R = "<worktree>";
const { git, withFixture } = await import(
  `${R}/scripts/lib/target-worktree-fixture.mjs`
);
const { write } = await import(`${R}/scripts/lib/helpers.mjs`);
const { spawnGit } = await import(`${R}/scripts/lib/git.mjs`);
const report = (label, value) =>
  console.log(`PROBE ${label}: ${JSON.stringify(value)}`);
const counts = (repo) =>
  Object.fromEntries(
    git(repo, "count-objects", "-v")
      .split("\n")
      .map((line) => line.split(": "))
      .filter(([key]) => ["count", "in-pack", "packs"].includes(key)),
  );

test("partial clone already at origin's tip: what an unpinned start imports", () =>
  withFixture((f) => {
    const remote = git(f.clone, "remote", "get-url", "origin");
    // A file only an old commit holds, so a blobless clone never has it.
    write(f.clone, "old.txt", "history only\n".repeat(2000));
    git(f.clone, "add", "old.txt");
    git(f.clone, "commit", "-qm", "Add a historical file");
    const oldBlob = git(f.clone, "rev-parse", "HEAD:old.txt");
    git(f.clone, "rm", "-q", "old.txt");
    git(f.clone, "commit", "-qm", "Remove it");
    git(f.clone, "push", "-q", "origin", "main");
    git(remote, "config", "uploadpack.allowFilter", "true");
    renameSync(f.clone, join(f.base, "seed"));
    git(f.base, "clone", "-q", "--filter=blob:none", `file://${remote}`, f.clone);
    git(f.clone, "config", "user.name", "Fixture");
    git(f.clone, "config", "user.email", "fixture@example.invalid");
    const has = (object) =>
      spawnGit(["-C", f.clone, "cat-file", "-e", object], {
        env: { ...f.env, GIT_ALLOW_PROTOCOL: "" },
        stdio: "ignore",
      }).status === 0;
    const tip = git(f.clone, "rev-parse", "origin/main");
    write(
      f.main,
      f.order,
      readFileSync(join(f.main, f.order), "utf8").replace(
        ` @ ${f.baseCommit}`,
        "",
      ),
    );
    git(f.main, "add", "-A");
    git(f.main, "commit", "-qm", "File order");
    git(f.main, "push", "-q", "origin", "main");
    f.mapClone();
    const before = { ...counts(f.clone), historicalBlob: has(oldBlob) };
    const run = f.call(f.main, f.main, "worktree", ["start", "WO-999", f.order]);
    assert.equal(run.status, 0, run.stderr);
    report("partial up to date", {
      headIsTip: git(f.target, "rev-parse", "HEAD") === tip,
      before,
      after: { ...counts(f.clone), historicalBlob: has(oldBlob) },
    });
  }));
```

## Board probes

`probe-board.test.mjs` and `probe-heading.test.mjs` use the kit's workstream index fixture and the built console reader.

| Probe | Observed |
| --- | --- |
| an unpinned order activated at a commit one ahead of the clone's local base branch, the state an unpinned start leaves | base is the recorded commit; integration `diverged`; stale `yes`; `index --check` exit 0; the console reads all three members |
| an unpinned open order, before and after a refresh | base `main`; integration and stale `unknown`; card `Repository: service @ main.`; `index --check` exit 0; the console reads all three members |
| a pinned open order whose pin changed before the next refresh | base is the new pin; integration and stale `unknown`; the console reads all three members |
| a target order written as the template now writes it, with no version label and the id alone | `index` and `index --check` exit 0; base `main`; phase `draft`; the console reads all three members |

```js
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const R = "<worktree>";
const { createWorkstreamIndexFixture, streamSnapshot } = await import(
  `${R}/scripts/test-workstream-index-fixture.mjs`
);
const { runGit } = await import(`${R}/scripts/lib/git.mjs`);
const { write } = await import(`${R}/scripts/lib/helpers.mjs`);
const { parseWorkstreams } = await import(
  `${R}/packages/console/dist/src/text-sources.js`
);
const report = (label, value) =>
  console.log(`PROBE ${label}: ${JSON.stringify(value)}`);
const cli = (repo, args) =>
  spawnSync(process.execPath, [join(repo, "scripts/work-orders.mjs"), ...args], {
    encoding: "utf8",
    cwd: repo,
  });
const writeLog = (repo, events) =>
  write(
    repo,
    "docs/control/resume.jsonl",
    events.map((e) => JSON.stringify({ schemaVersion: 1, ...e })).join("\n") +
      "\n",
  );
const path = "docs/work-orders/WO-301-fixture.md";
const member = (f) =>
  streamSnapshot(f.record()).workstreams[0].members.find(
    (row) => row.workOrderId === "WO-301",
  );
const consoleReads = (f) => {
  try {
    return parseWorkstreams(f.record()).length;
  } catch (error) {
    return `ERR ${error.message.slice(0, 120)}`;
  }
};
const withRoot = (run) => {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "dotln-verifier-board-")));
  try {
    return run(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
};
const unpin = (f) =>
  write(
    f.launchpad,
    path,
    readFileSync(join(f.launchpad, path), "utf8").replace(
      ` @ ${f.serviceBase}`,
      "",
    ),
  );

test("board: an unpinned order activated at a commit ahead of the clone's local base branch", () =>
  withRoot((root) => {
    const f = createWorkstreamIndexFixture(root);
    // What an unpinned start leaves: the fetched tip is in the clone's
    // object store, and no ref of the clone's base branch has moved.
    runGit(f.service, ["checkout", "-q", "--detach"]);
    write(f.service, "ahead.txt", "fetched tip\n");
    runGit(f.service, ["add", "."]);
    runGit(f.service, ["-c", "maintenance.auto=false", "commit", "-qm", "Ahead"]);
    const ahead = runGit(f.service, ["rev-parse", "HEAD"]);
    runGit(f.service, ["checkout", "-q", "main"]);
    unpin(f);
    writeLog(f.launchpad, [
      {
        type: "WorkOrderActivated",
        workOrderId: "WO-301",
        workOrderPath: path,
        repositoryId: "service",
        baseCommit: ahead,
      },
    ]);
    const refreshed = cli(f.launchpad, ["index"]);
    assert.equal(refreshed.status, 0, refreshed.stderr);
    const row = member(f);
    report("board ahead", {
      baseIsRecorded: row.base === ahead,
      integration: row.integration,
      stale: row.stale,
      targetIsLocalTip: row.targetCommit === f.serviceTip,
      check: cli(f.launchpad, ["index", "--check"]).status,
      console: consoleReads(f),
    });
  }));

test("board: an unpinned open order whose repository has no recorded clone", () =>
  withRoot((root) => {
    const f = createWorkstreamIndexFixture(root);
    unpin(f);
    const row = member(f);
    report("board open before refresh", {
      base: row.base,
      integration: row.integration,
      stale: row.stale,
      console: consoleReads(f),
    });
    const refreshed = cli(f.launchpad, ["index"]);
    const after = member(f);
    report("board open after refresh", {
      status: refreshed.status,
      base: after.base,
      integration: after.integration,
      check: cli(f.launchpad, ["index", "--check"]).status,
      console: consoleReads(f),
      card: /Repository: service @ main\./u.test(f.readme()),
    });
  }));

test("board: a pinned order amended to another pin before the next refresh", () =>
  withRoot((root) => {
    const f = createWorkstreamIndexFixture(root);
    write(
      f.launchpad,
      path,
      readFileSync(join(f.launchpad, path), "utf8").replace(
        f.serviceBase,
        f.serviceTip,
      ),
    );
    const row = member(f);
    report("board repinned before refresh", {
      baseIsNewPin: row.base === f.serviceTip,
      integration: row.integration,
      stale: row.stale,
      console: consoleReads(f),
    });
  }));
```

```js
import test from "node:test";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const R = "<worktree>";
const { createWorkstreamIndexFixture, streamSnapshot } = await import(
  `${R}/scripts/test-workstream-index-fixture.mjs`
);
const { write } = await import(`${R}/scripts/lib/helpers.mjs`);
const { parseWorkstreams } = await import(
  `${R}/packages/console/dist/src/text-sources.js`
);
const cli = (repo, args) =>
  spawnSync(process.execPath, [join(repo, "scripts/work-orders.mjs"), ...args], {
    encoding: "utf8",
    cwd: repo,
  });
test("index: a target order filed as the template now writes it", () => {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "dotln-verifier-heading-")));
  try {
    const f = createWorkstreamIndexFixture(root);
    const path = "docs/work-orders/WO-301-fixture.md";
    write(
      f.launchpad,
      path,
      readFileSync(join(f.launchpad, path), "utf8")
        .replace(" (version assigned at activation)", "")
        .replace(` @ ${f.serviceBase}`, ""),
    );
    const refreshed = cli(f.launchpad, ["index"]);
    const checked = cli(f.launchpad, ["index", "--check"]);
    const record = f.record();
    const row = streamSnapshot(record).workstreams[0].members.find(
      (member) => member.workOrderId === "WO-301",
    );
    let consoleRows;
    try {
      consoleRows = parseWorkstreams(record).length;
    } catch (error) {
      consoleRows = `ERR ${error.message.slice(0, 100)}`;
    }
    console.log(
      `PROBE heading: ${JSON.stringify({
        heading: readFileSync(join(f.launchpad, path), "utf8").split("\n")[0],
        index: refreshed.status,
        indexError: refreshed.status ? refreshed.stderr.slice(0, 300) : "",
        check: checked.status,
        checkError: checked.status ? (checked.stdout + checked.stderr).slice(0, 300) : "",
        base: row?.base,
        consoleRows,
        card: f.readme().split("\n").filter((line) => /WO-301/u.test(line)).slice(0, 2),
      })}`,
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
```

## Checks

| Check | Result |
| --- | --- |
| `npm run format:check` | all matched files use Prettier code style |
| `node scripts/terms.mjs branch`, before the verifier's records | 69 changed files screened; 0 refuse lines; 0 context lines |
| current code identity against the complete review row `host-gate:66ce74fff4bbbc0ede1441c5ab6a914d66cdf2d5079a7719bcc186708f25cdd1:npm test` | equal; that row exited 0 with 45 required suites, none unrun and none stale |
| files of `FEEDBACK_SOURCE_PATHS` among the changed files | `package-lock.json` and `packages/skeleton/package.json`, the workspace version records of WO-291-D003 |
