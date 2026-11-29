# WO-299 — The status command reads a long gate record a tree at a time (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** patch. The meter that `resume: status` prints
one line from reads the gate record one tree's archive at a time and keeps
of each row only what it reads, where it loaded every archive whole. What
the status command and the meter print is unchanged. No refusal, failing
check or fixed figure is added. Assigned at activation under the standing
opt-out default.
**Cost:** Removal line: deletes the load of every gate's detail from every plain
status command: one call, `readGateChecks(root)` at
`scripts/lib/meta.mjs:1893`, which on core's record of 2026-11-19 (3,313
archives, 546 MB) cost that command 2,235 MB against 907 MB without it
(WO-288-D045). Adds one function, a scan of the record, one reducer of a
row and about nine cases. Adds no command, no record type and no stop.
`packages/skeleton/src/gate-evidence.mjs` is a registered
evidence source (`scripts/lib/evidence-sources.mjs:90`, as Astra read it in
round 7): the editions it stales are re-minted with `npm run sync`. One
complete review run at handoff. Wall-clock, tokens and steps are unknown
until run.
**Nomination provenance:** the operator's direction that what a pass finds
goes into an order, given when the document gate of the pass of 2026-11-16
was stopped on a memory budget (ignored capture SHA-256
`84972ad445b30ba70a2e3779715c0fa5981d2be767fe59a39e6b72c563de8302`, as
WO-288 cites it), built as Part E of WO-288 and unshipped while that order
did not close. The room filed this port so that a release held by that
stop waits on no part of WO-288. Its subject follows WO-288-D045, which
three seats checked in round 7: the console task's largest process was
the plain status command, and no console case starts the planning check.
**Depends on:** none.
**Recommended placement:** on its trigger, and then next. The trigger is
either of two recorded events: two consecutive stops of the document
gate's `console-docs` task at its recorded memory limit, in any worktree
or on `main`; or a report from an instance, with its evidence kept, that
the plain status command was slow or was stopped for memory. Until one
occurs this order is not started. The first last occurred on 2026-11-24.

**Objective:** A release is not held because the console's document task
ran out of memory reading a record nobody asked it for. The status command
prints what it prints today and no longer holds every gate's detail to
print one line of it.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):**

- The plain status command reads the meter. `scripts/resume.mjs` (lines
  2001 to 2006) appends `metaHealth(await collectMeta(repoRoot))` to every
  status that is not `--json`, in a root with a budgets file.
- The meter reads the whole gate record. `collectMeta` calls
  `readGateChecks(root)` (`scripts/lib/meta.mjs:1893`). That reader reads
  the hot index first, then parses every archive and joins all rows in
  one array, sorted by the time each was recorded
  (`packages/skeleton/src/gate-evidence.mjs:1122-1144`). The meter's one
  line is `Process health: …` (`scripts/lib/meta.mjs:2826`).
- The reader reads the hot index first for a reason it states: "Writers
  archive evictions before replacing the hot index. Reading the hot rows
  first therefore cannot miss a row moved during this observation"
  (`gate-evidence.mjs:1124-1126`).
- The console's document task starts that command. Its command cases list
  `node scripts/resume.mjs status`
  (`packages/console/test/console-commands.test.ts:318`) and a document
  case runs it (lines 497 to 515, as Sol and Astra traced it in round 7).
- WO-288 measured it. At that order's base the task's largest process in
  the run it profiled was 2,614 MiB, the plain status command; with this
  change and a shared index the task's middle peak fell from 2,909 MiB to
  1,244 MiB of a budget of 3,686 MiB (WO-288-D045). WO-288-D047 adds that
  the run the guard stopped has no record of its processes.
- The stop has held a gate. On 2026-11-24 the document gate stopped the
  task at 3.92 GB against 3.87 GB in two runs of two
  ([the pass of 2026-11-23](../planning/passes/the-kit-keeps-working-2026-11-23.md),
  its validation). It passed inside two full runs on 2026-11-25.

**Design (scope discipline):**

- **A scan that hands rows on.** The gate record gets a scan. It reads the
  hot index first and keeps those rows; it then reads one archive, hands
  each of its rows to its caller and lets the archive go before it reads
  the next; and it hands on the kept hot rows last. A row held both in an
  archive and in the hot index is handed on once.
- **The meter keeps what it reads.** `collectMeta` takes its rows through
  the scan and keeps of each row the fields the meter reads. Which fields
  those are is established at step 1 from the meter's own reads; WO-288's
  worktree drops four fields of gate detail and keeps of each task in a
  timeline its `executed` field alone (`meterGateRow` in that worktree's
  `scripts/lib/meta.mjs`), and that is the starting point. The reduced
  row keeps a timeline's count of executed tasks, which the base's meter
  reads where a gate's row holds no `freshSuites`
  (`scripts/lib/meta.mjs:2076-2086`).
- **The whole reader stays** for the callers that need a gate's detail,
  and returns what it returns today.
- **What is printed does not change.** Every figure the meter takes from
  the gate record, and the status line, are those the base prints for the
  same record. A damaged record ends the status command as it does at the
  base.
- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

Rejected:

- _The console's document cases share one index and start no planning
  check_, the subject this number first had. No console case starts the
  planning check at the base, so that half has no control. The shared
  index is the first known issue.
- _A criterion on the task's peak memory._ WO-288's own design rejected a
  gate case that asserts a memory figure, and D045 kept to it: the peaks
  before and after are the evidence.
- _Rewriting the whole reader as the scan._ The other callers would then
  change with no gain to them.
- _Raising `memory.gateShare`._ That setting is the owner's.

**Execution plan (the executor follows these steps in order; observed at
`77b5fc11e`, 2026-11-28):** A step's check is one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`; no
suite runs alone before the order's one complete run except to reproduce a
failure that run names.

1. The controls, before any source changes.
   - Record the event that fired the trigger: the two stops from the
     gate's own record, or the instance's evidence.
   - Build the fixture record of criterion 1 with `recordGateChecks`. Run
     the base's `collectMeta` and `metaHealth` over it, and again over the
     same root with its archive directory removed, and freeze what they
     return for each of the two roots in
     `docs/evidence/WO-299/meter-base.json`.
   - Record the base's exit and error output for criterion 4's damaged
     record, and show there that the output is `error: ` followed by the
     message `readGateChecks` throws for that root in the same run.
   - Write the case of criterion 2 against `collectMeta` and show it
     failing at the base. Write the cases of criterion 3 so that each
     takes the reader under test as an argument, and run them at the base
     against the whole reader adapted as a scan,
     `(root, visit) => readGateChecks(root).forEach(visit)`. The rows
     whose control says so fail there.
   - A row that neither fails at the base nor fails under its named fault
     goes back to planning with its output, and the order stops.
2. `packages/skeleton/src/gate-evidence.mjs`: the scan.
3. `scripts/lib/meta.mjs`, `collectMeta`: the rows through the scan, each
   reduced to what the meter reads.
4. `npm run sync` and `npm run meta`.
5. The handoff sequence of §Discipline.

**Deliverables:** the scan; the meter's reduced row; the frozen base
figures; the cases; the recorded peaks.

**Acceptance criteria (all required)**

1. The meter prints what it printed. This criterion is a list frozen at a
   named revision: the base's own output for the fixture, frozen at step 1
   before any source changes. Supported input: a gate record the kit's own
   writer wrote, in a root with a budgets file. The fixture holds rows in
   two trees' archives whose recorded times interleave, a legacy archive,
   and a hot index that repeats one archived row, and gives every field
   the meter reads a value that changes a figure. One order's last
   executed `npm test` row with exit 0, the row whose tasks the meter
   counts (`scripts/lib/meta.mjs:2023-2027` and `:2062-2086`), holds no
   `freshSuites` and a timeline of four tasks of which three were
   executed, so that a timeline cut to one flag, or to its length,
   changes a figure. Command:
   `npm test -- --only process-debt`, cases of
   `scripts/test-process-debt.mjs` beside its existing `collectMeta`
   cases.

   | Given | Then |
   | --- | --- |
   | `collectMeta` over the fixture record | each figure it takes from the gate record equals the frozen one |
   | `metaHealth` over that result | the line equals the frozen one |
   | `collectMeta` over the same root with its archive directory removed | each such figure equals the one step 1 froze for that second root |

   Control: the rows hold at the base, where the list was frozen. Each
   fails under the fault that drops one field from the reduced row, one
   fault for each field the row keeps, and under the fault that hands
   rows to the meter in archive order where a figure depends on recorded
   time. The executor's first step plants each.

2. The meter reduces one archive's rows before it reads the next.
   Supported input: a record of three trees' archives that the kit's own
   writer wrote, read through `collectMeta`, with the reads of the archive
   files and the reductions of rows observed in the order they happen.
   Command: `npm test -- --only process-debt`.

   | Given | Then |
   | --- | --- |
   | `collectMeta` over that record | every detailed row of the first archive is reduced before the second archive is read |
   | the same call | every detailed row of the second archive is reduced before the third is read |
   | the source of `scripts/lib/meta.mjs` | it holds no call of `readGateChecks` |

   Control: rows 1 and 2 fail at the base for the reason this order
   exists: `collectMeta` calls the whole reader
   (`scripts/lib/meta.mjs:1893`), which reads every archive before the
   meter sees a row, and it reduces none. Both also fail under the fault
   Astra named in round 9: a collector that calls the new scan, saves
   every detailed row and reduces them together at the end. Row 3 fails
   at the base (lines 44 and 1893). How the case observes the reads and
   the reductions is settled at step 1 and shown failing at the base
   before any source changes; the runtime's method mock on the file read,
   with a reducer the meter takes as an option, is one way.

3. The scan holds one archive at a time and loses no row. The case takes
   the reader under test as an argument. Supported input: a record the
   kit's own writer wrote. Rows 1, 2, 4 and 5 leave it unchanged while the
   scan runs. Row 3 changes it by the writer's own move: a call of
   `recordGateChecks` that evicts a hot row into its tree's archive
   (`gate-evidence.mjs:1225-1257`). No row names an archive by its place
   in the directory, whose order is the file system's (line 1133): the
   archive read first is the one whose row the scan hands on first.
   Command: `npm test -- --only runner-fixtures`, a case of
   `scripts/test-runner.test.mjs`, where WO-288's worktree holds a case of
   this kind (line 6734 there).

   | Given | Then |
   | --- | --- |
   | a record of three trees' archives, with each read of an archive file observed, at the moment the scan hands on the first row it took from an archive | one archive file has been read and the two others have not |
   | a row held in an archive and in the hot index | it is handed on once |
   | a hot row that the writer evicts into the archive the scan read first, after the scan has read the hot index and that archive | it is handed on once |
   | the rows handed on for the fixture of criterion 1, sorted by recorded time | they equal what `readGateChecks` returns for it |
   | a file in the archive directory whose name is no archive's | no row of it is handed on |

   Control: row 1 fails at the base for the reason this order exists: the
   whole reader, adapted as a scan, has read all three archive files
   before it hands on any row (checked: `gate-evidence.mjs:1137-1140`).
   The case observes the reads in the way step 1 settles for criterion 2.
   Row 1 does not ask that a row recorded after the scan began is handed
   on: a row the writer moves into an archive was in the hot index the
   scan read first, and a row new to the record reaches an archive only
   when later rows push it out of the hot index's 256 (line 1106). Rows 2
   to 5 hold at the base with the adapted reader. Row 2 fails under the
   fault that does not deduplicate; row 3 under the fault that reads the
   hot index last, where Sol's in-memory run of round 7 returned no row;
   row 4 under the fault that skips the legacy archive; row 5 under the
   fault that reads every file. The executor's first step plants each.

4. The status command ends as it did on a record it cannot read.
   Supported input: a fixture root with a budgets file whose gate record
   holds one archive that is not JSON. Command:
   `npm test -- --only process-debt`.

   | Given | Then |
   | --- | --- |
   | `node scripts/resume.mjs status` in that root | its exit is the one step 1 recorded at the base |
   | the same command | its error output is `error: ` followed by the message `readGateChecks` throws for that root in the same run of the case |

   Control: both rows hold at the base (checked: `collectMeta` calls the
   reader outside any `try`, `scripts/lib/meta.mjs:1893`, and the command
   writes `error: ` with the thrown message and sets exit 1,
   `scripts/resume.mjs:3629-3633`), and fail under the fault that passes
   over a damaged archive, planted in the scan where the meter's read
   reaches it. Row 2 takes the message from the whole reader in the same
   run and saves no literal: the reader adds no text of its own for a
   file that is not JSON (`gate-evidence.mjs:1115-1120`), so the message
   is the runtime's and differs between versions of Node.

**Preflight:** `npm test -- --only process-debt`,
`npm test -- --only runner-fixtures`, `npm test -- --only console-docs`.

**Evidence gate:** under `docs/evidence/WO-299/`: the event that fired the
trigger; `meter-base.json`; the decisions, with each control's failing
output and the fields the reduced row keeps with the meter's read of
each; the `console-docs` task's peak as the document gate's own record
gives it, before and at the handoff, over the same record; the status
command's peak in the main checkout before and after, three runs each
under the bounded wrapper; the handoff's complete run, review run and
document gate. The peaks are evidence and no criterion. Where the
handoff's document gate is stopped on the same task again, the order goes
back to planning with the task's largest process named.

**Write-back duty:** none in the kit guide or product 07, which say
nothing of how the meter reads the record. The release's Read before
upgrading says that the status command no longer loads the whole gate
record, with the measured peaks.

**Known issues and carry-ins:**

- The console's document task also starts the index command several times (788 MiB in four processes in the run WO-288 profiled), and this order leaves that. Reopen: after this order the task passes four fifths of its budget on core's record, or is stopped again; the shared index is then filed alone, and it has a control, the count of index starts.
- Which process carried the stopped run over its budget is not recorded (WO-288-D047). Reopen: step 1's record of the trigger names another process as the largest.
- The gate record only grows: the writer moves evicted rows into archives and, by Opus's search in round 7, nothing deletes them. The trigger is therefore likely to fire, and the order it interrupts waits one cycle. The room kept the trigger. Reopen: the owner places this order unconditionally.
- The meter still parses each order's decisions whole. Reopen: the status command's peak in the main checkout is above half the `console-docs` task's budget after this order.
- WO-288's worktree holds a later form of this reader, and WO-307 reads the same record for its bare read. Whichever merges second keeps the hot index read first and the damaged-record behavior of criterion 4.
- `scripts/measure-gates.mjs` and the `correct` action of `scripts/resume.mjs` still load every archive. Reopen: either is stopped for memory.

**Non-goals:** the shared index; the planning check's own memory; a
damaged record reported as unavailable; the guard's memory message;
`memory.gateShare`; the other callers of the whole reader.

**Operator-review assumptions:** the order waits for one of its two
triggers; what the status command prints does not change.
