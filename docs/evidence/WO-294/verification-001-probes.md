# WO-294 verification 001: probes

The record behind [VER-001](../../verifications/WO-294/VER-001.md), written
by the verifier on 2026-11-30. Every probe ran alone under
`node scripts/harness.mjs bounded`, from session scratch, and changed nothing
in the implementation.

**Subject.** Branch `wo-294` at `b2449a332` with the order's uncommitted
change, code identity
`6efc114a66e546fa6fb6d7c9db1d5a0129a517c5a22150dbcc41c8f42ee56f01`.

**Base.** Commit `b2449a332`, which is `main`'s tip and the branch's merge
base. Two copies of it served as the base kit:

- for the drive cases and F1, an archive of the commit's `scripts` and
  `packages`, with the built packages and dependencies of this worktree and
  with the candidate's `scripts/test-drive.mjs`,
  `scripts/fixtures/later-configuration.mjs`,
  `scripts/lib/target-worktree-fixture.mjs` and
  `scripts/test-target-worktree.fixture-inputs.json` laid over it. Those four
  are fixture and test files; every product file is the base's;
- for the integration case, a shallow clone of the commit with the
  candidate's `scripts/test-worktree-integration.mjs` and
  `scripts/fixtures/later-configuration.mjs` laid over it, because that
  fixture archives its source kit with Git.

## The criteria's scenarios, each alone

| Criterion | Case                                                                           | Candidate | Base product code                                                                          |
| --------- | ------------------------------------------------------------------------------ | --------- | ------------------------------------------------------------------------------------------ |
| 1         | `status from the control plane reaches an order with later configuration`      | passes    | fails: `unknown configuration key "fixtureSection"` in the order worktree's file           |
| 2         | `drive from the control plane reaches an order with later configuration`       | passes    | fails: the same refusal, before any launch                                                 |
| 3         | `main integrates an order whose own kit admits a later configuration`          | passes    | fails: main's `config.mjs` refuses `fixtureSection` in the order worktree's file           |
| 4         | `status from the control plane reaches an order with primary checkout off main` | passes    | fails: `no main-branch control-plane worktree found`                                       |
| 5         | `drive from the control plane reaches an order with primary checkout off main`  | passes    | fails: the same message, before any launch                                                 |
| 6         | `a checkout's own harness check names its unknown configuration key`           | passes    | `node scripts/harness.mjs check` exits 1 and names the key (own-command comparison, below) |

The first run of the integration control ended on its own setup, with
`fatal: not a git repository` from the fixture's archive step, in the archive
copy that is no repository. It established nothing and was run again in the
clone, where it failed on the key as the table says.

Criterion 6's planted fault: in a scratch copy of the candidate,
`loadConfig` was given `{ ...absentConfig(), roots: checkoutRoots(launchpad) }`
in place of its `validateConfig` call. The case then failed: the command went
on to a missing `CLAUDE.md` and named no key.

The other cases the change keeps, each passing alone on the candidate: the two
roots-reader cases of `scripts/test-configuration-root.mjs`; in
`scripts/test-drive.mjs`, the thrown setup failure and its account, the
account kept when a linked checkout takes `main`, the malformed control root,
the registered `main` on an unavailable volume, and the one lifecycle runner;
and `integrating an active plan-first target reads the order's registered
plan` in `scripts/test-plan-first.mjs`.

## Variations

**This repository's own orders, read only.** WO-288's worktree holds the
`kinds` section that `main` does not know.

- `main`'s released kit, `scripts/drive.mjs status WO-288`: printed
  `Drive stopped: invalid DotLn configuration in <WO-288's worktree>/dotln.config.json: unknown configuration key "kinds"`.
- The candidate's `scripts/drive.mjs status WO-288` with `DOTLN_LAUNCHPAD`
  naming the main checkout: exit 0, phase `repairing`, no action, stop
  `verification-bound`.
- The candidate's `resolveOrderWorktrees` for WO-288 and WO-294: the primary
  checkout is the one on `main`, and each order's launchpad is its own
  worktree.

**Later configuration, other readers and directories** (the fixture of
criteria 1 and 2):

- `drive status WO-999` in the main checkout printed phase `active`, the phase
  the order's own `resume status` gives;
- `drive why WO-999`: exit 0;
- main's `drive.mjs status` from an unrelated directory and from the order's
  worktree: exit 0, phase `active`;
- the order's own `drive.mjs status`: exit 0.

**An order configuration that does not parse or whose roots are malformed**
(known issues 2 and 7). Five forms: text that is not JSON, an array, version 2, an unknown roots key, and a control root that
leaves the worktree. Each was read from main by `drive status`, `drive why`
and the drive. All fifteen runs exit 1 and name `dotln.config.json` with the
parser's or the validator's complaint. Status and why print the worktree's
full path to the file; the drive prints the bare filename.

**No worktree on `main`, and a linked one**:

- primary checkout on a detached `HEAD`: `drive status` exit 0, action `next`;
- primary on a planning branch: `drive why` exit 0, and the order's own
  `drive.mjs status` exit 0;
- a linked checkout then added on `main`: the lookup returns the linked
  checkout as `main` and the first checkout as primary, and `drive status`
  from the primary exits 0.

**Integration** (the fixture of criterion 3, no authored conflict):

- main's `scripts/worktree.mjs integrate WO-998` with the order's worktree as
  the working directory and no `DOTLN_LAUNCHPAD`: exit 0. `main` was no
  ancestor of the order's branch before and is one after
  (`git merge-base --is-ancestor main HEAD`), and `main`'s tip is the
  fixture's upstream commit;
- the same script run from the main checkout: exit 0, same ancestry;
- the order's own script, where its configuration holds a key its own kit
  does not admit: exit 1 naming the key, with and without `DOTLN_LAUNCHPAD`;
- main's script on that last subject: exit 1 after the merge, with the
  generation steps left pending and `--continue` named.

**A checkout's own commands, base against candidate.** Each kit was made a
repository of its own whose `dotln.config.json` gained `"fixtureSection": {}`,
and each command ran there with no `DOTLN_LAUNCHPAD`. These 21 exit 1 and
name the key on both kits:

`harness check`; `resume status --json`, `resume briefing`, `resume times`;
`drive status WO-001`, `drive why WO-001`, `drive WO-001 --host claude`;
`worktree integrate WO-001`, `worktree start WO-001 <path>`,
`worktree host-rules --remove WO-001`; `release prepare --local`,
`release close WO-001`; `work-orders index`; `meta`; `features list`;
`docs-check`; `siblings index`; `terms branch`; `target-gate WO-001`;
`launchpad commands`; `worker list`.

`harness writer --show` and `harness lanes` exit 0 on both and read no
configuration. Three more names tried (`plan`, `evidence`, `publication`) are
no script files on either kit, so those rows establish nothing.

## F1: after Git removes the linked `main` checkout a drive began in

The sequence, with the kit's own fixture and its stand-in host:

1. an active launchpad order in its own worktree (`worktree start`);
2. the primary checkout switches to a planning branch, and
   `git worktree add <linked> main` gives `main` a linked checkout, which is
   bootstrapped;
3. `drive.mjs WO-999 --host claude` runs in the linked checkout;
4. `git worktree remove --force <linked>`, then `git switch main` in the
   primary;
5. `drive.mjs status WO-999`, `drive.mjs why WO-999` and
   `drive.mjs WO-999 --host claude` run in the primary.

| Step                                        | Candidate                                                                                               | Base product code                                         |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 3, the drive                                | exit 0, one launch of `resume: next` in the order's worktree                                            | the same                                                  |
| 3, records                                  | drive record in the linked checkout; `WO-999.json.checkout` in the primary names the linked path        | drive record in the linked checkout; no other file        |
| `drive why` in the linked checkout          | exit 0, the account with one attempt                                                                    | the same                                                  |
| 5, `drive status`                           | exit 1: `Drive stopped: Restore the registered checkout holding the drive account for WO-999.`           | exit 0, phase `active`, action `next`                     |
| 5, `drive why`                              | exit 1, the same line                                                                                   | exit 0: no drive of this order has run from this launchpad |
| 5, the drive                                | exit 1, the same line, then `Last recorded drive:` saying `drive why` reads the account again; no launch | exit 0, a second launch of `resume: next`                 |
| the order's own `resume status` (first run) | exit 0, no action, stop `dispatch-refused`                                                              | exit 0, action `next`                                     |

The candidate's line names no path, and no command prints the one the owner
record holds. Registering a checkout again at that same path
(`git worktree add -b <branch> <linked> main`) lets `drive status` exit 0, so
the remedy the line states works for a reader who already knows the path.

The first run of this sequence used no stand-in host: the drive in the linked
checkout stopped at `dispatch-refused` before a launch, wrote the same two
files, and steps 4 and 5 gave the same lines on both kits. That run also read
the order's own `resume status`, the table's last row.

The probe, run once for each kit as
`PROBE_KIT=<kit root> node scripts/harness.mjs bounded -- node --test <file>`:

```js
import assert from "node:assert/strict";
import test from "node:test";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { pathToFileURL } from "node:url";

const KIT = process.env.PROBE_KIT;
const lib = (name) => import(pathToFileURL(join(KIT, "scripts", name)).href);
const { fixture, git } = await lib("lib/target-worktree-fixture.mjs");
const { createFixtureRoot } = await lib("lib/temporary-roots.mjs");

test("drive commands after Git removes the linked main checkout a drive began in", async (t) => {
  const base = realpathSync(
    createFixtureRoot(join(tmpdir(), "dotln-ver294-f1-")),
  );
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const mask = (text) => text.replaceAll(base, "<fixture>");
  const show = (label, result) =>
    console.log(
      `${label}: exit ${result.status}; stdout: ${mask(result.stdout).trim().slice(0, 170).replaceAll("\n", " | ") || "(none)"}; stderr: ${mask(result.stderr).trim().slice(0, 420).replaceAll("\n", " | ") || "(none)"}`,
    );
  const f = fixture(base, { selfOrder: true });
  f.start();
  const kit = await import(
    pathToFileURL(join(f.orderRoot, "scripts/lib/harness.mjs")).href
  );
  writeFileSync(join(f.orderRoot, "CLAUDE.md"), "# Fixture floor\n");
  kit.emitHarness(f.orderRoot, {
    runtimeRoot: f.orderRoot,
    overlay: kit.readBuildOverlay(f.orderRoot),
  });
  const seen = join(base, "launches.jsonl");
  const bin = join(base, "stand-in-bin");
  mkdirSync(bin);
  writeFileSync(
    join(bin, "claude"),
    `#!${process.execPath}
const fs = require("node:fs");
fs.appendFileSync(${JSON.stringify(seen)}, JSON.stringify({cwd: process.cwd(), phrase: process.argv.at(-1)}) + "\\n");
console.log(JSON.stringify({type: "system", subtype: "permission_denied", tool_name: "Read", tool_use_id: "read", decision_reason_type: "classifier"}));
`,
  );
  chmodSync(join(bin, "claude"), 0o755);
  const host = { PATH: [bin, f.env.PATH].join(delimiter) };
  const launches = () =>
    existsSync(seen)
      ? readFileSync(seen, "utf8")
          .trim()
          .split("\n")
          .map((line) => mask(line))
      : [];

  git(f.main, "switch", "-qc", "planning/owner");
  const linked = join(base, "linked-main");
  git(f.main, "worktree", "add", "-q", linked, "main");
  f.ok(f.call(linked, linked, "bootstrap", []));
  show(
    "1 drive WO-999 from the linked main",
    f.call(linked, linked, "drive", ["WO-999", "--host", "claude"], host),
  );
  console.log("  launches:", JSON.stringify(launches()));
  const control = f.config.roots.control;
  const owner = join(f.main, control, "local/drives/WO-999.json.checkout");
  console.log(
    "  drive record in linked main:",
    existsSync(join(linked, control, "local/drives/WO-999.json")),
    "| in primary:",
    existsSync(join(f.main, control, "local/drives/WO-999.json")),
    "| owner record in primary:",
    existsSync(owner),
    existsSync(owner) ? mask(readFileSync(owner, "utf8")) : "",
  );
  show(
    "2 drive why WO-999 from the linked main",
    f.call(linked, linked, "drive", ["why", "WO-999"]),
  );

  git(f.main, "worktree", "remove", "--force", linked);
  git(f.main, "switch", "-q", "main");
  show(
    "3 drive status WO-999 from the primary on main",
    f.call(f.main, f.main, "drive", ["status", "WO-999"]),
  );
  show(
    "4 drive why WO-999 from the primary on main",
    f.call(f.main, f.main, "drive", ["why", "WO-999"]),
  );
  show(
    "5 drive WO-999 from the primary on main",
    f.call(f.main, f.main, "drive", ["WO-999", "--host", "claude"], host),
  );
  console.log("  launches:", JSON.stringify(launches()));

  git(f.main, "worktree", "add", "-q", "-b", "restore-probe", linked, "main");
  show(
    "6 drive status WO-999 after a checkout is registered again at the same path",
    f.call(f.main, f.main, "drive", ["status", "WO-999"]),
  );
});
```

## Limits

- No live host ran. Every launch above is the fixture's stand-in.
- The complete product gate was not run again. The passing review row of
  2026-11-30T04:24:59.427Z stands at the subject's code identity.
- Criterion 6's own-command comparison covers the 21 commands listed. A hook
  entry point was not among them.
- WO-288's worktree was read and never written. No drive was started against
  it.
- Not constructed: an order whose kit gives a root key another meaning
  (known issue 1), a primary checkout whose planning branch lags `main` in the
  control files (the planning receipt's note on criterion 4), and the native
  Codex entry of an older order after a drive begins off `main`
  ([WO-294-D008](decisions.md#wo-294-d008)).
