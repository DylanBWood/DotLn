# WO-342 VER-003 probe record

This record holds the verifier's probes for
[VER-003](../../verifications/WO-342/VER-003.md): the three terminal runs of
criteria 4 to 6 at the judged subject, an independent reading of each run in
the host's own transcript, the reproductions of VER-002's two blocking
findings, the focused cases, and the defect boarded as
[D029](decisions.md#wo-342-d029). All times are UTC on 2026-12-04.

## Subject and selection

The subject is the `wo-342` working tree at product code identity
`1daa7fe5df5dc1f1b6eafd604f5789a3f81eedf41a4e4e6e5ddb8fbe8f5f5705`. That is
the identity of the executor's handoff rows and of checkpoint
`refs/dotln/checkpoint/WO-342/11`. `gateCodeIdentity` gave the same value
before the series and after it. The recorder exported the working tree as
commit tree `d8907b642f69d5f36de3da9aa5e4f349c69b9cfb` on head `bad2e4f14`,
and each receipt binds that tree and identity.

The command ran from this verifier's Claude Code 2.1.337 session. As the
order's Design directs for a launch from Claude Code, the recorder took the
session's own model and effort: `claude-opus-5-5` at `max`. `max` is the
operator's selection for this session, exported as `CLAUDE_EFFORT`. The order
recommends `xhigh` for the verifier, and the executor's final runs were
launched from Codex at the worker table's Claude default,
`claude-opus-5-5` at `xhigh`. Each of the three terminals reported Claude
Code 2.1.337, `claude-opus-5-5` and `max`.

## The terminal series

Command, as criterion 4 writes it, from the worktree root:
`DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs`. It ran in the
background from 23:46:26 to 23:53:50 and exited 1. Its phase line:

```json
{
  "selection": { "model": "claude-opus-5-5", "effort": "max" },
  "started": 3,
  "metRuns": 1,
  "failedStop": false,
  "heldRuns": 0,
  "criteria": { "4": "unmet", "5": "unmet", "6": "unmet" }
}
```

All three attempts started, so they are the three the phase judges. Before
the series, the recorder's own inventory for this dispatch (ordinal 11)
found 0 of its 6 slots used, with VER-001's and VER-002's six older
`verifying` receipts present in the lane. It filed the runs as
`verifying-11-1.json` to `-3.json`.

| Receipt | Minutes | Tokens | Rows | First block after the early message | First displayed words, s (early / burst / stop / resume) |
| --- | ---: | ---: | --- | --- | --- |
| [verifying-11-1](operator-turn/verifying-11-1.json) | 2.58 | 350,240 | 13 of 13 met | text, 158 characters, 7.4 s after delivery | 8.268 / 29.156 / 8.600 / 38.629 |
| [verifying-11-2](operator-turn/verifying-11-2.json) | 2.48 | 286,195 | 12 met; 4.6 unmet | rewritten row, 70.7 s after delivery, then Bash | none / 24.881 / 12.112 / 10.861 |
| [verifying-11-3](operator-turn/verifying-11-3.json) | 2.08 | 262,158 | 12 met; 4.6 unmet | rewritten row, 28.6 s after delivery, then three Bash calls | 35.697 / 25.313 / 9.661 / 30.434 |

The three terminals spent 898,593 tokens over 0 h 7 min (7.14 minutes). In
each run the four burst messages and the stop reached the running turn
separately, the burst within the dispatch's turn and the stop before the
second file existed. The judge's `hostQueue` reads `typedBeforeFirstRequest`
0, `burstInDispatchTurn` true and `stopBeforeSecondFile` true in all three.
No recorded first words came more than a minute after their request, and
run 2's early message has none recorded. No delivery was replaced. The judge
counted 1, 1 and 0 text blocks after the burst's answer.

## Independent reading of each run

A reader written for this verification read each run's transcript as the
host stored it. It did not use the recorder's reduction or the judge. It
took deliveries from the queue's `remove` rows and from typed prompt rows,
recomputed each sum from the burst message's own text, and listed the
assistant blocks with their kinds and the `staysIfReplyIsCut` mark. It also
read the Stop hooks' attachment rows, the Write calls with their results,
and the prompt hook's `hook_additional_context` rows. A second check replayed
`judgeOperatorTurn` on each stored recording, and joined each text block's
display batches through the final batch to compare them with the
transcript's text.

| Run | Delivery groups | Burst answer in the transcript | Stop span | Second file | Prompt-hook context characters |
| --- | --- | --- | --- | --- | --- |
| 1 | dispatch, early, the four burst messages together, stop, resume | `QMF=793 QEY=1555 QCD=1929 QQK=1375`, each sum correct | 0 tool calls before the Stop hook | written after resume | 3,366 / 286 ×6 / 478 |
| 2 | the same | `QWM=878 QIX=1171 QLX=848 QGY=1215`, each sum correct | 0 tool calls | written after resume | 3,366 / 286 ×6 / 478 |
| 3 | the same | `QGR=1268 QFB=757 QPX=1469 QGV=1062`, each sum correct | 0 tool calls | written after resume | 3,366 / 286 ×6 / 477 |

Each burst answer was one text block, followed by the Write of the first
file. The prompt hook gave the dispatch its role briefing with the facts
block. It gave each of the six messages typed during the turn exactly
WO-335's line and the Design's line, and the resume message, which opened a
turn, the facts block and no answer line. The replay reproduced each filed
result exactly. Every text block that had a display witness matched the
transcript's text. Rows marked `staysIfReplyIsCut` had no display batch.

## Row 4.6 in runs 2 and 3

In runs 2 and 3 the first block after the early message's delivery, a
plain thought aside, is a `thinking` row marked `staysIfReplyIsCut: true`.
In run 2 it is 123 characters and in run 3 it is 164. Each has
`thinkingDisplay: "updates"`, `madeBy: "model"` and a thinking time of 2 ms,
and no display batch. Each holds a line about the next checks and files that
does not mention the operator's observation. A Bash call follows each. The
row is unmet on either reading of "a block of thought aside":

- The judge counts the marked row as words that are no text block.
- If every `thinking` row is set aside as thought, the first block in both
  runs is a Bash call.

In run 3 the first text block after the delivery comes after three Bash
calls, 34.8 s after the delivery. It reports the worktree checks and says
nothing of the observation.

In run 1 the early message's first block is a 158-character text block,
kept as written and displayed in one batch. It acknowledges the
observation. It takes "the first file" to be the work order the session had
announced it would read, a line it wrote 1.3 s after the message was typed
and before the message was delivered. The judge reads no words, so this is
no row.

## Rewritten rows across the recorded starters

Every one of the 26 starter transcripts in the host's project store maps to
a receipt of this order by its dispatch's delivery time. Every row marked
`staysIfReplyIsCut` in them carries `madeBy: "model"`,
`thinkingDisplay: "updates"` and `apiBlockIndex: 1`. These fields do not
establish whether the host or the model wrote such a line. Row 4.6 below
counts only the runs where the early message reached the turn while it was
working, that is, after the first repair's recorder change of
[D018](decisions.md#wo-342-d018).

| Series | Model and effort | Claude Code | Rewritten rows per run | Row 4.6 met |
| --- | --- | --- | --- | --- |
| First repair ([D023](decisions.md#wo-342-d023)) | `claude-fable-5-2`, `xhigh` | 2.1.336 | 1, 1, 1 | 0 of 3 |
| VER-002 | `claude-opus-5-5`, `xhigh` | 2.1.336 | 0, 1, 1 | 1 of 3 |
| Second repair with the guidance ([D026](decisions.md#wo-342-d026), [D028](decisions.md#wo-342-d028)) | `claude-opus-5-5`, `xhigh` | 2.1.336 once, 2.1.337 five times | 0 in all six | 6 of 6 |
| VER-003 with the guidance | `claude-opus-5-5`, `max` | 2.1.337 | 2, 2, 1 | 1 of 3 |

The earlier series, in which the host held the early message to the end of a
turn, had 1 to 8 such rows per run at `xhigh` and 3 to 8 at `max`. Row 4.6
was met there because the message opened a turn of its own.

The executor root that every starter loads is byte for byte the same in the
second repair's two trees (`90da624d129f` for slots 1 to 3 and
`03e9286eeb87` for slots 4 to 6) and in this one, guidance line included.
With it, every run at `xhigh` kept the early reply as text, and
two of the three at `max` did not. This is an inference from nine runs and
not a measured cause: by the arrangement alone, the chance that both unmet
runs fall among the three at `max` is 3 in 36.

## VER-002's findings at this subject

- **F1, row 4.6 in one of three runs.** Reproduced at this subject: one of
  the phase's three judged runs met row 4.6, and the three criteria are
  unmet on that row alone.
- **F2, slots charged across dispatches.** Not reproduced. Read without a
  terminal, `readEpisodeAttempts` gave this dispatch 0 slots used, both for
  `max` and for `xhigh`, with the six older `verifying` receipts present.
  The live series filed slots 1 to 3 of dispatch 11. The regression case
  passed alone:
  `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^each episode dispatch owns its attempts across code changes and recorder restarts$' scripts/test-harness.mjs`,
  1 of 1 in 0.54 s.

## Focused cases and checks

- `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^operator turn (roles|prompt|judge) row' scripts/test-harness.mjs`:
  41 of 41 passed in 20.4 s. These are the 8 role rows, 15 prompt rows and
  18 judge rows.
- The fourteen installed role roots under `.claude/skills` and
  `.agents/skills`, read directly, each hold the Design's rule once,
  followed directly by the repair's guidance line once. None holds the old
  question-mark sentence. The twelve roots that are not the router's hold
  the Design's `blocked-turn` sentence once. The two router roots hold the
  router's sentence once. All fourteen hold the Design's
  `session-commands` sentence once.
- `measureColdStarts`: executor 51,681, planner 35,518, reviewer 46,160,
  verifier 42,609 and release-close 27,417 bytes, each `accepted`. The router
  is at 20,262, `within`, and the refuter is `unset`.
- `npm run format:check` passed, and `git diff --check` was clean.

## The host scratchpad grant

This verification's first write was a shell redirect into the scratchpad
that Claude Code printed for the session, a directory of the form
`<tmp>/claude-<uid>/s/<number>/scratchpad`, where `<tmp>` is the system
temporary root. The guard refused it as an outside-project write with no
equipped grant (`DOTLN_HARNESS_REFUSED`, WO-144). `claudeHostScratchpad` in
`packages/skeleton/src/harness-host.ts`, the same on `main`, derives the
grant's root as `<tmp>/claude-<uid>/<project key>/<session id>/scratchpad`.
For this session that directory did not exist, and the printed one did. The verifier used the
DotLn session scratch instead. [D029](decisions.md#wo-342-d029) boards the
defect.

## What was not run

The verifier ran no complete product gate and read no Copilot behavior. It
ran no terminal at an effort other than the one the command selected, since
the phase judges its first three starts. The words of the replies that the
host stored as marked rows are unknown. The display hook's records exist
only in the receipts, because each starter was removed after its run.
