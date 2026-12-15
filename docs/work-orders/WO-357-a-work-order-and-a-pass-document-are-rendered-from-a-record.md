# WO-357 — A work order and a pass document are rendered from a record that shows its evidence (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. The planner files an order and its pass
from two records, and commands write the Markdown that every reader of
today reads. Orders and passes already filed are not judged. The
classification is assigned at activation under the standing opt-out
default.
**Judged base:** `b90d6a3e8`.
**Cost:** Adds two entries to the file of forms, two commands and one check
of anchors; the estimate is 220 to 300 production lines in
`scripts/lib/document-forms.mjs`, `scripts/lib/planning-document.mjs` and
`scripts/refute-plan.mjs`. It removes the skeleton of eleven empty headings,
the order template and the laying out of every order by hand.
**Nomination provenance:** The operator's dispatch of 2026-12-15 (ignored
capture SHA-256
`ccd117c875809982887e0c4bd0d8a89480aecd4abe54c20ed9df94bfc491ba4c`): a
planning pass by Codex some months ago filed orders that were far too thin,
and a planner's work should not show which model did it. Takes up the
records, without the seals, of two drafts the pass of 2026-11-25 set aside
([WO-302](../planning/passes/archive/data-is-the-record-2026-11-25/draft-WO-302.md),
[WO-304](../planning/passes/archive/data-is-the-record-2026-11-25/draft-WO-304.md)).
**Depends on:** WO-354, whose file of forms, validator and renderer this
order extends.
**Recommended placement:** after WO-356.
**Architecture:** [What each document says](../product/15-what-each-document-says.md#work-order),
sections _Work order_, _Planning pass_ and _Duties_.

**Objective:** The operator opens any work order and finds each claim with
the line of code or the output that shows it, each step with its check and
each criterion with its control, whichever model planned it. The pass that
filed it opens with a short answer to what was asked.

**Observed gap (dated 2026-12-15 at `main` `b90d6a3e8`, v1.15.0):**

- **An order's depth follows its planner.** On 2026-10-30 two passes planned
  the same items without seeing each other's work. Codex's four orders have
  954 to 1,780 words, name 6 to 12 files and refer to no line (pull request
  #256, closed). Claude's three have 2,807 to 4,400 words, name 19 to 21
  files and refer to six lines
  ([the comparison](../planning/passes/node24-features-config-plan-first-no-work-stream-2026-10-30.md#the-other-pass-read-after-the-operator-lifted-the-blindness)).
- **Nothing asks for an anchor.** The plan check reads an order's title,
  objective, criteria, cost and non-goals. An order whose gap is one sentence
  without a source passes it (`scripts/lib/plan-subject.mjs:461-523`).
- **Length is no better.** WO-342 has 9,415 words and failed four of its five
  verifications. The 38 pass documents since October have a median of
  6,970 words, and the longest has 19,489.
- **The pass document starts as eleven empty headings**
  (`scripts/lib/planning-document.mjs:41-69`), and none of them asks for an
  answer to the operator. The order template is read by no program, so an
  order is written beside the last one that looked good.

**Design (scope discipline):**

- **`order-v1` is the planner's record of one order**, with the page's parts
  as its fields, in the page's order. `repository`, which an order for a target
  alone has, is one of them, and the start reads it from the rendered header
  (`scripts/lib/work-order-repository.mjs:12-25`).
- **Its entries show what they claim.** A `gap` entry has a `claim` and a
  `shown`: an anchor (`path`, `line`) or a command with its output. A `plan`
  entry has `path`, `change` and `check`. A criterion has its form, its
  command, its rows and its control. A `notTaken` entry has its axis and what
  reopens it. An anchor's path and line are looked up at the judged base; a
  command is not run again.
- **`npm run plan -- order <record>` validates and renders.** It writes
  `docs/work-orders/WO-NNN-<slug>.md` in the layout that the index, the plan
  check, activation and the refuter read today, and keeps the record beside
  it as `WO-NNN.order.json`. Those readers do not change. Without a record it
  prints the empty one, with each field's limit, and
  `docs/work-orders/TEMPLATE.md` moves to the records.
- **`planning-pass-v1` is the record of the pass**: `asked`, with each thing
  the dispatch asked and the answer or the order that answers it;
  `readings`, `fixes`, `orders`, `declined`, `duties`, `validation` and the
  parts of the pass's pull request. `fixes` says of each earlier remedy
  whether it held.
  `npm run plan -- document` renders the pass document and, at the fixed path
  the publish reads, the body of its pull request under `# :memo: ` and the
  record's title.
- **No message goes unanswered.** Each entry of `asked` names its message's
  journal row, as a recorded rule does. `npm run plan -- check` reads the rows
  since each session's `planning:` dispatch and names each that no entry names,
  and each entry with no answer. It leaves out the host's own rows and a message
  marked `conversation only:`. A row marked `unattributed` counts: 1,834 of the
  1,849 Claude rows on this machine are, with all eleven messages of this pass.
- **`plan start` writes the record's empty form** in place of the skeleton.
  The red-tag and recorded-rule blocks keep their markers and their readers.
- **`plan refute` tells the parent of a stale cost table.** It already
  computes the table's state for the prompt
  (`scripts/lib/plan-subject.mjs:1037`) and prints it to the refuter alone.
  Its printed steps open with the command that refreshes the table. An
  instance's pass filed a receipt over a stale table on 2026-12-14.
- **An order is amended through its record.** `amend-order` binds the
  rendered bytes, as today.
- **Alternatives not taken.**
  - _The order contract of the WO-302 draft_, which lifecycle commands would
    read instead of the Markdown. It differs on reach: every reader moves.
    Reopen: the rendered layout and a reader disagree.
  - _The seal of the WO-304 draft._ It differs on what it stops: a pass that
    changed after its check. Reopen: that happens.
  - _The template file, kept beside the command._ It differs on what it can
    ask: a copied file asks for a part and cannot check an anchor or a limit.
    Reopen: a planner has to write an order where the command cannot run.
- **Trial.** The baseline is the first point above and the share of orders
  the criteria review and the refuter send back. The fifth release after
  this one measures both again over the orders filed since.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision, and criterion 3's
   host rows from a planning session of Claude Code. Before any source changes,
   run criterion 3's rows 1 and 5 there and keep the outputs. If a control
   fails to show its named failure, record it, end the dispatch without a
   handoff and return the order for amendment.
2. `docs/control/document-forms.json`: the two entries, then `npm run sync`.
   `scripts/lib/document-forms.mjs`: what their shapes need. Check:
   criterion 2.
3. `scripts/refute-plan.mjs:385-420`: `order` and `document`, with the
   anchor check through `git cat-file` at the judged base. Check:
   criterion 1.
4. `scripts/lib/planning-document.mjs:41-69`: the empty record, and `asked`
   against the journal; and the steps `plan refute` prints to the parent.
   Move the template, which the pass of 2026-12-13 links, to
   `docs/evidence/WO-357/`, with a row in `docs/control/document-moves.json`,
   and take its line out of `docs/README.md:86`. Check: criterion 3, and the
   link check.
5. Render the three orders of criterion 2 from records written for them, and
   compare the index's reading of both texts. Check: criterion 2.
6. `packages/skeleton/src/loadouts/contributor.ts:471-492`: the planner fills
   in records; then `npm run sync`.
7. Write back to the page, product 07 and the kit guide.
8. Run the Evidence gate.

**Acceptance criteria (all required)**

1. The order command refuses a record whose claim, step or criterion is not
   shown, and names it. Supported input: a fixture record with one fault, in
   a fixture repository whose base is named. Command:
   `npm test -- --only plan-refutation`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a `gap` entry with no `shown` | the refusal names `gap[0].shown` |
   | an anchor to a line past the file's end at the base | the refusal names the path and the line |
   | a `plan` entry with no `check` | the refusal names `plan[0].check` |
   | a criterion with no control | the refusal names that criterion |
   | a ninth `design` entry | the refusal names `design` and 8 |
   | a record with every part in its form | the order's file exists |

   Control: run when the command is built. Rows 1, 3 and 4 fail under the
   planted fault that skips the required fields, row 2 under the one that
   reads the working tree in place of the base, row 5 under the one that
   counts no items, and row 6 under the one that refuses every record.

2. The readers of today read a rendered order as they read a filed one.
   Supported input: records written for WO-353, WO-355 and WO-359 from their
   filed texts, which keep the page's limits, and a record of an order for a
   target. Command: `npm test -- --only plan-refutation`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the rendered text of each of the three | its criteria list equals the filed order's |
   | the same | its header fields equal the filed order's |
   | a record whose `repository` is `target` at a commit, and `npm run work-orders -- index` | the history's entry for its order says `Repository: target @` and that commit |
   | two fixture records whose texts share no word | their orders have equal heading lists |

   Control: row 1 fails under the planted fault that renders a criterion's
   first paragraph as two, row 2 under the one that leaves out the Depends on
   field, row 3 under the one that leaves out `repository`, and row 4 under the
   one that leaves out an empty part.

3. A pass says what it did with each thing it was asked, and publishes that.
   Supported input: a fixture pass opened with `plan start`, a recording `gh`,
   and the journal the hook writes from `scripts/fixtures/planning-messages/`
   (new): the prompt payloads and transcript rows Claude Code wrote for a
   dispatch, a message sent while the planner worked and a task's notice, as
   step 1 recorded them, words and identifiers replaced. Command:
   `npm test -- --only plan-refutation`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `npm run plan -- start fixture` | the pass's record exists with an empty `asked` |
   | a record whose one `asked` entry names the dispatch, and `npm run plan -- check` | the output names the second message's time |
   | the same | the output does not name the notice's time |
   | a record with one `asked` entry that has no answer, and the same command | the output names that entry |
   | a committed pass whose cost table is stale, and `npm run plan -- refute` | the first printed step holds `npm run meta -- --plan-cost` |
   | a complete record, and `npm run plan -- document` | the pass document's first part is _Answer_ |
   | the same, then the publish | the recorded `gh pr create` holds `:memo: ` and the record's title |

   Control: rows 1 and 5 fail at the base: `plan start` writes eleven
   headings (`scripts/lib/planning-document.mjs:41-69`), and the stale table
   is named to the refuter alone (`scripts/lib/plan-subject.mjs:1037`). Run
   when the commands are built, row 2 fails under the planted fault that reads
   rows attributed to the operator alone, row 3 under the one that reads every
   row, row 4 under the one that reads no `answer`, row 6 under the one that
   renders the parts in the record's own order, and row 7 under the one that
   renders the title without its gitmoji.

4. Write-backs land in the affected product documents and in
   `docs/evidence/WO-357/decisions.md`; the decisions index is refreshed.

5. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only plan-refutation`,
`npm test -- --only work-orders-fixtures`, `npm test -- --only plan`,
`npm test -- --only harness-fixtures`, `npm test -- --only resume`,
`npm test -- --only process-debt`, `npm test -- --only launchpad-planning`,
`npm test -- --only harness-probe`, `npm test -- --only runner-fixtures`.

**Evidence gate:** under `docs/evidence/WO-357/`: the decisions, with each
control's failing output; the three records of criterion 2 and their
rendered texts; the handoff's complete run and document gate.

**Write-back duty:** [What each document says](../product/15-what-each-document-says.md),
its opening table; [How work runs §1](../product/14-how-work-runs.md#1-what-programs-read),
the rows of `OrderContract` and `PlanningPass`;
`docs/product/07-execution-guide.md` §Operator-opened planning pass;
`docs/KIT.md` where it says how a pass is written and published. The
release's Read before upgrading says that orders and passes already filed
keep their form.

**Known issues and carry-ins:** The seven orders of 2026-12-15 keep the
limits; the longest is WO-354. A subject that needs more is more than one
order. A claim with an anchor can still be wrong about what the line does,
which the criteria review and the refuter read for. WO-348 no longer changes
the order template, which this order takes away. Codex journals a message after
the dispatch only where its prompt hook runs, so there the check can miss one.

**Operator-review assumptions:** None.

**Non-goals:** Who reads an order's contract at activation, which stays with
the WO-302 draft; the sequence and the ledger; the criteria review and the
refutation; orders and passes already filed.
