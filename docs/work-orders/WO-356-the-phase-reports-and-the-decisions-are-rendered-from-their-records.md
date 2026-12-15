# WO-356 — The phase reports and the decisions are rendered from their records (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. A handoff, a verification and a final
review gain fields in the record they already file, and a command writes
their Markdown. A decision gains one field and loses its prose. Records
filed before the release are read by the version they were filed under. The
classification is assigned at activation under the standing opt-out
default.
**Judged base:** `b90d6a3e8`.
**Cost:** Adds three entries to the file of forms, the third version of one
record and one command; the estimate is 200 to 270 production lines in
`scripts/lib/document-forms.mjs`, `scripts/lib/phase-result.mjs`,
`scripts/lib/meta.mjs`, `scripts/refute-plan.mjs` and `scripts/resume.mjs`.
It removes a report written by hand at the end of every phase, which repeats
the record beside it, and the prose around every decision.
**Nomination provenance:** The operator's dispatch of 2026-12-15 (ignored
capture SHA-256
`ccd117c875809982887e0c4bd0d8a89480aecd4abe54c20ed9df94bfc491ba4c`): no
document is to be left to its writer's reading of what it should hold, and
every role's work showed which model did it.
**Depends on:** WO-354, whose file of forms, validator and renderer this
order extends.
**Recommended placement:** after WO-355.
**Architecture:** [What each document says](../product/15-what-each-document-says.md#handoff),
sections _Handoff_, _Verification and final review_, _Duties_ and
_Decision_.

**Objective:** An executor, a verifier and a reviewer write one record and
no report. The operator reads any handoff, verification, final review or
decision and finds the same parts, and sees at once which duty of the role
was not done.

**Observed gap (dated 2026-12-15 at `main` `b90d6a3e8`, v1.15.0):**

- **The report repeats the record.** Since v1.14.0 every phase files a JSON
  record with its verdict, criteria, evidence, findings and what it left
  unread, and no program reads the Markdown report
  (`scripts/lib/phase-result.mjs:137-138`). The last final review says in
  3,405 words what its record holds
  (`docs/final-reviews/WO-318/FINAL-002.md`).
- **The report has no form.** The twelve reports filed with a record use 79
  different headings. WO-301's first verification has its criteria under
  _Acceptance evidence_, its second under _Criteria_, and WO-318's first
  under _Criterion judgments_.
- **So its size follows the writer.** Median words in core, Claude and
  Codex: handoff 1,738 and 834; passing verification 2,494 and 1,348; failed
  verification 2,800 and 1,650; final review 3,439 and 1,096
  ([the count](../planning/passes/archive/every-document-says-what-it-holds-2026-12-15/README.md)).
- **A thin review looks like a full one.** In the last eighteen orders of
  core the one Codex final review took 45 steps, and the others 76 to 667.
  Nothing in its report says which duties it left out.
- **Decisions differ most in one field.** In 3,811 decisions of phases that
  one host ran, `decision` has a median of 120 words by Claude and 39 by
  Codex. The evidence has 111 and 63, and the reopening condition 23 and 18.

**Design (scope discipline):**

- **Three entries in `docs/control/document-forms.json`**: the handoff, the
  judgment (one form for a verification and a final review) and the
  decision. They are the forms the page has held since the pass of
  2026-12-15, so none of them grows.
- **`phase-result-v3` adds what the page asks for and the record lacks**:
  `why`, the second text of each `unread` entry, `attacks`, `duties`,
  `lookFirst` and `notDone`, and a finding's five texts. The limits are the
  page's. Earlier versions stay readable, and a dispatch ends with the
  version its opening event recorded, as WO-354 has it.
- **`duties` is the page's list for the role.** The file of forms holds it,
  the briefing prints it numbered, and the record answers each one: done
  with its evidence, or not done with the reason. An unanswered duty is
  refused by its number. A duty that was not done is no refusal: the report
  shows it and the operator judges.
- **`npm run resume -- report <record>` writes the Markdown** beside the
  record, at the allocated path, before the phase's last document gate, which
  judges it like any document. The session writes none. The completion command
  writes nothing: it renders again, refuses a difference with that command,
  and binds both files. After it the same command writes the bound report again.
  A criterion the document gate meets names the gate's command, since its row
  comes later.
- **A decision is its JSON.** `npm run plan -- decide WO-NNN <file>` appends
  a validated entry under its heading, with the number the kit allocates, and
  writes the file formatted. It fills `dispatch` from the phrase the session's
  state holds (`packages/skeleton/src/harness-host.ts:8165`), which sessions
  retyped with words of their own. The entry gains `because`. A decision
  without prose beside it is complete. Earlier entries are not judged.
- **The briefing's sentence changes** from "the Markdown report is for
  people and no program reads it" to the command that writes it.
- **Alternatives not taken.**
  - _Drop the Markdown reports._ It differs on who reads them: Claude
    sessions on this machine opened a filed report 344 times and a handoff
    267 times. Reopen: a count shows that nobody opens them.
  - _A check on the reports' headings._ It differs on what is written: the
    text under each heading stays each model's own, and the report still
    repeats the record. Reopen: the record cannot hold what a report must
    say.
  - _Refuse a review with fewer steps than a floor._ It counts effort and
    not what was read. Reopen: reviews answer every duty as done and an
    escape shows one was not.
- **Trial.** The baseline is the medians above and the share of orders whose
  final review found an escape. The fifth release after this one measures
  both again. Reversal: the briefing asks for a written report again.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision, and criterion 3's
   payload from a Claude Code session. Before any source changes, run criterion
   1's rows 1 to 4 at that base and keep the outputs. If a control fails to show
   its named failure, record it, end the dispatch without a handoff and return
   the order for amendment.
2. `docs/control/document-forms.json`: the three entries, then
   `npm run sync`. `scripts/lib/document-forms.mjs`: what their shapes need.
   Check: criterion 2.
3. `scripts/lib/phase-result.mjs:17-133` and `:318-560`: the third version,
   its fields and their refusals. Check: criterion 1.
4. `scripts/resume.mjs`: `report`, and the comparison at the four completion
   commands. Check: criterion 2.
5. `scripts/lib/meta.mjs:328-457` and `scripts/refute-plan.mjs`: `decide`,
   its number, its `dispatch` and its validator. Check: criterion 3.
6. `packages/skeleton/src/loadouts/contributor.ts`: the record in place of
   each sentence that asks for a written report; then `npm run sync`.
7. Write back to the page, product 07 and the kit guide.
8. File this order's own handoff and decisions in the new form. Run the
   Evidence gate.

**Acceptance criteria (all required)**

1. A completion command refuses a record that leaves a duty unanswered or a
   text out of its form, naming it. Supported input: fixture records of the
   third version, each with one fault. Command:
   `npm test -- --only resume`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a final review whose `duties` leave out duty 3 | the refusal names duty 3 |
   | the same with duty 3 as not done, and a reason | the pass is recorded |
   | an `unread` entry with no second text | the refusal names that entry |
   | a `why` of 201 characters | the refusal names `why` and 200 |
   | a record of the second version for a final review opened before the release | the result is recorded |

   Control: rows 1 to 4 fail at the base, which refuses the fields as unknown
   ones (`scripts/lib/phase-result.mjs:341-349`). When the version is built,
   row 2 also fails under the planted fault that takes `not done` for
   unanswered, and row 5 under the one that asks every dispatch for the third
   version.

2. The report is written from its record before the gate that judges it, and
   two reports have the same parts. Supported input: fixture records whose
   texts share no word and whose last criterion is met by
   `npm run test:docs`. Command: `npm test -- --only resume`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `npm run resume -- report` with a filed record | the report exists at the allocated path |
   | two passing verifications | their reports have equal heading lists |
   | a passing final review allocated `FINAL-001` | its first line is `FINAL-001 — WO-999 passes` |
   | a failed verification that meets every criterion and has one blocking finding, F1 | its first line is `VER-001 — WO-999 fails on F1` |
   | a final review with one duty not done | the report's row for that duty says `not done` and the reason |
   | the report, then a passing document gate, then `verification-result` | the event is recorded |
   | a report changed by hand before the completion | the refusal holds `npm run resume -- report` |
   | a report changed by hand after the completion | the next read refuses it by its digest |
   | the same | the refusal holds `npm run resume -- report` |

   Control: run when the command is built. Row 1 fails under the planted fault
   that numbers every report `001`, row 2 under the one that leaves out an empty
   part, row 3 under the one that writes one role's prefix, row 4 under the one
   that reads the criteria alone, row 5 under the one that lists only the duties
   done, row 6 under the one that adds the gate's row to the report at the
   completion, and row 7 under the one that compares nothing. Row 8 holds at
   the base and fails under the one that binds the record alone. Row 9 fails at
   the base, which names no way back (`scripts/lib/recut-rounds.mjs:109-110`).

3. `decide` files one decision in its form. Supported input: a fixture order
   with two decisions, and a session whose state the hook wrote from
   `scripts/fixtures/hook-input/dispatch.json` (new), the prompt payload Claude
   Code sent for `resume: next`, recorded in step 1 with its identifiers
   replaced. Command: `npm test -- --only plan-refutation`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a file with every field | the order's decisions end with `WO-999-D003` |
   | a `decision` of 201 characters | the refusal names `decision` and 200 |
   | four rejected options | the refusal names `rejected` and 3 |
   | an order whose earlier decisions have prose | the command files the next one |
   | a file whose `dispatch` says more than that phrase | the filed entry's `dispatch` is `resume: next WO-999` |

   Control: run when the command is built. Row 1 fails under the planted fault
   that numbers from one, rows 2 and 3 under the one that skips the form, row
   4 under the one that judges every entry of the file, and row 5 under the
   one that keeps the file's own `dispatch`.

4. Write-backs land in the affected product documents and in
   `docs/evidence/WO-356/decisions.md`; the decisions index is refreshed.

5. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only resume`,
`npm test -- --only plan-refutation`, `npm test -- --only harness-fixtures`,
`npm test -- --only meta`, `npm test -- --only github-body`,
`npm test -- --only process-debt`, `npm test -- --only launchpad-planning`,
`npm test -- --only harness-probe`, `npm test -- --only runner-fixtures`.

**Evidence gate:** under `docs/evidence/WO-356/`: the decisions, with each
control's failing output; this order's own records and the reports rendered
from them; the handoff's complete run and document gate.

**Write-back duty:** [What each document says](../product/15-what-each-document-says.md),
its opening table; [How work runs §1](../product/14-how-work-runs.md#1-what-programs-read),
the row of `PhaseResult`; `docs/product/07-execution-guide.md` where it says
what a phase ends with and how a decision is written; `docs/KIT.md`. The
release's Read before upgrading says that an order in progress ends with the
version of its briefing.

**Known issues and carry-ins:** The fields of a decision that a program reads
today stay admitted beside the page's: `kind`, `roundFindings`,
`releaseTarget` and an experiment's (`scripts/lib/meta.mjs:132`). A longer
account of one hard fact, such as a race that took an hour to show, has its
place in a file under the order's evidence, which the record links. A duty answered as done that was not done
is found as it is today, by the next reader.

**Operator-review assumptions:** None.

**Non-goals:** The pull request and the release notes, which are
[WO-354](WO-354-a-pull-request-and-its-release-notes-are-rendered-from-what-the-reviewer-recorded.md)'s;
what a role's duties are; the review workers' reports, which WO-300 gave a
form; reports already filed.
