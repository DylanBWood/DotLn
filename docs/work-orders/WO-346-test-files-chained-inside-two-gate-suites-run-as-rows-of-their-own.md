# WO-346 — Test files chained inside two suites run as gate rows of their own, and a failed source reader starts once more (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** machinery
**Review ladder:** paired
**Release classification:** patch. Core's own gate schedule changes, and
both suites are core-only rows. In an instance the kit's source reader
starts once more where it failed before, and prints that it did. The
classification is assigned at activation under the standing opt-out
default.
**Judged base:** `ba2a2e7af`.
**Cost:** Removes four lines of `scripts/test-resume.sh` and one import of
`scripts/test-plan-refutation.mjs`, and adds an estimated 20 to 40 lines
of rows to the runner's table and cases to its fixtures, and an estimated
20 to 30 lines to the source reader. It removes about
ten minutes in which every complete run executes one process and nothing
beside it: the `resume` preflight took 2.8 to 3.8 minutes in the complete
runs on record from 2026-11-13 to 2026-11-29 and 13.5 to 14.0 minutes in
the three of 2026-12-11 and 2026-12-12, and no other task ran during it. An
order owes one complete run at its final review, and the 21 orders reviewed
since 2026-11-29 made 3.8 each. It also
removes the complete run that the reader's fault costs when it comes: the
run of 2026-11-18 took 53 minutes, failed on that fault alone and was made
again.
**Nomination provenance:** The reading of the gate record on 2026-12-13 and
its worker's study of the tasks that grew
([the pass document](../planning/passes/standard-pass-instance-returns-2026-12-13.md#orders-filed-and-amended)),
under the map's standing candidate for the gate's structure (register row
FUP-e96221b106cd136a). The reader's second start was a part of the
withdrawn WO-355. Its ground is the reopening condition of
[WO-287-D072](../evidence/WO-287/decisions.md#wo-287-d072--the-repairs-third-complete-run-failed-one-case-on-a-write-error-inside-typescripts-api-channel-the-case-and-its-whole-suite-then-passed-alone),
which occurred on 2026-12-15.
**Depends on:** none.
**Recommended placement:** third, after WO-345. Every order behind it
runs the shorter gate.
**Architecture:** [How work runs](../product/14-how-work-runs.md#2-what-a-criterion-is),
section 2: a criterion's verdict is a function of the tree, so this order
judges the schedule the table builds and reports the run's time without
judging it.

**Objective:** The gate's preflight runs the lifecycle's fixtures alone.
Each test file that the `resume` and `plan-refutation` suites chained
inside their own command runs as one task of its own beside the product
suites, with its cases timed in the gate record. A source reading whose
channel fails once is made again, so that a complete run no longer fails
on it.

**Observed gap (dated 2026-12-13, and read again on 2026-12-21 at `main`
`ba2a2e7af`, v1.18.0):**

- `scripts/test-resume.sh:26-33` runs eight node files before the shell's
  own fixtures, four of them with `node --test`. The `resume` row is a
  preflight (`scripts/test-runner.mjs:687-693`), and every row that is no
  preflight and no build waits for each preflight
  (`scripts/test-runner.mjs:2553-2562`). While the shell runs, nothing
  else does.
- The gate record's complete runs show the cost. The `resume` task took
  2.8 to 3.8 minutes in the sixteen runs of 2026-11-13 to 2026-11-18, 7.5
  to 9.4 minutes in the six of 2026-12-07 to 2026-12-09, after WO-319
  added the re-cut cases to `scripts/test-judgments.mjs`, and 13.5 to 14.0
  minutes in the three of 2026-12-11 and 2026-12-12, after WO-301 added
  `scripts/test-phase-result.mjs`. The first product suite started 15.0
  to 15.5 minutes into the last three runs and 3.9 to 5.2 minutes into
  those sixteen. The last three runs took 71.1, 74.0 and 76.4 minutes.
- `scripts/test-plan-refutation.mjs:9991-9992` imports and runs the
  review helper's cases from `scripts/test-review-worker.mjs`. The
  `plan-refutation` task took 1.9 to 4.3 minutes in all but one of the
  complete runs on record before 2026-12-06, and 6.1 to 25.6 minutes in
  the ten from that day, after WO-300 replaced those cases with ones that
  run the public command.
- A task whose command does not hold `--test` records one time for the
  whole task (`scripts/test-runner.mjs:1327`). The record could not say
  which cases grew, and the pass of 2026-12-13 spent a worker's study to
  find out.
- The reader that parses source for four of the kit's checks starts
  TypeScript's compiler and talks to it over a channel
  (`packages/skeleton/src/source-reading.mjs:375-450`). That channel ended
  in `EBADF` on 2026-11-12, in a complete run on 2026-11-18 and in a count
  on 2026-12-15, and each rerun passed. Its cause is not known: eight
  repeats of that count did not show it again. The fault has two shapes. A
  failed read or write carries it as its `code`. A failed answer to one of
  the compiler's own calls has no `code` and names it in the message, as on
  2026-11-18.

**Design (scope discipline):**

- The four files the shell runs with `node --test`, and
  `scripts/test-review-worker.mjs`, each become one task of the runner's
  table, run with `node --test`. The shell and the planning suite no
  longer run them.
- The four lifecycle tasks belong to the `resume` suite and the review
  helper's task to `plan-refutation`, so `npm test -- --only resume` and
  `npm test -- --only plan-refutation` select what they select today, and
  no order's Preflight field or criterion changes its command. None of
  the five is a preflight: each waits for the preflight as a product
  suite does. The `resume` task stays a preflight and keeps the shell's
  own fixtures, so a broken lifecycle still stops a run before the
  product suites start.
- The four files the shell runs with its own temporary root
  (`scripts/test-resume.sh:26` and `:31-33`) stay in the shell.
- The shell unsets `DOTLN_ACCOUNT_LABEL`, `CLAUDE_EFFORT`,
  `CODEX_THREAD_ID` and `COPILOT_AGENT_SESSION_ID` before it runs
  anything (`scripts/test-resume.sh:3-5`). A task of the table is started
  with the caller's `CLAUDE_EFFORT` and `DOTLN_ACCOUNT_LABEL`, and with
  neither of the other two (`suiteEnvironment`,
  `scripts/lib/suite-evidence.mjs:25`). The four lifecycle tasks are
  therefore started with `CLAUDE_EFFORT` and `DOTLN_ACCOUNT_LABEL` unset,
  as the shell starts those files today. The review helper's task keeps
  the environment the planning suite's task has today.
- The handoff reports, from the record of its own complete run, the
  `resume` task's time, the minute the first product suite started and
  the run's time, beside the three runs named above. The figures are
  reported and no criterion judges them.
- **A failed reading is made once more.** Where the channel fails with
  `EBADF` in either shape, `sourceTrees` closes the compiler, starts it
  again, once, and writes one line to the error stream that says so. A
  second failure is the error, and any other error is thrown at once. The
  checkpoint `refs/dotln/checkpoint/WO-355/3` holds a reviewed version of
  this with its cases, which printed the line in one check alone. It stands
  in this order because both parts end what a complete run wastes, and an
  order of its own would pay a whole cycle for some 20 lines.
- **Alternatives not taken.**
  - _A rerun of the suite that failed._ It differs on what is repeated:
    every case of the suite, by a session that has to read the failure
    first. Reopen: the line is recorded in two complete runs in a row.
  - _Dropping the `resume` row's preflight._ It differs on whether a
    broken lifecycle stops a run early. The fixtures that remain are the
    ones that reason names. Reopen: the `resume` task is again recorded
    over ten minutes in a complete run.
  - _Letting the rows that hold the whole host run beside others._
    `sync-fixtures` and `worktree-integration` ran alone for 16 of the 76
    minutes of the newest run, and for 11 to 16 minutes in November. Each
    declares why it holds the host
    (`scripts/test-runner.mjs:790-792` and `:1057-1062`). It differs on
    what is risked: a time limit ended early under load. Reopen: one of
    the two is recorded over fifteen minutes in a complete run.
  - _Making the cases cheaper._ The study measured about 8 s for each
    re-cut case, 0.26 s for each phase record a fixture writes through a
    helper process and 0.3 s for each launch through `npm`. It differs on
    what changes, the tests or the schedule. Reopen: the first three
    complete runs after this order's release are recorded longer than 65
    minutes.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run criterion 1's rows 1 to 5 and criterion 2's rows 1
   and 2 at that base and keep the output. If a control fails to show its named failure, record the
   output in a decision and in the standing file, end the dispatch
   without a handoff and return the order for amendment.
2. Add the five tasks and remove the chained runs, then build the second
   start. For each, run the clean cases first and then the controls that
   plant a fault, and keep both outputs for the handoff.
3. Run the Evidence gate, and read the three figures the handoff reports
   from the complete run's record.

**Acceptance criteria (all required)**

1. Each test file a suite's command chained at the base is run by one
   task of its own, after the preflight. The list is frozen at
   `ba2a2e7af` from the two places that chain a file run with the test
   runner: `scripts/test-resume.sh:27-30` and
   `scripts/test-plan-refutation.mjs:9991-9992`. Supported input: the
   tasks the runner builds from its own table (`expandSuiteTasks`), the
   environment it starts a task with, and the text of the two chaining
   files. Command:
   `npm test -- --only runner-fixtures`, cases of
   `scripts/test-runner.test.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the tasks of a complete selection | exactly one task's command names `scripts/test-retained-records.mjs` |
   | the same tasks | exactly one task's command names `scripts/test-judgments.mjs` |
   | the same tasks | exactly one task's command names `scripts/test-phase-result.mjs` |
   | the same tasks | exactly one task's command names `scripts/test-codex-background.mjs` |
   | the same tasks | exactly one task's command names `scripts/test-review-worker.mjs` |
   | those five tasks | each command holds `--test` |
   | those five tasks | none is a preflight |
   | the `resume` task | it is a preflight |
   | the tasks of a selection of `resume` alone | they include the four lifecycle files' tasks |
   | the tasks of a selection of `plan-refutation` alone | they include the task for `scripts/test-review-worker.mjs` |
   | the text of `scripts/test-resume.sh` | it names none of the four lifecycle files |
   | the text of `scripts/test-plan-refutation.mjs` | it names no `test-review-worker.mjs` |
   | the four lifecycle tasks, with `CLAUDE_EFFORT` and `DOTLN_ACCOUNT_LABEL` set in the caller | the environment each is started with holds neither |

   Control: rows 1 to 5 fail at the base (run by the pass at
   `cc3c6fe41` on the table's expansion with the `release` suite left
   out, since that suite's expansion needs a fixture template: no task's
   command names any of the five files). Rows 6, 9 and 10 fail at the
   base with them. Rows 11 and 12 fail at the base, where the lines
   cited above stand. Row 7 fails under the planted fault that marks one
   of the five a preflight. Row 8 holds at the base and fails under the
   fault that drops the preflight from the `resume` row. Row 13 fails
   under the fault that starts the four with the caller's environment.
   The executor's first step runs rows 1 to 5 at the base, and it plants
   the three faults when the tasks exist and records each row failing.

2. A source reading whose channel fails once returns its tree. Supported
   input: `sourceTrees` over one source, with `fs.readSync` or
   `fs.writeSync` made to throw as the row says and
   `syncBuiltinESMExports` called, which reaches TypeScript's channel; the
   reader has read one source before, so that no fault meets Node's own
   module loader. Command: `npm test -- --only comment-labels-fixtures`,
   cases of `scripts/test-comment-labels.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the first read throws `EBADF` | the source's tree is returned |
   | the third write throws `EBADF`, so that the error has no `code` | the source's tree is returned |
   | the first row's fault, in a process of its own | one line of its error stream says that the source reader was started again |
   | every read throws `EBADF` | the error is thrown after two starts |
   | the first read throws `EIO` | the error is thrown after one start |

   Control: rows 1 and 2 fail at the base (run by the pass at `ba2a2e7af`:
   each throws after one start, the second with the message ``Error calling
   callback `readFile`: EBADF`` and no `code`), and rows 3 and 4 with them.
   Row 5 holds at the base. When the second start is built, row 2 also
   fails under the planted fault that reads `code` alone, row 3 under the
   one that starts again in silence, row 4 under the one that starts again
   without end, and row 5 under the one that starts again after any error.

3. Write-backs land in the affected product documents and in
   `docs/evidence/WO-346/decisions.md`; the decisions index is refreshed.

4. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only runner-fixtures`,
`npm test -- --only resume`, `npm test -- --only plan-refutation`,
`npm test -- --only comment-labels-fixtures`.

**Evidence gate:** under `docs/evidence/WO-346/`: the decisions, with the
base control's output and the three figures read from the complete run's
record; the handoff's complete run, review run and document gate.

**Write-back duty:** None is known: `docs/KIT.md`, `docs/PLAYBOOK.md` and
product documents 07 and 14 name none of the five files at the base. A
sentence found to describe what the two suites run is corrected where it
stands.

**Known issues and carry-ins:** The five tasks add their work to the
minutes in which the product suites run, so the run does not shorten by
the whole of what leaves the preflight. The planning suite's task and the
review helper's task run at once and each launches processes of its own.
The review helper's file runs today after the planning suite's own
fixtures. Run whole by itself at `cc3c6fe41` under the kit's bounded
probe, it passed: 100 cases in 8 min 46 s.

**Non-goals:** The cases themselves, the four files the shell runs with
its own root, the rows that hold the whole host, the time limits, any
judgment of a run's time, and the cause of the reader's fault.
