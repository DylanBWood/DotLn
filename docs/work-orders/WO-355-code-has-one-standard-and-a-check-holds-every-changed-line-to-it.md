# WO-355 — Code has one standard, and a check holds every changed line to it (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. The document gate's comment check judges
more, and a target's gate runs it on the target's changed lines. Code
written before the release is not judged. The classification is assigned at
activation under the standing opt-out default.
**Judged base:** `b90d6a3e8`.
**Cost:** Extends one check; the estimate is 190 to 250 production lines in
`scripts/lib/comment-labels.mjs`, `scripts/comment-labels.mjs`,
`scripts/lib/target-gate.mjs` and `packages/skeleton/src/stops.mjs`, with
their cases. It removes one rule that leaves comments to the writer, and
the comments that rule let in.
**Nomination provenance:** The operator's message of 2026-12-15 (ignored
capture SHA-256
`ccd117c875809982887e0c4bd0d8a89480aecd4abe54c20ed9df94bfc491ba4c`): code
and comments, in core and in an instance, should not show which model wrote
them.
**Depends on:** none.
**Recommended placement:** after WO-354.
**Architecture:** [What each document says](../product/15-what-each-document-says.md#code),
which fixes the standard.

**Objective:** A maintainer reads a file that several orders changed and
cannot tell from its comments, its messages or its tests which model wrote
which part. The operator does not have to ask for that again: the gate does.

**Observed gap (dated 2026-12-15 at `main` `b90d6a3e8`, v1.15.0):**

- **Comments tell the hosts apart.** In the 173 core orders with at
  least 60 added lines of code and one executing host, Claude wrote a median
  of 8.8 comment lines for each 100 of code and Codex 1.8. One cut on that
  number names the host in 166 of them, and in all 35 since November
  ([the count](../planning/passes/archive/every-document-says-what-it-holds-2026-12-15/README.md)).
- **Test titles do it next.** Their median since November is 21 words by
  Claude and 11 by Codex, and one cut names the host in 29 of 34 orders.
- **Messages and joined strings do it in a single function.** On twelve other
  counts the best cut names the host in 130 of 173 orders, where always
  naming Codex is right in 128. A reader who had seen examples of both
  sorted 15 of 16 functions without their comments, and went by these two.
  Since November the longest refusal of an order has 24.5 words by Claude and
  14 by Codex at the median.
- **The instance's code shows the same.** In 120,470 added lines of its
  Angular TypeScript, Claude wrote 5.9 comment lines for each 100 of code and
  Codex 0.8. Its templates have 0.2 and 0.0, and its styles 1.6 and 0.3.
- **What is left open is filled two ways.** Told "one sentence, two at most",
  Claude wrote two on every exported function of a module and Codex on one of
  three. Told "one line", each wrote five comments, with 22 and 23 tests. In
  core Claude opens 67 of 100 comments on exported declarations with a noun
  phrase, such as "The rows of", and Codex 17. Only 68 of 1,714 start with a
  verb.
- **The one rule says nothing on when to write a comment.** It says what a
  comment may not lead with
  (`packages/skeleton/src/loadouts/contributor.ts:378`; product 07
  §Discipline, _Comments_). The check reads the same
  (`scripts/lib/comment-labels.mjs:25-32`). Core has no linter, and
  `CONTRIBUTING.md` has no word on code style.
- **Today's code has every pattern.** Of 3,739 exported declarations, 2,025
  have no comment and 1,294 have one of more than one line. 1,108 that are
  not exported have one, functions hold 2,475 and test files 5,188.
- **The reader of the syntax tree fails at times.** TypeScript's channel to
  its parser ended in `EBADF` on 2026-11-12, in a complete run on 2026-11-18
  and in a count of this pass, and each rerun passed. WO-287-D072 asked to file
  it when it came back. Eight repeats of that count did not show it again.

**Design (scope discipline):**

- **The standard is the page's table**, nine rows that a program reads from the
  syntax tree. A comment starts with its verb when its first word ends in
  "s". The sentence of a block is what stands before its first tag. Whether a
  comment inside a function states an outside fact, and whether a message
  opens in lower case or with a name, is for the reviewer.
- **A message** is the first string given to `refuse`, to `fail`, or to
  anything whose name ends in `Error` or `Refusal`. A value in it counts as
  one word, and one that starts with `usage:` has no limit.
- **The check is today's**, with ten more kinds of finding beside its three.
  It keeps its reader (`packages/skeleton/src/source-reading.mjs`), its file
  selection and its command. The name becomes `code-standard`; the old name
  stays an alias for one minor release.
- **It judges what the branch changes.** A comment is judged where the branch
  adds or changes one of its lines. A missing one is judged where the branch
  adds the declaration or the file, or takes its comment away. A title is
  judged where the branch adds or changes it. The lines a branch touches come
  from `branchChanges`, as the terms screen reads them. Old code is never
  judged until a line of it changes.
- **A target's code is held to the same table.** The target gate runs the
  check in both selections, before the registered commands, on the lines
  changed since the commit the order's activation bound, whatever the base
  branch is called. It reads TypeScript and JavaScript; the hosts hardly
  differ in templates and styles. In an instance the check is a row of the
  document gate and reads the root reserved for the owner's own code.
- **Its level is the stop `code-standard`**, of class `record`: core refuses,
  an instance advises until its owner writes `refuse`, and the finding names
  the file, the line and the row of the table. The standard is its author's
  rule and not the platform's, so the role text marks it as the author's and
  an instance removes both with `off`. A target gate's row holds its level, and
  a completion takes it at that level alone. A publish reads the row that the
  passing review bound, whatever changed since.
- **Each finding says what to do**: "remove it, or move the fact into the
  exported declaration's comment", and the like.
- **A failed start is made once more.** Where the channel fails with `EBADF`,
  `sourceTrees` closes it and starts again, once, and the check prints that it
  did. A second failure is the error. The fault has two shapes. A failed read
  or write carries it as its `code`. A failed answer to one of the compiler's
  own calls has no `code` and names it in the message, as on 2026-11-18.
- **Alternatives not taken.**
  - _A linter with a comment plug-in._ It differs on what is added: a
    dependency and a second reader of the same files. Reopen: core takes a
    linter for another reason.
  - _A range of comment lines for each 100 of code._ It asks for a quota and
    says nothing on where. Reopen: the hosts still differ under the table.
  - _Rules on function size, arrows or names._ The counts show no
    difference, and the blind reader named none. Reopen: the count at the
    fifth release, or a second reader, does.
  - _Both hosts' comments removed altogether._ An exported declaration's
    contract has no other place. Reopen: the type or the test says it.
- **Trial.** The baseline is the first three counts above. The fifth release
  after this one counts them again over its own orders, and a blind reader
  sorts sixteen of their functions. Reversal: set the stop to `off`.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run criterion 1's rows 1 to 9, criterion 2's rows 1 to 3,
   criterion 4's row 1 and criterion 5's rows 1 and 2 at that base and keep
   the outputs. If a control fails to show its named failure, record it, end
   the dispatch without a handoff and return the order for amendment.
2. `scripts/lib/comment-labels.mjs:150-275`: the ten kinds of finding, from
   the trees the check already parses. Check: criteria 1 and 2.
3. The same file at `:317-365`: judge against `branchChanges`
   (`scripts/lib/branch-changes.mjs:55`). Check: criterion 3.
4. `packages/skeleton/src/stops.mjs`: the row; the level read by the check.
   `scripts/test-runner.mjs:826-833`: the check as a row an instance runs.
   `scripts/lib/target-gate.mjs:132-160` and `:161-235`: the first row of a
   target's gate, from the bound base, and the level in what a row is matched
   by. Check: criterion 4.
5. `packages/skeleton/src/source-reading.mjs:375-449`: the second start. Check:
   criterion 5.
6. `packages/skeleton/src/loadouts/contributor.ts:378`: one sentence that
   names the table in place of today's; then `npm run sync`.
7. Bring this order's own changed lines to the standard.
8. Write back to the page, product 07, the kit guide and `CONTRIBUTING.md`.
9. Run the Evidence gate.

**Acceptance criteria (all required)**

1. The check names each comment and each test title that departs from the
   table in a file the branch adds. Supported input: one fixture file for
   each row, in a fixture repository on a branch. Command:
   `npm test -- --only comment-labels-fixtures`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a new source file with no comment at its top | a finding names line 1 |
   | a new exported function with no comment | a finding names its line |
   | a new function that is not exported, with a comment above it | a finding names the comment's line |
   | a new function with two comments in its body | a finding names the second |
   | a new test file with one comment | a finding names its line |
   | a new test titled `WO-999 criterion 1:` and thirteen words | a finding names its line |
   | a new test whose title opens with `VER-002 F1:` | a finding names its line |
   | an exported function whose comment's sentence runs over two lines | a finding names the comment's line |
   | an exported function whose comment starts "The rows of" | a finding names the comment's line |
   | a file that has the form of every row, with a `@param` tag below the sentence and a `@ts-expect-error` | no finding |

   Control: rows 1 to 9 fail at the base, whose check reports none of them
   (`scripts/lib/comment-labels.mjs:25-32`). Row 10 fails under the planted
   fault that counts a tag's line as the sentence's second.

2. The check names each message and each string that departs from the table.
   Supported input: one fixture source file for each row, on a branch.
   Command: `npm test -- --only comment-labels-fixtures`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a new `throw new Error(…)` whose message has 21 words | a finding names its line |
   | a new `refuse(…)` whose message ends in a full stop | a finding names its line |
   | a new `"batch-" + number` | a finding names its line |
   | a message of 20 words, one of them a value of three words' code | no finding |
   | a message of 30 words that starts with `usage:` | no finding |
   | a sum of two numbers | no finding |

   Control: rows 1 to 3 fail at the base. Rows 4 to 6 fail under the planted
   fault that counts a value's code, judges a usage line or takes every `+`
   for a join.

3. Code the branch did not change is not judged. Supported input: a fixture
   repository whose `main` has every departure of criterion 1. Command:
   `npm test -- --only comment-labels-fixtures`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a branch that changes one code line of that file | no finding |
   | a branch that changes one word of the comment inside a function's body that has two | one finding, at that comment |
   | a branch that moves the file without a change | no finding |
   | a branch that deletes the comment of an exported function | one finding, at that function |

   Control: rows 1 to 3 fail under the planted fault that judges the whole
   file, and row 4 under the one that reads added lines alone.

4. A target's gate holds the target's changed lines to the table at the
   root's level. Supported input: a fixture target worktree whose base is the
   branch `delivery`, which holds one exported function with no comment, and
   whose order adds another. Command: `npm test -- --only target-worktree`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `stops.code-standard` at `refuse`, and the target gate | the gate's row `code-standard` fails and names the added function's line |
   | the same | its output does not name the function that `delivery` holds |
   | the same at `advise` | the row passes and prints the finding |
   | the same at `off` | the output names no finding |
   | a passing row made at `advise`, the level then set to `refuse`, and a completion that cites the row | the refusal holds the target gate's command |
   | an order closed on such a row, the level then set to `refuse`, and the target's publish | the recorded `gh pr create` holds the order's title |

   Control: row 1 fails at the base, where the gate runs the registered
   commands alone (`scripts/lib/target-gate.mjs:173-185`). Row 2 fails under
   the planted fault that compares with a local `main`, rows 3 and 4 under the
   one that reads core's level, row 5 under the one that matches a row without
   its level, and row 6 under the one that reads the level at the publish.

5. A reading whose channel fails once is made again. Supported input:
   `sourceTrees` over one source, with `fs.readSync` or `fs.writeSync` made to
   throw as the row says and `syncBuiltinESMExports` called, which reaches
   TypeScript's channel. Command: `npm test -- --only comment-labels-fixtures`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the first read throws `EBADF` | the source's tree is returned |
   | the third write throws `EBADF`, so that the error has no `code` | the source's tree is returned |
   | the first row, read by the comment check | one line of its output says the reader was started again |
   | every read throws `EBADF` | the error is thrown after two starts |
   | the first read throws `EIO` | the error is thrown after one start |

   Control: rows 1 and 2 fail at the base, which throws. When the second start
   is built, row 2 also fails under the planted fault that reads `code` alone,
   row 3 under the one that starts again in silence, row 4 under the one that
   starts again without end, and row 5 under the one that starts again after
   any error.

6. Write-backs land in the affected product documents and in
   `docs/evidence/WO-355/decisions.md`; the decisions index is refreshed.

7. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only comment-labels-fixtures`,
`npm test -- --only comment-labels`, `npm test -- --only target-worktree`,
`npm test -- --only harness-fixtures`, `npm test -- --only configuration`,
`npm test -- --only process-debt`, `npm test -- --only sync-fixtures`,
`npm test -- --only launchpad-planning`, `npm test -- --only plan-refutation`,
`npm test -- --only runner-fixtures`, `npm test -- --only evidence-sources`.

**Evidence gate:** under `docs/evidence/WO-355/`: the decisions, with each
control's failing output; the counts of this order's own code; the handoff's
complete run and document gate.

**Write-back duty:** [What each document says](../product/15-what-each-document-says.md#code);
`docs/product/07-execution-guide.md` §Discipline, _Comments_;
`docs/KIT.md`, its table of stops and what a target gate runs;
`CONTRIBUTING.md`, one paragraph under _Toolchain and tests_ that links the
table. The release's Read before upgrading says that an instance advises
until its owner writes `"code-standard": "refuse"` in `stops`.

**Known issues and carry-ins:** Takes the register row on identifiers in test
names, whose condition was that the operator widens the comment rule to them,
and WO-287-D072's condition. What closes the channel early is unknown. A file
that several orders changed holds old and new comments until
[WO-359](WO-359-the-existing-code-meets-the-comment-standard.md) brings the
rest to the standard. A running order that started before the release is
judged at its next gate on the lines it changed.

**Operator-review assumptions:** None.

**Non-goals:** Formatting, which Prettier decides; names and structure; what a
command prints that is no refusal; templates and styles; shell files, which
core's check reads as today and which the check in an instance or a target
does not read (WO-276-D128); code no branch changes.
