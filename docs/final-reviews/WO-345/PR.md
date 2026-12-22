# :sparkles: Count only worked time at the dispatch bound and continue a stop by its phrase

**Before** The dispatch bound counted the operator's wait as worked where a helper ended after the turn or the host paused inside it, and it refused the lifecycle phrase sent after a stop.

**Now** A gap of more than 10 minutes with no tool call open counts for nothing, and the phase's lifecycle phrase sent again after a stop continues the dispatch by one more allotment, which the kit records.

**For example** Read over the journals of WO-301's dispatch of 2026-12-10, 20 h 42 min elapsed, the standing gives 4 h 31 min worked where it gave 20 h 42 min.

**For maintainers** idleTime in scripts/lib/dispatch-bound.mjs reads a gap as idle whatever row begins it, and over 569 kept journals it reads 278 h 40 min idle where main reads 145 h 5 min.

## Read before upgrading

- **After a stop at the dispatch bound, the phase's lifecycle phrase sent again continues it by one more allotment.** Do nothing; a root that sets dispatch-bound to advise or off sees no change.
- **A DispatchBoundAccepted event that a phrase records holds phrase and no capture or captureHash.** Read boundAcceptances\[\].phrase from status --json in a program that reads captureHash.
- **A model request of more than 10 minutes that makes no tool call reads as a pause, so the bound no longer counts it.** Read the standing, which prints the worked time and the elapsed time where they differ.

## Check before you merge

- **The phrase also continues a verification and a final review, past the next and fix that the order's design names.** Read WO-345-D004 in docs/evidence/WO-345/decisions.md and the table under Accept an overrun in docs/KIT.md.
- **Production source gains 466 lines and loses 108, where the order estimated 60 to 90 added.** Run git diff --numstat over scripts/lib, scripts/resume.mjs and the src of packages/compiler and packages/skeleton, and read handoff-1.md.
- **Recorded Claude Code and Codex sessions went on with the order's work once the phrase was taken, one after reading 22 s.** Read docs/evidence/WO-345/recorded-sessions.txt and part 4 of docs/evidence/WO-345/repair-1.txt.
- **A phrase's acceptance attests a Claude readback for a Codex thread whose environment holds CLAUDE\_EFFORT.** Read part 5 of docs/evidence/WO-345/FINAL-001-probes.txt and WO-345-D017, which boards the fix.
- **The phrase is read from a journal that a session can write, so it is evidence and no guard against a forged row.** Read the paragraph on the bound's refusal in docs/AI-HARNESS-SECURITY.md.

## What the final review changed

- **Decisions WO-345-D017 and D018 and FINAL-001-probes.txt join the order's evidence, and the index and register follow.** Each of the 2 defects met and not fixed has a named follow-up and a kept reproduction.

## Not checked

- **No live session was started in this review, so a model's use of the stop's new words rests on the recorded sessions.** A session can still spend calls on the bound before it works, as one live Codex session did for 22 s.
- **A wait directly after a call that was cancelled, interrupted or died with its session, as WO-345-D009 to D011 record.** The host writes no row for such a call, so the wait reads as worked and can stop a dispatch within its bound.
- **A model request of more than 10 minutes that makes no tool call, which WO-345-D002 records as read idle.** A dispatch can run past its bound unnoticed for the length of such a request.
- **A session started inside a target's worktree and a Codex session whose project hooks are not trusted (WO-345-D015).** No hook journals the phrase there, so the command refuses it until the session records the operator's words.
- **Copilot's response to a stopped dispatch, since the account's policy refused both launches of its CLI (WO-345-D007).** Its prompt hook is Claude's registration, which is proven for the phrase by reading alone.

[All unchecked items in the final review](FINAL-001.json)

## Still open

- WO-345-D007 — **Record one Copilot CLI session stopped at a fixture bound and sent its phrase again, once the account admits the CLI.** A session entering on a lifecycle phrase after a recorded stop is again recorded diagnosing before it works.
- WO-345-D009 — **Journal the host's session end and a worker's cancellation, so that a call which died with either reads as over.** A phase is recorded stopped at its bound for a wait that followed a killed session or a stopped worker.
- WO-345-D015 — **Journal a lifecycle phrase in a session started inside a target's worktree, whose prompt hook records only the controls.** A control's answer is lost or late because the hook journals first.
- WO-345-D017 — **Take the acceptance's effort and readback source from CLAUDE\_EFFORT only where the session's host is Claude Code.** An order's log holds a DispatchBoundAccepted whose actor pairs another harness with claude-session-readback.
- WO-345-D018 — **Let the host-scratchpad grant cover the scratchpad that Claude Code prints for a session in its current layout.** A second role session is recorded refused at the scratchpad its host printed.

## After the merge

Run `npm run release -- close WO-345 --publish` from the main checkout.

## How it was judged

| Criterion | Verification | Final review |
| --- | --- | --- |
| 1 | met | met |
| 2 | met | met |
| 3 | met | met |
| 4 | met | met |
| 5 | met | met |

[VER-001](../../verifications/WO-345/VER-001.md) failed.

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-22T18:46:11.864Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-345/executor | 6 h 42 min | 190,435,171 | unknown | 1,020 | 1,110 | 0 | 0 |
| WO-345/verifier | 0 h 36 min | 36,141,092 | unknown | unknown | 268 | 0 | 0 |
| WO-345/reviewer | 0 h 0 min | 116,265 | unknown | 65 | 116 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-345.

<!-- dotln-process-meter:end -->
