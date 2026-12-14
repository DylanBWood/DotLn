# WO-347 — The owner sets the host's lane capacity with a kit command, and a start and a memory stop say whether it was set or derived (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. `node scripts/harness.mjs lanes` gains
one form, and the lane record, the wrapper's start line and a memory
stop's line each gain one field. A reader of those lines that expects no
new field is the only thing that could differ. The classification is
assigned at activation under the standing opt-out default.
**Judged base:** `cc3c6fe41`.
**Cost:** Adds an estimated 60 to 100 production lines in
`scripts/harness.mjs`, `scripts/lib/host-lanes.mjs`,
`scripts/lib/bounded-command.mjs` and `scripts/lib/process-monitor.mjs`.
It removes a restore that an instance has made by hand each time: a
script in session scratch that imports the kit's host lock and writer,
run on its owner's word.
**Nomination provenance:** Two entries an instance wrote for core, of
2026-12-02 and 2026-12-09, read against this repository's source by the
planning pass of 2026-12-13
([the pass document](../planning/passes/standard-pass-instance-returns-2026-12-13.md#orders-filed-and-amended)).
**Depends on:** none.
**Recommended placement:** after WO-348. It blocks no instance's next
order: the instance's own route stands until this is released.
**Architecture:** [How work runs](../product/14-how-work-runs.md#4-how-the-queue-runs),
section 4: a setting is the owner's alone, and the kit gives him one
command for it.

**Objective:** The owner of a host sets its lane capacity with one kit
command. When the record is lost and the kit derives the capacity again,
the next start and the next memory stop say so in their own lines.

**Observed gap (dated 2026-12-13 at `main` `cc3c6fe41`, v1.14.0):**

- The host's lane capacity is one record, `lane-capacity.json`, in the
  kit's host folder under the system's temporary directory
  (`hostStateRoot`, `scripts/lib/host-resources.mjs:183-195`). Where the
  record is missing, the next acquisition writes the capacity the kit
  derives from the processor count (`capacityUnderLock`,
  `scripts/lib/host-lanes.mjs:27-35`), and that file reads like any
  other.
- Every task's memory budget is the host's memory times a share, divided
  by that capacity (`memoryBudgets`,
  `scripts/lib/host-resources.mjs:210-222`). A registered gate command
  declares no memory need, so a test that needs several times one lane's
  budget fits only where the owner lowers the capacity for the host.
- No kit command sets it. `node scripts/harness.mjs lanes --set 1`
  prints `usage: harness lanes` at this commit.
- An instance reported both halves. Its owner had recorded one lane for
  such a test. The system made the temporary folder again, the kit wrote
  the derived capacity, and the wrapper's start line gave each task a
  fraction of what the test needs. A stop there would have named the
  budget and not the lost record. Each restore ran a script in session
  scratch.

**Design (scope discipline):**

- **The command.** `node scripts/harness.mjs lanes --set <n>` takes an
  integer from one through eight. Under the host's `lanes` lock it
  refuses while any lane is held, naming the holders as `lanes` prints
  them, and otherwise writes the record with the capacity, the source
  `owner` and the time. It prints what `lanes` prints. The capacity is a
  setting of the host's owner: a session runs the command on the owner's
  word, and the kit guide says so.
- **The source.** A record the kit derives carries the source `derived`.
  A record with no source, written before this release, reads as
  `unstated`. `lanes` prints the source beside the capacity.
- **The two lines.** The wrapper's `bounded-start` line and a
  `memory-budget` stop's line carry `hostLanes`, the capacity in force,
  and `laneCapacitySource`. A session that meets a memory stop reads
  there whether the capacity was the owner's or the kit's.
- **Alternatives not taken.**
  - _A gate command that declares the memory it needs and holds several
    lanes while other tasks run beside it._ It differs on what changes:
    the scheduler and every lane holder, against one record. Reopen: a
    second registered command is recorded needing more than one lane's
    budget on a host whose owner keeps more than one lane.
  - _The record kept outside the temporary directory._ It differs on
    where the kit writes on a host: a new root for the outside-write
    stops and for the prune. Reopen: after this order's release a gate is
    recorded running under a derived capacity where an owner's record
    had stood.
  - _A capacity the root declares in its budgets file, compared with the
    record at each start._ It differs on where a host's value is stated:
    in each repository on it. Reopen: the same observation.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run criterion 1's row 1 and criterion 2's rows 1 and 3
   at that base and keep the outputs. If a control fails to show its
   named failure, record the output in a decision and in the standing
   file, end the dispatch without a handoff and return the order for
   amendment.
2. Build the command and the source, then the two lines and the guide's
   passage. For each, run the clean cases first and then the controls
   that plant a fault, and keep both outputs for the handoff.
3. Run the Evidence gate.

**Acceptance criteria (all required)**

1. The command sets the record, and only while no lane is held.
   Supported input: a fixture host folder, as this suite's cases already
   give one to the lane functions; the command's arguments as typed.
   Command: `npm test -- --only runner-fixtures`, cases of
   `scripts/test-host-guard.test.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a host folder with no lane held, and `lanes --set 1` | the command exits 0 |
   | the same folder after that command | `lane-capacity.json` holds the capacity 1 |
   | the same record | its source is `owner` |
   | `lanes` after that command | it prints the capacity 1 with the source `owner` |
   | a lane is held, and `lanes --set 2` | the command is refused and names the holder |
   | the record after that refusal | it is unchanged |
   | `lanes --set 0` | the command is refused |
   | `lanes --set 9` | the command is refused |

   Control: rows 1 to 4 fail at the base, where the command prints
   `usage: harness lanes` (run by the pass at `cc3c6fe41`); the
   executor's first step runs row 1 there. Rows 5 and 6 fail under the
   planted fault that skips the read of the holders. Rows 7 and 8 fail
   under the fault that drops the range check. The executor plants both
   when the command exists and records each row failing.

2. A start and a memory stop say whose capacity is in force. Supported
   input: a fixture host folder; a command run under the wrapper; a task
   stopped at its memory budget in a fixture. Command:
   `npm test -- --only runner-fixtures`, cases of
   `scripts/test-host-guard.test.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a host folder with no record, at its first acquisition | the record written has the source `derived` |
   | a record with no source | `lanes` prints the source `unstated` |
   | a command started under the wrapper with a derived record | its `bounded-start` line holds `"laneCapacitySource":"derived"` |
   | a command started under the wrapper with an owner's record | its `bounded-start` line holds `"laneCapacitySource":"owner"` |
   | the same start line | it holds `hostLanes` with the capacity in force |
   | a task stopped at its memory budget under a derived record | its `memory-budget` line holds `"laneCapacitySource":"derived"` |
   | an owner's record of one lane, the record removed, then an acquisition | the record written has the source `derived` |

   Control: rows 1, 3 and 6 fail at the base, where no file of the lane
   record, the wrapper or the monitor holds `laneCapacitySource` (checked
   at `cc3c6fe41`); the executor's first step runs rows 1 and 3 there.
   Rows 2, 4, 5 and 7 fail at the base with them. Row 4 also fails under
   the planted fault that writes `derived` for every record, and row 7
   under the fault that keeps the last source in memory across the loss.

3. The kit guide names the command and what a lost record does.
   Supported input: `docs/KIT.md` at the candidate. Command:
   `npm run test:docs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the guide's passage on host lanes | it holds `node scripts/harness.mjs lanes --set` |
   | the same passage | it holds `derived again` |

   Control: both rows fail at the base (checked at `cc3c6fe41`:
   `docs/KIT.md` holds neither fragment).

4. Write-backs land in the affected product documents and in
   `docs/evidence/WO-347/decisions.md`; the decisions index is refreshed.

5. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only runner-fixtures`.

**Evidence gate:** under `docs/evidence/WO-347/`: the decisions, with each
control's failing output; the handoff's complete run, review run and
document gate.

**Write-back duty:** `docs/KIT.md`, the passage on host-lane waiting and
the command table that lists `node scripts/harness.mjs`; the usage line
of `scripts/harness.mjs`. The release's Read before upgrading says that a
record written before this release reads as `unstated` until its owner
sets it again with the command.

**Known issues and carry-ins:** A lost record is still derived again, and
the first gate after the loss runs at the derived capacity unless a
session reads the start line. The command checks no capture of the
owner's words.

**Non-goals:** A memory need declared by a gate command, a scheduler that
holds several lanes for one task, the place of the host folder, and the
shares in the budgets file.
