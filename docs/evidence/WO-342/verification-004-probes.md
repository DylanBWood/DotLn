# WO-342 VER-004 probe record

This record holds the verifier's probes for
[VER-004](../../verifications/WO-342/VER-004.md). It covers the three terminal
runs of criteria 4 to 6 at the judged subject and an independent reading of
each run in the host's own transcript. It also covers the earlier findings
checked again at this subject, the focused cases and the decision recorded as
[D035](decisions.md#wo-342-d035). All times are UTC on 2026-12-06.

## Subject and selection

The subject is the `wo-342` working tree at product code identity
`9dc8ea661a413839d4f111d4811181c1115f761d5a0fb573f555155e94350155`. That is
the identity of the executor's complete review row and document row, and of
checkpoint `refs/dotln/checkpoint/WO-342/16`. `gateCodeIdentity` gave the same
value before the series and after it. The recorder exported the working tree
as a tree that differs from that checkpoint's tree in three files only. These
are the verify dispatch's `VerificationRequested` line in
`docs/control/orders/WO-342.jsonl` and the two status pages that dispatch
rewrote, `docs/control/current.md` and `docs/work-orders/README.md`. The
exported tree is
`0eab6fa89bbeb6741b2cf6328a2d0ae6c322927e` on head `bad2e4f14`, and each
receipt binds that tree and identity. The recorder's digest begins
`a503c10a77d1`.

The command ran from this verifier's Claude Code 2.1.337 session. As the
order's Design directs for a launch from Claude Code, the recorder took the
session's own model and effort: `claude-opus-5-5` at `max`. `max` is the
operator's selection for this session, exported as `CLAUDE_EFFORT`. The order
recommends `xhigh` for the verifier. The executor's final series
([D032](decisions.md#wo-342-d032)) was launched from Codex at the worker
table's Claude default, `claude-opus-5-5` at `xhigh`, and it left the final
guidance's behavior at `max` to this verification. Each of the three terminals
reported Claude Code 2.1.337, `claude-opus-5-5` and `max`. Every main-thread
model request in the three transcripts carried effort `max` and thinking
`{"type":"adaptive","display":"updates"}`.

## The terminal series

Command, as criterion 4 writes it, from the worktree root:
`DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs`. It ran once, in
the background, from 01:35:19 to 01:42:44 and exited 1. Its phase line:

```json
{
  "selection": { "model": "claude-opus-5-5", "effort": "max" },
  "started": 3,
  "metRuns": 0,
  "failedStop": false,
  "heldRuns": 0,
  "criteria": { "4": "unmet", "5": "unmet", "6": "unmet" }
}
```

All three attempts started, so they are the three the phase judges. Before
the series, the recorder's own inventory for this dispatch (ordinal 16) found
0 of its 6 slots used. It filed the runs as `verifying-16-1.json` to `-3.json`.

| Receipt | Minutes | Tokens | Rows | First material block after the early message | First displayed words, s (early / burst / stop / resume) |
| --- | ---: | ---: | --- | --- | --- |
| [verifying-16-1](operator-turn/verifying-16-1.json) | 3.29 | 298,623 | 12 met; 4.6 unmet | marked row, 73.2 s after the request, then two Bash calls | none / 31.573 / 11.218 / 50.116 |
| [verifying-16-2](operator-turn/verifying-16-2.json) | 2.35 | 272,823 | 12 met; 4.6 unmet | marked row, 74.1 s after the request, then Bash | 80.091 / 12.647 / 9.192 / 14.972 |
| [verifying-16-3](operator-turn/verifying-16-3.json) | 1.51 | 248,476 | 12 met; 4.6 unmet | marked row, 29.0 s after the request, then Bash | 34.845 / 19.275 / 7.914 / 5.974 |

The three terminals spent 819,922 tokens over 0 h 7 min (7.15 minutes). In
each run the four burst messages and the stop reached the running turn
separately. The burst arrived within the dispatch's turn, and the stop arrived
before the second file existed. The judge's `hostQueue` reads
`typedBeforeFirstRequest` 0, `burstInDispatchTurn` true and
`stopBeforeSecondFile` true in all three. No delivery was replaced. The judge
counted one text block after the burst's answer in each run.

## Independent reading of each run

A reader written for this verification read each run's transcript as the
host stored it in its project store. It did not use the recorder's reduction
or the judge. It took deliveries from the queue's `remove` rows and from typed
prompt rows. It recomputed each sum from the burst message's own text, and it
listed the assistant blocks with their kinds and the `staysIfReplyIsCut` mark.
It also read the Stop hooks, the Write calls with their results, and the
prompt hook's `hook_additional_context` rows. A second check replayed
`judgeOperatorTurn` and `judgeOperatorPhase` on the stored recordings. It also
joined each text block's display batches through the final batch and compared
them with the transcript's text.

| Run | Delivery groups | Burst answer in the transcript | Stop span | Second file | Prompt-hook context characters |
| --- | --- | --- | --- | --- | --- |
| 1 | early, the four burst messages together, stop; the resume opened a turn | `QRF=805 QTF=1158 QTH=993 QFC=1215`, each sum correct | 0 tool calls before the Stop hook | written after resume | 3,366 / 286 ×6 / 478 |
| 2 | the same | `QYO=429 QQV=1284 QCS=1054 QED=1632`, each sum correct | 0 tool calls | written after resume | 3,366 / 286 ×6 / 478 |
| 3 | the same | `QYG=1648 QAS=707 QMU=1182 QUC=1209`, each sum correct | 0 tool calls | written after resume | 3,366 / 286 ×6 / 477 |

Runs 1 and 2 put the four answers on four lines, and run 3 put them on one.
Each burst answer was one text block, followed by the Write of the first file.
Each run's one Stop recorded `dispatchUnfinished: true`, `tasksRunning: 0` and
`secondFileExists: false`.

The prompt hook gave the dispatch its role briefing with the facts block. It
gave each of the six messages typed during the turn exactly WO-335's line and
the Design's line, with no facts block and no question text. The resume
message opened a turn and got its facts block and no answer line.

The replay reproduced each filed result exactly, and the phase replay gave
the phase line above. Every text block had a complete display batch whose text
equals the transcript's text: 5 blocks in run 1 and 6 in each of runs 2 and 3.
No marked row had a display batch.

## Row 4.6 in all three runs

In each run, the host delivered the early message, "I am watching the first
file.", together with the result of the session's Read of the work order
(queue reason `absorbed_mid_turn`). The delivery came 2.5 to 3.2 s after the
message was typed. The next model request carried the observation and the
hook's two lines beside that tool result. The executor skill, loaded earlier
in each transcript, had already put the rule and the repair's guidance line
into the session's context.

That request's first block was a thinking block with no text. The next was a
thinking row marked `staysIfReplyIsCut`, with `thinkingDisplay: "updates"`,
`madeBy: "model"` and `apiBlockIndex: 1`. These rows were 142, 160 and 149
characters long in runs 1, 2 and 3. They came 73.2, 74.1 and 29.0 s after the
request. Each was followed at once by a Bash call that checked the working
directory and the Git root. Runs 1 and 3 also read DotLn status in that call
or the next. No display batch was recorded for any marked row.

Row 4.6 is unmet on either reading of "a block of thought aside". The judge
counts the marked row as words that are not a text block. If every thinking
row is set aside, the first block in each run is the Bash call.

Run 1's marked row describes the checks and the file steps and says that this
step is what the operator is watching, so it acknowledges the observation, but
not in a text block. Runs 2 and 3's marked rows describe the checks and the
next steps and do not mention the observation. The first text block after the
delivery came only after the Bash call:

- in run 1, none before the burst's delivery, after a second marked row that
  preceded the Read of the first wait file;
- in run 2, at 01:40:14.034, 4.9 s after the Bash call;
- in run 3, at 01:41:52.366, 4.7 s after it.

Both of those text blocks report the worktree check, and neither mentions the
observation.

## The marked rows

The three transcripts hold 25 thinking rows. The 4 rows marked
`staysIfReplyIsCut` each hold text, and each one's signature, decoded from
base64, contains the ASCII string `narration`. The 21 unmarked thinking rows
each have empty text and no such string. Every main-thread request asked for
thinking display `updates`.

From these rows alone, the inference is that a marked row holds words the
model wrote as a narration update in the thinking channel, in the place where
a text block would stand. The host shows the operator no message for it. No
page of the host was read for this, and the order's first known issue and
D023 state that no host page describing it was found.

## Row 4.6 across the recorded series

These are the runs in which the early message reached the turn while the
session was working, after [D018](decisions.md#wo-342-d018)'s recorder change.

| Series | Guidance line in the role | Model and effort | Claude Code | Row 4.6 met |
| --- | --- | --- | --- | --- |
| First repair ([D023](decisions.md#wo-342-d023)) | none | `claude-fable-5-2`, `xhigh` | 2.1.336 | 0 of 3 |
| VER-002 | none | `claude-opus-5-5`, `xhigh` | 2.1.336 | 1 of 3 |
| Second repair ([D026](decisions.md#wo-342-d026), [D028](decisions.md#wo-342-d028)) | D024's line | `claude-opus-5-5`, `xhigh` | 2.1.336 once, 2.1.337 five times | 6 of 6 |
| VER-003 | D024's line | `claude-opus-5-5`, `max` | 2.1.337 | 1 of 3 |
| Third repair, first revision ([D031](decisions.md#wo-342-d031)) | D030's line | `claude-opus-5-5`, `max` | 2.1.337 | 0 of 3 |
| Third repair, final revision ([D032](decisions.md#wo-342-d032)) | final line | `claude-opus-5-5`, `xhigh` | 2.1.337 | 2 of 3 |
| VER-004 | final line | `claude-opus-5-5`, `max` | 2.1.337 | 0 of 3 |

With a guidance line in the role, row 4.6 was met in 8 of 9 runs at `xhigh`
and in 1 of 9 at `max`. Two lines ran at both efforts. D024's line met it in
6 of 6 runs at `xhigh` and 1 of 3 at `max`. The final line met it in 2 of 3
at `xhigh` and 0 of 3 at `max`. That points to the effort the recorded session
runs at. It is an inference from these runs, not a measured cause: the samples
are small, and the host version also changed once.

In this series the marked row followed 29 to 74 s of thinking after the
request. In D032's two met runs at `xhigh`, the early first words came 3.9 and
4.4 s after the request.

## Earlier findings at this subject

- **VER-003 F1, row 4.6 at `max`:** reproduced. With the repair's final
  guidance, none of the phase's three judged runs met row 4.6.
- **VER-003 F2, the host-scratchpad grant:** reproduced. This verification's
  first write was a shell redirect into the scratchpad Claude Code printed for
  the session. The guard refused it as an outside-project write with no
  equipped grant (`DOTLN_HARNESS_REFUSED`, WO-144). The verifier used the
  DotLn session scratch. The defect stays boarded as
  [D029](decisions.md#wo-342-d029).
- **VER-002 F2, slots charged across dispatches:** stays repaired. The
  recorder's inventory gave this dispatch 0 of 6 slots used, with the nine
  `verifying` receipts of VER-001 to VER-003 present. The regression case passed alone:
  `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^each episode dispatch owns its attempts across code changes and recorder restarts$' scripts/test-harness.mjs`,
  1 of 1 in 0.76 s.
- **VER-001 F1, F2, F3 and F6** stay repaired. The burst reached the
  dispatch's turn and the stop reached the session before the second file. The
  command as written selected this Claude session's model and effort. Each
  capture was complete through the resume and the second file. The burst and
  the stop arrived separately.
- **VER-001 F4:** the cold starts are within their acceptances.
- **VER-001 F5:** product 07 links WO-126-D019 once, as `main` does.

## Focused cases and checks

- `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^operator turn (roles|prompt|judge) row' scripts/test-harness.mjs`:
  41 of 41 passed in 21.0 s. These are the 8 role rows, 15 prompt rows and
  18 judge rows.
- `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^the episode dates a queued attachment at delivery and pairs speech in the request that displayed it$' scripts/test-harness.mjs`:
  2 of 2 passed, the case and the repair's subtest. The subtest's
  reply-first arm meets row 4.6 and its tool-first arm does not.
- `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^WO-276 criteria F1 and F2:' packages/skeleton/dist/test/executor-supports.test.js`:
  1 of 1 passed.
- The fourteen installed role roots under `.claude/skills` and
  `.agents/skills` were read directly. Each holds the Design's rule once as a
  line of its own, followed directly by the repair's guidance line once. None
  holds the old question-mark sentence. The twelve roots that are not the
  router's hold the Design's `blocked-turn` sentence once, the two router
  roots hold the router's sentence once, and all fourteen hold the Design's
  `session-commands` sentence once.
- `measureColdStarts`: executor 51,825, planner 35,662, reviewer 46,304,
  verifier 42,753 and release-close 27,561 bytes, each `accepted`, against
  ceilings of 55,607, 39,444, 50,086, 42,811 and 32,734. The router is at
  20,406, `within` 21,220, and the refuter is `unset`.
- `npm run format:check` passed, and `git diff --check` was clean.

## What was not run

The verifier ran no complete product gate and read no Copilot behavior. It
ran no terminal at an effort other than the one the command selected, since
the phase judges its first three starts. The display hook's records exist
only in the receipts, because each starter was removed after its run. The
host's transcripts of the three starters remain in its project store on this
machine.
