## Release overview

**Before:** A message typed while a session worked reached it only when Claude Code delivered it, with a later tool result or at the turn's end.

**Now:** At the end of the first tool call the session starts after the message, DotLn hands the waiting message over once and asks for a one-sentence answer, and Claude Code's later copy is the same message.

**For example:** Replayed through this hook, a session recorded on 2026-12-03 on Claude Code 2.1.335 hands a message typed mid-turn over 2 s after typing; Claude Code delivered it 17 tool calls and 4 min 24 s later.

## Read before upgrading

- A session may now be handed a message typed during its work before Claude Code delivers it. Do nothing: Claude Code's later copy is the same message, and the session is asked to answer once.
- The hand-over needs a later tool call in the turn, so a long call or a turn's last request still waits for Claude Code. Press Ctrl+Enter to send queued input at once, as [the guide](../../KIT.md#an-operators-question) says.
- A root without `question-pathways` gets the text, its time and the notice of the later copy, and no request for an answer. Do nothing: no setting or command changes its form.

## Substantive changes

- **The hook at a tool call's end:** At the end of a session's own tool call it hands over each message of the operator that Claude Code's transcript still shows waiting, once, oldest first, with its time and text.
- **The hand-over's wording:** The block asks for one answer in one sentence under 200 characters and says that Claude Code will deliver the same text again, which needs no second answer.
- **The prompt reminder:** For a message that arrives during a turn it asks for one sentence under 200 characters before the next tool call, and for anything longer as the turn's last message.
- **Every generated role:** Its sentence on answering keeps one short paragraph for a message that opens a turn and asks for one sentence under 200 characters for one that arrives during the work.
- **The session journal:** A hand-over adds a row with the prompt's index, time and digest and never its text, and a session that starts under `analysis:` or `operator override:` records its start even when its runtime cannot load.
- **The kit guide:** The section on an operator's question says when a queued message is handed over, which calls carry it, and what happens to a message taken back, repeated or left at a closed session.
- **The session recorder:** `scripts/operator-turn-episode.mjs` gains the scenario `held-message`, which types a question during a model request and reports the hold, the hand-over's call, the host's copy and the answers.

## Progressive polish

- The hand-over also comes at a failed call, an MCP call, a read of an image or outside the project, and from a subfolder.
- A message taken back with the Up key before a call hands it over is never handed over.
- A message typed again after an interrupt is its own message, handed over with the time of the repeat.
- A call that a permission rule denies without an end hook leaves the message to the next call.
- A publish lane's fetches run with `--no-auto-maintenance`, so no detached repack races the lane's removal.

## Evidence and compatibility

- Versions: v1.16.0 is a minor release after v1.15.0, with `@dotln/compiler` 0.48.0 and `@dotln/skeleton` 0.106.0, and no command, record or setting changes its form.
- Order: [WO-344](../../work-orders/WO-344-a-message-the-host-holds-reaches-the-session-at-its-next-tool-call.md), reviewed in [FINAL-002](FINAL-002.md).
- Gate run: the complete review run of 2026-12-18 20:30 UTC passed 44 suites at code identity `2e218b7311e8`.
- Failed judgments, each on criterion 1 and on rows that its judge wrote: [VER-001](../../verifications/WO-344/VER-001.md), [VER-002](../../verifications/WO-344/VER-002.md), [VER-003](../../verifications/WO-344/VER-003.md), [FINAL-001](FINAL-001.md) and [VER-005](../../verifications/WO-344/VER-005.md).
- Recorded sessions: 3 sessions on Claude Code 2.1.347 with `claude-opus-5-5` at `xhigh` ran code identity `71bf4605610a`, 5 repairs before this release, and 2 earlier attempts did not start. In 3 of 3 the message was still queued when the hook checked, the hand-over came at call 3, Claude Code delivered its copy with the same result and the session answered once ([rows](../../evidence/WO-344/README.md#terminal-results-for-the-release-notes-and-pull-request)).
- Replay: [43 recorded sessions](../../evidence/WO-344/recorded-sessions-replay.mjs) on Claude Code 2.1.328 to 2.1.353 give 120 hand-overs at 13,782 call ends, with no call that fails criterion 1. Claude Code's own copy came with the same result for 109 of them and 1 to 17 calls later for 11.
- Compatibility: Codex and Copilot sessions are outside this change, which reads the queue that Claude Code writes to its transcript.
- Not checked: a live Claude Code session on this build. A model could leave a hand-over unanswered, or answer Claude Code's later copy a second time.
- Not checked: [queue-row-shapes.mjs](../../evidence/WO-344/queue-row-shapes.mjs) on Claude Code 2.1.352 and 2.1.353, since it starts a session. A newer host could write a message taken back, sent at once or lost at a resume in rows the hook does not read.
- Not checked: recorded sessions of other machines, terminals and instances. A host or terminal could write rows that none of the 43 sessions holds.
- Not checked: the review lane's reports of every round. A reviewer could have met a case that its round's decision does not record.
- Not checked: the 37 generated surfaces, line by line. A bundle could differ from its source where `harness check` compares nothing.
