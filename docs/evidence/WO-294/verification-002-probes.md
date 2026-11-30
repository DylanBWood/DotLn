# WO-294 verification 002: probes

The record behind [VER-002](../../verifications/WO-294/VER-002.md), written
by the verifier on 2026-11-30. Every probe ran alone under
`node scripts/harness.mjs bounded`, from session scratch, against
disposable fixtures under the system's temporary directory. None changed
the implementation.

**Subject.** Branch `wo-294` at `b2449a332` with the order's uncommitted
change, code identity
`770fb909ea23999a8ad6a730a7dff4973f0c7a88a222f8bac9e5d83c853e12cf`. Its
code is that of checkpoint `refs/dotln/checkpoint/WO-294/7` (tree
`a13daf2e58920de19b9049b21e02238b0ae3a1d2`). Since that checkpoint, only the
order's control log and the generated work-order index have changed.

**The repair judged.** The diff from VER-001's tree
(`refs/dotln/checkpoint/WO-294/4`, tree
`b32b9a8108274d0c4302742efa0c65dd7c7472ba`) to the subject changes
`scripts/drive.mjs`, `scripts/lib/drive-route.mjs`,
`scripts/lib/drive-session.mjs`, `scripts/lib/launchpad-fixture.mjs`,
`scripts/test-drive.mjs` and `scripts/test-launchpad-export.mjs`. It also
changes product 07's Operator resume phrases, two passages of the kit
guide, the publication lock and the order's records.

## The criteria's cases and the repair's kept cases, each alone

Each ran as
`node scripts/harness.mjs bounded -- node --test --test-name-pattern '<name>' <file>`
with the name anchored, and each reported one test passed and none failed.

| Criterion or source | Case | File |
| --- | --- | --- |
| 1 | `status from the control plane reaches an order with later configuration` | `scripts/test-drive.mjs` |
| 2 | `drive from the control plane reaches an order with later configuration` | `scripts/test-drive.mjs` |
| 3 | `main integrates an order whose own kit admits a later configuration` | `scripts/test-worktree-integration.mjs` |
| 4 | `status from the control plane reaches an order with primary checkout off main` | `scripts/test-drive.mjs` |
| 5 | `drive from the control plane reaches an order with primary checkout off main` | `scripts/test-drive.mjs` |
| 6 | `a checkout's own harness check names its unknown configuration key` | `scripts/test-configuration-root.mjs` |
| repair, D015 | `status, why and a phase launch recover after Git removes the drive's linked checkout` | `scripts/test-drive.mjs` |
| repair, D016 | `an offline registered drive owner is named and its account returns when remounted` | `scripts/test-drive.mjs` |
| repair, D016 | `a drive started on the primary keeps its account when a linked checkout takes main` | `scripts/test-drive.mjs` |
| repair, D015 | `WO-074 criterion 1: the scripts are byte-identical to UPSTREAM.md's commit` | `scripts/test-launchpad-export.mjs` |
| boy-scout item, D002 | `a thrown phase setup failure prints the saved stop and its account` | `scripts/test-drive.mjs` |

The bases' failures, the controls of criteria 1 to 5, were run by VER-001
and are carried. The base product code is unchanged. In the cases of
criteria 2 and 5, the repair only moves the stand-in host into the helper
`installRecordingHost`, with the same host script and the same assertions.

## VER-001's F1, reproduced with its kept probe

The probe is the block under
[F1 in the first probe record](verification-001-probes.md#f1-after-git-removes-the-linked-main-checkout-a-drive-began-in),
extracted unchanged (SHA-256 of the extracted block
`ee0eb5531127d34735c59f0dd27fdbd5f9e77d01ee7494c54a17cb985e2ea11f`) and run
as `PROBE_KIT=<kit root> node scripts/harness.mjs bounded -- node --test <file>`
with the subject as the kit.

| Step | VER-001's candidate | Subject |
| --- | --- | --- |
| 3, the drive in the linked `main` | exit 0, one launch of `resume: next` in the order's worktree | the same; the owner record now names the path and the registration `linked-main` |
| 5, `drive status` from the primary on `main` | exit 1: `Restore the registered checkout holding the drive account for WO-999.` | exit 0, phase `active`, action `next` |
| 5, `drive why` | exit 1, the same line | exit 0: no drive of this order has run from this launchpad |
| 5, the drive | exit 1, the same line; no launch | exit 0, a second launch of `resume: next` in the order's worktree |
| 6, status after a checkout is registered again at the same path | exit 0 | exit 0 |

At step 6 the route's action is `null`. That is the new account's own stop:
the second drive ended at the stand-in host's denial, as the first did. A
variant of the probe read status just before re-registering the path and
just after. Both reads print the same `dispatch-refused` route with event
count 1. The second drive had removed the obsolete owner file.

## Variations on the repair

Each variation drives from a linked checkout on `main` while the primary
is on a planning branch. It uses the kit's own fixture and stand-in host,
and Git's own commands do the rest. Nothing is written by hand.

- **A. Deleted by hand, then pruned.** The linked checkout is deleted,
  `git worktree prune` drops its registration, and the primary returns to
  `main`. `drive status` exits 0 with action `next`, and `drive why` exits 0
  with no drive. The drive exits 0 with a second launch and removes the
  owner file.
- **B. Removed while the primary stays off `main`.** No checkout then holds
  `main`, so the primary is the control plane. Status, why and the drive
  answer as in A. The new account is written in the primary, and the owner
  file is removed.
- **C. Removed, then a new linked `main` elsewhere.** Status, why and the
  drive from the new checkout answer as in A, and the new account is
  written there. The owner record names the new registration
  (`second-main`), and `drive why` from the primary reads that account.
- **D. A linked `main` created with `git worktree add --relative-paths`.**
  Git stores its back-pointer as `../../../../linked-main/.git`. The
  account is read from the primary after the linked checkout leaves
  `main`, and again after `git worktree move`, which rewrote the
  back-pointer as an absolute path. Offline, `drive why` exits 1 with
  `Restore the drive checkout "../moved-owner" (relative to the primary checkout) to read the account for WO-999.`
  and status exits 0 with no action. After `git worktree remove`, why exits
  0 and the drive launches again. The first run of D compared the whole
  `why` text and failed on the probe's own comparison: the account names its
  kept stream relative to the reading checkout (`../linked-main/records/…`
  from the primary). It was run again comparing the account's first three
  lines.
- **Criterion 2's wording.** In the later-configuration fixture, the order's
  own `resume status` and main's `drive status` both name `resume: next`
  for the `active` phase.

Sources, each run once as
`PROBE_KIT=<kit root> node scripts/harness.mjs bounded -- node --test <file>`:

### Variations A, B and C

```js
import assert from "node:assert/strict";
import test from "node:test";
import { chmodSync, existsSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { pathToFileURL } from "node:url";

const KIT = process.env.PROBE_KIT;
const lib = (name) => import(pathToFileURL(join(KIT, "scripts", name)).href);
const { fixture, git } = await lib("lib/target-worktree-fixture.mjs");
const { createFixtureRoot } = await lib("lib/temporary-roots.mjs");

async function setup(t, prefix) {
  const base = realpathSync(createFixtureRoot(join(tmpdir(), prefix)));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const mask = (text) => String(text).replaceAll(base, "<fixture>");
  const f = fixture(base, { selfOrder: true });
  f.start();
  const kit = await import(pathToFileURL(join(f.orderRoot, "scripts/lib/harness.mjs")).href);
  writeFileSync(join(f.orderRoot, "CLAUDE.md"), "# Fixture floor\n");
  kit.emitHarness(f.orderRoot, { runtimeRoot: f.orderRoot, overlay: kit.readBuildOverlay(f.orderRoot) });
  const seen = join(base, "launches.jsonl");
  const bin = join(base, "stand-in-bin");
  mkdirSync(bin);
  writeFileSync(join(bin, "claude"), `#!${process.execPath}
const fs = require("node:fs");
fs.appendFileSync(${JSON.stringify(seen)}, JSON.stringify({cwd: process.cwd(), phrase: process.argv.at(-1)}) + "\\n");
console.log(JSON.stringify({type: "system", subtype: "permission_denied", tool_name: "Read", tool_use_id: "read", decision_reason_type: "classifier"}));
`);
  chmodSync(join(bin, "claude"), 0o755);
  const host = { PATH: [bin, f.env.PATH].join(delimiter) };
  const launches = () => (existsSync(seen) ? readFileSync(seen, "utf8").trim().split("\n").map((l) => mask(l)) : []);
  const show = (label, r) => console.log(`${label}: exit ${r.status}; stdout: ${mask(r.stdout).trim().slice(0, 200).replaceAll("\n", " | ") || "(none)"}; stderr: ${mask(r.stderr).trim().slice(0, 300).replaceAll("\n", " | ") || "(none)"}`);
  const owner = join(f.main, f.config.roots.control, "local/drives/WO-999.json.checkout");
  git(f.main, "switch", "-qc", "planning/owner");
  const linked = join(base, "linked-main");
  git(f.main, "worktree", "add", "-q", linked, "main");
  f.ok(f.call(linked, linked, "bootstrap", []));
  const first = f.call(linked, linked, "drive", ["WO-999", "--host", "claude"], host);
  assert.equal(first.status, 0, mask(first.stderr));
  assert.equal(launches().length, 1);
  assert.ok(existsSync(owner));
  return { base, f, host, launches, show, owner, linked, mask };
}

const readAll = (s, root, label) => {
  const status = s.f.call(root, root, "drive", ["status", "WO-999"]);
  s.show(`${label} status`, status);
  const why = s.f.call(root, root, "drive", ["why", "WO-999"]);
  s.show(`${label} why`, why);
  const drive = s.f.call(root, root, "drive", ["WO-999", "--host", "claude"], s.host);
  s.show(`${label} drive`, drive);
  console.log(`${label} launches:`, JSON.stringify(s.launches()));
  return { status, why, drive };
};

test("A: checkout deleted by hand, then git worktree prune, primary back on main", async (t) => {
  const s = await setup(t, "dotln-ver294-a-");
  rmSync(s.linked, { recursive: true, force: true });
  git(s.f.main, "worktree", "prune");
  git(s.f.main, "switch", "-q", "main");
  const r = readAll(s, s.f.main, "A");
  assert.equal(r.status.status, 0);
  assert.equal(JSON.parse(r.status.stdout).route.action, "next");
  assert.equal(r.why.status, 0);
  assert.equal(r.drive.status, 0);
  assert.equal(s.launches().length, 2);
  console.log("A owner file after drive:", existsSync(s.owner));
});

test("B: linked main removed while the primary stays on its planning branch", async (t) => {
  const s = await setup(t, "dotln-ver294-b-");
  git(s.f.main, "worktree", "remove", "--force", s.linked);
  const r = readAll(s, s.f.main, "B");
  assert.equal(r.status.status, 0);
  assert.equal(JSON.parse(r.status.stdout).route.action, "next");
  assert.equal(r.why.status, 0);
  assert.equal(r.drive.status, 0);
  assert.equal(s.launches().length, 2);
  const control = s.f.config.roots.control;
  console.log("B record in primary:", existsSync(join(s.f.main, control, "local/drives/WO-999.json")), "| owner file:", existsSync(s.owner));
});

test("C: linked main removed and a new linked main added at another path", async (t) => {
  const s = await setup(t, "dotln-ver294-c-");
  git(s.f.main, "worktree", "remove", "--force", s.linked);
  const second = join(s.base, "second-main");
  git(s.f.main, "worktree", "add", "-q", second, "main");
  s.f.ok(s.f.call(second, second, "bootstrap", []));
  const r = readAll(s, second, "C");
  assert.equal(r.status.status, 0);
  assert.equal(JSON.parse(r.status.stdout).route.action, "next");
  assert.equal(r.why.status, 0);
  assert.equal(r.drive.status, 0);
  assert.equal(s.launches().length, 2);
  const control = s.f.config.roots.control;
  console.log("C record in second:", existsSync(join(second, control, "local/drives/WO-999.json")), "| owner:", s.mask(existsSync(s.owner) ? readFileSync(s.owner, "utf8") : "none").replaceAll("\n", " "));
  // the primary reads the second checkout's account
  const why = s.f.call(s.f.main, s.f.main, "drive", ["why", "WO-999"]);
  s.show("C why from primary", why);
  assert.equal(why.status, 0);
});
```

### Variation D

```js
import assert from "node:assert/strict";
import test from "node:test";
import { chmodSync, existsSync, mkdirSync, readFileSync, realpathSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { pathToFileURL } from "node:url";

const KIT = process.env.PROBE_KIT;
const lib = (name) => import(pathToFileURL(join(KIT, "scripts", name)).href);
const { fixture, git } = await lib("lib/target-worktree-fixture.mjs");
const { createFixtureRoot } = await lib("lib/temporary-roots.mjs");

test("D: a linked main created with --relative-paths owns a drive account", async (t) => {
  const base = realpathSync(createFixtureRoot(join(tmpdir(), "dotln-ver294-d-")));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const mask = (text) => String(text).replaceAll(base, "<fixture>");
  const f = fixture(base, { selfOrder: true });
  f.start();
  const kit = await import(pathToFileURL(join(f.orderRoot, "scripts/lib/harness.mjs")).href);
  writeFileSync(join(f.orderRoot, "CLAUDE.md"), "# Fixture floor\n");
  kit.emitHarness(f.orderRoot, { runtimeRoot: f.orderRoot, overlay: kit.readBuildOverlay(f.orderRoot) });
  const seen = join(base, "launches.jsonl");
  const bin = join(base, "stand-in-bin");
  mkdirSync(bin);
  writeFileSync(join(bin, "claude"), `#!${process.execPath}
const fs = require("node:fs");
fs.appendFileSync(${JSON.stringify(seen)}, JSON.stringify({cwd: process.cwd(), phrase: process.argv.at(-1)}) + "\\n");
console.log(JSON.stringify({type: "system", subtype: "permission_denied", tool_name: "Read", tool_use_id: "read", decision_reason_type: "classifier"}));
`);
  chmodSync(join(bin, "claude"), 0o755);
  const host = { PATH: [bin, f.env.PATH].join(delimiter) };
  const show = (label, r) => console.log(`${label}: exit ${r.status}; stdout: ${mask(r.stdout).trim().slice(0, 160).replaceAll("\n", " | ") || "(none)"}; stderr: ${mask(r.stderr).trim().slice(0, 300).replaceAll("\n", " | ") || "(none)"}`);
  const owner = join(f.main, f.config.roots.control, "local/drives/WO-999.json.checkout");
  git(f.main, "switch", "-qc", "planning/owner");
  const linked = join(base, "linked-main");
  git(f.main, "worktree", "add", "-q", "--relative-paths", linked, "main");
  const adminDir = join(f.main, ".git", "worktrees", "linked-main");
  console.log("gitdir in admin:", readFileSync(join(adminDir, "gitdir"), "utf8").trim(), "| .git file:", readFileSync(join(linked, ".git"), "utf8").trim());
  f.ok(f.call(linked, linked, "bootstrap", []));
  const first = f.call(linked, linked, "drive", ["WO-999", "--host", "claude"], host);
  show("D1 drive from linked main", first);
  assert.equal(first.status, 0);
  console.log("owner:", mask(readFileSync(owner, "utf8")).replaceAll("\n", " "));
  const head = (text) => text.split("\n").slice(0, 3).join("\n");
  const account = head(f.ok(f.call(linked, linked, "drive", ["why", "WO-999"])));
  console.log("account:", account.split("\n")[0]);
  // the linked checkout leaves main; the primary takes it
  git(linked, "switch", "-qc", "planning/linked");
  git(f.main, "switch", "-q", "main");
  const why1 = f.call(f.main, f.main, "drive", ["why", "WO-999"]);
  show("D2 why from primary after the switch", why1);
  assert.equal(head(why1.stdout), account);
  // moved with Git
  const moved = join(base, "moved-owner");
  git(f.main, "worktree", "move", linked, moved);
  console.log("gitdir after move:", readFileSync(join(adminDir, "gitdir"), "utf8").trim());
  const why2 = f.call(f.main, f.main, "drive", ["why", "WO-999"]);
  show("D3 why after git worktree move", why2);
  assert.equal(head(why2.stdout), account);
  // offline
  renameSync(moved, moved + "-offline");
  const why3 = f.call(f.main, f.main, "drive", ["why", "WO-999"]);
  show("D4 why with the owner offline", why3);
  const status3 = f.call(f.main, f.main, "drive", ["status", "WO-999"]);
  show("D4 status with the owner offline", status3);
  renameSync(moved + "-offline", moved);
  // removed
  git(f.main, "worktree", "remove", "--force", moved);
  const why4 = f.call(f.main, f.main, "drive", ["why", "WO-999"]);
  show("D5 why after removal", why4);
  assert.equal(why4.status, 0);
  const drive = f.call(f.main, f.main, "drive", ["WO-999", "--host", "claude"], host);
  show("D5 drive after removal", drive);
  assert.equal(drive.status, 0);
  console.log("launches:", readFileSync(seen, "utf8").trim().split("\n").length, "| owner after:", existsSync(owner));
});
```

### Criterion 2's wording

```js
import assert from "node:assert/strict";
import test from "node:test";
import { realpathSync, renameSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const KIT = process.env.PROBE_KIT;
const lib = (name) => import(pathToFileURL(join(KIT, "scripts", name)).href);
const { fixture } = await lib("lib/target-worktree-fixture.mjs");
const { createFixtureRoot } = await lib("lib/temporary-roots.mjs");
const { installLaterConfiguration } = await lib("fixtures/later-configuration.mjs");
test("the order's own status and main's drive status name the same next action", async (t) => {
  const base = realpathSync(createFixtureRoot(join(tmpdir(), "dotln-ver294-c2-")));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const f = fixture(base, { selfOrder: true });
  f.start();
  const orders = `${f.config.roots.control}/order-events`;
  renameSync(join(f.orderRoot, f.config.roots.control, "orders"), join(f.orderRoot, orders));
  await installLaterConfiguration(f.orderRoot, { roots: { ...f.config.roots, orders }, drive: { sandbox: "off" } });
  const own = JSON.parse(f.ok(f.resume(["status", "--json", "--work-order", "WO-999"], {}, f.orderRoot)));
  const main = JSON.parse(f.ok(f.call(f.main, f.main, "drive", ["status", "WO-999"])));
  console.log("own:", own.phase, own.route.action, own.route.phrase, "| main:", main.phase, main.route.action, main.route.phrase);
  assert.equal(own.route.action, "next");
  assert.equal(main.route.action, own.route.action);
});
```

## Limits

- No live host ran. Every launch above is the fixture's stand-in.
- The complete product gate was not run again. The passing review row of
  2026-11-30T07:57:52.712Z stands at the subject's code identity.
- A checkout reached through a symbolic link was not constructed. Every
  fixture path is resolved first, as the kit's own cases do.
- This repository's WO-288 worktree was not read again. The repair reaches
  that read only through the owner-file test, and the main checkout holds
  no owner file.
