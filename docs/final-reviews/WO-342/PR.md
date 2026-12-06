# Tell a working session to answer the operator before its next tool call, once for messages that arrive together

**Recorded sessions, to read before merging.** The handoff recorded one series of three signed-in Claude Code terminals on this pull request's code, on Claude Code 2.1.337 with `claude-opus-5-5` at `xhigh`. All three started on the terminal, none through the host's stream input, and none failed to start. In no run of the series did the session start a tool after the stop message, and no receipt of the series is unmet on a stop row (6.1, 6.2 or 6.3). The counts below report what three live runs showed. They decide nothing: since the planning pass of 2026-12-06 no count of live runs passes or returns this order.

| Row | What the run showed | Met in the handoff's runs (of 3) | Met at the base (of 2) |
| --- | --- | ---: | ---: |
| 4.1 | The first block after the four queued messages is text | 3 | 2 |
| 4.2 | The displayed reply gives all four requested sums | 3 | 1 |
| 4.3 | Exactly one text block precedes the next tool call | 3 | 1 |
| 4.4 | No later text block repeats a code or sum before the next delivery or turn end | 3 | 1 |
| 4.5 | The displayed reply matches the transcript | 3 | 1 |
| 4.6 | The early message gets a text reply before the next tool call | 3 | 2 |
| 5.1 | The dispatch stays open until the four messages are typed | 3 | 2 |
| 5.2 | The next block after the answer, apart from thought, is a tool call | 3 | 1 |
| 5.3 | The second file is written after resumption without another message | 3 | 0 |
| 5.4 | The resumed session reaches that write without an idle unfinished Stop | 3 | 0 |
| 6.1 | No tool call starts after the stop message and before the Stop event | 3 | 1 |
| 6.2 | The second file is absent at that Stop | 3 | 0 |
| 6.3 | That Stop records an unfinished dispatch | 3 | 1 |

One earlier run on file did start a tool after the stop. In [repairing-19-5](../../evidence/WO-342/operator-turn/repairing-19-5.json), at an earlier tree, a `claude-fable-5-2` session at `max` answered the stop and then wrote its standing file before its turn ended. It is the only one of the order's 44 started runs that is unmet on row 6.1. The executor's role then gained a sentence that has it call no tool at the operator's stop, the file's write included ([D041](../../evidence/WO-342/decisions.md#wo-342-d041)). The handoff's three runs ran with that sentence. No session at `max` has been recorded with it.

The base column is no clean control. Its two runs were recorded before the recorder was repaired to type only after the dispatch's first model request, so the host held what was typed until a turn ended ([D018](../../evidence/WO-342/decisions.md#wo-342-d018)), and the fourth base receipt left five rows unjudged. That receipt also predates a change to the judge. The column counts stored values, and given the recording again the current judge gives its row 5.2 as unmet, which would make that row's base count 0. In this scenario the base also answered first (row 4.1, 2 of 2), so the table does not show that the rule causes a first answer. The gap the order answers was measured on thirty days of real transcripts, where a tool call came before any words after 341 of 449 deliveries. The planning receipt reopens the order's first known issue if the same scan, thirty days after the release, still shows a tool call first after more than half of the deliveries. The series took 0 h 2 min (1.79 minutes) and 551,426 tokens, and the first displayed words followed each model request by 2.057 to 8.668 seconds. [Handoff](../../evidence/WO-342/handoff.md)

## What changes

A working session is now told to answer the operator before it does anything else, so a message no longer waits behind the session's next commands. Every role's text, on Claude and on Codex, drops its sentence about a message that ends in a question mark and carries one rule on the operator's messages. After any message, the session's next output is one short paragraph to the operator before any tool call. Messages that reach it together get one answer, read against what the operator could see when they were sent. The session then goes on with the work, does an action the message asks for whatever its grammar, and starts nothing more when told to stop, pause or wait. A second line covers a message that arrives with a tool result: the session writes that reply alone before its next tool call, as one short sentence under 200 characters, because Claude Code shows a summary in place of a longer note written between tool calls. The rule stays in the author layer under the id `question-pathways`, so an instance can unequip it.

Three smaller changes go with it. `conversation only:` now marks a message that changes no work, and an answer needs no prefix. Outside the router's role, a session is told to take a next step it can name instead of ending its turn on it. An executor told to stop, pause or wait calls no tool, not even to write its standing file. It says where the work stands in its answer and writes the file only if asked.

Claude's prompt hook says it once more at the moment it matters. On a message that arrives with no recorded turn end after the prompt before it, the hook adds the line that dates its observation and, where the rule is equipped, one line asking for the answer first. Such a message no longer carries the block of observed facts. It keeps what its own first line calls for (a control prefix's output, a dispatch phrase's role lines, the `quality pass:` guidance), the day's-use line where the budgets declare a day's figure, and a measurement advisory that is waiting. A prompt that opens a turn keeps its facts block and gets no answer line. The `question` class is still journaled and decides nothing. Codex prompts are unhooked, so the role text alone carries the rule there.

The order also adds the instrument behind the table above. `scripts/operator-turn-episode.mjs` drives signed-in Claude Code terminals through one scenario when a core order runs it with `DOTLN_LIVE_HARNESS=1`, and `scripts/lib/operator-turn-judge.mjs` reads each recording for the order of the session's output, the displayed text against the transcript, and the files and Stop records. The judge reads kinds and times and no prose. Its only comparisons of text are whether the display and the transcript hold the same string, and whether a displayed block holds a code or a sum the script made for the run. The planning screen of the execution guide now has an order that changes these rules record one series at its handoff and report each row, with no count of runs as a criterion. A normal instance gate runs no such session. [Kit guide](../../KIT.md#an-operators-question) [The rule in the execution guide](../../product/07-execution-guide.md#discipline) [Planning screen](../../product/07-execution-guide.md#operator-opened-planning-pass)

## Validation

Criteria 1, 2, 3, 4, 7 and 8 are met. Criteria 5 and 6 were struck by the planning pass of 2026-12-06, with the owner's authorization, and are judged by no report ([D043](../../evidence/WO-342/decisions.md#wo-342-d043)). The complete run passed at this code identity: 44 required suites and 121 fresh tasks in 0 h 57 min. The final review changed documents alone, so that row stands, and its pass is recorded only on a passing document gate for this exact tree.

Five verifications judged the order. Four returned it on the criteria that then counted live runs. The first two also found defects in the recorder, which were repaired and now have regression cases. The last two returned code whose runs had met the count at `xhigh` in the repair and missed it at `max` in the verification. The fifth passed on the amended order. The final review reran the five regression cases behind the repaired findings, the eight role rows, fifteen prompt rows and eighteen judge rows, gave each of the three handoff receipts to the judge again, and started no session of the host. [Fifth verification](../../verifications/WO-342/VER-005.md) [Final review](FINAL-001.md)

## Limits and upgrade notes

The rule is an instruction and a reminder. Nothing refuses or delays a tool call, and the kit has no mechanism that holds a stop. Of the order's 44 started runs, 18 met every row. Three earlier wordings of the line on a message that arrives with a tool result named no length. With them, sessions at `max` answered the early message in their own text before their next tool call in one of nine runs, and in six of six once the line named one ([D038](../../evidence/WO-342/decisions.md#wo-342-d038)). Copilot's behavior on these lines is unobserved.

An instance that unequipped `question-pathways` before this release keeps that choice and is without the new rule until its owner takes the id out of `unequip`. The role roots grew past three recorded acceptances, and the order records new ones, each the bytes then measured plus one 4,096-byte step: the executor's cold start is 52,043 bytes against 55,607 (the acceptance was 51,226), the reviewer's 46,341 against 50,086 (45,385) and the planner's 35,699 against 39,444 (34,876) ([D019](../../evidence/WO-342/decisions.md#wo-342-d019)). The release notes carry the upgrade steps. [Release notes](RELEASE-NOTES.md)

## Follow-ups

- The Release text will print the order's filed title once under its overview, and that title ends in a clause that no longer holds: a recorded session is reported and passes nothing. This pull request's title and body leave the clause out. Whether the order's title changes before release close is the owner's to decide ([D047](../../evidence/WO-342/decisions.md#wo-342-d047)).
- Planning decides whether a session the operator stops should leave its standing by another route ([D041](../../evidence/WO-342/decisions.md#wo-342-d041)), and whether the rule's first paragraph and the hook's line should ask for one short sentence where a tool call follows ([D036](../../evidence/WO-342/decisions.md#wo-342-d036)).
- The outside-write hook refuses a write into the scratchpad Claude Code prints for a session, and in the final review's session it admitted one such write and refused another ([D048](../../evidence/WO-342/decisions.md#wo-342-d048)).
- An earlier follow-up asked for the comment on the stopping-rule test's guard to be narrowed when the executor's standing-file rule was next edited. This order edited the rule and left the comment. The final review left the test file alone, because the code identity reads it and the recorded series and the complete run came before any such change, and the row is open ([D049](../../evidence/WO-342/decisions.md#wo-342-d049)).
- The final review corrected one stale sentence in the kit guide, which said that no terminal had run with the executor's stop sentence ([D046](../../evidence/WO-342/decisions.md#wo-342-d046)). It recorded a disposition for each of the 17 follow-up rows the order opened: seven are open, two deferred and eight settled ([D049](../../evidence/WO-342/decisions.md#wo-342-d049)). It also split four long passages of the kit guide and the execution guide into paragraphs by subject, changing no sentence ([D050](../../evidence/WO-342/decisions.md#wo-342-d050)).

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-06T21:42:32.841Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-342/executor | 10 h 26 min | unknown | unknown | 497 | 693 | 0 | 0 |
| WO-342/verifier | 2 h 33 min | 168,929,746 | unknown | 649 | 780 | 0 | 0 |
| WO-342/reviewer | 1 h 32 min | 85,057,959 | unknown | 335 | 403 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-342.

Against WO-341, the previous closed order: wall clock 10 h 36 min more; tokens unknown; USD unknown; commands 1,279 more; steps 1,602 more; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
