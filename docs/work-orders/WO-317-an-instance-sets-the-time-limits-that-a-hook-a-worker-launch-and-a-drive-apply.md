# WO-317 — An instance sets the time limits that a hook, a worker launch and a drive apply (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. Forty-five time limits that a session's
hooks, a worker's launch, a drive and a discovery check apply become rows
of the kit's table of limits. `npm run limits` lists each, the file an instance owns sets,
scales or turns off each, and a child process ended at one says which row
it was and the file that changes it. The time limits an emit writes into
a host's hook registration come from the table. No stop is added: each
limit exists today as a figure in the source. Assigned at activation under
the standing opt-out default.
**Cost:** Removal line: deletes the fixed figures at the sites of 45 limits,
among them the figure 10000 in `scripts/lib/drive-route.mjs` (line 72,
applied at line 379, and again at line 531), `timeout: 5_000` in
`packages/skeleton/src/worker-transport.ts` (line 1271), `timeout: 5000`
in `packages/skeleton/src/discovery.ts` (line 328) and the hook
registrations' times in `packages/compiler/src/harness.ts`: 600 and 15
for `.claude/settings.json` (lines 1684 to 1693), 30 for
`.codex/hooks.json` (line 1745) and 15 for a target worktree's worker
(lines 2119 and 2129). Adds 45
rows to a table that exists, read through a function that exists
(`timeLimit`), one helper that wraps a child process's limit with its
message, and about eighteen cases. Adds no command, no record type and no
stop.
By a search of 2026-11-28, 9 files of `main` outside the tests
call a limit helper and 82 do in WO-288's worktree. This order's three
families are part of that difference; step 1 counts its own files. One
complete review run at handoff.
**Nomination provenance:** the operator's direction of 2026-11-16 that
every time limit is the instance's to raise or ignore (the sequence's rule
on time limits; journal digest
`babcf9a61812f0d17b80b3f0ae08c7a2022282f864b056d4cdcf5e745d9f9c58`).
WO-284 shipped it for the gate's path. WO-288's Part D built the rest and
has not shipped. The room the operator convened ruled in round 8 that
Part D gets an order on the trigger below.
**Depends on:** none.
**Recommended placement:** in the sequence. Its trigger was either of two
recorded events: WO-300 is released and WO-288 has recorded no passing
final review, so that its direction is no longer offered; or WO-288's one
attempt has ended with the order held. The first occurred: WO-300 was
released as v1.11.0 and WO-288's log holds no passing final review. The
planning pass of 2026-12-13 found that WO-288 is not continued
([its answer](../planning/passes/standard-pass-instance-returns-2026-12-13.md#wo-288)),
and that order's worktree and checkpoint are kept until this order's
step 1 has written its list.

**Objective:** On a slower machine, an instance's owner can raise the time
limit that ended a hook's child, a worker's launch or a drive's read, and
is told which limit it was. The kit's figures stay its defaults.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0; the sites
and the table read again on 2026-12-13 at `cc3c6fe41`, v1.14.0):**

- The table held 38 rows on 2026-11-28 and holds 39 on 2026-12-13
  (`packages/skeleton/src/time-limits.mjs:44`;
  `node scripts/time-limits.mjs` prints "Time limits of this root: 39
  keys"). None opens `hook.`, `codex-hook.`, `worker.`, `drive.` or
  `discovery.`.
- WO-288's worktree holds 287. Of the 249 it adds, 100 open `test.` and
  41 open `probe.`; the other 108 are in 37 families, of which `hook.`
  has 19, `worker.` 14, `drive.` 8 and `codex-hook.` 3. Those four
  families are 44 keys. `discovery.check` is one of the other 64 (line
  1504 of that worktree's table).
- At the base those limits are figures in the source. The drive's route
  ends its local Git reads at ten seconds
  (`scripts/lib/drive-route.mjs:72`, applied at `:379`, and `:531`). A
  worker's transport ends a Git read at five
  (`worker-transport.ts:1271`). A hook the kit
  emits ends a child at thirty seconds
  (`packages/compiler/src/harness.ts:312`). The registration an emit
  writes gives each hook a fixed time: the emitted
  `.claude/settings.json` holds twelve `"timeout"` values, eleven of 15
  and one of 600, written at `harness.ts:1684-1693`. The emitted
  `.codex/hooks.json` holds four of 30 (line 1745), and a target
  worktree's worker gets 15 (lines 2119 and 2129).
- The 600 is the prompt hook's, and it was reckoned from its children.
  The comment at `harness.ts:1687-1688` gives the sum: a release close's
  recovery has four children bounded at 120 seconds (line 251) and one
  replay bounded at 30 (line 312), which is 510, and the other 90 are
  left for the hook's own work. WO-288's table has a row for each of the
  three (`hook.claude-prompt`, `hook.recovery-child` and
  `hook.recovery-replay`, at lines 848 to 877 of that worktree's
  `packages/skeleton/src/time-limits.mjs`), and that worktree writes the
  registration from the first alone (`scripts/lib/harness.mjs:307`
  there). An owner who raised a child's row past it would have the host
  end the hook first, and the host names no row.
- A child ended by one of those figures says nothing of a limit an owner
  could change: the sites pass `timeout` to the process call and report
  its generic failure.
- A discovery check is ended at five seconds
  (`packages/skeleton/src/discovery.ts:328`) and fails with one sentence,
  `check did not complete within its bound`, whether its spawn failed, a
  signal ended it or it returned no status (`:332-333`). Complete runs
  were repeated for it on 2026-11-30
  ([WO-291-D012](../evidence/WO-291/decisions.md), [WO-294-D012](../evidence/WO-294/decisions.md))
  and on 2026-12-07 ([WO-319-D016](../evidence/WO-319/decisions.md)): two
  cases took just over five seconds under the gate's load and about two
  seconds alone. The pass of 2026-11-25 had declined this part of WO-288
  until the check ran past its bound again.
- WO-288's criterion 25, an inventory that no shipped file passes a limit
  the table does not hold, is the criterion that order returned on. This
  order does not carry it.

**Design (scope discipline):**

- **A list frozen before the work.** Step 1 writes
  `docs/evidence/WO-317/keys.json`: 45 keys of WO-288's table, the 44
  that open `hook.`, `codex-hook.`, `worker.` or `drive.` and
  `discovery.check`, each with its
  figure and what it bounds, read from the worktree's
  `packages/skeleton/src/time-limits.mjs` at the checkpoint named in that
  order's standing file, with the file's SHA-256. That table is the
  source, and it is not the code this order writes.
- **Each key is a row and each site reads it.** The rows join
  `TIME_LIMITS`, and each site passes the row's figure through
  `timeLimit`. The file an instance owns
  (`docs/control/time-limits.json`) sets, scales or turns off each, as it
  does the gate's rows today.
- **A miss names its row.** A child ended at a row's limit reports the
  key, the figure, the file that changes it and `npm run limits`, in the
  words `timeLimitMiss` already gives the gate's rows
  (`time-limits.mjs:534`).
- **The registration follows the table.** The time an emit writes for a
  hook in the host's registration is the row's figure in whole seconds:
  `hook.claude-prompt` for the prompt hook of `.claude/settings.json`,
  `hook.claude` for that file's other hooks, `hook.codex` for the hooks
  of `.codex/hooks.json` and `hook.target-worker` for a target worktree's
  worker.
- **The prompt hook is not ended before its children.** The emit
  registers for the prompt hook the larger of two figures: its own row's,
  and the sum of the limits of the children it starts in turn with the
  room the kit's own figures leave. The children are four of
  `hook.recovery-child` (the calls at `harness.ts:254` and `:264` and
  the two of the loop at lines 294 to 298) and one of
  `hook.recovery-replay` (line 308). The room is the kit's figure for
  `hook.claude-prompt` less the kit's five, 90 seconds at the frozen
  list's figures. A child's row that is raised then raises
  the registration with it, and the child's own limit, which names its
  row, is the one reached. Where one of those rows is turned off, the
  emit writes what the table gives a hook with no limit, the
  `hook.unlimited` row's figure.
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

- _The other 63 keys of the 108._ They bound lifecycle commands and reads
  of the host. Reopen: an instance reports a command ended by a limit it
  could not raise; that key's family is then filed.
- _The 141 keys of tests and probes, and the inventory over every shipped
  file._ They are core's own, and the inventory is an open set. Reopen: a
  shipped test's bound stops an instance's gate where the file's `scale`
  did not reach it.

**Execution plan:** The executor follows these steps in order; they were
observed at `77b5fc11e` on 2026-11-28 and read again at `cc3c6fe41` on
2026-12-13. A step's check is one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`; no
suite runs alone before the order's one complete run except to reproduce a
failure that run names.

1. The controls, before any source changes. Record the event that fired
   the trigger. Write `keys.json` and its digest. Write the cases of
   criteria 1 to 3 and run each alone; each row whose control says it
   fails at the base fails there, and each row that holds at the base is
   shown failing under its named fault. A row that does neither goes back
   to planning with its output, and the order stops. Count the files this
   order edits and record the count.
2. `packages/skeleton/src/time-limits.mjs`: the 45 rows.
3. The sites, a family at a time: the drive's, the worker's, the
   discovery check's, the hooks'.
4. `packages/compiler/src/harness.ts`: the registration's times.
5. `node scripts/harness.mjs emit`, `npm run sync`, `npm run meta`.
6. Write-backs, then the handoff sequence of §Discipline.

**Deliverables:** the frozen list; the rows; the sites' reads; the
registration's times; the cases; the write-backs.

**Acceptance criteria (all required)**

1. Every key of the frozen list is a row an owner can see. This criterion
   is a list frozen at a named revision: `docs/evidence/WO-317/keys.json`,
   built at step 1 from WO-288's table. Command:
   `npm test -- --only configuration-root`.

   | Given | Then |
   | --- | --- |
   | `npm run limits` in a fixture root with no limits file | its output holds one row for each key of the list, with that key's figure |
   | the same command with a file that sets `drive.git-read` to 20000 | that key's row gives 20000 as this root's figure |

   Control: both rows fail at the base (checked at `cc3c6fe41`: the
   listing prints 39 keys and none opens `hook.`, `worker.`, `drive.` or
   `discovery.`).

2. The figure in the instance's file is the one the site applies. Each
   row sets a key to 200 ms in a fixture root and gives the site a child
   that answers after one second. Supported input: the limits file a root
   owns. Commands: `npm test -- --only harness-fixtures` for the drive's
   and the hook's rows; `npm test -- --only skeleton` for the worker's and
   the discovery check's.

   | Given | Then |
   | --- | --- |
   | `drive.git-read` at 200 ms, and the route's Git read of the order's branch | the read is ended before the child answers |
   | the same | the failure names `drive.git-read` and `docs/control/time-limits.json` |
   | `worker.git` at 200 ms, and the worker transport's Git read | the read is ended before the child answers |
   | the same | the failure names `worker.git` and the file |
   | `discovery.check` at 200 ms, and a discovery check whose command answers after one second | the check is ended before the command answers |
   | the same | the failure names `discovery.check` and the file |
   | the hook row that bounds the replayed child at `harness.ts:312`, at 200 ms | the child is ended before it answers |
   | the same | the failure names that key and the file |
   | a file with `"enforce": false` and the same four children | none is ended |

   Control: rows 1 to 8 fail at the base, where each site applies its own
   figure of 10, 5, 5 or 30 seconds whatever the file holds, so the child
   answers and no failure is reported (checked at `cc3c6fe41`:
   `drive-route.mjs:72` and `:379`, `worker-transport.ts:1271`,
   `discovery.ts:328`, `harness.ts:312`). Row 9 holds at the base for the
   same reason and fails where a row is applied with enforcement turned
   off.

3. The time an emit registers for a hook comes from the table. The four
   registrations and the row of each are those the Design names.
   Supported input: the limits file a root owns. Command:
   `npm test -- --only harness-fixtures`.

   | Given | Then |
   | --- | --- |
   | a fixture root with no limits file, after `node scripts/harness.mjs emit` | each hook's registered time equals its row's figure in whole seconds |
   | the same root with a file that sets `hook.claude` to 45000, after an emit | each hook of `.claude/settings.json` other than the prompt hook is registered at 45 |
   | the same file, after an emit | the prompt hook's, the Codex hooks' and the target worker's registered times are unchanged |
   | a file that sets `hook.claude-prompt` to 900000, after an emit | the prompt hook's registered time is 900 |
   | a file that sets `hook.recovery-child` to 300000 and no other key, after an emit | the prompt hook's registered time is 1320: four of that figure, the replay's 30 and the room of 90 |

   Control: rows 2, 4 and 5 fail at the base, where each registration's
   time is a figure in the source (checked: 600 and 15 at
   `harness.ts:1684-1693`, 30 at `:1745`, 15 at `:2119` and `:2129`).
   Row 5 also fails under the fault that writes the prompt hook's
   registration from its own row alone: the host would end the hook at
   600 seconds while its children were allowed 1,230, and name no row.
   Row 1 is met at the base only by figures that happen to agree and
   fails under the fault that changes a row without its site. Row 3 holds
   at the base and fails where one row's figure is written to every hook.

**Preflight:** `npm test -- --only configuration-root`,
`npm test -- --only harness-fixtures`, `npm test -- --only skeleton`,
`npm test -- --only compiler`.

**Evidence gate:** under `docs/evidence/WO-317/`: the event that fired the
trigger; `keys.json` and its digest; the decisions, with each control's
failing output and the count of files edited; the handoff's complete run,
review run and document gate.

**Write-back duty:** `docs/KIT.md`, its account of the table of limits
(the families and their rows, the discovery check's among them). The release's Read before upgrading
says which limits an instance can now set and how a miss names its row.

**Known issues and carry-ins:**

- Why a discovery check runs past five seconds under the gate's load is not established. This order makes the bound the owner's to raise and makes its miss name its row; it changes no figure, so core's gate meets the same miss until core's owner raises that row in core's own file. Reopen: after this order's release a complete run is recorded failing on `discovery.check` with the row raised.
- The frozen list is taken from an order that did not close. A key whose site does not exist on `main` at activation is recorded in the decisions and left out, and the list's digest is taken after that.
- WO-288's worktree reads its limits through helpers `main` does not have (`childLimit`, `servedTimeout`). This order uses `timeLimit` and `timeLimitMiss`, which `main` has, and adds one wrapper for a child process.
- The count of files is not known at filing. By the search above it is at most 73. Reopen: step 1 counts more than 40, and the order is then cut by family before it starts.
- Where WO-288 integrates `main` after this order, its own table stands, as its direction says of a port.

**Non-goals:** the other 63 keys; tests' and probes' limits; the inventory
over every shipped file; any change to a figure; the gate's rows.

**Operator-review assumptions:** the kit's figures do not change; an
instance's file sets them; the order runs only if WO-288 does not ship
Part D itself.
