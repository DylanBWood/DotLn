# What each document says

Every document a role writes for an order or a planning pass has a form on
this page: its parts, in order, what each part says and the most it holds. A
writer fills in the parts and adds none. Two sessions on two models that did
the same work write the same kind of document, and a reader cannot tell which
model wrote it. The same holds for code ([below](#code)). Guides and the other
product pages keep their own shape.

The operator asked for this on 2026-12-15 (ignored captures SHA-256
`ccd117c875809982887e0c4bd0d8a89480aecd4abe54c20ed9df94bfc491ba4c` and
`0e8e53f8c678a07ca89420db31a8932cc8d09a656331322b3c0c40d55442b7a7`).
[The pass of that day](../planning/passes/every-document-says-what-it-holds-2026-12-15.md#readings "Core evidence")
holds the measurements.

The final reviewer fills in the version 2 record once and runs
`npm run release -- render WO-NNN` before the document gate. A review
opened under version 1 finishes with hand-written files. Other documents
keep their forms by hand until their renderer ships.

| Document | How to write it |
| --- | --- |
| [Pull request](#pull-request) and [release notes](#release-notes) | Render from the passing final review |
| [Handoff](#handoff), [verification and final review](#verification-and-final-review), [decision](#decision) | By hand until WO-356 |
| [Work order](#work-order) and [planning pass](#planning-pass) | By hand until WO-357 |

## Rules for every text

A "text" below is one line. The number beside it is the most characters it
holds. A text of 200 characters or fewer is one sentence. "120 + 120" is two
texts.

1. It starts with its subject and is in the present tense. What was so before
   is in the past tense. An instruction starts with its verb.
2. It never says "I", "we" or "you".
3. It names a thing by the words its reader knows. A term the record invented
   is explained where it is first used, or left out.
4. It gives a number, as digits, where the record has one.
5. It says a fact once, in the part the fact belongs to. It adds no reason,
   history or judgment that the part does not ask for.
6. An empty part stays and says `None.`
7. Where a list has a limit, it holds the most consequential items first, and
   the rest stay in the record it links.
8. No document is copied from an earlier one, and no finished example of one is
   kept.

A document that a role writes and that has no form here is missing from this
page. Its writer uses the form nearest to it and names the gap in a decision,
and the next planning pass answers it. No one invents a shape.

## Pull request

| Part | What it says | Most | Target |
| --- | --- | --- | --- |
| Title and first line | What changed, in the destination repository's own words and format. The title and heading are the same text | 90 | Yes |
| **Before** | What a person who uses the product saw or had | 200 | Yes |
| **Now** | What that person sees or has now. If they see no difference, it says so | 200 | Yes |
| **For example** | One real case: the place, the input, and the exact value or text it gives | 200 | Yes |
| **For maintainers** | What changed for a person who maintains the code, with the measured before and after | 200 | Yes |
| _Read before upgrading_ | Each thing that stops working or must be done on taking the release: what, and what to do | 3 items of 120 + 120 | Yes |
| _Check before you merge_ | Each thing the reader must look at or decide: what, and how to see it | 5 items of 120 + 160 | Yes |
| _What the final review changed_ | Each change the reviewer made: what, and why | 3 items of 120 + 120 | Yes |
| _Not checked_ | Each thing unread, unrun or inferred: what, and what could be wrong because of it | 5 items of 120 + 120 | Yes |
| _Still open_ | Each follow-up the order leaves: its id, what, and what reopens it | every one, 120 + 120 | No |
| _After the merge_ | The command to run | from the records | No |
| _How it was judged_ | One row for each criterion, with the verifier's and the reviewer's judgment; each failed judgment with its link; each waiver with the command that undoes it | from the records | No |
| Process cost | The meter block, which ends the stored file | from the records | No |
| _Product gate_ | The gate run at the published commit | added by the publish | No |
| _Launchpad identity_ | The launchpad identity for a target order's records | added by the publish | No |
| _Change_ | The files in the target change | added by the publish | Yes |
| _Target checks_ | The checks on the reviewed target commit | added by the publish | Yes |

The destination sets its [naming conventions](../KIT.md#choose-which-naming-checks-to-use).
Count the entire title including any prefix. It must read back unchanged
from the first Markdown heading.

Write plain text, including addresses. The renderer preserves the
destination of a link and shows any surrounding backquotes, brackets or
asterisks as written.
[Link destinations](../evidence/WO-354/decisions.md#wo-354-d053--keep-punctuation-out-of-link-destinations "Core evidence")

Record every unread item, most consequential first. The default form shows
the first 5. When more remain, the launchpad request links to the full
review in the instance.
For a review filed elsewhere, it links to the control log for the path and
commit. The target request gives the remaining count.

Include every follow-up decision in _Still open_ unless the register
records it as `settled` for its current revision. A new observation in any
order that reopens the decision puts it back on the list. Later decisions
leave a passed review unchanged.
[Follow-up decision](../evidence/WO-354/decisions.md#wo-354-d032--use-current-settlements-for-still-open "Core evidence")

The Target column marks the parts that appear on the target repository.
Its publish adds _Change_, the files, and
_Target checks_, the gate, as the last two. The pull request that carries a
target order's records has _Launchpad identity_ where _Product gate_ stands.
A target's draft, opened before any final review exists, has the five parts down
to **For maintainers**. The pull request of a planning pass has those five, then
_Check before you merge_ and _Not checked_, and last a link to the pass
document.

## Release notes

The five sections stay as release preparation checks them. Each is filled
from the pull request's record.

| Section | What it says | Most |
| --- | --- | --- |
| Release overview | The pull request’s account of the change. Reuses Before, Now, For example | the same texts |
| Read before upgrading | The same upgrade items as the pull request’s. Reuses Read before upgrading | the same items |
| Substantive changes | Each change a user or maintainer meets: the part of the kit, and what it does now | 8 items of 40 + 200 |
| Progressive polish | Each smaller change | 5 items of 120 |
| Evidence and compatibility | The versions, the order, the gate run and the failed judgments. Reuses Not checked | from the records |

## Handoff

| Part | What it says | Most |
| --- | --- | --- |
| First line | `WO-NNN — ready to verify`, and the tree it was made at | from the record |
| **What it does now** | The behavior that changed, for its user | 200 |
| _Criteria_ | One row for each: the observed result, and the file or command that shows it | 160 for each row |
| _Where to look first_ | Each place whose fault would do the most harm: the place, and why | 5 items of 120 + 120 |
| _Duties_ | One row for each [duty](#duties) of the executor: done, with its evidence, or not done, with the reason | every one, 120 |
| _Not done_ | Each thing the order asks that is not in the change: what, and why | every one, 120 + 120 |
| _Review_ | Found, fixed, recorded, rounds | from the record |
| Process cost | Tokens, time, source | from the record |

## Verification and final review

The two have one form. Its first line is the verdict.

| Part | What it says | Most |
| --- | --- | --- |
| First line | `VER-NNN` or `FINAL-NNN`, then `— WO-NNN passes`, or `fails on` each unmet criterion and blocking finding by its id | from the record |
| **Why** | The one fact the verdict rests on | 200 |
| _Criteria_ | One row for each: the judgment, what the reader ran or read itself, and what it showed | 200 for each row |
| _Findings_ | Each one: its id and route, what is wrong, the input that shows it, what happened, what should happen, and the reproduction file | every one, 5 texts of 160 |
| _What I tried to break_ | Each attack on the change: what was tried, and what it showed. A final review adds the integration and the release surfaces | 10 items of 120 + 120 |
| _Duties_ | One row for each [duty](#duties) of the role: done, with its evidence, or not done, with the reason | every one, 120 |
| _Unread_ | Each thing not read or not run: what, and what could be wrong because of it | every one, 120 + 120 |
| Gates and cost | Each gate row used, tokens, time, source | from the record |

## Duties

A record answers each duty of its role by number: done, with the evidence,
or not done, with the reason. A duty that was not done refuses nothing. It
shows.

**Executor**, in the handoff:

1. Ran each control at the base before the first source edit.
2. Did each step of the plan and ran its check.
3. Ran the review ladder, and fixed or recorded each finding.
4. Read the whole change again after the last edit.
5. Wrote back to every document the order names.
6. Has the passing gate rows the handoff owes.
7. In a repair, fixed each recorded follow-up in the files the order names.

**Verifier**, in the verification:

1. Ran each criterion's command at the subject and read its output.
2. Saw each control fail where its criterion says it fails.
3. Tried each criterion on an input that no case covers.
4. Read the whole change against the order; after a repair, all that the
   repair reaches.
5. Reproduced each earlier blocking finding.
6. Read each review report and judged what the executor left open.
7. Looked at what a user sees, at its size, where the change can be seen.

**Final reviewer**, in the final review:

1. Integrated `main` and judged each place where the two sides meet.
2. Read or ran each thing the last verification named as unread.
3. Read the release surfaces: the version, the notes and the upgrade steps.
4. Reproduced each earlier blocking finding that has a kept reproduction.
5. Read each changed standing document as its reader would.
6. Has a passing complete review run at the integrated identity.
7. Gave each open follow-up an id and what reopens it.

**Planner**, in the pass document:

1. Answered each message of the operator's capture.
2. Showed each claim about the code with a file and line or a command's
   output.
3. Said of each earlier fix whether it held, with what shows it.
4. Gave each failure, reopening condition, follow-up and entry from an
   instance a disposition.
5. Ran each control that can run, and recorded the commit.
6. Had the criteria review and the refutation, and answered each hold.
7. Weighed each request and each order filed against the focus and the
   lenses of product 07, said where the pass disagrees with what was asked,
   and compared what it delivers with its dispatch.

## Decision

The entry's JSON is the decision, and no prose stands beside it. Its `id`,
`date` and `dispatch` are facts of the record.

| Field | What it says | Most |
| --- | --- | --- |
| Heading | `WO-NNN-DNNN — ` and the decision in short | 90 |
| `decision` | What is now so | 200 |
| `because` | The one reason that decided it | 200 |
| `evidence` | Each command with its result, or each file and line | 5 items of 200 |
| `rejected` | Each option that was real, and the reason it lost | 3 items of 120 + 160 |
| `reopenWhen` | The event that reopens it | 200 |
| `followup` | What is left to do, where something is | 200 |
| `misread`, `meant`, `changed` | In a correction alone: what was misread, what was meant, and what changed | 200 each |
| `reopens` | Where the decision reopens an earlier one: its id, and what was observed | 200 |

## Work order

The parts stand in the order below, under these labels, which programs read.
[How work runs](14-how-work-runs.md#2-what-a-criterion-is) says what a
criterion is.

| Part | What it says | Most |
| --- | --- | --- |
| Title | What is so when the order is done | 120 |
| **Repository** | In an order for a target alone: the target's id, and the commit it starts from where the work needs one | one line |
| **Model**, **Effort**, **Track**, **Review ladder** | What the order runs with | one line each |
| **Release classification** | The class, what an owner meets on taking the release, and the ground of each refusal it adds | 600 |
| **Judged base** | The commit every line number was read at | one line |
| **Cost** | The lines added and where, and what the order removes | 600 |
| **Nomination provenance** | Who asked or what was observed, with its link or digest | 500 |
| **Depends on**, **Recommended placement** | The orders that come first, and where this one stands, with the reason | 120 each |
| **Architecture** | The standing pages that hold the decision | links |
| **Objective** | What a named user can do when it is done | 400 |
| **Observed gap** | Each fact: what happens now, with the file and line or the command output that shows it. The label carries the date and the commit | 8 items of 400 |
| **Design** | Each decision: what will be so. Its last items are _Alternatives not taken_, _Trial_ and the grounds for returning the order | 8 items of 500 |
| _Alternatives not taken_ | Each real alternative, what it differs on, and what reopens it | 4 items of 300 |
| _Trial_ | For a change of process: the baseline, when it is measured again, and how it is reversed | 400 |
| **Execution plan** | Each step: the file and line, the change, and the check that shows it | 10 items of 400 |
| **Acceptance criteria** | Each criterion in one of its three forms, with its command and its control | 10 |
| **Preflight**, **Evidence gate**, **Write-back duty** | The suites, the files kept, the documents changed | one paragraph each |
| **Known issues and carry-ins** | Each limit the executor meets, and each earlier row the order takes | 1,000 |
| **Operator-review assumptions** | Each choice made for the operator, and what reopens it | 2 items of 300 |
| **Non-goals** | Each thing left alone, and whose it is | 800 |

Work that needs more than this is more than one order.

## Planning pass

| Part | What it says | Most |
| --- | --- | --- |
| _Answer_ | What was asked, what was found and what happens next, for the operator | 10 texts of 200 |
| _Readings_ | Each measurement: what was counted, over what, the result, and how to count it again | tables |
| _Earlier fixes_ | One row for each earlier order on the pass's subject and each remedy of the last pass: what it changed, and whether it held, broke, met no occasion or was not done, with what shows it | 250 for each row |
| _Orders_ | One row for each order filed, changed or retired: its number, what it does, and why it stands where it does | 200 for each row |
| _Answers for the instances_ | One block for each instance, whole, to paste: what it does now, and for each entry it sent the order that answers it | 12 texts of 300 for each |
| _Declined_ | Each thing not done: what, the evidence, and what reopens it | 120 + 200 + 120 |
| _Red tags_ | Each standing document that nothing reads, and what was done with it | the marked block |
| _Rules recorded_ | Each rule this pass writes, where it stands and the message it comes from | the marked block |
| _Duties_ | One row for each [duty](#duties) of the planner: done, with its evidence, or not done, with the reason | every one, 120 |
| _Validation and cost_ | Each check with its result; tokens and time with their source | from the records |

## Commit subject

Follow the repository's conventions. Core uses one present-tense line
that says what is so after the commit, with no gitmoji, at most 72
characters. In core a commit has no body unless it carries a required trailer.

## Code

Code has one convention for comments, test titles, messages and strings, so
that a file reads the same whoever wrote it. Each row is there because it
helps the next maintainer, and none is there to hide a writer. The writer
follows it in the lines an order adds or changes, and the reviewer reads
those lines against it. No check refuses on it, and no order rewrites
existing code to meet it
([decision](../planning/passes/the-line-serves-the-focus-2026-12-21.md#orders "Core evidence");
[the counts that told the two hosts apart](../planning/passes/every-document-says-what-it-holds-2026-12-15.md#readings "Core evidence")).

| Where | The convention |
| --- | --- |
| Every comment | One sentence on one line, inside the file's line width, with a full stop |
| The top of a source file | One `//` comment that says what the file does. It starts with its verb: "Reads", "Holds" |
| An exported declaration | One `/** */` comment directly above it that says what it does or holds. It starts with its verb: "Returns", "Writes", "Holds" |
| A declaration that is not exported | A comment only where its name cannot say why it is so |
| Inside a function, and in a test file | A `//` comment directly above its line, only for what the code cannot show: a reason, or a fact from outside the code such as a platform, a file format or another program's behavior |
| A test title | One present-tense sentence of at most 12 words: "`<subject>` `<does what>` when `<condition>`". `WO-NNN criterion N: ` stands before it where the test shows a criterion, and no other identifier stands anywhere. One test checks one behavior |
| The message of an error or a refusal | At most 20 words, in lower case, with no full stop: "`<thing and place>` `<is what>`", then, after a semicolon, what to do, as in "line 4 is not JSON; write one object a line". A usage line is as long as its command |
| A string that holds a value | One template literal. No string is joined with `+` |

Tags that a type check reads, such as `@param` and `@typedef`, and
directives are no comments in this sense. They stand below the sentence.
A reason or a history that does not fit the line belongs in the order's
decisions.

## How a form changes

A form changes in a planning pass and nowhere else, and no session changes one
for a single document.

Before a pass the publication commands read `document-forms.json` in the
configured control folder, by default `docs/control/`. In core,
`npm run sync` writes the two publication tables above. An instance keeps
the kit page and can set local limits in its copy of the file. A pass
saves the forms it used for later rendering and comparison.
The document check compares the tables with the file and checks
each increase against the latest local release. A cut passes, as does a
form that the release did not have.

**A form grows only on the operator's word.** File a new planning pass
with the message reference and capture digest in its rules block. The
plan check verifies the source, class and digest. The operator reads
the recorded rule to confirm it says what the message authorized.
Set `document` to this page's path and
`section` to the form's heading. A rule with
`"grows": {"form":"Pull request","part":"before","limit":210}` admits
only that increase. For an item count add `"field":"items"` and use
`"all"` for an unbounded list. For one text in an item, `field` names
that text. Adding an existing part to the target requires its own rule with
`"field":"target"` and `"limit":true`. For an added part, `limit` is the object of all its text
limits and its item count, if any. Include `"target":true` if the new
part appears on the target and `"from"` with each shared field and its
limits if the part reuses text. The overview reuses short texts, upgrading
reuses one list and evidence can reuse several lists. An existing
section that reuses a new text names
the source field, for example `"field":"from.maintainer"` with
`"limit":{"maintainer":200}`. Record each increase separately.
[Publication decision](../evidence/WO-354/decisions.md#wo-354-d004--render-one-publication-from-the-final-review "Core evidence")

**It is cut on evidence** that a part is always empty or that no reader used
it.

The fifth release after WO-353 measures again where the two hosts still differ,
and the pass that reads the result keeps, changes or removes what it finds.
