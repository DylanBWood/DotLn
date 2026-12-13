# WO-349 — A final review is told the gate run its pass binds and its publication reads (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. At final review the owed list changes
for two shapes of order, and a pass binds a standing row it did not bind
before. No row that passes today is refused. The classification is
assigned at activation under the standing opt-out default.
**Judged base:** `cc3c6fe41`.
**Cost:** Changes three reads so that they ask what one reader already
answers; the estimate is 40 to 70 production lines in
`scripts/lib/closeout-scope.mjs`, `scripts/lib/lifecycle-evidence.mjs` and
`scripts/resume.mjs`, with their cases. It removes a refusal at
publication and a correction that an instance's reviewers have met in
three shapes of order, each answered by a gate run nobody had been told
was owed.
**Nomination provenance:** Three entries an instance wrote for core, of
2026-11-23, 2026-12-01 and 2026-12-11, read against this repository's
source by the planning pass of 2026-12-13
([the pass document](../planning/passes/standard-pass-instance-returns-2026-12-13.md#orders-filed-and-amended)).
**Depends on:** none.
**Recommended placement:** after WO-348. It blocks no instance's next
order: each shape has a route that costs one more gate run.
**Architecture:** [The execution guide](../product/07-execution-guide.md),
where it says what a final review runs before its pass and what
publication reads.

**Objective:** The checks a final review is told it owes are the ones its
pass consumes and its publication requires. A reviewer who runs what the
briefing lists, and nothing else, records a pass that publishes.

**Observed gap (dated 2026-12-13 at `main` `cc3c6fe41`, v1.14.0):**

Four readers decide which gate run a final review stands on, and they
disagree in three shapes of order.

- **The closeout selection**, which the briefing and `worktree integrate`
  print, accepts a passing complete review row at the code identity from
  this worktree's index, or from the main checkout's where this worktree
  holds none (`standingReviewRow`, `scripts/lib/handoff-ledger.mjs:561-569`;
  `scripts/lib/gate-reuse.mjs:368-371`).
- **The pass** of a launchpad order whose criteria name no `npm test`
  looks in this worktree's index alone
  (`scripts/lib/lifecycle-evidence.mjs:126-131`) and, finding none,
  records no gate with an advisory.
- **Publication** requires a recorded passing reviewer `npm test` row for
  every launchpad order (`scripts/lib/release-records.mjs:62-78`).
- **The correction** that binds a gate afterwards reads this worktree's
  index alone (`scripts/resume.mjs:3567`).

The three shapes:

1. _An order whose criteria name only the document gate, at main's code
   identity._ The closeout says a standing row satisfies the run. The
   pass binds nothing, publication refuses, and the correction cannot
   see the row the closeout named.
2. _An order whose every change lies under the instance's own root._ The
   closeout owes no complete run (`scripts/lib/closeout-scope.mjs:467-480`),
   and publication refuses without one.
3. _A target order whose criteria name no review gate._ The closeout
   lists the plain target gate (`scripts/lib/closeout-scope.mjs:491`,
   printed at `:563`), and the pass consumes only a row of the review
   selection (`scripts/resume.mjs:2782`).

**Design (scope discipline):**

- **The pass and the correction ask the closeout's reader.** For a
  launchpad order, `final-review-result pass` finds its product gate
  through `standingReviewRow`, and `correct --set productGate` finds the
  row it names through the same reader. A row the closeout accepted is
  the row the pass binds.
- **At final review the closeout owes what publication reads.** In the
  phases `verified` and `final-review`, a launchpad order owes the
  complete review run whatever its paths, and the selection says that
  publication reads its row. The executor's and the verifier's
  selections keep the exemption for the instance's own paths.
- **At final review a target order's gate is the review form.** In those
  two phases the selection for a target order is `review`, so the owed
  list prints `--review`.
- **Alternatives not taken.**
  - _Publication accepts the document gate for an order that owes no
    complete run._ It differs on what a published change to a launchpad
    stands on. Reopen: the owner says an order under the instance's own
    root publishes on the document gate alone.
  - _One module that all four readers call._ It differs on size: the
    four are in four files with their own tests. Reopen: a fourth shape
    is recorded in which two of them disagree.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run criterion 1's rows 1 and 3, criterion 2's rows 1
   and 5 and criterion 3's row at that base and keep the outputs. If a
   control fails to show its named failure, record the output in a
   decision and in the standing file, end the dispatch without a handoff
   and return the order for amendment.
2. Change the three reads. For each, run the clean cases first and then
   the controls that plant a fault, and keep both outputs for the
   handoff.
3. Run the Evidence gate.

**Acceptance criteria (all required)**

1. At final review the owed list names the run the pass and publication
   read. Supported input: fixture orders in the phases the rows name,
   made by the kit's own lifecycle commands. Commands:
   `npm test -- --only target-worktree` (rows 1, 2 and 5) and
   `npm test -- --only worktree-integration` (rows 3, 4 and 6).

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a verified target order whose criteria name no review gate, and its final-review briefing | the owed list holds the target gate's command with `--review` |
   | the same order in its executing phase, and its briefing | the owed list holds the target gate's command without `--review` |
   | a verified launchpad order whose every change lies under the instance's own root and whose criteria name no `npm test`, and its final-review briefing | the owed list holds `npm test -- --review` |
   | the same order in its executing phase, and its briefing | the owed list holds no `npm test` |
   | `worktree integrate` for the order of row 1 at final review | it prints the owed list the briefing printed |
   | `worktree integrate` for the order of row 3 at final review | it prints the owed list the briefing printed |

   Control: rows 1 and 3 fail at the base (read at `cc3c6fe41`:
   `scripts/lib/closeout-scope.mjs:491` and `:467-480`); the executor's
   first step runs them there. Rows 2 and 4 hold at the base and fail
   under the planted fault that applies the change in every phase. Rows
   5 and 6 fail under the fault that changes the briefing's reader alone.

2. A pass binds the row its closeout accepted, and the correction sees
   it. Supported input: a fixture launchpad order whose criteria name
   only `npm run test:docs`, at the main checkout's code identity, with
   gate rows written by the runner. Command: `npm test -- --only resume`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a passing complete review row in the main checkout's index alone, and `final-review-result pass` | the recorded event's product gate names that row |
   | the same pass | its output holds no `No passing product gate at this code identity` |
   | no row in either index, and the same pass | its output holds `No passing product gate at this code identity` |
   | a row in the main checkout's index at another code identity, and the same pass | the recorded event holds no product gate |
   | a pass recorded with no gate, then `correct --set productGate` naming a row that stands in the main checkout's index alone | the correction is recorded |
   | the same correction naming a row at another code identity | the correction is refused |

   Control: rows 1, 2 and 5 fail at the base (read at `cc3c6fe41`:
   `scripts/lib/lifecycle-evidence.mjs:126-131` and
   `scripts/resume.mjs:3567`); the executor's first step runs rows 1 and
   5 there. Rows 3, 4 and 6 hold at the base and fail under the planted
   fault that takes any complete row whatever its identity.

3. A pass that bound the closeout's row publishes. Supported input: the
   fixture order of criterion 2's row 1 after its pass. Command:
   `npm test -- --only worktree`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | that order's publish, run in a fixture that pushes nowhere | it is not refused for `no recorded passing reviewer npm test row` |

   Control: the row fails at the base, where the pass records no gate
   (`scripts/lib/release-records.mjs:62-78`); the executor's first step
   runs it there.

4. Write-backs land in the affected product documents and in
   `docs/evidence/WO-349/decisions.md`; the decisions index is refreshed.

5. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only resume`, `npm test -- --only worktree`,
`npm test -- --only worktree-integration`,
`npm test -- --only target-worktree`, `npm test -- --only process-debt`.

**Evidence gate:** under `docs/evidence/WO-349/`: the decisions, with each
control's failing output; the handoff's complete run, review run and
document gate.

**Write-back duty:** `docs/product/07-execution-guide.md` and `docs/KIT.md`,
where they say what a final review runs before its pass, what a standing
row satisfies and what publication reads; the reviewer's role sentence on
the closeout selection, through its source. The release's Read before
upgrading says that a final review of an order under the instance's own
root now owes the complete review run before its pass.

**Known issues and carry-ins:** A target order whose launchpad code
changed still records no launchpad gate at its pass, while publication
requires one where the launchpad's code identity differs from the merge
base; that case stays with its register row (FUP-048618f9ee2eb349). The
pass's own fallback for a launchpad order takes a plain complete row
where this worktree holds one; the closeout's reader takes a review row.
The executor records which the fixture shows after the change.

**Non-goals:** What publication requires; the executor's and the
verifier's closeout selections; the target gate's own selections; a
shared module for the four readers.
