## Release overview

An operator can send a message while a session is still working, and the host gives the session nothing about when it was written. A session then reads the message as a reply to what it said last, which the operator may not have seen. From this release the prompt hook marks such a message. When it observes an operator's message and the session's journal holds no Stop after the prompt before it, the message's context gains one line that says so, with the time the hook observed the message. The session can place the message among its own replies by that time. This is for anyone who sends follow-ups to a working session, in core or in an instance.

## Read before upgrading

The line reads `DotLn: at hook observation time <time>, this session had no recorded Stop after its preceding prompt.` The time is the hook's own clock in UTC, in the form `2026-12-01T16:54:08.024Z`. The line states what the journal shows and nothing more. It does not say when the operator wrote the message, whether a turn was running, or what the operator or the session had read. A message without the line carries no information either way: the hook stays silent after a recorded Stop and in every case where it cannot place the message.

Nothing is refused, and no command, record type or stop is added. An instance gets the line by taking the release in the usual way, and no setting turns it on.

The session journal gains two fields. A prompt row records a position in the host's transcript for that prompt, as the file's device, inode and a byte offset (`transcriptCursor`). The session hook's row for a session start records `turnReset` when the host reports a startup, a resume or a clear. Both stay in the ignored local journal, and neither holds a path or any prompt text. A journal written before the update is still read. Its prompt rows hold no position, so the hook finds the preceding prompt by its recorded digest and gives no line where it cannot.

The line comes from the prompt hook that Claude Code runs. A Codex session has its own prompt handler and gets no line.

## Substantive changes

**When a message gets the line.** The message is the operator's, the journal holds an earlier prompt row of the session with no Stop row after it, and the transcript holds no interrupt after that prompt. The preceding prompt is the last one the hook journaled, whoever sent it: an operator's message, a host task notification or a worker's hand-back.

**When it gets none.** The first prompt of a session. A prompt after a recorded Stop. A prompt after either of the host's interrupt rows, `[Request interrupted by user]` or `[Request interrupted by user for tool use]`. A prompt after the host starts, resumes or clears the session, while a compaction keeps the interval. A host task notification or a worker's hand-back. Any prompt where the journal or the transcript cannot be read: a missing file, one that is not a regular file, an input that names no transcript, or a line that is not JSON after the preceding prompt.

**One reading of the transcript.** The hook reads the transcript once for the line, for the message's journaled route and for the observed-facts block, and the block prints the same time as the line. A record larger than 1 MiB inside the interval is read on its own and checked, so a large tool result does not hide the line and an interrupt inside a large row is still seen.

## Progressive polish

Forty hook fixtures cover the twelve conditions the order names and the cases found in review: repeated words, queued delivery, journals from before the update, cut-short and oversized records, session restart and compaction. The execution guide's Discipline section says what the line states and what it leaves unknown.

## Evidence and compatibility

This release is v1.8.1, prepared on `main` at v1.8.0. The changed component is `@dotln/skeleton` 0.98.1, and the hook protocol admits the same inputs as before. The complete review run passed all 45 suites at the reviewed code identity. The verification found the criterion met and planted each fault the order names in a copy of the hook, where each failed exactly the cases it should. The final review ran the twelve criterion cases again on the integrated tree. [Verification](../../verifications/WO-335/VER-001.md), [final review](FINAL-001.md) and [control results](../../evidence/WO-335/decisions.md#wo-335-d002)

On a starter updated to this source, Claude Code 2.1.333 delivered the line on a second prompt supplied through its native input stream while the first prompt's tool call was open. The journal recorded that prompt's route as `unknown`, so the line does not depend on the route. There the hook's row came 1.9 s after the host queued the message and just before the host removed it from its queue. In the one session on record in which the operator typed the message, on 2.1.330, the hook's row came before the host's queue row. [Starter observation](../../evidence/WO-335/episode.md) and [final-review probes](../../evidence/WO-335/final-review-001-probes.md)

Known limits. The two interrupt rows are the host's private format, observed in the first form on 2.1.317 to 2.1.332. If a host words an interrupt differently, the line can follow an interrupted turn. A turn that goes on after a recorded Stop has that Stop behind it, so a message sent during it gets no line. A message the host queues and hands to the hook only after the turn's Stop gets none either. Two cases are boarded for planning and both fail towards silence: a queued message that the host removes at an interrupt and the operator sends again in the same words, where the next follow-up gets no line if no hook saw the queued message; and the rules that find where a preceding prompt begins, which a simpler rule could replace. No Copilot session was exercised. [Decisions](../../evidence/WO-335/decisions.md#wo-335-d010)
