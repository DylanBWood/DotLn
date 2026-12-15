# WO-359 — The existing code meets the comment standard (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** combined
**Release classification:** patch. Comments change and no behavior does. The
classification is assigned at activation under the standing opt-out
default.
**Judged base:** `b90d6a3e8`.
**Cost:** No production line of code is added or removed. By today's counts
it removes about 6,300 comments and rewrites about 3,400 as one line that
starts with its verb. It removes the reason a reader can date and attribute
a file by its comments.
**Nomination provenance:** The operator's message of 2026-12-15 (ignored
capture SHA-256
`ccd117c875809982887e0c4bd0d8a89480aecd4abe54c20ed9df94bfc491ba4c`): the
sameness is to hold for anything in the repository, not for new work alone.
**Depends on:** WO-355, whose check judges the result.
**Recommended placement:** last of this group, and only while no other
order's worktree is open, since it touches most source files.
**Architecture:** [What each document says](../product/15-what-each-document-says.md#code).

**Objective:** A maintainer opens any source file of core, old or new, and
every comment in it has the same form.

**Observed gap (dated 2026-12-15 at `main` `b90d6a3e8`, v1.15.0):** The check
of WO-355 judges the lines a branch changes, so a file keeps its old comments
until someone changes them. In 460 source files and 247 test files
([the count](../planning/passes/archive/every-document-says-what-it-holds-2026-12-15/README.md)):

| What the standard asks | What stands today |
| --- | --- |
| one line at the top of a source file | 79 of 82 have more |
| one line on an exported declaration | 1,294 of 1,714 have more |
| a verb at its start | 1,646 of those 1,714 have none |
| one line inside a function | 1,668 of 2,475 have more |
| one comment in a function at most | 463 functions have more |
| none on a declaration that is not exported | 1,108 have one |
| none in a test file | 5,188 comments |

**Design (scope discipline):**

- **Comments that stand, and nothing else.** A changed file's tokens are the
  base's tokens. Test titles keep their words, since filed evidence finds a
  test by its title. Messages and strings wait until a branch changes them,
  since tests compare them.
- **A comment that stays starts with its verb**, as the page asks.
- **A missing comment is not written here.** 378 source files have none at the
  top and 2,025 exported declarations have none. WO-355 asks for one when a
  branch adds the file or the declaration, or takes its comment away, so this
  order cannot leave an exported declaration without the one it had.
- **A fact is moved before its comment goes.** Where a comment to be removed
  states an outside fact or a reason that no exported declaration's comment,
  no test and no decision holds, the fact goes into that declaration's line.
  Where it does not fit, a row in `moved-facts.md` under the order's evidence
  holds it, with the file and the function's name.
- **A script does the removals and the count.** It keeps a long comment's
  first sentence where that fits the line. The executor writes the others,
  reading each declaration it describes. The script stays in the evidence
  directory.
- **The check gains `--all`**, which judges every comment that stands in the
  files it selects. The document gate then runs it, so the whole tree stays
  at the standard.
- **An instance's own code is its owner's.** The release says which command
  shows what stands there, and that one order of the instance's can do the
  same.
- **Alternatives not taken.**
  - _Leave old code until it changes._ It differs on when a reader stops
    seeing two hands: file by file, over years. Reopen: the operator drops
    this order.
  - _Remove every comment by script._ It differs on what is lost: the 1,714
    comments that say what an exported declaration does. Reopen: none.
  - _Write the missing comments too._ It differs on size: 2,403 more
    sentences in one order. Reopen: a reader cannot use an exported
    declaration without one.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run criterion 1's command with `--all` written as a local
   patch, keep its count by kind, and write the list of files.
2. Write the script that removes what the standard never admits and prints
   each removed text with its file and function.
3. Read the removed texts and move each fact that nothing else holds.
4. Directory by directory, cut the rest to one line. After each, run criterion
   2's comparison and the suites that read the directory.
5. Turn `--all` on in the document gate.
6. Write back to the page of forms. Run the Evidence gate.

**Acceptance criteria (all required)**

1. No comment that stands in a file the check selects departs from the
   standard. Supported input: this repository's tree. Command:
   `npm test -- --only comment-labels`.

   This is a list frozen at the commit that the first decision records: the
   files `commentFiles` returns there (`scripts/lib/comment-labels.mjs:40`),
   without those that end in `.sh`. The executor writes it before the first
   edit, and files added since are read with it.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the tree after the change | the check passes over every listed file |
   | one listed file restored from the base | the check names it |
   | a shell file with a comment of two lines | the check passes |
   | a shell file with a work order's number in a comment | the check names it |

   Control: row 1 fails at the base with the counts above. Row 2 is the
   altered member. Row 3 fails under the planted fault that judges every file
   by the table. Row 4 holds at the base and fails under the one that leaves
   shell files out of the check.

2. No token but a comment changed. Supported input: each listed file the
   branch changes, as it stands and at the base that `branchChanges` returns
   (`scripts/lib/branch-changes.mjs:55`), so that what `main` brings in later
   is not counted. Command: `node docs/evidence/WO-359/same-tokens.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the tree after the change | it prints no file |
   | a copy in which one string literal was changed | it prints that file |
   | a clone of the branch after a merge of a `main` that changed a listed file's code | it prints no file |

   Control: row 2 is the bypass the comparison catches. Row 3 fails under the
   planted fault that compares with the commit the first decision records.

3. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only comment-labels`,
`npm test -- --only comment-labels-fixtures`,
`npm test -- --only evidence-sources`, `npm test -- --only process-debt`.

**Evidence gate:** under `docs/evidence/WO-359/`: the decisions; the count by
kind before and after; the two scripts; `moved-facts.md`; the handoff's
complete run and document gate.

**Write-back duty:** [What each document says](../product/15-what-each-document-says.md#code),
which then says that the whole tree is judged.

**Known issues and carry-ins:** Sources whose bytes an evidence edition pins
change their digest, and `npm run sync` writes the new one, with this order
named as the cause. Comments in shell files stay as they are.

**Operator-review assumptions:** That the sameness reaches code already
written is this pass's reading of the operator's message. Reopen: the
operator drops this order, which leaves new work at the standard and old
files as they are.

**Non-goals:** Names, structure and tests' titles; the target repository of
an instance; documents.
