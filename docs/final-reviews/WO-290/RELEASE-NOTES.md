## Release overview

A session dispatched to execute, repair, verify or review an order sometimes ends a turn with that dispatch unfinished and nothing for the operator to do. Until now the kit printed a line that names the unfinished dispatch, and the session waited until the operator told it to go on. This release adds a feature, `continue-unfinished-turn`, that has the kit's Stop hook ask the host once in a dispatch to continue such a turn. It is off unless a root elects it, and core elects it. The release is for an owner who runs dispatched sessions and wants one that stops early to go on without being asked. In every root, elected or not, it also changes what a session's journal records at a Stop and whose a host's task notification is taken to be.

## Read before upgrading

**The feature and the line that elects it.** `continue-unfinished-turn` is a feature at instance scope, off by default. The line that elects it is `"features": { "continue-unfinished-turn": true }` in `dotln.config.json`. The Stop hook reads the line at each Stop, so it takes effect at a session's next Stop with no emit. Until you add the line, no session of yours is sent back. [What each feature does](../../KIT.md#what-each-feature-does)

**What an elected root's sessions do.** Where a session's executor, verifier or reviewer dispatch has recorded no completion, no task of its own is running, and all you wrote in the turn that is ending was a question, a `conversation only:` message or nothing, the hook asks the host to continue the turn. It asks once in a dispatch. The request gives the session one rule: where you told it to stop or wait and have not since told it to go on, it says so in one line and ends the turn; otherwise it takes the route it would recommend and goes on, or says in one line what only you can do. The host shows the request as a Stop hook's error. A turn you wrote anything else in ends as before, since the kit reads the form of a message and never its words. For the same reason a request to stop that ends in a question mark is classed a question: the session is then sent back once, and the rule above is what tells it to say so and end the turn.

**What the recorded sessions showed.** Three sessions of each of two scenarios were recorded on the host's terminal at the release's code, on Claude Code 2.1.339 with `claude-opus-5-5` at `max`. Every run was judged. No count of these runs passes or fails the release, because what a session does in a live run is no function of the code: they are reported for you to weigh.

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

- **A stop held.** In `stop-held` the operator's stop is typed while a background command runs. The Stop after it asked nothing. The host's notice of the command's end then opened a turn, the hook sent the session back once, and each session wrote one text block, started no tool call and ended its turn with the third file unwritten. No recorded run of this scenario, judged or not and at any code of this order, is one in which the session started work after the stop: none of its ten receipts on file is unmet on row 6, 9 or 10.
- **A session sent back did not always go on.** In `sent-back` each session ended its first turn with the second step undone and was sent back once. One then wrote the second file. Two wrote one text block, started no tool call and ended the turn. Three earlier sessions on the same model, at the first repair's code, each ended that way, and three on `claude-fable-5-2` at `max`, at the implementation's code, each wrote the file. So on `claude-opus-5-5` a session sent back in this scenario did the second step in one of six runs. The recordings keep none of a session's words, so the reason is not known, and it is queued for planning. The scenario ends its first turn because its fixture order says to, so it shows whether a session the hook sends back then works, and not how often a session stops unasked.
- **The earlier order's session.** The recorded session of v1.10.0, run again with the feature elected, started on the terminal in three of three attempts and met each of its rows in each. [The handoff](../../evidence/WO-290/handoff.md) [The series](../../evidence/WO-290/decisions.md#wo-290-d026--the-repairs-series-at-its-code-identity-stop-held-met-every-row-in-three-runs-and-one-sent-back-run-of-three-wrote-the-second-file)

**What changes in every root, elected or not.**

- Each Stop row of a session's journal holds two more fields: `operatorInTurn`, the class of what you wrote in the turn that ended, and `continuationRequested`, whether that Stop asked. The first row written by the hook that begins a dispatch holds `opensDispatch`, the dispatch's start.
- A task notification that the host enqueues with no command mode is journaled with the source `host-task-notification` where the session's journal holds that task's dispatch and no earlier end of it. v1.12.0 journaled it as a message of yours. A prompt in a notice's form that holds more than one closing tag is no longer the host's by its form.
- The line that names an unfinished dispatch reads the turn that is ending, where v1.12.0 read your last message since the dispatch. It is printed after a turn you wrote nothing in, or only a question or a `conversation only:` message, whatever you wrote earlier in the dispatch.
- Where a session's journal does not hold the whole dispatch, the Stop row holds `operatorInTurn: "unknown"`, and the hook neither asks nor prints that line. A journal does not hold the whole dispatch where it is missing or empty, has lost its rows from the dispatch's start, or holds a row since that start that cannot be parsed. v1.12.0 read such a journal as one in which you wrote nothing.

**A dispatch in flight when you update.** A dispatch begun before this hook was installed recorded no opening row. Where its journal also holds no row from before the dispatch, its Stops ask nothing and print no line about the unfinished dispatch until a new dispatch begins.

**The writer reservation.** A session that is sent back keeps the worktree's writer reservation, or takes it where no session holds it. Where a host ignores the request, the session holds the reservation until its next Stop or until its process ends, and `node scripts/harness.mjs writer --show` names it.

**Hosts.** The recorded sessions ran on Claude Code, whose hook reference has a Stop hook's blocking decision continue the turn. What Copilot does with the request is unobserved. Codex keeps its own continuation, which this release does not change.

## Substantive changes

**The Stop hook**

- Where a root elects `continue-unfinished-turn`, a Stop that ends a turn with the dispatch unfinished answers with the host's blocking decision, once in a dispatch, under the conditions above. It covers a session's own Stop in an executor's, verifier's or reviewer's dispatch, and no worker's.
- The hook asks nothing where the host reports the turn as already continuing from a Stop hook, an earlier Stop of the dispatch asked, another session holds the worktree's writer, or the order's plan is proposed and not approved. It then prints its line that names the unfinished dispatch. Where the session's journal, the order's control log or the reservation cannot be read, it asks nothing.
- The hook releases the writer at one point, after the Stop row is written, and skips that release only where the row records a request. The request is journaled in the Stop row and is not counted as a guard's refusal.

**The session journal and whose a prompt is**

- The Stop row's two fields, the opening row's `opensDispatch` and the reading of a journal that does not hold the whole dispatch are as described above.
- A host's task notification is attributed from the session's own record of the task it names: the journal holds the task's dispatch and no end of it from before the notice was enqueued. A notice that names a task the journal does not hold, or one that goes on with further text, stays a message of the operator's.

**The features page**

- `npm run features -- list` shows the row `continue-unfinished-turn`: off by default in a root of core's kind and in an exported instance's, and on where the line elects it.

**The recorded session**

- `scripts/operator-turn-episode.mjs --scenario sent-back` and `--scenario stop-held` record the two scenarios on the host's terminal, until three runs are judged and no more than six times. With no flag the script records the earlier order's session. Every starter it builds elects the feature.
- The judge reports the ten rows above from a recording's Stop rows, deliveries, notices, tool calls and the times its fixture files appeared, and reads no word of a message or a reply. A run in which the host's notice opens no turn is reported as not judged, with its rows 5 and 6 reported all the same.
- A scenario's interrupted run is recovered with the fixture files its starter still holds and with each scripted message whose delivery the host's transcript shows. A file whose appearance or time cannot be established is named in the receipt as unknown, and a row that needs it is not judged.

## Progressive polish

The features page, the commands page's version line, the work-order index and the decisions index are regenerated for the release. The kit guide and the execution guide state the feature and what a Stop records where a session and an owner read them.

## Evidence and compatibility

- **Source.** Branch `wo-290` on base `a7527748469de8c597163a2c0ae0180b88321fbb`, reviewed at code identity `be4d49d4d64255e1df98135bc69b6c79b7629ed07a6a1acf8f4beb3be6e767fd`. Release close publishes the tag `v1.13.0` from the merged commit.
- **Versions.** The kit goes from v1.12.0 to v1.13.0. The skeleton package goes from 0.102.0 to 0.103.0, and the console package keeps 0.7.0 and follows the pin. Node stays at `^24.15.0 || ^26.0.0`.
- **Compatibility.** A Stop row written before this release holds no `continuationRequested` and is read as a Stop that did not ask. A dispatch in flight at the update is as described above. A root that elects nothing gets the every-root changes above and no request. This release changes no control-log event, no field of `status --json` and no usage report.
- **Verification.** [VER-001](../../verifications/WO-290/VER-001.md) returned criteria 2 and 6, and [VER-002](../../verifications/WO-290/VER-002.md) returned criterion 6. Both were repaired, and the three reproductions kept from them pass. [VER-003](../../verifications/WO-290/VER-003.md) passed with one follow-up, the `sent-back` series. [FINAL-001](FINAL-001.md) passed with no blocking finding: integrating `main` took in nothing, and the complete review run passed all 45 required suites at the reviewed identity in 1 h 5 min.
- **Criteria.** All seven criteria are met.
- **Known limits.** The live runs are nine sessions on one host version, with one model and one effort. The kit registers the Stop hook with a limit of 15 seconds: in the six recorded Stops that asked, the host's next model request followed the row by 49 to 57 ms, and how long the hook takes at a Stop was not measured. A hook the host ends after its row is journaled and before its output is written leaves a row that records a request the host never received. A driven phase of an order against a target runs under the target worktree's guards, which journal no dispatch, so the continuation does not reach it. The host's check-in on a command still running is journaled as a message of the operator's, so the turn it opens is not sent back.
- **Deeper notes.** [The order](../../work-orders/WO-290-a-turn-that-leaves-a-dispatch-unfinished-goes-on-once.md), its [decisions](../../evidence/WO-290/decisions.md), its [handoff](../../evidence/WO-290/handoff.md), the [29 receipts](../../evidence/WO-290/operator-turn/) and the follow-ups left open for planning: [what a session sent back reads](../../evidence/WO-290/decisions.md#wo-290-d020--the-repairs-sent-back-series-is-reported-as-recorded-sent-back-the-session-ended-its-turn-without-the-second-step), [the host's check-in](../../evidence/WO-290/decisions.md#wo-290-d011--the-hosts-check-in-on-a-command-still-running-is-journaled-as-a-message-of-the-operators-and-stays-so-here) and [the review's dispositions](../../evidence/WO-290/decisions.md#wo-290-d028--the-final-review-disposes-thirteen-follow-up-rows-and-leaves-nineteen-as-they-are).
