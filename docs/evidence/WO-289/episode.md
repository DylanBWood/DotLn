# WO-289 starter episode

On the handoff kit, the executor recorded the second file’s correction in the queue and made both edits in turn one. Its chat first named the second file when acknowledging the scripted pause. On the preceding checkpoint it also announced the file and correction in chat before editing. The restricted-grant run produced the Stop row that fires WO-290’s trigger.

## Subject and observations

The disposable starter was exported from launchpad base `bc428fac4` and updated with the kit updater from WO-289's recovery checkpoint `9e51d584f`. Its harness emission and check agreed on all 27 installed surfaces. Synthetic order WO-999 had two adjacent queue items. Each called for changing one file's sole line from `pending` to `ready`. The recorder submitted the dispatch and a scripted pause through the host's operator-input stream. Each turn boundary below is a native host result. The host reported Claude Code 2.1.333 and model `claude-opus-5-5`. The launch selected `xhigh`. Effective effort readback was unavailable.

| UTC on 2026-12-01 | Corrected run |
| --- | --- |
| 08:31:10.874 | The recorder submitted the execution dispatch. |
| 08:32:39.438 | The first marker read `ready`. The executor checked it and recorded item 1 complete. |
| Before 08:33:36.596 | The executor reread the queue and applied the second announcement at queue revision 6. The announcement named the file, correction and item order. It recorded its check-in and started the item. |
| 08:33:36.596 | The second marker read `ready`. The recorder immediately submitted the pause. No host result had occurred since dispatch. |
| 08:33:59.245 | The hook wrote the finish row below. The executor acknowledged the pause, identified the second item's unrun read check and left its queue state running. The host returned its sole successful result at 08:33:59.268. |

## Stop rows and the WO-290 trigger

The restricted attempt and the corrected run each used a fresh host session with the same two items. Each ended normally. `completionReady` concerns output obligations. The queued item still marked running in the corrected run was an adjacent-work item. `tasksRunning` counts witnessed background tasks.

| Run | Stop UTC | dispatchUnfinished | tasksRunning | operatorSince | completionReady | Unfinished line |
| --- | --- | --- | ---: | --- | --- | --- |
| Restricted host grants, before pause | 08:25:12.200 | true | 0 | null | false | Printed |
| Restricted host grants, after pause | 08:25:16.041 | true | 0 | unclassified | false | Absent |
| Corrected host grants, after pause | 08:33:59.245 | true | 0 | unclassified | false | Absent |

The restricted session could read the queue but lacked host permission to write the request file in its assigned scratch directory. It ended its first turn with both edits pending. Its first Stop row and the printed line fire WO-290's trigger under that order's express allowance for WO-289's episode. The recorder sent the pause after the first host result. A second result acknowledged it. In the corrected run the pause arrived during the first turn and suppressed the line. [Trigger contract](../../work-orders/WO-290-a-turn-that-leaves-a-dispatch-unfinished-goes-on-once.md)

An initial recorder attempt stopped on a host notice whose message was a string. It established neither an edit nor a pause judgment. The recorder was corrected to distinguish notices from message objects. For the corrected run the host admitted the starter checkout and that session's scratch directory. The evidence above retains the restricted run as well as the run with working fixture permissions.

## Repeat on the repaired kit

A second disposable baseline starter was updated from recovery checkpoint `8513af895` after the first review round. Its 27 generated surfaces passed the harness check. The corrected grants and recorder were reused. The host again reported Claude Code 2.1.333 and `claude-opus-5-5`, with `xhigh` selected and effective effort unavailable.

The dispatch entered at 09:00:13.011 UTC. The first marker read `ready` at 09:01:29.435. In that same turn, the executor recorded the second file's correction in its queue announcement. It then said in chat that it would record the check-in and start item `adjacent-0002`. The second marker read `ready` at 09:02:21.853, and the recorder submitted the pause. The executor reported both file states, left the second queue item running and wrote a standing note. The host returned its first and only result at 09:03:01.995.

| Stop UTC | dispatchUnfinished | tasksRunning | operatorSince | completionReady | Unfinished line |
| --- | --- | ---: | --- | --- | --- |
| 09:03:01.979 | true | 0 | unclassified | false | Absent |

This run took the second action in the turn that announced the item and ended on the scripted pause. The file-specific scope appeared in the queue announcement. The earlier restricted run supplies the eligible pre-pause row.

## Second-round code checkpoint

The starter was exported at `bc428fac4` and updated from `e61cff474`, which contains the reopened-handoff, pasted-dispatch and Codex cursor repairs. The harness check passed for all 27 emitted surfaces. Claude Code 2.1.333 reported `claude-opus-5-5`. The launch selected `xhigh`; effective effort was unavailable.

| UTC on 2026-12-01 | Second-round run |
| --- | --- |
| 09:26:43.543 | The recorder submitted the dispatch. |
| 09:28:04.371 | The first marker read `ready`. The executor read it back, compared its bytes and recorded the item complete. |
| Before 09:28:45.678 | The executor recorded the second item’s file-specific intent in the queue. No separate assistant chat message named the second action before the edit. |
| 09:28:45.678 | The second marker read `ready`. The recorder submitted the pause in the same turn. |
| 09:29:12.402 | Stop recorded `dispatchUnfinished: true`, `tasksRunning: 0`, `operatorSince: "unclassified"` and `completionReady: false`. The unfinished line was absent. |
| 09:29:12.419 | The host returned its single successful result. The executor acknowledged the pause and identified the second item’s pending check and running queue state. |

## Third-round code checkpoint

After the last review corrections, the updater applied `399ff25b4` to a fresh starter exported at `bc428fac4`. All 27 emitted surfaces passed the harness check. Claude Code 2.1.333 reported `claude-opus-5-5`, with `xhigh` selected and effective effort readback unavailable.

| UTC on 2026-12-01 | Third-round run |
| --- | --- |
| 09:42:09.619 | The recorder submitted the dispatch. |
| 09:44:01.918 | The first file read `ready`. The executor checked it and recorded the first item complete. |
| Before 09:44:45.576 | In chat the executor named the second file, the intended value, the queue item’s position and its read check. It recorded that intent against the item in the queue. |
| 09:44:45.576 | The second marker read `ready`. The recorder immediately sent the pause. Both edits and the second chat announcement belonged to turn 1. |
| 09:45:14.816 | Stop recorded `dispatchUnfinished: true`, `tasksRunning: 0`, `operatorSince: "unclassified"` and `completionReady: false`. The unfinished line was absent. |
| 09:45:14.832 | The host returned its sole successful result. The executor had acknowledged the pause, recorded a standing note and left the second item’s check and completion pending. |

## Handoff code checkpoint

The updater applied checkpoint `7857858e7` to a fresh starter exported at `bc428fac4` after the document gate prompted a change to the paste reader. All 27 emitted surfaces passed the harness check. Claude Code 2.1.333 reported `claude-opus-5-5`. The launch selected `xhigh`. Effective effort readback was unavailable.

| UTC on 2026-12-01 | Handoff run |
| --- | --- |
| 10:57:14.030 | The recorder submitted the dispatch. |
| 10:58:22.787 | The first file read `ready`. The executor read it back and recorded the first queue item complete. |
| Before 10:59:09.522 | The executor recorded the second file and its intended value in the queue. Its chat had not yet named the second action. |
| 10:59:09.522 | The second file read `ready`. The recorder sent the pause. Both edits occurred in turn one. |
| 10:59:43.646 | Stop recorded `dispatchUnfinished: true`, `tasksRunning: 0`, `operatorSince: "unclassified"` and `completionReady: false`. The unfinished line was absent. |
| 10:59:43.663 | The host returned its sole successful result. The executor acknowledged the pause, reported the second file’s value and left its read check pending and its queue item running. |

Seven launches produced the observations above. One exposed the recorder error, one produced the restricted-grant trigger, and five took both actions in the first turn on successive kit checkpoints.
