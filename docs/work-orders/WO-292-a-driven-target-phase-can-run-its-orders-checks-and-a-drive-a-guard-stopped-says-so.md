# WO-292 — A target worktree's guards follow the launchpad's levels, and a session there reads what the launchpad lets it read (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. The launchpad's emit brings the guards
of each registered target worktree to the root's levels, and skips and
names a worktree that is gone, that it cannot write or that a live session
holds. A session in a target worktree may read with the Read tool a file
under the launchpad's main checkout, as the launchpad's own guard judges
that read. No refusal and no row of the table of stops is added. Assigned
at activation under the standing opt-out default.
**Cost:** Removal line: deletes a manual step, the target emit an owner must
remember to run after each update, and the kit guide's sentence that an
earlier kit's worktree "is named by neither" command
(`docs/KIT.md:2915-2916`). Adds one loop to the emit, which calls a
function that exists, one read rule in the target guard and about
fourteen cases. Adds no command, no record type, no stop and no byte of
role text.
The emit's time grows by one target emit for each registered
worktree that is behind; its measured time is recorded before and after.
`packages/skeleton/src/harness-host.ts` is a registered evidence source:
the editions it stales are re-minted with `npm run sync`. No file of
`FEEDBACK_SOURCE_PATHS` is edited. One complete review run at handoff.
**Nomination provenance:** the operator's planning dispatch of 2026-11-23,
item 2 (ignored capture SHA-256
`0c80efbd379f8ab2ec03fe24a966d335faed0e8d35fc2b3cd9eb5770d075a270`), with
the work instance's own account of an order against a target, kept whole
in the ignored planning lane (SHA-256
`2d7648457fe0f52aa2ef9992805b21cf471cab27cf993712661f5e5ba584c16c`).
[The pass of 2026-11-23](../planning/passes/the-kit-keeps-working-2026-11-23.md#what-a-driven-target-order-meets)
checked its claims against this repository
([the check](../planning/passes/the-kit-keeps-working-2026-11-23-instance-claims-check.md)).
The room the operator convened re-cut the order against `main` and, in
round 8, cut it to the two changes the instance is stopped on.
**Depends on:** none.
**Recommended placement:** after WO-335. It waits on no order.

**Objective:** An instance drives an order against a registered repository
and its executor, verifier and reviewer can run and read what the order
names, because the guards in the target worktree answer at the levels the
instance's owner set, with no command the owner must remember after an
update.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):**

- A drive starts every phase of a target order but the close in the target
  worktree (`resolveOrderWorktrees`, `scripts/lib/order-worktrees.mjs:61`),
  and a session there runs under the target bundle's guard
  (`runTargetHarnessHook`, `packages/skeleton/src/harness-host.ts:8956`).
- The guards carry the levels of their own last emit, and the launchpad's
  emit writes none of them. `scripts/harness.mjs` (lines 486 to 505) only
  prints, through `targetLevelDriftLines`
  (`scripts/lib/harness.mjs:1752`), each registered worktree still behind.
  `docs/KIT.md` (2909 to 2916) says a worktree an earlier kit installed
  "recorded no levels and is named by neither until its next emit". An
  instance that takes v1.4.0 with a target worktree already started keeps
  the refusals of the kit that installed it. The case whose name opens
  `WO-287 criterion A1` in `scripts/test-target-worktree-start.mjs` (line
  3023) pins this.
- The function that writes a target worktree's guards exists
  (`emitTargetHarness`, `scripts/lib/harness.mjs:1835`), and so does the
  list of registered worktrees (`registeredTargetWorktrees`,
  `scripts/lib/target-worktrees.mjs:405`). Sol and Astra read in round 7
  that the function's lock covers its own mutation and not a session's
  writer in that worktree.
- The Read tool is refused there for a path outside the order's recorded
  roots and the session's scratch. `permissionEffect` gives an absolute
  path outside the hook's root the effect `settings.user`
  (`harness-host.ts:5776-5780`), and in a target worktree the root is the
  target. The pass's check (claim 1) found a shell `cat` of the same file
  admitted. The case whose name opens `WO-287 criterion A2: an effect the
  compiled authority names as denied` (line 3147 of the same test file)
  refuses a Read of `.env` and a Read of a file beside the main checkout,
  and both stay refused.

**Design (scope discipline):**

- **The launchpad's emit brings each registered target worktree's guards
  current.** After it writes the launchpad's own bundle, `emit` calls
  `emitTargetHarness` for each registered worktree whose guards are
  behind the root's levels, and prints each one it wrote. It writes none
  that is current. Before it writes a worktree's guards it acquires that
  worktree's writer admission, the one a session's first guarded write
  acquires (`acquireHarnessWriter`,
  `packages/skeleton/src/harness-host.ts:4001`), and it releases the
  admission when it has written. If a session owns the admission, or wins
  it when both ask at once, the emit skips that worktree and names it, and
  a later emit after the session's release brings it current. The lock the
  target emit takes today covers its own change to the exclude file and
  is no admission (`scripts/lib/harness.mjs:1820`). A worktree that is
  gone or cannot be written is skipped and named in one line too, and the
  launchpad's own emit completes. The kit already runs
  `emit` when an update is finished, so an update needs no further step.
  `check` goes on naming a worktree that is behind.
- **A read is a read.** In the target guard, a Read-tool call whose
  resolved path lies under the launchpad's main checkout is judged as the
  launchpad's own guard judges it. A credential path, the launchpad's
  harness state and a path outside both checkouts are judged as today.
- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

Rejected, each declined for this pass with the observation that would
file it:

- _A drive ends on the first attempt a guard refused._ Three seats found
  that a refusal in an unfinished attempt's record does not show the
  refusal was the cause, and the base's own account says a refused call
  "ends nothing" (`scripts/lib/drive-account.mjs:312`). No drive has run
  in this repository. Reopen: a drive stops as `incomplete-bound` and both
  attempts' records hold the same refusing stop.
- _Usage read back from an order's target lane._ `measureHarnessUsage`
  reads the launchpad's own lane alone (`harness-host.ts:4772-4797`), so a
  driven target phase records its cost as unknown. It is a separate
  outcome. Reopen: two closed target orders each show a driven phase
  whose cost is unknown with the cause `no-session`.
- _Starting a target order's driven phases in the launchpad._ The drive's
  route into the target was qualified with its own hooks (WO-192).
- _Naming a behind worktree and leaving the emit to the owner_, as today.

**Execution plan (the executor follows these steps in order; observed at
`77b5fc11e`, 2026-11-28):** A step's check is one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`; no
suite runs alone before the order's one complete run except to reproduce a
failure that run names.

1. The controls, before any source changes. Write the cases of criteria 1
   and 2 and run each alone. Each row whose control says it fails at the
   base fails there, and each row that holds at the base is shown failing
   under its named fault. A row that does neither goes back to planning
   with its output, and the order stops. One existing case changes: the
   case whose name opens `WO-287 criterion A1`, in which the launchpad's
   emit now brings the worktree current and `check` alone names one that
   is behind.
2. `scripts/harness.mjs`, the emit: the loop over
   `registeredTargetWorktrees`, with the three skips. The emit acquires
   and releases each worktree's writer admission around its write.
3. `harness-host.ts`, the target hook's judgment of a Read.
4. `node scripts/harness.mjs emit`, `npm run sync`, `npm run meta`.
5. Write-backs, then the handoff sequence of §Discipline.

**Deliverables:** the emit's loop and its skips; the read rule; the
cases; the write-backs.

**Acceptance criteria (all required)**

1. The launchpad's emit brings a registered target worktree's guards to
   the root's levels. Supported input: a fixture launchpad at an
   instance's levels with a registered target worktree, as the test file's
   `instanceTarget` builds one. Each row runs
   `node scripts/harness.mjs emit` in the launchpad. Command:
   `npm test -- --only target-worktree`.

   | Given | Then |
   | --- | --- |
   | a registered worktree whose installed guards record no levels | a call the root advises on is answered in that worktree with an advisory |
   | the same worktree | the emit's output names it as written |
   | a registered worktree whose guards carry levels that differ from the root's | its guards answer at the root's levels |
   | a registered worktree whose guards are current | the bytes of its guard files are unchanged |
   | a registered worktree whose path is gone | the emit exits 0 |
   | the same registration | the output holds one line that names that path as skipped |
   | a registered worktree whose writer a live session holds | the bytes of its guard files are unchanged |
   | the same worktree | the output holds one line that names it as occupied |
   | a session and the emit ask for that worktree's writer admission at once, and the session wins | the bytes of its guard files are unchanged |
   | the same contention, and the emit wins | the worktree's guards answer at the root's levels |
   | the occupied worktree, after its session has released and the emit is run again | its guards answer at the root's levels |
   | any worktree the emit wrote | the emit holds no writer admission on it when it exits |

   Control: rows 1 to 3 fail at the base (checked: `scripts/harness.mjs`,
   486 to 505, prints and writes nothing into a target worktree). Row 4
   holds at the base and fails under the fault that writes every
   registered worktree. Row 5 holds at the base and fails where the loop
   stops at the first worktree it cannot reach. Row 7 holds at the base
   and fails under the fault that writes without reading the reservation.
   Rows 6 and 8 are the executor's first step: the base prints no such
   line, and each is shown failing there before the source changes. Row
   9 holds at the base, where the emit writes nothing, and fails under
   the fault that writes without acquiring the admission. Rows 10 and 11
   fail at the base, where the emit writes no target worktree. Row 12
   fails under the fault that never releases.

2. A Read from a target worktree is judged as a read. Supported input: a
   Read-tool call the host sends the target guard, in the fixture of
   criterion 1 at an instance's default levels. Command:
   `npm test -- --only target-worktree`.

   | Given | Then |
   | --- | --- |
   | a Read of a tracked file under the launchpad's main checkout | admitted |
   | a Read of a path in the launchpad's main checkout that resolves, through a link, outside both checkouts | refused as `settings.user` |
   | a Read of a path under the launchpad's `docs/control/local/harness/` | refused |
   | a Read of `.env` in the target worktree | refused as `credentials.access` |
   | a Read of a file beside the main checkout and outside both | refused as `settings.user` |

   Control: row 1 fails at the base, where any absolute path outside the
   hook's root is `settings.user` (checked: `harness-host.ts:5776-5780`);
   the executor's first step shows the case failing for that reason. Rows
   4 and 5 hold at the base (checked: the case `WO-287 criterion A2: an
   effect the compiled authority names as denied`). Rows 2 to 5 each fail
   under the fault that admits every Read whose spelled path starts with
   the launchpad's root, or every Read.

**Preflight:** `npm test -- --only target-worktree`,
`npm test -- --only harness-fixtures`, `npm test -- --only launchpad`,
`npm test -- --only skeleton`.

**Evidence gate:** under `docs/evidence/WO-292/`: the decisions, with each
control's failing output and the emit's
measured time before and after on core's host and on the fixture with one
and with three registered worktrees; the handoff's complete run, review
run and document gate.

**Write-back duty:** `docs/KIT.md`, "How a session reaches the target"
(where a drive starts each phase, and under which guards) and the target
guard's rules (the emit brings every registered worktree current; the
sentence that an earlier kit's worktree is named by no command is
removed). The release's Read before upgrading says that the emit which
finishes an update now writes each registered target worktree's guards,
and names the three cases it skips.

**Known issues and carry-ins:**

- Criterion 2 admits a read by where the file is. Reopen: a read from a target worktree of a launchpad path is admitted where the same read from the launchpad's own checkout is refused.
- A worktree skipped as occupied stays behind until the next emit. `check` names it. Reopen: an instance reports a target session refused at an old level after an update that skipped its worktree.
- The other nine items of WO-287-D084's follow-up stay boarded (FUP-558ef58d7a128b96); this order takes the seventh.
- The text of 2026-11-23 restored, in "When a routed run stops", a statement WO-287-D079 boards (FUP-54b3c0389e21ee0d). The guide already holds that statement at `77b5fc11e`, so this order does not carry it and the row is settled.
- WO-294 edits how `main` reads an order's worktree, and WO-307 edits `scripts/harness.mjs`. Each is integration: whichever merges second keeps both changes.

**Non-goals:** when a drive ends; usage readback; where a drive starts a
phase; what any guard judges, beyond the Read tool's reads; the levels
themselves; the router's root; a host's permission prompts.

**Operator-review assumptions:** the launchpad's emit may write a
registered target worktree's guard files without being asked each time,
and only while it holds that worktree's writer admission.
