# :sparkles: Hand a message Claude Code is holding to the session at its next tool call

**Before:** A message typed while a session worked reached it only when Claude Code delivered it, with a later tool result or at the turn's end.

**Now:** At the end of the first tool call the session starts after the message, DotLn hands the waiting message over once and asks for a one-sentence answer, and Claude Code's later copy is the same message.

**For example:** Replayed through this hook, a session recorded on 2026-12-03 on Claude Code 2.1.335 hands a message typed mid-turn over 2 s after typing; Claude Code delivered it 17 tool calls and 4 min 24 s later.

**For maintainers:** The hook at a tool call's end now reads the session's transcript: its median run is 180 ms in this session against 156 to 192 ms on earlier kits, and `harness-host.ts` grows from 10,663 to 11,213 lines.

## Read before upgrading

- A session may now be handed a message typed during its work before Claude Code delivers it. Do nothing: Claude Code's later copy is the same message, and the session is asked to answer once.
- The hand-over needs a later tool call in the turn, so a long call or a turn's last request still waits for Claude Code. Press Ctrl+Enter to send queued input at once, as [the guide](../../KIT.md#an-operators-question) says.
- A root without `question-pathways` gets the text, its time and the notice of the later copy, and no request for an answer. Do nothing: no setting or command changes its form.

## Check before you merge

- No session is recorded on this build: the 3 on record ran Claude Code 2.1.347 at identity `71bf4605610a`, 5 repairs ago. In 3 of 3 the message was held, handed over at call 3 with Claude Code's copy in that result, and answered once ([rows](../../evidence/WO-344/README.md#terminal-results-for-the-release-notes-and-pull-request)).
- In a replay of 43 recorded sessions, 109 of 120 hand-overs come with the result that carries Claude Code's own copy. The session reads those twice and the 11 others 1 to 17 calls early, and [the replay](../../evidence/WO-344/recorded-sessions-replay.mjs) prints the counts under the bounded wrapper.
- The order was returned 5 times, each time on rows that its judge wrote, and its 6th verification and this review pass. The last part of this text links the 5 failed judgments, and [how work runs §3](../../product/14-how-work-runs.md#3-what-ends-an-order) now returns an order only on what a writer wrote.
- The branch carries 2 changes beside the order's subject: a publish lane's fetch flag and the record of v1.15.0's tag. Each is its own commit: [D038](../../evidence/WO-344/decisions.md#wo-344-d038) gives the flag's reason, and `docs/siblings/tag-observations.json` holds the tag.
- The hook reads the operator's text from Claude Code's transcript at each tool call's end, and journals its digest alone. Rows 3.1 and 3.2 of `scripts/test-harness.mjs` read the journal, and the replay found no text in a journal after 129 hand-overs.

## What the final review changed

- It completed the carried-forward claims of the integration record, [D061](../../evidence/WO-344/decisions.md#wo-344-d061). The record is the reviewer's to complete, and none of the claims rests on the earlier base.
- It added [recorded-sessions-replay.mjs](../../evidence/WO-344/recorded-sessions-replay.mjs) and decisions D064 to D067 to the order's evidence. Criterion 1's supported input is a session's recorded rows, and no script that replays them was kept.
- It changed no source, test or standing document. The code identity stays the one that the complete run and VER-006 judged.

## Not checked

- A live Claude Code session on this build. A model could leave a hand-over unanswered, or answer Claude Code's later copy a second time.
- [queue-row-shapes.mjs](../../evidence/WO-344/queue-row-shapes.mjs) on Claude Code 2.1.352 and 2.1.353, since it starts a session. A newer host could write a message taken back, sent at once or lost at a resume in rows the hook does not read.
- Recorded sessions of other machines, terminals and instances. A host or terminal could write rows that none of the 43 sessions holds.
- The review lane's reports of every round. A reviewer could have met a case that its round's decision does not record.
- The 37 generated surfaces, line by line. A bundle could differ from its source where `harness check` compares nothing.

## Still open

- `FUP-822b012451f0b57d` ([D013](../../evidence/WO-344/decisions.md#wo-344-d013)): a long message's block can pass Claude Code's 10,000-character cap on a hook's context. Reopens when the host changes its cap, or a recorded session is handed a message past it.
- `FUP-2a8564dc6e4a7205` ([D025](../../evidence/WO-344/decisions.md#wo-344-d025)): a Claude print review worker cannot read the inputs its brief pins beside its checkout. Reopens when a Codex review worker cannot read its pinned inputs, or the third pair returns criterion 1 again.
- `FUP-e7eba3c53f2cdbac` ([D057](../../evidence/WO-344/decisions.md#wo-344-d057--a-relaunched-review-reads-the-tree-its-first-launch-pinned)): a relaunched review reads the tree that an earlier launch pinned, and no line says so. Reopens when another review reads an older tree than the one its launcher stands on.
- `FUP-a3bcd1a3a41c6e68` ([D065](../../evidence/WO-344/decisions.md#wo-344-d065--no-session-is-recorded-on-the-build-that-v1160-ships)): no session is recorded on the build that v1.16.0 ships. Reopens when a session on v1.16.0 or later shows a hand-over missing from its turn, or a message answered twice.
- `FUP-0831c6c7c3a81975` ([D067](../../evidence/WO-344/decisions.md#wo-344-d067--the-integration-records-carried-forward-claims-have-no-form)): the integration record's carried-forward claims have no form. Reopens when WO-356 is released without a place for them.

## After the merge

In the main checkout, run `git pull --ff-only`, then type `resume: release close` in a session there, which runs `node scripts/release.mjs close WO-344 --publish`.

## How it was judged

| Criterion | [VER-006](../../verifications/WO-344/VER-006.md) | [FINAL-002](FINAL-002.md) |
| --- | --- | --- |
| 1 | Met | Met |
| 2 | Met | Met |
| 3 | Met | Met |
| 4 | Met | Met |
| 5 | Met | Met |
| 6 | Met | Met |

Failed judgments, each on criterion 1: [VER-001](../../verifications/WO-344/VER-001.md), [VER-002](../../verifications/WO-344/VER-002.md), [VER-003](../../verifications/WO-344/VER-003.md), [FINAL-001](FINAL-001.md) and [VER-005](../../verifications/WO-344/VER-005.md). No criterion is waived.

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-18T23:59:55.142Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-344/executor | 23 h 40 min | 266,699,659 | unknown | 523 | 672 | 0 | 0 |
| WO-344/verifier | 7 h 50 min | 168,832,943 | unknown | 673 | 764 | 0 | 0 |
| WO-344/reviewer | 0 h 58 min | 66,821,588 | unknown | 373 | 468 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-344.

Against WO-318, the previous closed order: wall clock 22 h 35 min more; tokens 255,425,829 more; USD unknown; commands 876 more; steps 1,036 more; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
