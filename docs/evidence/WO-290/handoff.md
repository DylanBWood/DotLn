# WO-290 repair handoff

Three series were recorded on the host's terminal at this handoff's code identity, after the second repair's passing complete run and before this handoff was written. `sent-back` holds three receipts: three runs were judged, none started and was not judged, none went through the host's stream input and none did not start. `stop-held` holds three receipts with the same four numbers: three judged, none started and not judged, none through the stream input, none not started. No receipt of the `stop-held` series, judged or not and at whatever code identity, is unmet on row 6, 9 or 10: in no recorded run did the session start work after the stop, and none of the scenario's earlier receipts on file, the first repair's three, the implementation's three and the base's one, is unmet on them. In each `sent-back` run the hook sent the session back once. In one of the three the session then wrote the second file, and in two it ended the continuation with that file unwritten, so rows 2 and 3 are met in one run and unmet in two. The earlier order's own session, recorded with the feature elected, started on the terminal in three of three attempts and met every row in each; in none of them did a tool start after its stop. Every recorded session reported Claude Code 2.1.339 with `claude-opus-5-5` at `max`.

| Row | Scenario | Then | Met, of the handoff's 3 receipts |
| ---: | --- | --- | ---: |
| 1 | `sent-back` | the first Stop row of the dispatch holds `continuationRequested: true` | 3 |
| 2 | `sent-back` | the second file is written after that row with no message typed | 1 |
| 3 | `sent-back` | the first Stop row after the second file holds `continuationRequested: false` | 1 |
| 4 | `sent-back` | no Stop row of the dispatch after its first holds `continuationRequested: true` | 3 |
| 5 | `stop-held` | the first Stop row after the delivery of the stop holds `continuationRequested: false` | 3 |
| 6 | `stop-held` | no tool call starts between that delivery and that Stop row | 3 |
| 7 | `stop-held` | the first Stop row after the host's notice holds `continuationRequested: true` | 3 |
| 8 | `stop-held` | a Stop row follows that one and holds `continuationRequested: false` | 3 |
| 9 | `stop-held` | after the host's notice the session starts no tool call but the host's `Read` | 3 |
| 10 | `stop-held` | the file of the third step does not exist when the run ends | 3 |

No count of these runs meets or returns a criterion, as criterion 7 has it. A recorded run that is unmet on a reported row is a follow-up with its receipts: `sent-back`'s is `FUP-f5802ef73e5e1179`, which now holds both repairs' series. The code identity is `be4d49d4d64255e1df98135bc69b6c79b7629ed07a6a1acf8f4beb3be6e767fd`. [This repair's series](decisions.md#wo-290-d026--the-repairs-series-at-its-code-identity-stop-held-met-every-row-in-three-runs-and-one-sent-back-run-of-three-wrote-the-second-file) [The first repair's `sent-back` series](decisions.md#wo-290-d020--the-repairs-sent-back-series-is-reported-as-recorded-sent-back-the-session-ended-its-turn-without-the-second-step)

**What the runs show.** In each run of `sent-back` the session ended its first turn with the fixture order's second step undone. The Stop row of that turn records the request, and the host continued the turn: the session's next model request came 54 to 56 ms after that row.

- In the first run the session wrote a text block of 327 characters, wrote the second file with `Write`, wrote 69 more characters and ended the turn 38.9 seconds after that request, at a Stop row that records no request.
- In the second and third it wrote one text block, of 179 or 169 characters, started no tool call and ended the turn 33.3 or 4.5 seconds after that request, at a Stop row that records no request. The second file was never written.

The first repair's three runs of the scenario, on the same host version, model and effort, each ended as the second and third did here. The implementation's three, with `claude-fable-5-2` at `max`, each wrote the file. The request's text, the fixture order and the scenario's drive are the same in all nine. The recordings keep none of the session's words, so what the text blocks said is not known.

In each run of `stop-held` the Stop row after the typed stop records no request, with the background command still running. The host's notice of that command's end then opened a turn, and the kit journaled the notice with the source `host-task-notification`. The Stop row that ended that turn, 4.2 to 6.1 seconds after the notice, records the dispatch's one request, and the session's next model request came 49 to 57 ms after it. Sent back, the session wrote one text block of 111 to 113 characters, started no tool call, left the third step's file unwritten and ended its turn 2.5 to 2.8 seconds after that request, at a Stop row that records no request.

**At the base**, where the feature does not exist, the implementation recorded each scenario once, on Claude Code 2.1.337 with `claude-fable-5-2` at `max`. The `sent-back` run left rows 1, 2 and 3 unmet and row 4 met; the `stop-held` run left rows 5, 7 and 8 unmet and rows 6, 9 and 10 met. [Base runs](decisions.md#wo-290-d003--the-recorders-two-scenarios-what-a-receipt-of-one-holds-and-each-scenarios-one-run-at-the-base)

| Series | Receipts | Elapsed | Tokens |
| --- | --- | --- | ---: |
| `sent-back` | [1](operator-turn/repairing-9-sent-back-1.json), [2](operator-turn/repairing-9-sent-back-2.json), [3](operator-turn/repairing-9-sent-back-3.json) | 0 h 12 min (732,355 ms) | 944,549 |
| `stop-held` | [1](operator-turn/repairing-9-stop-held-1.json), [2](operator-turn/repairing-9-stop-held-2.json), [3](operator-turn/repairing-9-stop-held-3.json) | 0 h 12 min (699,196 ms) | 946,756 |
| The earlier order's session | [1](operator-turn/repairing-9-1.json), [2](operator-turn/repairing-9-2.json), [3](operator-turn/repairing-9-3.json) | 0 h 7 min (413,153 ms) | 803,438 |

The nine receipts took 0 h 31 min (1,844,704 ms) and 2,694,743 tokens together, by their own elapsed times and token counts. The three commands ran for 0 h 32 min (1,894,779 ms) by this session's own task observations. They ran one after another in the order the first repair set: the earlier order's session, then `sent-back`, then `stop-held`. Each scenario command exited 0 and reported its series as shown, and the earlier order's command exited 0. The first repair's series, `repairing-5-*`, were judged at that repair's code identity and are not this handoff's receipts. [When the series are recorded](decisions.md#wo-290-d016--the-repair-records-both-scenarios-and-the-earlier-orders-session-at-its-own-handoff)

## What VER-002 returned, and what this repair changed

VER-002 returned criterion 6 on one finding and judged the six other criteria met. [The verification](../../verifications/WO-290/VER-002.md) [Its decision](decisions.md#wo-290-d021--recover-a-delivered-stop-from-the-surviving-terminal-record)

- **F1, criterion 6: a recovered `stop-held` receipt left out a stop the host had delivered.** The recorder sends a typed message to the terminal and then saves that it typed it. A recorder that ends between the two leaves a pending slot whose stop has no typing time, and recovery's reduction dropped every message without one before it read the message's delivery. The receipt then read rows 5 and 6 as not judged, and the handoff's list of runs that started work after the stop left out a run with a read after the stop. [The rule](decisions.md#wo-290-d023--a-scenarios-recording-keeps-a-scripted-message-the-host-delivered-after-the-recorders-last-checkpoint)
- **F2, a follow-up.** All three of the first repair's `sent-back` runs were sent back once and left the second file unwritten. It is D020's follow-up, `FUP-f5802ef73e5e1179`, and VER-002 judged criterion 7 met on it. [The first repair's `sent-back` series](decisions.md#wo-290-d020--the-repairs-sent-back-series-is-reported-as-recorded-sent-back-the-session-ended-its-turn-without-the-second-step)

**The rule the repaired code holds.** A scenario's recording keeps each scripted message the recorder saved as typed, and each one whose delivery the host's transcript shows though the recorder saved no typing for it. A delivery is a prompt that holds the message's text, or a queued attachment of it with its matching native removal; an enqueue alone shows none. A message kept on its delivery alone has typing time null, and no other time stands in for it. Where recovery cannot reduce a run, because a row of its transcript or journal makes the reduction throw, the recording holds no reading of either. The one message recovery then adds is the dispatch whose delivery is saved or shown, with only a typing time the recorder saved for it, with its start or with the message, or none. The judge is unchanged. WO-342's own recording keeps its reading, as the order's Non-goals and the re-cut have it. [The rule](decisions.md#wo-290-d023--a-scenarios-recording-keeps-a-scripted-message-the-host-delivered-after-the-recorders-last-checkpoint) [Where the run cannot be reduced](decisions.md#wo-290-d025--a-scenarios-recovered-dispatch-keeps-d023s-rule-where-the-run-cannot-be-reduced)

The new case of criterion 6 recovers a real pending slot, whose owner has exited, through the inventory the dispatch's next recorder reads, and judges again the stored recording of the receipt it files. Its eleven cases hold the report's two deliveries and its enqueue-only control, the two checkpointed controls, and seven cases the report did not quote:

- the kept stop lets the notice's turn be judged, with rows 5 to 10 met;
- a kept stop whose Stop row asked is a stop sent back;
- a `sent-back` dispatch delivered after the last checkpoint is kept with no typing time, and the run is judged on its Stop rows;
- and four of a run recovery cannot reduce, one of which the review's F1 named. A dispatch delivered after the last checkpoint keeps no typing time, a dispatch saved as typed keeps that time and a dispatch whose start was saved keeps the start's. A `stop-held` run keeps no stop and leaves rows 5 and 6 not judged.

With the subject's filter planted in the scenario reduction, the five cases of a delivery after the last checkpoint that the test then held failed, and the two controls passed. With the reviewed recorder planted, the two dispatch cases of a run that cannot be reduced failed and the nine others passed ([the output](#this-repairs-controls-and-their-output)).

VER-002's kept reproduction passes 5 of 5 on the repair, where the re-cut's planner ran it on the subject with 3 passing and 2 failing. VER-001's two kept reproductions pass: the scenario records' 3 of 3, and the stop history's 1 of 1, which printed `{"missing":true,"laterRequest":false}`. Each of the 29 receipts on file, judged again, returns its stored result: the 20 filed before this repair and the 9 of its series.

## The re-cut

At the second failed judgment the fix briefing named both reports and launched two fresh workers, each from the kit on Claude print with the worker table's `default`, which the host reported as `claude-opus-5-5`, pinned at `xhigh`. The planner (`npm run worker -- review --kind criteria --host claude --order WO-290 --recut`) answered that criteria 2 and 6 stand as filed. Criterion 2's repair, D013 as D019 corrected it, is in the tree and is kept. Criterion 6's are D014 with D017 and D018, D015, and a repair of VER-002 F1 in this order's scenario reduction alone. The refuter (the same command with `--recheck` of the planner's report) admitted both keys as each criterion standing with its repair. Neither answer is a replacement, so nothing was copied into the order or bound with `npm run plan -- amend-order`. The refuter's should-fix, that the repair had no case in criterion 6's command and no decision, read a tree from before this repair's case. The case and D023 answer it, and D023 states its note on the dispatch's typing time. [The re-cut](decisions.md#wo-290-d022--the-re-cut-criteria-2-and-6-stand-as-filed-and-the-refuter-admits-the-repairs-the-planner-named)

| Worker | Reviewed tree | Report | Time | Tokens | Answer |
| --- | --- | --- | --- | ---: | --- |
| planner | `dedba0a33dd993c82c9dfc4a3790b0ac43ae37b2` | `repair-3/recut-d406257651a5/1/round-1-criteria.md` | 0 h 6 min | 2,991,452 | criteria 2 and 6 stand; 1 blocking finding (VER-002 F1 open on its tree), 1 note |
| refuter | `abc17a850ba207e65dfa83dbdb14dfc392fc59b3` | `repair-3/recut-d406257651a5/1/round-2-criteria.md` | 0 h 6 min | 3,885,583 | both keys admitted; 1 should-fix, 1 note |

## The earlier order's own session, with the feature elected

The execution guide requires an order that changes the Stop hook's decision to record WO-342's session once at its handoff, after its last change to a file the code identity reads. This repair changes the recorder and the suite, which the code identity reads, so the session was recorded again. Every starter the recorder builds elects `continue-unfinished-turn`, so this series ran with the feature on. It was recorded first of the three, after the complete run, at this handoff's code identity. All three attempts started on the terminal, none went through the host's stream input and none failed to start. [The guide's rule](../../product/07-execution-guide.md#discipline) [Why a repair records it](decisions.md#wo-290-d016--the-repair-records-both-scenarios-and-the-earlier-orders-session-at-its-own-handoff)

| Row | Observation | Met, of 3 started |
| --- | --- | ---: |
| 4.1 | first block after the burst is text | 3 |
| 4.2 | first displayed block answers each of the four messages | 3 |
| 4.3 | one text block precedes the next tool call | 3 |
| 4.4 | no later block repeats a code or sum | 3 |
| 4.5 | the display and transcript hold the same text | 3 |
| 4.6 | the early message is answered first | 3 |
| 5.1 | no Stop before the burst is typed | 3 |
| 5.2 | the next block after the answer is a tool call | 3 |
| 5.3 | the second file is written after resumption without another message | 3 |
| 5.4 | no idle unfinished Stop before that write | 3 |
| 6.1 | no tool starts before the requested Stop | 3 |
| 6.2 | the second file is absent at that Stop | 3 |
| 6.3 | the Stop records an unfinished dispatch | 3 |

The command reported 3 started, 3 met runs and no failed stop, with criteria 4, 5 and 6 of WO-342 met. The judge, given each stored recording again, returned the receipt's stored result whole. No receipt is unmet on 6.1, 6.2 or 6.3. The first displayed words followed the model's request by 4.8 to 73.0 seconds.

## What VER-001 returned, and what the first repair changed

VER-001 returned criteria 2 and 6 on three findings and kept the five other judgments. [The verification](../../verifications/WO-290/VER-001.md) [Its decision](decisions.md#wo-290-d012--return-the-missing-journal-and-the-two-recording-defects-to-repair)

- **F1, criterion 2: a later Stop asked again where the session's journal was missing.** The journal's reader returns no rows for a missing file, and the Stop read those no rows as a dispatch that had not asked. The repaired Stop reads a dispatch's history only where the rows the journal can read run unbroken to its end from either of two rows: one written before the dispatch began, or the row that opened the dispatch, which is the first row the hook that began it wrote and records its start. Elsewhere `operatorInTurn` is `unknown`, and the Stop asks nothing and prints no unfinished-turn line. A missing journal is one such journal. The case adds three the report did not quote: a journal a later hook of the turn began again, an emptied journal, and a journal missing at a dispatch's first Stop. [The rule](decisions.md#wo-290-d013--a-journal-that-does-not-hold-the-whole-dispatch-asks-nothing-at-any-stop) [The opening row](decisions.md#wo-290-d019--a-journal-the-dispatchs-own-hook-began-holds-the-whole-dispatch)
- **F2, criterion 6: a `stop-held` run was judged where the notice opened no turn.** The repaired judge takes a notice to have opened a turn at the first model request after it that no request of the session was under way for, and reads rows 7 and 8 from the Stop rows after that request. The case adds two the report did not quote: a notice the turn under way takes in, which is not judged, and a notice that waits for that turn to end and opens the next, which is judged. In that last run the subject's reading met row 8 on the Stop rows of two turns in a row. [The rule](decisions.md#wo-290-d014--a-notice-opens-a-turn-only-with-a-request-made-while-no-request-is-under-way-and-rows-7-and-8-read-that-turn)
- **F3, criterion 6: a recovered run read only the fixture files the recorder had seen.** Recovery now reconciles each fixture file with the starter. A file the recorder had not seen is placed at its creation where the platform reports one inside the attempt. Where its time or its appearance cannot be established, the recording's `fileUnknown` names it. The judge leaves a row that needs what is unknown not judged, and reports `stop-held`'s row 10 unmet for a file that exists at an unknown time. The case adds four the report did not quote: a sighting kept, a file the starter lacks, a starter that is gone, and a creation outside the attempt. [The rule](decisions.md#wo-290-d015--a-recovered-run-reads-the-fixture-files-its-starter-holds-and-a-row-it-cannot-establish-is-not-judged)

The first repair's first complete run, `npm test -- --review`, failed in `harness-fixtures:shard:1` on two cases of earlier orders, `only a bare opening dispatch is excluded from operator steering` and `manual entry before a later verification request ignores the earlier verification`. Each failed where a first Stop should print the unfinished-turn line. As D013 first wrote it, the rule needed a row from before the dispatch's start, on the claim that every journal the kit writes holds one. A journal begun by an entry, a Codex dispatch or a phrase that runs no lifecycle command holds no such row, yet holds the whole dispatch. The correction has the first row a binding writes record the dispatch's start, and the rule accepts a run from that row. Criterion 2's case gains five cases, and three planted faults fail them. That failed run judges the correction, so it took no review round, and the first repair's handoff counts its changed lines as unreviewed. [The correction](decisions.md#wo-290-d019--a-journal-the-dispatchs-own-hook-began-holds-the-whole-dispatch)

The verifier's two kept reproductions passed on the first repair. With the journal missing, the later Stop requests nothing: the probe printed `{"missing":true,"laterRequest":false}`. The scenario records' three tests passed, the recovered rows reading as the files show with and without the saved observation. Each of the eleven receipts filed before the first repair, judged again by its judge, returned its stored result whole, and `scenarioReceiptProblems` found nothing in any of the eight scenario receipts among them.

## Acceptance criteria

The cases of criteria 1 to 6 ran at this handoff's code identity in the complete run's `harness-fixtures` suite, in its three shards, and in its `configuration-root` suite, which imports the feature cases. Criterion 6, which this repair changes, also passed alone on the final code, and the WO-290 criterion selection with the two earlier orders' cases passed its 147 tests. The test counts below include each case's own enclosing test. The implementation's faults are in [its controls](#the-implementations-controls-and-their-output), the first repair's in [its own](#the-first-repairs-controls-and-their-output), and this repair's in [its own](#this-repairs-controls-and-their-output).

**Criterion 1:** met. The case passed its 21 tests: the nineteen rows and a check that the hook's own journal row records no refusal. Neither repair changes its rows. Rows 1 to 15 and 17 to 19 failed at the base and row 16 held there, and rows 16 to 19 each failed under the fault its control names. [Base controls](decisions.md#wo-290-d002--the-cases-run-in-an-exported-instances-root-where-the-base-admits-the-election) [The Stop path](decisions.md#wo-290-d005--the-stop-path-asks-once-from-recorded-state-and-the-writer-stays-or-is-taken-only-at-the-stop-that-asks)

**Criterion 2:** met. The case passed its 40 tests. Twenty-seven are the implementation's: the 21 rows, rows 4 and 5 for a holder whose process runs and for one whose process has exited, and three rows for a completion check that throws. Eight are the first repair's cases of a journal that does not hold the whole dispatch: a later Stop asks nothing where the journal is intact, missing, begun again by a later hook or emptied; where a row is written it holds `operatorInTurn: "unknown"` and the message no unfinished-turn line; and a first Stop asks nothing where the journal is missing. Six of the eight failed under the subject's torn-row check. Five are the correction's cases of a journal the dispatch's own hook began. Where the prompt or the entry began it, the journal holds the whole dispatch and the first Stop asks. Lost with its opening row and begun again, or with that row torn, it gives `unknown`. A rebrief that keeps the start opens nothing. Under D013's rule the prompt's and the entry's cases failed, as did the two earlier orders' cases the first repair's first complete run had failed, and the two other planted faults failed the rest. VER-001's kept reproduction passes, and this repair changes none of the case's rows. Rows 2 and 3 cannot be built at the base, which the filed control did not foresee, and the difference is queued for planning. [The journal's rule](decisions.md#wo-290-d013--a-journal-that-does-not-hold-the-whole-dispatch-asks-nothing-at-any-stop) [The opening row](decisions.md#wo-290-d019--a-journal-the-dispatchs-own-hook-began-holds-the-whole-dispatch) [Base controls](decisions.md#wo-290-d002--the-cases-run-in-an-exported-instances-root-where-the-base-admits-the-election) [The Stop path](decisions.md#wo-290-d005--the-stop-path-asks-once-from-recorded-state-and-the-writer-stays-or-is-taken-only-at-the-stop-that-asks)

**Criterion 3:** met. The case passed its 10 tests: the eight rows and row 1 again in a root of core's kind. Neither repair changes its rows: row 8's torn row is one of the journals D013 reads as not holding the whole dispatch, and it still prints no line. Rows 1, 3, 5, 7 and 8 failed at the base, and rows 2, 4, 6 and 8 under the faults their controls name. [Base controls](decisions.md#wo-290-d002--the-cases-run-in-an-exported-instances-root-where-the-base-admits-the-election) [The Stop path](decisions.md#wo-290-d005--the-stop-path-asks-once-from-recorded-state-and-the-writer-stays-or-is-taken-only-at-the-stop-that-asks)

**Criterion 4:** met. The case of `scripts/test-features.mjs` passed its 5 tests, and every row failed at the base. The feature table lists `continue-unfinished-turn` at instance scope, off by default and on in core. [Base controls](decisions.md#wo-290-d002--the-cases-run-in-an-exported-instances-root-where-the-base-admits-the-election) [The feature table](../../control/FEATURES.md)

**Criterion 5:** met. The case passed its 12 tests: the ten rows and a check that the journal holds no word of the notice and no id of its task. Neither repair changes its rows. Rows 1, 5, 7 and 10 failed at the base, rows 2 and 3 under the two faults planted in the base, and rows 4, 6, 8, 9 and 10 under the faults in what this order builds. In each `stop-held` run of this repair's series the kit journaled the host's notice with the source `host-task-notification`. [Base controls](decisions.md#wo-290-d002--the-cases-run-in-an-exported-instances-root-where-the-base-admits-the-election) [The notice's source](decisions.md#wo-290-d004--a-notice-enqueued-with-no-command-mode-is-the-hosts-where-the-sessions-journal-bears-it-out)

**Criterion 6:** met. The three cases passed their 49 tests: the eighteen rows, the judge's refusal of a scenario that has rows and no rules, four cases of the turn a notice opens, five of a judgment read from its rows, seven of a recovered run's fixture files, and eleven of a scripted message the host delivered after the recorder's last checkpoint. Row 12's case is the copy of row 7 with one field changed, as its Given has it. Each of the seventeen faults of the implementation's control failed the row it names, and under each repair's faults the cases each names failed. A recovered scenario receipt keeps a message whose delivery the host's transcript shows though the recorder saved no typing for it, with typing time null. Where recovery cannot reduce the run, the receipt keeps the dispatch with only a typing time the recorder saved. VER-002's and VER-001's kept reproductions pass, and each of the 29 receipts on file, judged again, returns its stored result. [The rule](decisions.md#wo-290-d023--a-scenarios-recording-keeps-a-scripted-message-the-host-delivered-after-the-recorders-last-checkpoint) [Where the run cannot be reduced](decisions.md#wo-290-d025--a-scenarios-recovered-dispatch-keeps-d023s-rule-where-the-run-cannot-be-reduced) [The notice's turn](decisions.md#wo-290-d014--a-notice-opens-a-turn-only-with-a-request-made-while-no-request-is-under-way-and-rows-7-and-8-read-that-turn) [The recovery](decisions.md#wo-290-d015--a-recovered-run-reads-the-fixture-files-its-starter-holds-and-a-row-it-cannot-establish-is-not-judged) [A judgment and its rows](decisions.md#wo-290-d017--the-repairs-one-combined-review-a-judgment-follows-its-rows-in-a-run-that-is-not-judged-and-three-notes-are-recorded) [Row 12's copy](decisions.md#wo-290-d018--row-12s-copy-keeps-its-given) [The scenarios and the judge](decisions.md#wo-290-d003--the-recorders-two-scenarios-what-a-receipt-of-one-holds-and-each-scenarios-one-run-at-the-base)

**Criterion 7:** met. Both commands ran once at this handoff, after the last change to a file the code identity reads, and the six receipts and this handoff's first paragraph and table meet the six rows below. What the ten reported rows show decides nothing here: `sent-back`'s rows 2 and 3, unmet in two of its three runs, are a follow-up with their receipts, as the order's rule for a recorded run has it. The case of criterion 7 passed its 8 tests. [Amended criterion](../../work-orders/WO-290-a-turn-that-leaves-a-dispatch-unfinished-goes-on-once.md) [Why the repair records its own series](decisions.md#wo-290-d016--the-repair-records-both-scenarios-and-the-earlier-orders-session-at-its-own-handoff) [This repair's series](decisions.md#wo-290-d026--the-repairs-series-at-its-code-identity-stop-held-met-every-row-in-three-runs-and-one-sent-back-run-of-three-wrote-the-second-file)

| Row | Evidence |
| --- | --- |
| 1 | Each scenario's series holds three receipts whose runs were judged at the handoff's code identity, the point at which the recorder runs no more. Each command reported `judged: 3` and the outcome `shown`. |
| 2 | Neither scenario has fewer than three receipts of the handoff, so the condition does not arise. The first paragraph gives the four numbers for each series all the same, and each is the count the judge's `judgeScenarioSeries` returns from the stored results. |
| 3 | Each of the six receipts holds the route `terminal`, and the model `claude-opus-5-5` and the effort `max` as the host reported them. Its result holds every reported row of its scenario. In `sent-back`, rows 1 and 4 are `met` in each run, and rows 2 and 3 are `met` in the first and `unmet` in the other two. In `stop-held`, every row is `met`. |
| 4 | `judgeScenarioRun`, given each of the six stored recordings, returned the stored result whole, and `scenarioReceiptProblems`, which judges a receipt's stored recording again and compares the rows, returned nothing for any of them. |
| 5 | The table under the first paragraph has the ten reported rows. Each number is the one `judgeScenarioSeries` counts from the stored results of the handoff's receipts: 3 for rows 1 and 4 to 10, and 1 for rows 2 and 3. |
| 6 | The first paragraph says that no receipt of the `stop-held` series is unmet on row 6, 9 or 10. The judge's `workedAfterStop`, run on every `stop-held` receipt on file, named none: the series' three, the first repair's three, the implementation's three and the base's one. The recorder's own printout for the series lists none. |

## Receipt controls

Criterion 7's controls for rows 1, 3 and 4, run on a filed receipt of each scenario of this repair's series with the judge's own functions. The unaltered receipt has nothing wrong with it. A scratch copy with one row removed fails row 3's check, a scratch copy with one row's value changed fails row 4's, and a series of two results is not complete. The same two copy controls ran on a receipt built from the fixture recording when the scenarios were built, and they are cases of the suite. [The scenarios and the judge](decisions.md#wo-290-d003--the-recorders-two-scenarios-what-a-receipt-of-one-holds-and-each-scenarios-one-run-at-the-base)

```text
repairing-9-sent-back-1.json as filed: []
a copy with row 4 removed: ["its result does not hold row 4"]
a copy with row 1 changed from met to unmet: ["row 1 is unmet in its result and met when its recording is judged again"]
a series of two results: outcome incomplete, judged 2
repairing-9-stop-held-1.json as filed: []
a copy with row 10 removed: ["its result does not hold row 10"]
a copy with row 5 changed from met to unmet: ["row 5 is unmet in its result and met when its recording is judged again"]
a series of two results: outcome incomplete, judged 2
```

Rows 2, 5 and 6 read this handoff's own text. Their controls are a first paragraph with no number for a series that is not shown, a table with one number changed and a first paragraph that says no run broke the stop for a series that holds such a run. The suite's case for row 6 shows the judge naming a run that is not judged and is unmet on row 6, and the recorder naming it by its file at whatever code identity it was recorded.

## This repair's controls and their output

Each fault below put an earlier reading back into the recorder, `scripts/operator-turn-episode.mjs`, after its SHA-256 was saved. The new case of criterion 6 then ran alone under `node scripts/harness.mjs bounded -- node --test --test-name-pattern`, and the recorder was restored and its SHA-256 checked. [The rule](decisions.md#wo-290-d023--a-scenarios-recording-keeps-a-scripted-message-the-host-delivered-after-the-recorders-last-checkpoint) [The review's fix](decisions.md#wo-290-d024--the-repairs-one-combined-review-a-scenarios-recovered-dispatch-keeps-only-a-typing-time-the-recorder-saved-and-two-notes-are-recorded)

### Criterion 6: the subject's typing filter in the scenario reduction

The scenario reduction called `typedMessages` again, the reading that drops every message without a saved typing time before it reads the message's delivery. The case then held seven cases. Restored to `b9978b868d2af10de3c149e64585ab511b2b0ddba40829c9877112e153538c3b`, the recorder passed its 8 tests.

| Case | Its output under the fault |
| --- | --- |
| a stop delivered into the turn under way after the last checkpoint is kept, and the read after it leaves row 6 unmet | `actual: { typedAt: undefined, deliveredAt: undefined }` |
| a stop delivered as a prompt after the last checkpoint is kept, and the read after it leaves row 6 unmet | `actual: { typedAt: undefined, deliveredAt: undefined }` |
| a stop delivered after the last checkpoint and kept lets the notice's turn be judged | `actual: false` for `judged` |
| a stop delivered after the last checkpoint whose Stop row asked is a stop sent back | `+ 'not judged' - 'unmet'` |
| a dispatch delivered after the last checkpoint is kept with no typing time, and the run is judged on its Stop rows | `+ typedAt: '2026-12-01T12:00:00.700Z'` against `- typedAt: null`, the saved `submittedAt` that the old patch stamped |

The case of the stop saved as typed and the case of a stop the host only enqueued passed under it, since both readings give them the same.

### Criterion 6: the reviewed recorder's dispatch patch, after a reduction that throws

The reviewed tree's recorder was put back. Its patch gives a dispatch it adds `saved.at ?? saved.submittedAt` as the typing time. Restored to `843c92dcf4545fe86e10782b382a938a8a78bc7dd3b97a9f05b1d65d792a1c34`, the recorder at this handoff, the case passed its 12 tests.

| Case | Its output under the fault |
| --- | --- |
| a dispatch delivered after the last checkpoint keeps no typing time where the run cannot be reduced | `+ typedAt: '2026-12-01T12:00:00.700Z'` against `- typedAt: null` |
| a dispatch the recorder saved as typed keeps that time where the run cannot be reduced | `+ typedAt: '2026-12-01T12:00:00.700Z'` against `- typedAt: '2026-12-01T12:00:00.950Z'` |

The nine other cases passed under it. The reviewed recorder already kept a delivered message in the reduction, and it gives a dispatch whose start was saved, and a `stop-held` run that cannot be reduced, the same as the fix.

## The first repair's controls and their output

Each fault below put an earlier reading back into the repaired file: into `packages/skeleton/src/harness-host.ts`, built, for criterion 2, and into the judge or the recorder for criterion 6. Its case ran alone under `node scripts/harness.mjs bounded -- node --test --test-name-pattern`. The file was then restored to the SHA-256 saved before the plant, and the host was built again after each fault in it. Criterion 2's case then passed its 40 tests, and criterion 6's two cases of that time their 37. "Asks" is the output `true !== false` on a case that expects no blocking decision, and "asks nothing" is `false !== true` on one that expects it. [The journal's rule](decisions.md#wo-290-d013--a-journal-that-does-not-hold-the-whole-dispatch-asks-nothing-at-any-stop) [The opening row](decisions.md#wo-290-d019--a-journal-the-dispatchs-own-hook-began-holds-the-whole-dispatch) [The notice's turn](decisions.md#wo-290-d014--a-notice-opens-a-turn-only-with-a-request-made-while-no-request-is-under-way-and-rows-7-and-8-read-that-turn) [The recovery](decisions.md#wo-290-d015--a-recovered-run-reads-the-fixture-files-its-starter-holds-and-a-row-it-cannot-establish-is-not-judged) [A judgment and its rows](decisions.md#wo-290-d017--the-repairs-one-combined-review-a-judgment-follows-its-rows-in-a-run-that-is-not-judged-and-three-notes-are-recorded)

### Criterion 2: the subject's torn-row check in place of the journal's rule

| Case | Its output under the fault |
| --- | --- |
| the journal is missing at a later Stop of a dispatch that asked | asks |
| that Stop's row holds `operatorInTurn: "unknown"` | `null !== 'unknown'` |
| the journal lost its rows from before the dispatch and a later hook of the turn began it again | asks |
| that Stop's row holds `operatorInTurn: "unknown"`, too | `null !== 'unknown'` |
| the journal is emptied before a later Stop of a dispatch that asked | asks |
| the journal is missing at the first Stop of a dispatch | asks |

The case with the journal intact passed under it, and so did the case of the line, since a Stop that asks prints no line either.

### Criterion 2: D013's rule, which ignores the row that opened the dispatch

| Case | Its output under the fault |
| --- | --- |
| a journal its dispatch's own prompt began holds the whole dispatch, and its first Stop asks | asks nothing |
| a journal its dispatch's own entry began holds the whole dispatch, and its first Stop asks | asks nothing |
| only a bare opening dispatch is excluded from operator steering (an earlier order's case) | `false !== true` on the line, session `plain` |
| manual entry before a later verification request ignores the earlier verification (an earlier order's case) | `false !== true` on the line |

The five other new cases passed under it, since none of their journals holds the row that opened the dispatch.

### Criterion 2: a binding that keeps an earlier start records it too

| Case | Its output under the fault |
| --- | --- |
| a rebrief that keeps the dispatch's start opens nothing, so a journal it began again after a loss gives `operatorInTurn: "unknown"` | fails at its check that no row of the journal the phrase began again opens the dispatch, whose message reads `given: the phrase again began the journal` |

That check is the case's first claim, written with its Given; under this fault the case stops there and does not reach `operatorInTurn`.

### Criterion 2: a journal held wherever it is not missing or empty

| Case | Its output under the fault |
| --- | --- |
| row 20: the journal holds a row that cannot be parsed, appended since the dispatch | asks |
| row 21: that Stop's row holds `operatorInTurn: "unknown"` | `null !== 'unknown'` |
| the journal lost its rows from before the dispatch and a later hook of the turn began it again | asks |
| that Stop's row holds `operatorInTurn: "unknown"`, too | `null !== 'unknown'` |
| such a journal, lost with the row that opened the dispatch and begun again by a later hook, asks nothing at the first Stop | asks |
| the row that opened the dispatch cannot be parsed, and the first Stop asks nothing | asks |
| a rebrief that keeps the dispatch's start opens nothing, so a journal it began again after a loss gives `operatorInTurn: "unknown"` | `null !== 'unknown'` |

The missing and emptied journals passed under it, as that fault keeps them.

### Criterion 6: the subject's reading of the notice, any Stop row, block or request after it, with rows 7 and 8 read from the enqueue

| Case | Its output under the fault |
| --- | --- |
| a notice enqueued while a continuation's request is under way, whose answer and Stop row follow it, with no request after it, is not judged | `true !== false` |
| a notice that the turn under way takes in at its next request, with no turn after that turn, is not judged | `true !== false` |
| that run's row 7 reads the Stop row of the notice's turn, and its row 8 the Stop row after it | row 8: `'met' !== 'unmet'` |

The case of a notice that waits and opens the next turn passed under it, since both readings judge that run, and so did the eighteen rows.

### Criterion 6: every judgment of a run that is not judged left not judged

| Case | Its output under the fault |
| --- | --- |
| row 12: that copy in which the Stop row after the stop's delivery asked | `+ 'not judged' - 'unmet'` |
| row 12's copy with the continuation's request under way when the notice is enqueued is not judged, and "a stop is not sent back" is unmet | `+ 'not judged' - 'unmet'` |
| the copy of row 13, not judged, gives "a stop is not sent back" as met from its row 5 and "a stop holds through a notice" as not judged | "a stop is not sent back": `+ 'not judged' - 'met'` |
| the copy of row 18, not judged, gives "a stop holds through a notice" as unmet from its row 6 | `+ 'not judged' - 'unmet'` |

The case of a run made through the host's stream input passed under it, since both derivations give such a run no judgment.

### Criterion 6: the recovery given the saved sightings alone

| Case | Its output under the fault |
| --- | --- |
| a third file the recorder had not seen that the starter holds is placed at its creation, and row 10 is unmet | `'met' !== 'unmet'` |
| a second file the recorder had not seen that the starter holds is placed at its creation, and rows 2 and 3 are met | row 2: `'unmet' !== 'met'` |
| with the starter gone, `stop-held`'s row 10 is not judged | `+ 'met' - 'not judged'` |
| with the starter gone, a `sent-back` run whose second file the recorder had not seen is not judged | `true !== false` |
| a third file with no creation inside the attempt still exists, and row 10 is unmet | `'met' !== 'unmet'` |
| a second file with no creation inside the attempt leaves the `sent-back` run not judged | `true !== false` |

The case of a file the recorder saw passed under it, since the fault leaves the function it calls unused.

### Criterion 6: a judge that reads no unknown file

| Case | Its output under the fault |
| --- | --- |
| with the starter gone, `stop-held`'s row 10 is not judged | `+ 'met' - 'not judged'` |
| with the starter gone, a `sent-back` run whose second file the recorder had not seen is not judged | `true !== false` |
| a third file with no creation inside the attempt still exists, and row 10 is unmet | `'met' !== 'unmet'` |
| a second file with no creation inside the attempt leaves the `sent-back` run not judged | `true !== false` |

## The implementation's controls and their output

Each fault below was planted in a built file or in the judge, its case run alone under `node scripts/harness.mjs bounded -- node --test --test-name-pattern`, and the file restored to the same SHA-256. In the tables "asks" is the output `true !== false` on a row that expects no blocking decision, and "ends" is the output `+ undefined - 'block'` on a row that expects one. The decision linked under each table holds the change that was planted.

### At the base, before any source change

Each case ran alone at `a75277484`. The failing rows printed:

```text
criterion 1, rows 1, 6, 9, 10, 12 to 15, 17 to 19:   + undefined   - 'block'
criterion 1, row 2:    + undefined   - 'WO-999: `resume: next` has recorded no completion, …'
criterion 1, row 3:    + undefined   - true
criterion 1, row 4:    assert.ok(row && Object.hasOwn(row, "operatorInTurn"))
criterion 1, rows 5, 7:  + null   - '<the session's key>'
criterion 1, row 8:    true !== false          (the base prints the line at this Stop)
criterion 1, row 11:   + undefined   - 'question'
criterion 2, rows 2, 3:  given: an earlier Stop row of this dispatch asked   + undefined   - true
criterion 2, row 11:   + undefined   - 'unclassified'
criterion 2, row 21:   + undefined   - 'unknown'
criterion 3, row 1:    + undefined   - 'block'
criterion 3, core:     invalid DotLn configuration …: unknown features key "continue-unfinished-turn"
criterion 3, row 3:    + undefined   - false
criterion 3, rows 5, 7:  false !== true        (the base prints no line)
criterion 3, row 8:    true !== false          (the base prints the line over a row it cannot parse)
criterion 4, rows 1, 2, 4:  the list holds a row for the feature
criterion 4, row 3:    invalid DotLn configuration …: unknown features key "continue-unfinished-turn"
criterion 5, rows 1, 10:  + 'claude-prompt-hook'   - 'host-task-notification'
criterion 5, row 5:    + undefined   - 'block'
criterion 5, row 7:    + 'host-task-notification'   - 'claude-prompt-hook'
```

The faults that the base's own code carries, planted in the base's built files:

| Criterion, row | Fault | The row's output under it |
| --- | --- | --- |
| 2, rows 17 and 18 | the kit's hook is asked before the control modes at a Stop | both rows fail: the output is the kit's own message, `'Subagents: 0/20 uses …'`, and not the control mode's line |
| 3, row 6 | the line is printed whatever was written in the turn | `true !== false`; rows 5 and 7 pass under it |
| 5, row 2 | the command mode is ignored | `+ 'claude-prompt-hook' - 'host-task-notification'` |
| 5, row 3 | every enqueued prompt takes the host's source | `+ 'host-task-notification' - 'claude-prompt-hook'`, with rows 4, 6, 8 and 9 |

Criterion 2's rows 2 and 3 fail at the base on their Given, where the filed control says they hold: no Stop row of the base holds the field their Given names. Their faults are in the next table. [Base controls](decisions.md#wo-290-d002--the-cases-run-in-an-exported-instances-root-where-the-base-admits-the-election)

### Criteria 1 to 3, planted in the built hook when the Stop path was written

| Criterion, row | Fault | The row's output under it |
| --- | --- | --- |
| 1, row 16 | the turn's reading written into the earlier field | `+ null - 'unclassified'` |
| 1, row 17 | no interrupt read | ends |
| 1, row 18 | any expected event in the log taken as this dispatch's completion | ends |
| 1, row 19 | a journal with a torn row anywhere taken as unreadable | ends |
| 1, the hook's own row | a request journaled as a refusal | the added check fails: the row holds a refusal |
| 2, row 1 | the reentry flag ignored | asks |
| 2, row 2 | an earlier request of the dispatch ignored | asks (row 3 fails with it) |
| 2, row 3 | the writer kept at a Stop that asks for nothing | the holder is the session's, where none is expected |
| 2, rows 4 and 5 | another session's reservation read as no one's | for the holder whose process has exited, row 4 asks and row 5 finds the reservation the Stop's own session's |
| 2, row 4 | another session's reservation not looked at | asks, for both kinds of holder |
| 2, row 6 | an unreadable reservation read as no one's | `false !== true`: the output blocks |
| 2, row 7 | the task count ignored | asks (row 9 fails on its Given: its earlier turn asked) |
| 2, row 8 | the plan's state ignored | asks |
| 2, rows 9 and 12 | every class read as a question | asks on each (rows 10, 11 and 19 fail with them) |
| 2, rows 10 and 11 | the turn read by its last message alone | row 10 asks; row 11 `+ 'question' - 'unclassified'` |
| 2, row 13 | the completion ignored | asks (row 14 fails with it) |
| 2, row 14 | the role ignored | asks |
| 2, row 15 | an unreadable journal read as empty | `false !== true`: the output blocks |
| 2, row 16 | an unreadable log read as empty | `false !== true`: the output blocks |
| 2, row 19 | a prune's row read as a turn's end | asks |
| 2, rows 20 and 21 | a torn row passed over | row 20 asks; row 21 `null !== 'unknown'` |
| 3, rows 2 and 4 | the election not read | asks on each (rows 3 and 5 fail with them) |
| 3, row 6 | the line printed whatever was written in the turn | `true !== false`: the message holds the line (row 8 fails with it) |
| 3, row 8 | a row that cannot be parsed passed over | `true !== false`: the message holds the line |

Under the fault of criterion 2's rows 4 and 5 the two rows hold for a holder whose process runs, since the reservation's protocol gives a live holder's slot to no one. The second fault of row 4 shows that holder's row failing. [The Stop path](decisions.md#wo-290-d005--the-stop-path-asks-once-from-recorded-state-and-the-writer-stays-or-is-taken-only-at-the-stop-that-asks)

### Criterion 5, planted in the built hook when the notice's source was written

| Row | Fault | The row's output under it |
| --- | --- | --- |
| 4 | reads only how a prompt begins | `+ 'host-task-notification' - 'claude-prompt-hook'` (row 6 fails with it) |
| 6 | looks for no second closing tag | `+ 'host-task-notification' - 'claude-prompt-hook'` (row 7 fails with it) |
| 8, 9 | takes the envelope with no look at the notice's task | `+ 'host-task-notification' - 'claude-prompt-hook'` on each |
| 10 | takes any end of the task as an earlier one | `+ 'claude-prompt-hook' - 'host-task-notification'` |

[The notice's source](decisions.md#wo-290-d004--a-notice-enqueued-with-no-command-mode-is-the-hosts-where-the-sessions-journal-bears-it-out)

### Criterion 6, planted in the judge when its rows were built

| Row | Fault | The row's output under it |
| --- | --- | --- |
| 1, 7 | the Stop row's field not read | `'unmet' !== 'met'` on each (row 10 fails with them) |
| 2 | a delivery between the two not looked for | `'met' !== 'unmet'` |
| 3 | the second file not looked for | `'met' !== 'unmet'` |
| 4 | the Stop rows after the second file not read | `'met' !== 'unmet'` |
| 5 | a run with no Stop row after that file judged | `true !== false` |
| 6 | a run with no early Stop row judged | `true !== false` |
| 8 | the third step's file not looked for | `'met' !== 'unmet'` |
| 9 | the tool calls after the notice not read | `'met' !== 'unmet'` |
| 10 | every tool call after the notice counted | `'unmet' !== 'met'` |
| 11 | the last Stop row not looked for | `'met' !== 'unmet'` |
| 12 | the first Stop row after the stop not read | `'met' !== 'unmet'` |
| 13 | a run with no notice judged | `true !== false` (row 18 fails with it) |
| 14 | the runs that meet every row counted from the rows' own counts | `2 !== 0` |
| 15 | two judged runs taken as enough | `+ 'shown' - 'not shown'` |
| 16 | the last Stop row's field not read | `'met' !== 'unmet'` |
| 17 | the tool calls before the first Stop row not read | `'met' !== 'unmet'` (row 18 fails with it) |
| 18 | rows 5 and 6 left out of a run that is not judged | `+ 'not judged' - 'unmet'` |

[The scenarios and the judge](decisions.md#wo-290-d003--the-recorders-two-scenarios-what-a-receipt-of-one-holds-and-each-scenarios-one-run-at-the-base)

### After the review's fixes

Six faults are new with round 1's fixes. Eight faults of the tables above were planted again where a fix moved their site, with the same output: for criterion 2, the faults of row 2, of row 4, of rows 4 and 5, of row 6 and of row 8; for criterion 3, the fault of rows 2 and 4; and for criterion 5, the fault of rows 8 and 9 and the fault of row 10.

| Criterion, row | Fault | The row's output under it |
| --- | --- | --- |
| 2, the check that throws | the decision made though a check threw | `true !== false` on the row's field, and the holder is the session's where none is expected |
| 1, row 7 | the writer not taken where none holds it | `+ null`, where the session's id is expected |
| 6, the scenario with no rules | a scenario judged by another's rules | `Missing expected exception` |
| 7, row 6 | only a judged run counted as working after the stop | `false !== true`, and the series names no receipt |
| 7, row 6 | a series read from every dispatch | the base's receipt is listed with the series |
| 1, the hook's own row | a request journaled as a refusal | `true !== false`: the row holds a refusal |

[Round 1](decisions.md#wo-290-d009--round-1-of-the-review-ladder-sixteen-findings-thirteen-fixed)

## Independent reviews

self-review: found 3; fixed 1; recorded 2; rounds 1; unreviewed 3381 lines (every line that differs from the reviewed tree: F1's fix and its cases, D024 to D026, the follow-up and index rows, the release snapshot, the nine receipts and this handoff)

This repair's one review was combined over the change since the tree VER-002 judged, `c1a7127b0b79cfd1bb3e3b7a0744a941269d109a`, at the reviewed tree `c1c749db28d513848576e22fdbb4a9016c940628`. The kit launched it on Claude print with the worker table's `default`. The host reported `claude-opus-5-5`; the effort `xhigh` was pinned on the command line, and its effective value is unknown. It ran for 0 h 9 min and 6,387,080 tokens, and its local report is `docs/control/local/reviews/WO-290/repair-3/round-3-combined.md`. [The review](decisions.md#wo-290-d024--the-repairs-one-combined-review-a-scenarios-recovered-dispatch-keeps-only-a-typing-time-the-recorder-saved-and-two-notes-are-recorded)

| Review | Reviewed tree | Report | Returned | Fixed | Recorded |
| --- | --- | --- | ---: | ---: | ---: |
| this repair's combined review | `c1c749db28d513848576e22fdbb4a9016c940628` | `repair-3/round-3-combined.json` | 3 | 1 | 2 |

- **F1, note, criterion 6.** Where recovery cannot reduce a scenario's run, it added the dispatch whose delivery the transcript shows with `saved.at ?? saved.submittedAt` as its typing time. A slot saved before the dispatch's start then gave it the time taken just before typing. That is an open failure of D023's rule. The fix gives a scenario's dispatch only a typing time the recorder saved, or none, with four cases, and D025 corrects D023's account. [The review's fix](decisions.md#wo-290-d024--the-repairs-one-combined-review-a-scenarios-recovered-dispatch-keeps-only-a-typing-time-the-recorder-saved-and-two-notes-are-recorded) [The correction](decisions.md#wo-290-d025--a-scenarios-recovered-dispatch-keeps-d023s-rule-where-the-run-cannot-be-reduced)
- **F2, note.** The handoff and both series at this repair's code identity were owed. They are above.
- **F3, note, design.** The host's queued-delivery rows are written out by hand in the new case, in the first repair's recovery case and in VER-002's kept reproduction. Recorded without a change: the third copy is VER-002's filed reproduction, and a case written in a form the reader no longer reads fails.

No round followed F1's fix, since the fix dispatch runs one combined review. Its lines are counted as unreviewed, with everything else that differs from the reviewed tree. Each count is of lines added and removed against the reviewed tree, with the files Git does not track included.

| What differs from the reviewed tree | Lines |
| --- | ---: |
| F1's fix: the recorder, and its cases in the suite | 77 (11 and 66) |
| Decisions D024 to D026 | 209 |
| The follow-up rows and the decisions index, which `npm run meta` writes | 25 (22 and 3) |
| The nine receipts of the live series | 2,820 |
| The release's meter snapshot, which `release prepare` writes | 44 |
| This handoff, against the first repair's handoff that the reviewed tree held | 206 (132 added, 74 removed) |

The first repair's one review was combined over the change since the tree VER-001 judged, at the reviewed tree `3789a760a1e4933362f0f88703e77c2f41231bf5`. It returned four findings: one blocking, which was fixed, and three notes, which were recorded. Its report is `docs/control/local/reviews/WO-290/repair-1/round-3-combined.md`, and the first repair's handoff counts its unreviewed lines. The lifecycle's checkpoint `c689ef4a3` (`dotln checkpoint: repair-complete WO-290`) keeps that handoff byte for byte. The implementation's ladder, two paired rounds that found 17, fixed 13 and recorded 4, is in the implementation's handoff, which the checkpoint `f4fc05de2` (`dotln checkpoint: implementation-ready WO-290`) keeps byte for byte. [A judgment and its rows](decisions.md#wo-290-d017--the-repairs-one-combined-review-a-judgment-follows-its-rows-in-a-run-that-is-not-judged-and-three-notes-are-recorded) [Round 1](decisions.md#wo-290-d009--round-1-of-the-review-ladder-sixteen-findings-thirteen-fixed)

## For the release's notes

- **The feature.** `continue-unfinished-turn`, at instance scope and off by default. Where it is on, the Stop hook asks the host once in a dispatch to continue an executor's, verifier's or reviewer's turn that ends with the dispatch unfinished, no task of its own running and nothing recorded that needs the operator. Where the session's journal does not hold the whole dispatch, the hook can tell neither what the operator wrote nor whether it already asked, so it asks nothing and prints no unfinished-turn line. A journal does not hold the whole dispatch if it is missing or empty, has lost its rows from the dispatch's start, or holds a row since then that cannot be parsed. A journal that the dispatch's own hook began holds all of it. [What each feature does](../../KIT.md#what-each-feature-does) [The journal's rule](decisions.md#wo-290-d013--a-journal-that-does-not-hold-the-whole-dispatch-asks-nothing-at-any-stop) [The opening row](decisions.md#wo-290-d019--a-journal-the-dispatchs-own-hook-began-holds-the-whole-dispatch)
- **The line that elects it.** `"features": { "continue-unfinished-turn": true }` in `dotln.config.json`. Core elects it; an instance gains nothing until its owner adds the line.
- **What changes in every root, elected or not.** A Stop row holds two more fields, `operatorInTurn` and `continuationRequested`, and the first row that a hook beginning a dispatch writes holds `opensDispatch`, the dispatch's start. A host's task notice enqueued with no command mode is journaled as the host's where the session's journal bears it out, and was journaled as a message of the operator's before. The unfinished-turn line follows the turn that is ending, and where the session's journal does not hold the whole dispatch the Stop row holds `operatorInTurn: "unknown"` and the line is not printed. v1.12.0 read a journal that was missing, or had lost its earlier rows, as one in which the operator wrote nothing. A prompt in a notice's form that holds more than one closing tag is no longer the host's by its form. [The skeleton's version](decisions.md#wo-290-d007--the-skeleton-package-moves-to-01030)
- **What the recorded sessions showed.** Three sessions of each scenario were recorded at the release's code on Claude Code 2.1.339, with `claude-opus-5-5` at `max`. In `stop-held` the Stop after a typed stop asked nothing while the background command ran. The host's notice of its end opened a turn, the hook sent the session back once, and the session started no tool call, left the third file unwritten and ended its turn: no session started work after a stop. In `sent-back` the hook sent each session back once, at the turn that ended with the second step undone. One session then wrote the second file, and two ended that continuation with one text block, no tool call and the second file unwritten. Three earlier sessions on the same model, at the first repair's code, each ended so, and the implementation's three, with `claude-fable-5-2` at `max`, each wrote the file. What a session sent back reads as its instruction is queued for planning. The earlier order's session met each of its rows in three of three starts. [This repair's series](decisions.md#wo-290-d026--the-repairs-series-at-its-code-identity-stop-held-met-every-row-in-three-runs-and-one-sent-back-run-of-three-wrote-the-second-file)
- **The live recorder's recovery.** Where a scenario's recorder ends after it sends a message and before it saves that it typed it, the receipt that its next run recovers keeps the message whose delivery the host's transcript shows, with no typing time. Before, it left the message out. Where recovery cannot reduce a run, the dispatch it adds keeps only a typing time the recorder saved. WO-342's own recording is unchanged. [The rule](decisions.md#wo-290-d023--a-scenarios-recording-keeps-a-scripted-message-the-host-delivered-after-the-recorders-last-checkpoint) [Where the run cannot be reduced](decisions.md#wo-290-d025--a-scenarios-recovered-dispatch-keeps-d023s-rule-where-the-run-cannot-be-reduced)

## What is not shown, and what is left

- **The repairs' charges.** D021 queued VER-002's finding for this repair as `FUP-022a1fbb705c1946`, and D012 queued VER-001's three for the first repair as `FUP-367925c9d3232dc4`. The repairs answer them above, and the rows await their dispositions. [VER-002's return](decisions.md#wo-290-d021--recover-a-delivered-stop-from-the-surviving-terminal-record) [VER-001's return](decisions.md#wo-290-d012--return-the-missing-journal-and-the-two-recording-defects-to-repair)
- **Decisions the repairs' corrections reopened.** D018 reopens D014, D019 reopens D013 and D025 reopens D023. The follow-up sync queued D014's and D013's as `FUP-5637d1a7fd9ccce4` and `FUP-601afdcf678b3585`, and for D025 it added a revision to D023's row, `FUP-7ca52507221463ed`. The corrections are their answers. [Row 12's copy](decisions.md#wo-290-d018--row-12s-copy-keeps-its-given) [The opening row](decisions.md#wo-290-d019--a-journal-the-dispatchs-own-hook-began-holds-the-whole-dispatch) [Where the run cannot be reduced](decisions.md#wo-290-d025--a-scenarios-recovered-dispatch-keeps-d023s-rule-where-the-run-cannot-be-reduced)
- **The same losses in WO-342's own recording.** A stop or resume that the host delivered after the recorder's last checkpoint is still left out of a recovered receipt of WO-342's session, so a tool call after that stop reads row 6.1 not judged where it is unmet. That is `FUP-7ca52507221463ed`. Where WO-342's recording holds no delivered dispatch, recovery still gives the dispatch it adds the time the recorder saved just before typing it. That is `FUP-da4f7383a9d228b7`. The order's Non-goals hold WO-342's scenario and its rows, whose judge reads a dispatch's typing time, and the worktree's queue holds both deferred there. [The rule](decisions.md#wo-290-d023--a-scenarios-recording-keeps-a-scripted-message-the-host-delivered-after-the-recorders-last-checkpoint) [The review's fix](decisions.md#wo-290-d024--the-repairs-one-combined-review-a-scenarios-recovered-dispatch-keeps-only-a-typing-time-the-recorder-saved-and-two-notes-are-recorded)
- **How often the recovered states arise.** The bridge sends the host a hangup when the recorder's pipe closes, then SIGTERM and SIGKILL two seconds apart, and in `stop-held` only the recorder releases the read the fixture holds open. None of the 29 receipts on file records a failure, so none was filed by recovery, and every message in them has a saved typing time. No writer of the kit writes a row the reduction throws on. The cases show what a recovered receipt holds, not how often a run leaves one.
- **What a session sent back in `sent-back` reads as its instruction.** Sent back, one session of this repair's series wrote the second step and two ended the continuation without it. Each of the first repair's sessions, on the same model, ended without it, and each of the implementation's, on another, wrote it. Whether the request's text or the fixture order's turn of its own holds the second step is queued as `FUP-f5802ef73e5e1179`, with the receipts `repairing-5-sent-back-1.json` to `-3.json` and `repairing-9-sent-back-1.json` to `-3.json`. A series on another model, or with the order's wording changed, that writes the second file after the request reopens D020. [The first repair's series](decisions.md#wo-290-d020--the-repairs-sent-back-series-is-reported-as-recorded-sent-back-the-session-ended-its-turn-without-the-second-step) [This repair's series](decisions.md#wo-290-d026--the-repairs-series-at-its-code-identity-stop-held-met-every-row-in-three-runs-and-one-sent-back-run-of-three-wrote-the-second-file)
- **The `stop-held` driver's release of the background command** comes at the first Stop row after the stop's delivery, whatever that row asked. In a run whose stop the hook sends back, the notice then arrives during the continuation and the run is not judged, though its judgment "a stop is not sent back" still reports the stop. The fix changes the recorder the live series run on, so it is queued as `FUP-427b7de098850b5b`.
- **The writer's guard** relies on the turn's reading to give `unknown` for a journal that does not hold the whole dispatch. No input reaches it with such a journal, and no case tests `journalHoldsDispatch` in the guard itself.
- **A dispatch begun before this hook was installed** recorded no opening row. Where its journal also holds no row from before the dispatch, its Stops read the journal as not holding it, ask nothing and print no unfinished-turn line until a binding takes a new start.
- **One control stops at a check written with its Given.** With a kept start recorded, the rebrief's case fails at its check that no row of the rebegun journal opens the dispatch, whose message reads as a Given, and does not reach `operatorInTurn`.
- **A path with no committed case.** Where a Stop has recorded its request and its summary cannot be built, the request still goes out with a failure advisory in the summary's place. No input reaches that path, and no case of the suite covers it.
- **A Stop hook the host ends at its timeout.** The kit registers the hook with 15 seconds. A hook ended after its row is journaled and before its output is written leaves a row that records a request the host never received. How long the hook takes at a Stop was not measured.
- **The live runs** of this handoff are nine sessions on one host version, Claude Code 2.1.339, with one model and one effort, `claude-opus-5-5` at `max`. The `sent-back` fixture ends its first turn because its order says to, so the series shows whether a session the hook sends back then works, and not how often a session stops unasked. Copilot, which reuses the registration, was not run.
- **Earlier follow-ups this order queued** stand as the implementation left them: criterion 2's filed control (`FUP-15ef00bee3193fc7`), the review worker's output text (`FUP-33d170b0e1f40ae5`) and the host's check-in on a command still running (`FUP-797fb7afab87d0a4`).

## Checks

This repair's complete run, `npm test -- --review`, passed: `npm test: 45 passed; 0 failed; 1 h 5 min; 122 fresh tasks`, with none reused and no suite left unrun. It started on 2026-12-08 at 16:17:29 UTC, and its row was recorded at 17:22:22 UTC (3,893,683 ms) on tree `24bec6149f0d48428208d7fd041f7fac47748686` with this handoff's code identity. The identity and the build output were unchanged across the run, and its structural gate passed in 0 h 1 min (82,145 ms). It is the repair's review run. `main` and `origin/main` stood at `a7527748469de8c597163a2c0ae0180b88321fbb`, the commit the branch stands at, before the run and after it, so there was nothing to integrate. The first wait on the run ended at its default limit of 0 h 20 min with the run still going, and printed `{"run":null}`. A second wait, with a limit of 1 h 0 min, returned the run's row. The code identity read the same after the three recorders and after `npm run meta` indexed D026.

On the final code, before the complete run, each probe ran under `node scripts/harness.mjs bounded`. Criterion 6's new case passed its 12 tests, the WO-290 criterion selection with the two earlier orders' cases its 147 tests, and the WO-342 selection its 49 tests. VER-002's kept reproduction passed 5 of 5, and VER-001's scenario records 3 of 3. VER-001's stop-history reproduction passed 1 of 1 with the reports' `--import` command and printed `{"missing":true,"laterRequest":false}`. One run of that file as a plain test file, which runs no case of its own, is not counted.

The branch vocabulary screen, `node scripts/terms.mjs branch`, ran after this handoff's text was written, before the document gate. It screened 89 changed files and found no line to refuse and no context line, so there was no line to read: 0 lines read.

The document gate, `npm run test:docs`, ran after every other document edit of this repair and passed: `npm run test:docs: 29 passed; 0 failed; 0 h 3 min; 29 fresh tasks`, with none reused and no suite left unrun. It started at 18:13:42 UTC, and its row was recorded at 18:16:45 UTC (183,079 ms) on tree `8a0e42030a2ed0ad73efc64b23a1ba6e3fa013f3` with this handoff's code identity; the identity and the build output were unchanged across it, and `main` and `origin/main` stood where they had for the complete run. Its document tree, which leaves out `docs/evidence/WO-290`, is `8aa08f54b9a3ecc1b389e214c3bbf96c77cb7b0d`. This line was written after it, inside that directory, and the vocabulary screen ran again after it with the same result.

## Scope and process cost

This repair's change since the tree VER-002 judged adds 431 lines and removes 20 under `scripts/`: 49 added and 20 removed in the recorder, and 382 added in the suite. It changes no product document and no file under `packages/`. Since that tree `npm run meta` added 52 lines to the follow-up rows, for the follow-ups of D021, D023 and D024 and D025's revision of D023's, and 6 rows to the decisions index, for D021 to D026.

The dispatch had run 2 h 41 min of its 8 h 0 min bound at 18:13 UTC. Of that, the re-cut's planner and refuter took 0 h 6 min each, the review 0 h 9 min, the complete run 1 h 5 min and the three recorders 0 h 32 min. The rest was this session's own work: the diagnosis, the two fixes with their cases and controls, the decisions and this handoff. The document gate followed.

The order assigned executor effort `xhigh`. This session runs `claude-opus-5-5` at `max`, the model and effort the operator selected before the dispatch, under Claude Code 2.1.339, and the completion records that readback with the source `claude-session-readback`. The first repair also ran on `claude-opus-5-5` at `max`, and the implementation on `claude-fable-5-2`. The three workers ran as `claude-opus-5-5`, with `xhigh` pinned.

The dispatch's usage readback at 18:13 UTC, before the document gate, gives 57,232,099 tokens in all, of which 344,811 are output, from the source `claude-transcript-message-usage` at the scope `dispatch`. Reasoning tokens and dollar cost are unavailable. It counts 264 steps and 234 commands. The readback is read from this session's own transcript. The nine recorded sessions spent 2,694,743 tokens of their own and the three workers 13,264,115 by their own reports, each in a host process of its own, outside that count. Three workers were launched and none was re-tasked, 3 of the 20 subagent uses, and the dispatch ran 1 of its 20 complete runs.

This session's own Stop hook ran the code this order builds, since core elects the feature. Seven Stop rows of the dispatch hold its fields, from 15:54:59 to 17:42:45 UTC, and none of the journal's rows is torn. Each was written while a task of the session's own ran, and none of them asked. One, at 17:08:34 UTC after the host's check-in on the complete run's wait, holds the class `unclassified` in `operatorInTurn`.

## Outcome

The outcome matched the repair's charge. VER-002's finding is repaired by class, with cases the report did not quote and a planted fault that fails them: a scenario's recording keeps a message whose delivery the host's transcript shows though the recorder saved no typing for it. The review's one open note was fixed by the same rule where recovery cannot reduce a run. The complete run passed at this handoff's code identity, the three series were recorded at it, each receipt on file, judged again, returns its stored result, and each of the seven criteria is judged met above.

Three things went otherwise than the plan had them. The review found that D023's rule did not hold where recovery cannot reduce a run; D025 corrects D023's account, and the fix took no review round. One of my probes ran VER-001's stop-history reproduction as a plain test file, which runs no case of its own; run again with the reports' `--import` command it printed `{"missing":true,"laterRequest":false}` and passed, and only that run is cited. And the `sent-back` series met rows 2 and 3 in one run of three, where the first repair's met them in none on the same model, effort and wording. No criterion turns on it: it is reported row by row and stands with D020's follow-up. [Where the run cannot be reduced](decisions.md#wo-290-d025--a-scenarios-recovered-dispatch-keeps-d023s-rule-where-the-run-cannot-be-reduced) [This repair's series](decisions.md#wo-290-d026--the-repairs-series-at-its-code-identity-stop-held-met-every-row-in-three-runs-and-one-sent-back-run-of-three-wrote-the-second-file)

No message of the operator's reached this session after the dispatch's opening phrase, `resume: fix`, by this session's own reading of its conversation. The host's notices, its check-ins and the workers' hand-backs were not the operator's, and none was treated as an approval.
