# How work runs

**Status:** in force. The planning pass of 2026-11-25 proposed it
([its document](../planning/passes/data-is-the-record-2026-11-25.md)), and
the owner's merge of that pass's pull request on 2026-11-28 adopted it. A rule
marked "from the merge" has held since then. A mechanism holds when the order
named beside it is released. The last section says how each part is reversed.
The orders this page names by number are core's own, and so are its counts:
an instance applies the rules and reads the numbers as core's account.

This page is the rule for what programs read, what a criterion is, what ends
an order, how the queue runs, how a planning pass ends and how the process
changes. Where another document says otherwise, this page stands and that
document is corrected. The owner is the person whose repository it is. In
core that is the operator.

## 1. What programs read

A program that decides something takes the fact from a record. A record has a
version, an identity, one writer and one validator, and the command that files
it and the command that reads it use the same validator. Prose is for people.
Until a row of the tables below is delivered, the reader that row names still
reads prose, and no new one is added.

Most of the kit's machine data is already JSON. What goes wrong is the
remainder: a result searched for in a worker's reply, a verdict read back out
of a report. Each move makes the new record accepted first. The reader it
replaces is deleted in the same delivery or a later minor one, and each order
says which and what it deletes.

A record accepted earlier is read by the version it was accepted under. A
current record that is damaged is unavailable: it is never handed to an older
reader, and nothing is guessed from it.

A move is a minor release. `v2.0.0` is the rung the operator named, and
[the roadmap](06-roadmap.md) rules the case: the release ships the
instructions that give the new form, a call in an old form is refused with the
new form named, and the release says so in its Read before upgrading.

**Every proposal has one of three fates.** The room drafted an order for every
reader its census found: 37 orders that would add an estimated 1,700 to 2,200
lines of machinery, each taking a slot on the one line and a sitting of the
owner's. An order is filed only if it removes a failure that was observed, or
saves the owner's attention, or deletes more than it adds. By its authors'
estimates what is filed deletes about 1,010 lines and adds about 1,130 to
1,170. The rest is decided here and not filed. Its drafted orders are
kept as records, and the last column of the second table says what files each.

Filed:

| What is decided from it | The record | Who writes it | Who checks it | Order |
| --- | --- | --- | --- | --- |
| A review worker's findings and its answer to each item | `ReviewResult` v2 | The worker, on the channel of a launch the helper bound | The review validator, on both launch routes | WO-300. It deletes the search of a reply for a result. That reader was one cause of WO-288's loop, and on 2026-11-25 it left a real criteria review with no record |
| How many judgments of an activation have failed | The accepted completion event of each judgment | The lifecycle command | The fold, for an attended order and a driven one alike | WO-293 |
| What a returned criterion's evidence becomes at the second failed judgment | The planner worker's and the refuter's bound results | Two fresh workers | The amendment command and the handoff command | WO-319, on the field WO-300 delivers |
| A handoff, a verification, a final review | `PhaseResult` v1 | The executor, the verifier or the reviewer, given to the lifecycle command | That command: the actor, the activation, the criteria, the evidence | WO-301. It deletes about 600 lines of readers of report Markdown |
| The owner's acceptance of a worker cap for a planning dispatch | The existing acceptance event, scoped to the dispatch | The session, from a message of his that the host recorded | The hook and the worker helper, from one fold | WO-318 |
| What the gate's record says of a tree | The gate producer's own check and run outcome | The gate | A read that builds nothing and starts nothing | WO-307 |
| What a pull request and its release notes say | `PhaseResult` v2, whose final review carries `publication` | The reviewer | The completion command; a renderer writes both documents | WO-354 |
| What a phase report and a decision say, and which duty of the role was not done | `PhaseResult` v3; the decision's own entry | The session that ends the phase | The completion command and the decision command; a renderer writes the report | WO-356 |
| What an order and a planning pass say | `order-v1` and `planning-pass-v1` | The planner | The planning command, which checks that each anchor exists; a renderer writes both pages | WO-357 |

Decided and not filed:

| What is decided from it | The record | Draft | What files it |
| --- | --- | --- | --- |
| What an order promises and how each promise is proved | `OrderContract` v1, which lifecycle commands would read. The planner's record of an order is WO-357's, and its readers keep reading the rendered page | WO-302, and WO-321, WO-322, WO-323 and WO-329 for its readers | An order written in the form of section 2 and read by the criteria review is still returned because its declaration was misread |
| Whether each control fails as predicted, before filing | A control receipt bound to the order and its fixture, from a reader who did not see the planner's answer | The rewrite of WO-295 | The order contract is filed; or, of five orders filed after the merge, two start with a control that the planner recorded as failing and that does not fail |
| What a planning pass owed and whether it is done | A seal that binds the pass's record to its check. The record itself is WO-357's | WO-304 | A pass again closes with part of its own subject deferred |
| The sequence | Ordered groups and standings | WO-308 | The marked list loses, changes or wrongly pairs a live entry |
| A follow-up | An entry of the existing register | WO-324 | A heading makes a false candidate or drops an accepted one |
| A decision | The existing decision fields with an operation key | WO-309 | A decision is duplicated or attributed to the wrong order |
| What a release publishes | The digest that binds the released bytes to the reviewed fields. The fields are WO-354's | WO-310 | Released content differs from the reviewed content |
| A release listing; a cleanup's outcome; a starter's provenance | One structured result each, from its producer | WO-325; WO-326; WO-328 | A printed row loses a release; an incomplete cleanup reads as settled; prose selects the wrong upstream revision |
| A capability assessment; a beacon | An identified, dated assessment; the beacon's own observation | WO-311; WO-327 | The board or planning loses or conflates one |
| What an installed kit equips and tells a role to read | The install manifest | WO-312 | An installation charges or omits the wrong read |
| Which writer `sync` runs | The checker's result, bound to its inputs | WO-313 | A diagnostic's wording selects the wrong writer |
| The patch a plan-first approval covers | The patch's digest on the proposal and the approval | WO-314 | An approved proposal resolves to different bytes |
| The commit an order started from | A field of the activation event | WO-305, which also joins the start command and the drive into one | The first order carried by `drive:` has reached its pull request, and its account shows a start or a handoff that cost the owner an act or a day |
| That a reviewed pull request exists | The pull request as the forge reports it | WO-340 | A publish leaves the branch pushed and the reviewed pull request absent, stale or unconfirmed |
| What a drive may do between the owner's merges | `ExecutionGrant` v1, reviewed text that his merge issues | WO-306, and WO-320 for the close | A merge wait leaves a second merged order idle that could have run |

[The census](../planning/passes/data-is-the-record-2026-11-25-census.md) has
one row for every reader, at the commit it was taken from, with the
observation for each. A later order may carry a reader's replacement only when
the measured deletion or the owner's saved act meets the filing test. Editing
the same file is no reason.

**What stays prose.** Guides, role instructions and the texts inside a form.
[What each document says](15-what-each-document-says.md) gives every document
a role writes its parts and each text its length. A check of a form counts
fields and characters and reads no text for a fact. Three kinds of reading
stay as they are. A check of what a person will receive reads the document itself: links,
anchors, layout, the bytes of installed instructions, and the screens on what
leaves the repository. What the owner types to a documented command is that
command's input. The pinned Markdown parser stays for those, and for replaying
a record by the version it was filed under.

WO-300 implements this boundary for change reviews. Both review routes bind
the subject and assigned channel in advance. The next worker reads the
accepted findings, dispositions, traces and rechecks from that record.
Previously accepted v1 reviews remain available to recheck. The direction
offered for WO-288 ended when WO-300 was released as v1.11.0.

**The directive this answers.** The owner's rule of 2026-11-25 was that no kit
or platform code parses Markdown and that whatever is read has a contract
first. This page adopts it for all new code and for the readers that failed or
that delete more than they cost. It does not buy the full migration now,
because that would be the same answer that slowed the line: more machinery. He
files any of the rest by saying so, since the texts exist.

**Stops.** The filed orders add four: `contribution-signoff` (WO-298),
`judgment-bound` (WO-293), `record-input` (WO-300) and `finding-ground`
(WO-301). Each refuses in core
and advises in an instance, and its owner sets it in the `stops` section of
`dotln.config.json`. Section 3 says what the bound does to a drive.

**From the merge:** no new program reads prose for a fact, and no new order
asks one to.

## 2. What a criterion is

A criterion names one behavior where its user meets it, the supported inputs,
the public command and the observable result. A row holds one input and one
observable. The lifecycle's own record of a criterion, in a judgment, a waiver
or a defect record and in the hash each binds, is its list item up to the
first blank line. The behavior, the supported input and the command therefore
stand in that first paragraph, and a table and a control follow it; a
criterion's sentence is never split into paragraphs to shorten it. It takes
one of three forms, and each has a control:

1. **Scenarios.** The control fails before the change, or under a planted
   fault where the behavior already holds.
2. **An invariant held by construction.** One choke point and a check that
   bans the raw call. The control is a bypass that the check catches.
3. **A list frozen at a named revision**, built before the implementation from
   a source independent of the code under judgment. The control is a missing
   or altered member that the check catches.

A control must reach the observation it names. A setup that stops early, a
case that was not selected and a command that does not exist yet show nothing.
A control built on a planted fault passes on its clean arm first.

**What a host writes is read as the host wrote it.** A criterion on rows,
events or messages that come from a host takes recorded ones as its supported
input, with their words replaced, and names the recording. A replacement
keeps equal messages equal and different ones different. Rows that a test
composes are the scenarios a criterion lists, and section 3 says what a
composed row can return. A criterion never names its supported input as
whatever can be written in a program's shapes, because every judge can add a
member to that set. WO-318 passed its cases, a verification and a complete
run on an order of rows that the host had written once in 968, and only its
final review met the usual one
([the finding](../final-reviews/WO-318/FINAL-001.md "Core evidence")).

**A criterion's verdict is a function of the tree.** Run again on one tree,
with the same inputs and limits, its command gives the same verdict, whoever
runs it and at whatever model and effort. What a model or a host does in a live session is no such
function, so a count of live runs is never a criterion: a repair cannot make
that verdict hold, and each judgment draws it again. An order that changes
what a session is told records sessions of the host at its handoff. Its
handoff, its release notes and the pull request the owner merges say what each
row showed in how many runs, and the order states what reopens its subject for
a planning pass. The judge that reads a recording is a criterion, checked on
fixed recordings
([the pass of 2026-12-06](../planning/passes/orders-end-on-what-the-tree-shows-2026-12-06.md#why-wo-342-did-not-end)).

**Before filing**, the planner runs each control it can, keeps the output and
records the commit it ran at. For each criterion it also asks what the
criteria review is not asked: whether a correct candidate can fail it, and
what ends the order if it comes back twice. The criteria review reads every
order the pass files or changes, before the refutation.

**At the start**, before any source changes, an order's first step runs every
control that can run at the base and that the planner did not run, and every
such control again where the order starts from a later commit than the one
recorded. The executor records the commit it started from in its first
decision. Two results stop the order before work begins: the base already
does what a criterion promises, or a control cannot reach its observation.
Either is recorded with its output in a decision and in the order's standing
file, the dispatch ends without a handoff, and the order is amended before it
runs. Today that amendment takes the owner's authorization, as every change
to a started order does. A control that plants a fault in what the order
itself builds runs when that part is built, and the handoff carries its
output.

**From the merge:** the form, in the order template; the planner's runs; the
criteria review. **From the merge of the pass of 2026-12-06:** the rule on a
verdict and on live runs. **From the merge of the pass of 2026-12-15:** the
rule on what a host writes. **From the merge of the pass of 2026-12-18:**
what supported input is, here and in section 3, for every order that has not
closed. **Not filed:** a filing check that refuses a formless
criterion, and the blind prediction of each control as mechanism. WO-295, an
open order, stays parked as it was filed.

## 3. What ends an order

**What returns an order to repair, and nothing else:**

- a listed scenario or a required suite fails at the tree's identity, alone
  where possible, and under the recorded load where the failure depends on it;
- a kept reproduction of an earlier blocking finding still shows its
  violation;
- on supported input, in what the change adds or alters: a counterexample to a
  stated invariant, a wrong result accepted, or a record lost or misfiled;
- a regression against `main` on supported input;
- a breach of the clean-room floor or of an authority or credential boundary.

Supported input is what its writer wrote, and the writer decides how far it
reaches. A program writes some inputs: a hook its journal rows, a host its
transcript and its payloads, the gate its run records and a lifecycle command
its events. Of these, supported input is what the program itself wrote,
named so that a reader can find it: a file at the judged tree, a session's
rows in a recording, what an earlier run left outside the tree, such as a
tag, a ref or a receipt, and what the program writes in a run that the judge
makes from a state that documented commands left. A person or a session
writes the others and gives them to a documented command: an argument, a
setting, an order's text, a record that a role hands over. Of these,
supported input is any value, and the command's contract says what becomes
of it. A row, record, event or payload that a judge or a test writes by hand
in a program's shapes is composed, however exact the shapes, and so is a
state that the judge arranges by hand.

A composed input that a judge adds cannot return an order by itself. Its
criterion stays met and it is a follow-up whose reproduction is kept, which
the next repair or a passing final review may fix. Two composed inputs do
return one: a scenario that the order lists, and the kept reproduction of an
earlier blocking finding. A required suite that fails returns the order
whatever its tests compose, and so does a breach of the clean-room floor or
of an authority or credential boundary, however it is shown. Where a
criterion names its supported input as what a program writes "in fixtures",
the fixtures are the rows that criterion lists.

A blocking finding's reproduction shows where each of its inputs came from:
a path at the tree, the recording, what an earlier run left and which run,
the command that wrote it, or the invocation that gave a caller's value to
its command. WO-344 was returned five times on six findings. Its judges
wrote the rows of all six, and every row the order lists passed in each of
its six judgments
([the pass of 2026-12-18](../planning/passes/orders-return-on-what-a-writer-wrote-2026-12-18.md#why-wo-344-did-not-end "Core evidence")).

A refusal that names its remedy returns nothing where the contract permits
it. A check that could not run neither passes nor returns, and counts as no
failed judgment. Anything else is a follow-up with what reopens it.

**What is run and read again.** A new code identity gets the full product gate
under the kit's existing rules on identity, and a change to documents alone
gets the document gate. The first verification attacks the whole change. After
a repair, the verifier reproduces the blockers, judges again what the repair
reaches and widens its read where that reach is uncertain. The final review
judges the integration, the release surfaces and what the verification named
as unread.

**The count.** Failed verifications and failed final reviews count together
for one activation, and a pass between them resets nothing. The third reaches
the bound, which is a stop named `judgment-bound`. In core the stop refuses:
the event that records the third failed judgment records the order held, a
drive stops on it, and nobody is asked. In an instance the stop advises
unless its owner sets it to refuse: an attended order goes on with the
advisory, and a drive stops there while a repair is still to come and says
how to go on, because an advisory needs a reader and a drive has none.
At `off`, the next failed judgment still counts and a drive can repair.
The owner releases a recorded hold, or lets a drive stopped at the advisory
continue, by recording `accept-overrun failedJudgments` with a ceiling
above the count it has reached. [WO-293-D004](../evidence/WO-293/decisions.md#wo-293-d004--one-completion-owns-the-count-the-returned-items-and-any-hold "Core evidence")

**At the second failed judgment**, the repair briefing gives the two failed
report paths and the commands for a fresh planner and a fresh refuter.
They judge every returned criterion and criterion-free blocker. The planner
names the repair or supplies an exact replacement that preserves the
promise. A smaller promise needs the owner's exact passage in the filed
order. The refuter judges each answer and, for an older report whose items
were unrecorded, the planner's list.

The repair session copies each admitted replacement verbatim into the
order and binds it with `npm run plan -- amend-order WO-NNN --recut
<refuter-report>`. Status names the refuter, the retired evidence and
the command to withdraw the binding. The handoff checks the latest pair
against the two failed completions. A criterion's current waiver from
the owner after the second failure also settles it. An open key refuses
the handoff in core, records one advisory at `advise`, and records at
`off`. A later failed judgment follows the existing ceiling for that
activation. [Verification review and attack](07-execution-guide.md#verification-review-and-attack)

## 4. How the queue runs

**The queue is the marked list** in
[the sequence](../planning/sequence.md), which the index reads. Every open
order has one line in it and one standing. The one exception is a member of a
workstream that its document marks as a separate track: the index lists it in
that workstream's grouping, and the workstream's document states its standing.

| Standing | What it means |
| --- | --- |
| In the sequence | It runs in its turn. The line is serial: one order runs, is reviewed and is released before the next starts. Two run side by side only when the owner says both are to |
| On a trigger | It is filed in full and waits for a recorded event that its text names. When the event is on record it takes the next slot. The role whose record shows the event writes it down, in its handoff or its standing file. A trigger is never a date or a judgment |
| Held | It has left the line and keeps its worktree. What others needed from it is filed separately. Nothing waits on it. A pass that decides it is not continued withdraws it in its plan |
| Parked | It keeps its file and the observation that reopens it, and it is cut again before it runs |

**One sequence, written against `main`.** Every order is written against
released code. Two orders that edit the same file are not a dependency: the
later one says which text stands when both have landed. A typed dependency is
kept for one case, an order that cannot be built without something another
delivers.

**An order is one design and one releasable outcome**, in about ten criteria
at most. What the owner combines is planned from its end as one design: one
objective, one set of criteria, and what the members share built once. It is
not filed as parts that each keep their own criteria, because one verdict over
unrelated parts returns all of them for a fault in one. That form had three
trials. WO-287 took 3 verifications and WO-276 took 7. WO-288 had 15 and
did not end: its parts shipped through other orders or were declined
([the answer of 2026-12-13](../planning/passes/standard-pass-instance-returns-2026-12-13.md#wo-288 "Core evidence")). What the form bought was fewer of the owner's dispatches, and
`drive:` now buys that for every order.

**What an order costs the owner.**

| | His acts for one order |
| --- | --- |
| Today | From clean `main`, a start command. Three phrases, each in a fresh session once the phase before it has finished. A merge. A close phrase. That is four or more sittings |
| After WO-294 | A start command and one `drive:` phrase, which carries the three phases. A merge, and the same phrase again, which closes the release. In a run of orders that is one sitting an order: he merges, closes, starts the next and drives it |
| Not filed | WO-305, WO-340, WO-306 and WO-320 would turn that sitting's four commands into one or two, and through an absence would carry one order to its pull request and one more to verified behind it. They remove no sitting, and their authors estimate them at 430 to 720 lines |

**The merge is the constraint, and it stays the owner's.** Nothing reaches
`main` without it, so an absence yields at most the pull requests that were
waiting for him. Work added ahead of the merge queues there and has to be
integrated again when `main` moves. The first order carried by `drive:` is
WO-291, because no drive has yet run in this repository.

**What is his alone.** A merge, which puts a plan or an order in force. A
setting. A pause, a stop or a cancellation, which act at once. The release of
a held order. A change to an order that has started, except the re-cut of
section 3. Each other choice reaches him already made, with its reason and how
he reverses it.

Each of these is his decision, and none is a step a role leaves him to do by
hand. A session carries it out on his recorded word, or a plan carries it to
his merge. No role hands him a command to type, a session to stop or an
order to withdraw. One carry is still his: a block for an instance reaches
it only when he takes it there, and no plan waits on it.

**From the merge:** the sequence, every open order's standing, and the removal
of every wait on WO-288.

## 5. How a pass ends, and how the process changes

A planning pass owes what its dispatch asked. Before it publishes, it compares
what it delivers with that dispatch. It closes when each thing owed has a
disposition and evidence. An order filed in full on a trigger discharges a
duty to file it. A reasoned decision not to file, with the observation that
would file it, discharges a duty to decide. A commitment to file later
discharges nothing, and changing an explicit duty to file takes the owner's
word. The refuter is asked whether every part of the pass's own subject has a
disposition.

A room the owner commissions closes when every seat has signed the digest of
one manifest of the final files. A later round admits only resolved blocks,
changed text and new evidence.

A default limit does not end a pass whose owner has set the budget. The
host attributes his acceptance to the original planning dispatch. A planner
who resumes that pass keeps the worker count and the accepted ceiling.
The grant ends at the recorded cutoff, cancellation or successful
publication. A standing change to a limit is reviewed text, and a planning
pull request carries no change to a limit that its own dispatch made for
itself. [Planning dispatch decision](../evidence/WO-318/decisions.md#wo-318-d004 "Core evidence").

A directive that pauses, stops or steers takes effect at once. A directive
that would change a standing rule is assessed: what the record supports, what
its literal form would break, the cost of doing nothing, and a recommendation.
The plan he merges carries the recommendation, and he edits it before merging
where he disagrees.

A change to the process names what it removes and is a trial. At the fifth
release after it, the planner compares the same measures with their baseline,
over the same kind of work and counting work still waiting: time from the
first recorded need to the settled release, including time parked; time
waiting for the owner, where the record shows the cause; his interventions by
cause; emergency sessions; supported regressions that escaped; lines of source
and bytes of role text. The planner reports what is still unknown and puts
keeping, amending or removing the change to him with the measured cost and
gain.

**From the merge:** a pass does not close with its own subject deferred, and
the refuter is asked whether it did.

## 6. How each part is reversed

| Part | Reversal |
| --- | --- |
| A records move | A reviewed delivery restores the earlier writer and its reader together for new work. Records already accepted keep the version they were filed under, and their reader stays |
| The criterion form and the grounds for return | Revert sections 2 and 3 of this page and the sentence on supported input in the order template. Orders already filed keep the text they were judged with |
| The count and the hold | An owner sets the stop's level, which changes what later judgments do. An order already held is released by his recorded ceiling. A reviewed delivery may remove the enforcement, and it keeps the reader for every failure, hold and release already recorded |
| The sequence and the standings | Revert the commit |
| A parked order | He retires it: a pass moves its file to `docs/retired/` with its bytes intact and he merges that. Moving the file back and restoring its line reverses it |
| What was decided and not filed | He says to file it. A pass then files it: the criteria review reads it first, as section 2 has it, and the blocks recorded at its head are answered. The drafts are in [the pass's archive](../planning/passes/archive/data-is-the-record-2026-11-25/) |
| The direction offered for WO-288 | Nothing is left to reverse: the offer ended when WO-300 was released as v1.11.0 |
| A feature an order adds off by default (WO-290) | One line of `dotln.config.json` |
