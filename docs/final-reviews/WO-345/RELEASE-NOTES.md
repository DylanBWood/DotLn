## Release overview

**Before** The dispatch bound counted the operator's wait as worked where a helper ended after the turn or the host paused inside it, and it refused the lifecycle phrase sent after a stop.

**Now** A gap of more than 10 minutes with no tool call open counts for nothing, and the phase's lifecycle phrase sent again after a stop continues the dispatch by one more allotment, which the kit records.

**For example** Read over the journals of WO-301's dispatch of 2026-12-10, 20 h 42 min elapsed, the standing gives 4 h 31 min worked where it gave 20 h 42 min.

## Read before upgrading

- **After a stop at the dispatch bound, the phase's lifecycle phrase sent again continues it by one more allotment.** Do nothing; a root that sets dispatch-bound to advise or off sees no change.
- **A DispatchBoundAccepted event that a phrase records holds phrase and no capture or captureHash.** Read boundAcceptances\[\].phrase from status --json in a program that reads captureHash.
- **A model request of more than 10 minutes that makes no tool call reads as a pause, so the bound no longer counts it.** Read the standing, which prints the worked time and the elapsed time where they differ.

## Substantive changes

- **The bound's meter** A gap of more than 10 minutes in a phase's journals with no tool call open is idle whatever row begins it, so a wait after a helper's end or a pause inside a turn no longer counts as worked.
- **Lifecycle commands** After a recorded stop, next, fix, verify and final-review go on when the session's journal holds the phrase sent after it, and append one DispatchBoundAccepted for each metric the stop named.
- **The stop's words** A refusal at the bound and a drive's line for it name the two ways to continue first, by saying so or by the phase's lifecycle phrase, and name analysis: last as a pause to ask for.
- **Prompt hooks** Claude's hook journals a lifecycle phrase before it runs its command, and Codex's hook names the phrase on its rows, also during analysis: or operator override: and with worker names on the line.
- **Journal rows** Every row of a worker names the worker by a digest, so a worker's call with no end row is over at that worker's next step or end.
- **Status** While a stop waits, status --json lists the phase's own command among the legal next actions, and boundAcceptances shows the phrase's journal row in place of a capture hash.
- **Recorded sessions** Stopped at a fixture bound and sent the phrase twice, Claude Code and Codex both went on with the order's work on the second, and Copilot is not recorded because the account's policy refused its CLI.

## Progressive polish

- The compiler is 0.50.0, the skeleton 0.109.0 and the harness host 0.48.0.
- The console's self-host fixture reads this order's feedback record.
- docs/KIT.md has a table of what each message sent after a stop at the bound does.
- The sibling record holds v1.18.1's tag and the starter's refresh to it.

## Evidence and compatibility

[WO-345](../../work-orders/WO-345-the-dispatch-bound-counts-worked-time-and-the-operators-phrase-continues-a-dispatch-it-stopped.md) (v1.19.0). Verification ran npm test at 2026-12-22T17:16:02.172Z.

[VER-001](../../verifications/WO-345/VER-001.md) failed.

**Not checked**

- **No live session was started in this review, so a model's use of the stop's new words rests on the recorded sessions.** A session can still spend calls on the bound before it works, as one live Codex session did for 22 s.
- **A wait directly after a call that was cancelled, interrupted or died with its session, as WO-345-D009 to D011 record.** The host writes no row for such a call, so the wait reads as worked and can stop a dispatch within its bound.
- **A model request of more than 10 minutes that makes no tool call, which WO-345-D002 records as read idle.** A dispatch can run past its bound unnoticed for the length of such a request.
- **A session started inside a target's worktree and a Codex session whose project hooks are not trusted (WO-345-D015).** No hook journals the phrase there, so the command refuses it until the session records the operator's words.
- **Copilot's response to a stopped dispatch, since the account's policy refused both launches of its CLI (WO-345-D007).** Its prompt hook is Claude's registration, which is proven for the phrase by reading alone.

[All unchecked items in the final review](FINAL-001.json)
