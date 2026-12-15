# WO-354 — A pull request and its release notes are rendered from what the reviewer recorded (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. The record of a passing final review
gains a `publication` field, and a command writes the pull request and the
release notes from it. A final review opened before the release ends with
its hand-written files. The completion command refuses a field out of its
form in every root, as it refuses the record's other faults today: the
session mends the text and runs it again, and no owner is asked. An owner
changes a limit in the file of forms. The classification is assigned at
activation under the standing opt-out default.
**Judged base:** `b90d6a3e8`.
**Cost:** Adds one data file, its validator, its renderer and a check that
a form does not grow; the estimate is 320 to 420 production lines in
`scripts/lib/document-forms.mjs` (new), `scripts/lib/phase-result.mjs`,
`scripts/resume.mjs`, `scripts/release.mjs`, `scripts/worktree.mjs` and
`scripts/docs-check.mjs`. It removes the style profiles and their scoring:
904 production lines, 885 test lines, two gate rows and one stop. 18,211
words of finished text to copy move to the records. It also removes the
writing of two documents by hand at every final review.
**Nomination provenance:** The operator's dispatch of 2026-12-15 (ignored
capture SHA-256
`ccd117c875809982887e0c4bd0d8a89480aecd4abe54c20ed9df94bfc491ba4c`): an
instance's latest pull request said almost nothing, and no one should be
able to tell which model wrote a document. Two later messages of that day
(ignored capture SHA-256
`0e8e53f8c678a07ca89420db31a8932cc8d09a656331322b3c0c40d55442b7a7`) rule
out an example that is copied and grows, and ask for a template in the
sense software has one.
**Depends on:** WO-353, which reads the title from the body's heading.
**Recommended placement:** after WO-353.
**Architecture:** [What each document says](../product/15-what-each-document-says.md#pull-request),
which fixes the parts, the texts and their limits for both documents.

**Objective:** The operator opens any order's pull request, in core or in an
instance, and finds the same parts in the same order, each saying what it
is for. Nothing in it shows which model reviewed the order, and next year's
has the same size as today's. The reviewer fills in about a dozen short
texts and writes no Markdown.

**Observed gap (dated 2026-12-15 at `main` `b90d6a3e8`, v1.15.0):**

- **No rule says what a pull request contains.** The shape check wants a
  heading, one paragraph and the meter block last
  (`scripts/lib/github-body.mjs:1368-1414`). The reviewer's text says how to
  write the title and nothing about the body's parts
  (`packages/skeleton/src/loadouts/contributor.ts:442`).
- **So the two hosts write different documents.** Final reviews in core: 217
  by Claude with a median body of 877 words, 6 by Codex with 225. In the
  instance, Claude's 31 have a median of 1,005 and Codex's one, pull request
  #91, has 134. That one says that five follow-ups are open and not what they
  are. It says nothing on what to look at first or what to run after the
  merge.
- **A list of contents is not enough.** Given the instance's records and
  today's instructions, Codex wrote 286 and 344 words at two verbosity
  settings. Given a list of eight things to cover in full, it wrote 2,901
  and 2,846.
- **A form with a limit on every text and every list is.** Both models filled
  in the page's form for WO-318. Codex's pull request has 612 words and
  Claude's 556, with the same parts, the same three open follow-ups and no
  text over its limit. Where a list had no limit, one model wrote 27 items
  and the other 15
  ([the test](../planning/passes/every-document-says-what-it-holds-2026-12-15.md#the-form-test)).
- **What is copied grows.** Titles sized against the one before went from at
  most 10 words to 98 ([product 08](../product/08-publication-compiler.md#prs-and-commits)).
  A publish still prints the last five titles beside the new one
  (`scripts/worktree.mjs:1971-1977`), and `docs/publication/examples/` holds
  three finished versions of each of five surfaces.
- **A limit that a session can raise grows too.** The ceilings on what a role
  reads were raised each time one was passed, by 31 recorded acceptances: the
  reviewer's from 20,480 to 50,086 bytes and the executor's from 24,576 to
  55,607 (`docs/control/budgets.json`).
- **The style profiles decide no part.** Their guidance says that it neither
  refuses nor rewrites text (`scripts/lib/reader-profiles.mjs:292`). All five
  surfaces hold the same five values, unchanged since the commit that made
  them (`docs/control/reader-profiles.json`, `209e24995`). Their reader found
  40 of 40 answers before them and 36 of 36 since.

**Design (scope discipline):**

- **The forms are one data file**, `docs/control/document-forms.json`, in the
  place of `reader-profiles.json`. It has one entry for each document: its
  parts in order, and for each part its heading, its texts with their
  limits, its greatest number of items, what it says when it is empty, and
  whether the writer or a record fills it. This order adds the pull request
  and the release notes. WO-356 and WO-357 add the others.
- **The page is written from that file.** `npm run sync` writes the page's
  tables, and the validator and the renderer read the same entries. The
  document check refuses a page that differs, so there is no second copy
  to drift.
- **A form grows only on the operator's word.** In core the document check
  compares the file with the last release's. One more part, a higher limit or a
  list without its limit fails, and the finding names it. One thing admits it,
  and that change alone: a recorded rule of a pass filed since, whose new field
  `grows` names the form, the part and its new limit. The plan check ties each
  rule to a message of the operator's. A cut passes, and so does a form that
  release did not hold.
- **The record of a passing final review carries `publication`**: `title`,
  `before`, `now`, `example`, `maintainer`, `upgrade`, `check`, `changed`,
  `open`, `substantive` and `polish`. Each `unread` entry gains the second
  text the page asks for. This is version 2 of the record. The event that
  opens a phase records the version its briefing printed, and the completion
  command asks for that one.
- **One validator judges form only**: a missing field, an unknown one, a text
  over its limit or on two lines, a list over its length, and a follow-up of
  the order that `open` leaves out. It judges no wording. The refusal names
  every fault at once, each with its field and its limit, so that one
  correction is enough.
- **`npm run release -- render WO-NNN` writes `PR.md`, `TARGET-PR.md` and
  `RELEASE-NOTES.md`** from the filed record, the control log, the decisions
  and the gate rows. The reviewer runs it before the last document gate, which
  judges the files like any others. `final-review-result pass` and the publish
  write nothing: they compare the files with the record, the meter block left
  out, and refuse a difference with the command that renders again.
- **A target's pull request has the same form** without the parts the page
  names, which hold launchpad records that its outward check refuses. What a
  publish adds is in the form too: _Product gate_ below the meter, and for a
  target _Change_ and _Target checks_.
- **Nothing is left to copy.** The style profiles go: the module, its
  command, its scoring, two gate rows, one stop and the sentences in the
  reviewer's and the planner's texts. A publish no longer prints earlier
  titles. The 19 files of examples and the file of profiles, which records of
  WO-191 link, move beside them with their bytes
  (`docs/control/document-moves.json`). The log of scores stays.
- **Alternatives not taken.**
  - _Markdown headings that the writer fills in._ It differs on what is
    fixed: the headings would agree, and the text under them would stay each
    model's own and free to grow. Reopen: the record cannot hold what a pull
    request must say.
  - _A verbosity setting for Codex._ It differs on size of effect: the test
    moved the length by about a fifth, and by nothing under a list. Reopen:
    rendered bodies are still told apart by host.
  - _A lower limit on length._ It asks for words, not facts. Reopen: a
    rendered body passes with its texts empty of content.
  - _A ceiling for each form in `budgets.json`._ It differs on who raises
    it: a session records its own acceptance, as it did 31 times. Reopen:
    the operator is asked for a word on a change that is no growth.
- **Trial.** The baseline is the medians above. The fifth release after this
  one compares them again, with one blind reader who sorts the bodies by
  host. Reversal: the reviewer writes the two files by hand again, under the
  same page.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run criterion 1's rows 1 to 7, criterion 3's row 4,
   criterion 4's rows 1 and 4 and criterion 6's row 2 there and keep the
   outputs. If a control fails to show its named failure, record the output
   in a decision and in the standing file, end the dispatch without a handoff
   and return the order for amendment.
2. `docs/control/document-forms.json` (new) with the two entries, and
   `scripts/lib/document-forms.mjs` (new): the reader, the validator and the
   renderer, as functions without effects. Check: one case of criterion 2.
3. `scripts/lib/generated-artifacts.mjs:51`: a row that writes the page's
   tables. `scripts/docs-check.mjs`: the page against the file, and the file
   against the one at the newest tag of `localReleaseTags`
   (`scripts/lib/release-tags.mjs:223`). Check: one case of criterion 5.
4. `scripts/lib/phase-result.mjs:103-133` and `:318-560`: version 2 of a final
   review's record. `scripts/resume.mjs:2808`: the version in the event.
   Check: one case of criterion 1.
5. `scripts/release.mjs`: `render`, and preparation's use of it at
   `:4901-4923`. `scripts/resume.mjs` at `final-review-result`: the files
   against the record. Check: one case of criterion 3.
6. `scripts/worktree.mjs:1858-1859` and `scripts/release.mjs:1190-1225`: the
   files against the record. `scripts/release.mjs:2369-2388`: the close
   renders a body that has a record and treats an older one as today. Check:
   one case of criterion 4.
7. Remove the style profiles from each file of criterion 6's list and from
   the three that hold the command's bare name:
   `packages/skeleton/src/harness-command.ts:1359`,
   `scripts/lib/document-gate-stubs.mjs:31-32` and `scripts/test-drive.mjs:3617`.
   Move the 20 linked files to `docs/evidence/WO-191/style-profiles/` through
   the map of moves. Check: criterion 6's row 1 and the link check.
8. `packages/skeleton/src/loadouts/contributor.ts:442-443`, `:489` and
   `:1177`: the reviewer fills in the record's fields, and the planner's
   sentence on scoring goes; then `npm run sync`.
9. `scripts/launchpad.mjs:320-333`: an export carries the page and the file,
   so products 07, 08 and 14 link the page without `"Core evidence"`. Write
   back to the page, product 07, product 08 and the kit guide. Check: criterion
   6's row 2.
10. Render this order's own publication from its record. Run the Evidence
    gate.

**Acceptance criteria (all required)**

1. The completion command refuses a publication that does not have its form,
   naming the field. Supported input: a fixture final review opened by this
   release, whose passing record has the fault the row names. Command:
   `npm test -- --only resume`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | no `publication` field | the refusal names `publication` |
   | a `before` of 201 characters | the refusal names `publication.before` and 200 |
   | a `now` that holds a line break | the refusal names `publication.now` |
   | six items in `check` | the refusal names `publication.check` and 5 |
   | a decision with a `followup` that `open` does not name | the refusal names that decision's id |
   | the faults of rows 2 and 4 in one record | the refusal names both fields |
   | a record with every field in its form | the pass is recorded |
   | a final review opened before this release, with a first-version record | the pass is recorded |

   Control: row 1 fails at the base, which records that pass. Rows 2 to 7
   fail there too: it refuses `publication` as an unknown field, whatever it
   holds (`scripts/lib/phase-result.mjs:341-349`). Row 8 holds at the base
   and fails under the planted fault that asks every phase for version 2.

2. Two records render to documents with the same headings in the same order,
   and an empty part says so. Supported input: two fixture records whose
   texts share no word, one with an empty `upgrade` and one with an empty
   `check`. Command: `npm test -- --only github-body`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the two records | their rendered bodies have equal heading lists |
   | the two records | their rendered release notes have equal heading lists |
   | the record with an empty `check` | the part _Check before you merge_ holds `None.` |
   | a record with three criteria, one of them waived | the waived criterion's row says `waived` |

   Control: run when the renderer is built. Rows 1 to 3 fail under the
   planted fault that leaves out a part with no items, and row 4 under the
   one that lists met criteria alone.

3. The rendered files stand before the gate that judges them, and the
   completion changes none. Supported input: a fixture order at
   `final-review` with a filed record that meets a criterion by
   `npm run test:docs`, and no `PR.md`. Command:
   `npm test -- --only release-preparation`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `npm run release -- render WO-999` | `PR.md` opens with the record's title |
   | the same | `RELEASE-NOTES.md` has the five required sections |
   | the same run twice | the second run changes no byte |
   | `final-review-result pass` with no `PR.md` | the refusal holds `npm run release -- render WO-999` |
   | `final-review-result pass` after the render and a passing document gate | the event's `documentGate` names that gate's row |
   | the same | `PR.md` has the bytes it had before |

   Control: row 4 fails at the base, which records a pass that has no `PR.md`
   (`scripts/resume.mjs:2877-2878`). Run when `render` is built, row 1 fails
   under the planted fault that keeps the heading of a file already there, row 2
   under the one that leaves out an empty section, row 3 under the one that
   writes the time of the run into the body, and rows 5 and 6 under the one that
   adds the gate's row to the body at the completion.

4. What is published is what the record renders to. Supported input: a
   fixture order after its pass, with a recording `gh`. Commands:
   `npm test -- --only worktree` (rows 1 to 3) and
   `npm test -- --only target-worktree` (rows 4 to 6).

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `PR.md` with one word changed by hand and committed, then the publish | it is refused, and the refusal holds `npm run release -- render WO-999` |
   | the same order rendered again and committed, then the publish | the recorded `gh pr create` holds the record's title |
   | the same | the headings of the whole body sent to `gh` are the form's, with _Product gate_ last |
   | `TARGET-PR.md` with one word of **Now** changed by hand and committed, then the target's publish | it is refused, and the refusal holds `npm run release -- render WO-999` |
   | the same order rendered again and committed, then the target's publish | the body sent to `gh` holds the record's `now` |
   | the same | the headings of the whole body sent to `gh` are the target form's, with _Change_ and _Target checks_ last |

   Control: rows 1 and 4 fail at the base, which publishes any body that has
   its shape (`scripts/worktree.mjs:1749-1751` and `:1858-1859`). Rows 2 and 5
   fail under the planted fault that compares the body as sent, its links made
   absolute, with the file, and rows 3 and 6 under the one whose publish adds a
   part that the form does not name.

5. The page and the file of forms say the same, and a form grows only on a
   recorded word. Supported input: a fixture repository whose last release
   holds a file of forms and the page written from it. Command:
   `npm test -- --only docs-check-fixtures`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the page with one limit changed by hand | a finding names the page and _Pull request_ |
   | the file with one more part in the pull request's form | a finding names _Pull request_ |
   | the file with one limit raised by 10 | a finding names _Pull request_ |
   | the file with `before` raised by 10 and `now` cut by 10 | a finding names `before` |
   | the file of row 2, and a pass document added since that release whose rules block names that part | no finding |
   | the file with the title raised to 120 and `before` to 210, and such a pass whose block names the title at 120 alone | a finding names `before` |
   | the file with one part fewer, and the page written from it | no finding |
   | the file with a form for one more document, and the page written from it | no finding |

   Control: run when the check is built. Row 1 fails under the planted fault
   that reads the file alone, rows 2 and 3 under the one that reads no
   release, row 4 under the one that compares sums, row 5 under the one that
   reads no rules block, row 6 under the one that reads the form's section
   alone, and rows 7 and 8 under the one that refuses any difference.

6. No program, role text or guide names a style profile, and the forms reach
   an instance. Supported input: the tree after the change. Commands:
   `node docs/evidence/WO-354/no-style-profiles.mjs` (row 1) and
   `npm test -- --only launchpad` (rows 2 and 3).

   This is a list frozen at `b90d6a3e8`: the 26 files in which `git grep -l`
   finds `reader-profiles`, `npm run reader`, `scripts/reader.mjs` or
   `publication/examples` under `scripts`, `packages`, `package.json`,
   `.claude`, `.agents`, `docs/KIT.md` and `docs/product`, without
   `scripts/fixtures` and the roadmap's table of releases. The executor writes
   it before the first edit.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the listed files after the change | none holds one of the four |
   | an export of the tree | it holds `docs/product/15-what-each-document-says.md` |
   | the same export | it holds `docs/control/document-forms.json` |

   Control: row 1 fails with one listed file restored from the base. Row 2
   fails at the base, whose carried list ends at page 14
   (`scripts/launchpad.mjs:320-333`), and row 3 under the planted fault that
   carries the page alone.

7. Write-backs land in the affected product documents and in
   `docs/evidence/WO-354/decisions.md`; the decisions index is refreshed.

8. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only resume`, `npm test -- --only github-body`,
`npm test -- --only release-preparation`, `npm test -- --only worktree`,
`npm test -- --only target-worktree`, `npm test -- --only release`,
`npm test -- --only docs-check-fixtures`, `npm test -- --only launchpad`,
`npm test -- --only plan-refutation`, `npm test -- --only runner-fixtures`,
`npm test -- --only process-debt`, `npm test -- --only sync-fixtures`,
`npm test -- --only launchpad-planning`, `npm test -- --only harness-probe`,
`npm test -- --only harness-fixtures`.

**Evidence gate:** under `docs/evidence/WO-354/`: the decisions, with each
control's failing output; criterion 6's list and script; this order's own
record and the two files rendered from it; the handoff's complete run and
document gate.

**Write-back duty:** [What each document says](../product/15-what-each-document-says.md),
its opening table and _How a form changes_; `docs/product/07-execution-guide.md`
where it says what a final review writes and where a silent contract leaves
the shape to the writer; `docs/product/08-publication-compiler.md` §PRs and
commits; `docs/KIT.md` where it names the style profiles and the two files.
The release's Read before upgrading says that a final review opened before
the update ends with hand-written files, and that `npm run reader` is gone.

**Known issues and carry-ins:** Takes the register row of WO-227-D028 for new
bodies, whose meter is rendered with them. The helper that moves a meter
block inside a written body stays for the pull requests filed before the
release. A record that fills every field with empty words passes the
validator, since no program reads prose for a fact; the operator sees it on
the page, and the trial's reader counts it. A target's draft, which is
opened before any final review exists, keeps the page's five parts by hand
until the reviewed publish replaces it. In an instance the two checks of the
file are rows of the stop `docs-form`, which advises there.

**Operator-review assumptions:** A title is held to 90 characters, where the
operator's decision of 2026-09-09 let no number refuse one. The 268 titles
merged since have a median of 119 characters, and the longest has 381.
Reopen: the operator wants that decision back, which is one number in the
file of forms.
The style profiles were the operator's way to choose how published text
reads, and no surface was ever set to anything but the default. Reopen: the
operator wants a setting for each surface as well.

**Non-goals:** The verification and final-review reports, the handoff and
the decisions, which are
[WO-356](WO-356-the-phase-reports-and-the-decisions-are-rendered-from-their-records.md)'s;
a planning pass's pull request, which is
[WO-357](WO-357-a-work-order-and-a-pass-document-are-rendered-from-a-record.md)'s;
published pages of earlier orders.
