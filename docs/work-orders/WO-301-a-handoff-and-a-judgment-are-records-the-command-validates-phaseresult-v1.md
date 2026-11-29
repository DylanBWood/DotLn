# WO-301 — A handoff and a judgment are records the command validates: PhaseResult v1 (version assigned at activation)

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-293",
    "relation": "satisfied-by-close",
    "reason": "the judgment field, the retry rule and the returned field of the completion events, whose source this order changes, and the stop its criterion 5 fixture sets"
  },
  {
    "workOrderId": "WO-300",
    "relation": "satisfied-by-close",
    "reason": "the prepared review request that criterion 1 runs"
  },
  {
    "workOrderId": "WO-319",
    "relation": "satisfied-by-close",
    "reason": "the re-cut request that criterion 1 runs, and the re-cut check of repair-complete that criterion 5's fixture sets aside"
  }
]
<!-- dotln-dependencies:end -->

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** machinery
**Review ladder:** paired
**Release classification:** minor. An executor's handoff, a verification
and a final review each end with one JSON record, `PhaseResult` v1, at the
path the dispatch's briefing prints, and the completion command validates
the record and records its path and digest in the lifecycle event; the
Markdown report beside it is for people, and no program reads it. The
readers of the report's machine lines are deleted in this delivery, and a
dispatch allocated before the update is completed by writing its record at
the path the refusal names. The refusals the result commands make today
stay, moved from lines to fields, under their existing rows, among them
`command-headers` and `command-completion`. One advisory becomes a stop: a
blocking finding with no ground or no reproduction refuses in core and
advises in an instance, under a new row `finding-ground`, class `record`,
which its owner sets in `stops`; today it advises everywhere
(`blockingBasisAdvisories`, `scripts/lib/review-findings.mjs:196-233`). No
other refusal is added. Assigned at activation under the standing opt-out
default.
**Cost:** deletes at the base, counted as declarations with their
comments, `criterionJudgments` (`scripts/lib/off-ramps.mjs:237-321`, 85
lines), `requireCriterionLines` (`:508-541`, 34 lines), the part of
`judgeReport` (`:327-502`) that parses the report, by estimate 66 of its
176 lines, whose waiver and defect rules stay and judge the record's
arrays; in `scripts/lib/review-findings.mjs` the marker rule,
`readFindingsBlock`, `reviewFindings` and `findingsAdvisory` (`:9-156`,
148 lines), whose basis rule (`:158-233`) moves into the validator; in
`scripts/lib/receipt-cost.mjs` the cost line's forms, `costLines` and its
three helpers, `judgeCostLine`, `requiredCostReceipts`,
`requireReceiptCostLine` and `checkReceiptCostLines` (`:17-126`, 110
lines), with `usageCauseCodes` kept as the record's field values; in
`scripts/lib/handoff-ledger.mjs` the self-review pattern (`:35-41`),
`handoffLedgerPath` (`:137-142`), `criterionReceipts` (`:176-191`),
`readReportGateClaims` (`:282-293`) and `readHandoffLedger` (`:295-370`),
117 lines; `requireReportActor` (`scripts/resume.mjs:889-916`, 28 lines);
the drive's read of the failing report (`scripts/lib/drive-route.mjs:331-344`,
14 lines); and `meta --check`'s call (`scripts/meta.mjs:135`). It also
deletes from the roots the cost-line sentence (`costLine`,
`packages/skeleton/src/loadouts/contributor.ts:305-306`), the attestation
and criterion-line sentence (`:395`) and the findings-block sentence
(`:420`), which one shared sentence of about 200 bytes replaces, so that
by estimate the verifier's root and the reviewer's each shrink by more
than 1,000 bytes; and it rewrites, shorter, the four other sentences that
teach a form no command will read: the common rule's "validates
report/attestation presence" (`:300`), the executor's `handoff.md`
self-review line (`:367`) and its "complete the active order's
handoff.md" (`:1134`), and the verifier's findings-block sentence
(`:385`, its part after WO-319's), with the verifier's and final
reviewer's briefing, which names `handoff.md` through `handoffLedgerPath`
(`unmetBriefing`, `scripts/resume.mjs:1513-1525`). It adds, by estimate, about 250 lines in
`scripts/lib/phase-result.mjs` for the schema and the validator (the
five-field change-review schema and validator take 133 lines,
`packages/skeleton/src/change-review-protocol.ts:199-366`), about 75 lines
for the commands', the drive's and target filing's reads of the record and
the refusal of a changed accepted record, about 9 lines of one stop row,
and about fifteen cases in one new test file. Net, about 270 lines fewer
than the base. It adds no command and no event type; the one
record type is the one the room's plan named.
`packages/skeleton/src/loadouts/contributor.ts` is a registered evidence
source: the editions it stales are re-minted with `npm run sync`. No file
of `FEEDBACK_SOURCE_PATHS` is edited. One complete review run at handoff.
Wall-clock, tokens and steps are unknown until run.
**Nomination provenance:** the operator's directives of 2026-11-25 that no
kit code parses Markdown and that whatever a program reads has a contract
first (ignored captures SHA-256
`b9a31f665d619eb9bb50063fc1b8a5865d3d0a57dd35a5382896b97d2bb491b4` and
`47fbefe63a99813bfad080b5dfdbd6293846f906250496ed778670a5864f2ad5`). The
room of that day placed this record second of its three moves, and the
room of 2026-11-28 files it because it deletes more than it adds.
**Depends on:** WO-293, WO-300 and WO-319, as the block above types them.
Its criteria are read at a commit that holds all three. It needs no order
contract: its validator follows the pattern of `validateChangeReviewResult`,
and it reads an order's declared criteria through the reader that exists
today.
**Recommended placement:** twelfth, after WO-293, WO-300 and WO-319. Its
start commit holds all three, and its fixtures and controls are written
for that commit.
**Judged base:** `77b5fc11e`. The executor records in its first decision
the commit that `worktree start` created the worktree from, read from the
start command's own output, and re-runs every control there before any
source changes.

**Objective:** A program takes a verdict, a criterion's judgment, a
finding, an attestation or a cost from one validated record that the
judging role writes and the command checks. It never takes them from the
report that a person reads. Each handoff of an order has its own record,
and a later one never replaces an earlier one.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):**

- **`verification-result` reads the report's Markdown four times**
  (`scripts/resume.mjs:2265-2344`):
  - one `**Actor attestation:**` line (`requireReportActor`, `:2293-2297`);
  - one `**Process cost:**` line (`requireReceiptCostLine`, `:2298`);
  - the `**Criterion <id>:**` lines and the findings block
    (`requireCriterionLines`, `:2299-2305`, through `judgeReport`);
  - the met criteria again, for gate claims (`readReportGateClaims`,
    `:2306-2310`).
- **`final-review-result` reads the same and counts findings from the
  block** (`reviewFindings`, `:2497-2500`).
- **The executor's handoff is one Markdown file.** `implementation-ready`
  and `repair-complete` read `docs/evidence/WO-NNN/handoff.md`
  (`readHandoffLedger`, `:2207` and `:2372`). An absent ledger is refused
  (`scripts/lib/handoff-ledger.mjs:336`). A live receipt that a met
  criterion relies on is found by a pattern in that criterion's lines
  (`criterionReceipts`, `:176-191`).
- **The event keeps the verdict and the report's hash** (`:2332-2341`).
- **The drive reads the failing report's findings block again**, to see an
  operator finding (`scripts/lib/drive-route.mjs:331-344`).
- **`meta --check` judges every stamped report's cost line again**
  (`checkReceiptCostLines`, called at `scripts/meta.mjs:135`).
- **Target filing copies the Markdown report by its hash**
  (`scripts/lib/target-worktrees.mjs:174-189`).
- **The roots teach the line forms.**
  - `costLine` (`contributor.ts:305-306`).
  - The verifier's attestation and criterion lines (`:395`).
  - The findings block (`:420`).
  - The emitted verifier root holds "Put exactly one physical
    `**Process cost:**` line" and "Put exactly one `**Actor attestation:**`"
    (`.claude/skills/dotln-verifier/SKILL.md`, lines 78 and 81).
- **The readers' only live callers** are `scripts/resume.mjs`,
  `scripts/lib/drive-route.mjs`, `scripts/meta.mjs` and the modules that
  define them. This was checked on 2026-11-28 by a search of `scripts/` and
  `packages/*/src` outside the tests. `scripts/fixtures/vertical/fixture.mjs`
  also calls `reviewFindings`.
- **Where a typed result fell into prose.** On 2026-11-25 a criteria read's
  JSON result held a Markdown table inside a string, nine cells of which
  carried a note after the disposition, and the round was lost
  (`docs/planning/passes/data-is-the-record-2026-11-25.md`, under "The
  reads of 2026-11-25").

**Design (scope discipline):**

- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.
- **A record's `ground`** names one of the grounds above.
- **The record.** `PhaseResult` v1 is one JSON object. `kind` is one of
  `implementation`, `repair`, `verification` or `final-review`. Its fields:

  ```text
  schemaVersion "phase-result-v1"; kind; workOrderId; id (VER-NNN, FINAL-NNN, or handoff-<n>);
  verdict ("pass" | "fail" for a judgment; "ready" for a handoff);
  subject {tree, codeIdentity}; actor (the completion flags' normalized actor);
  cost {entry, handoff, source} | {unknown: true, cause} (cause one of usageCauseCodes, receipt-cost.mjs:8-15);
  criteria [{id, judgment: "met" | "unmet" | "waived" | "defective", ordinal?, class?, evidence: [line, ...], receipts: [path, ...]}];
  findings [{id "F<n>", route "blocking" | "follow-up" | "operator", class "escape" | "integration" | "new-scope",
             summary, ground?, reproduction?}]   (judgments only);
  unread [line, ...]   (judgments only: what the judge names as unread);
  selfReview {found, fixed, recorded, rounds, unreviewedLines, reason}   (handoffs only);
  report (the Markdown report's path, for a person)
  ```

  `ground` is one of `{criterion}`, `{suite}`, `{retained}`,
  `{openFailure}`, `{regression}` or `{boundary: "clean-room" | "authority" | "credential"}`.
- **Its home, one path per dispatch.**
  - A verification's record is `VER-NNN.json` beside `VER-NNN.md`, and a
    final review's is `FINAL-NNN.json` beside `FINAL-NNN.md`, under the
    configured roots (`scripts/lib/config.mjs:53-54`).
  - A handoff's record is `docs/evidence/WO-NNN/handoff-<n>.json`. `n` is one
    more than the number of `WorkOrderActivated` and `RepairRequested`
    events before this dispatch's own in the order's log. So the
    implementation's handoff and each repair's have distinct paths, across
    reactivations too.
  - Each dispatch's briefing prints its path and the record's fields.
  - A record is immutable once its completion is recorded. The event's
    digest binds it. A later completion attempt for the same dispatch whose
    record's bytes differ is refused, naming the digest already accepted,
    and the first accepted result stands.
  - A dispatch already in flight when the update lands keeps the briefing
    it was given, in today's line forms. Its completion is refused, naming
    the record's path and fields, and its role writes the record once.
    WO-301's own dispatches are of that kind: once step 6 deletes the
    readers, the worktree's own commands read only records, so its
    executor ends with `handoff-1.json` and its verifier, briefed by the
    worktree's `verify`, with `VER-NNN.json`.
- **No stamp, and no reader kept for the old form.**
  - Every completion recorded after this order reads the record and never
    the Markdown.
  - A dispatch allocated before the update is completed by writing its
    record at the path the refusal names, under the existing row
    `command-completion`. Its `forward` text becomes "write the PhaseResult
    record the message names; its fields are in the message".
  - An order that runs its own worktree's scripts, as WO-288 does, keeps
    its own readers.
- **The validator.** `validatePhaseResult(record, context)` in
  `scripts/lib/phase-result.mjs` checks:
  - the shape for the kind;
  - the order, the id, the path, and the verdict against the command's
    positional verdict;
  - `subject.tree` against the tree the command reads, so that a record
    copied from another dispatch is refused;
  - the actor against the completion flags, under the existing row
    `command-headers`, whose `protects` text drops "a report's actor
    header";
  - the cost, by `judgeCostLine`'s rules, applied to fields;
  - every declared criterion judged once, and none that is undeclared;
  - the waiver and defect consistency that `judgeReport` holds today
    (`scripts/lib/off-ramps.mjs:327-502`), applied to the record's array;
  - that a fail names a plainly unmet criterion or a blocking finding, and
    that a pass holds no blocking finding;
  - each met criterion's `receipts`, passed to `requireLiveReceiptIdentity`
    (`scripts/lib/handoff-ledger.mjs:193`) in place of the pattern;
  - each blocking finding's `ground`, and its `reproduction` as a contained
    file under the order's evidence directory, at the row `finding-ground`.
- **What the commands do with it.**
  - The completion event gains `resultPath` and `resultHash`, and fills
    WO-293's `returned` from the record in WO-293's own shape:
    `{"criteria": [<id>, ...], "findings": [{"id": "F<n>", "basis": <the finding's ground>}], "report": <the VER or FINAL id>}`.
    WO-319's re-cut request reads its report ids and bases from it as
    before. Status and later readers read it from the event and need not
    open the record.
  - WO-293's adoption of an identical retry compares the record's digest
    with the accepted `resultHash`, in place of the report's digest, which
    no command reads any longer.
  - `final-review-result` takes `findingCounts` from the record's findings.
  - The gate claims stay `criterionGateClaims` over the order's declared
    texts (`scripts/lib/handoff-ledger.mjs:266-280`), the reader that
    exists today; its move is decided and not filed (architecture §1).
    The met ids come from the record.
  - The drive's operator-finding read takes the failure's record, named by
    the event's `resultPath` and checked against its `resultHash`.
  - `meta --check` no longer judges receipts. A record is validated once,
    at its completion, and its digest is in the event.
  - Target filing copies each record beside its report, checks that the
    copy hashes to the event's `resultHash`, and a replay of the target's
    records reads that copy.
- **Which text stands where WO-293 and WO-319 have edited the same
  places.** This order lands after both.
  - In `verification-result` and `final-review-result`, WO-293's `judgment`
    field, its hold, its retry rule and the shape of `returned` stand; this
    order changes only where `returned` and the retry's digest come from.
  - In `repair-complete`, WO-319's re-cut check stands; this order changes
    only what the handoff reads.
  - In the verifier's rule on findings (`contributor.ts:385`), WO-319's
    shared sentence stands; this order rewrites the sentence after it.
  - In the verify briefing, WO-319's sentence after a repair stands; this
    order replaces `costLineBriefing`.
- **The briefings and the roots.**
  - The briefings of `verify`, `final-review`, `next` and `fix` print the
    record's path and fields in place of `costLineBriefing` and the line
    forms (`scripts/resume.mjs:1725-1737`).
  - `unmetBriefing` names the handoff record's path in place of
    `handoff.md`.
  - Four sentences are rewritten:
    - `contributor.ts:300`, "validates report/attestation presence, and
      reads one judgment per declared criterion", becomes "validates the
      phase's PhaseResult record, which judges each declared criterion
      once";
    - `:367`, "Add handoff.md line `self-review: found N; fixed N; recorded
      N; rounds R; unreviewed M lines (<reason>)` with every round's counts
      and reports.", becomes "Record every round's counts and reports in
      your handoff record's `selfReview` field.";
    - `:1134`, "complete the active order's handoff.md", becomes "write
      the handoff record at the path your briefing prints";
    - `:385`, "List findings in the report's findings block (product 07
      §Verification review and attack): a fail needs a readable one, and a
      blocking entry carries its `basis` and `reproduction`.", becomes
      "List findings in your PhaseResult record's `findings`: a fail names
      one, and a blocking entry carries its `ground` and `reproduction`."
  - The three root sentences become one shared sentence:

    ```text
    End your phase with the PhaseResult record at the path your briefing prints, with the fields it lists; the Markdown report is for people and no program reads it.
    ```

- **The stop row** `finding-ground`, beside the table's other `record`
  rows in `STOPS`:

  ```text
  row("finding-ground", "record",
    "a judgment's basis: a blocking finding names its ground and a reproduction under the order's evidence",
    "npm run resume, at a verification's or a final review's result", [...])
  ```

Rejected:

- _A stamp on each allocation, with today's readers kept for unstamped
  ones._ It differs on what is deleted. Keeping the readers keeps every
  line this order removes. The one case they serve, a dispatch allocated
  before the update, is completed by writing its record once.
- _One `handoff.json` for every handoff of an order._ It differs on whether
  an earlier handoff survives. A repair's handoff would overwrite the
  implementation's (Astra's and Sol's round-7 blocks).
- _A read-only command that prints the schema._ It differs on what a role
  already has. The briefing prints the fields, and the refusal names a
  missing one.
- _Reading the record out of a block inside the report._ It differs on who
  can break it. A block inside prose is where a typed result was lost on
  2026-11-25.

**Execution plan (the executor follows these steps in order; observed at
`77b5fc11e`, 2026-11-28, read again at the start commit):** A step's
check is one case, run alone under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern "<case name>" <file>`.
No suite runs alone before the order's one complete run, except to
reproduce a failure that run names.

1. **The controls, before any source changes.**
   - Create `scripts/test-phase-result.mjs`, a `node:test` file. Run it from
     `scripts/test-resume.sh` with `node --test`, beside line 27.
   - Each case makes its own owned root with `createFixtureRoot` and copies
     the scripts and the inputs that
     `scripts/test-verification-review.fixture-inputs.json` lists, as
     `scripts/test-verification-review.mjs:28-60` does. The fixture order
     declares criteria 1 and 2.
   - Write the cases of criteria 1 to 6 and 8 there. Write criterion 7's
     route rows in `scripts/test-drive.mjs`. Write the roots' rows beside
     `WO-276 criterion P4` (`packages/skeleton/test/executor-supports.test.ts:310`).
   - Run each alone and record its failing output. Plant each fault the
     controls name.
   - A case whose control says it fails at the base and that passes there
     goes back to planning with its output, and the order stops.
2. **The module.** `scripts/lib/phase-result.mjs`. Check: criterion 2's
   cases.
3. **The result commands.** `verification-result` and
   `final-review-result`. Check: criteria 1, 3, 4 and 6.
4. **The handoff commands.** `implementation-ready` and `repair-complete`,
   with the paths. Check: criterion 5.
5. **The other readers.** The drive's route, `meta --check` and target
   filing. Check: criterion 7.
6. **The deletions.** Remove the declarations the Cost line names, and
   convert the cases that exercised them, `scripts/fixtures/vertical/fixture.mjs`
   among them. Check: a search of `scripts/` and `packages/*/src` outside
   the tests finds none of their names.
7. **The briefings, the roots and the stop row.** Then
   `node scripts/harness.mjs emit`, `npm run sync` and `npm run meta`.
   Check: criterion 8.
8. **Write-backs.** As the Write-back duty lists.
9. **The handoff sequence of §Discipline.** This order's own handoff is
   the record `handoff-1.json`, since the worktree's commands read only
   records once step 6 has run.

**Deliverables:** the module; the commands' reads of the record; the
per-dispatch paths; the drive's, `meta`'s and target filing's reads; the
deletions; the briefings, the roots and the stop row; the cases; the
write-backs.

**Acceptance criteria (all required)**

1. **A verification is judged on its record and not on its report.**
   - Supported input: the fixture order at `verifying`, a report that
     today's command admits, and a record.
   - Command: `node scripts/harness.mjs bounded -- node --test --test-name-pattern "WO-301 criterion 1" scripts/test-phase-result.mjs`.

   | Given | Then |
   | --- | --- |
   | A valid `fail` record that judges criterion 1 unmet, and a report that judges criterion 1 met and holds a blocking finding with a `regression` basis | the `VerificationCompleted` event holds `returned.criteria` `["1"]` |
   | A valid `pass` record, and a report with no attestation, cost or criterion line | `verification-result pass` records |
   | That record | the event holds the record's `resultPath` and `resultHash` |
   | Row 1's event | `returned.report` is `VER-001` |
   | A valid `fail` record whose only blocking finding, F1, has the ground `{"suite": "resume"}`, and a report whose block holds F1 with a `regression` basis | the event's `returned.findings[0].basis` is `{"suite": "resume"}` |
   | After row 2's `verification-result pass` was recorded, the same command again with the same record | it exits 0 and appends nothing |
   | After row 2's `verification-result pass` was recorded, the same command again with the same report and a record of other bytes | refused, naming the accepted `resultHash` |
   | Two failed verifications recorded under this order, the second's record and its report's findings block each holding the blocking finding F1 with the ground `{"suite": "resume"}`, then `npm run worker -- review --kind criteria --host claude --order WO-999 --recut --prepare` | the printed request assigns F1 with the second report's id |

   Control: the order starts at a commit that holds WO-293, WO-300 and
   WO-319, and each row is read there.
   - Row 1 fails there: WO-293 writes `returned` from the report, which
     judges criterion 1 met, so `returned.criteria` is `[]`. At
     `77b5fc11e` no `returned` is written at all
     (`scripts/resume.mjs:2332-2341`).
   - Row 2 fails there and at `77b5fc11e`: the command refuses a report
     without exactly one actor header (`requireReportActor`, `:893-897`).
   - Row 3 fails there, where no event holds such fields.
   - Row 5 fails there, where the basis comes from the report's block.
   - Row 7 fails there, where WO-293's retry compares the report's digest
     and adopts the retry.
   - Rows 4, 6 and 8 hold there. Their planted faults decide something: a
     `returned` written without `report` fails row 4, a retry that appends
     again fails row 6, and a `returned` whose findings carry no `id`, which
     leaves the re-cut request nothing to assign, fails row 8. F1 names no
     criterion, so WO-319 assigns it under its own key.
   - This was checked by reading; the executor's first step runs each row
     and each plant at the start commit.

2. **Each fault of a record is refused by name, where today's report would
   be admitted.**
   - Supported input: a report admitted by today's command, beside a
     record with one fault.
   - Command: as criterion 1, `"WO-301 criterion 2"`.

   | Given | Then |
   | --- | --- |
   | `actor.effort` other than the flags' | refused, naming `actor` |
   | Criterion 2 missing | refused, naming criterion 2 |
   | An undeclared criterion 9 judged | refused, naming criterion 9 |
   | Criterion 1 judged twice | refused, naming criterion 1 |
   | Verdict `pass` with criterion 1 `unmet` and no waiver or defect in the log | refused, naming criterion 1 |
   | Verdict `pass` holding a blocking finding | refused, naming that finding |
   | `waived` naming an ordinal the log does not hold | refused, naming that ordinal |
   | `cost` with neither counters nor one cause code | refused, naming `cost` |
   | `subject.tree` other than the tree the command reads | refused, naming `subject.tree` |
   | `workOrderId` of another order | refused, naming `workOrderId` |
   | An otherwise valid record whose `id` is `VER-001`, for the allocation `VER-002` of the same order and tree | refused, naming the allocation `VER-002` |

   Control: every row fails at the base, which admits the report and never
   opens the record (`scripts/resume.mjs:2265-2344`). Each case asserts the
   name the Then gives, not the exit alone. The planted fault, a validator
   that admits every record, fails each row alone. This was checked at the
   base by reading. The executor's first step runs each row and the plant.

3. **A blocking finding without its ground refuses in core and advises in
   an instance.**
   - Supported input: a `fail` record with one blocking finding, and a
     report whose findings block holds the same finding.
   - Command: as criterion 1, `"WO-301 criterion 3"`.

   | Given | Then |
   | --- | --- |
   | The finding has no `ground`, at core's level | refused, naming `finding-ground` |
   | The finding's `reproduction` is outside the order's evidence directory, at core's level | refused, naming that path |
   | The finding has its `ground` and no `reproduction`, at core's level | refused, naming `reproduction` |
   | The first row, with `"stops": {"finding-ground": "advise"}` | records, and the output holds `finding-ground` |

   Control:
   - Rows 1, 2 and 3 fail at the base, which records the judgment with an
     advisory (`blockingBasisAdvisories`, `scripts/lib/review-findings.mjs:196-233`;
     `scripts/resume.mjs:2322-2330`).
   - Row 4 fails at the base because the base's advisory does not name
     `finding-ground`, and the case asserts it. Its planted fault, a stop
     that refuses at every level, fails it.
   - This was checked at the base by reading.

4. **A dispatch allocated before the update asks for its record.**
   - Supported input: a `VerificationRequested` written by the base's
     `verify`, a report in today's line forms, and no `VER-001.json`.
   - Command: as criterion 1, `"WO-301 criterion 4"`.

   | Given | Then |
   | --- | --- |
   | `npm run resume -- verification-result pass <actor flags>` | refused, naming `VER-001.json` |

   Control: the row fails at the base, which records the report. This was
   checked at the base by reading.

5. **Each handoff has its own record, and an earlier one survives a
   repair.**
   - Supported input: the fixture order from activation, with handoff
     records and no `handoff.md`. The fixture's `dotln.config.json` sets
     `"stops": {"judgment-bound": "off"}`, so that the handoff after the
     second failed verification asks for no re-cut (WO-319) and rows 5 to
     7 reach the handoff's own checks. WO-319's re-cut is not this order's
     subject.
   - Command: as criterion 1, `"WO-301 criterion 5"`.

   | Given | Then |
   | --- | --- |
   | `implementation-ready` with `docs/evidence/WO-999/handoff-1.json` | records `unmetCriteria` from the record |
   | Then a failed verification, `fix`, and `repair-complete` with `handoff-2.json` | records |
   | After that | `handoff-1.json` hashes to the `resultHash` its event recorded |
   | `repair-complete` given only `handoff-1.json` | refused, naming `handoff-2.json` |
   | Then a second failed verification, `fix`, and `repair-complete` with `handoff-3.json` | records |
   | A replay of that log | reads three result paths, `handoff-1.json`, `handoff-2.json` and `handoff-3.json`, each hashing to its event's `resultHash` |
   | `repair-complete` run again after `handoff-3.json` was accepted, its bytes changed | refused, naming the accepted digest, and the event of `handoff-3.json` is unchanged |
   | `implementation-ready` with a record whose met criterion names a live receipt of another code identity | refused, naming that receipt |

   Control:
   - Rows 1, 2 and 5 fail at the base, which refuses an absent `handoff.md`
     (`scripts/lib/handoff-ledger.mjs:336`).
   - Rows 3 and 6 fail at the base, where no event holds a `resultHash`;
     that shows only that it is absent. Their planted fault, one path for
     every handoff, fails each.
   - Rows 4 and 7 assert the names `handoff-2.json` and the accepted
     digest, which the base's refusal does not name.
   - Row 8 fails at the base, which admits a valid `handoff.md` beside the
     record and never opens the record; the base checks a receipt's
     identity only from the ledger's lines (`scripts/lib/handoff-ledger.mjs:176-193`).
     The case asserts the receipt's name.
   - This was checked at the base by reading.

6. **A final review counts its findings from its record.**
   - Supported input: the fixture order at `final-review`, a record with
     one `escape` finding and one `integration` finding, and a report with
     no findings block.
   - Command: as criterion 1, `"WO-301 criterion 6"`.

   | Given | Then |
   | --- | --- |
   | `final-review-result pass` | `FinalReviewCompleted.findingCounts.escape` is 1 |
   | The same | `FinalReviewCompleted.findingCounts.integration` is 1 |

   Control: both rows fail at the base. A report without a block records
   the counts as unmeasured (`reviewFindings`,
   `scripts/lib/review-findings.mjs:111-114`; the advisory at
   `scripts/resume.mjs:2535-2543`). This was checked at the base by
   reading.

7. **The drive, `meta --check` and target filing read the record.**
   - Supported input: a failed verification recorded under this order, and
     a registered target order at its records filing.
   - Command: `node scripts/harness.mjs bounded -- node --test --test-name-pattern "WO-301 criterion 7" scripts/test-drive.mjs`
     for the route rows, through the public status reader and the router
     together with a valid event-bound digest; as criterion 1 for the
     others.

   | Given | Then |
   | --- | --- |
   | `node scripts/drive.mjs status WO-999` in `needs-fix`, the failure's record holding an `operator` finding and its hash-bound report holding no findings block | the route's `stop.reason` is `operator-finding` |
   | The same, the report's block naming an `operator` finding and the record naming none | the route's `action` is `fix` |
   | The same, with only the accepted record's bytes changed after its completion | the status names that record's path as unavailable evidence and routes no action |
   | `npm run meta -- --check` over a completed verification whose report has no cost line | exits 0 |
   | The target's records filing | lists `VER-001.json` with the event's `resultHash` |
   | The copy in the target | hashes to the event's `resultHash` |
   | A replay of the target's records | reads the copied `VER-001.json` |

   Control: every row fails at the base.
   - Row 1: the route reads the report's block, finds none and routes
     `fix` (`scripts/lib/drive-route.mjs:331-344`).
   - Row 2: the route stops `operator-finding`.
   - Row 3: the route reads no record, so nothing is unavailable; that
     shows only that the read is absent. Its planted fault, a route that
     reads the record without checking its digest, fails it.
   - Row 4: `verify` stamps `costLine: "required"` (`scripts/resume.mjs:2256-2262`),
     and the check refuses "expected exactly one"
     (`scripts/lib/receipt-cost.mjs:62-63`).
   - Rows 5, 6 and 7: the filing lists and copies only the report
     (`scripts/lib/target-worktrees.mjs:174-189`).
   - This was checked at the base by reading.

8. **The briefings and the roots name the record.**
   - Command: as criterion 1 for the briefing. For the roots,
     `npm test -- --only skeleton` builds the package, and the case beside
     `WO-276 criterion P4` runs alone as
     `node scripts/harness.mjs bounded -- node --test --test-name-pattern "WO-301 criterion 8" packages/skeleton/dist/test/executor-supports.test.js`.

   | Given | Then |
   | --- | --- |
   | The briefing of `npm run resume -- verify` | holds `VER-001.json` |
   | The same briefing | does not hold `**Process cost:**` |
   | The emitted `dotln-verifier` root under `.claude/skills` | holds `PhaseResult record` |
   | The emitted `dotln-verifier` root under `.claude/skills` | does not hold `Put exactly one physical` |
   | The emitted `dotln-reviewer` root under `.claude/skills` | does not hold `dotln-findings:start` |
   | The emitted `dotln-verifier` root under `.agents/skills` | does not hold `Put exactly one physical` |
   | The emitted `dotln-executor` root under `.claude/skills` | does not hold `handoff.md` |
   | The emitted `dotln-executor` root under `.agents/skills` | does not hold `self-review: found` |
   | The emitted `dotln-verifier` root under `.claude/skills` | does not hold `findings block` |
   | The emitted `dotln-verifier` root under `.claude/skills` | does not hold `report/attestation presence` |
   | The briefing of `npm run resume -- verify` for an order whose executor recorded criterion 1 unmet | names `handoff-1.json` |

   Control: every row fails at the base.
   - The briefing prints `costLineBriefing` (`scripts/resume.mjs:1725-1726`),
     and `unmetBriefing` names `handoff.md` (`:1513-1525`).
   - The roots hold the sentences (`.claude/skills/dotln-verifier/SKILL.md`,
     lines 78 and 81; `contributor.ts:300`, `:367`, `:385`, `:420`,
     `:1134`; `.claude/skills/dotln-executor/SKILL.md`, lines 16 and 90).
   - This was checked at the base by reading.

**Preflight:** `npm test -- --only resume`,
`npm test -- --only harness-fixtures`, `npm test -- --only skeleton`,
`npm test -- --only meta`, `npm test -- --only target-worktree`.

**Evidence gate:** under `docs/evidence/WO-301/`:
- the decisions, with each control's failing output at the start commit
  and each planted fault's;
- the roots' bytes before and after;
- the line count of each deleted declaration;
- one record of each kind from the fixture;
- the handoff record.

The complete review run and document evidence are those that §3 What ends
an order and §Discipline require.

**Write-back duty:**
- Product 07, "Verification review and attack": the record in place of the
  line forms and the findings block.
- Product 07, "Discipline": the handoff's record.
- `docs/KIT.md`: wherever it shows a report's machine lines.
- The release's Read before upgrading says:
  - a verification, a final review and a handoff end with a `PhaseResult`
    record, and the briefing prints its path and fields;
  - a dispatch allocated before the update is completed by writing its
    record where the refusal says;
  - the report stays for people.

**Known issues and carry-ins:**

- **The gate claims read the criterion's text.** `criterionGateClaims`
  reads each met criterion's text for the gates it names, as it does
  today; this order adds no read of prose. Reopen: the order contract,
  decided and not filed, is filed, and the criterion's `command` field
  names the gate.
- **The runner's printed list of selected suites is still read**
  (`reviewSelection`, `scripts/lib/handoff-ledger.mjs:375`). It is a
  handoff gate check over the runner's output, which this order leaves
  as it is. Reopen: a handoff is refused or admitted on a misread of that
  list.
- **An instance's dispatch allocated before the update costs one extra
  step.** Reopen: an instance reports a completion it could not make from
  its report.
- **The reviews lane's report format is not this record.** A review
  worker's result is WO-300's.

**Non-goals:**
- the count and the hold, which are WO-293's;
- the re-cut, which is WO-319's;
- the criterion's form as fields, which is decided and not filed;
- any change to what returns an order;
- rewriting a closed report;
- the pull request's body and the release notes.

**Operator-review assumptions:**
- The Markdown report stays the thing a person reads, and no program
  reads it.
- An instance that updates with a dispatch in flight writes that
  dispatch's record once.
