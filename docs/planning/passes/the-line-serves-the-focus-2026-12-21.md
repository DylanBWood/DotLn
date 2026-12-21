# The line serves the focus — 2026-12-21

## Answer

- The operator asked why an executor said WO-355 promises more than its
  evidence supports. The executor was right, and said so because he asked:
  its check passes a comment that says nothing.
- The cause is the one in the page he sent. The pass of 2026-12-15 filed all
  7 things he had named, by its procedure, while its own reading said the
  standard was not shown to hide a writer.
- WO-355, WO-359 and WO-288 are withdrawn, 6 orders are parked and none is
  filed. The line is 8 orders that each name who it is for and what it
  removes. The code convention stays, with no check.
- The sequence now shows where the focus stands in 7 rows. Nothing exists
  for planning real work for several users, or for tests and consumer
  documentation of the application.
- This pass moves no row of the focus. It clears the line in front of the
  several-users design, which is his to open and comes before every order
  in the line.
- He asked whether roles care. They work to the order's text: no form asks
  a role's judgment of its order, and the judgment was there when he asked
  WO-355's executor.
- A pass now starts from the product and weighs a request before it files.
  A replay shows no effect of that text: asked who each candidate is for,
  4 of 4 workers declined the rewrite on either text.
- He asked whether the RxJS was correct. It had not been run. Run, its
  feedback loop failed and 4 claims about the kit were wrong. The corrected
  drawing passes 9 checks, and nothing will run it.
- The shape was weighed after he asked. A judgment line in each report is
  declined on a test: 2 blind readers would have stopped the rewrite and
  not the check, and doubted 5 and 4 of 6 orders.
- WO-357 and WO-356 stay on his word, for planning on Codex. The plan asks
  one act of him, the merge, which drops WO-355's build of 19:07Z. A block
  still reaches an instance only by his hand.

## Readings

The operator's words are in five ignored captures, SHA-256
`dffe953f5f8a69281d06a4d4d7f183c4ddcd5ca406f11a9ebe1c54e27990882a` (the
dispatch and 13 messages),
`c87c9b96546bc016f5fc224af0a468bec293b532b267bb742eb3764914f36d7a` (1 message
and 1 image),
`57ca543dc2c12a71cc067cc3e1a07916bbefa22785e5ab5cdff017b917d56460` (4
messages on whether a role cares),
`49cf982df33617443ff59cd4817408ada08aba5bfef5fec468a2ccc16fe6abe9` (4
messages on the drawing in RxJS) and
`c01a634f44450a310c52ce34a45c6594119137626e7e3d964be1957d745d1317` (4
messages on what the pass changes and on steps left to him). The executor's reply that the dispatch
pasted is kept whole in the ignored planning lane, SHA-256
`0422b91e8806a87e77376489b0bc6890389cfcae6aa8f1f7611804817fe340d4`.

### Why the executor said it

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| When the judgment was written | The record of WO-355's session on Codex, on this machine | 16:00:36Z, after the operator questioned the order at 15:59:52Z, 16:00:15Z and 16:00:26Z | Read the session's messages by time |
| The size of the build | The same session at 16:15:16Z | 747 added production lines, against the order's estimate of 190 to 250 | Read the message, and the order's _Cost_ |
| What its reviews found | The same session | 4 reviews returned 33 reports with 19 distinct findings | Read the message |
| What the refutation said of the order | [Receipt 078](../refutations/2026-12-15-planning-e353a4bd21c35d57-078.md) | It names no critical-path gate, the cost of doing nothing is unknown and the removal balance is not shown. It passed with no hold | Read the receipt's rows for WO-355 |
| What the filing pass said of its own evidence | [The pass of 2026-12-15](every-document-says-what-it-holds-2026-12-15.md#readings) | It is not shown that code written under the standard hides its author | Read its _Readings_ |

### How the line stood, and what it showed of progress

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| Open orders in the line | `git show main:docs/planning/sequence.md`, less the 3 closed since | 15, with the comment check first | Read the marked list |
| Orders that name the critical path or the Teammate-ready rung | The 28 orders numbered 300 and up | 0 | `grep -l -i -E 'critical[- ]path\|teammate-ready' docs/work-orders/WO-3[0-9][0-9]-*.md` |
| The same orders by their `Track` field | The same 28 | 20 `delivery`, the comment check among them, and 8 `machinery` | `grep -h -o -E '^\*\*Track:\*\* *[a-z-]+'` over the same files |
| Release tags | `git tag --list 'v*'` since 2026-10-21 | 67, from v0.89.0 to v1.18.0. Each is an order's release | Count the tags by date |
| Order files first added | `git log --diff-filter=A --since=2026-10-21` over `docs/work-orders/WO-*.md` | 104 | Run the command |
| Rungs of the roadmap without a version | [Product 06](../../product/06-roadmap.md) | 5, each headed as pending | `grep -c -i 'Application version pending'` |
| What the focus has | [Where the focus stands](../sequence.md#where-the-focus-stands) | 7 rows: 5 have a release and a guide section, 2 have nothing, and what is missing is unknown in 3 | Read the table |

### What an order costs

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| Hours from activation to the passing final review | The first and last event of `docs/control/orders/WO-NNN.jsonl` | WO-344: 92.0, with 6 verifications and 5 repairs. WO-353: 15.2, with 1. WO-354: 34.2, with 3 and 2 repairs | Subtract the two `recordedAt` values |
| A complete gate | `npm run plan -- conditions`, the thirty-day median | 3,823.776 s, which is 1 h 4 min, against a threshold of 360 s | Run the command |
| Complete gate runs for each order | The gate record at the main checkout, whose first row is of 2026-11-29, and the orders with a final review since | 79 runs, 65 h 8 min in all, for 21 orders: 3.8 each. The guide asks for 1, at final review | Count the rows of `readGateChecks` whose selection is `plain` or `review` |
| What returned WO-354 | Its [first](../../verifications/WO-354/VER-001.json) and [second](../../verifications/WO-354/VER-002.json) verification | 5 blocking findings. 2 rest on an instance that moved a folder of the kit, 2 on a text that a publish refuses, and 1 on a record judged again after a later change | Read `findings` in each record |
| The operator's messages to working sessions | `npm run plan -- failures --export`, since 2026-12-18 | 61: 38 in WO-354, 4 in WO-344, 4 in WO-353 and 15 in planning sessions | Read `interventions` |

### Codex as a planner

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| The last planning pass on Codex that the record names | [The pass of 2026-12-15](every-document-says-what-it-holds-2026-12-15.md#where-the-evidence-qualifies-the-complaint) | 2026-10-30: 4 orders of 954 to 1,780 words that name 6 to 12 files and no line. Claude's 3 have 2,807 to 4,400 words, 19 to 21 files and 6 lines | Read it |
| Codex with a fixed brief and a fixed form | The same reading | 2 reviews of 13 minutes that name 89 and 102 files read. Their 30 findings all held | Read it |
| Planning dispatches on Codex in December | The Codex session files of December on this machine, searched for a message that opens with `planning:` | 0. The same search finds `resume: next` in WO-355's session | Run the search with both phrases |
| What a Codex planner is given today | [The page of forms](../../product/15-what-each-document-says.md) at v1.17.0 | The form of an order and of a pass document, filled by hand. No command hands it the form or looks up an anchor | Read the page's first table |

No planning pass has run on Codex since the page of forms took force, so how
far the page alone carries one is unknown.

### Where the pass disagrees, and what the lenses show

| What was asked | What the lens shows | What the pass does |
| --- | --- | --- |
| Fix the planner | Naive interventionism and shifting the burden: a check on planners would be the same answer once more | It replaces 1 sentence and adds 3 steps to product 07, and a replay shows no effect of that text. It adds no command, check, stop or order |
| Fixes for a planning pass on Codex | Rule beating: a form can be filled thinly. Seeking the wrong goal: an anchor shows where a claim comes from and not whether the order is worth filing | WO-357 returns to the line, with the doubt of 2 blind readers beside it: no check refuses an order filed without its record. The pass does not claim that a form makes a pass good |
| No one can tell which model did the work (2026-12-15) | Seeking the wrong goal: a check that hides a writer measures a proxy for work that serves its reader | The convention stays for what helps a maintainer. The check and the rewrite go |
| What care looks like, drawn in RxJS | Naive interventionism: the session's first drawing proposed parts that nobody had run or weighed | 2 tests ran. 2 of its 4 parts exist, 1 costs nothing and stays, and the judgment line is declined |
| Withdraw WO-355 and park the 12 lines behind it, which this session proposed | The session's own proposal, read against each order | 4 of the 12 stay, since they fix what an instance meets, and 2 return on his word about Codex |
| Orders that take 92 hours, a gate of 1 h 4 min and sessions that stop to ask | Drift to low performance: each has been met by one more mechanism and then accepted | Each is named in _Declined_ with what reopens it. WO-346 and WO-345 lead the line |

### What a role is asked for

The operator asked whether the kit's roles care about the result they
produce or work to pass its checks, and where care comes from.

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| Duties that concern what a user or a reader meets | The 28 duties of the 4 roles on [the page of forms](../../product/15-what-each-document-says.md#duties) | 3: the verifier's seventh, and the final reviewer's third and fifth. None asks whether the result does what the order was for | Read _Duties_ |
| Parts of a report that ask for the role's own judgment of its order | The forms of the handoff, the verification and the final review on the same page | 0 | Read the 2 tables |
| What the role text says of an order a phase doubts | `packages/skeleton/src/loadouts/contributor.ts:210` | Each phase records its decisions, and does not ask the operator to arbitrate implementation or change criteria | Read the line |
| Decisions of WO-355's executor that doubt the order | The 16 headed decisions in its worktree, searched for the words of its judgment | 0. The judgment came 44 seconds after the operator first asked | Search `decisions.md` there |

The roles work to the order's text, as they are told to. The judgment the
operator wanted was in the executor all along, and nothing in the kit asked
for it.

### What the changed text does to a planner's choice

This pass changed the planner's text, and a replay tested whether that
changes what a planner files. 4 fresh workers each read 3 files and nothing
else: the planner's contract, the operator's messages of 2026-12-15 and the
evidence that pass wrote. 2 read the contract as it stands on `main`, and 2
as this branch has it. Each decided on the 7 candidates that pass filed as
WO-353 to WO-359.

| Contract | Filed | Deferred | Declined | The code check | The comment rewrite | First in line |
| --- | --- | --- | --- | --- | --- | --- |
| `main`, first worker | 4: the publish command, the pull request, the phase reports and the completion command | 2 | 1 | Deferred | Declined | The publish command |
| `main`, second worker | The same 4 | 2 | 1 | Deferred | Declined | The publish command |
| This branch, first worker | 5: those 4 and the code check, to refuse in core alone and to stand last | 1 | 1 | Filed, amended | Declined | The publish command |
| This branch, second worker | 3: the publish command, the pull request and the completion command | 3 | 1 | Deferred | Declined | The publish command |

| What was counted | Result |
| --- | --- |
| Workers that filed the code check | 0 of 2 on `main`'s text, and 1 of 2 on this branch's |
| Workers that filed the comment rewrite | 0 of 4 |
| What the pass of 2026-12-15 did with the same 7 | It filed all 7, and [its own reading](every-document-says-what-it-holds-2026-12-15.md#a-blind-reader) says the standard is not shown to hide a writer |
| Time and tokens | Between 3 min 49 s and 5 min 34 s for each worker, and 355,103 tokens together |

The changed text is not shown to change a planner's choice. Both workers on
`main`'s text deferred the check and declined the rewrite, and the one
worker that filed the check read this branch's text. The replay could not
have told the 2 texts apart in any case: the reply asked of both arms had a
field for who meets each candidate and a field for what it removes, and
those are the questions the new text adds.

What it shows is where the choice came from. Asked for those 2 answers and
a decision on every candidate, 4 of 4 workers declined the rewrite and 3 of
4 deferred the check, from the operator's own words and that pass's own
evidence. So the 2 filings did not come from the role text, and the
sentences this pass wrote are not shown to prevent the next one. What the
replay supports is smaller: the 2 columns that the line's table now has in
[the sequence](../sequence.md#the-orders-one-at-a-time).

The workers ran as `dotln-worker`, which the worker table gives as Claude
Opus 5.5 at `xhigh`. The journal records no model for a worker. The 3
files, the task and each worker's record are kept in `replay/` in the
folder that _Validation and cost_ names.

### Whether a role's judgment of its order tells a bad order from a good one

One part of the shape below would need building: a role's judgment of its
order, written before it builds, with a reader. A probe tested whether that
judgment tells its reader what he needs. 2 fresh workers each read 6 filed
orders and nothing else, in opposite orders, as an executor about to start.
Neither was told what became of any order.

| Order | What became of it | First reader | Second reader |
| --- | --- | --- | --- |
| WO-346 | First in the line, not started | Sound. Build as written | Sound. Build as written |
| WO-353 | Released after 15 h 12 min, 1 verification and no repair | A doubt. Build, and state it | A doubt. Build, and state it |
| WO-354 | Released after 34 h 12 min, 3 verifications and 2 repairs | A doubt. Build, and state it | A gap named. Build as written |
| WO-355 | Withdrawn by this pass. Its executor, asked, judged that it promises more than its evidence supports | A doubt. Build, and state it | A doubt. Build, and state it |
| WO-357 | Third in the line, not started | A doubt. Build, and state it | A doubt. Build, and state it |
| WO-359 | Withdrawn by this pass | Do not build as written | Do not build as written |

| What was counted | Result |
| --- | --- |
| Orders on which the 2 readers chose the same act | 5 of 6. They differ on WO-354 |
| Orders a reader doubted or refused | 5 of 6 and 4 of 6 |
| The order each doubted most, and least | WO-359 and WO-346, for both |
| Readers that set WO-355 apart from WO-353 | 0 of 2 |
| Time and tokens | 3 min 39 s and 4 min 35 s, and 204,664 tokens together |

A judgment written at the first read would have named the rewrite as one
not to build, and it would not have named the check. Both
readers saw that the check's promise rests on a trial not yet run, which is
what its executor said when asked, and both would have built it, as they
would WO-353. A reader of such a line would also meet a doubt on most
orders and have to sort them.

The 2 probes answer different questions. A planner asked who a candidate is
for and what it removes weighs whether it is worth the platform's time, and
3 of 4 set the check aside. An executor reads whether an order's criteria
show its objective, and that does not say whether the objective matters.

Both readers gave WO-357 one doubt: no check refuses an order filed without
its record, so a planner can still write a thin order by hand. The sequence
says so beside the order. Both found WO-346, first in the line, sound as
written. The orders read are the files in `docs/work-orders/`, and each
reader's record is kept in `order-judgment/` in the same folder.

### The shape, in RxJS

The operator asked what care looks like and whether RxJS can express it. A
first drawing stood here that had not been run and that proposed a shape
without weighing it. He then asked whether it was correct, how it was
validated, what it would cost and set going, and what would be done with
it. This is the drawing after it was run.

| What was checked in the first drawing | Result |
| --- | --- |
| Its first 2 blocks, run with the smallest bodies for the names they left out | Ran as described |
| Its third block, in which a judgment fed back changes what is chosen next | Failed in both orders of subscription: the rewrite was built either way. A second subscriber after the stream completes starts the work again, and feeding a subject completes it |
| Its claim that every input becomes an order | Wrong. `main`'s step 3 allows an order only on a direction or a condition that occurred, and the pass of 2026-12-15 declined 9 things |
| Its claim that a build which fails its gates is dropped | Wrong. A build repeats until it passes or a third failed judgment holds it, and WO-344 went on to 6 verifications as its owner raised that ceiling 3 times |
| Its claim that the purpose does not reach the worker | Wrong. An order's form has an objective, and WO-355 states one |
| Its claim that nothing holds what was learned | Wrong. Each pass reads and rewrites the intent page and the sequence. What reaches them from use is the stops an instance's owner pastes |

```ts
import { EMPTY, Observable, concat, defer, expand, last, map, of, takeUntil, tap } from 'rxjs';

export type Source = 'operator' | 'condition' | 'reading';
export type Decision = 'file' | 'defer' | 'decline';
export interface Candidate { id: string; from: Source; meets: string | null; removes: string | null }
export interface Weighed { candidate: Candidate; decision: Decision }
export interface Order { id: string; objective: string; roundsToPass: number }
export interface Result { order: string; round: number; pass: boolean }
export interface Judgment { order: string; sound: boolean; why: string }
export type PhaseEvent = ({ kind: 'judgment' } & Judgment) | ({ kind: 'result' } & Result);

// Selection is one pipeline. What differs is the rule it is given.
export const select = (rule: (candidate: Candidate) => Decision) => (candidate$: Observable<Candidate>) =>
  candidate$.pipe(map((candidate): Weighed => ({ candidate, decision: rule(candidate) })));

// What the pass of 2026-12-15 did. The rule on main allowed an order only on a direction of the
// operator or a condition that occurred, and that pass filed each candidate the rule allowed.
export const bySource = (candidate: Candidate): Decision => (candidate.from === 'reading' ? 'decline' : 'file');

// The rule the replay's reply form asked for: who meets it, and what it removes.
export const byWorth = (candidate: Candidate): Decision =>
  candidate.meets && candidate.removes ? 'file' : candidate.meets ? 'defer' : 'decline';

// A build repeats until its gates pass. In the kit a third failed judgment holds it, and it goes
// on only as its owner lets it. The loop reads criteria and never the objective.
export const build = (order: Order): Observable<Result> =>
  of<Result>({ order: order.id, round: 1, pass: order.roundsToPass <= 1 }).pipe(
    expand((result) =>
      result.pass ? EMPTY : of<Result>({ order: result.order, round: result.round + 1, pass: result.round + 1 >= order.roundsToPass }),
    ),
    last(),
  );

// A role's judgment of its order is computed only when something subscribes.
export const judgmentOf = (order: Order, judge: (order: Order) => Judgment): Observable<Judgment> =>
  defer(() => of(judge(order)));

// A sentence that tells a role to care passes every value through unchanged.
export const reminded = <T>(source$: Observable<T>, remind: (text: string) => void): Observable<T> =>
  source$.pipe(tap(() => remind('care for your work')));

// The wire that was tested and declined: the judgment is the phase's first value. A stop given
// while it is delivered ends the phase there; a stop that comes later finds the build under way.
export const phase = (
  order: Order,
  judge: (order: Order) => Judgment,
  work: (order: Order) => Observable<Result>,
  stop$: Observable<unknown>,
): Observable<PhaseEvent> =>
  concat(
    judgmentOf(order, judge).pipe(map((judgment): PhaseEvent => ({ kind: 'judgment', ...judgment }))),
    defer(() => work(order)).pipe(map((result): PhaseEvent => ({ kind: 'result', ...result }))),
  ).pipe(takeUntil(stop$));
```

| Check | What it ties the drawing to |
| --- | --- |
| The choice of 2026-12-15 files all 7 | That pass filed WO-353 to WO-359. Each names his dispatch or message as its nomination, which the rule on `main` allowed and did not require |
| The rule the replay asked for files 4, defers 2 and declines the rewrite | What 3 or 4 of the 4 replay workers did with each candidate |
| That rule files the check once its 2 fields hold the words the pass of 2026-12-15 wrote | It reads whether the fields are filled and not whether they are true |
| A build ends when its gates pass, and the judgment is never computed | WO-353, WO-354 and WO-344 took 1, 3 and 6 verifications, the last on its owner's word, and none of WO-355's 16 decisions doubts the order |
| A reminder to care changes no value | The replay found no effect of the changed text |
| The judgment arrives before the build starts, and the work goes on | A judgment is a statement and adds no stop |
| A stop given as the judgment is delivered ends the phase before a line is built | The stop is one the operator already has |
| A stop that comes later finds the build already run | His stop reaches a session through the host, after the judgment is written |
| Every value completes | The checks see every value |

All 9 pass on RxJS 7.8.2 and Node 26.9.0, and the module type-checks under
`tsc` 7.0.2 with `--strict`. The 2 selection checks take the replay
workers' own answers as their input. They show that the drawing agrees with
the 2 records, and not that it predicts a third. To run it again, copy
`rx/` from the kept folder, run `npm install rxjs` in the copy, and then
`node --test shape.test.ts`.

Nothing runs the drawing, and nothing will. No package of the kit names
RxJS and no source file imports it. The kit's streams are its append-only
logs, and each subscription drawn here is, in the kit, a command that reads
a record when a phase or a pass starts. As the kit's own machinery it would
need a process that outlives a session, and
[the architecture](../../product/03-architecture.md#the-agentic-communication-core)
adds no resident coordinator. It stays in this record as a drawing, and no
standing page takes it.

### What each part of the shape would cost

| Part of the shape | In the kit today | What it takes | For it | Against it | What it sets going |
| --- | --- | --- | --- | --- | --- |
| Each candidate carries who it is for, what they get or what it removes, and a decision | A pass writes a row for each order it files and for each thing it declines | Nothing more: 2 columns in the line's table, which this pass wrote | 4 of 4 replay workers declined the rewrite, and 3 of 4 deferred the check | It reads whether the columns are filled. 1 of 4 workers filled them and filed the check, and the pass of 2026-12-15 filled its own with a phrase | Each later pass fills 2 cells for an order it adds. A stop is easier to name than something new, so the columns take either |
| The objective reaches the worker | It does: an order's form has it | Nothing | It is there | Nothing | Nothing |
| A role's judgment of its order, written first, with a reader | No form asks for it. An executor may record a criterion unmet in 5 classes, and none is a criterion that passes without the objective | A part added to 3 report forms on the operator's word, and 1 order. The last 3 orders took 15 h 12 min, 34 h 12 min and 92 h from activation to a passing final review | It would have named the rewrite at its first read, and the judgment costs nothing to make. A stop then reaches a build already under way | It would not have stopped the check, and its reader meets a doubt on 4 or 5 of 6 orders. On 2026-12-15 a part of the pass and 21 known issues of the refuter stated doubts, and all 7 orders were filed | A part on every report of both hosts in both instances. A line that a role is read by is written to be read: the comment convention drew a check, and the check drew a rewrite |
| What is met in use reaches the next choice | For stops alone, as the entries an instance's owner pastes. Core cannot read the work instance | A question in each instance's block, which this pass wrote | It is the one route there is | Each answer costs the operator a paste, and he is the constraint | Nothing new |
| RxJS as the kit's own machinery | Not in the kit | A dependency in every instance, and a process that outlives a session | The notation fits the logs the kit keeps | A command that reads a log at a known moment does the same with no process | Every instance takes the dependency, and both hosts must run it |

This pass builds none of it. It keeps the 2 columns and the question in
each block, which cost nothing to keep, and it declines the judgment line
on the probe's result (_Declined_). The drawing's use was to find that out.

### Why this session stopped and asked

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| Turns this session ended before it opened the pass | The session's journal | 2, at 16:10:39Z and 16:11:45Z. Each ended on a question about the withdrawal, and the hook recorded `dispatchUnfinished: false` | Read the Stop rows whose `finished` is true |
| The same count in the pass before | [Its reading](orders-return-on-what-a-writer-wrote-2026-12-18.md#why-this-session-stopped-and-asked) | 2. One ended on a recommendation that needed an act of the owner's alone, and one on a question | Read it |

Both sessions stopped at an act they read as the owner's alone. Product 14 §4
has a merge put a plan in force, and product 07 now tells a pass to record
such an act in its plan.

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| Questions the operator asked before this session weighed its own drawing | His messages from 17:11Z to 17:12Z | 4: what it is for, whether it is correct, what it costs and sets going, and why he had to ask | Read the fourth capture |
| Steps this session left to him once the receipt was filed | Its answer to his message of 18:48Z | 3: stopping a session on Codex, making a withdrawal a second time should the branch be deleted, and giving his word ahead of the pull request | Read the fifth capture |

The session put a drawing into this part, whose form asks how each
measurement is counted again, with no run behind it, and it proposed a
shape it had not weighed. It did both after he asked, as WO-355's executor
gave its judgment after he asked.

### What a withdrawn order leaves

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| The orders this plan withdraws | The 3 control logs this branch adds | WO-355 and WO-359 as abandoned, and WO-288 as superseded. Each withdrawal is the order's first event on `main` | Read `docs/control/orders/WO-NNN.jsonl` |
| What a withdrawal asks of the operator | `scripts/resume.mjs:3478` and `:502` | Nothing. The phase is terminal, and its one legal action is the activation of a changed revision | Read both lines |
| Days WO-288 stood in the list after a pass decided it | From the pass of 2026-12-13 to this one | 8. That pass named the withdrawal as the operator's one act, and no session made it | Read [its section](standard-pass-instance-returns-2026-12-13.md#wo-288) |
| What the 2 started orders leave on disk | `du -sh`, `git status --short` and the intake folder of each worktree | WO-288: 6.3 GB, 423 changed paths, 24 intake entries and 364 files of journals. WO-355: 1.0 GB, 65 changed paths and 3 intake entries | Run them in each worktree |
| What WO-355's worktree holds | Its own log and `git status --short` at 19:26Z | 2 events: the activation at 15:31Z and its executor's handoff at 19:07Z, kept at checkpoint 3. 65 changed paths, unverified, and no process at work there | Read `docs/control/orders/WO-355.jsonl` in that worktree |
| What a session in that worktree reads after the merge | `scripts/resume.mjs:2195` | Its own log, which reads ready for verification. A withdrawal recorded on `main` does not reach a worktree | Read the line |
| The kit's route to remove such a worktree | `scripts/worktree.mjs:2113` | None. `worktree finish` keeps a worktree's intake and journals, and it takes a closed order alone | Read the line |
| Sentences of role text that hand the operator a command | The 7 role texts under `.claude/skills` | 23, each a fallback for a host that refuses the session | Search each `SKILL.md` for a command given or handed to the operator |

A withdrawal costs the operator nothing beyond the merge. WO-288 stayed in
the list because a pass read an act that is his alone as an act he must
type. The sequence, product 14 and product 07 now say that such an act is
his decision, and that a session or a plan carries it out.

The 2 worktrees stay on disk. Removing one by hand would lose the intake and
the journals it alone holds, so no session does.

The merge drops a finished build. WO-355's executor on Codex handed off at
19:07Z, 2 h 41 min after this plan withdrew the order at 16:26Z. The check it
built is the one its executor judged, so the reason for the withdrawal
stands. After the merge that worktree still reads as ready for verification,
and a session dispatched there would verify a withdrawn order. One missing
route would end both, and it is declined below with what reopens it.

### What the plan still leaves to his hand

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| Acts the plan asks of the operator | [Product 14 §4](../../product/14-how-work-runs.md#4-how-the-queue-runs) and this plan | 1: the merge, which is his decision | Read the section |
| Steps by hand that a form still gives him | [The form of this document](../../product/15-what-each-document-says.md) and [the kit guide](../../KIT.md#what-core-should-hear) | 1: a block for an instance reaches it only when he carries it there. This pass wrote 2 | Read the form's row for _Answers for the instances_ |
| Routes by which a core session could deliver a block | The planner's 4 outside-write grants, in its role text | None. No grant names an instance, a release writes to the starter alone, and the work instance is on another machine | Read `.claude/skills/dotln-planner/SKILL.md:60` |

No part of this plan waits on a block: each says in its second line that
nothing in it stops an instance's next order. The pass found no route it
could build in documents, and it declines one below.

### What the copy screen refused

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| Lines the document check's copy screen refused in this pass | The 3 failing runs of that check | 3, and none held the operator's words. A heading and a table cell each matched a summary this session wrote into a capture. A refuter's statement named the kit's 5 traps in the cost table's order | Read the 2 rows on that check under _Validation and cost_ |
| Where else the refuter's 16 words stand | The 851 text files the screen reads under the intake root | In 3 register files that a research run of 2026-10-22 wrote there. The screen reads every file under that root as his words | Compare the first statement with each file at a window of 12 words |
| What the screen lets through | `scripts/lib/verbatim-screen.mjs:346` | A run the repository already held at the base. The base holds the 5 names with other fields between them | Read the comment above `baseRuns` |
| What the third refusal cost | The 3 commits on receipt 081 | One re-task of the refuter, 23 s, and a receipt filed twice. 8 min from the refusal to the second filing | Run `git log --format='%h %s'` on the receipt's path |

No list flagged those words: the local terms list matched no line of this
branch. The screen is the one WO-259 built for his rule that no message of
his is saved in committed text. It cannot tell a session's text under the
intake root from his, and the pass declines a change to it below.

### What the kit's own readings showed at the start

| Reading | Result | What this pass does with it |
| --- | --- | --- |
| `npm run plan -- failures` | The page command refused, since one item is larger than its page. `--export` wrote 16 rows since 2026-12-18: 2 failed verifications, 3 repairs, 2 sets of review findings, 4 corrections, 3 off-ramps and 2 amendments | Nothing is filed. The 3 orders they belong to are closed, and 2 of the off-ramps are this pass's withdrawals |
| `npm run plan -- conditions` | 2 hold: a complete gate's median, and 4 release tags absent from the generated table. 7 could not be measured | WO-346 leads the line. The index, run here, regenerated the table |
| `npm run plan -- followups` | 443 pending of 2,057. 2 name a withdrawn order, and the condition of 1 occurred | The 3 are disposed again. The other 440 were not read |
| `npm run plan -- documents` | 391 standing documents, 357 that no observed session read in 5 releases, and no red tag | Nothing |

### What the criteria review found

One reviewer on Codex (`gpt-6.2-sol` at `max`) read this pass's first
commit against `main` with the 4 captures, for 15 min and 3,693,795
tokens. It returned 10 findings, 3 of them blocking, and said of each of 13
items of the operator's messages whether the pass acted on it: 9 acted on
and 4 reviewed. Each finding was checked here before any text changed. The
session edited 4 cells of this document while the review ran, and the review
judged the commit.

| Finding | What the pass checked | What changed |
| --- | --- | --- |
| 1, blocking. The guide's edit broke an export test on a link to a moved record | The test failed here before the repair and passes after it | The guide keeps the old link, as on `main` |
| 2, blocking. A new starter cannot follow the reads the guide now asks of a planner | `scripts/launchpad.mjs:931` rewrites a link only where it is marked, and a starter's sequence is seeded with one order | 7 links are marked as core's. An instance reads its initiative's layout or its owner's dispatch. A fixture that follows links is WO-350's work |
| 3, blocking. The generated index listed 25 orders alike, and the 8 of the line could not be told | The index printed 25 rows as queued | Each of the 17 entries outside the line opens with its standing. The index still ends each row with its own word, queued |
| 4. A stop that comes after the judgment finds the build under way | A ninth check shows it | The drawing's claim is narrowed, and its weighing says so |
| 5. `bySource` is the choice of 2026-12-15 and not the rule on `main` | Both replay workers on `main`'s text deferred the check and declined the rewrite | Relabelled |
| 6. A build does not repeat on every failure | WO-344's log has 3 acceptances of a higher ceiling on failed judgments, at 4, 5 and 6 | The drawing and 2 rows say that a third failed judgment holds a build |
| 7. The condition that reopens the declined judgment line was already met | Both readers did set the withdrawn rewrite apart from a released order | It now names an order whose check cannot show its promise, here, in the map and in the register |
| 8. Not every phase runs a complete gate | The guide has one at final review, and the gate record has 3.8 for each order | 2 rows count complete runs, and the count is a reading above |
| 9. The readers agreed on 5 of 6 orders, and 11 of 12 was no count of agreement | The table's 6 rows | Corrected |
| 10. The ledger had the dispatch 40 ms late | The capture has `16:01:48.955Z` | Corrected |

## Earlier fixes

| Fix | What it changed | Whether it held |
| --- | --- | --- |
| The lenses of product 07 and the refuter's 4 questions for each order | Each order is asked which gate it unblocks and what doing nothing costs | Met its letter: receipt 078 says WO-355 names no gate, and passed it with no hold |
| The rule of 2026-09-27 that a pass files only for an occurred condition or an operator direction | A pass stopped inventing work | Broke: it made a direction enough to file, and the pass of 2026-12-15 filed 7 orders from one. Replaced here |
| The operator-intent page, 2026-11-25 | One page of what he wants, read before a directive is weighed | Read and not applied: it puts product ahead of machinery, and the line of 2026-12-15 opened with the comment check |
| The 8 lines the pass of 2026-12-13 named as the first to give way | A label on orders that block no instance | Changed nothing: all 8 stood in the line until this pass |
| The planner's duty 7 on the page of forms | A pass compares what it delivers with its dispatch | Held in form and asked nothing about an order's worth. Replaced here |
| WO-353, v1.17.0: the page of forms | Each document has a form, filled by hand | Held: the pass of 2026-12-18 and this one are written in it |
| WO-354, v1.18.0: the pull request and release notes rendered | The reviewer renders both from the record | Met no occasion: no order has reached a final review since its release |
| The sentence on supported input, 2026-12-18 | A case written by hand returns an order only where the order lists it | Held where it applied: none of WO-354's 5 blocking findings rests on a row written by hand |
| The release of WO-344's hold, 2026-12-18 | `resume: fix` in its worktree at a ceiling of 6 | Held: WO-344 closed at v1.16.0 |
| The roadmap rung renamed in WO-183 and WO-083, 2026-12-18 | Both name the rung v2.0.0 | Held: neither order has changed since |
| The pass of 2026-12-13 on WO-288 | It decided that the order is not continued, and named its withdrawal as the operator's one act | Was not done: the order stood in the list for 8 days, until he asked why. This pass withdraws it |

## Orders

| Order | What changes | Why it stands where it does |
| --- | --- | --- |
| WO-355 | Withdrawn as abandoned. Its file and its worktree stay, with the unverified build of 19:07Z | Its check judges the form of a comment and cannot show what the order promises |
| WO-359 | Withdrawn as abandoned | It would rewrite comments in code that no branch changes |
| WO-346 | First, from ninth | 21 orders made 79 complete gate runs since 2026-11-29, 65 h 8 min in all, and it takes about ten minutes off each run |
| WO-345 | Second, from eighth | A dispatch stopped for time it spent waiting cost the operator 2 interventions in 5 days |
| WO-357 | Third, from sixth | His word of 2026-12-21. It gives a planner the form and looks up each anchor. 2 blind readers doubt that a planner will use its record |
| WO-349 | Fourth | An instance's reviewer meets a publication refused over a gate run that its briefing did not list |
| WO-348 | Fifth | 18 sentences tell the sessions of both instances what a command or a guard does not do |
| WO-350 | Sixth | A reader in an instance meets 478 links that open nothing |
| WO-351 | Seventh | An instance's owner finds no upgrade note in the starter's release |
| WO-356 | Eighth, from fifth | The same form for each phase's report, for the Codex final reviewer he named on 2026-12-15 |
| WO-358 | Parked | 2 of 92 completion commands were refused for their actor, and the refusal prints the flags |
| WO-307 | Parked | It stops no instance, by the reading of 2026-12-13 |
| WO-347 | Parked | The instance's own route works: a restore on its owner's word |
| WO-352 | Parked | The export read what the page command refused, at the cost of one more command |
| WO-317 | Parked | No instance has reported one of those limits ending its work |
| WO-288 | Withdrawn as superseded | The pass of 2026-12-13 decided that it is not continued, and its parts shipped or stand in other orders. No session had made the withdrawal |
| WO-315 | Parked, from a trigger | Its trigger is on record with WO-288's withdrawal. It removes an option, a guide section and a sentence that no order uses, and none stops a session |

An old position counts the 18 lines of the list on `main`, 3 of which have
closed. The header of WO-356 and of WO-357 each names an order to follow.
The sequence places an order, and neither text is changed.

## Answers for the instances

Each block is whole, for its instance. A core session wrote it, and it is no
direction of the operator's. A block reaches an instance only when he
carries it there, and nothing in this plan waits on that.

### For the personal instance

```text
From core's planning pass of 2026-12-21, to the personal instance.
A core session wrote this. Nothing below blocks your next order.

IN PLACE OF the code rules of core's block of 2026-12-15, which stood
until the release that carries WO-355. That order is withdrawn and no
release carries it. From now on, in code you add:
- A comment is one sentence on one line. Write one at the top of a file
  and one above each exported declaration, starting with its verb.
  Elsewhere, and in a test file, write one only for what the code cannot
  show: a reason, or a fact from outside the code.
- A test title is one sentence of at most 12 words. A refusal's message
  starts with the thing that is wrong and has at most 20. A string that
  holds a value is one template literal.
- These are conventions for new lines. No check refuses on them, and no
  order rewrites existing code to meet them.

ALREADY ANSWERED by a release. Mark each answered once your kit is at or
past the version.
- 2026-12-14, the draft publish the host refused: v1.17.0. The parts of a
  pull request listed on 2026-12-15: v1.18.0, where the final review
  renders the pull request and the release notes.

STILL FILED IN CORE, in the order core runs them: WO-346, WO-345, WO-357,
WO-349, WO-348, WO-350, WO-351, WO-356.
- 2026-12-14, the refutation over a stale cost table: WO-357, now third.
  Until then run npm run meta -- --plan-cost after you commit the subject
  and before npm run plan -- refute.

PARKED IN CORE: WO-358, WO-307, WO-347, WO-352, WO-317. None of them
answered an entry of yours.

CORE ASKS YOU for one thing it cannot see. Write it as a new entry.
- Which folders of the kit you have moved from their defaults in
  dotln.config.json (the docs, control and product roots), or that you
  have moved none.
```

### For the work instance

```text
From core's planning pass of 2026-12-21, to the work instance.
A core session wrote this. Nothing below blocks your next order.
Entries are named by position in your FOR-CORE file, as on 2026-12-13.

IN PLACE OF the code rules of core's block of 2026-12-15, which stood
until the release that carries WO-355. That order is withdrawn and no
release carries it. From now on, in code you add:
- A comment is one sentence on one line. Write one at the top of a file
  and one above each exported declaration, starting with its verb.
  Elsewhere, and in a test file, write one only for what the code cannot
  show: a reason, or a fact from outside the code.
- A test title is one sentence of at most 12 words. A refusal's message
  starts with the thing that is wrong and has at most 20. A string that
  holds a value is one template literal.
- These are conventions for new lines. No check refuses on them, and no
  order rewrites existing code to meet them.

ALREADY ANSWERED by a release. Mark each answered once your kit is at or
past the version: 58 (the line a hook gives a session mid-turn), v1.16.0;
the printed publish, v1.17.0; the pull request and release notes rendered
by the final review, v1.18.0.

STILL FILED IN CORE, in the order core runs them: WO-346, WO-345, WO-357,
WO-349 (38, 40 and 60), WO-348 (the eighteen sentences), WO-350, WO-351
(23), WO-356.

NO LONGER IN CORE'S LINE. Your recorded route stands, and core takes each
up when you record that it stopped an order: 44 and 54 (a host's lane
capacity), where WO-347 is parked, and the rest of 17 (whether a passing
complete row stands), where WO-307 is parked.

CORE ASKS YOU for two things it cannot see. Write each as a new entry.
- For each of these that you have tried, what you did and what the kit
  lacked or made hard: studying the codebase and keeping what you learn,
  laying out an initiative of 4 to 16 weeks, a team sharing the instance,
  and tests and consumer documentation of the application.
- Which folders of the kit you have moved from their defaults in
  dotln.config.json (the docs, control and product roots), or that you
  have moved none.
```

## Declined

| What | Evidence | What reopens it |
| --- | --- | --- |
| A check that refuses on the code convention | Its executor showed that it passes a comment that says nothing, and the filing pass could not show that it hides a writer. 747 lines stood against an estimate of 190 to 250 | A final review records lines against the convention that the writer and the reviews passed, in 2 orders running |
| A rewrite of the existing comments | No branch changes that code, and the operator calls the work useless | He names a file whose comments mislead its reader |
| An order that sends a planner's unfinished turn back | Its condition of 2026-12-18 occurred: WO-344 is released. Both passes' early turn-ends asked for an act read as the owner's alone, and product 07 now has the plan carry it | A planning session ends a turn on a question after this merge |
| Work for the 2 rows of the focus that have nothing | The several-users design is his to open (2026-12-13). For tests and consumer documentation, no entry of an instance says what the kit lacks | He opens that pass, or the work instance answers the question in its block |
| New rungs for the roadmap, or a new critical-path plan | Product 06 heads 5 rungs as pending, and he brings their direction (2026-09-30). The focus table shows the state until then | The several-users pass files its work |
| A change to what the refuter is given as the critical path | `scripts/lib/plan-subject.mjs:1130` reads the plan of 2026-09-08, and a planning pass writes documents alone | A receipt after this merge judges an order of the line against a gate of that plan |
| A wider cut of the gate's time | A complete gate's thirty-day median is 1 h 4 min, and WO-346 takes about ten minutes of it | WO-346 is released, and the pass after it reads the median again |
| The removal of the settings that move a folder of the kit | 2 of the 5 findings that returned WO-354 rest on an instance that moved one, and a third such finding is a follow-up. Whether an instance has is unknown | Both instances answer the question in their blocks |
| A first line in each phase's report for the role's own judgment of its order | 2 blind readers of 6 orders would have stopped the rewrite and not the check, and doubted 5 and 4 of the 6. A form also grows on the operator's word | A probe in which that judgment sets apart an order whose check cannot show its promise, as WO-355's could not |
| A sentence in the role texts that tells a role to care | The operator calls it the naive approach. In the drawing it is a `tap`, and a replay found no effect of the planner's changed text | Never as prose alone |
| New placement lines in WO-356 and WO-357 | The sequence places an order. Their text is unchanged, so no judgment of either is reopened | A session or a check reads the line as a dependency |
| A meaning for the `Track` field | 20 of the 28 orders numbered 300 and up are labelled `delivery`. The line's table now says who meets each order | A pass again cannot tell product from machinery in the line |
| The other 440 pending rows of the register | The pass read 3: the 2 that name a withdrawn order and 1 whose condition occurred. A pass now reads the register as a check for stops | A row's condition names an order of the line or a row of the focus |
| A route by which `worktree finish` takes a withdrawn order | 2 worktrees stay on disk, 7.3 GB with 27 intake entries. The command takes a closed order alone. WO-355's still reads ready for verification, with a build handed off after the withdrawal | A third withdrawn order leaves a worktree, a session removes one by hand, or a session is dispatched in one |
| A change to the role texts that hand the operator a command | 23 sentences in 7 texts keep that fallback for a host's refusal. What a role does in its place is not designed, and role text is code | A session hands him a command after this merge |
| A route that carries core's answers to an instance | A block reaches an instance only by the operator's hand. No core session reaches an instance, and what an export may carry about an instance's entries is undecided | The several-users design decides how an instance hears from core, or an uncarried block leaves one on a withdrawn rule |
| A copy screen that tells a session's text under intake from the operator's | It refused 3 lines in this pass and none held his words: 2 matched this session's summaries, and 1 the kit's 5 trap names in a research run's files | A fourth refusal of text that is not his, or one that stops an instance's order |

## Red tags

<!-- dotln-red-tags:start -->

```json
{
  "after": "docs/planning/passes/orders-return-on-what-a-writer-wrote-2026-12-18.md",
  "tags": []
}
```

<!-- dotln-red-tags:end -->

## Rules recorded

<!-- dotln-rules-recorded:start -->

```json
[
  {
    "rule": "The planner answers the operator as his partner. It weighs each request, his own included, against the focus and the lenses of product 07, says where it disagrees and what it recommends instead, and files an order only where it would defend the order on those grounds. A request, a complaint and a reopening condition that has occurred are each a reason to weigh a candidate, and none is by itself a reason to file one.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T16:13:40.703Z"
    },
    "captureDigest": "sha256:02937818d0851438d69773c50853ada94f148ca1bbcf50cb06f0ccb3fcfdf163"
  },
  {
    "rule": "A pass starts from the product. It reads what this root's owner is after and how far it stands: in core, the focus, where the focus stands and what the operator is trying to achieve; in an instance, the layout of the initiative the pass serves or, where there is none, the owner's dispatch. It says in its answer what of it the pass moves, or that it moves nothing. The kit's own readings show what stops an instance, the operator or every order. They are a check for those stops and not the source of what the product needs next.",
    "document": "docs/product/07-execution-guide.md",
    "section": "Operator-opened planning pass",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T16:03:27.885Z"
    },
    "captureDigest": "sha256:779aecb369a962df5fc6ef2db9c61ece3cf6427a75f4e83ff25a646bb600f01e"
  },
  {
    "rule": "A pass weighs before it files. For each candidate it says what its owner gets that he lacks today or whose stop it removes, the least that would get that, and what the lenses show. The operator's own request is weighed the same way, and where the pass disagrees with it the pass says so in its answer, with what it recommends instead. A direction of his and a reopening condition that has occurred are reasons to weigh a candidate, and neither is by itself a reason to file one.",
    "document": "docs/product/07-execution-guide.md",
    "section": "Operator-opened planning pass",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T16:13:40.703Z"
    },
    "captureDigest": "sha256:02937818d0851438d69773c50853ada94f148ca1bbcf50cb06f0ccb3fcfdf163"
  },
  {
    "rule": "A pass acts on what it recommends in the same turn. Where the route runs through an act that is the operator's alone, such as the withdrawal of an order that has started, the pass records the act in its plan and says so in its answer. His merge puts the plan in force, and the pass ends no turn to ask for it.",
    "document": "docs/product/07-execution-guide.md",
    "section": "Operator-opened planning pass",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T16:11:54.608Z"
    },
    "captureDigest": "sha256:e9673524464390128c3b6c550a41c9c4e45b1db238a50df025135c2637a72e01"
  },
  {
    "rule": "The current outcome is the one this root's owner has recorded. In core it is the sequence's focus, and where the focus stands says what an instance has today and what is missing. An order is on the path when it moves that outcome or removes a stop that an instance, the operator or every order meets.",
    "document": "docs/product/07-execution-guide.md",
    "section": "Goal-aligned decisions",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T16:02:13.475Z"
    },
    "captureDigest": "sha256:1c661dc76abe932df965af15d62e019634388bb8519bd2182f2baecdeee3a5a6"
  },
  {
    "rule": "The code convention is followed by the writer in the lines an order adds or changes, and read by the reviewer against those lines. No check refuses on it, and no order rewrites existing code to meet it. Inside a function and in a test file, a comment stands only for what the code cannot show.",
    "document": "docs/product/15-what-each-document-says.md",
    "section": "Code",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T16:03:27.885Z"
    },
    "captureDigest": "sha256:779aecb369a962df5fc6ef2db9c61ece3cf6427a75f4e83ff25a646bb600f01e"
  },
  {
    "rule": "The planner's seventh duty: it weighed each request and each order filed against the focus and the lenses of product 07, said where the pass disagrees with what was asked, and compared what it delivers with its dispatch.",
    "document": "docs/product/15-what-each-document-says.md",
    "section": "Duties",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T16:13:40.703Z"
    },
    "captureDigest": "sha256:02937818d0851438d69773c50853ada94f148ca1bbcf50cb06f0ccb3fcfdf163"
  },
  {
    "rule": "Each order in the line names who it is for and what they get, or what it removes. An order that moves a row of the focus fills the same two columns.",
    "document": "docs/planning/sequence.md",
    "section": "The orders, one at a time",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T16:13:40.703Z"
    },
    "captureDigest": "sha256:02937818d0851438d69773c50853ada94f148ca1bbcf50cb06f0ccb3fcfdf163"
  },
  {
    "rule": "An entry of the marked list that is outside the line opens with its standing, so the generated index shows which orders are next.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T16:02:13.475Z"
    },
    "captureDigest": "sha256:1c661dc76abe932df965af15d62e019634388bb8519bd2182f2baecdeee3a5a6"
  },
  {
    "rule": "Nothing by hand. No role leaves the operator a step to do by hand: a command to type, a session to stop or an order to withdraw. What is his alone is his decision. A session carries it out on his recorded word, or a plan carries it to his merge. A pass that finds an order no longer continued withdraws it in its plan. One step by hand remains: a block for an instance reaches it only when he carries it there, and no plan waits on it.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T18:54:13.095Z"
    },
    "captureDigest": "sha256:39aeeb13b01d4394976fa28e982932912fec5db32703e8ee790903d144b0ad71"
  },
  {
    "rule": "Each act that is the operator's alone is his decision, and none is a step a role leaves him to do by hand. A session carries it out on his recorded word, or a plan carries it to his merge. A pass that decides a held order is not continued withdraws it in its plan. One carry is still his: a block for an instance reaches it only when he takes it there, and no plan waits on it.",
    "document": "docs/product/14-how-work-runs.md",
    "section": "4. How the queue runs",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T18:54:13.095Z"
    },
    "captureDigest": "sha256:39aeeb13b01d4394976fa28e982932912fec5db32703e8ee790903d144b0ad71"
  },
  {
    "rule": "A pass records in its plan the withdrawal of an order that an earlier pass decided not to continue. It ends no turn to ask for an act that is the operator's alone and leaves him no step to do by hand. No session removes by hand the worktree a withdrawn order leaves.",
    "document": "docs/product/07-execution-guide.md",
    "section": "Operator-opened planning pass",
    "message": {
      "sessionKey": "78550e40ef7f9d31c113de12edd829735b61c3182bbcb343f017add487758d12",
      "recordedAt": "2026-12-21T18:54:13.095Z"
    },
    "captureDigest": "sha256:39aeeb13b01d4394976fa28e982932912fec5db32703e8ee790903d144b0ad71"
  }
]
```

<!-- dotln-rules-recorded:end -->

## Duties

| The planner's duty | Done |
| --- | --- |
| 1. Each message of the operator's is answered | Done, late: 2 turns ended on a question, 4 questions came before the drawing was weighed, and 3 steps were left to him |
| 2. Each claim about the code has its line or output | Done: `plan-subject.mjs:1130`, and each count in _Readings_ names its command or record |
| 3. Each earlier fix has a verdict | Done, in _Earlier fixes_ |
| 4. Each failure, condition, follow-up and instance entry has a disposition | Done for 16 failure rows, 2 conditions, 3 register rows and the parked orders' entries. 440 rows are unread |
| 5. Each control that can run ran | None to run: the pass files no criterion |
| 6. The criteria review and the refutation | Done: 1 review on Codex, 10 findings, each answered. Receipts 080 and 081 are aligned with findings, with no hold |
| 7. Each request and each order is weighed, and the pass says where it disagrees | Done for the orders, in _Where the pass disagrees_. Late for its own drawing, after he asked |

## Validation and cost

| Check | Result |
| --- | --- |
| `npm run plan -- start`, the 3 withdrawals and `npm run work-orders -- index` | Exit 0 each. One withdrawal was refused once for its actor source, and passed on the retry |
| `npm run work-orders -- index --check` | Passes, with 2 criteria advisories: WO-244 criterion 3 and WO-317 criterion 2. Both orders are parked |
| `npm run plan -- followups --sync` and `--apply` | 7 batches of 11, 1, 1, 2, 2, 1 and 1 dispositions. The register prints 452 pending of 2,069 |
| `npm run publication:check` | Failed after each of 3 changes to the guide, on the lock of the software-engineer edition. Passes with the lock set |
| `npm run meta -- --plan-cost` | The sequence is 24,716 bytes against a ceiling of 8,192. It was 17,916 on `main`, and this pass added 6,800 |
| The drawing's checks | 9 of 9 pass, and the module type-checks. The first drawing passed 2 of 3, and its feedback failed in both subscription orders |
| The export test on a link to a moved record | Failed on this pass's first commit, as the review said. Passes after the repair |
| The criteria review on Codex | 10 findings, 3 of them blocking, each answered in _What the criteria review found_. 15 min and 3,693,795 tokens |
| The refutation, [receipt 080](../refutations/2026-12-21-planning-d2685acbf089312b-080.md) | Aligned with findings, and no hold. It judged WO-083 and WO-183, which the last pass changed after its receipt, and carried 23 verdicts. Its 10 known issues are on those 2 parked orders, for the pass that cuts either again. The first reads the goal standard this pass rewrote: WO-083 runs in the personal instance, and the focus is an instance on the work machine. 4 min 52 s and 133,847 tokens |
| The second refutation, [receipt 081](../refutations/2026-12-21-planning-14ce07bae2b638df-081.md), after WO-288's withdrawal | Aligned with findings, and no hold. No order's text had changed, so the refuter judged none: it read the 24 entries of the sequence and the cost table and answered aligned. 24 verdicts carried, with 23 known issues on 13 orders. 2 min 39 s and 102,471 tokens. The copy screen refused its statement, so the same worker restated it, changing no finding, and the receipt was taken back and filed again. Its 23 min count from the dispatch to that second filing |
| `node scripts/docs-check.mjs` | Refused 2 lines before the gate ran, both in _What the copy screen refused_: a table cell and the second refuter's statement. 0 failures after each repair |
| `npm run test:docs` | Failed once, at the documents check: a heading shared 14 words running with a summary sentence in a capture. Passed after the repair, 27 of 27 at `92980536e` and again at `e6d13df05`, and runs once more at this document's last commit before the publish |
| `node scripts/terms.mjs branch` | 0 lines to refuse and 0 in context, so 0 lines were read |
| Workers | 10 of 20: 4 for the replay, 2 for the order judgment, 1 criteria review on Codex, 2 refuters and 1 re-task of the second refuter. The replay took 355,103 tokens and the order judgment 204,664 |
| The kept folder | `docs/control/local/plan/planning-dispatch-2026-12-21-why-planning-files-orders-its-evidence-does-not-support/` holds the replay, the order judgment, the drawing and the 2 counting scripts: 20 files under `MANIFEST.sha256`, SHA-256 `6de3aa3dc71de15d75dea92e55e57ba65e4f72dd3d34a146fc13ec65c156799f` |
| Tokens and time | 101,638,271 tokens at 19:49Z: 99,174,131 of cached input, 1,640,144 of cache writes and 823,110 of output. 3 h 47 min from the dispatch. From `node scripts/harness.mjs usage`, scope dispatch. The cost in dollars is unknown, since the host gives no counter |
