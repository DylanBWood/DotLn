# :speech_balloon: Tell a dispatched session to go on, and record a turn that ends with work owed

A dispatched session was told in several places to make room for the operator before it acted. The one shared rule on ending a turn told it to end the turn. The executor's two default supports had it offer "a reasonable steering opportunity" or "a turn boundary" before each queued item. An advisory repeated its refusal's request to authorize, wait or run a command, although at that level the work is allowed to go on. Sessions did what the texts said: they stated one thing and ended the turn with a question, twice in core's own record and again in an instance's sessions. Nothing recorded such a turn, so the only evidence was an operator finding an idle session.

The texts now say one thing. The author's `blocked-turn` rule reads: take the route you recommend in the same turn, and end a turn to wait only on the operator's pause or stop, on a block only the operator can clear, or on your own task with no step left. Six role roots carry it under both hosts. It stays in the author's layer, so an instance still removes it with `"unequip": ["blocked-turn"]`. The router keeps its earlier sentence through a constant of its own, so its instructions are unchanged and only its generated origin fingerprint moves. Operator Check-In drops the offered pause, Intent to Act ends with going on in the same turn, and the dispatch briefing and the prompt hook's context say the same. The dispatch-bounds rule now follows the stop's level: diagnosis only where a spent bound refuses, and go on and state the overrun at handoff where it advises. Over the seven roots the installed text is 108 bytes smaller per host. The planner's root stands 7 bytes under its ceiling.

A turn that ends with work owed is now recorded. The Stop hook's finish row gains `dispatchUnfinished`, `tasksRunning` and `operatorSince`. Where an executor's, verifier's or reviewer's dispatch is unfinished, no witnessed task is running and the operator has sent nothing since the dispatch or only a question, the hook's message adds one line naming the order and the phrase. The hook reads that a message was sent and its recorded class, never its words, and it returns no blocking decision: the turn ends as before. A host task notification and a worker's hand-back are not the operator's messages, and the bare opening phrase is not steering. The same completion judgment now serves the Stop row, the completion feedback and the scratch cleanup. It reads the order's records where an instance configures them and treats a reopened handoff as work owed. Continuing such a turn is left to WO-290, which waits on this record.

Four advisories now report what they found and that the work goes on, and ask for nothing: the spent dispatch bound, a write during a live gate, a worker past the cap, and the drive's whole-drive budget, which shares the worker cap's producer. Each producer now hands the advisory its observation and keeps the remedy for the refusal. Every refusal is byte for byte what `main` printed. The verification found that the release text named three of the four and boarded it. This review named the fourth in the upgrade notes and settled that follow-up. [Upgrade notes](RELEASE-NOTES.md)

The complete review run passed all 45 suites at the reviewed code identity, and the verification judged all five criteria met. `main` had not moved, so integration took in nothing. This review built the base commit outside the repository and ran the refusal case against it: the three pinned digests hold on the base and on the candidate, and the advise case fails on the base where the order's control says it should. In an updated starter, five of seven executor launches took their second queued step in the turn that recorded its announcement and ended on a scripted pause. One launch with restricted host grants ended its first turn with both steps pending and printed the new line, which is the trigger WO-290 names. One exposed a recorder error and established nothing. [Verification](../../verifications/WO-289/VER-001.md), [final review](FINAL-001.md), [review probes](../../evidence/WO-289/final-review-001-probes.md) and [starter episode](../../evidence/WO-289/episode.md)

Limits a reviewer should know. Whether a session goes on is the model's choice, and no criterion settles it. No command counts the new rows yet. In an order that elects plan-first, the line can print while a proposed plan awaits approval, which WO-290's design checks before it acts on a row. The Codex continuation adapter still looks up a completion in the default record location, which is boarded for planning. An item the planning pass of 2026-11-23 named as this order's boy-scout work, stating the form of a decision's dispatch field in the executor's role, is not in the order as re-cut, and this review returned its register row to planning. [Decisions](../../evidence/WO-289/decisions.md#wo-289-d014)

The branch also carries the record of the v1.7.0 release close in a commit of its own: the starter's refresh receipt, its registry row, the tag observation and the release-history row.

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-01T15:26:16.392Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-289/executor | 4 h 4 min | 82,853,661 | unknown | unknown | 538 | 0 | 0 |
| WO-289/verifier | 0 h 29 min | 43,301,643 | unknown | 161 | 183 | 0 | 0 |
| WO-289/reviewer | 0 h 13 min | 15,270,586 | unknown | 66 | 89 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-289.

Against WO-291, the previous closed order: wall clock 1 h 19 min less; tokens 39,724,504 fewer; USD unknown; commands 69 more; steps 58 more; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
