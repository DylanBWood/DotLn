# A prompt's hook reads only the gate files written since its session began

The prompt hook and the Stop hook print the gates a session ran. To list them, both parsed the repository's whole gate record at every prompt and every turn's end, which in this repository is a hot index of 37,103,834 bytes and 3,386 archive files of 581,663,332 bytes. They now ask the file system when each gate file was last written and open only the files written no earlier than two seconds before the session's bound. The bound is the session's dispatch start; for a session with no dispatch it is the first row of its journal, and where the journal is empty, the hook's own time. The lines a session is given keep their form. Against that record, for a session with no dispatch, the prompt hook's median over five runs went from 3,792 ms to 185 ms and the Stop hook's from 6,985 ms to 195 ms ([samples and method](../../evidence/WO-341/hook-timings.json)).

One limit is worth reading before the merge. The Stop of a dispatched session still opens the whole record, through two readers that [the order](../../work-orders/WO-341-a-prompt-reads-no-gate-evidence-older-than-its-session.md) leaves alone by its non-goals: the completion check's lookup of earlier evidence at the current code identity, and the dispatch standing's count of complete runs across a resumed phase. The verification timed that Stop at a median of 4,192 ms on this repository's record, while the same session's prompts took 153 to 166 ms and opened no gate file. Criterion 1 says a turn's end opens only the files written since the bound, so the verifier recorded it defective, as a contradiction with that non-goal, and the final review carries the record on its own trace of the files each hook opens. The line under this prose names the command that undoes the record if it is wrong. The two readers are follow-up FUP-04959ccf4eefeac9, open for the next planning pass ([decision](../../evidence/WO-341/decisions.md#wo-341-d004)).

Two behaviors change with the read. A gate file that cannot be parsed is still reported when it was written since the bound; one written before it is no longer opened for the facts, so a prompt says nothing of it, and the readers that still open the whole record report it as before. Where the Stop's completion check cannot read its evidence, the check stays pending and the session's facts are still delivered; before, one advisory took the place of the message ([decision](../../evidence/WO-341/decisions.md#wo-341-d003)).

Fifteen new cases cover the thirteen rows of criterion 1 and the reader on its own. The complete review run passed at the reviewed code identity in 0 h 48 min. [The verification](../../verifications/WO-341/VER-001.md) passed with no blocking finding, and [the final review](FINAL-001.md) adds none. Integration took in nothing, because the branch is not behind main. The release is v1.9.2, a patch, with the skeleton package at 0.99.1; it needs no migration.

<!-- dotln-criterion-records:start -->

- Criterion 1: defective (contradiction) by ordinal 4; npm run resume -- retract 4 --work-order WO-341 in the order's worktree undoes a wrong record before the merge.

<!-- dotln-criterion-records:end -->

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-03T16:30:38.325Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-341/executor | 1 h 16 min | 37,879,367 | unknown | unknown | 218 | 0 | 0 |
| WO-341/verifier | 0 h 34 min | 30,196,342 | unknown | 130 | 155 | 0 | 0 |
| WO-341/reviewer | 0 h 26 min | 25,236,706 | unknown | 101 | 159 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-341.

Against WO-316, the previous closed order: wall clock 0 h 39 min less; tokens 10,184,170 fewer; USD unknown; commands 47 fewer; steps 43 fewer; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
