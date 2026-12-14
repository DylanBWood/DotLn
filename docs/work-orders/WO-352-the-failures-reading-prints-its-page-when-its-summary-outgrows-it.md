# WO-352 — The failures reading prints its page when its summary outgrows it (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** machinery
**Review ladder:** paired
**Release classification:** patch. A command that exits 1 on core's own
record prints its page again, and a record whose page fits today prints
the same page. The classification is assigned at activation under the
standing opt-out default.
**Judged base:** `cc3c6fe41`.
**Cost:** Changes how one function bounds a page; the estimate is 20 to
40 production lines and three cases. It removes a refusal that each of
the last two standard passes met at entry and answered with the export.
**Nomination provenance:** The seventh candidate of the pass of
2026-12-03, deferred until a second planning pass met the refusal, which
the planning pass of 2026-12-13 did
([the pass document](../planning/passes/standard-pass-instance-returns-2026-12-13.md#orders-filed-and-amended)).
**Depends on:** none.
**Recommended placement:** after WO-351. It blocks no instance's next
order.
**Architecture:** [The execution guide](../product/07-execution-guide.md#operator-opened-planning-pass),
where a planning pass reads the failures of the orders since the last
pass.

**Objective:** `npm run plan -- failures` prints a page of failures on
any record: a summary block too large for the page is left out by name,
with its size and the export command, and the rows follow.

**Observed gap (dated 2026-12-13 at `main` `cc3c6fe41`, v1.14.0):**

- On this repository's record the command exits 1 and prints one line,
  that one failure item exceeds the planning page budget, with a window
  (`--since 2026-12-06T00:00:00Z`) and without one. The pass of
  2026-12-03 recorded the same.
- No item is that large. In the export of the same window the largest of
  the 37 rows is under 1,000 bytes, and the page is 8,192 bytes
  (`bounded`, `scripts/lib/planning-followups.mjs:846-860`).
- The page's summary is built before its rows
  (`scripts/lib/plan-failures.mjs:1440-1462`), and the bound removes rows
  until the page fits and refuses when one row is left. A summary that
  has outgrown the page is therefore reported as one oversized item. The
  blocks that grow with the record are the paired rounds, the bound stops,
  the interventions and the final reviews' counts by order.
- A window with no failure in it prints its page on this record (run at
  `cc3c6fe41` with a window that opens after the newest row: exit 0 and
  no rows), so the blocks that outgrow the page here are ones a window
  fills. The bound refuses in the same words whenever a page is over its
  budget with no row left to drop
  (`scripts/lib/planning-followups.mjs:853-858`), and the paired rounds
  are read whole whatever the window
  (`scripts/lib/plan-failures.mjs:1320-1323`), so a record whose summary
  alone outgrows the page would refuse such a window too.

**Design (scope discipline):**

- **The summary gives way before the rows.** When the summary and one row
  exceed the page, the command replaces the largest summary block with
  its size in bytes and the export command, and repeats that until the
  summary and one row fit, or the summary alone where the window holds no
  row. The counts of the window are never left out. Rows are then bounded
  as today.
- **A row that is itself too large is still refused**, and the refusal
  names the order and the report of that row.
- **Alternatives not taken.**
  - _A larger page._ It differs on what the bound protects: the reader's
    context. Reopen: a pass reports that a block it needed was left out
    on every page.
  - _Removing the paired-rounds block from the page._ It differs on what
    the next reading of review rounds needs. Reopen: the sequence's
    Reviews rule stops naming a reading of rounds.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, build criterion 1's first and fourth fixtures, run its
   rows 1 and 8 at that base and keep the outputs, with the size of each
   summary block. If a control fails to show its named failure, record
   the output in a decision and in the standing file, end the dispatch
   without a handoff and return the order for amendment.
2. Change the bound and the refusal's text. Run the clean cases first and
   then the controls that plant a fault, and keep both outputs for the
   handoff.
3. Run the Evidence gate.

**Acceptance criteria (all required)**

1. The failures page prints on a record whose summary has outgrown it.
   Supported input: a fixture record with one failed verification, whose
   paired rounds and bound stops make the summary larger than the page;
   a fixture record whose summary fits; a fixture record with one failure
   row larger than the page; and a fixture record whose summary is larger
   than the page and whose window holds no failure.
   Command: `npm test -- --only plan-refutation`, cases of
   `scripts/test-plan-refutation.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `plan failures` on the first record | it exits 0 |
   | the same page | its rows hold the failed verification |
   | the same page | it fits the page budget the command applies |
   | the same page | each block left out holds its size and `npm run plan -- failures --export` |
   | the same page | its window's counts are whole |
   | `plan failures` on the second record | its page equals the page of the base |
   | `plan failures` on the third record | it exits non-zero and names that row's order and report |
   | `plan failures` on the fourth record | it exits 0 |
   | the same page | its window's counts are whole |

   Control: rows 1 to 5 fail at the base (run at `cc3c6fe41` on this
   repository's record: exit 1 and the one line). Rows 8 and 9 fail at
   the base by the same refusal (read at `cc3c6fe41`: the bound refuses a
   page over its budget when no row is left to drop). The executor's
   first step runs rows 1 and 8 there on the fixtures. Rows 6 and 7 hold
   at the base apart from the names in row 7, and each fails under a
   planted fault, in order: every block is left out whatever the page's
   size; a row larger than the page is printed.

2. Write-backs land in the affected product documents and in
   `docs/evidence/WO-352/decisions.md`; the decisions index is refreshed.

3. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only plan-refutation`.

**Evidence gate:** under `docs/evidence/WO-352/`: the decisions, with the
control's failing output and the sizes of the summary's blocks at the
base; the handoff's complete run, review run and document gate.

**Write-back duty:** `docs/product/07-execution-guide.md`, where a
planning pass reads the failures: a block the page leaves out is read
from the export.

**Known issues and carry-ins:** This pass did not measure which block
passes the page on core's record; the executor's first step does. Until
this order is released a pass reads the record with
`npm run plan -- failures --export <file>`.

**Non-goals:** The page's size, the export's content, the follow-up
register's pages, and what the summary counts.
