# :thread: Mark a follow-up that arrived while its session had recorded no end to the turn before it

On 2026-11-23 a session answered a message the operator had sent during a turn as though he had written it after reading the reply that followed. The host holds such a message until a tool boundary or the turn's end and tells the session nothing about when it was written. The kit already held the facts that matter: its prompt hook journals a row for every message, and its Stop hook a row each time the host runs it at a turn's end. Nothing used them.

The prompt hook now adds one line to the context of an operator's message when the session's journal holds an earlier prompt row with no Stop row after it and the host's transcript holds no interrupt after that prompt: `DotLn: at hook observation time <time>, this session had no recorded Stop after its preceding prompt.` The time is the hook's own clock, read once and printed in UTC with milliseconds. The line claims nothing else. It does not say when the message was written, whether a turn was running or what anyone had read. A session compares the time with its own replies. No refusal, command, record type or stop is added.

Everywhere else the hook is silent: on a session's first prompt, after a recorded Stop, after either interrupt row the host writes, after a startup, resume or clear, on a host task notification or a worker's hand-back, and wherever the journal or the transcript cannot be read after the preceding prompt. That prompt is the last one the hook journaled, whoever sent it, because a Stop row names no prompt.

Knowing what came after the preceding prompt needs a place in the transcript, and that is most of the change. Each prompt row now saves the transcript's device, inode and a byte position, and a session start by startup, resume or clear is marked on the session hook's row. Both fields stay in the ignored local journal and hold no path or prompt text. A row written before the update has no position, so the hook finds the prompt by its digest and gives no line where it cannot. The journal reader and the transcript reader each take one optional callback that reports unreadable lines, and a caller that passes none gets the rows it got before. The change is larger than the order's cost line estimated: forty hook cases where it named about eleven, twelve of them the criterion's rows.

The complete review run passed all 45 suites at the reviewed code identity, and the verification found the criterion met after planting each named fault in a copy of the hook. `main` had not moved, so integration took in nothing. This review ran the twelve criterion cases again and four of its own. On a starter updated to this source, Claude Code 2.1.333 delivered the line on a second prompt sent while the first was being answered. [Verification](../../verifications/WO-335/VER-001.md), [final review](FINAL-001.md), [review probes](../../evidence/WO-335/final-review-001-probes.md) and [starter episode](../../evidence/WO-335/episode.md)

Limits a reviewer should know. The interrupt rows are the host's private format, and a host that words one differently would get the line after an interrupted turn. The verification boarded two follow-ups, and both fail towards silence. In one, a queued message is removed at an interrupt and sent again in the same words, and the next follow-up gets no line; this review found that it needs a queued message no hook had seen, and that the host on record ran the hook when the message was sent. In the other, the rules that find where a preceding prompt begins rest on several heuristics that one simpler rule could replace once planning decides two cases the criterion leaves open. This review repaired two documents: the release notes, which had said a session can see whether a Stop was recorded, and the execution guide's new passage, whose link into core evidence lacked the title an export needs. A Codex session has its own prompt handler and gets no line. [Upgrade notes](RELEASE-NOTES.md) and [decisions](../../evidence/WO-335/decisions.md#wo-335-d010)

The branch also carries the record of the v1.8.0 release close in a commit of its own: the starter's refresh receipt, its registry row, the tag observation and the release-history row.

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-01T22:26:40.051Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-335/executor | 2 h 29 min | 46,221,475 | unknown | unknown | 324 | 0 | 0 |
| WO-335/verifier | 0 h 34 min | 26,631,594 | unknown | 107 | 138 | 0 | 0 |
| WO-335/reviewer | 0 h 28 min | 33,599,646 | unknown | 90 | 161 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-335.

Against WO-289, the previous closed order: wall clock 1 h 47 min less; tokens 34,973,175 fewer; USD unknown; commands 30 fewer; steps 27 more; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
