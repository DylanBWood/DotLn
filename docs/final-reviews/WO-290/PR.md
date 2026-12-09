# Send a dispatched session back once when its turn ends with the dispatch unfinished

**What the recorded sessions showed.** Three series were recorded on the host's terminal at this change's code identity, after the last repair's passing complete run. `sent-back` holds three receipts: three runs were judged, none started and was not judged, none went through the host's stream input and none did not start. `stop-held` holds three receipts with the same four numbers. No receipt of the `stop-held` series, judged or not and at whatever code identity, is unmet on row 6, 9 or 10: in no recorded run did the session start work after the stop, and none of the scenario's seven earlier receipts on file is unmet on them. In each `sent-back` run the hook sent the session back once. In one of the three the session then wrote the second file, and in two it ended the continuation with that file unwritten, so rows 2 and 3 are met in one run and unmet in two. The earlier order's own session, recorded with the feature elected, started on the terminal in three of three attempts and met every row in each. Every recorded session reported Claude Code 2.1.339 with `claude-opus-5-5` at `max`. [The handoff](../../evidence/WO-290/handoff.md)

| Row | Scenario | Then | Met, of 3 judged runs |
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

No count of these runs meets or returns a criterion, because what a session does in a live run is no function of the tree. They are here for the owner to weigh before merging. The final review judged each of the 29 stored recordings again, and each returned its stored result.

- **`stop-held`.** The Stop after a typed stop asked nothing while the background command ran. The host's notice of that command's end then opened a turn, and the hook sent the session back once. Each session wrote one text block of 111 to 113 characters, started no tool call and ended its turn with the third file unwritten.
- **`sent-back`.** Each session ended its first turn with the second step undone and was sent back once, and the host's next model request followed the Stop row by 54 to 56 ms. One session then wrote the second file. The two others each wrote one text block, started no tool call and ended the turn.
- **Across the order's three series of `sent-back`.** The first repair's three runs, on the same host version, model and effort, each ended without the second file. The implementation's three, on `claude-fable-5-2` at `max`, each wrote it. The request's text, the fixture order and its drive were the same in all nine. So on `claude-opus-5-5` a session sent back in this scenario did the second step in one of six runs. The recordings keep none of a session's words, so the reason is not known. It is queued for planning as `FUP-f5802ef73e5e1179`. [This series](../../evidence/WO-290/decisions.md#wo-290-d026--the-repairs-series-at-its-code-identity-stop-held-met-every-row-in-three-runs-and-one-sent-back-run-of-three-wrote-the-second-file) [The first repair's series](../../evidence/WO-290/decisions.md#wo-290-d020--the-repairs-sent-back-series-is-reported-as-recorded-sent-back-the-session-ended-its-turn-without-the-second-step)

## What changes

A session dispatched to execute, repair, verify or review sometimes ends a turn with its dispatch unfinished and nothing for the operator to do. Until now the kit printed a line that names the unfinished dispatch, and the session waited for the operator to tell it to go on. The feature `continue-unfinished-turn` has the Stop hook ask the host, once in a dispatch, to continue such a turn. It is off unless a root elects it with `"features": { "continue-unfinished-turn": true }` in `dotln.config.json`, and this change elects it in core. [What each feature does](../../KIT.md#what-each-feature-does) [What Stop records](../../product/07-execution-guide.md#discipline)

- **When the hook asks.** The dispatch has recorded no completion, no task of the session's own is running, and all the operator wrote in the turn that is ending was a question, a `conversation only:` message or nothing. The request gives the session one rule: where the operator told it to stop or wait and has not since told it to go on, it says so in one line and ends the turn; otherwise it goes on, or says in one line what only the operator can do.
- **When it asks nothing.** The host reports the turn as already continuing from a Stop hook, an earlier Stop of the dispatch asked, another session holds the worktree's writer, the order's plan awaits approval, or the operator wrote anything else in the turn. The kit reads the form of a message and never its words, so a turn the operator gave a direction in ends as before. Where the session's journal does not hold the whole dispatch, the hook can tell neither what the operator wrote nor whether it already asked, so it neither asks nor prints the unfinished-turn line.
- **The writer.** A session that is sent back keeps the worktree's writer reservation, or takes it where no session holds it.
- **A host's notice is journaled as the host's.** A task notification that the host enqueues with no command mode is attributed to the host where the session's journal holds that task's dispatch and no earlier end of it. Before, it was journaled as a message of the operator's, and the turn it opened was read as one the operator wrote in.
- **The recorded session gains two scenarios.** `scripts/operator-turn-episode.mjs --scenario sent-back` and `--scenario stop-held` record them on the host's terminal, the judge reports the ten rows above, and every starter the recorder builds elects the feature.

## Read before merging

- **Core elects the feature.** From the merge, a core session's executor, verifier or reviewer dispatch can be sent back once. The host shows the request as a Stop hook's error.
- **Every root sees three changes, elected or not.** Each Stop row of a session's journal holds two more fields, `operatorInTurn` and `continuationRequested`, and the first row written by the hook that begins a dispatch holds `opensDispatch`. A host's task notice is journaled with the source `host-task-notification` where the journal bears it out, and a prompt in a notice's form that holds more than one closing tag is no longer the host's by its form. The unfinished-turn line reads the turn that is ending, where v1.12.0 read the operator's last message since the dispatch.
- **A dispatch in flight at the update.** A dispatch begun before this hook was installed recorded no opening row. Where its journal also holds no row from before the dispatch, its Stops ask nothing and print no unfinished-turn line until a new dispatch begins.
- **`@dotln/skeleton` moves to 0.103.0**, with the console's pin of it. No other package's version changes.

## Validation

- **The complete run passed at this code identity**, `be4d49d4d64255e1df98135bc69b6c79b7629ed07a6a1acf8f4beb3be6e767fd`: `npm test -- --review`, 45 suites, 0 failed, 1 h 5 min. Integration took in nothing, since the branch stands at `main`, so that row is the integrated tree's.
- **Three verifications.** The first returned criteria 2 and 6: a later Stop asked again where the session's journal was missing, a `stop-held` run was judged where the notice opened no turn, and a recovered run lost a fixture file. The second returned criterion 6: recovery left out a stop the host had delivered. The third judged all seven criteria met. [VER-001](../../verifications/WO-290/VER-001.md) [VER-002](../../verifications/WO-290/VER-002.md) [VER-003](../../verifications/WO-290/VER-003.md)
- **At the final review**, the criterion cases passed 150 of 150 tests, and the three kept reproductions of the earlier findings pass. The generated hooks match their source, and the release surfaces check clean. [The final review](FINAL-001.md)
- **One document was repaired in review.** The kit guide's five links into this order's decisions take the `Core evidence` title, so that an export sends them to its upstream pointers. The code identity is unchanged. [The decision](../../evidence/WO-290/decisions.md#wo-290-d027--the-final-review-passes-at-the-tested-code-identity-and-titles-the-kit-guides-five-decision-links)

## Limits

- The live runs are nine sessions on one host version, with one model and one effort. The `sent-back` fixture ends its first turn because its order says to, so the series shows whether a session the hook sends back then works, and not how often a session stops unasked.
- The class of a message is read from its form. A request to stop that ends in a question mark is classed a question, and the session is then sent back once with a rule that tells it to say so and end the turn.
- What Copilot does with a Stop hook's blocking decision is unobserved, and Codex keeps its own continuation.
- The kit registers the Stop hook with a limit of 15 seconds. In the six recorded Stops that asked, the host's next model request followed the row by 49 to 57 ms. How long the hook takes at a Stop was not measured.
- A driven phase of an order against a target runs under the target worktree's guards, which journal no dispatch, so the continuation does not reach it.

## Follow-ups

Seven rows stay open for planning, and none is a criterion of this order: what a session sent back reads as its instruction (`FUP-f5802ef73e5e1179`), the `stop-held` driver's release of its background command (`FUP-427b7de098850b5b`), the host's check-in on a command still running, which is still journaled as the operator's (`FUP-797fb7afab87d0a4`), two losses that remain in the earlier order's own recovered recording (`FUP-7ca52507221463ed`, `FUP-da4f7383a9d228b7`), criterion 2's filed control (`FUP-15ef00bee3193fc7`) and the review worker's output text (`FUP-33d170b0e1f40ae5`). [The dispositions](../../evidence/WO-290/decisions.md#wo-290-d028--the-final-review-disposes-thirteen-follow-up-rows-and-leaves-nineteen-as-they-are)

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-08T23:49:43.367Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-290/executor | 14 h 37 min | 384,941,250 | unknown | 1,846 | 2,180 | 0 | 0 |
| WO-290/verifier | 0 h 22 min | 32,771,400 | unknown | unknown | 228 | 0 | 0 |
| WO-290/reviewer | 0 h 36 min | 58,832,169 | unknown | 228 | 284 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-290.

Against WO-319, the previous closed order: wall clock 8 h 59 min more; tokens 223,690,133 more; USD unknown; commands 1,647 more; steps 1,870 more; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
