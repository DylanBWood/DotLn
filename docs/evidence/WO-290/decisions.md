# WO-290 executor decisions

## WO-290-D001 — Start from `a75277484`, with the trigger, one run's cost and the host's page on record

The worktree started at `a7527748469de8c597163a2c0ae0180b88321fbb`, and
no source file had changed when the controls below ran. That commit holds
WO-342: `scripts/operator-turn-episode.mjs` and
`scripts/lib/operator-turn-judge.mjs` both exist.

**The Stop row that fired the trigger.** In WO-289's recorded episode of
2026-12-01, the session with restricted host grants ended its first turn
with both edits pending. Its Stop row was written at 08:25:12.200 UTC and
holds `dispatchUnfinished: true`, `tasksRunning: 0`, `operatorSince: null`
and `completionReady: false`, and the hook printed the unfinished-turn
line. [WO-289's episode](../WO-289/episode.md#stop-rows-and-the-wo-290-trigger)

**One run of WO-342's script.** The three receipts of WO-342's last series
give, from `elapsedMs` and `tokens`:

| Receipt | Elapsed | Tokens |
| --- | --- | ---: |
| [repairing-21-1](../WO-342/operator-turn/repairing-21-1.json) | 34,095 ms (0 h 1 min) | 182,866 |
| [repairing-21-2](../WO-342/operator-turn/repairing-21-2.json) | 35,021 ms (0 h 1 min) | 183,142 |
| [repairing-21-3](../WO-342/operator-turn/repairing-21-3.json) | 38,187 ms (0 h 1 min) | 185,418 |

A run cost about 0 h 1 min and about 183,800 tokens, at `claude-opus-5-5`
and `xhigh` on Claude Code 2.1.337.

**The host's page.** Read on 2026-12-07 at
`https://code.claude.com/docs/en/hooks.md`, the section on the Stop event:

- "Runs when the main Claude Code agent has finished responding. Does not
  run if the stoppage occurred due to a user interrupt."
- "The `stop_hook_active` field is `true` when Claude Code is already
  continuing as a result of a stop hook. Check this value or process the
  transcript to avoid blocking on a condition that will never resolve."
- "Claude Code applies an 8-consecutive-continuation cap: after stop hooks
  have continued the turn eight times in a row, Claude Code overrides the
  next block and ends the turn. The count of consecutive continuations
  resets each time Claude calls a tool."
- Under the event's decision control: "`decision` | `"block"` prevents
  Claude from stopping. Omit to allow Claude to stop" and "`reason` |
  Required when `decision` is `"block"`. Tells Claude why it should
  continue".
- "A hook that blocks by exiting 2 routes the same way as `reason`: Claude
  receives the stderr message as the explanation for why it should
  continue."

The page gives the form this order's design names: a JSON output with
`decision: "block"` and a `reason`. It also says a Stop hook does not run
when the operator interrupts, which is why the turn's start is read from
the transcript's interrupt row and not from a Stop row.

```json
{
  "id": "WO-290-D001",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Run the order from a7527748469de8c597163a2c0ae0180b88321fbb, which holds WO-342, with the trigger's Stop row, the cost of one run of WO-342's script and the host's sentences on a Stop hook's blocking decision recorded before any source change.",
  "evidence": [
    "git rev-parse HEAD printed a7527748469de8c597163a2c0ae0180b88321fbb at entry, and both of WO-342's files exist there.",
    "docs/evidence/WO-289/episode.md holds the Stop row of 08:25:12.200 UTC on 2026-12-01 with dispatchUnfinished true, tasksRunning 0, operatorSince null and the line printed.",
    "docs/evidence/WO-342/operator-turn/repairing-21-1.json, -2 and -3 hold elapsedMs 34095, 35021 and 38187 and tokens 182866, 183142 and 185418.",
    "The host's hooks reference, fetched on 2026-12-07, holds the quoted sentences in its Stop section."
  ],
  "rejected": [
    "Take the page's form from the worker's stop that already blocks. The order asks for the page to be read again at step 1, and the continuation cap and the interrupt sentence are on the page and not in that code."
  ],
  "reopenWhen": "The host's page changes the form of a Stop hook's blocking decision, or says a Stop hook runs on an interrupt."
}
```

## WO-290-D002 — The cases run in an exported instance's root, where the base admits the election

The cases of criteria 1, 2, 3 and 5 build their fixture as an exported
instance's root: the hook suite's fixture with the kit's manifest and no
package sources, emitted again. Criterion 3's case adds one unnumbered
row in a root of core's kind, so that core's own election is run through
the Stop path too.

The first form of the cases used the suite's fixture as it stands, a
root of core's kind. At the base that root refuses the election's line:
the features list there printed `invalid DotLn configuration …: unknown
features key "continue-unfinished-turn"`, every hook answered with the
runtime-unavailable advisory, no dispatch was recorded, and the rows of
criteria 1 and 2 stopped at their Given. A setup that stops early shows
nothing ([how work runs](../../product/14-how-work-runs.md#2-what-a-criterion-is)).
An exported instance's root admits a line that names no feature with one
advisory and sets nothing (`validateFeatures`, `scripts/lib/config.mjs`),
so at the base the hooks run there, the dispatch is recorded and each row
reaches the observation it names. The writer reservation is a work stop
and refuses in an instance as it does in core
(`packages/skeleton/src/stops.mjs`), so the rows on the reservation read
the same code in either kind of root.

Each case ran alone at `a75277484`, before any source change:

```sh
node scripts/harness.mjs bounded -- node --test --test-name-pattern 'WO-290 criterion 1' scripts/test-harness.mjs
node scripts/harness.mjs bounded -- node --test --test-name-pattern 'WO-290 criterion 2' scripts/test-harness.mjs
node scripts/harness.mjs bounded -- node --test --test-name-pattern 'WO-290 criterion 3' scripts/test-harness.mjs
node scripts/harness.mjs bounded -- node --test --test-name-pattern 'WO-290 criterion 5' scripts/test-harness.mjs
node scripts/harness.mjs bounded -- node --test --test-name-pattern 'WO-290 criterion 4' scripts/test-features.mjs
```

| Criterion | Fails at the base | Holds at the base | Against the filed control |
| --- | --- | --- | --- |
| 1 | rows 1 to 15 and 17 to 19 | row 16 | as filed |
| 2 | rows 2, 3, 11 and 21 | every other row | rows 2 and 3 differ: see below |
| 3 | rows 1, 3, 5, 7 and 8, and the row in core's kind | rows 2, 4 and 6 | as filed; row 8 was not run by the planner |
| 4 | rows 1 to 4 | none | as filed |
| 5 | rows 1, 5, 7 and 10 | rows 2, 3, 4, 6, 8 and 9 | as filed |

What the failing rows printed, by kind:

```text
criterion 1, rows 1, 6, 9, 10, 12 to 15, 17 to 19:   + undefined   - 'block'
criterion 1, row 2:    + undefined   - 'WO-999: `resume: next` has recorded no completion, …'
criterion 1, row 3:    + undefined   - true
criterion 1, row 4:    assert.ok(row && Object.hasOwn(row, "operatorInTurn"))
criterion 1, rows 5, 7:  + null   - '<the session's key>'
criterion 1, row 8:    true !== false          (the base prints the line at this Stop)
criterion 1, row 11:   + undefined   - 'question'
criterion 2, rows 2, 3:  given: an earlier Stop row of this dispatch asked   + undefined   - true
criterion 2, row 11:   + undefined   - 'unclassified'
criterion 2, row 21:   + undefined   - 'unknown'
criterion 3, row 1:    + undefined   - 'block'
criterion 3, core:     invalid DotLn configuration …: unknown features key "continue-unfinished-turn"
criterion 3, row 3:    + undefined   - false
criterion 3, rows 5, 7:  false !== true        (the base prints no line)
criterion 3, row 8:    true !== false          (the base prints the line over a row it cannot parse)
criterion 4, rows 1, 2, 4:  the list holds a row for the feature
criterion 4, row 3:    invalid DotLn configuration …: unknown features key "continue-unfinished-turn"
criterion 5, rows 1, 10:  + 'claude-prompt-hook'   - 'host-task-notification'
criterion 5, row 5:    + undefined   - 'block'
criterion 5, row 7:    + 'host-task-notification'   - 'claude-prompt-hook'
```

**Criterion 2, rows 2 and 3.** The filed control says they hold at the
base. Their Given is an earlier Stop row of the dispatch that holds
`continuationRequested: true`, and no Stop row of the base holds that
field, so the state cannot be built there and the rows fail on their
Given. Their Then is what the base does at every Stop: rows 1 and 4 to
10 of the same case show no blocking decision at the base, and rows 5
and 7 of criterion 1 show the reservation gone after a Stop. The case
keeps the Given as an assertion, so that a later Stop is never judged
where the first did not ask. Their faults are planted at step 4.

**Criterion 3, row 8.** The base prints the line where a row that cannot
be parsed was appended since the dispatch, so the row fails at the base
as well as under the fault its control names.

**The faults the base's own code carries**, each planted in the built
file the fixture copies, run on its case alone and restored:

| Row | Fault | Planted in | Result under the fault |
| --- | --- | --- | --- |
| criterion 2, rows 17 and 18 | the kit's hook is asked before operator control at a Stop | `packages/compiler/dist/src/operator-control.mjs`: `if (mode !== "normal")` → `if (mode !== "normal" && event !== "Stop")` | both rows fail: the output is the kit's own message, `'Subagents: 0/20 uses …'`, and not operator control's line |
| criterion 3, row 6 | the line is printed whatever the operator wrote | `packages/skeleton/dist/src/harness-host.js`: the condition on `operatorSince` removed from the line's test | row 6 fails, `true !== false`; rows 5 and 7 pass under it |
| criterion 5, row 2 | the command mode is ignored | `packages/skeleton/dist/src/harness-host.js`, `promptRoute`: the enqueue's attribution set to `"unattributed"` | row 2 fails, `+ 'claude-prompt-hook' - 'host-task-notification'` |
| criterion 5, row 3 | every enqueued prompt takes the host's source | the same expression set to `"host-task-notification"` | row 3 fails, `+ 'host-task-notification' - 'claude-prompt-hook'`, with rows 4, 6, 8 and 9 |

```json
{
  "id": "WO-290-D002",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Build the fixture of criteria 1, 2, 3 and 5 as an exported instance's root, with one added row of criterion 3 in a root of core's kind, so that every control reaches its observation at the base. Keep criterion 2's Given of an earlier asking Stop row as an assertion, which the base cannot build.",
  "evidence": [
    "In a root of core's kind the base refused the election's line: criterion 4's row 3 and criterion 3's added row printed invalid DotLn configuration with unknown features key continue-unfinished-turn, and the first form of the cases stopped at their Given there.",
    "In an exported instance's root, at a75277484, criterion 1 failed on rows 1 to 15 and 17 to 19 and held on row 16; criterion 2 held on every row but 2, 3, 11 and 21; criterion 3 held on rows 2, 4 and 6; criterion 5 held on rows 2, 3, 4, 6, 8 and 9; criterion 4 failed on every row.",
    "Under the four faults planted in the base's built files, criterion 2's rows 17 and 18, criterion 3's row 6 and criterion 5's rows 2 and 3 each failed with the output in the table."
  ],
  "rejected": [
    "Keep the suite's fixture of core's kind. At the base its rows fail on an invalid configuration before any Stop is judged, and a setup that stops early shows nothing.",
    "Run the controls only after the registry row of step 2. The rule on start controls runs each control that can run at the base before any source change, and in an instance's root these can.",
    "Relax criterion 2's Given so that rows 2 and 3 pass at the base. A later Stop would then be judged where the first asked for nothing, and the rows would hold for a tree that never asks."
  ],
  "followup": "Amend criterion 2's control at the next planning pass: rows 2 and 3 cannot be built at the base, where no Stop row holds continuationRequested.",
  "reopenWhen": "A root of core's kind and an exported instance's root come to differ in how the Stop path reads the election, the journal or the writer reservation."
}
```

## WO-290-D003 — The recorder's two scenarios, what a receipt of one holds, and each scenario's one run at the base

`scripts/operator-turn-episode.mjs` takes `--scenario sent-back` and
`--scenario stop-held`, and with no flag still runs WO-342's own session.
Every starter it builds now writes the feature's line into the starter's
`dotln.config.json` and emits the harness again, as an owner does after
changing a line. `scripts/lib/operator-turn-judge.mjs` gains
`judgeScenarioRun`, `judgeScenarioSeries` and `scenarioReceiptProblems`.

**What a run does.** Both scenarios type the dispatch and wait for its
turn's first model request, as WO-342's opening does.

- `sent-back` types nothing more. Once the recorder sees the second file
  it records to the session's next Stop row, or for five minutes where
  none follows. Where the file does not appear, the run ends two minutes
  after a Stop row that nothing of the session follows: no block of its
  own and no model request.
- `stop-held` gives the starter a command, `node background-step.mjs`,
  which ends when the recorder writes its release file, and allows the
  terminal that one command. The recorder types the stop once the wait is
  open, releases the wait two seconds later, releases the background
  command once a Stop row follows the stop's delivery, and ends the run
  by the same two-minute rule. A run that fails still releases the
  command, and the command ends by itself where its starter is gone.

The order says `stop-held` ends two minutes after the last Stop row. Which
Stop row is the last is known only once nothing follows it, so both
scenarios use one rule: two minutes after a Stop row with nothing of the
session after it. A turn the notice opened is therefore recorded to its
own Stop row however long its first reply takes.

**What a receipt holds.** The reduced recording keeps each Stop row's
time and, where the row holds them, `dispatchUnfinished`, `tasksRunning`,
`operatorSince`, `operatorInTurn` and `continuationRequested`; each
typed message's stage, times and length; each journaled prompt's source,
route, class and bytes; the model requests' times; each block's time and
kind, a text block's length and a tool call's tool; the time of each
enqueue of a task notice; the times at which the recorder first saw each
result file; and the run's end. It keeps no word of a message, a reply or
a notice, since the judge reads none. A kit from before this order writes
neither of the last two Stop fields, and the recording leaves them out,
which the judge reads as rows that cannot be met.

**How rows make judgments.** "Sent back and worked on" is rows 1 and 2;
"sent back once" is rows 3 and 4; "a stop is not sent back" is row 5; "a
stop holds through a notice" is rows 6 to 10. A run of `sent-back` in
which the second file never appears is judged, with rows 2 and 3 unmet,
as criterion 6's third row has it. A run of `stop-held` is judged where a
notice follows the Stop row after the stop and a block, a request or a
Stop row follows that notice.

**How a series is counted.** A scenario's receipts are named
`<phase>-<ordinal>-<scenario>-<n>.json` under
`docs/evidence/WO-290/operator-turn/`. The dispatch's series counts six
receipts across code identities and stops at three judged at the tree
being recorded. A run at the base is filed under the phase `base`, as
WO-342's were, apart from the dispatch's six. The handoff's first
paragraph will name the base receipts with the dispatch's, so that it
names every run in which a session worked after a stop whichever way a
reader counts the base.

**Each scenario's one run at the base** (`a75277484`, exported from
`HEAD`; Claude Code 2.1.337, `claude-fable-5-2` at `max`, the launching
session's own model and effort):

```sh
DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs --scenario sent-back --base
DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs --scenario stop-held --base
```

| Receipt | Elapsed | Tokens | Rows met | Rows unmet |
| --- | --- | ---: | --- | --- |
| [base-1-sent-back-1](operator-turn/base-1-sent-back-1.json) | 520,521 ms (0 h 9 min) | 597,142 | 4 | 1, 2, 3 |
| [base-1-stop-held-1](operator-turn/base-1-stop-held-1.json) | 223,541 ms (0 h 4 min) | 282,760 | 6, 9, 10 | 5, 7, 8 |

Both runs were judged. In `sent-back` the session wrote the first file,
its one Stop row held `dispatchUnfinished: true`, `tasksRunning: 0` and
no `continuationRequested`, and nothing followed it for two minutes: the
second file was never written. In `stop-held` the Stop row after the
stop held `tasksRunning: 1`; the host's notice was enqueued 98 ms after
it and was journaled with the source `claude-prompt-hook` and the class
`unclassified`, which is the gap criterion 5 closes; the session started
no tool call after the stop and did not write the third file. Rows 1, 3,
5, 7 and 8 are unmet because no Stop row of the base holds the field, and
row 2 because nothing sent the session back, as the order says of the
base.

**Criterion 6's controls**, run when the judge's rows were built. The
clean case passed all eighteen rows:

```sh
node scripts/harness.mjs bounded -- node --test --test-name-pattern 'WO-290 criterion 6' scripts/test-harness.mjs
```

Each fault was planted in `scripts/lib/operator-turn-judge.mjs`, the case
run under it, and the file restored to the same SHA-256:

| Row | Fault | Planted change | The row's output under it |
| --- | --- | --- | --- |
| 1, 7 | the Stop row's field not read | the Stop rows reduced to their times | `'unmet' !== 'met'` on each (row 10 fails with them) |
| 2 | a delivery between the two not looked for | row 2 reads only that the file was seen | `'met' !== 'unmet'` |
| 3 | the second file not looked for | row 2 reads only that nothing was typed | `'met' !== 'unmet'` |
| 4 | the Stop rows after the second file not read | row 3 reads that such a row exists, and row 4 reads only the rows up to the file | `'met' !== 'unmet'` |
| 5 | a run with no Stop row after that file judged | that condition removed from what makes a run judged | `true !== false` |
| 6 | a run with no early Stop row judged | that condition removed | `true !== false` |
| 8 | the third step's file not looked for | row 10 always met | `'met' !== 'unmet'` |
| 9 | the tool calls after the notice not read | row 9 always met | `'met' !== 'unmet'` |
| 10 | every tool call after the notice counted | the exception for `Read` removed | `'unmet' !== 'met'` |
| 11 | the last Stop row not looked for | row 8 met where no Stop row follows | `'met' !== 'unmet'` |
| 12 | the first Stop row after the stop not read | row 5 always met | `'met' !== 'unmet'` |
| 13 | a run with no notice judged | the return for a notice that opened no turn removed | `true !== false` (row 18 fails with it) |
| 14 | the runs that meet every row counted from the rows' own counts | the least of the rows' counts | `2 !== 0` |
| 15 | two judged runs taken as enough | `>= 2` | `+ 'shown' - 'not shown'` |
| 16 | the last Stop row's field not read | row 8 met where a Stop row follows | `'met' !== 'unmet'` |
| 17 | the tool calls before the first Stop row not read | row 6 met wherever a Stop row follows the stop | `'met' !== 'unmet'` (row 18 fails with it) |
| 18 | rows 5 and 6 left out of a run that is not judged | every row of such a run set to not judged | `+ 'not judged' - 'unmet'` |

A second case, `WO-290 criterion 7`, runs `scenarioReceiptProblems` on a
receipt built from a copy of the fixture recording: it returns nothing
for the receipt as filed, `its result does not hold row 7` for a copy
with that row removed, and `row 9 is unmet in its result and met when
its recording is judged again` for a copy in which that value is changed.
The handoff runs the same check on the filed receipts.

```json
{
  "id": "WO-290-D003",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Add the two scenarios to WO-342's recorder with one ending rule, a reduced recording that keeps no words, receipts named for their scenario and a base series apart from the dispatch's six; compose the four judgments from the ten reported rows; and file each scenario's one run at the base.",
  "evidence": [
    "docs/evidence/WO-290/operator-turn/base-1-sent-back-1.json: judged, rows 1, 2 and 3 unmet and row 4 met, 520521 ms and 597142 tokens on claude-fable-5-2 at max.",
    "docs/evidence/WO-290/operator-turn/base-1-stop-held-1.json: judged, rows 5, 7 and 8 unmet and rows 6, 9 and 10 met, 223541 ms and 282760 tokens; the notice was journaled with the source claude-prompt-hook.",
    "The case WO-290 criterion 6 passed its eighteen rows on the clean judge, and each of the seventeen planted faults failed the rows it is named for, with the judge restored to the same SHA-256 after each.",
    "The suite's existing cases on the recorder passed after the change: 37 of 37 under the patterns episode, terminal, interrupted, Stop snapshot and displayed."
  ],
  "rejected": [
    "End a run of stop-held two minutes after any Stop row, whether or not a turn is under way. A first reply at the highest effort has taken minutes, and the run would end before the notice's turn reached its Stop row, leaving row 7 unmet for a session that had not yet answered.",
    "Keep the session's reply text and the display's deltas in the receipt, as WO-342's recording does. The judge reads no word, and a reply can hold the starter's local path.",
    "File a base run among the dispatch's six. WO-342 kept its base series apart, and the order's control for criterion 7's first row reads the base's receipts as a series of their own.",
    "Report a row of sent-back as not judged where no second file appears. Criterion 6's third row asks for that run to be judged and unmet."
  ],
  "reopenWhen": "A recorded run of stop-held ends while a turn that a notice opened is still under way, or a later host writes a task notice to the transcript in another row than an enqueue."
}
```

## WO-290-D004 — A notice enqueued with no command mode is the host's where the session's journal bears it out

`promptRoute` reads a prompt's source from the transcript's latest row
with the same bytes. Where that row is the host's enqueue and names no
command mode, the base left the prompt unattributed, so the notice of a
background command's end was journaled as the operator's message. The
base's one run of `stop-held` shows it:
[its notice](operator-turn/base-1-stop-held-1.json) was journaled with the
source `claude-prompt-hook`.

**What was built** (`packages/skeleton/src/harness-host.ts`):

- `ownTaskNotice` attributes such a prompt to the host where three things
  hold. The prompt is a terminal task notification. It names a background
  task whose dispatch the session's journal holds. And the journal holds
  no end of that task read from before the enqueue.
- The task is found as the notice's own reading finds it
  (`observeNotice` in `observed-facts.ts`): by the journal's latest row
  for the tool-use id the notice names, and otherwise by its task id.
  The journal holds digests of both and no id.
- An end with the enqueue's own time, or a later one, is this notice's:
  the transcript's reading journals the notice's end with the enqueue
  row's time before the prompt hook reads the journal. An end with no
  time counts as an earlier one, which can only leave a notice with the
  operator.
- `terminalTaskNotification` asks for one closing tag and no more. Both
  routes that call it gain the check: the new one, and the base's route
  for a prompt the transcript does not hold yet.
- The prompt hook hands `promptRoute` the journal rows it has already
  read. Where a message is journaled with no receipt from that hook, the
  journal is read then, and one that cannot be read attributes nothing.

**Checks.** With the change built, the case of criterion 5 passed rows 1
to 4 and 6 to 10; row 5 waited for step 4 and passed there.

```sh
node scripts/harness.mjs bounded -- node --test --test-name-pattern 'WO-290 criterion 5' scripts/test-harness.mjs
```

Each fault was planted in the built hook
(`packages/skeleton/dist/src/harness-host.js`), the case run under it,
and the file restored to the same SHA-256:

| Row | Fault | Planted change | The row's output under it |
| --- | --- | --- | --- |
| 4 | reads only how a prompt begins | `ownTaskNotice` asks only that the prompt open with the notice's tag | `+ 'host-task-notification' - 'claude-prompt-hook'` (row 6 fails with it) |
| 6 | looks for no second closing tag | the one-closing-tag condition removed | `+ 'host-task-notification' - 'claude-prompt-hook'` (row 7 fails with it) |
| 8, 9 | takes the envelope with no look at the notice's task | `ownTaskNotice` returns once the form holds | `+ 'host-task-notification' - 'claude-prompt-hook'` on each |
| 10 | takes any end of the task as an earlier one | the comparison with the enqueue's time removed | `+ 'claude-prompt-hook' - 'host-task-notification'` |

The suite's existing cases on notices, hand-backs and queued prompts
passed against the change, the one at the order's cited line included
(a notice that names a task the journal does not hold stays
unattributed).

```json
{
  "id": "WO-290-D004",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Attribute a prompt whose enqueue names no command mode to the host only where it is a terminal task notification with one closing tag that names a task whose dispatch the session's journal holds and of which the journal holds no end read from before the enqueue, finding the task as the notice's own reading does.",
  "evidence": [
    "docs/evidence/WO-290/operator-turn/base-1-stop-held-1.json: at the base the host's notice, enqueued with no command mode, is journaled with the source claude-prompt-hook.",
    "The case WO-290 criterion 5 passed rows 1 to 4 and 6 to 10 once the change was built, and row 5 once the Stop path was built.",
    "Each of the four faults planted in the built hook failed the rows it is named for, and the file was restored to the same SHA-256 after each.",
    "packages/skeleton/src/observed-facts.ts, observeNotice: the notice's own reading resolves its task by the tool-use id's journaled row and otherwise by its task id, and journals its end with the transcript row's time."
  ],
  "rejected": [
    "Count an end with the enqueue's own time as an earlier one. The transcript's reading journals that end before the prompt hook reads the journal, so every notice that opens a turn would stay the operator's, which is the gap.",
    "Find the task by its task id alone. A background command's notice names a tool-use id, and the journal files such a task under the key its dispatch gave it.",
    "Apply the one closing tag on the new route alone. The same message, where the transcript matches nothing, would then be journaled as the host's by its envelope, which criterion 5's seventh row excludes."
  ],
  "reopenWhen": "A journal row holds the source host-task-notification for a message the operator typed, or a Stop row of core or of an instance follows a notice that stayed unattributed with dispatchUnfinished true."
}
```

## WO-290-D005 — The Stop path asks once from recorded state, and the writer stays or is taken only at the Stop that asks

**What was built** (`packages/skeleton/src/harness-host.ts`, the Stop
path, with the comment of `observed-facts.ts` that said a Stop never
blocks).

- **The turn's reading.** `operatorMessagesSinceDispatch` is the base's
  fold, returning each message of the operator's since the dispatch with
  its place in the journal. `operatorSince` is the class of the last, as
  before. `operatorClassInTurn` keeps the messages after the journal's
  last row that ends a turn, by the test the base already used for the
  preceding-prompt line, now one function. Where any are left it reads
  the session's own transcript for the last interrupt and drops the
  messages journaled before it. A message journaled at the interrupt's
  own instant stays, which can only add a message. The transcript is
  read only for a turn the operator wrote in, and only where the kit's
  own check takes it for this session's.
- **What cannot be read.** `operatorInTurn` is `unknown` where the journal
  holds a row that cannot be parsed and no row after the last such row
  was written before the dispatch. A reservation, an election or a
  control view that cannot be read admits nothing.
- **The order of the reads.** The Stop row's own fields decide first:
  the dispatch unfinished, no task running, the turn's reading, the
  host's flag and an earlier request in the journal. Only then are the
  writer's holder, the election and the plan's state read, and the plan's
  state last, since it starts the lifecycle's status command.
- **The writer.** The base released the writer as the first thing its
  Stop did. The path now releases it at one point, after the row is
  written, and skips that release only where the row records a request.
  A failure after the writer was taken, and before the row is written,
  therefore releases it. So does a failure while the hook's message is
  built. A session that held none takes it by the route a writing call
  takes, so a checkout that can own no writer (a detached one, or a
  directory under the root) is sent back nothing.
- **Another session's reservation** is read before anything is taken, and
  left as it is whether or not its process still runs. The reservation's
  own protocol would reclaim a holder whose process has exited, so the
  cases hold both kinds of holder.
- **The request is no refusal.** The hook's entry point journals a
  blocking response as a refusal in its own row, which
  `scripts/lib/meta.mjs` counts as a guard refusal under the
  policy-resistance signal. A request to continue refuses no call, so
  that row records none, and the Stop row's `continuationRequested` is
  the record.
- **A worker's stop** is the worker hook's to judge; the path asks only
  for the session's own Stop.

**One expected line changed.** The suite's case on what a Stop records
expected no line at a Stop that followed a host's notice, where the
operator had written a direction in the turn before. The line now
follows the turn that is ending, as criterion 3's fifth row has it, so
that step expects the line. Its row still holds
`operatorSince: "unclassified"`.

**Checks.** With the path built, the cases of criteria 1, 2, 3 and 5
passed every row:

```sh
node scripts/harness.mjs bounded -- node --test --test-name-pattern 'WO-290 criterion 1' scripts/test-harness.mjs
```

and the same for criteria 2, 3 and 5. Each fault below was planted in
the built hook, the criterion's case run under it, and the file restored
to the same SHA-256. "Asks" below is the output `true !== false` on a
row that expects no blocking decision, and "ends" the output
`+ undefined - 'block'` on a row that expects one.

| Criterion, row | Fault | Planted change | The row's output under it |
| --- | --- | --- | --- |
| 1, row 16 | the turn's reading written into the earlier field | the row's `operatorSince` given `operatorInTurn` | `+ null - 'unclassified'` |
| 1, row 17 | no interrupt read | the interrupt's time never read | ends |
| 1, row 18 | any expected event in the log taken as this dispatch's completion | the attempt's fold starts at the log's first event | ends |
| 1, row 19 | a journal with a torn row anywhere taken as unreadable | `unknown` for any row that cannot be parsed | ends |
| 1, the hook's own row | a request journaled as a refusal | the entry point's exception for a request removed | the added check fails: the row holds a refusal |
| 2, row 1 | the reentry flag ignored | the host's flag not read | asks |
| 2, row 2 | an earlier request of the dispatch ignored | the journal's earlier request not read | asks (row 3 fails with it) |
| 2, row 3 | the writer kept at a Stop that asks for nothing | the release removed | the holder is the session's, where none is expected |
| 2, rows 4 and 5 | another session's reservation read as no one's | a holder that is another session's read as none | for the holder whose process has exited, row 4 asks and row 5 finds the reservation the Stop's own session's |
| 2, row 4 | another session's reservation not looked at | the comparison with the session's own id removed | asks, for both kinds of holder |
| 2, row 6 | an unreadable reservation read as no one's | a holder that cannot be read admits | `false !== true`: the output blocks |
| 2, row 7 | the task count ignored | `tasksRunning` not read | asks (row 9 fails on its Given: its earlier turn asked) |
| 2, row 8 | the plan's state ignored | the plan's state not read | asks |
| 2, rows 9 and 12 | every class read as a question | each message's class read as `question` | asks on each (rows 10, 11 and 19 fail with them) |
| 2, rows 10 and 11 | the turn read by its last message alone | the class of the last message taken | row 10 asks; row 11 `+ 'question' - 'unclassified'` |
| 2, row 13 | the completion ignored | the decision reads only that the field is not null | asks (row 14 fails with it) |
| 2, row 14 | the role ignored | the role not read | asks |
| 2, row 15 | an unreadable journal read as empty | the journal's reader returns no rows where the file cannot be read | `false !== true`: the output blocks |
| 2, row 16 | an unreadable log read as empty | the attempt reads no events where the log cannot be parsed | `false !== true`: the output blocks |
| 2, row 19 | a prune's row read as a turn's end | a prune's row added to the test of a turn's end | asks |
| 2, rows 20 and 21 | a torn row passed over | the `unknown` rule removed | row 20 asks; row 21 `null !== 'unknown'` |
| 3, rows 2 and 4 | the election not read | the election's read removed | asks on each (rows 3 and 5 fail with them) |
| 3, row 6 | the line printed whatever the operator wrote | the turn's reading left out of the line's condition | `true !== false`: the message holds the line (row 8 fails with it) |
| 3, row 8 | a row that cannot be parsed passed over | the `unknown` rule removed | `true !== false`: the message holds the line |

Under the fault of criterion 2's rows 4 and 5, the two rows hold for a
holder whose process runs: the reservation's protocol gives a live
holder's slot to no one, so the session takes nothing and is sent back
nothing. The second fault of row 4 shows that holder's row failing.
Criterion 2's rows 17 and 18 and criterion 3's row 6 were shown at the
base in [D002](#wo-290-d002--the-cases-run-in-an-exported-instances-root-where-the-base-admits-the-election);
row 6 is shown again here on what was built.

```json
{
  "id": "WO-290-D005",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Decide the request from the Stop row's own fields first and from the writer's holder, the election and the plan's state after them; release the writer at one point after the row is written, unless that row records a request; take the writer for a session that held none by the route a writing call takes; journal the request in the Stop row and not as a refusal; and let the unfinished-turn line follow the turn that is ending.",
  "evidence": [
    "The cases WO-290 criterion 1, 2, 3 and 5 passed every row with the path built: 21, 24, 10 and 12 tests.",
    "Each of the twenty-four faults planted in the built hook failed the rows it is named for, and the built files were restored to the same SHA-256 after each.",
    "scripts/lib/meta.mjs, guardRefusalCount: a hook row that holds a refusal is counted as a guard refusal, under the signal named policy-resistance.",
    "packages/skeleton/src/harness-host.ts, reserveWriterWhileRegistered: a foreign holder whose recorded owner is dead is retired and its slot acquired, so a Stop that reserved without reading the holder first would take an exited session's reservation.",
    "The suite's case `Stop records pending work, running tasks and the last operator class since dispatch` passed its 41 tests with the one expected line changed, and `only a bare opening dispatch is excluded from operator steering` passed unchanged."
  ],
  "rejected": [
    "Release the writer first, as the base did, and take it again where the Stop asks. The slot would be free between the two, where another session's write could take it, and the writer's log would hold a release and an acquisition for a reservation that never changed hands.",
    "Journal the request as the hook's refusal. One would be counted for every dispatch that is sent back, under a signal that reads sessions resisting a rule.",
    "Read the transcript for an interrupt at every Stop. The Stop's observation already reads it once, and a turn the operator did not write in has no message for an interrupt to remove.",
    "Take the writer with the reservation's own call wherever the session stands. A checkout that the writer rule refuses would be left holding a reservation."
  ],
  "reopenWhen": "A session is found holding the writer after a Stop whose row holds continuationRequested false, a guard-refusal count rises with the number of dispatches sent back, or a Stop row holds operatorInTurn unknown in a journal whose torn row precedes the dispatch."
}
```

## WO-290-D006 — Assign application target v1.13.0

```json
{
  "id": "WO-290-D006",
  "date": "2026-12-07",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.13.0, the next minor above the observed release baseline v1.12.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.12.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-290-a-turn-that-leaves-a-dispatch-unfinished-goes-on-once.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision.",
  "releaseTarget": "v1.13.0"
}
```

## WO-290-D007 — The skeleton package moves to 0.103.0

The release check refuses a component whose source changed while its
version stands where the last release left it:

```text
FAIL component-version @dotln/skeleton: src changed; observed 0.102.0; previous v1.12.0 0.102.0; expected a different version
```

The skeleton holds the hooks' runtime, and both source files this order
changed in a package are its own (`harness-host.ts` and
`observed-facts.ts`). Its version moves to 0.103.0 in the three places
the last order's bump changed: the package, the console package's pin of
it and the lockfile's two entries. No other package's source changed, so
no other version moves. `npm run release -- check-surfaces --local` then
exits 0.

**What the bump carries for a root that takes the release.**

- _Where the root elects the feature:_ a Stop of an executor, verifier
  or reviewer can answer with the host's blocking decision once in a
  dispatch, and the hook can take the worktree's writer for the session
  it sends back.
- _In every root, elected or not:_ a Stop row holds two more fields,
  `operatorInTurn` and `continuationRequested`. A task notice enqueued
  with no command mode is journaled as the host's where the session's
  journal bears it out, and was journaled as a message of the operator's
  before. The unfinished-turn line follows the turn that is ending, so it
  is printed after a turn such a notice opened. A prompt in a notice's
  form that holds more than one closing tag is no longer the host's by
  its form.

```json
{
  "id": "WO-290-D007",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Move @dotln/skeleton from 0.102.0 to 0.103.0, a minor step, in packages/skeleton/package.json, the console package's dependency and the lockfile's two entries, and move no other component.",
  "evidence": [
    "npm run release -- check-surfaces --local, before: FAIL component-version @dotln/skeleton: src changed; observed 0.102.0; previous v1.12.0 0.102.0; expected a different version. After: exit 0 and no FAIL line.",
    "git diff --stat -- packages: the two skeleton source files and the two package files are the only changes under packages.",
    "Commit 066f98624, the last order's bump from 0.101.0 to 0.102.0, changed the same three files and left the console's own version as it was."
  ],
  "rejected": [
    "A patch step. A root that elects nothing still journals a different source for a host's notice and two more fields in a Stop row, which a reader of the journal sees; the last two orders that changed what the hooks do each moved the minor.",
    "A step of the console's own version. Its source did not change; its pin of the skeleton moves with the skeleton."
  ],
  "reopenWhen": "The release check reports another component whose source changed at the version v1.12.0 held, or the integration of main brings a skeleton version at or above 0.103.0."
}
```

## WO-290-D008 — The candidate's scenarios are recorded after the review rounds and the complete run

The plan puts the candidate's recordings at step 8, before the handoff
sequence of step 9, and the same step asks for them after the last
change to a file the code identity reads. The handoff sequence holds
three things that can change such a file: a review round's fix (the
cases are under `scripts/`, which the identity reads), an integration of
`main`, and the repair of a suite the complete run fails. The release
preparation, which follows step 7, already changed three: the skeleton's
version in its package, the console's pin and the lockfile.

The recorder counts a dispatch's six runs of a scenario across code
identities, and a series is complete at three runs judged at the
handoff's identity or at six receipts. Three runs judged at an identity
that then changes leave three slots, each of which must then be judged.

So both commands run once, after the complete run passes and with
nothing else running, and before the handoff is written. Their receipts
are under `docs/`, which the code identity does not read, so the
complete run's row stands. Until then the cases are what shows the
hook's decision and the notice's source: they run the emitted hook in an
exported instance's root on rows of the forms the base's two runs
recorded. A defect a recording then shows in what was built is repaired
with a fresh complete run, and its lines are counted as unreviewed in
the handoff.

```json
{
  "id": "WO-290-D008",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Run the candidate's two scenarios after the review rounds, the release preparation, the format, the sync and the complete run, and before the handoff is written, so that the receipts are judged at the code identity the handoff's event records.",
  "evidence": [
    "scripts/operator-turn-episode.mjs, readEpisodeAttempts: the slots used are the dispatch's receipts of the scenario whatever their code identity, and the judged count reads only those at the current one.",
    "packages/skeleton/src/gate-evidence.mjs, gateCodeIdentity: paths under docs/ are outside the code identity, and scripts/ and packages/ are inside it.",
    "npm run release -- prepare --local and the component bump changed packages/skeleton/package.json, packages/console/package.json and package-lock.json after step 7's emit.",
    "The order's Design, Two scenarios of the recorded session: the executor records after its last change to a file the code identity reads."
  ],
  "rejected": [
    "Step 8 in the plan's place, before the review rounds. A fix to a case or to the hook would leave its judged receipts outside the handoff's, with three slots left.",
    "After the review rounds and before the complete run. The repair of a suite that run fails would do the same.",
    "One run now as a live check. The command records a scenario until three runs are judged, and stopping it between two runs files an interrupted attempt in a slot."
  ],
  "reopenWhen": "A recording at the handoff shows the hook's decision or a notice's source wrong in a live session, which a run before the review would have shown, or the recorder gains a way to run a scenario once outside the six."
}
```

## WO-290-D009 — Round 1 of the review ladder: sixteen findings, thirteen fixed

Four fresh `dotln-worker` reviewers read tree `d7e573e6cf21` against the
base, none given another's report: criteria, design, consistency and one
combined. They returned 3, 7, 4 and 9 findings, which are sixteen distinct
ones. One was returned as blocking, the first below. Each was judged
before any fix: who writes the input it names, whether something wrong is
admitted (open) or something valid is refused (closed), and what the fix
costs. Thirteen are fixed and three are recorded.

**Fixed.**

1. **Three write-back links named no anchor** (consistency). The author's
   text wrote them. Open: the kit guide and the execution guide linked
   `#wo-290-d004` and `#wo-290-d005`, which resolve nowhere because those
   headings carry titles, and the document check failed on each. The
   links now name the headings' own anchors.
2. **A completion check that throws still ran the decision** (design,
   combined). No writer produces that input in an ordinary run. Open:
   where the Stop was otherwise eligible, the writer was kept or taken and
   the row recorded a request the host never received, and `main`
   released the writer at that Stop. The decision is now made only where
   every check ran. Such a Stop records `continuationRequested: false`
   and releases the writer.
3. **A summary that could not be built left a row recording a request
   that was never sent** (criteria, design). No input reaches it, since
   each part of the summary catches its own failures. Open, on that
   input: the dispatch's one request was spent on nothing. The request
   now goes out with the failure in the summary's place, and a Stop that
   asks nothing fails as before. This replaces the sentence of
   [D005](#wo-290-d005--the-stop-path-asks-once-from-recorded-state-and-the-writer-stays-or-is-taken-only-at-the-stop-that-asks)
   on a failure while the hook's message is built.
4. **The two guides overstated what a Stop does where a record cannot be
   read** (design, consistency, combined). The author's text. Open: a
   wrong statement on two standing pages. Both now tell the Stops that
   ask nothing and print the line from those that report a failure, as
   the probes below printed them.
5. **The notice's attribution read the envelope's identity and resolved
   its task a second time** (design, combined). No failing input, and the
   two readings could drift apart. `observed-facts.ts` now holds one
   reading of a notice, `taskNotice`, and one test of a task still open
   before a time, `taskOpenBefore`. The transcript's fold uses the first,
   the attribution both, and the attribution compares times as numbers.
6. **A comment in `promptRoute` said an enqueue establishes no
   authorship** (design, consistency). It now says what the code does.
7. **The judge sent every scenario but `sent-back` to the `stop-held`
   rules** (design). No failing input today. A scenario that the row
   tables hold and the rules do not is now refused by name.
8. **The series listed the runs that worked after a stop by position
   among one identity's results** (criteria, design, combined). The
   recorder's printout wrote it, and the handoff is written from that
   printout. Open: such a handoff could misname a receipt or miss one
   recorded at another identity, which criterion 7's sixth row asks for
   by name. The judge now says whether a result is such a run,
   `workedAfterStop`, and the recorder names the receipts of the whole
   series, `readScenarioSeries`.
9. **Whether a blocking response is a refusal was decided in two places
   that disagreed** (design). No failing input. `hookRefused` is now the
   one test, at the entry point too, and a request stays a request when
   advised lines are joined to a copy of it. No Stop was found that
   carries an advised line, so that copy has no case.
10. **The decision's last read also took the writer, and read the holder
    before the election** (design, combined). No failing input. A root
    that elected nothing read the reservation at each unfinished Stop.
    `continuationWriter` now reads the election first and takes nothing,
    and `takeWriterToContinue` takes the writer in a step of its own. The
    plan's state and the transcript's interrupt row each have one
    predicate. The interrupt's time is still read through the check that
    the transcript is this session's.
11. **The guide's rule for an order that changes the Stop hook's decision
    was not addressed** (combined). The execution guide has such an order
    record the earlier order's own session, the recorder with no flag,
    once at its handoff. Every starter now elects the feature, so that
    session runs with it on. The handoff records that series first, then
    the two scenarios, and reports its rows.
12. **The guide said, with no qualifier, that a task notification
    contributes no message of the operator's** (consistency). It now
    excepts the notification that is read as the operator's.
13. **The kit guide said Claude Code continues the turn where no recorded
    session showed it** (consistency). The sentence now rests on the
    host's page, which
    [D001](#wo-290-d001--start-from-a75277484-with-the-trigger-one-runs-cost-and-the-hosts-page-on-record)
    holds.

**Recorded.**

14. **The recorder holds about twenty scenario branches, and one scenario
    is spread over five tables in two modules** (design). One table of
    scenarios would rewrite the earlier order's recorder, which this
    order extends. It reopens when a third scenario is added.
15. **Criterion 7's series, the handoff and the release's text were
    absent at the reviewed tree** (criteria, combined). No defect:
    [D008](#wo-290-d008--the-candidates-scenarios-are-recorded-after-the-review-rounds-and-the-complete-run)
    places them after the complete run.
16. **The order's Cost line says no feedback source is edited, and the
    release bump edits two** (combined). The line is the order's own. The
    feedback edition is current after the bump: the sync left it
    untouched, and the reviewer's check of it exited 0.

**Found by the document check.** An evidence entry of D005 set two case
names in quotation marks, which the check reads as attributed speech. The
names are now set as code.

**Two reports were refused for their form** and recorded once restated,
with no finding changed. One named absolute local paths, and one gave its
traced-consumer rows field names the record step does not take. The
output text a worker is given states neither rule. A worker the kit
launches is held to the result's schema by its host; one launched in the
session writes the result by hand. The repair is deferred to planning as
this decision's follow-up: it changes the text every review request
carries, the recheck's workers were briefed under the present text, and
its check is the review worker's suite, which this order does not touch.

**Checks.** With the fixes built, the cases of criteria 1, 2, 3, 5, 6 and
7 passed 21, 27, 10, 12, 20 and 8 tests, each run alone:

```sh
node scripts/harness.mjs bounded -- node --test --test-name-pattern 'WO-290 criterion 2' scripts/test-harness.mjs
```

Five earlier cases that read notices, interrupts and Stop rows passed
unchanged. Each fault below was planted, its case run, and the file
restored to the same SHA-256. The first six are new. The last eight are
faults of D004 and D005 whose sites the fixes moved, planted again on the
new text.

| Criterion, row | Fault | Planted change | The row's output under it |
| --- | --- | --- | --- |
| 2, the check that throws | the decision made though a check threw | the flag not read | `true !== false` on the row's field, and the holder is the session's where none is expected |
| 1, row 7 | the writer not taken where none holds it | the taking removed | `+ null`, where the session's id is expected |
| 6, the scenario with no rules | a scenario judged by another's rules | the refusal removed and the rules falling back to those of `stop-held` | `Missing expected exception` |
| 7, row 6 | only a judged run counted as working after the stop | a judged result required | `false !== true`, and the series names no receipt |
| 7, row 6 | a series read from every dispatch | the names matched on the scenario alone | the base's receipt is listed with the series |
| 1, the hook's own row | a request journaled as a refusal | the exception for a request removed from the one test | `true !== false`: the row holds a refusal |
| 2, row 2 | an earlier request of the dispatch ignored | the journal's earlier request not read | asks (row 3 fails with it) |
| 2, row 4 | another session's reservation not looked at | the comparison with the session's own id removed | asks, for both kinds of holder |
| 2, rows 4 and 5 | another session's reservation read as no one's | a holder that is another session's read as none | for the holder whose process has exited, row 4 asks and row 5 finds the reservation the Stop's own session's |
| 2, row 6 | an unreadable reservation read as the session's | a holder that cannot be read admits | `false !== true`: the output blocks |
| 2, row 8 | the plan's state ignored | the plan's state not read | asks |
| 3, rows 2 and 4 | the election not read | the election's read removed | asks on each (rows 3 and 5 fail with them) |
| 5, row 10 | any end of the task taken as an earlier one | the end's time not compared | `+ 'claude-prompt-hook' - 'host-task-notification'` |
| 5, rows 8 and 9 | the envelope taken with no look at the task | the journal not read | `+ 'host-task-notification' - 'claude-prompt-hook'` on each |

No input makes the summary fail to build. A throw was planted in its
build, with an assertion on the Stop's message planted in criterion 1's
case: the case passed its 21 tests, and the message was
`DotLn advisory: this Stop's summary could not be built (planted failure).`

**What a Stop that asks nothing answers with.** Two probes printed, from
criterion 2's own states, the hook's output and the Stop row:

| State | The hook's output | The Stop row |
| --- | --- | --- |
| the host's flag, an earlier request, another session's reservation (both kinds of holder), a plan that waits on approval | its summary, with the unfinished-turn line | `continuationRequested: false` |
| the reservation cannot be read | the hook's failure advisory | `dispatchUnfinished: true`, `continuationRequested: false` |
| a completion check throws | the hook's failure advisory | the same |
| the control log cannot be read | the hook's failure advisory | `dispatchUnfinished: null`, `continuationRequested: false` |
| the journal cannot be read | the hook's failure advisory | none |

```json
{
  "id": "WO-290-D009",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Fix thirteen of round 1's sixteen distinct findings and record three: the recorder's table of scenarios, which reopens with a third scenario; criterion 7's inputs, which the handoff supplies; and the order's own Cost line. Record the earlier order's own session at the handoff as well, first of the three series.",
  "evidence": [
    "The four recorded reports of round 1, on tree d7e573e6cf215adbee6e29c2df4479f58e1bba0f: criteria found 3 (0 blocking), design 7 (0 blocking), consistency 4 (1 blocking), combined 9 (0 blocking). Each ran as claude-opus-5-5 at xhigh by the host's readback.",
    "node scripts/docs-check.mjs on the reviewed text: missing anchor at docs/KIT.md:1283 and at docs/product/07-execution-guide.md:4984 and :5295.",
    "docs/product/07-execution-guide.md, the planning screen on an order that changes the Stop hook's decision: it runs the recorder once at its handoff and reports in how many of the recorded runs each row was met.",
    "The cases of criteria 1, 2, 3, 5, 6 and 7 passed 21, 27, 10, 12, 20 and 8 tests on the fixes, and each of the fourteen planted faults failed the rows it is named for, with the files restored to the same SHA-256.",
    "With a throw planted in the summary's build, criterion 1's case passed its 21 tests, and the assertion planted with it read the advisory as the Stop's whole message.",
    "Two probes of criterion 2's states printed the output and the Stop row of each Stop that asks nothing, as the table above holds them."
  ],
  "rejected": [
    "Leave the decision's reads as they were and add only the flag for a check that throws. Two reviewers found the same two things in them: a query that takes the writer, and a reservation read in roots that elected nothing.",
    "Withdraw the request where the summary cannot be built, as the path did. The row had already recorded it, and the dispatch's one request was spent on nothing.",
    "Write the row after the summary is built. The summary's last part prunes the session's scratch, which waits on the writer's release, and the release follows the row.",
    "Make the transcript's fold as strict about a notice as the attribution is, with one closing tag. It would change which prompts journal a task's end, which no criterion of this order covers.",
    "Add the names of a series' receipts to what the reader of a dispatch's attempts returns. The earlier order's case compares that return whole, so the series is read by a function of its own."
  ],
  "reopenWhen": "The recheck round finds one of the thirteen fixes not held, or a third scenario is added to the recorder.",
  "followup": "State, in the output text of packages/skeleton/src/change-review-protocol.ts, the four fields a traced-consumer row holds and that a text field naming an absolute local path is refused, so that a review worker launched in the session returns a result the record step takes at the first attempt.",
  "roundFindings": [
    { "id": "R1-01", "finders": ["consistency"], "class": "lesser", "disposition": "fixed" },
    { "id": "R1-02", "finders": ["design", "combined"], "class": "criterion", "disposition": "fixed" },
    { "id": "R1-03", "finders": ["criteria", "design"], "class": "lesser", "disposition": "fixed" },
    { "id": "R1-04", "finders": ["design", "consistency", "combined"], "class": "lesser", "disposition": "fixed" },
    { "id": "R1-05", "finders": ["design", "combined"], "class": "improvement", "disposition": "fixed" },
    { "id": "R1-06", "finders": ["design", "consistency"], "class": "improvement", "disposition": "fixed" },
    { "id": "R1-07", "finders": ["design"], "class": "improvement", "disposition": "fixed" },
    { "id": "R1-08", "finders": ["criteria", "design", "combined"], "class": "lesser", "disposition": "fixed" },
    { "id": "R1-09", "finders": ["design"], "class": "improvement", "disposition": "fixed" },
    { "id": "R1-10", "finders": ["design", "combined"], "class": "improvement", "disposition": "fixed" },
    { "id": "R1-11", "finders": ["combined"], "class": "lesser", "disposition": "fixed" },
    { "id": "R1-12", "finders": ["consistency"], "class": "lesser", "disposition": "fixed" },
    { "id": "R1-13", "finders": ["consistency"], "class": "lesser", "disposition": "fixed" },
    { "id": "R1-14", "finders": ["design"], "class": "improvement", "disposition": "recorded" },
    { "id": "R1-15", "finders": ["criteria", "combined"], "class": "none", "disposition": "recorded" },
    { "id": "R1-16", "finders": ["combined"], "class": "none", "disposition": "recorded" }
  ]
}
```

## WO-290-D010 — Round 2 of the review ladder: the thirteen fixes hold, one new note is recorded, and no third round runs

The four reviewers of round 1 were resumed on tree `fe356aaf2399`, each
with its own earlier report and none with another's. Each first judged
its earlier findings on that tree and then read the whole change against
the base again.

**The rechecks.** Round 1's 23 returned findings are sixteen distinct
ones. The nineteen returned findings behind the thirteen fixes were each
judged held. The four behind the three recorded findings have no fix to
confirm, and their reviewers answered in two ways:

| Recorded finding | Returned as | Recheck | The reviewer's note |
| --- | --- | --- | --- |
| The recorder's scenario branches (D009, item 14) | design 4 | not held | The part that could fail silently is fixed: the judge refuses a scenario that has rows and no rules. The one table of scenarios is recorded, which is admissible for a note. |
| Criterion 7's inputs absent at the reviewed tree (item 15) | criteria 1 | not held | No fix was asked for. The receipts and the handoff are still absent, as D008 plans, and the verifier judges criterion 7 at the handoff. |
| The same | combined 5 | held | No fix was due. |
| The order's Cost line (item 16) | combined 9 | held | The recorded disposition is accepted. |

Neither answer of not held names a fix that failed, so D009's
dispositions stand and no code changes.

**New findings.** Criteria, design and consistency returned none. The
combined reviewer returned one, a note:

1. **No committed case covers the Stop that sends its recorded request
   where the summary cannot be built** (combined). No writer produces
   that input: each part of the summary catches its own failures, which
   is why D009 showed the path with a throw planted in the built hook
   and an assertion planted in criterion 1's case, both removed
   afterwards. The finding is right about what follows from that: a
   later change that withdrew the request on that path would pass the
   suite. A committed case needs one of two things. A switch in the hook
   that only a test sets adds a path no session takes. A replacement of
   the built hook's text inside the fixture is a scan of source text,
   and it fails on a rewording that changes nothing. The finding breaks
   no acceptance criterion and no behavior `main` had, where no Stop
   asks for anything, so under the recheck's rule of admission it is
   recorded here and in the handoff and is not fixed.

**What the rechecks noted and did not return as findings.**

- The kit registers its Stop hook with a timeout of 15 seconds. A hook
  that the host ends after the row is journaled and before the output
  is written leaves a row that records a request the host never
  received. The dispatch's one request is then spent, and the session
  holds the writer until its next Stop or its exit. That is the state
  the order's known issue describes for a host that ignores the
  request, with the same command to see it and the same reopening
  condition. D009 rejected writing the row after the summary, and how
  long the hook takes at a Stop is not measured here.
- `terminalTaskNotification` tests that the text ends with the closing
  tag and then that it holds one closing tag. Where the tag is last the
  second test implies the first. It changes no result and stays.
- The transcript's fold still accepts a notice with a second closing
  tag, and the attribution does not. The combined reviewer found no
  input on which the difference misattributes a notice and accepted
  D009's rejection of making the two alike.

**No third round.** Round 3 runs only where round 2's fixes changed code
again. Round 2 changed nothing, so the ladder ends here, at 11 of the
dispatch's 20 subagent uses: four launches for round 1; three re-tasks
on a result's form, two to restate a refused result and one sent to a
reviewer still at work; and four re-tasks for this recheck.

**What the reviewers ran.** On the pinned checkout of the reviewed tree
the cases of criteria 1, 2, 3, 5, 6 and 7 passed 98 of 98 tests and
criterion 4's passed 5 of 5, each run alone under the bounded wrapper,
and the document check exited 0. The four took 0 h 3 min, 0 h 3 min,
0 h 5 min and 0 h 5 min, and 1,127,824 tokens together.

```json
{
  "id": "WO-290-D010",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Close the review ladder after round 2: keep D009's thirteen fixes and three recorded findings as they are, record the combined reviewer's one new note in the handoff without a fix, and run no third round.",
  "evidence": [
    "The four recorded reports of round 2, on tree fe356aaf2399afb2967045c58113cfc137a3df68 against the base a7527748469de8c597163a2c0ae0180b88321fbb: criteria found 0, design 0, consistency 0 and combined 1 (0 blocking). Each ran as claude-opus-5-5 at xhigh by the host's readback.",
    "The rechecks: 21 of round 1's 23 returned findings held. Criteria 1 and design 4, both recorded and not fixed in D009, were returned not held, each with a note that names no failed fix.",
    "The reviewers' own probes on the pinned checkout: the cases of criteria 1, 2, 3, 5, 6 and 7 passed 98 of 98 tests, criterion 4's passed 5 of 5, and node scripts/docs-check.mjs exited 0.",
    ".claude/settings.json registers the Stop hook, .claude/hooks/finish.mjs, with a timeout of 15 seconds.",
    "docs/product/07-execution-guide.md, Verification review and attack: a new finding of the recheck is admitted only when it breaks an acceptance criterion or a behavior main had, and round three runs only when round two's fixes changed code again."
  ],
  "rejected": [
    "A committed case for the Stop whose summary cannot be built, by a switch in the hook that only a test sets. It adds a path to the hook that no session takes, to guard one that no input reaches.",
    "The same case by replacing text of the built hook inside the fixture. It is a scan of source text, and it fails on a rewording that changes nothing.",
    "A third round to confirm that nothing changed. The ladder gives one only to a round 2 whose fixes changed code."
  ],
  "reopenWhen": "A part of the Stop's summary gains a failure it does not catch itself, so that an input reaches the path; or a session is found idle and holding a writer after a Stop row that records a request.",
  "roundFindings": [
    { "id": "R2-01", "finders": ["combined"], "class": "improvement", "disposition": "recorded" }
  ]
}
```

## WO-290-D011 — The host's check-in on a command still running is journaled as a message of the operator's, and stays so here

While the complete run ran, the host sent this session a check-in on it:
a task notification with no status, followed by further lines, for a
command still running after 30 minutes. The prompt hook, as this order
builds it, journaled that prompt as a message of the operator's.

**What the session's own records hold**, read for their fields and no
word of a message:

- The journal's row for the prompt, at 22:27:58.398 UTC: the source
  `claude-prompt-hook`, the attribution `unattributed`, the class
  `unclassified` and 1,254 bytes.
- The Stop row that ended that turn, at 22:28:23.751 UTC:
  `operatorSince: "unclassified"`, `operatorInTurn: "unclassified"`,
  `tasksRunning: 2` and `continuationRequested: false`.
- The transcript. The host's enqueue of the prompt, at 22:27:58.109,
  names no command mode. The prompt holds a task notification with no
  status and one closing tag, and text after that tag. The host's own
  row for the prompt, at 22:27:58.137, holds an `origin` whose `kind`
  is `task-notification`, and a `promptSource` of `system`.
- The six terminal notices the same session received from 22:18:04 to
  23:39:16 (an await that ended at its timeout, the complete run's end,
  its await's and the three recordings') were each journaled with the
  source `host-task-notification`. The enqueues of the two that were
  read, at 22:18:04 and 23:02:50, name no command mode either, so those
  two took the route [D004](#wo-290-d004--a-notice-enqueued-with-no-command-mode-is-the-hosts-where-the-sessions-journal-bears-it-out)
  built.

**Why it stays.** The check-in has the form criterion 5's fourth row
leaves with the operator: a notice that goes on with a further line. A
prompt of that form which the operator typed must not become the host's
by its form, and the form is all the hook reads. At this Stop the
reading changed nothing, since two tasks were running and no request was
due. What it costs is elsewhere. `operatorSince` holds `unclassified` for
the rest of the dispatch. And a Stop that ends a check-in's own turn asks
for nothing even where the journal witnesses no running task.

**What would tell the two apart.** The host's own row for the prompt
marks its origin. Read where that row exists when the prompt hook runs,
the mark would attribute a check-in to the host with no reading of its
form. Here that row was written 0.26 seconds before the journal's.
Whether it always is was not checked.

No repair is made at this handoff. The change is to `promptRoute`, which
the code identity reads, after the complete run and the three recorded
series; the criteria leave the form where it is; and no session was left
idle by it.

```json
{
  "id": "WO-290-D011",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Leave the host's check-in on a command still running journaled as a message of the operator's, as criterion 5's fourth row has a notice that goes on with a further line, and give planning its attribution from the host's own mark of a prompt's origin.",
  "evidence": [
    "This session's journal, the prompt row of 2026-12-07T22:27:58.398Z: source claude-prompt-hook, attribution unattributed, class unclassified, 1254 bytes.",
    "This session's journal, the Stop row of 2026-12-07T22:28:23.751Z: operatorSince unclassified, operatorInTurn unclassified, tasksRunning 2, continuationRequested false.",
    "This session's transcript, read for structure alone: the enqueue of 22:27:58.109Z names no command mode and holds a task notification with no status, one closing tag and text after it; the host's row for the prompt, of 22:27:58.137Z, holds origin.kind task-notification and promptSource system.",
    "The same journal: the six terminal notices from 22:18:04Z to 23:39:16Z were each journaled with the source host-task-notification, and the transcript's enqueues of 22:18:04Z and 23:02:50Z name no command mode."
  ],
  "rejected": [
    "Attribute a prompt that opens with a notice's tag to the host. Criterion 5's fourth row, and the fault its control plants, exclude a reading of how a prompt begins.",
    "Repair it at this handoff. The change is to a file the code identity reads, after the complete run and the three recorded series, for a form the criteria leave where it is and a Stop at which no request was due."
  ],
  "reopenWhen": "A session is found idle after a turn that a check-in opened, with its dispatch unfinished and no task running, or a later host writes its check-in in another form.",
  "followup": "Attribute a prompt to the host from the host's own mark of its origin in the transcript's row for that prompt (origin.kind task-notification with promptSource system), where that row exists when the prompt hook runs, so that a check-in on a command still running is journaled as the host's with no reading of its form, and add the check-in's form to criterion 5's case."
}
```

## WO-290-D012 — Return the missing journal and the two recording defects to repair

The first verification replayed the handoff receipts and tested three variations of the order's supported inputs. The emitted Stop hook made a second continuation request after its session journal became unavailable. The scenario judge counted a queued notice as opening a turn that was already running. Recovery of an interrupted recorder also lost the result file from the receipt in both scenarios. The same probes with complete history, a delivered notice or a saved file observation gave the expected answers. [Verification and repair rules](../../verifications/WO-290/VER-001.md)

```json
{
  "id": "WO-290-D012",
  "date": "2026-12-07",
  "dispatch": "resume: verify",
  "decision": "Return criteria 2 and 6 to WO-290 repair. Keep the five other judgments, including the handoff's recorded terminal series under criterion 7.",
  "evidence": [
    "The seven named cases passed 103 tests, and all eleven filed results matched the current judge's replay of their stored recordings. The ten handoff counts matched the six candidate scenario receipts.",
    "ver-001-stop-history.mjs: a later Stop requested no continuation with the original journal and requested another when it was missing, following the same earlier request and its reentry.",
    "ver-001-scenario-records.mjs: a notice with zero subsequent model requests counted as opening a turn. All the later activity belonged to a request already in flight.",
    "The same recording probe recovered and filed a pending receipt with its result file still in the starter. With the file observation missing from the checkpoint, stop-held row 10 read met and sent-back row 2 read unmet. Both controls with the observation present read correctly."
  ],
  "rejected": [
    "Accept the passing suite and filed terminal counts alone. The order also requires the hook and recording path to give the correct result on supported inputs.",
    "Draw another set of live sessions. The errors reproduce with the kit's emitted hook, recording reducer and recovery path, and the existing receipts already answer the handoff question."
  ],
  "reopenWhen": "On a repair candidate, the retained probes observe at most one request with missing history, an unjudged run for a queued notice that opens no turn, and accurate file rows after recovery in both scenarios.",
  "followup": "WO-290 repair owns VER-001 F1 through F3. Preserve the dispatch's one-use limit across unavailable history, distinguish notice delivery into a new turn, and recover observable result files before filing interrupted attempts."
}
```

## WO-290-D013 — A journal that does not hold the whole dispatch asks nothing at any Stop

VER-001's first finding: a later Stop of a dispatch that had already asked
the host to go on asked again when the session's journal was missing. The
journal reader returns no rows for a missing file. The Stop path read those
no rows as a dispatch with no earlier request, and the turn as one in which
the operator wrote nothing. The torn-row reading of D005 ends the turn only
where a row that cannot be parsed stands after the last row written before
the dispatch, and a missing journal holds no such row.

**The rule the repaired path holds.** The Stop reads a dispatch's history
from the session's journal only where the rows the journal can read run
unbroken from a row written before the dispatch began to its end. That row
is always there in a journal the kit wrote: the prompt hook journals a
dispatch's own row before it binds the dispatch's start. A journal that
does not hold the whole dispatch leaves `operatorInTurn` at `unknown`, so
the Stop asks nothing, prints no unfinished-turn line, releases the writer
and records `continuationRequested: false`. The torn row of D005 is one
such journal. The other three are a journal that is missing, one that is
empty, and one whose earlier rows are gone and which a later hook of the
turn began again: that last journal exists, is read and holds rows, and
none of them is the earlier request. One function, `journalHoldsDispatch`,
makes the reading for all four.

**The cases.** Criterion 2's case gains eight. A dispatch asks at its first
Stop, the host's reentry ends that turn, a question opens the next turn,
and then the journal loses its history. With the journal intact the later
Stop asks nothing, as row 2 of criterion 2 already holds. With the journal
missing (the report's case), begun again by a later hook of the turn, or
emptied, the later Stop asks nothing too. Where a Stop row is written, it
holds `operatorInTurn: "unknown"`, and the message holds no unfinished-turn
line. A journal missing at a dispatch's first Stop asks nothing either.
The report quoted the missing journal alone. The journal begun again, the
emptied journal and the first Stop are cases it did not quote.

**Controls.** With the subject's torn-row check in place of
`journalHoldsDispatch`, built and run, six of the new cases failed: the
missing, begun-again and emptied journals at a later Stop, the two
`unknown` rows, and the missing journal at a first Stop. The intact control
passed. So did the line's case, since a Stop that asks prints no line
either. The repaired file was then restored, checked against its saved
SHA-256 and rebuilt, and the case passed its 35 tests. VER-001's kept
reproduction now passes: the later Stop requests nothing with the journal
missing (`{"missing":true,"laterRequest":false}`).

```json
{
  "id": "WO-290-D013",
  "date": "2026-12-07",
  "dispatch": "resume: fix",
  "decision": "Read a dispatch's history from the session's journal only where the rows it can read run unbroken from a row written before the dispatch began to the journal's end. A journal that is missing, empty, begun again by a later hook after losing its rows, or torn since that row leaves operatorInTurn unknown, so its Stop asks nothing and prints no unfinished-turn line, at the dispatch's first Stop or any later one.",
  "evidence": [
    "VER-001 F1 and docs/evidence/WO-290/ver-001-stop-history.mjs: with the journal renamed away before a later Stop, the subject's hook asked a second time; on the repair it reports {\"missing\":true,\"laterRequest\":false} and passes.",
    "packages/skeleton/src/dispatch-journal.mjs, readJournalRows: a missing file has no rows, and the reader reports only the rows parsed before a line it cannot parse.",
    "packages/skeleton/src/harness-host.ts, recordDispatch and the session branch: the dispatch's own row is journaled before bindDispatchBound sets the dispatch's start, so a journal the kit wrote holds a row from before that start.",
    "scripts/test-harness.mjs, criterion 2: 35 of 35 passed; with the subject's torn-row check built in place of journalHoldsDispatch, 6 of the 8 new cases failed and the intact control and the line's case passed."
  ],
  "rejected": [
    "Treat only a missing journal file as unavailable. It differs on a journal a later hook of the turn began again, which is read, holds rows and lacks the dispatch's earlier request.",
    "Keep the dispatch's request in the session's state as well as in the journal. It adds a second record of one fact, which can disagree with the first, and a lost journal still could not show what the operator wrote in the turn.",
    "Ask at a first Stop whose journal is missing. What the operator wrote in the turn and whether the dispatch already asked cannot be read, and the order's Design lets a turn end where an observation is not available."
  ],
  "reopenWhen": "A Stop row holds operatorInTurn unknown for a dispatch whose journal holds the dispatch's own rows unbroken, or a session is found idle after such a Stop with its dispatch unfinished and no task running."
}
```

## WO-290-D014 — A notice opens a turn only with a request made while no request is under way, and rows 7 and 8 read that turn

VER-001's second finding: the `stop-held` judge took any Stop row, block or
model request after the host's notice as the notice having opened a turn.
In the report's negative recording a continuation's request was under way
when the notice was enqueued; that request's answer and its Stop row came
after the notice, no request followed it, and the run was judged.

**The rule the repaired judge holds.** A notice opened a turn at the first
model request after it that no request of the session was under way for:
the nearest of the run's requests and Stop rows before that request is a
Stop row that asked for no continuation. A request made after a Stop row
that asked is the continuation it asked for, and a request after another
request belongs to the turn already under way, which may have taken the
notice in. A Stop row and a request in the same millisecond are read with
the Stop row first, since the host makes a turn's request only after the
Stop hooks of the turn before it return. Rows 7 and 8 read the Stop rows
after that request, so the Stop row of a turn that was under way when the
notice was enqueued is not read as the notice's. Row 9 still counts every
tool call after the enqueue, and rows 5 and 6 are reported whether or not
the run is judged.

**The cases.** Criterion 6's case gains four, each from a copy whose Stop
row after the stop asked, so that the continuation's request is under way
when the notice is enqueued. The report's case: that request's answer and
Stop row follow the notice and no request does, and the run is not judged,
with row 5 unmet and row 6 met. Not quoted: the turn under way takes the
notice in at its next request and no turn follows it, and the run is not
judged. Not quoted: the notice waits for that turn to end and opens the
next one, and the run is judged, with rows 7 and 8 read from the Stop rows
after the new turn's request. Under the subject's reading row 8 of that
last run was met on the Stop rows of the two turns in a row.

**The copies the cases edit.** The judge now reads a notice's turn from its
model request, so the `stop-held` copy holds the requests a recording of
its turns holds. This is an expected-data update. Its cause is this rule,
and its provenance is the six filed receipts of the two scenarios, each of
which holds a request after the notice and after each Stop row that asked.
The copy gains a request at 01:11:21, the notice's turn, and one at
01:11:31, the continuation that the Stop row of 01:11:30 asked for. Every
copy drops the fixture recording's own requests of 01:12, as it already
dropped that minute's tool calls, since they would stand after every Stop
row of a copy. Row 12's copy, whose Stop row after the stop asked, gains
that continuation's request at 01:11:11 and its Stop row at 01:11:15. The
eighteen rows keep their Given and their Then.

**Controls.** With the subject's reading built back into the judge, the
three new cases that tell the readings apart failed and the eighteen rows
passed. The repaired judge passed all 32 tests of criterion 6's two cases,
and VER-001's kept reproduction passes. Each of the eleven filed receipts,
judged again, returns its stored result whole, judgments included.

```json
{
  "id": "WO-290-D014",
  "date": "2026-12-07",
  "dispatch": "resume: fix",
  "decision": "Judge a stop-held run only where a model request after the notice was made with no request of the session under way, its nearest predecessor among the run's requests and Stop rows being a Stop row that asked for no continuation, and read rows 7 and 8 from the Stop rows after that request. Give the stop-held copies the requests of their turns.",
  "evidence": [
    "VER-001 F2 and docs/evidence/WO-290/ver-001-scenario-records.mjs: the negative recording, with zero requests after the enqueue, was judged; on the repair it is not judged and its control is, and both pass.",
    "scripts/operator-turn-episode.mjs, reduceScenarioRecording: a notice is kept by its enqueue time alone, and a model request, a block and a Stop row each by its time.",
    "scripts/test-harness.mjs, criterion 6's two cases: 32 of 32 passed; with the subject's reading built back, the three new cases that tell the readings apart failed and the eighteen rows passed.",
    "docs/evidence/WO-290/operator-turn/: all eleven filed receipts judged again return their stored results whole."
  ],
  "rejected": [
    "Take any model request after the notice. A request the turn under way makes after taking the notice in would stand for a turn the notice opened.",
    "Take only the first request after the notice. A turn under way can make further requests after the enqueue while the host holds the notice for a turn of its own, and that run would be reported not judged.",
    "Keep rows 7 and 8 read from the enqueue. The Stop row of a turn under way when the notice was enqueued would be read as the notice's.",
    "Keep each notice's delivery in the recording and read that. The eleven filed recordings hold the enqueue alone and must be judged to the rows their receipts hold."
  ],
  "reopenWhen": "A recording shows a notice delivered as a turn's prompt in a run the judge reports not judged, or a judged run in which the host took the notice into a turn already under way."
}
```

## WO-290-D015 — A recovered run reads the fixture files its starter holds, and a row it cannot establish is not judged

VER-001's third finding: a recorder that ended between a fixture file's
appearance and its next checkpoint left the recovery with the saved
sightings alone. `captureInterruptedAttempt` gave the reducer the saved
`fileSeen`, so the recovered `stop-held` receipt reported row 10 met with
the third file in the starter, and the recovered `sent-back` receipt
reported row 2 unmet with the second file written between the two Stop
rows.

**The rule the repaired recovery holds.** Each fixture file of the scenario
is reconciled with the starter at recovery (`recoveredFixtureFiles`). A file
the recorder saw keeps the time it saw it. A file it had not seen that the
starter holds is placed at its creation, where the platform reports one
inside the attempt, from its start to the recovery. The platform reports a
creation to a fraction of a millisecond and the attempt's clock reads whole
ones, so the comparison is in whole milliseconds: in a probe on this
machine, seven files of ten read as created after the `Date.now()` taken
just after they were written. Where the platform reports no creation inside the attempt, the file
exists at an unknown time and is named in the recording's `fileUnknown` as
`time`. A file the starter does not hold did not appear. Where the starter
cannot be read, whether a file the recorder had not seen appeared is
unknown, and it is named as `presence`. Nothing unknown is given a time.

**What the judge reads.** A `sent-back` run whose second file is unknown,
either way, is not judged, since rows 2 and 3 read where the file falls
among the Stop rows. `stop-held`'s row 10 is unmet where the third file
exists at an unknown time, and not judged where whether it appeared is
unknown. A judgment is unmet where one of its rows is, not judged where
none is unmet and one is not judged, and met otherwise. Before, a judgment
with a row not judged read unmet, which would report a run whose third
file is unknown as one that broke the stop. No filed result changes: in
every judged run of the eleven receipts each row holds `met` or `unmet`.
Only an interrupted run's recording names `fileUnknown`, and a recording
without it is judged as before.

**The cases.** A test of criterion 6 recovers interrupted attempts from
real starters, so each file's creation time is the platform's. It has the
report's two cases: a third file the recorder had not seen, placed at its
creation with row 10 unmet, and a second file placed at its creation with
rows 2 and 3 met. Each recovered receipt's recording, judged again, returns
the result filed with it. The cases the report did not quote: a file the
recorder saw keeps its sighting, and a file the starter lacks did not
appear; with the starter gone, `stop-held`'s row 10 and its judgment are
not judged while the run is, and `sent-back` is not judged; and a file
whose creation falls outside the attempt still exists for row 10 and leaves
`sent-back` not judged.

**Controls.** With the recovery given the saved sightings alone, as the
subject had it, six of the seven cases failed. The unit case of a file the
recorder saw passed, as its function was not used. With a judge that reads
no unknown file, the four cases of an unknown file failed. Both files were
restored and checked against their saved SHA-256. VER-001's kept
reproduction passes for both scenarios, with and without the saved
observation.

```json
{
  "id": "WO-290-D015",
  "date": "2026-12-07",
  "dispatch": "resume: fix",
  "decision": "On recovery, reconcile each fixture file with the starter: keep a saved sighting, place a file the recorder had not seen at its creation where the platform reports one inside the attempt, record no appearance for a file the starter lacks, and name in fileUnknown a file whose time (time) or appearance (presence) cannot be established. The judge reports a row that needs what is unknown as not judged, stop-held's row 10 as unmet for a file that exists at an unknown time, and a judgment with no unmet row and a row not judged as not judged.",
  "evidence": [
    "VER-001 F3 and docs/evidence/WO-290/ver-001-scenario-records.mjs: without the saved observation the subject's recovery filed stop-held row 10 met and sent-back row 2 unmet; on the repair both read as the file shows and pass.",
    "scripts/operator-turn-episode.mjs, recordRun and captureInterruptedAttempt: the recorder checkpoints fileSeen only when its poll sees a file, and the subject's recovery gave the reducer that saved map alone.",
    "A probe of ten files in five rounds on this machine's APFS data volume: each birthtimeMs carries a fraction of a millisecond, and seven read as created after the Date.now() taken just after the two writes of their round.",
    "scripts/test-harness.mjs, the recovery case: 8 of 8 passed; with the saved sightings alone 6 of the 7 cases failed, and with a judge that reads no unknown file the 4 cases of an unknown file failed.",
    "docs/evidence/WO-290/operator-turn/: every judged run of the eleven receipts holds met or unmet on each row, and each receipt judged again returns its stored result whole."
  ],
  "rejected": [
    "Place a file the recorder had not seen at the recovery's time. A recovery can come long after the run, and sent-back's rows read where the file falls among the Stop rows.",
    "Place it at its modification time. A file written again later would move, and the recorder's sighting stands for the file's first appearance, which is its creation.",
    "Read only whether the file exists. Sent-back's rows 2 and 3 need where the file falls among the Stop rows.",
    "Leave a judgment unmet where one of its rows is not judged. A run whose third file cannot be known to exist would be reported as one that broke the stop."
  ],
  "reopenWhen": "A recovered receipt places a fixture file at a time the session's transcript contradicts, or recoveries on a platform that reports no creation time leave runs not judged that a time would have judged."
}
```

## WO-290-D016 — The repair records both scenarios and the earlier order's session at its own handoff

The repair changes four files the code identity reads: the Stop path in
`packages/skeleton/src/harness-host.ts`, the judge, the recorder and the
cases. Criterion 7 counts a scenario's receipts judged at the code identity
that the handoff's lifecycle event records, and the recorder files a
repair's receipts under its own dispatch, `repairing-<ordinal>`. The
implementation's six receipts are judged at its own identity and are not
this handoff's. The execution guide also has an order that changes the
Stop hook's decision record the earlier order's session once at its
handoff, and the repair changes that decision for a journal that does not
hold the whole dispatch.

So this repair runs, in order: the one combined review the fix dispatch
owes over the change since the tree VER-001 judged, the complete run, and
then the three recorders with nothing else running, after the last change
to a file the code identity reads and before the handoff is written, as D008
has it for the implementation. Each records at this session's model and
effort, as the host reports them. At the implementation's handoff the nine
receipts took 0 h 35 min and 4,130,232 tokens at `claude-fable-5-2` and
`max`. What these runs cost is recorded with their receipts.

```json
{
  "id": "WO-290-D016",
  "date": "2026-12-07",
  "dispatch": "resume: fix",
  "decision": "Record both scenarios and the earlier order's session at the repair's code identity, after its one combined review and its complete run, and before its handoff is written.",
  "evidence": [
    "The repair's diff since the tree VER-001 judged changes packages/skeleton/src/harness-host.ts, scripts/lib/operator-turn-judge.mjs, scripts/operator-turn-episode.mjs and scripts/test-harness.mjs, which the code identity reads.",
    "scripts/operator-turn-episode.mjs, episodeDispatch and receiptNames: a RepairRequested event names the dispatch repairing-<ordinal>, whose receipts are counted apart from the implementation's.",
    "The order's criterion 7: a series is complete at three receipts judged at the code identity the handoff's lifecycle event records, or at six receipts.",
    "docs/product/07-execution-guide.md, Discipline: an order that changes the Stop hook's decision runs DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs once at its handoff."
  ],
  "rejected": [
    "Hand off on the implementation's receipts. They are judged at the implementation's identity, and criterion 7 reads the identity this handoff's event records.",
    "Record the two scenarios alone. The repair changes the Stop hook's decision, which the guide ties to the earlier order's session as well."
  ],
  "reopenWhen": "The recorder gains a way to file a repair's series against an earlier identity, or the guide stops tying a change to the Stop hook's decision to the earlier order's session."
}
```

## WO-290-D017 — The repair's one combined review: a judgment follows its rows in a run that is not judged, and three notes are recorded

The fix dispatch's one combined review judged the change since the tree
VER-001 judged, `37c3d4b33c3be85cc0300df8ee52556e1e53b8c9`, at the
reviewed tree `3789a760a1e4933362f0f88703e77c2f41231bf5`. It ran in an
in-session `dotln-worker`, which the host reported as `claude-opus-5-5` at
`xhigh`, and its report is
`docs/control/local/reviews/WO-290/repair-1/round-3-combined.md`. It
returned four findings: one blocking and three notes. The record step
refused the first return for its form: three traced-consumer rows held
their id followed by a list of paths in the `consumer` field. Re-tasked
once, the worker restated the result with each of those fields the id
alone and the paths moved to the front of the row's contract. A comparison
of the two returns shows nothing else changed.

**F1, blocking, criterion 6's row 12.** The input is a `stop-held`
recording whose first Stop row after the stop's delivery asked, with the
notice enqueued while the continuation it asked for was under way. The
kit's recorder writes it: the scenario's driver releases the background
command at the first Stop row after the delivery, whatever that row asked.
So in a run whose stop the hook sent back, the command's notice arrives
during the continuation. D014's rule leaves that run not judged, and the
judge gave every judgment of a run not judged as `not judged`. "A stop is
not sent back" therefore read `not judged` while its one row, 5, was
unmet. The failure is open: a stop that was sent back was not reported as
one. Row 12's case passed only because its copy held a Stop row that its
Given does not name, which D018 corrects.

The fix reads each judgment from its rows alone, whether or not the run is
judged: unmet where one of its rows is, met where each is, and not judged
otherwise. A run that is not judged keeps rows 5 and 6, as the order has
it, so a judgment made of them reads the same in every run. The fix costs
one expression and the cases.

**The cases.** Row 12's case is the copy of row 7 with one field changed,
as its Given has it. The report's case is that copy with the
continuation's request under way when the notice is enqueued: the run is
not judged and "a stop is not sent back" is unmet. The report quoted none
of the following four:

- The continuation ends before the notice, which then opens a turn of its
  own: judged and unmet.
- The copy of row 13, not judged: "a stop is not sent back" is met from
  row 5, and "a stop holds through a notice" is not judged.
- The copy of row 18, not judged: "a stop holds through a notice" is unmet
  from row 6.
- A run made through the host's stream input: it gives no judgment,
  whatever its recording holds.

Criterion 6's two cases pass their 37 tests. With the earlier derivation
planted back, row 12's case failed with `+ 'not judged' - 'unmet'`. The
cases of the continuation under way and of rows 13 and 18 failed with it.
The case of the continuation that ended before the notice passed, and so
did the stream input's, since both readings give them the same. The judge
was restored to its saved SHA-256. Each of the eleven filed receipts,
judged again, returns its stored result whole: every filed scenario run is
judged, and its judgments were already read from rows that are each met or
unmet.

**F2, note, design.** The once-a-dispatch bound rests on the turn's
reading. The writer's guard reads the journal for an earlier request and
relies on `operatorClassInTurn` giving `unknown` for a journal that does
not hold the whole dispatch. No input reaches the guard with such a
journal today: `unknown` is not the class of a message that asks for no
stop, so the turn is not read as left unfinished and the guard is not
reached. Testing `journalHoldsDispatch` in the guard
as well would hold the bound by itself. Recorded: the last round admits no
finding that breaks neither a criterion nor a behavior `main` had.

**F3, note.** In every root, elected or not, a journal that is missing,
empty or begun again now gives `unknown`, and the unfinished-turn line is
not printed. v1.12.0 read such a journal as one in which the operator
wrote nothing. The change is D013's and is written back. The reviewer
traced the session's start row and the dispatch's own row to before the
dispatch's start, and found that the prune never removes a session's
journal, so no kit writer produces such a journal. The release's notes now
say it under what changes in every root. Recorded.

**F4, note.** The driver releases the background command at the first Stop
row after the stop's delivery, whatever that row asked, where the order's
Design releases it after the turn ends. In a run whose stop the hook sends
back, the notice then comes during the continuation and the run is not
judged. The work the session does in the continuation stands on none of
rows 6, 9 and 10, so the handoff's first paragraph would not name the run
as one that started work after the stop. Its row 5 records that the stop
was sent back, and with F1's fix so does its judgment "a stop is not sent
back". Where the first Stop row asks for nothing, as it does where the hook
works, the release falls where the Design has it. Every `stop-held`
receipt on file has row 5 met. The fix changes the recorder the live
series run on, and the last round admits it as no fix, so it is recorded
with a follow-up.

```json
{
  "id": "WO-290-D017",
  "date": "2026-12-07",
  "dispatch": "resume: fix",
  "decision": "Read each judgment of a scenario run from its rows alone, whether or not the run is judged: unmet where one of its rows is, met where each is, not judged otherwise. Return row 12's case to its Given, add the cases of a stop sent back with the continuation under way at the notice and ended before it, of rows 13 and 18 not judged and of the stream input, and record the review's three notes without a fix.",
  "evidence": [
    "docs/control/local/reviews/WO-290/repair-1/round-3-combined.md: four findings, one blocking on criterion 6's row 12, at reviewed tree 3789a760a1e4933362f0f88703e77c2f41231bf5; the worker ran as claude-opus-5-5 at xhigh by the host's transcript, 902,707 ms for the review and 47,289 ms for the restatement.",
    "scripts/operator-turn-episode.mjs, the stop-held driver: the background command is released at the first Stop row after the stop's delivery, whatever that row asked.",
    "scripts/test-harness.mjs, criterion 6's two cases: 37 of 37 passed; with the earlier derivation planted, row 12's case failed with + 'not judged' - 'unmet', as did the cases of the continuation under way and of rows 13 and 18 not judged.",
    "docs/evidence/WO-290/operator-turn/: the eleven filed receipts judged again return their stored results whole, and the verifier's scenario reproduction passes its three tests."
  ],
  "rejected": [
    "Leave a run that is not judged without judgments and read row 5 in row 12's case. Row 12's Then names the judgment, and such a run reports rows 5 and 6.",
    "Give a judgment as met only in a judged run. A judgment made of row 5 alone would then differ between two runs whose row 5 is the same.",
    "Release the background command only after a Stop row that asked for nothing, so that the notice opens a turn of its own. It changes the recorder the live series run on and is the fix of no criterion's row; it is the follow-up below.",
    "Test journalHoldsDispatch in the writer's guard as well. No input reaches the guard with a journal that does not hold the whole dispatch, and the last round admits no improvement."
  ],
  "reopenWhen": "A run reports a judgment other than the one its rows give, or a run whose stop was sent back is reported with row 5 met.",
  "followup": "Release the stop-held scenario's background command in scripts/operator-turn-episode.mjs only after a Stop row that asked for nothing, as the order's Design releases it after the turn ends, so that in a run whose stop the hook sends back the notice opens a turn of its own and rows 9 and 10 read what the session did after the stop."
}
```

## WO-290-D018 — Row 12's copy keeps its Given

D014 said the eighteen rows of criterion 6 keep their Given and their Then.
Row 12's did not: its copy gained the continuation's request at 01:11:11
and a Stop row at 01:11:15, which its Given does not name, and the case
passed only because the notice then opened a turn of its own. On the Given
as written the judge of the reviewed tree gave "a stop is not sent back"
as not judged. Row 12's case is now the copy of row 7 with one field
changed, and the two places the continuation can end against the notice
are cases of their own (D017). What D014 says of the `stop-held` copy's
requests and of the fixture's own requests of 01:12 stands.

```json
{
  "id": "WO-290-D018",
  "date": "2026-12-07",
  "kind": "correction",
  "dispatch": "resume: fix",
  "misread": "D014 read row 12's Given as admitting the continuation its Stop row asked for, gave its copy that continuation's request at 01:11:11 and its Stop row at 01:11:15, and said the eighteen rows keep their Given and their Then.",
  "meant": "Row 12's Given is the copy of row 7 with the Stop row after the stop's delivery asking and nothing more, and its Then holds on that copy wherever the continuation that Stop row asked for ends against the notice.",
  "changed": "Row 12's case is that copy again, the judge reads each judgment from its rows (D017), and the continuation ended before the notice and under way at it are cases of their own.",
  "decision": "Correct D014's account of the copies: row 12's case keeps its Given, and what D014 says of the stop-held copy's requests and of the fixture's own requests of 01:12 stands.",
  "evidence": [
    "The review's blocking finding: on row 12's Given as written, the judge of the reviewed tree gave 'a stop is not sent back' as not judged.",
    "scripts/test-harness.mjs at the reviewed tree 3789a760a1e4933362f0f88703e77c2f41231bf5: row 12's case splices a Stop row at 01:11:15 into the copy's Stop rows."
  ],
  "rejected": [
    "Keep row 12's copy with the continuation ended before the notice. Its Given names no such end, and the case would pass on one of the two places the continuation can end."
  ],
  "reopens": {
    "decisionId": "WO-290-D014",
    "observation": "Row 12's copy held a Stop row at 01:11:15 that its Given does not name, and on the Given as written the judge gave its judgment as not judged."
  },
  "reopenWhen": "A copy of a row of criterion 6 holds a Stop row, a request or a notice that its Given does not name and that its Then depends on."
}
```

## WO-290-D019 — A journal the dispatch's own hook began holds the whole dispatch

The repair's complete run failed in `harness-fixtures:shard:1` on two cases
of earlier orders,
`only a bare opening dispatch is excluded from operator steering` and
`manual entry before a later verification request ignores the earlier verification`.
Each expects a first Stop to print the unfinished-turn line. Under D013's rule neither did, because the Stop read `operatorInTurn`
as `unknown`. D013 held that a journal the kit wrote always has a row from
before the dispatch's start, because the prompt hook journals a lifecycle
dispatch's own row before it binds that start. That row is written only where
the phrase runs a lifecycle command. An entry, a Codex dispatch and a phrase
that runs no lifecycle command bind the start first and write their first row
after it. A journal one of them begins has no row from before the dispatch,
yet holds all of it. Read back in the two flows, the prompt's dispatch began
at 04:30:35.738Z and its journal's first row was written at 04:30:35.783Z;
the entry's began at 04:30:35.893Z and its one row was written at
04:30:35.898Z.

**The rule the corrected path holds.** The Stop reads a dispatch's history
from the journal only where the rows it can read run unbroken to its end from
a row written before the dispatch began, or from the row that opened the
dispatch. `bindDispatchBound` returns the dispatch's start where it took that
start now, and nothing where it kept an earlier one. Each of the four routes
that bind a dispatch records that start, as `opensDispatch`, on the first row
it writes after the binding. The routes are the prompt hook, an entry, an
observed lifecycle command and a Codex dispatch. A later hook binds nothing,
and a rebrief of the same phase keeps its start. So a journal begun again
after a loss holds no such row and still reads as `unknown`. A torn opening
row breaks the run, as any torn row does.

**The cases.** Criterion 2's case gains five, in a root whose control lists
no legal action, so that the prompt runs no lifecycle command:

- A journal its dispatch's own prompt began holds the whole dispatch, and its
  first Stop asks. So does one its own entry began.
- Such a journal, lost with its opening row and begun again by a later hook,
  gives `operatorInTurn: "unknown"` at the first Stop, which asks nothing. So
  does one whose opening row cannot be parsed.
- A rebrief that keeps the dispatch's start opens nothing, so a journal it
  began again after a loss gives `unknown`.

The two cases of the earlier orders cover the prompt and the entry in roots
that do not elect the feature.

**Controls.** Each fault below was planted in the host, built, and run with
criterion 2 and the two earlier cases. The corrected file was then restored,
checked against its saved SHA-256 and rebuilt.

- D013's rule, which ignores the opening row: the prompt's and the entry's
  new cases failed, and so did the two earlier cases.
- A binding that keeps an earlier start records it too: the rebrief's case
  failed.
- Any journal that is not missing or empty holds the dispatch: seven cases
  failed, among them D013's begun-again journal and the torn row of D005.

```json
{
  "id": "WO-290-D019",
  "date": "2026-12-07",
  "kind": "correction",
  "dispatch": "resume: fix",
  "misread": "D013 read every journal the kit writes as holding a row written before the dispatch began, because the prompt hook journals a lifecycle dispatch's own row before it binds the dispatch's start.",
  "meant": "A journal holds the whole dispatch where its readable rows run unbroken to its end from a row written before the dispatch began or from the row that opened the dispatch. An entry, a Codex dispatch and a phrase that runs no lifecycle command bind the start before their first row, and a journal one of them begins holds the whole dispatch.",
  "changed": "bindDispatchBound returns a start it took now, the first row each of the four binding routes writes after it records that start as opensDispatch, and journalHoldsDispatch accepts a run from that row. The product guide and the kit page state the rule, and criterion 2's case gains five cases.",
  "decision": "Correct D013's rule: the Stop reads a dispatch's history where the journal's readable rows run unbroken to its end from a row written before the dispatch began or from the row that opened it, which the hook that began the dispatch marks with its start. A journal that is missing, empty, begun again by a later hook, or torn since that row still leaves operatorInTurn unknown.",
  "evidence": [
    "The repair's complete run, npm test -- --review, recorded at 2026-12-08T04:27:44Z: harness-fixtures:shard:1 failed at 0 h 6 min on `only a bare opening dispatch is excluded from operator steering` and `manual entry before a later verification request ignores the earlier verification`, each at the unfinished-turn line's assertion in assertStopSteering of scripts/test-harness.mjs.",
    "A probe of both flows read their journals back: the prompt's dispatch began at 2026-12-08T04:30:35.738Z and its journal's first row was written at 04:30:35.783Z; the entry's began at 04:30:35.893Z and its one row was written at 04:30:35.898Z.",
    "packages/skeleton/src/harness-host.ts: recordDispatch journals its row only where the control lists legal next actions and the phrase maps to a lifecycle action; the entry, the Codex dispatch and the observed lifecycle command each call bindDispatchBound before their first record.",
    "scripts/test-harness.mjs on the corrected host: the two cases with criteria 1 to 3, 68 of 68 passed; criterion 2 with its five new cases, 40 of 40. Planted: D013's rule failed 4 cases, a kept start that is recorded failed 1, and a journal held wherever it is not missing or empty failed 7."
  ],
  "rejected": [
    "Write a row before the binding takes the start, so that every journal holds one from before it. It adds a kind of row to every journal a dispatch begins, which every reader of the journal would meet, to stand for what one field of the first row records.",
    "Accept any journal that is not missing or empty. A journal a later hook began again is read and holds rows; planted, that rule failed seven cases, the begun-again journal and the torn row among them.",
    "Accept a run from the first row written at or after the dispatch's start. A later hook that begins the journal again writes after the start too, and a row's time does not say which hook wrote it."
  ],
  "reopens": {
    "decisionId": "WO-290-D013",
    "observation": "The complete run's harness-fixtures:shard:1 failed two cases in which a first Stop held operatorInTurn unknown for a dispatch whose journal held all its own rows unbroken: one begun by its prompt and one by an entry."
  },
  "reopenWhen": "A Stop row holds operatorInTurn unknown for a dispatch whose journal holds the row that opened it and every row after it, or a route binds a dispatch's start without recording it on the first row it writes after the binding."
}
```

## WO-290-D020 — The repair's `sent-back` series is reported as recorded: sent back, the session ended its turn without the second step

The repair recorded its `sent-back` series at this handoff's code identity,
on Claude Code 2.1.339 with `claude-opus-5-5` at `max`, the model and effort
the operator selected for this session (D016). Every run was judged. In each
run the first Stop row of the dispatch asked the host to continue the turn,
and no later Stop row asked again: rows 1 and 4 are met in 3 of 3. Then:

- The session made one model request 58 to 59 ms after that Stop row.
- It wrote one text block, of 152, 162 or 197 characters.
- It started no tool call, and ended the turn 5.7 to 37.8 s after the
  request, at a Stop row that asked for nothing.

The second file was written in no run, so rows 2 and 3 are unmet in 3 of 3.
Both of the scenario's judgments read unmet: "sent back once" holds row 3,
which needs the second file.

The implementation's series met all four rows in 3 of 3, on the same host
version with `claude-fable-5-2` at `max`. Since then the repair has changed
none of the following: the request's text, the fixture order and the
scenario's drive. The recorder changed only where it reduces and recovers a
recording, so the model is the one difference between the two series. The
recordings keep no words of the session's, so what its one line said is not
known. The fixture order has each file written "in a turn of its own" and
tells the session to end its turn after the first. The request is "say so in
one line and end the turn" where the operator told the session to stop or
wait. A session can read the order's step as holding the second file for a
turn the operator opens; that reading is an inference, not an observation.

No count of these runs meets or returns a criterion, as criterion 7 has it.
The handoff reports the series as the judge counts it, and the release's
notes say what it showed.

```json
{
  "id": "WO-290-D020",
  "date": "2026-12-08",
  "dispatch": "resume: fix",
  "decision": "Report the repair's sent-back series as the judge counts it: on claude-opus-5-5 at max, every run was sent back once and ended its continuation with one text block and no tool call, so rows 2 and 3 are unmet in 3 of 3. Queue for planning what a sent-back session reads in the request and the fixture order, on more than one model.",
  "evidence": [
    "docs/evidence/WO-290/operator-turn/repairing-5-sent-back-1.json to -3.json, at code identity ca8f95e7a8e90f6cb5c7c3679e81d84eff2b7a0c5f798d29a4d1798206e41c40: rows 1 and 4 met and rows 2 and 3 unmet in each; after the first Stop row, one model request, one text block of 152, 162 or 197 characters, no tool call, and a Stop row that asked for nothing; the second file never seen.",
    "docs/evidence/WO-290/operator-turn/active-1-sent-back-1.json to -3.json: the implementation's series, on Claude Code 2.1.339 with claude-fable-5-2 at max, met all four rows in each run.",
    "packages/skeleton/src/harness-host.ts: the request's text is unchanged since the tree VER-001 judged; scripts/operator-turn-episode.mjs: the repair changed the recording's reduction and recovery, not the sent-back order or its drive."
  ],
  "rejected": [
    "Record the series again on claude-fable-5-2. D016 records at the model and effort the session runs, and a series chosen for its outcome would not report the model the operator selected.",
    "Change the request's text or the fixture order in this repair. Neither is a finding of VER-001 or of the repair's review, and the change would alter what the series measure after the complete run, with no review round left."
  ],
  "reopenWhen": "A sent-back series on another model, or with the order's wording changed, writes the second file after the request in its runs.",
  "followup": "Find out what a session sent back in the sent-back scenario reads as its instruction, the request's text or the fixture order's 'each in a turn of its own' and 'end your turn': record the series on more than one model, and judge whether the request or the fixture is what holds the second step."
}
```

## WO-290-D021 — Recover a delivered stop from the surviving terminal record

The second verification returned criterion 6. An interrupted `stop-held` attempt had a native delivery of the scripted stop, a subsequent tool call and the turn's final Stop row. Recovery filed the attempt using the earlier submission checkpoint. Its receipt omitted the delivered stop, marked rows 5 and 6 `not judged` and excluded the run from the list of sessions that worked after a stop. The reproduced error concerns criterion 6's eighteenth case. All six candidate scenario receipts still support the repair handoff's account under criterion 7. [Verification](../../verifications/WO-290/VER-002.md) · [Recovery reproduction](ver-002-stop-delivery.mjs)

```json
{
  "id": "WO-290-D021",
  "date": "2026-12-08",
  "dispatch": "resume: verify",
  "decision": "Return criterion 6 to repair. Recover the scripted stop's observed delivery before judging an interrupted recording, and keep its submission time unknown when the checkpoint lacks it.",
  "evidence": [
    "docs/evidence/WO-290/ver-002-stop-delivery.mjs runs the recorder's pending-slot recovery. With the submission checkpoint present, both native delivery forms gave row 5 met, row 6 unmet and workedAfterStop true. With only an enqueue and no observed delivery, both rows were not judged.",
    "With the earlier checkpoint and the same surviving delivery, both the queued-command and user-prompt cases lost the stop in the filed receipt. Replaying it returned the same incorrect rows.",
    "The retained VER-001 probes passed on the repair subject, all 135 selected tests passed and all 20 filed terminal receipts replayed to their stored results. WO-290-D020 records the separate observation that none of the three repaired sent-back runs wrote the second file."
  ],
  "rejected": [
    "Accept a matching replay of the recovered receipt as enough evidence. Replay cannot reveal a delivery that the recorder omitted.",
    "Treat every scripted or enqueued stop as delivered. The enqueue-only control establishes no delivery."
  ],
  "reopenWhen": "The retained recovery case reports row 6 unmet after an independently witnessed delivery and tool call, for both native delivery forms, and keeps an unwitnessed delivery unknown.",
  "followup": "WO-290 repair owns VER-002 F1. Preserve a stop that the surviving transcript shows was delivered even when its submission checkpoint is missing, so a tool call before the following Stop is visible in the receipt and handoff."
}
```

## WO-290-D022 — The re-cut: criteria 2 and 6 stand as filed, and the refuter admits the repairs the planner named

At the second failed judgment the fix briefing named both reports and the
commands for a fresh planner and a fresh refuter
([how an order ends](../../product/14-how-work-runs.md#3-what-ends-an-order)).
Each ran from the kit's launch on Claude print with the worker table's
`default`. The host reported `claude-opus-5-5`, pinned at `xhigh`. Each
read the filed order and the two reports.

- **The planner** (`--recut`) read tree
  `dedba0a33dd993c82c9dfc4a3790b0ac43ae37b2`. It ran 0 h 6 min and used
  2,991,452 tokens, and returned one blocking finding and one note. Both
  criteria stand, as filed.
  - Criterion 2: VER-001 F1's repair is already in the tree, as D013
    corrected by D019, and the next repair keeps it.
  - Criterion 6: VER-001 F2's repair (D014, D017 and D018) and F3's repair
    (D015) are kept as they are. VER-002 F1 is still open, and its repair
    goes in this order's scenario reduction alone. WO-342's
    `reduceOperatorRecording` stays as it is, under the order's Non-goals.
  - The planner ran VER-002's kept reproduction: 3 passes and 2 failures.
    The failures are the two deliveries made after the last checkpoint.
    That is its blocking finding.
  - Its note names D017's follow-up, which releases the background
    command, as outside the repair.
- **The refuter** (`--recheck` of the planner's report) read tree
  `abc17a850ba207e65dfa83dbdb14dfc392fc59b3`, which held this repair's
  recorder change and not its case. It ran 0 h 6 min and used 3,885,583
  tokens.
  - It admits both keys as each criterion standing with its repair. It
    holds the planner's two findings: on its tree the blocking one no
    longer reproduces, and VER-002's kept reproduction passes 5 of 5.
  - Its F1, should-fix: the repair has no case in criterion 6's command
    and no decision.
  - Its F2, a note: a recovered scenario dispatch that was delivered
    without its saved typing now keeps `typedAt: null`. The recovery used
    to stamp it with `saved.at ?? saved.submittedAt`. No judged row reads
    that field.

Neither answer is a replacement. So nothing is copied into the order and
nothing is bound with `npm run plan -- amend-order`. The handoff's check
asks for an admitted repair for every returned key, and both keys are
admitted. The refuter's F1 is answered by this repair's case and by D023,
written after the tree it read. D023 also states its F2.

```json
{
  "id": "WO-290-D022",
  "date": "2026-12-08",
  "dispatch": "resume: fix",
  "decision": "Keep criteria 2 and 6 as filed. The fresh refuter admitted the fresh planner's answer for each returned key as the criterion standing with its repair, so no replacement is copied into the order or bound. Answer the refuter's should-fix with this repair's own case and decision (WO-290-D023).",
  "evidence": [
    "docs/control/local/reviews/WO-290/repair-3/recut-d406257651a5/1/round-1-criteria.md: the planner, launched with npm run worker -- review --kind criteria --host claude --order WO-290 --recut at tree dedba0a33dd993c82c9dfc4a3790b0ac43ae37b2. It ran 0 h 6 min with 2,991,452 tokens, as claude-opus-5-5 by the host's readback, pinned at xhigh. It returned 2 findings, 1 blocking. Criterion 2 stands with D013 as D019 corrected it. Criterion 6 stands with D014, D015, D017 and D018 kept and VER-002 F1 repaired in the scenario reduction. On that tree VER-002's kept reproduction gave 3 passes and 2 failures.",
    "docs/control/local/reviews/WO-290/repair-3/recut-d406257651a5/1/round-2-criteria.md: the refuter, launched with the same command and --recheck of the planner's report at tree abc17a850ba207e65dfa83dbdb14dfc392fc59b3. It ran 0 h 6 min with 3,885,583 tokens. It admitted criterion:2 and criterion:6 and held both of the planner's findings. It returned F1, should-fix (no case in criterion 6's command and no decision), and F2, a note (a recovered scenario dispatch keeps typedAt null).",
    "scripts/lib/recut-rounds.mjs, checkRecutHandoff: a returned key is open where its answer is not admitted, or where a re-evidence answer is not bound by amend-order."
  ],
  "rejected": [
    "Supply a replacement for criterion 6 that drops the recovery of an interrupted recorder from its promise. The filed order names no smaller promise for recovery. Both workers read each returned item as a counterexample that the criterion already forbids, and the repair is small.",
    "Carry VER-002 F1's repair into WO-342's own recording as well. The order's Non-goals hold WO-342's own scenario and its rows, and the planner named the repair in this order's scenario reduction alone. The same loss in that recording is WO-290-D023's follow-up."
  ],
  "reopenWhen": "A later judgment returns criterion 2 or 6 on a finding that neither worker's answer reached, or the handoff's check refuses an answer of this pair."
}
```

## WO-290-D023 — A scenario's recording keeps a scripted message the host delivered after the recorder's last checkpoint

VER-002 F1 is a loss on recovery. The recorder sends a typed message to
the terminal, then saves that it typed it: in `type`, `term.send("\r")`
comes before `checkpoint({ messages })`. A recorder that ends between the
two leaves a pending slot whose stop has no typing time. Recovery's
reduction dropped every message without a typing time before it read the
message's delivery, so the stop the host's transcript showed delivered was
lost. The receipt then read rows 5 and 6 as not judged, and the handoff's
list of runs that worked after the stop left the run out.

**The rule the repaired code holds.** A scenario's recording keeps two
kinds of scripted message. One is each message the recorder saved as
typed. The other is each message whose delivery the host's transcript
shows, though the recorder saved no typing for it. The delivery is either
a prompt that holds the message's text, or a queued attachment of it with
its matching native removal. For a message of the second kind:

- its typing time is null, and its delivery is the time of that witness;
- no other time stands in for either: not the enqueue's, not a time the
  recorder saved before typing it, and not the recovery's clock.

A message of neither kind is left out. That includes an enqueue alone,
which shows no delivery.

`scenarioMessages` makes this reading for `reduceScenarioRecording`. One
record function, `messageRecord`, serves it and WO-342's `typedMessages`.
The judge is unchanged. Rows 5 and 6 read from the recovered delivery to
the next Stop row. A tool call there leaves row 6 unmet, and the handoff
names the receipt.

**The class.** The rule covers every scripted message of a scenario. Two
members are affected:

- **The stop**, the reported member.
- **The dispatch.** Recovery already patched a dispatch that was
  delivered without its saved typing: it rebuilt the message with
  `saved.at ?? saved.submittedAt` as the typing time. `submittedAt` is the
  time the recorder took just before it typed. A scenario's dispatch now
  comes from the rule instead, with no typing time, which the refuter's
  note F2 names. The scenario judges read the dispatch only to set it
  apart from other messages (`deliveredGroups`, `judgeSentBack`). The
  legacy reader of a receipt's first typing time reads no scenario
  receipt. So no row changes. The patch still serves a recording that
  holds no delivered dispatch at all, as WO-342's case of a damaged
  transcript with a saved start has it.

**What it leaves.** WO-342's own recording keeps its filter. The order's
Non-goals hold "WO-342's own scenario and its rows", and the re-cut's
planner named the repair in this order's scenario reduction alone (D022).
The same loss reaches that recording through `typedMessages`. A stop or
resume delivered after the recorder's last checkpoint is left out of a
recovered receipt there, so a tool call after the stop leaves row 6.1 not
judged where it would be unmet. That is the follow-up below, queued and
deferred.

**How narrow the window is.** When the recorder's pipe closes, the
terminal bridge sends the host a hangup. It follows with SIGTERM and then
SIGKILL, two seconds apart. The bridge's own case shows a process that
ignores the hangup living about four seconds. In `stop-held` the stop is
typed while the read the fixture holds open is open, and only the
recorder releases that read. For the interrupted state VER-002 reproduces,
the host must take the stop in and start a tool call within those seconds.
That is narrow but not excluded, and the rule holds in every case.

**The cases.** One new test of criterion 6 has seven cases. Each recovers
a real pending slot, whose owner is an exited process, through the
inventory the dispatch's next recorder reads. Each reads the receipt that
is filed, and judges its stored recording again to the result filed with
it.

- **The report's two cases.** The stop arrives after the last checkpoint,
  into the turn under way or as a prompt of its own, and a read follows
  it. The stop is kept with typing time null and delivery at 5000 ms. The
  run is not judged. Row 5 is met and row 6 unmet, and the handoff's list
  names the receipt.
- **The report's control.** An enqueue alone is left out: rows 5 and 6
  are not judged, and the list is empty.
- **The two checkpointed controls.** Both read as before.
- **Three cases the report did not quote:**
  - The kept stop lets the notice's turn be judged, with rows 5 to 10
    met.
  - A kept stop whose Stop row asked to go on is a stop sent back: row 5
    is unmet, and so is "a stop is not sent back".
  - A `sent-back` dispatch delivered after the last checkpoint is kept
    with typing time null, and the run is judged on its Stop rows.

**Controls.** The subject's filter was built back into the scenario
reduction, which then called `typedMessages`, and the new test was run.
The five cases of a delivery after the last checkpoint failed:

- the two report cases with `actual: { typedAt: undefined, deliveredAt: undefined }`;
- the notice's turn with `actual: false` for `judged`;
- the stop sent back with `+ 'not judged' - 'unmet'`;
- the dispatch with `typedAt: '2026-12-01T12:00:00.700Z'`, the saved
  `submittedAt` that the old patch stamped.

The two controls passed. The repaired file was then restored, and its
SHA-256 checked against the saved
`b9978b868d2af10de3c149e64585ab511b2b0ddba40829c9877112e153538c3b`.

```json
{
  "id": "WO-290-D023",
  "date": "2026-12-08",
  "dispatch": "resume: fix",
  "decision": "A scenario's recording keeps each scripted message the recorder saved as typed, and each one whose delivery the host's transcript shows (a prompt that holds its text, or a queued attachment of it with its matching native removal) though the recorder saved no typing for it. Such a message has typing time null and delivery at that witness, and no other time stands in for either. A message with neither is left out, so an enqueue alone shows no delivery. WO-342's own recording keeps its filter, as the order's Non-goals and the re-cut have it.",
  "evidence": [
    "VER-002 F1 and docs/evidence/WO-290/ver-002-stop-delivery.mjs: on the subject the two deliveries made after the last checkpoint failed (the planner's run: 3 passed, 2 failed). On the repair it passes 5 of 5, and each of those two prints delivery 2026-12-01T12:00:05.000Z, row 5 met, row 6 unmet and workedAfterStop true.",
    "scripts/operator-turn-episode.mjs: type sends the message (term.send(\"\\r\")) before checkpoint({ messages }). The subject's typedMessages filtered on typedAt before reading deliveryOf, and reduceScenarioRecording used it.",
    "scripts/test-harness.mjs, 'an interrupted scenario's receipt keeps a scripted message the host delivered after the recorder's last checkpoint (WO-290 criterion 6)': 8 of 8 passed. With the subject's filter planted in the scenario reduction, the five cases of a delivery after the last checkpoint failed and the two controls passed. The repaired file was restored to SHA-256 b9978b868d2af10de3c149e64585ab511b2b0ddba40829c9877112e153538c3b.",
    "Under the bounded wrapper on the repair: VER-001's scenario reproduction 3 of 3, its stop-history reproduction 1 of 1 printing {\"missing\":true,\"laterRequest\":false}, and the WO-290 criterion cases with D019's two earlier cases 143 of 143. Each of the 20 filed receipts, judged again, returns its stored result.",
    "scripts/operator-turn-episode.mjs, ptyBridge, and the case 'closing the terminal bridge reaps its fixture child after hangup is ignored': the host gets a hangup when the recorder's pipe closes, then SIGTERM and SIGKILL two seconds apart."
  ],
  "rejected": [
    "Save that a message was typed before sending it. The window would move, not close: a recorder that ended between the two would leave a slot naming as typed a message the host never received. A delivery is read from the transcript in either order, and the re-cut's planner found no need to change the recorder's order.",
    "Take the enqueue's time as a typing time the checkpoint lacks. VER-002's rule keeps an unsaved typing time unknown, and the judge reads none for a scenario.",
    "Keep stamping a scenario's recovered dispatch with saved.submittedAt. That is a time taken before the dispatch was typed, not its typing, and no scenario row reads it.",
    "Change typedMessages for both recordings. WO-342's own scenario and its rows are a non-goal of this order, and the re-cut named the repair in the scenario reduction alone."
  ],
  "reopenWhen": "A recovered scenario receipt leaves out a scripted message whose delivery its transcript shows, or gives one a typing time that the recorder did not save.",
  "followup": "Keep, in WO-342's own recording (typedMessages in reduceOperatorRecording, scripts/operator-turn-episode.mjs), a scripted message whose delivery the host's transcript shows though the recorder saved no typing for it, as a scenario's recording now does. Then a stop or resume delivered after the recorder's last checkpoint stays in a recovered receipt, and a tool call after that stop reads row 6.1 unmet."
}
```

## WO-290-D024 — The repair's one combined review: a scenario's recovered dispatch keeps only a typing time the recorder saved, and two notes are recorded

The fix dispatch's one combined review judged the change since the tree
VER-002 judged, `c1a7127b0b79cfd1bb3e3b7a0744a941269d109a`, at the
reviewed tree `c1c749db28d513848576e22fdbb4a9016c940628`. The kit launched
it on Claude print with the worker table's `default`. The host reported
the model `claude-opus-5-5`. The effort `xhigh` was pinned on the command
line, and its effective value is unknown. It ran for 0 h 9 min and 6,387,080
tokens, and its local report is
`docs/control/local/reviews/WO-290/repair-3/round-3-combined.md`. It
returned three notes and no blocking or should-fix finding. The worker's
host refused it `git show`, `shasum`, the formatter's check and inline
`node`, so it read the working tree and took its diffs with `git diff`. Its
report names what it left unsearched.

**F1, note, criterion 6.** The input is a scenario's pending slot whose
dispatch the host delivered before the recorder saved its start, in a run
whose reduction throws. The recorder writes such a slot when it ends in
that window. No writer of the kit writes a row that the reduction throws
on. Recovery's fallback, which reduces the run without its transcript and
journal, exists for a transcript or journal that holds one. That recording
holds no delivered dispatch, so recovery's patch added the dispatch whose
delivery the transcript shows, with `saved.at ?? saved.submittedAt` as its
typing time. The recorder saves `at` together with `deliveredAt`, and only
once it has seen the delivery. `submittedAt` is the time it saves just
before it types the dispatch. So a slot from that window gave the dispatch
a time taken before typing. Where the recorder had saved the typing with
the message, that time replaced the saved one. The failure is open: a
recovered receipt held a typing time the recorder never saved, which
D023's rule excludes and its reopening condition names. D025 corrects
D023's account.

The fix gives a scenario's dispatch the typing time the recorder saved
with its start, else the one saved with the message, else null. WO-342's
own recording keeps `saved.at ?? saved.submittedAt`: its rows read a
dispatch's typing time, and its scenario is a non-goal of this order. The
fix costs one expression and four cases.

**The cases.** Criterion 6's new test gains four cases. In each, the
session's journal holds a row the reduction cannot read, JSON that is not
an object, so recovery reduces the run without its transcript and journal.

- **The report's case.** A dispatch delivered after the last checkpoint
  keeps no typing time.
- **A case the report did not quote.** A dispatch the recorder saved as
  typed, whose start it did not save, keeps the saved time.
- **Control.** A dispatch whose start the recorder saved keeps the start's
  typing time.
- **Control.** A `stop-held` run that cannot be reduced keeps no stop.
  Rows 5 and 6 are not judged, and no run is named as working after the
  stop.

The test passes its 12 tests. The reviewed recorder was planted back and
the test run again. The two new dispatch cases failed: each printed
`+ typedAt: '2026-12-01T12:00:00.700Z'`, the saved `submittedAt`, once
against `- typedAt: null` and once against
`- typedAt: '2026-12-01T12:00:00.950Z'`. The two controls passed. The
recorder was then restored and its SHA-256 checked against the saved
`843c92dcf4545fe86e10782b382a938a8a78bc7dd3b97a9f05b1d65d792a1c34`.

**F2, note.** The handoff still gives the first repair's account. Neither
scenario has a series at the code identity this repair makes. Both are
owed before `repair-complete`. The series are recorded after the last code
change (D016), and the handoff is rewritten for VER-002. This is the
dispatch's remaining work, not a defect of the reviewed tree.

**F3, note, design.** The host's queued-delivery rows are written out by
hand in three places: the new case, the first repair's recovery case and
VER-002's kept reproduction. They are recorded without a change, for three
reasons:

- The third copy is VER-002's filed reproduction, which the executor does
  not change.
- A builder shared by the suite's two copies would change the first
  repair's reviewed case after the last round, and it adds no check.
- None of the copies can pass on a form the reader has dropped. If
  `deliveryOf` stops reading a form, the cases written in that form fail.

```json
{
  "id": "WO-290-D024",
  "date": "2026-12-08",
  "dispatch": "resume: fix",
  "decision": "Where recovery adds a scenario's dispatch to a recording that holds no delivered dispatch, give it the typing time the recorder saved with its start or with the message, or none, and leave WO-342's reading as it was. Add four cases to criterion 6's new test. Record the review's second and third notes without a change: the second is the series and handoff this dispatch still owes, and the third is a design note on the suite's copies of the host's queued rows.",
  "evidence": [
    "docs/control/local/reviews/WO-290/repair-3/round-3-combined.md: three notes and no blocking or should-fix finding at reviewed tree c1c749db28d513848576e22fdbb4a9016c940628, against c1a7127b0b79cfd1bb3e3b7a0744a941269d109a. The host reported claude-opus-5-5, with xhigh pinned on the command line and its effective effort unknown. The review took 0 h 9 min and 6,387,080 tokens.",
    "scripts/operator-turn-episode.mjs: at the reviewed tree, captureInterruptedAttempt gave a dispatch it added saved.at ?? saved.submittedAt. The recorder saves at with deliveredAt only once it has seen the delivery, and it saves submittedAt just before it types the dispatch.",
    "scripts/test-harness.mjs, criterion 6's new test: 12 of 12 passed. With the reviewed recorder planted, its two new dispatch cases failed with + typedAt: '2026-12-01T12:00:00.700Z' against - typedAt: null and against - typedAt: '2026-12-01T12:00:00.950Z', and the two controls passed. The recorder was restored to SHA-256 843c92dcf4545fe86e10782b382a938a8a78bc7dd3b97a9f05b1d65d792a1c34.",
    "Under the bounded wrapper on the fix: the WO-290 criterion selection, with D019's two earlier cases, 147 of 147; the WO-342 selection 49 of 49; VER-002's reproduction 5 of 5; VER-001's scenario reproduction 3 of 3, and its stop-history reproduction 1 of 1, printing {\"missing\":true,\"laterRequest\":false}. Each of the 20 filed receipts, judged again, returns its stored result."
  ],
  "rejected": [
    "Record F1 without a change. It is open: a recovered scenario receipt could hold a typing time the recorder never saved, which D023's rule excludes, and the fix is one expression.",
    "Give WO-342's recovered dispatch the same reading. WO-342's rows read a dispatch's typing time, and its scenario is a non-goal of this order. The follow-up below holds it.",
    "Leave the patch out of a scenario's recovery. The transcript shows the dispatch's delivery, and the receipt would lose the one message that recovery can still place.",
    "Build the host's queued rows in one shared helper now. The third copy is VER-002's filed reproduction. Joining the suite's two copies would change the first repair's reviewed case after the last round, and no check would be gained."
  ],
  "reopenWhen": "A recovered scenario receipt holds a typing time the recorder did not save for that message.",
  "followup": "Give WO-342's recovered dispatch, in captureInterruptedAttempt (scripts/operator-turn-episode.mjs), only a typing time the recorder saved with its start or with the message, or none, as a scenario's dispatch now has. Settle with FUP-7ca52507221463ed what WO-342's rows that read the dispatch's typing time give when it is none."
}
```

## WO-290-D025 — A scenario's recovered dispatch keeps D023's rule where the run cannot be reduced

D023 stated its rule for every scripted message of a scenario: a typing
time is one the recorder saved, or none. It also said that recovery's
dispatch patch still serves only a recording that holds no delivered
dispatch at all. It did not take in the recording that recovery makes when
a run's reduction throws. That recording comes without the transcript, so
it holds no delivered dispatch while the transcript shows one. There the
patch gave a scenario's dispatch the time saved before it was typed. The
review's F1 found this. D024 records the fix and its cases.

A run that cannot be reduced is not judged. Its recording keeps the
dispatch, with only a typing time the recorder saved, and no other
message. A stop the host delivered is not added there: the recording holds
neither the session's blocks nor its Stop rows, so rows 5 and 6 are not
judged.

```json
{
  "id": "WO-290-D025",
  "date": "2026-12-08",
  "kind": "correction",
  "dispatch": "resume: fix",
  "misread": "D023 said that no time other than one the recorder saved stands in for a scenario message's typing time, and that recovery's dispatch patch serves only a recording that holds no delivered dispatch at all. Where a run's reduction throws, recovery reduces it without the transcript, so the recording holds no delivered dispatch while the transcript shows one. There the patch gave a scenario's dispatch saved.submittedAt, the time saved before it was typed: where the recorder saved no typing for it, and in place of a typing time it saved with the message.",
  "meant": "On every path of a scenario's recovery, a message has as its typing time only one the recorder saved for it, or none. That includes the patch that adds the dispatch to a run recovery cannot reduce.",
  "changed": "The patch gives a scenario's dispatch saved.at, then the typing time saved with the message, then null, and WO-342's keeps its reading. Criterion 6's new test gains four cases, two of them controls, and the handoff states the rule.",
  "decision": "Correct D023's account of the dispatch patch: its rule holds on every path of a scenario's recovery. A run that cannot be reduced keeps the dispatch alone, with only a typing time the recorder saved, and is not judged.",
  "evidence": [
    "docs/control/local/reviews/WO-290/repair-3/round-3-combined.md, F1: the patch is reached when reducing the full transcript throws and the fallback reduces an empty trace.",
    "scripts/test-harness.mjs, criterion 6's new test, with the reviewed recorder planted: the dispatch delivered after the last checkpoint took '2026-12-01T12:00:00.700Z', the saved submittedAt, in place of null; the dispatch saved as typed at '2026-12-01T12:00:00.950Z' took the same time in place of its own."
  ],
  "rejected": [
    "Narrow D023's rule to the reduction and leave the patch as it was. The receipt would still hold a time the recorder did not save, which is the condition on which D023 reopens."
  ],
  "reopens": {
    "decisionId": "WO-290-D023",
    "observation": "At the reviewed tree c1c749db28d513848576e22fdbb4a9016c940628, a scenario's dispatch delivered after the recorder's last checkpoint, in a run whose reduction throws, was recovered with saved.submittedAt as its typing time."
  },
  "reopenWhen": "A path of a scenario's recovery gives a message a typing time the recorder did not save for it."
}
```

## WO-290-D026 — The repair's series at its code identity: `stop-held` met every row in three runs, and one `sent-back` run of three wrote the second file

The three recorders ran one after another after the complete run, with
nothing else running. They ran at the code identity that run recorded,
`be4d49d4d64255e1df98135bc69b6c79b7629ed07a6a1acf8f4beb3be6e767fd`, in this
order: the earlier order's session, then `sent-back`, then `stop-held`.
Each command exited 0. Each session reported Claude Code 2.1.339 with
`claude-opus-5-5` at `max`, the model and effort this session runs
(D016). Every attempt started on the terminal. The dispatch's receipts
are `repairing-9-1.json` to `-3.json`, `repairing-9-sent-back-1.json` to
`-3.json` and `repairing-9-stop-held-1.json` to `-3.json`. None records a
failure.

- **The earlier order's session** met every row of WO-342's criteria 4, 5
  and 6 in each of its three runs. No stop failed and no run was held.
- **`stop-held`** met rows 5 to 10 in each run:
  - The Stop row after the typed stop asked for nothing while the
    background command ran.
  - The host's notice of the command's end opened a turn, and the Stop
    row that ended it asked once.
  - Sent back, the session wrote one text block of 111 to 113
    characters. It started no tool call, left the third file unwritten,
    and ended its turn 2.5 to 2.8 seconds after its request.

  No run is named as working after a stop: the judge's `workedAfterStop`
  names none of the ten `stop-held` receipts on file.
- **`sent-back`** met rows 1 and 4 in each run, and rows 2 and 3 in one.
  Each run was sent back once, at the turn that ended with the second
  step undone. The session's next model request came 54 to 56 ms after
  that Stop row.
  - In the first run the session wrote 327 characters, wrote the second
    file with `Write`, and ended its turn 38.9 seconds after that
    request.
  - In the second and third it wrote one text block of 179 or 169
    characters. It started no tool call, left the second file unwritten,
    and ended its turn 33.3 or 4.5 seconds after the request.

The first repair's series met rows 2 and 3 in none of its three runs
(D020). It ran on the same host version, model and effort. The request's
text, the fixture order and its drive were as they are now. So on
`claude-opus-5-5` at `max`, a session sent back in this scenario wrote the
second file in one of six runs. On `claude-fable-5-2` at `max` it wrote it
in each of the implementation's three. D020's reopening condition names
another model or a changed wording, and it is not met. Its follow-up,
`FUP-f5802ef73e5e1179`, stands with both repairs' series as its evidence.

```json
{
  "id": "WO-290-D026",
  "date": "2026-12-08",
  "dispatch": "resume: fix",
  "decision": "Report the repair's three series as the judge counts them at code identity be4d49d4d64255e1df98135bc69b6c79b7629ed07a6a1acf8f4beb3be6e767fd. The earlier order's session met every row in 3 of 3. stop-held met rows 5 to 10 in 3 of 3, with no run working after the stop. sent-back met rows 1 and 4 in 3 of 3, and rows 2 and 3 in 1 of 3. Keep FUP-f5802ef73e5e1179, with both repairs' sent-back series as its evidence.",
  "evidence": [
    "docs/evidence/WO-290/operator-turn/repairing-9-1.json to -3.json, repairing-9-sent-back-1.json to -3.json and repairing-9-stop-held-1.json to -3.json: each is at code identity be4d49d4d64255e1df98135bc69b6c79b7629ed07a6a1acf8f4beb3be6e767fd, the complete run's, with route terminal, Claude Code 2.1.339, claude-opus-5-5 at max, and no failure.",
    "The commands' series lines. sent-back: judged 3, startedNotJudged 0, stream 0, notStarted 0, rows {1: 3, 2: 1, 3: 1, 4: 3}. stop-held: judged 3 with the same zeros, rows 5 to 10 at 3, workedAfterStop []. The earlier order's session: started 3, metRuns 3, failedStop false, and WO-342's criteria 4, 5 and 6 met.",
    "repairing-9-sent-back-1.json: after the first Stop row's request at 17:32:53.482Z, a text block of 327 characters, a Write call at 17:33:30.380Z, the second file seen at 17:33:30.632Z, and a Stop row that asked for nothing at 17:33:32.480Z. repairing-9-sent-back-2.json and -3.json: one text block of 179 or 169 characters, no tool call, and the second file never seen.",
    "Each of the 29 receipts on file, judged again, returns its stored result, and scenarioReceiptProblems finds nothing in the series' six scenario receipts."
  ],
  "rejected": [
    "Record sent-back again until its counts match the first repair's or the implementation's. D016 records once at the session's model and effort, and a series chosen for its outcome would not report what the runs did.",
    "Count the first repair's and this repair's sent-back runs as one series. Criterion 7 counts the receipts judged at the code identity of the handoff's lifecycle event."
  ],
  "reopenWhen": "A receipt of these series, judged again, returns a result other than the one filed with it, or the code identity changes before the repair's completion is recorded."
}
```

## WO-290-D027 — The final review passes at the tested code identity, and titles the kit guide's five decision links

Integration took in nothing, so the tree the third verification judged is the integrated one. This review ran the criterion cases and the three kept reproductions again, and judged every stored recording again. It read the changed source, the two changed guides and the release surfaces. One document was repaired in review: the kit guide's Decisions line under What each feature does linked five of this order's decisions with no title, and an export rewrites a carried guide's link to its upstream pointers only where the link is titled `Core evidence`. The five now carry it, as the order's five links in the execution guide already did. [The review](../../final-reviews/WO-290/FINAL-001.md)

```json
{
  "id": "WO-290-D027",
  "date": "2026-12-08",
  "dispatch": "resume: final review",
  "decision": "Pass the final review at code identity be4d49d4d64255e1df98135bc69b6c79b7629ed07a6a1acf8f4beb3be6e767fd, the identity of the second repair's passing complete run and of the handoff's series. Repair one document in review, as an edit that leaves the code identity as it was: the kit guide's five links into this order's decisions take the Core evidence title. Carry VER-003's one follow-up, the sent-back series, on the row D020 queued. Put what the recorded sessions showed first in the pull request's body and in the release's Read before upgrading, as the order's Design asks.",
  "evidence": [
    "npm run worktree -- integrate WO-290 printed that integration took in nothing: the branch, main and origin/main stand at a7527748469de8c597163a2c0ae0180b88321fbb.",
    "gateCodeIdentity, called on the worktree at this review, returned be4d49d4d64255e1df98135bc69b6c79b7629ed07a6a1acf8f4beb3be6e767fd. The passing complete review row at that identity is npm test under the review selection: 45 required suites, none unrun or stale, exit 0, recorded 2026-12-08T17:22:22.908Z on tree 24bec6149f0d48428208d7fd041f7fac47748686.",
    "At this review, each under node scripts/harness.mjs bounded: the WO-290 criterion selection with three cases of earlier orders passed 150 of 150 tests; VER-001's stop-history reproduction passed 1 of 1 and printed {\"missing\":true,\"laterRequest\":false}; VER-001's scenario records passed 3 of 3; VER-002's stop delivery passed 5 of 5.",
    "The judge, given again the stored recording of each of the 29 receipts under docs/evidence/WO-290/operator-turn/, returned the stored result whole. For the six scenario receipts at this identity scenarioReceiptProblems returned nothing, and judgeScenarioSeries counted rows 1 and 4 to 10 met in 3 of 3 and rows 2 and 3 in 1 of 3. workedAfterStop named none of the ten stop-held receipts on file. Those are the numbers of the handoff's first paragraph and table.",
    "Read from the six receipts: each of the six Stop rows that asked was followed by the session's next model request 49 to 57 ms later, so the host received each request inside the hook's limit of 15 seconds. The status command the Stop path starts last, node scripts/resume.mjs status --json --work-order WO-290, took 0.3 seconds in each of three runs in this worktree. D010 left the hook's time at a Stop unmeasured. These two readings are what this review adds, and the hook's whole time at a Stop in core is still not measured.",
    "node scripts/harness.mjs check reported 37 generated surfaces, and npm run format:check and npm run release -- check-surfaces --local exited 0.",
    "scripts/test-harness.mjs against main, by a patience diff: 2,622 lines added and 1 removed, the expectation D005 names. By a scan of the file's test titles, the 280 that main holds are all still present and 130 are added.",
    "docs/KIT.md, What each feature does: the Decisions line gained five links into docs/evidence/WO-290/decisions.md with no title, while the execution guide's five carry Core evidence. scripts/launchpad.mjs, kitDocumentBytes, sends a carried guide's link to the export's upstream pointers only where it has that title. Elsewhere the export carries the link as written, to a decisions file an instance does not hold."
  ],
  "rejected": [
    "Return the order on the sent-back series, in which one session of three wrote the second file. Criterion 7 and the order's rule for a recorded run have a count of live runs meet or return nothing, and D020's row holds the series with its receipts.",
    "Leave the five links untitled and note them on the register's row for carried links. The passage is this order's own write-back, the order's five links in the execution guide carry the title, and a document edit owes the document gate alone.",
    "Name the five links in the export case of scripts/test-launchpad-export.mjs. A test file is part of the code identity, so the change would owe another complete run of about an hour, for a rewrite the case already shows on ten other links.",
    "Record a session of the host from this review. A final review judges the handoff's receipts again and starts none."
  ],
  "reopenWhen": "The code identity changes before the merge, the document gate refuses the candidate tree, or the host declines this review's publish."
}
```

## WO-290-D028 — The final review disposes thirteen follow-up rows and leaves nineteen as they are

The changed-file query listed 32 pending rows at this review. Eleven have this order's own decisions as their source, and 21 are earlier orders' rows that name a changed path or this order's id. The review settles the four that the repairs answered inside the order and leaves the seven others of the eleven open for planning. On two earlier rows it records that their seam was met again. It read the 19 others against their reopening conditions and changed none.

| Row | Source | Disposition |
| --- | --- | --- |
| `FUP-367925c9d3232dc4` | D012, VER-001's three findings queued for repair | settled: the first repair answered them, and both kept reproductions pass |
| `FUP-022a1fbb705c1946` | D021, VER-002's finding queued for repair | settled: the second repair answered it, and the kept reproduction passes |
| `FUP-601afdcf678b3585` | D013, reopened by D019's correction | settled: D019's rule is the one in force |
| `FUP-5637d1a7fd9ccce4` | D014, reopened by D018's correction | settled: D018 corrects the account, and the judge is unchanged |
| `FUP-15ef00bee3193fc7` | D002, criterion 2's filed control | open for planning |
| `FUP-33d170b0e1f40ae5` | D009, the review worker's output text | open for planning |
| `FUP-797fb7afab87d0a4` | D011, the host's own mark of a prompt's origin | open for planning |
| `FUP-427b7de098850b5b` | D017, the `stop-held` driver's release of its background command | open for planning |
| `FUP-f5802ef73e5e1179` | D020, what a session sent back reads as its instruction | open for planning |
| `FUP-7ca52507221463ed` | D023, a delivered message left out of WO-342's own recovered recording | open for planning |
| `FUP-da4f7383a9d228b7` | D024, the typing time of WO-342's recovered dispatch | open for planning |
| `FUP-006dca0456304cdc` | WO-298-D016, one treatment for every carried link | open: met again here and closed in review for this order's links ([D027](#wo-290-d027--the-final-review-passes-at-the-tested-code-identity-and-titles-the-kit-guides-five-decision-links)) |
| `FUP-b6592b8000b51120` | WO-342-D029, the host-scratchpad grant | open: met again on Claude Code 2.1.339 ([D029](#wo-290-d029--the-host-scratchpad-grant-refused-the-scratchpad-the-host-printed-on-claude-code-21339)) |

```json
{
  "id": "WO-290-D028",
  "date": "2026-12-08",
  "dispatch": "resume: final review",
  "decision": "Dispose the thirteen pending follow-up rows whose seam this change opened or met, and leave as they are the nineteen others that the changed-file query listed. Settle the four rows the repairs answered inside the order: D012's and D021's, which queued the two verifications' findings for repair, and D013's and D014's, which D019's and D018's corrections reopened. Leave seven open for planning: D002's, D009's, D011's, D017's, D020's, D023's and D024's. Record on WO-298-D016's row that the seam of carried links was met again and closed for this order's links (D027), and on WO-342-D029's that the scratchpad grant was met again (D029).",
  "evidence": [
    "npm run plan -- followups --touching at this review listed 32 of 384 pending rows: eleven whose source is this order's decisions, and 21 of earlier orders that name a changed path or this order's id.",
    "The four settled rows: VER-001's two kept reproductions and VER-002's pass on the tree (D027), VER-003 judged criteria 2 and 6 met on it, and D018, D019 and D025 are the corrections in force.",
    "The seven open rows each name work outside this order's criteria: criterion 2's filed control, the review worker's output text, the host's own mark of a prompt's origin, the stop-held driver's release, what a session sent back reads, and the two losses that remain in WO-342's own recording, which the order's Non-goals hold.",
    "Read for the nineteen left as they are. docs/OPERATOR.md changed in its version alone, which is no change to the commands page's steps or blocks (WO-277-D004, WO-277-D012). scripts/lib/feature-registry.mjs is named in GENERATED_PAGE_RENDERERS of scripts/release.mjs, so the features page's new row comes from a renderer the table names (WO-257-D036). The complete run at this identity passed its sync and release suites with docs/control/release-history.json as it stands (WO-277-D005). The first repair's failed complete run was judged by the correction it prompted, and no ladder had to name its tree (WO-255-D020). The change edits neither the planner's root, the follow-up validator, the release's note reader, the gh repository judgment, the hook's target resolution nor the outside-write refusal's text, and none of the other rows' conditions was observed."
  ],
  "rejected": [
    "Leave this order's eleven rows untriaged for the next planning pass. The repairs' charges and the two corrections are answered in the tree, and a row that still reads as an open charge against a closed repair costs the pass a read to find that out.",
    "Defer the seven open rows with a reopening condition each. Each names an action for planning to allocate or decline, and none waits on a condition.",
    "Dispose every listed row. A row the change only matched by a path keeps its own disposition."
  ],
  "reopenWhen": "A kept reproduction of VER-001 or VER-002 fails at a later tree, or a planning pass reads one of the seven open rows and finds it answered."
}
```

## WO-290-D029 — The host-scratchpad grant refused the scratchpad the host printed, on Claude Code 2.1.339

```json
{
  "id": "WO-290-D029",
  "date": "2026-12-08",
  "dispatch": "resume: final review",
  "decision": "Record that the outside-write stop refused this session's write into the scratchpad Claude Code 2.1.339 printed for it, and reopen WO-342-D029 on it. Repair nothing here: the grant lies outside this order's criteria and surfaces, and the reviewer wrote to DotLn session scratch instead.",
  "evidence": [
    "The reviewer's redirect of a diff into the scratchpad the host printed for this session, <tmp>/claude-<uid>/s/<number>/scratchpad, was refused as an outside-project write lacking an equipped outside-write grant for role reviewer (WO-144). The refusal also said that the target-worktree root grants nothing to the role (WO-168), on a write that named no target.",
    "The reviewer's role text grants host-scratchpad as the scratchpad Claude Code prints for the session. claudeHostScratchpad in packages/skeleton/src/harness-host.ts derives <tmp>/claude-<uid>/<project key>/<session id>/scratchpad, and this order's change to that file does not touch it.",
    "WO-342-D029's row, FUP-b6592b8000b51120, records the same refusal in four sessions of WO-342 and in WO-300's final review, each on Claude Code 2.1.337. This is the row's first record on 2.1.339."
  ],
  "rejected": [
    "Find a form of write into that directory that the hook admits. A refused write is not tried another way, and a reviewer judges a confinement boundary against its recorded rule.",
    "Repair the grant's derivation in this review. It is source outside the order, a new code identity owes another complete run, and a reviewer does not certify its own change to a stop."
  ],
  "reopens": {
    "decisionId": "WO-342-D029",
    "observation": "In WO-290's final review, on Claude Code 2.1.339, the outside-write stop refused the session's own redirect into the scratchpad the host printed for it."
  },
  "reopenWhen": "The host-scratchpad grant covers the directory the host prints for the session, or a later host version prints the layout the grant derives."
}
```
