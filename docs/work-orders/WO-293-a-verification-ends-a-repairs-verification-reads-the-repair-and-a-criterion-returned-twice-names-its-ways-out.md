# WO-293 — The third failed judgment of an activation holds the order (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** machinery
**Review ladder:** paired
**Release classification:** minor. Failed verifications and failed final
reviews of one activation are counted together, and at the third a new
phase, `held`, is recorded in the same event that records the judgment, so
an attended order and a driven one meet the same phase. Each failed
judgment also records what it returned, from the reading the result
command already makes. The owner releases
a held order by raising its ceiling with `accept-overrun`, which the kit
already has. One stop row is added, `judgment-bound`, class `bound`: it
holds in core, advises in an instance, and its owner sets it in the
`stops` section of `dotln.config.json`. The drive's two separate counts
become this one. `main` stops a drive at three failed verifications or at
two failed final reviews; this order stops it at three failed judgments of
either kind, in every root and while a repair is still to come, unless the
owner has set the stop to `off`, and at `advise` it names the three ways
on. Assigned at activation under the standing opt-out default.
**Cost:** deletes at the base the drive's two counts and their two stop
reasons, `verification-bound` and `final-review-bound`
(`scripts/lib/drive-route.mjs:123-146`, 24 lines), the clauses "three
verification failures, two final-review failures, " of the router's stop
sentence (`packages/skeleton/src/loadouts/contributor.ts:337`), which
become "held, judgment-bound, " and leave each emitted router root about
33 bytes smaller,
and the rows of two drive cases that pin the two old reasons
(`scripts/test-drive.mjs:922` and `:1237`). Adds, by estimate, about 25
lines of count and hold in the fold (`scripts/lib/control.mjs`), about 35
lines in the two result commands for two fields on their completion
events, the count and what the judgment returned, which `judgeReport`
already computes and today discards (`scripts/lib/off-ramps.mjs:369`,
`:478`, `:501`), about 15 lines that adopt an identical retried
completion and refuse a different one, about 15 lines for one metric of
`accept-overrun`, 4 lines for the phase `held` and two lists of off-ramp
phases, about 12 lines of status and one JSON field, about 14 lines of the
drive's two stops, `held` and `judgment-bound`, and two finished phases, about 9 lines of one stop
row, and about twelve cases in one new test file. It adds no command, no
event type and no record type. Net, it adds about 105 lines more than it
deletes; it is still worth it, because it is the only thing that ends an
attended order that keeps failing, and WO-288 failed fifteen judgments in
one activation, 14 verifications and 1 final review
(`wt:docs/control/orders/WO-288.jsonl`).
`packages/skeleton/src/loadouts/contributor.ts` is a registered evidence
source: the editions it stales are re-minted with `npm run sync`. No file
of `FEEDBACK_SOURCE_PATHS` is edited. One complete review run at handoff.
Wall-clock, tokens and steps are unknown until run.
**Nomination provenance:** the operator's planning dispatch of
2026-11-23, item 5 (ignored capture SHA-256
`0c80efbd379f8ab2ec03fe24a966d335faed0e8d35fc2b3cd9eb5770d075a270`): in
paraphrase, orders and verifications must end, and criteria are not his to
adjudicate. The room of 2026-11-25 made its plan's section 4 the rule,
and this order makes the hold in that rule a mechanism. The room reopened
on 2026-11-28 on his instruction that it finish. The re-cut at the second
failed judgment and the role text, part of this order in round 6, are
WO-319.
**Depends on:** none.
**Recommended placement:** fourth, after WO-297, WO-298 and WO-294, and
before the orders that a drive carries.
**Judged base:** `77b5fc11e`. The executor records in its first decision
the commit that `worktree start` created the worktree from, read from the
start command's own output, and re-runs every control there before any
source changes.

**Objective:** In one activation, no order goes to repair a fourth time
unless its owner says so. The third failed judgment of an activation, of
either kind, records `held` in the same event that records the judgment,
whether a person or a drive dispatched it. In an instance, where the stop
advises, the same judgment is recorded with an advisory: an attended
session goes on, and a drive stops and names the ways on. Each failed judgment also records what it returned, so that the re-cut
of WO-319 reads a record and not a report.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):**

- **The fold sets `needs-fix` on every failed judgment and counts none.**
  - The fold's `VerificationCompleted` case sets `needs-fix` on a fail
    (`scripts/lib/control.mjs:517-529`). Its `FinalReviewCompleted` case
    does the same (`:595-601`).
  - The fold does not read fields it does not know. A read-only probe on
    2026-11-28 took the first three failed verifications of WO-288's log,
    with the events between them, and added a field
    `judgment: {"failed": n, "ceiling": 3, "level": "refuse"}` to each failed
    completion. Folded by `fold` from `scripts/lib/control.mjs`, the result
    printed `phase: needs-fix`.
- **No phase holds an order.** The phases are
  `scripts/lib/lifecycle-actions.mjs:16-28`, and `held` is not among them.
- **An attended order is not bounded.** `resume: fix` admits a repair in
  `needs-fix` whatever came before (`scripts/resume.mjs:2345-2368`).
- **The drive counts the two kinds apart.**
  - It stops at three failed verifications with `verification-bound`, or
    at two failed final reviews with `final-review-bound`
    (`scripts/lib/drive-route.mjs:123-146`).
  - Two failed verifications and one failed final review still route
    `fix`, by Astra's and Sol's probes of `routeOrder` at the base.
  - Given phase `held`, `routeOrder` returns `dispatch-refused`, because
    `phaseAction` has no entry for it (`:22-30`).
- **The drive charges a judgment that ends in a new phase as an incomplete
  attempt.** `finishedPhases` lists `verified` and `needs-fix` for `verify`,
  and `closed` and `needs-fix` for `final-review`
  (`scripts/lib/drive-route.mjs:197-205`). Any other ending adds one to the
  incomplete count (`scripts/lib/drive-session.mjs:350-353`).
- **The owner's acceptance of a bound already exists.**
  - `npm run resume -- accept-overrun <wallClockMs|completeRuns|subagentCap>
    --ceiling <value|unlimited> --reason <text> --capture <path>
    --capture-hash sha256:<digest>` records `DispatchBoundAccepted` with his
    capture (`scripts/resume.mjs:2602-2706`, usage at `:423-426`).
  - The fold validates its metric and phase (`scripts/lib/control.mjs:173-193`)
    and keeps it in `state.boundAcceptances` (`:655-668`).
  - It is legal in `active`, `needs-fix`, `repairing`, `verifying` and
    `final-review` (`scripts/resume.mjs:389-396`).
- **WO-288, the case that shows the gap.**
  - Its log in its worktree holds 70 events: 14 failed verifications, 1
    passing verification, 1 failed final review and 15 `RepairRequested`.
  - Its last event is `RepairRequested` (`wt:docs/control/orders/WO-288.jsonl:70`),
    so its phase is `repairing`. The log is untracked in that worktree,
    and `main` holds no log for WO-288.
- **The router's root names the old counts.** "three verification failures,
  two final-review failures" is in `contributor.ts:337` and in the emitted
  root (`.claude/skills/dotln-router/SKILL.md:21`).
- **The cases that pin today's bounds and phases:**
  - In `scripts/test-drive.mjs`:
    - `router stop table covers controls, operator disposition, refusals,
      repair bounds and exhausted budgets` (`:922`);
    - `a repair bound limits repairs still to come, and a release outranks
      every bound` (`:1237`);
    - the loop at `:4391` that reads every phase of `PHASE_LEGAL_ACTIONS`.
  - In `scripts/test-harness.mjs`, the case at `:21370` that reads every
    phase's legal actions.

**Design (scope discipline):**

- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.
- **The count.**
  - The fold keeps `failedJudgments`: the failed `VerificationCompleted`
    and failed `FinalReviewCompleted` events since the order's last
    `WorkOrderActivated`, of either kind. A passing judgment between them
    resets nothing.
  - An event written before this order is a failure like any other and
    counts. Only an event that carries the field below can hold an order,
    so no order is held after the fact.
  - The ceiling is 3. Where the activation has an owner's acceptance of
    the metric `failedJudgments`, the ceiling is the last accepted value.
- **The judgment carries the count.**
  - `verification-result fail` and `final-review-result fail` add one field
    to the event they append:
    `"judgment": {"failed": <n>, "ceiling": <c>, "level": "refuse" | "advise" | "off"}`.
  - `n` is the fold's count plus one. `level` is the `judgment-bound` row's
    level, read once through `resolveStopLevels`
    (`packages/skeleton/src/stops.mjs:956`) when the judgment is recorded,
    so that every later reader but the drive decides from the record and
    not from a configuration that may since have changed. The drive reads
    the root's level as it is when it routes, as its bullet below says.
  - A passing judgment carries no such field.
- **What came back.**
  - The same failed completion carries
    `"returned": {"criteria": [<id>, ...], "findings": [{"id": "F<n>", "basis": <the finding's basis, or null>}], "report": <the VER or FINAL id>}`.
  - These are what `judgeReport` already computes while the command reads
    the report today: the criteria judged plainly unmet, and the blocking
    entries of the findings block with their bases
    (`scripts/lib/off-ramps.mjs:369`, `:478`, `:501`). The command returns
    them in place of discarding them, and adds no read of the report.
  - A blocking finding that names no criterion, such as a failing suite,
    keeps its finding id and its report id and gets no criterion number.
  - An event written before this order carries no `returned`, and a reader
    takes its items as unknown.
  - WO-301 later fills the same field from the result record.
- **The fold holds from that one event.**
  - A failed completion whose `judgment.failed` is at least its `ceiling`,
    at level `refuse`, sets phase `held` and
    `hold: {"reason": "judgment-bound", "failed": <n>, "ceiling": <c>, "source": <the VER or FINAL id>}`.
    Every other failed completion sets `needs-fix`, as today.
  - The fold refuses a `judgment.failed` that is not its own count plus
    one, so a copied or forged count cannot be recorded.
  - Replaying the log alone yields `held`.
- **A completion is recorded once.**
  - The result command reads the order's accepted events and appends its
    completion under one serialization for the activation and the
    dispatch. The executor's first step shows which lock covers that read
    and append today; where none does, the command takes one around them.
  - An identical retry of an accepted completion, with the same dispatch,
    verdict, report digest and actor, adopts it: it prints the recorded
    completion, exits 0 and appends nothing.
  - A different completion for the same dispatch is refused, naming the
    completion already recorded.
  - A command interrupted after its append and before its projections
    leaves one failed judgment, and a fresh read folds `held` from the log.
- **At the instance's level.**
  - At `advise`, nothing is held. The command prints and records one
    advisory that names the count, the ceiling and the stop's line
    (`stopAdvisory`, `stops.mjs:1011`). `fix` stays legal for an attended
    session, and a drive stops, as the drive's bullet below says.
  - At `off`, the count is recorded and nothing else happens: no hold, and
    a drive routes `fix`.
- **The phase `held`.**
  - It has no next action.
  - Its off-ramps are `accept-overrun` (metric `failedJudgments` only),
    `waive`, `withdraw`, `correct` and `override-record`, in the order
    status lists them.
  - No beacon is written for it, following the precedent for `withdrawn`
    (`scripts/resume.mjs:531-535`): the previous beacon ages to stale, and
    status says `held`.
  - A held order satisfies no `satisfied-by-close` dependency, as today.
- **The owner's release.**
  - `npm run resume -- accept-overrun failedJudgments --ceiling <n|unlimited>
    --reason <text> --capture <path> --capture-hash sha256:<digest> <actor flags>`
    records `DispatchBoundAccepted` as the command does today, with one more
    field, `hold`: the id of the judgment whose hold it answers.
  - The command refuses a ceiling that is not above the activation's count,
    naming both numbers.
  - The fold returns the order to `needs-fix` only when the acceptance
    names the current hold. An acceptance that names an earlier hold of the
    same activation leaves the order held. The new ceiling is an absolute
    count, kept for the rest of the activation.
  - At `advise`, where nothing is held, the acceptance names the judgment
    that reached the ceiling. The fold keeps the new ceiling, and the order
    stays in `needs-fix`.
  - Example: WO-288, held at a count of 16 with a ceiling of 3, is admitted
    one more failed judgment by `--ceiling 17`.
- **The drive.**
  - `routeOrder` stops on `held` with reason `held`. Its `next` is the
    `accept-overrun failedJudgments` line with the next ceiling filled in.
  - Only while a repair is still to come, in `needs-fix` and `repairing`,
    as `main`'s bound does (`scripts/lib/drive-route.mjs:123-145`), the
    route counts the failed `VerificationCompleted` and failed
    `FinalReviewCompleted` events since the activation, whatever fields
    they carry, as `main` counts them. It compares that count with the
    ceiling the fold keeps: 3, or the last value the owner accepted. It
    uses the root's current level of `judgment-bound`, which its caller
    reads as it reads the stop table's other levels, and not the level a
    judgment's event recorded. A stop the owner sets to `off` after a
    drive has stopped therefore lets that drive go on. A recorded hold is
    not released by the level: it needs the owner's accepted ceiling.
  - Where the count has reached the ceiling and the order is not held, at
    `refuse` or `advise`, `routeOrder` stops with reason
    `judgment-bound`. Its `next` names the three ways on: an attended
    `resume: fix`, typed by the owner in the order's worktree; a raised
    ceiling, with `accept-overrun failedJudgments`; or the stop set to off,
    with `"stops": {"judgment-bound": "off"}` in `dotln.config.json`. An
    advisory needs a reader, and a drive has none. An order of a log
    written before this order, in `needs-fix` with three failed
    verifications, therefore stops as it does on `main`.
  - An acceptance raises the ceiling the route reads, so a stopped drive
    goes on after it, at `advise` as at `refuse`.
  - At `off`, the drive routes `fix`.
  - In every other phase the route goes on as it does today: an order
    carried past the bound by hand routes `verify`, `final-review` or
    `release-close` (`scripts/test-drive.mjs:1242-1255`, `:1270-1277`).
  - `scripts/lib/drive-route.mjs:123-146` is replaced by this one count.
  - `finishedPhases` gains `held` for `verify` and for `final-review`, so a
    judgment that holds the order is a finished attempt.
- **The status.**
  - `renderOrder` (`scripts/resume.mjs:948`) prints
    `- Judgments: <n> failed of a ceiling of <c>.`, and, while the order is
    held, `- Judgments: <n> failed of a ceiling of <c>; held.` followed by
    the release command.
  - `statusProjection` (`:1093`) gains
    `"judgments": {"failed": <n>, "ceiling": <c>, "level": <level>, "held": <boolean>}`.
- **The router's root.** In `contributor.ts:337`, "three verification
  failures, two final-review failures, " becomes "held, judgment-bound, ".
  WO-298, which lands first, adds `awaiting-publish` to the same sentence.
  This order replaces the two clauses wherever they stand in the sentence
  as it is at its activation, and criterion 7 asserts its own two items
  together, so where WO-298 put its word does not matter.
- **The stop row,** beside the table's other `bound` rows in `STOPS`
  (`packages/skeleton/src/stops.mjs:78`):

  ```text
  row("judgment-bound", "bound",
    "the line: an order is not repaired a fourth time in one activation on its owner's silence",
    "npm run resume, at a failed verification or final review, and the drive", [...])
  ```

  Its census entries are whatever the table's own check requires of a row
  added after the 2026-11-16 census. The executor reads that check at
  step 1.
- **Orders already active, and WO-288.**
  - An order active when this order lands is held at its next failed
    judgment if that judgment's count reaches the ceiling.
  - WO-288 runs its own worktree's scripts, as its direction requires.
    WO-288 is in `repairing`. If its worktree has integrated this order's
    code, it continues the repair already recorded, and its next failed
    judgment holds it at a count of 16. Until then its direction and its
    standing file govern the attempt.

Rejected:

- _A second event, `WorkOrderHeld`, written beside the judgment._ It
  differs on how many writes decide one fact. Two lines need a rule for a
  torn write, and replaying the one judgment event decides the same thing
  (Astra's and Sol's round-7 blocks).
- _A new `release-hold` command._ It differs on what the owner's release
  is. Releasing a hold is raising a bound with his capture, which
  `accept-overrun` already records.
- _Holds an executor records for a control that does not fail or for a
  repair that cannot qualify._ They differ on what ends the line. A first
  step that finds a control not failing writes a decision and the standing
  file and ends without a handoff. The drive already stops after two
  incomplete endings in one phase (`incomplete-bound`,
  `scripts/lib/drive-route.mjs:146-152`).
- _Holding at the second failed judgment._ It differs on what ends the
  loop. A first failure is usually of a sound criterion with real defects;
  the second gives the re-cut of WO-319 its occasion.
- _A drive that routes `fix` at `advise`._ It differs on who reads the
  advisory. An attended session has a reader and a drive has none, and
  `main`'s drive stops at its repair bound today in every root
  (`scripts/lib/drive-route.mjs:123-146`). Sol's round-7 block asked that
  the two routes agree at `advise`; the chair ruled, after the criteria
  review of 2026-11-28, that a drive stops.

**Execution plan (the executor follows these steps in order; observed at
`77b5fc11e`, 2026-11-28):** A step's check is one case, run alone under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern "<case name>" <file>`.
No suite runs alone before the order's one complete run, except to
reproduce a failure that run names.

1. **The controls, before any source changes.**
   - Create `scripts/test-judgments.mjs`, a `node:test` file. Run it from
     `scripts/test-resume.sh` with `node --test`, beside line 27. Each case
     makes its own owned root with `createFixtureRoot`
     (`scripts/lib/temporary-roots.mjs`), as
     `scripts/test-retained-records.mjs:58-70` does.
   - A case that drives the real commands copies `scripts/resume.mjs`,
     `scripts/lib` and the inputs that
     `scripts/test-verification-review.fixture-inputs.json` lists into that
     root, as `scripts/test-verification-review.mjs:28-60` does. It declares
     criterion 1 only.
   - Write the cases of criteria 1 to 4 and 6 there. Change the two drive
     cases of the Observed gap as criterion 5 says. In the case at
     `scripts/test-drive.mjs:1237`, the assertions of `verification-bound`
     and `final-review-bound` (`:1256-1269`) give way to criterion 5's
     rows, and its assertions that an order carried past the bound routes
     normally (`:1242-1255`, `:1270-1277`) stay as they are. Change the case
     `WO-287 criterion D1` (`scripts/test-harness.mjs:21370-21400`), which
     loops over every phase, so that for a phase with no legal action it
     expects `legal actions: none`, as the prompt hook writes it
     (`packages/skeleton/src/harness-host.ts:1586`) and
     `lifecycleRefusalReason` reads it (`scripts/lib/drive-diagnostics.mjs:484-496`).
     For every other phase the case asserts what it asserts today. Write criterion 7's case
     beside `WO-276 criterion P4` (`packages/skeleton/test/executor-supports.test.ts:310`).
   - Run each case alone and record its failing output in the decisions.
   - A case whose control says it fails at the base and that passes there
     goes back to planning with its output, and the order stops.
   - Read the stop table's check for a new row's census entries.
2. **The fold.** In `scripts/lib/control.mjs`: the count, the `judgment`
   field's check, the hold, and the `failedJudgments` metric of
   `DispatchBoundAccepted`. In `scripts/lib/lifecycle-actions.mjs`: the
   phase. Check: criterion 1's cases.
3. **The result commands.** In `scripts/resume.mjs`, `verification-result`
   and `final-review-result` write the two fields and the advisory, adopt
   an identical retry and refuse a different completion; `judgeReport`
   returns what it computed. Check:
   criterion 2's cases.
4. **The phase's actions.** `OFF_RAMP_PHASES` and `legalActions`
   (`scripts/resume.mjs:325-416`), and the `accept-overrun` branch for the
   metric. Check: criteria 3 and 4.
5. **The stop row.** `judgment-bound` in `packages/skeleton/src/stops.mjs`.
   Check: criterion 2's advisory row.
6. **The route.** In `scripts/lib/drive-route.mjs`: the `held` stop, the
   `judgment-bound` stop, lines 123 to 146 deleted, and `finishedPhases`. Check: criterion 5's
   cases.
7. **The status.** `renderOrder` and `projectOrder`. Check: criterion 6's
   cases.
8. **The router's root.** `contributor.ts:337`, then
   `node scripts/harness.mjs emit`, `npm run sync` and `npm run meta`.
   Check: criterion 7's cases.
9. **Write-backs.** As the Write-back duty lists.
10. **The handoff sequence of §Discipline.**

**Deliverables:** the count, the field and the hold; the phase and its
off-ramps; the metric of `accept-overrun`; the stop row; the route and its
finished phases; the status line and field; the router's sentence; the
cases; the write-backs.

**Acceptance criteria (all required)**

1. **The fold holds an order at its third failed judgment of an
   activation, counting both kinds together.**
   - Supported input: control events as the result commands write them.
   - Command: `node scripts/harness.mjs bounded -- node --test --test-name-pattern "WO-293 criterion 1" scripts/test-judgments.mjs`.

   | Given | Then |
   | --- | --- |
   | Activation; a failed verification (`judgment` 1 of 3, `refuse`); a repair; a passing verification; a failed final review (2 of 3); a repair; a failed verification (3 of 3, `refuse`) | the fold gives phase `held` |
   | The same events | the fold gives `hold.reason` `judgment-bound` |
   | The same events, the third failure at level `advise` | the fold gives phase `needs-fix` |
   | The same events, the third failure at level `off` | the fold gives phase `needs-fix` |
   | The same events, the third failure carrying `failed` 4 | the fold refuses, naming `judgment.failed` |
   | The first row's events, then `DispatchBoundAccepted` with metric `failedJudgments` and ceiling 5 | the fold gives phase `needs-fix` |
   | That log, then a repair and a failed verification carrying `failed` 4 of 5 | the fold gives phase `needs-fix` |
   | The first row's events, then a withdrawal, a reactivation of a changed revision and a failed verification carrying `failed` 1 of 3 | the fold gives phase `needs-fix` |

   Control:
   - Rows 1, 2 and 5 fail at the base. Checked at the base by the probe of
     2026-11-28 in the Observed gap, which printed `phase: needs-fix`; the
     base fold reads no count, so it also admits row 5's event.
   - Rows 3, 4 and 8 hold at the base. Two planted faults show they decide
     something:
     - holding at the ceiling whatever the level fails rows 3 and 4;
     - counting across activations fails row 8.
   - Rows 6 and 7 fail at the base, where the fold refuses the metric
     (`scripts/lib/control.mjs:173-193`); that shows only that it is
     absent. Their planted fault is a fold that ignores an accepted
     ceiling, which fails rows 6 and 7.
   - The executor's first step runs each row alone and plants each fault.

2. **The result commands write the count, and at the ceiling the hold, in
   the one event they append.**
   - Supported input: a fixture order with criterion 1, taken through the
     real `verification-result fail` and `final-review-result fail` with
     reports in today's form.
   - Command: as criterion 1, `"WO-293 criterion 2"`.

   | Given | Then |
   | --- | --- |
   | A first failed verification whose report returns criterion 1, at core's level | the `VerificationCompleted` event carries `"judgment": {"failed": 1, "ceiling": 3, "level": "refuse"}` |
   | Two failed verifications written without `judgment`, as a log from before this order, then a failed verification under this code | the last event carries `judgment.failed` 3 |
   | That log | `npm run resume -- status --json` gives phase `held` |
   | A failed verification, a repair, a passing verification, a failed final review, a repair, a failed verification | `npm run resume -- status --json` gives phase `held` |
   | That log with `"stops": {"judgment-bound": "advise"}` in the fixture's `dotln.config.json` | the last event carries `judgment.level` `advise` |
   | The same | `npm run resume -- status --json` gives phase `needs-fix` |
   | The same | the result command's output holds `judgment-bound` |
   | The first row's failed verification | its event's `returned.criteria` is `["1"]` |
   | A failed verification whose only blocking finding, F1, has a `regression` basis and names no criterion | its event's `returned.findings[0].id` is `F1` |
   | The same | its event's `returned.criteria` is `[]` |
   | The fourth row's log, its third failed completion appended as the command appends it and no projection written after it | a fresh `npm run resume -- status --json` gives phase `held` |
   | After row 1's failed verification `VER-001` was recorded, `verification-result fail` run again for it, with the same report and actor | it exits 0 and its output names `VER-001` |
   | That same retry | the log still holds one failed judgment, `VER-001`'s |
   | After row 1's `VER-001` was recorded, `verification-result pass` for it | refused, naming `VER-001` |

   Control:
   - Rows 1, 2, 3, 4, 5, 7, 8, 9, 10 and 11 fail at the base. The base
     appends the completion with no `judgment` and no `returned` field
     (`scripts/resume.mjs:2332-2341`, `:2544-2556`), its fold gives
     `needs-fix`, and it prints no advisory for a count. This was checked
     at the base by reading.
   - Row 12 fails at the base, which refuses the retry because the phase is
     no longer `verifying` (`requirePhase`, `scripts/resume.mjs:1225-1231`).
   - Row 14 fails at the base, whose refusal names the phase and not the
     recorded completion; the case asserts the name.
   - Rows 6 and 13 hold at the base. Their planted faults decide something:
     a hold at every level fails row 6, and a retry that appends again fails
     row 13.

3. **A held order offers no repair.**
   - Supported input: the log of criterion 2's third row.
   - Command: as criterion 1, `"WO-293 criterion 3"`.

   | Given | Then |
   | --- | --- |
   | `statusProjection` over that log | `legalNextActions` is `[]` |
   | `statusProjection` over that log | `legalOffRamps` is `["accept-overrun", "waive", "withdraw", "correct", "override-record"]` |
   | That log, then the owner's acceptance of criterion 4's first row | `statusProjection` gives `legalNextActions` `["fix"]` |
   | `npm run resume -- fix` against the held log | refused, naming `accept-overrun failedJudgments` |

   Control:
   - Rows 1, 2 and 4 fail at the base. Its fold gives `needs-fix`, whose
     legal action is `fix` (`scripts/lib/lifecycle-actions.mjs:21`) and
     whose off-ramps also hold `retract` (`scripts/resume.mjs:389-416`),
     and `fix` is admitted there (`:2345-2368`). This was checked at the
     base by reading.
   - Row 3 fails at the base, where the fold refuses the metric
     (`scripts/lib/control.mjs:173-193`); that shows only that it is
     absent. Its planted fault, an acceptance that changes no phase, fails
     it.

4. **The owner releases a held order by raising its ceiling.**
   - Supported input: the log of criterion 2's third row, a capture file
     and its SHA-256.
   - Command: as criterion 1, `"WO-293 criterion 4"`.

   | Given | Then |
   | --- | --- |
   | `npm run resume -- accept-overrun failedJudgments --ceiling 4 --reason "one more" --capture <file> --capture-hash sha256:<digest> --harness human --harness-version not-applicable --model human --effort unknown --source operator-attested` | `npm run resume -- status --json` gives phase `needs-fix` |
   | The same with `--ceiling 3` | refused, naming `count 3` and `ceiling 3` |
   | A log held at 3, released with ceiling 4 and held again at 4, then an acceptance whose `hold` names the first hold | the fold gives phase `held` |
   | A log of sixteen failed judgments held at 16, then the real acceptance with the same actor flags and `--ceiling 17` | `npm run resume -- status --json` gives phase `needs-fix` |
   | The same | `judgments.ceiling` is 17 |
   | At the root's level `advise`, three failed verifications, then the real acceptance with the same actor flags and `--ceiling 4` | `npm run resume -- status --json` gives `route.action` `fix` |

   Control:
   - Rows 1, 4 and 5 fail at the base, which refuses the metric with its
     usage line (`scripts/resume.mjs:2605-2606`); that shows only that it
     is absent. Their planted fault, a fold that ignores an accepted
     ceiling, fails each.
   - Row 2 fails at the base for the right reason: the base's usage line
     names neither number, and the case asserts both. Its planted fault, a
     command that admits any ceiling, fails it.
   - Row 6 fails at the base, where the fold refuses the metric; that shows
     only that it is absent. Its planted fault, a route that takes the
     ceiling from the last judgment's event and not from the fold, fails it.
   - Every row types the actor flags the command requires (`parseActor`,
     `scripts/resume.mjs:752-776`), so the call reaches the ceiling's
     check and not the actor's refusal.
   - Row 3 fails at the base, where the fold refuses the metric. Its
     planted fault, a release of whatever hold the acceptance names, fails
     it.
   - The executor's first step admits a valid held fixture through the
     real `accept-overrun` route before it varies the ceiling alone, and
     runs each row and each plant.

5. **The drive stops at the third failed judgment in every root while a
   repair is still to come, unless the stop is off, counting the events as
   `main` counts them.**
   - Supported input: `routeOrder` given a state and events as the case at
     `scripts/test-drive.mjs:1237` builds them, failed completions with no
     `judgment` field unless a row says so, and the drive loop given a
     recording transport.
   - Command: `node scripts/harness.mjs bounded -- node --test --test-name-pattern "WO-293 criterion 5" scripts/test-drive.mjs`.

   | Given | Then |
   | --- | --- |
   | Phase `held` | `stop.reason` is `held` |
   | Phase `held` | `stop.next` holds `accept-overrun failedJudgments` |
   | Phase `needs-fix`, three failed verifications written before this order, the root's level `advise` | `stop.reason` is `judgment-bound` |
   | The same | `stop.next` holds `resume: fix` |
   | The same | `stop.next` holds `accept-overrun failedJudgments` |
   | The same | `stop.next` holds `"judgment-bound": "off"` |
   | The same, at the root's level `refuse` | `stop.reason` is `judgment-bound` |
   | Phase `repairing`, three failed verifications, `advise` | `stop.reason` is `judgment-bound` |
   | Phase `needs-fix`, one failed verification and two failed final reviews, `advise` | `stop.reason` is `judgment-bound` |
   | Phase `needs-fix`, two failed final reviews and no other failure, `advise` | `action` is `fix` |
   | Phase `needs-fix`, three failed verifications, the fold's ceiling 4 after an acceptance, `advise` | `action` is `fix` |
   | Phase `needs-fix`, three failed verifications, the last recorded at level `advise`, the root's level now `off` | `action` is `fix` |
   | Phase `ready-to-verify`, three failed verifications | `action` is `verify` |
   | Phase `verifying`, three failed verifications | `action` is `verify` |
   | Phase `verified`, three failed verifications | `action` is `final-review` |
   | Phase `final-review`, three failed verifications | `action` is `final-review` |
   | Phase `closed`, merged, three failed verifications | `action` is `release-close` |
   | A `verify` attempt after which the order is `held` | the drive's record holds `incomplete.verify` 0 |
   | Phase `needs-fix`, three failed verifications, the last recorded at level `off`, the root's level now `advise` | `stop.reason` is `judgment-bound` |

   Control:
   - Rows 1 and 2 fail at the base, which gives `dispatch-refused` (Astra's
     and Sol's probes; `phaseAction`, `scripts/lib/drive-route.mjs:22-30`)
     and that refusal's next step.
   - Rows 3 to 8 fail at the base, which gives `verification-bound` and a
     next step that names none of the three ways on (`:123-136`; the case
     at `scripts/test-drive.mjs:1256-1269`). Rows 11 and 12 fail there
     too, since the base stops where they route `fix`, and row 19, since
     the base's reason is `verification-bound`. The planted fault of rows
     12 and 19, a route that takes the level from the last judgment's
     event, fails each.
   - Row 9 fails at the base, which gives `final-review-bound`
     (`:136-145`).
   - Row 10 fails at the base, which stops with `final-review-bound`. It is
     the one change this order makes to the bound: two failed final reviews
     alone no longer stop a drive, and a third failed judgment of either
     kind does.
   - Rows 13 to 17 hold at the base and stay, as `scripts/test-drive.mjs:1242-1255`
     and `:1270-1277` assert them. Their planted fault, a stop in every
     phase, fails each.
   - Row 18 fails at the base, which counts an incomplete attempt
     (`finishedPhases`, `:197-205`).
   - This was checked at the base by probe and by reading.

6. **The status shows the count.**
   - Supported input: the log of criterion 2's third row.
   - Command: as criterion 1, `"WO-293 criterion 6"`.

   | Given | Then |
   | --- | --- |
   | `npm run resume -- status --json` | `judgments` is `{"failed": 3, "ceiling": 3, "level": "refuse", "held": true}` |
   | `npm run resume -- status` | holds the line `- Judgments: 3 failed of a ceiling of 3; held.` |

   Control: both rows fail at the base. `projectOrder`
   (`scripts/resume.mjs:1004-1081`) has no such field, and `renderOrder`
   (`:948-1002`) no such line. This was checked at the base by reading.

7. **The router's root names the hold.**
   - Command: `npm test -- --only skeleton` builds the package. The check
     is a case of `packages/skeleton/test/executor-supports.test.ts` beside
     `WO-276 criterion P4` (`:310`), through `emittedSkillRoots` (`:240`),
     run alone as `node scripts/harness.mjs bounded -- node --test --test-name-pattern "WO-293 criterion 7" packages/skeleton/dist/test/executor-supports.test.js`.

   | Given | Then |
   | --- | --- |
   | The emitted `dotln-router` root under `.claude/skills` | holds `held, judgment-bound` |
   | The emitted `dotln-router` root under `.claude/skills` | does not hold `three verification failures` |
   | The emitted `dotln-router` root under `.agents/skills` | does not hold `three verification failures` |

   Control: every row fails at the base, where the root holds the old
   clauses (`.claude/skills/dotln-router/SKILL.md:21`;
   `contributor.ts:337`). This was checked at the base by reading.

**Preflight:** `npm test -- --only resume`,
`npm test -- --only harness-fixtures`, `npm test -- --only skeleton`.

**Evidence gate:** under `docs/evidence/WO-293/`:
- the decisions, with each control's failing output at the base and each
  planted fault's;
- the router roots' bytes before and after;
- the probe's script and output;
- the handoff.

The order's complete review run and its document evidence are those that
§3 What ends an order and §Discipline require at the handed-over identity.

**Write-back duty:**
- Product 07, "Verification review and attack": the count, the hold, the
  level and the release.
- Product 07, "Operator recovery controls": `accept-overrun failedJudgments`.
- `docs/KIT.md`: its account of an order that will not finish.
- The release's Read before upgrading says:
  - an order is held at its third failed judgment in core;
  - in an instance an attended session is advised and goes on, and a
    drive stops at the third failed judgment, unless the owner sets the
    stop to `off`;
  - a drive stops at three failed judgments of either kind, where `main`
    stopped it at three failed verifications or two failed final reviews;
  - the owner releases a hold with `accept-overrun failedJudgments`.

**Known issues and carry-ins:**

- **At `advise` the two routes differ.** An attended session goes on with
  the advisory, and a drive stops with `judgment-bound`, as `main`'s drive
  stops at its repair bound today in every root. Reopen: an instance's owner
  reports a drive stopped there that he wanted carried on, and the stop at
  `off` does not serve him.
- **Two failed final reviews alone no longer stop a drive.** `main` stops
  at two (`scripts/lib/drive-route.mjs:136-145`); this order counts both
  kinds together and stops at three. Reopen: an order's third final review
  is run where the second already showed it could not pass.
- **An order already past three failures is held only at its next failed
  judgment.** Reopen: an order active when this ships fails twice more
  without being held.
- **The ceiling starts at three, not at a setting.** The stop has a level,
  as every stop does, and the owner raises the ceiling for one activation.
  Reopen: a measured case where three judgments were too few for a sound
  order.
- **The board shows a held order's last beacon as stale.** The codebook
  has eight phases at radix 8 (`packages/beacons/src/control-codebook.mjs:7-20`),
  and status is where `held` is read. Reopen: WO-311 changes the beacon
  projection, or an owner reports a held order he could not see.
- **A first step that finds a control not failing is not a lifecycle
  state.** It is a decision, the standing file and an incomplete ending.
  Reopen: a drive dispatches such an order a third time before a planner
  amends it.

**Non-goals:**
- the re-cut at the second failed judgment and what a judgment after a
  repair reads, which are WO-319's;
- the records the result commands read, which are WO-301's;
- the criterion's form, which is WO-295's;
- what makes a finding blocking, which §3 What ends an order states.

**Operator-review assumptions:**
- In core a hold is the lifecycle's, and it asks nobody.
- Raising the ceiling is the owner's alone, with his capture.
- In an instance the stop advises an attended session and stops a drive,
  unless he sets it to `off` or to `refuse`.
