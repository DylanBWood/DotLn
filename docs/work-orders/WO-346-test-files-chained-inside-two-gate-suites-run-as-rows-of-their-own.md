# WO-346 — Test files chained inside two gate suites run as rows of their own (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** machinery
**Review ladder:** paired
**Release classification:** patch. Core's own gate schedule changes; no
command an instance runs behaves differently, and both suites are
core-only rows. The classification is assigned at activation under the
standing opt-out default.
**Judged base:** `cc3c6fe41`.
**Cost:** Removes four lines of `scripts/test-resume.sh` and one import of
`scripts/test-plan-refutation.mjs`, and adds an estimated 20 to 40 lines
of rows to the runner's table and cases to its fixtures. It removes about
ten minutes in which every complete run executes one process and nothing
beside it: the `resume` preflight took 2.8 to 3.8 minutes in the complete
runs on record from 2026-11-13 to 2026-11-29 and 13.5 to 14.0 minutes in
the three of 2026-12-11 and 2026-12-12, and no other task ran during it. Each order's
handoff, verification and final review pay for a complete run.
**Nomination provenance:** This pass's reading of the gate record and its
worker's study of the tasks that grew
([the pass document](../planning/passes/standard-pass-instance-returns-2026-12-13.md#orders-filed-and-amended)),
under the map's standing candidate for the gate's structure (register row
FUP-e96221b106cd136a).
**Depends on:** none.
**Recommended placement:** after WO-345. Every order behind it runs the
shorter gate.
**Architecture:** [How work runs](../product/14-how-work-runs.md#2-what-a-criterion-is),
section 2: a criterion's verdict is a function of the tree, so this order
judges the schedule the table builds and reports the run's time without
judging it.

**Objective:** The gate's preflight runs the lifecycle's fixtures alone.
Each test file that the `resume` and `plan-refutation` suites chained
inside their own command runs as one task of its own beside the product
suites, with its cases timed in the gate record.

**Observed gap (dated 2026-12-13 at `main` `cc3c6fe41`, v1.14.0):**

- `scripts/test-resume.sh:26-33` runs eight node files before the shell's
  own fixtures, four of them with `node --test`. The `resume` row is a
  preflight (`scripts/test-runner.mjs:687-693`), and every row that is no
  preflight and no build waits for each preflight
  (`scripts/test-runner.mjs:2563-2572`). While the shell runs, nothing
  else does.
- The gate record's complete runs show the cost. The `resume` task took
  2.8 to 3.8 minutes in the sixteen runs of 2026-11-13 to 2026-11-18, 7.5
  to 9.4 minutes in the six of 2026-12-07 to 2026-12-09, after WO-319
  added the re-cut cases to `scripts/test-judgments.mjs`, and 13.5 to 14.0
  minutes in the three of 2026-12-11 and 2026-12-12, after WO-301 added
  `scripts/test-phase-result.mjs`. The first product suite started 15.0
  to 15.5 minutes into the last three runs and 3.9 to 5.2 minutes into
  those sixteen. The last three runs took 71.1, 74.0 and 76.4 minutes.
- `scripts/test-plan-refutation.mjs:10053-10054` imports and runs the
  review helper's cases from `scripts/test-review-worker.mjs`. The
  `plan-refutation` task took 1.9 to 4.3 minutes in all but one of the
  complete runs on record before 2026-12-06, and 6.1 to 25.6 minutes in
  the ten from that day, after WO-300 replaced those cases with ones that
  run the public command.
- A task whose command does not hold `--test` records one time for the
  whole task (`scripts/test-runner.mjs:1337`). The record could not say
  which cases grew, and this pass spent a worker's study to find out.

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
  with the caller's `CLAUDE_EFFORT` and every `DOTLN_` variable, and with
  neither of the other two (`suiteEnvironment`,
  `scripts/lib/suite-evidence.mjs:25`). The four lifecycle tasks are
  therefore started with `CLAUDE_EFFORT` and `DOTLN_ACCOUNT_LABEL` unset,
  as the shell starts those files today. The review helper's task keeps
  the environment the planning suite's task has today.
- The handoff reports, from the record of its own complete run, the
  `resume` task's time, the minute the first product suite started and
  the run's time, beside the three runs named above. The figures are
  reported and no criterion judges them.
- **Alternatives not taken.**
  - _Dropping the `resume` row's preflight._ It differs on whether a
    broken lifecycle stops a run early. The fixtures that remain are the
    ones that reason names. Reopen: the `resume` task is again recorded
    over ten minutes in a complete run.
  - _Letting the rows that hold the whole host run beside others._
    `sync-fixtures` and `worktree-integration` ran alone for 16 of the 76
    minutes of the newest run, and for 11 to 16 minutes in November. Each
    declares why it holds the host
    (`scripts/test-runner.mjs:786-788` and `:1053-1058`). It differs on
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
   source changes, run criterion 1's rows 1 to 5 at that base and keep
   the output. If a control fails to show its named failure, record the
   output in a decision and in the standing file, end the dispatch
   without a handoff and return the order for amendment.
2. Add the five tasks and remove the chained runs. Run the clean cases
   first and then the controls that plant a fault, and keep both outputs
   for the handoff.
3. Run the Evidence gate, and read the three figures the handoff reports
   from the complete run's record.

**Acceptance criteria (all required)**

1. Each test file a suite's command chained at the base is run by one
   task of its own, after the preflight. The list is frozen at
   `cc3c6fe41` from the two places that chain a file run with the test
   runner: `scripts/test-resume.sh:27-30` and
   `scripts/test-plan-refutation.mjs:10053-10054`. Supported input: the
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

2. Write-backs land in the affected product documents and in
   `docs/evidence/WO-346/decisions.md`; the decisions index is refreshed.

3. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only runner-fixtures`,
`npm test -- --only resume`, `npm test -- --only plan-refutation`.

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
its own root, the rows that hold the whole host, the time limits, and any
judgment of a run's time.
