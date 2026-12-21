# What the pass of 2026-12-21 tested and set aside

These parts stood in [the pass document](../../the-line-serves-the-focus-2026-12-21.md)
until its second half was written. They are kept whole, with the claims
corrected that the outside analysis showed to be too large. They describe the
first version of the pass, up to 19:54Z: its line, its blocks for the
instances and its _Declined_ rows have changed since.

`application-tests.mjs` beside this page is the run behind
[_Tests and consumer documentation_](../../the-line-serves-the-focus-2026-12-21.md#tests-and-consumer-documentation).
It writes small applications into a temporary folder of its own and removes
it.

## What the changed text does to a planner's choice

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
| What the pass of 2026-12-15 did with the same 7 | It filed all 7, and [its own reading](../../every-document-says-what-it-holds-2026-12-15.md#a-blind-reader) says the standard is not shown to hide a writer |
| Time and tokens | Between 3 min 49 s and 5 min 34 s for each worker, and 355,103 tokens together |

The replay cannot say whether the role text changes a choice, and it cannot
say whether the 2 questions do. Both arms were asked, in the form of the
reply, who meets each candidate and what it removes. Those are the questions
the new text adds, so no arm went without them. Its first reading here said
that the filings of 2026-12-15 did not come from the role text and that the
questions made the difference. Neither follows, and the outside analysis said
so. What is left is the table: 4 of 4 workers declined the rewrite and 3 of 4
deferred the check, on that pass's own evidence.

The workers ran as `dotln-worker`, which the worker table gives as Claude
Opus 5.5 at `xhigh`. The journal records no model for a worker. The 3
files, the task and each worker's record are kept in `replay/` in the
folder that the pass document names under _Validation and cost_.

## Whether a role's judgment of its order tells a bad order from a good one

One part of the shape below would need building: a role's judgment of its
order, written before it builds, with a reader. A probe tested whether that
judgment tells its reader what he needs. 2 fresh workers each read 6 filed
orders and nothing else, in opposite orders, as an executor about to start.
Neither was told what became of any order.

| Order | What became of it | First reader | Second reader |
| --- | --- | --- | --- |
| WO-346 | In the line, not started | Sound. Build as written | Sound. Build as written |
| WO-353 | Released after 15 h 12 min, 1 verification and no repair | A doubt. Build, and state it | A doubt. Build, and state it |
| WO-354 | Released after 34 h 12 min, 3 verifications and 2 repairs | A doubt. Build, and state it | A gap named. Build as written |
| WO-355 | Withdrawn by this pass. Its executor, asked, judged that it promises more than its evidence supports | A doubt. Build, and state it | A doubt. Build, and state it |
| WO-357 | Parked later in this pass, not started | A doubt. Build, and state it | A doubt. Build, and state it |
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

Both readers gave WO-357 one doubt: no check refuses an order filed without
its record, so a planner can still write a thin order by hand. Both found
WO-346 sound as written. The orders read are the files in `docs/work-orders/`, and each
reader's record is kept in `order-judgment/` in the same folder.

## The shape, in RxJS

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

The drawing's `build` assumes that its owner lets each held build go on. It
takes no such word as an input, so it does not show the hold.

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
[the architecture](../../../../product/03-architecture.md#the-agentic-communication-core)
adds no resident coordinator. It stays in this record as a drawing, and no
standing page takes it.

## What each part of the shape would cost

| Part of the shape | In the kit today | What it takes | For it | Against it | What it sets going |
| --- | --- | --- | --- | --- | --- |
| Each candidate carries who it is for, what they get or what it removes, and a decision | A pass writes a row for each order it files and for each thing it declines | Nothing more: 2 columns in the line's table, which this pass wrote | 4 of 4 replay workers declined the rewrite, and 3 of 4 deferred the check | It reads whether the columns are filled. 1 of 4 workers filled them and filed the check, and the pass of 2026-12-15 filled its own with a phrase | Each later pass fills 2 cells for an order it adds. A stop is easier to name than something new, so the columns take either |
| The objective reaches the worker | It does: an order's form has it | Nothing | It is there | Nothing | Nothing |
| A role's judgment of its order, written first, with a reader | No form asks for it. An executor may record a criterion unmet in 5 classes, and none is a criterion that passes without the objective | A part added to 3 report forms on the operator's word, and 1 order. The last 3 orders took 15 h 12 min, 34 h 12 min and 92 h from activation to a passing final review | It would have named the rewrite at its first read, and the judgment costs nothing to make. A stop then reaches a build already under way | It would not have stopped the check, and its reader meets a doubt on 4 or 5 of 6 orders. On 2026-12-15 a part of the pass and 21 known issues of the refuter stated doubts, and all 7 orders were filed | A part on every report of both hosts in both instances. A line that a role is read by is written to be read: the comment convention drew a check, and the check drew a rewrite |
| What is met in use reaches the next choice | For stops alone, as the entries an instance's owner pastes. Core cannot read the work instance | A question in each instance's block, which this pass wrote | It is the one route there is | Each answer costs the operator a paste, and he is the constraint | Nothing new |
| RxJS as the kit's own machinery | Not in the kit | A dependency in every instance, and a process that outlives a session | The notation fits the logs the kit keeps | A command that reads a log at a known moment does the same with no process | Every instance takes the dependency, and both hosts must run it |

This pass builds none of it. It keeps the 2 columns and the question in
each block, which cost nothing to keep, and it declines the judgment line
on the probe's result. The drawing's use was to find that out.

## Why this session stopped and asked

| What was counted | Over what | Result | How to count it again |
| --- | --- | --- | --- |
| Turns this session ended before it opened the pass | The session's journal | 2, at 16:10:39Z and 16:11:45Z. Each ended on a question about the withdrawal, and the hook recorded `dispatchUnfinished: false` | Read the Stop rows whose `finished` is true |
| The same count in the pass before | [Its reading](../../orders-return-on-what-a-writer-wrote-2026-12-18.md#why-this-session-stopped-and-asked) | 2. One ended on a recommendation that needed an act of the owner's alone, and one on a question | Read it |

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

## What the copy screen refused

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

## What the criteria review found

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
