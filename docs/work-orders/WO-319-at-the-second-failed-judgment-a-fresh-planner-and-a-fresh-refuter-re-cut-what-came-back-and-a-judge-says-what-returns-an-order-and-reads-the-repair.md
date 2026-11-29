# WO-319 — At the second failed judgment a fresh planner and a fresh refuter re-cut what came back, and a judge says what returns an order and reads the repair (version assigned at activation)

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-293",
    "relation": "satisfied-by-close",
    "reason": "the count of failed judgments, whose second this order acts on, and the stop row judgment-bound it shares"
  },
  {
    "workOrderId": "WO-300",
    "relation": "satisfied-by-close",
    "reason": "a review worker's whole validated result with its request id, and the recut field and its validation, which WO-300 delivers and this order uses"
  }
]
<!-- dotln-dependencies:end -->

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** machinery
**Review ladder:** paired
**Release classification:** minor. At the second failed judgment of an
activation, the fix session launches two fresh workers with commands the
kit has. A planner worker is assigned exactly what the two failed
judgments returned, as their completion events record it, and answers for
each that it stands or how its evidence is re-cut. A refuter judges that
answer. An amendment the refuter admits binds without the owner's words,
and the owner can withdraw it with the command he has. A smaller promise
the owner named in the order's text at filing is cited by its exact
passage, and no other narrows a promise. `repair-complete` after the
second failure waits for the re-cut: it refuses in core and advises in an
instance, under WO-293's row `judgment-bound`. The verifier's and the
reviewer's roots, and the verify briefing after a repair, state the five
grounds that return an order and say what a judgment after a repair
reads, so an order activated after this one names the architecture's §3
and repeats none of it. A final review that its own reading finds
blocked fails, and its repair goes to a repair dispatch. No program reads
an order's prose or a report's
lines for a fact: the program reads records and compares bytes, and the
workers read the text. This order supersedes WO-296. Assigned at
activation under the standing opt-out default.
**Cost:** deletes at the base, in the verifier's procedure
(`packages/skeleton/src/loadouts/contributor.ts:382`), the clause "attack
the change and review the whole implementation, as product 07
§Verification review and attack directs" (109 bytes, replaced by a clause
of 113) and the sentence "A finding that breaks no criterion and no
behavior `main` had is a follow-up, never blocking." (94 bytes); in the
verifier's rule on findings (`:385`) its first sentence, from "A blocking
finding names the criterion it fails" to "blocks whatever criterion it
misses." (374 bytes); in the verifier's step (`:1140`) the words ",
review the implementation" (27 bytes); in the reviewer's procedure
(`:408`) the sentence "Review the full subject diff and complete
numbered verification sequence against the original order." (100 bytes,
replaced by one of 129); the reviewer's sentence "A finding outside the
criteria that breaks no behavior `main` had is a follow-up by rule, never
blocking." (`:413`, 105 bytes); the second sentence of product 07's screen
"Whether a criterion can be settled", which waits for WO-296; in the
reviewer's step (`:1152`) the words "Otherwise finish substantive fixes;",
replaced by the rule of WO-287-D091 that a blocking defect the reviewer's
own reading reproduces fails the review and goes to a repair dispatch, one
bounded edit excepted (167 bytes more), and in its next step (`:1153`) the
free fix "If it fails, fix, format and start a fresh complete run.",
reconciled with that rule (99 bytes more); and WO-296's design, never built:
one command of three steps, one feature and nineteen numbered items. It
adds one shared sentence of 511 bytes that states the five grounds in both
roots, so the verifier's root is 20 bytes larger and the reviewer's 701;
WO-301, which follows, takes more than 1,000 bytes out of each. It adds,
by estimate, about 40 lines for one flag `--recut` on `npm run worker --
review --kind criteria --order WO-NNN`, which prepares WO-300's re-cut
request from the completion events, about 50 lines for one flag `--recut
<round>` on `npm run plan -- amend-order` with its assignment and span
checks, about 30 lines for the check in `repair-complete`, about 8 lines
for one status line, about 5 lines for the verify briefing's sentence
after a repair, two lines of the fix briefing, and about twelve cases.
The `recut` field of `ReviewResult` v2 and its validation are WO-300's,
and this order uses them. It adds no command, event type or record type:
the rounds are the worker store's records, and the binding is the
existing `PlanExecutionAmended` in `docs/control/plan-refutations.jsonl`.
Net, about 135 lines more than it deletes. It is still worth it: the
operator directed that a criterion that proves wrong is the planner's and
the refuter's to settle and not his; WO-288's criterion 23 came back from
ten of its first eleven verifications with nothing but repair weighed for
it; and every order activated after this one drops the block of about
twenty lines that states the grounds of return and what is read again.
`packages/skeleton/src/loadouts/contributor.ts` is a registered evidence
source: the editions it stales are re-minted with `npm run sync`. No file
of `FEEDBACK_SOURCE_PATHS` is edited. The executor records each changed
root's bytes against its cold-start ceiling, and a root over its ceiling
at handoff is named with its measure. One complete review run at handoff.
Wall-clock, tokens and steps are unknown until run.
**Nomination provenance:** two messages the operator sent on 2026-11-23
while that day's pass ran (ignored captures SHA-256
`1873874c50d48842066af140d3a18d11680c5ebf45b325b63574bd07615eb4f7` and
`002461b05862d9020f0b43e0437564256a3d7454b6674e16b9a6ae5598a81631`): in
paraphrase, criteria that were judged should not be left to him to
adjudicate and update by hand, and that is the planner's and the
refuter's work. WO-296 was filed from them. The room of 2026-11-25 put the
re-cut at the second failed judgment in its plan's section 4, and the room
of 2026-11-28 split this order from WO-293. The reviewer's step on a fix in
review is WO-287-D091, the operator's objection of 2026-11-18 to a final
review that spent its budget repairing what it should have failed on
(register row FUP-67b1b6cf60bba81f).
**Depends on:** WO-293 and WO-300, as the block above types them. It
needs nothing of WO-301 or of any order contract.
**Recommended placement:** directly after WO-300, which it cannot be
built without. WO-293 alone already ends a loop at the third failed
judgment.
**Judged base:** `77b5fc11e`, for the role text and the commands this
order extends. The executor records in its first decision the commit that
`worktree start` created the worktree from, read from the start command's
own output; that commit must hold WO-293 and WO-300, and the executor's
first step re-runs every control there before any source changes.

**Objective:** When a second failed judgment returns an order, the two
roles that set an order's bar look again at what came back. A planner
worker says that each item stands and names its repair, or re-cuts how it
is evidenced, relying on a smaller promise only where the order's filed
text names it. A refuter judges
that answer, and neither is the session doing the work. An amendment they
admit binds, nobody asks the owner, and he can withdraw it. A judge
returns an order only on the five grounds, and after a repair it
reproduces what came back and judges what the repair reaches.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):**

- **A returned criterion changes only on the owner's word.** The repair's
  briefing names one report and nothing about how often the order came
  back (`repairBriefing`, `scripts/resume.mjs:1690-1700`). The routes it
  names for a criterion are a defect record, a waiver and an amendment
  (`unmetBriefing`, `:1513-1525`), and the last two need his words.
  `amendPlanOrder` binds an amendment to a decision as an
  "Operator-authorized execution change"
  (`scripts/lib/plan-receipts.mjs:1530`), and its usage names an
  "operator-authorization reason" (`scripts/refute-plan.mjs:604-607`).
- **The owner can already withdraw an amendment:** `plan amend-order
  <WO-NNN> --withdraw <row-ordinal> <reason>` (`scripts/refute-plan.mjs:594-603`).
- **`repair-complete` asks nothing of how often the order came back**
  (`scripts/resume.mjs:2369-2399`).
- **The worker commands this order extends exist.** `npm run worker --
  review --kind criteria|design|consistency|combined --host codex|claude
  ... --order WO-NNN ... --recheck <report>`
  (`scripts/lib/review-worker.mjs:70-71`, arguments at `:74-140`). A
  recheck reads its prior report's `.json` record (`readPrior`, `:361`).
- **No session may ask the owner to change a criterion already.** The
  shared rule `own-decisions` says "do not ask the operator to arbitrate
  implementation or change criteria" (`contributor.ts:188-191`), but
  nothing else changes one.
- **The roots read everything again after a repair, and do not state the
  grounds.** The verifier's procedure says "attack the change and review
  the whole implementation" at every dispatch (`contributor.ts:382`), and
  its step says "attack each criterion with your own probes, review the
  implementation" (`:1140`). The reviewer's procedure says "Review the full
  subject diff and complete numbered verification sequence against the
  original order" (`:408`). Product 07 already says the opposite for a
  re-verification: "re-derive every criterion whose surfaces the repair
  diff touches and reproduce the repaired findings. Carry untouched claims
  with their original evidence" (`docs/product/07-execution-guide.md:4005-4009`).
  Neither root lists the five grounds; each order repeats them, as WO-297
  does in its Design.

**Design (scope discipline):**

- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.
- **When.** At the second failed judgment of an activation, by WO-293's
  count, once in an activation.
- **What came back.** The re-cut's subject is read from the `returned`
  fields that WO-293 writes on the two failed completions, and WO-301
  later fills from the result records:
  - each criterion either completion returned, with the report ids that
    returned it: a criterion first returned by the second judge has one
    source report, and one returned by both has two;
  - each blocking finding that names no criterion, such as a failing
    suite, by its finding id and its report id, with no criterion number.

  Where a completion was written before WO-293 and carries no `returned`,
  the request marks that report's items unknown; the planner lists them
  from that report, and the refuter judges the list.
- **The fix briefing at the second failure** names the two failed reports
  by the paths their completion events record, the order's path, and the
  two commands below with the order filled in. The program reads no line
  of either report.
- **The planner worker.**
  - Command: `npm run worker -- review --kind criteria --host <claude|codex> --order WO-NNN --recut`.
  - The flag prepares WO-300's re-cut request. It binds the activation, the
    order's filed bytes at the revision the activation started from, each
    assigned key, and the identities and digests of the completions and
    reports behind each key.
  - The planner's answers are WO-300's. For each assigned key it gives
    `stands`, naming the repair, or `re-evidence`, carrying the exact
    replacement criterion, including all its scenario rows, and saying
    what evidence ceases to be required. It relies on a smaller promise
    only with a reference to that promise's exact passage in the bound
    filed order.
  - The worker changes nothing in the checkout.
- **The refuter.**
  - Command: `npm run worker -- review --kind criteria --host <claude|codex> --order WO-NNN --recheck <the planner round's record>`.
  - WO-300's refuter request binds the planner round's accepted digest. The
    refuter judges each assigned key, with its reason: whether the list is
    complete, whether each answer holds, whether a replacement keeps the
    supported inputs, the observable, the command and the objective, and
    whether a cited passage is a smaller promise the owner named.
- **The session writes no byte of its own.** It writes each admitted
  replacement into the order in place of the criterion it replaces, as
  given.
- **An amendment binds on the refuter's judgment.**
  `npm run plan -- amend-order WO-NNN --recut <the refuter round's record>`
  binds `PlanExecutionAmended` with both rounds' request ids and digests,
  and what each replacement no longer requires, in place of an owner's
  decision. It is admitted only when all of these hold:
  - the planner round's request binds the order's filed bytes, and its
    assigned keys are exactly the items the two completions returned, no
    key missing and none added; for a report whose items were unknown, the
    keys are the list the refuter judged;
  - the refuter round binds the planner round's accepted digest and admits
    every key whose answer changes the order;
  - a comparison of the order's bytes with the bound filed bytes finds
    every changed span to be exactly one admitted replacement, and each
    replacement once;
  - each passage a replacement cites occurs, byte for byte, in the bound
    filed order;
  - both rounds name this order and were recorded after the second
    failure.

  The program compares bytes and records. Whether a replacement keeps the
  promise is the refuter's judgment, made against the original order, the
  actual finding and its source reports.
- **`repair-complete` after the second failure** reads the latest planner
  round of this order and activation and the refuter round over that
  planner round, both recorded after the second failure, so that a later
  pair takes the place of one whose refuter returned a key, the refuter's judgment of each key
  being in its `recut[]` (WO-300). It is admitted when every assigned key
  has one of three outcomes:
  - a `stands` answer the refuter admitted;
  - a `re-evidence` answer the refuter admitted, bound by `amend-order
    --recut`;
  - the owner's waiver recorded after the failure (`CriterionWaived`, his
    words).

  Otherwise it refuses in core, naming the open keys and the commands. In
  an instance it records with one advisory, and at `off` it records. This
  is WO-293's row `judgment-bound`: one stop, enforced in two places.
- **The owner sees and can undo it.** `npm run resume -- status` prints,
  for each bound re-cut, one line naming the refuter round, what the
  criterion no longer requires, and `npm run plan -- amend-order WO-NNN
  --withdraw <row-ordinal> <reason>`.
- **Nobody asks.** `own-decisions` already forbids asking the owner to
  change criteria, and the fix briefing now names the route that does, so
  that rule is unchanged.
- **The roots: the sentences that change.**
  - Verifier, `contributor.ts:382`: "attack the change and review the
    whole implementation, as product 07 §Verification review and attack
    directs" becomes "attack the change; after a repair, follow product
    07's re-verification paragraph and name what you could not read"; its
    last sentence, "A finding that breaks no criterion and no behavior
    `main` had is a follow-up, never blocking.", is deleted.
  - Verifier, `:385`: its first sentence, from "A blocking finding names
    the criterion it fails" to "blocks whatever criterion it misses.", is
    replaced by the shared sentence below. The rest of `:385` stays until
    WO-301.
  - Verifier, `:1140`: ", review the implementation" is deleted.
  - Reviewer, `:408`: "Review the full subject diff and complete numbered
    verification sequence against the original order." becomes "Judge the
    integration of `main`, the release surfaces and what the last
    verification named as unread, against the original order."
  - Reviewer, `:413`: "A finding outside the criteria that breaks no
    behavior `main` had is a follow-up by rule, never blocking." is
    replaced by the shared sentence below.
  - Reviewer, `:1152`: "Otherwise finish substantive fixes; remove any
    scratch repository still in the worktree; prepare release surfaces and
    run `npm run format`." becomes "A blocking defect your own reading
    reproduces fails the review the same way, and its repair follows under
    its own dispatch; a fix in review is at most one bounded edit with a
    case that fails without it. Remove any scratch repository still in the
    worktree; prepare release surfaces and run `npm run format`." This is
    WO-287-D091's rule.
  - Reviewer, `:1153`: "If it fails, fix, format and start a fresh complete
    run." becomes "If it fails, the review fails on it, unless its fix is
    the one bounded edit the step before allows; after that edit, format and
    start a fresh complete run."
  - The shared sentence, one constant in `contributor.ts`:

    ```text
    Return the order only on a ground of docs/product/14-how-work-runs.md §3: a listed scenario or required suite failing at this tree; a kept reproduction of an earlier blocking finding still failing; on supported input, in what the change adds or alters, a counterexample, a wrong result accepted or a record lost or misfiled; a regression against `main` on supported input; or a clean-room, authority or credential breach. Anything else is a follow-up, and a check that could not run neither passes nor returns.
    ```

  - The verify briefing (`verificationBriefing`, `scripts/resume.mjs:1725-1726`)
    of an order that has a failed judgment behind it gains the same clause
    as the verifier's procedure, "after a repair, follow product 07's
    re-verification paragraph and name what you could not read", and the
    shared sentence. A dispatched verifier reads the same words in its
    briefing as in its root.
  - Product 07, the re-verification paragraph (`:4005-4009`), gains "Where
    the repair's reach is unknown, read wider and name what was not
    read."
  - Product 07, the first duty (`:3902-3906`), keeps "a member outside the
    declared list or vocabulary" and adds "where the criterion promises to
    refuse it".
- **WO-296's obligations, and where this order carries each:**

  | WO-296's obligation | Here |
  | --- | --- |
  | A criterion two verifications returned is re-cut by a fresh planner worker and judged by a fresh refuter | The re-cut at the second failed judgment, which is assigned every criterion either failed judgment returned |
  | An amendment they admit binds with no authorization of the operator's | `amend-order --recut` |
  | The session writes no byte of the criterion | The session writes each admitted replacement as given, and the command checks every changed span against it |
  | What the amended text no longer requires is not dropped unseen | What each replacement no longer requires, in the bound event and on the status line |
  | The operator reads each re-cut and can withdraw it | The status line, and the existing `amend-order --withdraw` |
  | Once in an order | Once in an activation |
  | Nobody asks the operator | `own-decisions`, unchanged, and the briefing's route |
  | Off by one line | `judgment-bound` at `off`, in place of a feature |

Rejected:

- _A program that compares the order's criteria and objective before and
  after._ It differs on who reads prose. Locating a criterion in an order
  is a read of Markdown for a fact, which the architecture forbids a new
  program to make; the refuter reads it, and the command compares bytes.
- _The criteria returned, read by this order's command from the reports._
  It differs on who reads prose. The result command already reads the
  report and computes what it returned, and WO-293 records that on the
  completion; this order reads the record.
- _WO-296's own design, kept as its own order._ It differs on what is
  re-cut and when. WO-296 re-cuts one criterion returned by two
  verifications; this order re-cuts everything the second failed judgment
  of either kind brings back, and carries each of WO-296's obligations as
  the table above shows.
- _A `Recut` record and a `recut` command._ They differ on what is reused:
  the worker store and the amendment log already exist.
- _"Nothing else is read" after a repair._ It differs on what a repair can
  reach: where its reach is unknown, the judge reads wider.

**Execution plan (the executor follows these steps in order; observed at
`77b5fc11e`, 2026-11-28, read again at the start commit):** A step's check
is one case, run alone under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern "<case name>" <file>`.
No suite runs alone before the order's one complete run, except to
reproduce a failure that run names.

1. **The controls, before any source changes.** Write the cases of
   criteria 1 to 5 in `scripts/test-judgments.mjs` (WO-293's file), whose
   cases make their own owned roots with `createFixtureRoot`; the worker
   cases use the fixture transport, as `scripts/test-review-worker.mjs:173`
   (`review`) does. Write criterion 6's case beside `WO-276 criterion P4`
   (`packages/skeleton/test/executor-supports.test.ts:310`). Run each case
   alone at the start commit, record its failing output, and plant each
   fault the controls name. A case whose control says it fails there and
   that passes goes back to planning with its output, and the order stops.
   Change the existing case of `scripts/test-off-ramps.mjs` in which WO-102
   fails `VER-002`, runs `fix` and records `repair-complete` (`:2146-2169`):
   its subject is the gate index's advisory, not the re-cut, so before that
   `repair-complete` it writes `{"version": 1, "stops": {"judgment-bound": "off"}}`
   as the fixture's `dotln.config.json`, and removes it after the
   assertion at `:2169`, which stays. The fixture is a core root, where the
   stop refuses (`scripts/lib/config.mjs:1442-1449`), and `npm test --
   --only resume` runs the case (`scripts/test-resume.sh:29`).
2. **The briefing.** `repairBriefing`. Check:
   criterion 2.
3. **The planner worker's flag.** `scripts/lib/review-worker.mjs`, which
   prepares WO-300's re-cut request from the completion events. Check:
   criterion 3.
4. **The amendment's flag.** `amendPlanOrder` in
   `scripts/lib/plan-receipts.mjs` and the usage in
   `scripts/refute-plan.mjs`. Check: criterion 4.
5. **The handoff's check, the status line and the verify briefing.**
   `repair-complete`, `renderOrder` and `verificationBriefing` in
   `scripts/resume.mjs`. Check: criteria 1, 5 and 6.
6. **The roots and product 07.** The sentences the Design names, then
   `node scripts/harness.mjs emit`, `npm run sync` and `npm run meta`.
   Check: criterion 6.
7. **Write-backs.** As the Write-back duty lists.
8. **The handoff sequence of §Discipline.**

**Deliverables:** the briefing lines; the `--recut` flag on the review
command; the `amend-order --recut` flag; the handoff's check; the status
line; the verify briefing's sentence; the roots' sentences and product
07's two changes; the cases; the write-backs.

**Acceptance criteria (all required)**

1. **At the second failed judgment, the handoff waits for the re-cut.**
   - Supported input: a fixture order taken through two failed
     verifications by the real commands, then `fix`, then `repair-complete`
     with a valid handoff and passing gate evidence.
   - Command: `node scripts/harness.mjs bounded -- node --test --test-name-pattern "WO-319 criterion 1" scripts/test-judgments.mjs`.

   | Given | Then |
   | --- | --- |
   | No re-cut rounds, at core's level | `repair-complete` is refused, naming `--order WO-999 --recut` |
   | No re-cut rounds, with `"stops": {"judgment-bound": "advise"}` | `repair-complete` records, and its output holds `judgment-bound` |
   | A planner round answering `stands` for each assigned key, and a refuter round over it whose `recut[]` admits each, at core's level | `repair-complete` records |
   | One failed judgment only, at core's level | `repair-complete` records |
   | The refuter's `recut[]` returns criterion 1's `stands` and admits the other keys | `repair-complete` is refused, naming criterion 1 and `--recut` |
   | The refuter admits a `re-evidence` answer for criterion 1 that no `amend-order --recut` has bound | `repair-complete` is refused, naming criterion 1 and `amend-order --recut` |
   | The owner's waiver of criterion 1 recorded after the second failure, and the other keys' `stands` admitted | `repair-complete` records |
   | Both rounds recorded before the second failure | `repair-complete` is refused, naming the planner round |
   | Both rounds naming another order | `repair-complete` is refused, naming the planner round |
   | A first pair whose refuter returned criterion 1, then a second planner round and a refuter round over it that admits each key | `repair-complete` records |

   Control: rows 1, 2, 5, 6, 8 and 9 fail at the base, which records the
   handoff and asks nothing of the count (`scripts/resume.mjs:2369-2399`);
   each case asserts the name its Then gives, so a refusal for another
   reason does not pass it. Rows 3, 4 and 7 hold at the base; a check that
   refuses whatever the rounds say fails rows 3 and 7, and a check that asks
   at every failure fails row 4. The planted fault of a check that admits
   once any planner round and any refuter round exist fails rows 5, 6, 8
   and 9. Row 10 holds at the base; its planted fault, a check that reads
   the first pair and not the latest, fails it. Checked at the base by reading; the
   executor's first step runs each row and each plant.

2. **The fix briefing names both failed reports and the two commands.**
   - Supported input: criterion 1's log.
   - Command: as criterion 1, `"WO-319 criterion 2"`.

   | Given | Then |
   | --- | --- |
   | The briefing of `npm run resume -- fix` at the second failed judgment | names the first failed report's path |
   | The same briefing | names the second failed report's path |
   | The same briefing | holds `--recut` |
   | The same briefing | holds `--recheck` |

   Control: every row fails at the base, where `repairBriefing` names one
   report and no re-cut (`scripts/resume.mjs:1690-1700`); the first
   report's path is the row that the base cannot show. Checked at the base
   by reading.

3. **The re-cut request assigns exactly what came back.**
   - Supported input: two failed completions recorded by the real commands
     under WO-293, then `npm run worker -- review --kind criteria --host
     claude --order WO-999 --recut --prepare`, which creates the request
     and prints its id and brief (WO-300). A row's request is the brief that
     `--prepare` prints.
   - Command: as criterion 1, `"WO-319 criterion 3"`.

   | Given | Then |
   | --- | --- |
   | The first failure returned criterion 1; the second returned criterion 1 and a blocking finding F2 with a `regression` basis | the request assigns criterion 1 with both report ids |
   | The same | the request assigns F2 with the second report's id only, and no criterion number |
   | The first failure returned criterion 1; the second returned criterion 3 | the request assigns criterion 3 with the second report's id only |
   | The first failure written before WO-293, with no `returned` | the request marks the first report's items unknown |
   | The first row's log | the request binds the digest of the order's filed bytes |
   | A recorded planner round, then `npm run worker -- review --kind criteria --host claude --order WO-999 --recheck <the planner round's record> --prepare` | the printed refuter request binds the planner round's accepted digest |

   Control: every row fails at the base, where `--recut` is not an
   argument the helper takes (`scripts/lib/review-worker.mjs:74-140`); that
   shows only that it is absent. Two planted faults decide something: a
   request built from the last failure alone fails rows 1 and 3, and a
   request that assigns criteria only fails row 2. Row 6 runs WO-300's
   refuter request through the kit's own command; its planted fault, a
   refuter request bound to no planner digest, fails it. The executor's first
   step runs each row and each plant.

4. **An amendment binds only as the refuter admitted it, and proves the
   same promise.**
   - Supported input: a fixture planning repository with a judged horizon,
     the first row's log of criterion 3, a planner round and a canned
     refuter round through the fixture transport.
   - Command: as criterion 1, `"WO-319 criterion 4"`.

   | Given | Then |
   | --- | --- |
   | Criterion 1 replaced by the planner's proof-equivalent replacement, and the refuter admitting it | `npm run plan -- amend-order WO-999 --recut <refuter round>` binds |
   | The same | the bound `PlanExecutionAmended` holds both rounds' digests |
   | The same replacement, and another span of the order also changed | refused, naming the line of that span |
   | The order holding the replacement with one byte changed | refused, naming criterion 1 |
   | A planner round whose request binds other filed order bytes | refused, naming the order's digest |
   | A planner round whose request omits the returned F2 | refused, naming F2 |
   | A planner round whose request assigns criterion 4, which no completion returned | refused, naming criterion 4 |
   | A replacement that weakens only criterion 1's observable, and the refuter's judgment returning it | refused, naming the refuter's judgment of criterion 1 |
   | A replacement that narrows criterion 1 and cites a passage that is not in the bound filed order | refused, naming that passage |
   | A refuter round bound to another planner round's digest | refused, naming that digest |
   | Both rounds recorded before the second failure | refused, naming the planner round |
   | Both rounds naming another order | refused, naming the planner round |

   Control:
   - Rows 1 and 2 fail at the base, which passes three arguments to
     `amendPlanOrder` (`scripts/refute-plan.mjs:604-612`) and refuses
     `--recut` as the decision with "execution amendment decision must
     belong to the order" (`scripts/lib/plan-receipts.mjs:1551-1554`); that
     shows only that the flag is absent.
   - Rows 3 to 12 each assert their own named field, which that refusal
     does not name. Their planted fault, a binding that checks only that a
     refuter round exists, fails each. A binding that ignores cited
     passages fails row 9 alone, and one that ignores when and for which
     order the rounds were recorded fails rows 11 and 12.
   - The executor's first step runs each row and each plant.

5. **The owner sees a bound re-cut and how to withdraw it.**
   - Supported input: criterion 4's first row, bound.
   - Command: as criterion 1, `"WO-319 criterion 5"`.

   | Given | Then |
   | --- | --- |
   | `npm run resume -- status` | holds `npm run plan -- amend-order WO-999 --withdraw` |

   Control: the row fails at the base, where status prints no re-cut
   (`renderOrder`, `scripts/resume.mjs:948-1002`). Checked at the base by
   reading.

6. **The roots state the grounds and say what a judgment after a repair
   reads.**
   - Command: `npm test -- --only skeleton` builds the package; the case
     beside `WO-276 criterion P4` runs alone as `node
     scripts/harness.mjs bounded -- node --test --test-name-pattern
     "WO-319 criterion 6" packages/skeleton/dist/test/executor-supports.test.js`.

   | Given | Then |
   | --- | --- |
   | The emitted `dotln-verifier` root under `.claude/skills` | holds `Return the order only on a ground of docs/product/14-how-work-runs.md §3` |
   | The emitted `dotln-reviewer` root under `.claude/skills` | holds `Return the order only on a ground of docs/product/14-how-work-runs.md §3` |
   | The emitted `dotln-verifier` root under `.claude/skills` | holds `after a repair, follow product 07's re-verification paragraph` |
   | The emitted `dotln-verifier` root under `.agents/skills` | does not hold `review the whole implementation` |
   | The emitted `dotln-reviewer` root under `.claude/skills` | holds `what the last verification named as unread` |
   | The emitted `dotln-reviewer` root under `.claude/skills` | holds `a fix in review is at most one bounded edit` |
   | The emitted `dotln-reviewer` root under `.agents/skills` | does not hold `Review the full subject diff and complete numbered verification sequence` |
   | The emitted `dotln-reviewer` root under `.claude/skills` | does not hold `Otherwise finish substantive fixes` |
   | The emitted `dotln-reviewer` root under `.claude/skills` | does not hold `If it fails, fix, format and start a fresh complete run` |
   | The briefing of `npm run resume -- verify` for an order that has a failed judgment behind it | holds `after a repair, follow product 07's re-verification paragraph` |

   Control: every row fails at the base, where no root holds the new
   sentences and both hold the old ones (`contributor.ts:382`, `:408`,
   `:1152`, `:1153`; `.claude/skills/dotln-verifier/SKILL.md:67`), and the verify briefing
   holds no such clause (`verifySentence`, `scripts/resume.mjs:1483`).
   The roots' rows are checked by the case above; the briefing's row runs
   as criterion 1, `"WO-319 criterion 6"`. Checked at the base by
   reading.

**Preflight:** `npm test -- --only resume`, which runs the changed case of
`scripts/test-off-ramps.mjs`, `npm test -- --only plan-refutation`,
`npm test -- --only skeleton`.

**Evidence gate:** under `docs/evidence/WO-319/`: the decisions, with each
control's failing output at the start commit and each planted fault's; the
verifier's and reviewer's roots' bytes before and after, against their
cold-start ceilings; the two rounds and the bound amendment from the
fixture; one recorded episode with real workers, in which a refuter is
given a replacement that weakens only the observable, with what it
answered, which is evidence and no criterion, since no criterion of the
kit rests on a deterministic reading of natural language; the handoff. The complete review run and document evidence are
those that §3 What ends an order and §Discipline require.

**Write-back duty:** product 07, "Verification review and attack" (the
re-cut, its two workers, the re-verification sentence and the first
duty's clause); product 07's screens before filing (the second sentence of
"Whether a criterion can be settled" becomes one line naming this order's
route); `docs/KIT.md` (its account of a criterion that proves wrong); the
order template, which names §3 in place of the grounds bullet. WO-296
becomes an umbrella record superseded by WO-319, as Fable's amendments
carry it. The release's Read before upgrading says that the second failed
judgment asks for a re-cut by two fresh workers before the next handoff,
that an amendment they admit binds without the owner's words and is
withdrawn with `amend-order --withdraw`, and that the verifier and the
reviewer now hold the five grounds.

**Known issues and carry-ins:**

- **For a failure recorded before WO-293, the list of what came back is
  the planner worker's, checked by the refuter.** No program reads it
  from the report. Reopen: a refuter
  admits a list that missed a criterion a report returned, and a later
  judgment returns the order on it.
- **Once in an activation.** A failure after the owner raises WO-293's
  ceiling starts no new re-cut. Reopen: a released order is held again on
  a criterion the re-cut never saw.
- **The refuter is a criteria worker with the code.** It is not the
  planning refuter, whose protocol grants no tools
  (`packages/skeleton/src/plan-refutation-protocol.ts:754-755`). Reopen: an
  admitted amendment is found by a later judgment to have weakened its
  criterion's observable.
- **The reviewer's root grows by 701 bytes until WO-301.** Reopen: it is
  over its cold-start ceiling at this order's handoff.

**Non-goals:** the count and the hold, which are WO-293's; the records of
the result commands, which are WO-301's; the criterion's form as fields
and a prediction before filing, which are decided and not filed; a cut of
a promise that the order did not name and the owner did not give.

**Operator-review assumptions:** a re-cut that keeps the objective, the
supported inputs and the observable binds on two fresh workers'
judgment, without his words, and he withdraws it with the command he has;
a smaller promise is his, named in the order at filing or given in his
words; a judge returns an order only on the five grounds, and after a
repair judges the repair and what it reaches and names what it could not
read.
