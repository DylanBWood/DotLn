# WO-290 — A turn that leaves a dispatch unfinished goes on once (version assigned at activation)

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-342",
    "relation": "satisfied-by-close",
    "reason": "the recorded session's script, judge and fixture recording, which this order extends with two scenarios and runs at its handoff"
  }
]
<!-- dotln-dependencies:end -->

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. Where an owner elects it, the Stop hook
has a session go on once when its turn ends with its dispatch unfinished
and nothing recorded needs the operator, and tells the session why. The
feature is `continue-unfinished-turn`. It is off unless a root elects it,
and this order elects it in core's own configuration. It adds no stop: it
denies no tool call, fails no check and declines no command's job. The one
thing it holds back, for one turn, is a session's own stop. In every root,
elected or not, a host's task notification that opens a turn, for a task
whose dispatch the session's journal holds, is journaled as the host's, and
WO-289's line on a turn that ended unfinished reads what the operator
wrote in that turn. Assigned at activation under the standing
opt-out default.
**Cost:** Removal line: deletes nothing from the source. It removes a manual
step, the operator's prompt to a session that stopped with work owed.
Adds one decision to a hook that exists, two fields to a journal row that
exists, one branch where a prompt's source is read, one feature row, two
scenarios of WO-342's recorded session with their rows in its judge, and
about eighty cases. Adds no command, no record type and no stop. Its
trigger is on record (Recommended placement).
It costs one continued turn for a session that stops early, whose tokens
are unknown until run, and six to twelve sessions of the host once, at the
executor's handoff; a verification and a final review start none. What one
such session costs in minutes and tokens is in WO-342's evidence, and this
order's first step records that figure. `packages/skeleton/src/harness-host.ts` and
`packages/skeleton/src/observed-facts.ts` are registered evidence sources:
the editions they stale are re-minted with `npm run sync`. No file of
`FEEDBACK_SOURCE_PATHS` is edited. One complete review run at handoff.
**Nomination provenance:** the operator's planning dispatch of 2026-11-23,
item 3 (ignored capture SHA-256
`0c80efbd379f8ab2ec03fe24a966d335faed0e8d35fc2b3cd9eb5770d075a270`), and
[the pass of 2026-11-23](../planning/passes/the-kit-keeps-working-2026-11-23.md#why-a-session-stops-and-asks).
The room the operator convened re-cut it against `main`, and ruled in
round 8 that it waits for a recorded trigger which WO-289 writes.
[The pass of 2026-12-03](../planning/passes/standard-pass-2026-12-03.md#the-order-for-the-idle-half)
found that trigger on record, placed the order and amended it on the
operator's messages of that day (ignored capture SHA-256
`2990c71dce54c3615dd23e07fe94cdbe2410061d36a21ef5fd01fa38441692f0`): he
writes to a working session and it goes on, he is not to be worked past,
and a release is to pass on how a session behaves. The amendment reads
the turn that is ending in place of the whole dispatch, journals a host's
notice as the host's, reads whether another session holds the worktree's
writer in place of whether this one does, gives the reason a clause on a
stop he told, and made the recorded session a criterion.
[The pass of 2026-12-06](../planning/passes/orders-end-on-what-the-tree-shows-2026-12-06.md#orders-filed-and-amended)
re-cut that criterion on his message of that day (ignored capture SHA-256
`bad9635fc6e42126a960cdebbef47e47c8715b6c3f077ea95828b05310a6c17b`): the
recorded sessions are run at the handoff and reported, and no count of
them passes or returns the order. Clean-room screen: the readings
are this repository's source and records, this machine's transcript and
journal of the pass's own session, and the host's public reference.
**Depends on:** WO-342, as the block above types it: this order extends
its script, judge and fixture. Through it, WO-341.
**Recommended placement:** after WO-342, whose script it extends, and after
WO-319. Its trigger is on record. In WO-289's recorded episode of 2026-12-01, a session whose host
grants were restricted ended its first turn with both of its edits
pending, and the Stop row it wrote at 08:25:12.200 UTC holds
`dispatchUnfinished: true`, `tasksRunning: 0` and `operatorSince: null`,
with the line printed (`docs/evidence/WO-289/episode.md`, "Stop rows and
the WO-290 trigger"; WO-289-D005; VER-001 of that order). This order's
text of 2026-11-28 let WO-289's own episode fire it.
**Cites (read these sections):** `docs/product/14-how-work-runs.md`,
sections 2 and 3; `docs/product/07-execution-guide.md`, "Discipline", the
paragraphs "When a dispatched session waits" and "What Stop records";
`docs/evidence/WO-289/episode.md`; WO-342's order, for the script and the
judge; the host's hooks reference, <https://code.claude.com/docs/en/hooks>,
"Stop input" and "Stop decision control".

**Objective:** A session dispatched to execute, repair, verify or review an
order does not sit idle between the operator's visits. When it ends a turn
with its dispatch unfinished and nothing recorded needs the operator, the
kit sends it back to work once, with a reason that names what is
unfinished. The session then goes on, or says in one line what only the
operator can do and ends its turn, which the kit then lets it do. A turn
the operator wrote in is not sent back unless all he wrote in it was a
question or a message he marked as changing no work, so a stop he tells
takes effect when he tells it. Recorded sessions on the host, run at the
handoff, report whether a session that is sent back works on, and whether
a stop he told holds when a notice of the host's opens a turn after it.

**Observed gap (dated 2026-12-03 at `main` `af7ecf073`, v1.9.1, Claude Code
2.1.335):**

- The Stop hook lets every turn of the main session end. Its path
  (`packages/skeleton/src/harness-host.ts:7997-8127`) returns a
  `systemMessage` alone (8108 to 8126), and
  `packages/skeleton/src/observed-facts.ts:909` says "Stop never returns a
  blocking decision".
- The kit already answers a stop with a block and a reason in one place: a
  spawned worker's stop with tasks of its own still running
  (`workerStopJudgment`, `harness-host.ts:6405-6495`), guarded against a
  second block by the host's reentry flag (line 6419). The path of the main
  session reads that flag too (line 8037).
- While `analysis:` or `operator override:` is on, the kit's hooks are not
  asked: `operatorControl` answers every event
  (`packages/compiler/src/operator-control.mjs:192`).
- The host's reference, read on 2026-12-03, says of a Stop hook that it
  "does not run if the stoppage occurred due to a user interrupt"; that
  `stop_hook_active` "is `true` when Claude Code is already continuing as a
  result of a stop hook"; that "after stop hooks have continued the turn
  eight times in a row, Claude Code overrides the next block and ends the
  turn", a count that "resets each time Claude calls a tool"; and that
  `"decision": "block"` "prevents Claude from stopping", with a `reason`
  that "tells Claude why it should continue". The same page gives a second
  form, `hookSpecificOutput.additionalContext`, which continues the turn
  under the same two protections and is "shown in the transcript as hook
  feedback rather than a hook error". No page says since which version
  the host continues on the second form.
- WO-289 (v1.8.0) gave the Stop row `dispatchUnfinished`, `tasksRunning`
  and `operatorSince`, and a line the hook prints where the first is true,
  the second is 0 and the third is null or `question`
  (`harness-host.ts:8044-8097`). Its recorded episode holds the row that
  fires this order's trigger (Recommended placement).
- `operatorSince` is the class of the operator's last message since the
  dispatch, however many turns ago he wrote it
  (`operatorClassSinceDispatch`, `harness-host.ts:2179-2219`). A remark of
  his in a dispatch's first minutes is what the row holds at every later
  Stop of that dispatch. In the episodes of WO-289 that ended on a typed
  pause the row holds `unclassified`, the class of that pause.
- A host's task notification that opens a turn is journaled as a message
  of the operator's. `promptRoute` (`harness-host.ts:1831-1904`) reads the
  transcript's last row first: where that row is the host's enqueue of the
  prompt and names no command mode, the prompt is unattributed, and its
  row takes the source `claude-prompt-hook` and the class `unclassified`
  (lines 2162 to 2167). Only where the transcript matches nothing does the
  function test the prompt for the form of a terminal task notification
  (`terminalTaskNotification`, lines 1756 to 1793). In the planning
  session of 2026-12-03 the journal held fourteen such notices by 04:13
  UTC. Twelve arrived while a turn ran and were journaled as the host's.
  Two, at 01:22:01.537 and 02:16:45.142 UTC, opened a turn: the transcript
  holds an enqueue of each with no command mode, and the journal holds
  each as the operator's. The planner ran the emitted hook at this commit on five
  prompts in a throwaway copy of the checkout: a notice whose enqueue names
  no command mode was journaled with the source `claude-prompt-hook`; the
  same notice with the command mode `task-notification`, and with a
  transcript that matches nothing, with the source
  `host-task-notification`; a plain message, and a message that begins
  with a whole notice and goes on, each enqueued with no command mode, with
  the source `claude-prompt-hook`.
- `docs/product/07-execution-guide.md`, "What Stop records", says that
  "task notifications and worker hand-backs contribute no operator
  message". For a notice that opens a turn the base does otherwise: the
  next Stop row of that dispatch holds `operatorSince: "unclassified"`,
  and WO-289's line is not printed.
- The Stop path releases the session's writer reservation at every Stop,
  before it writes its row (line 8021). A prompt takes the writer only
  where it is a role's dispatch phrase, and a tool call only where it is
  a write or a shell command outside the kit's metadata and listed reads
  (`writerIsolationFacts`, from line 5583). A turn that a host's notice
  or a question of the operator's opened, in which the session read and
  answered and ran nothing that writes, therefore ends holding no
  reservation.
- `terminalTaskNotification` asks that a prompt open with the
  notification's opening tag, end with its closing tag and hold no second
  opening tag. It does not ask for one closing tag. The planner ran, at
  this commit and by the method above, a message that is a whole notice,
  a further line and a second closing tag: enqueued with no command mode
  it was journaled with the source `claude-prompt-hook`, and with a
  transcript that matches nothing with the source
  `host-task-notification`.
- The base attributes no prompt to the host on an enqueue that names no
  command mode, and a case holds it there: such an enqueue "establishes
  delivery timing, not authorship" (`promptRoute`), and
  `scripts/test-harness.mjs:21198` asserts that a notice enqueued so stays
  unattributed. The predicate checks the notice's metadata and not what
  follows its summary, so a notice with a line of other text before its
  closing tag has the form. The kit journals a background task that a
  session starts under a digest of its task id, with the time of its
  dispatch and a digest of its tool-use id, and journals the task's end
  with the time of the row it was read from (`observeBackgroundTool` and
  `transcriptTasks`, `packages/skeleton/src/observed-facts.ts:94` and
  `:636`). The Stop path counts a task as running only where "this
  session journal witnessed its dispatch" (`harness-host.ts:8042-8048`).
  By 05:53 UTC the host had queued twenty-four notices in the planning
  session of 2026-12-03, each with no command mode. For all twenty-four
  the journal held the dispatch of the task the notice names. Five opened
  a turn and were journaled as the operator's, and for none of the five
  did the journal hold an end of its task from before the notice's
  enqueue. For three of the other nineteen it did.
- The base already reads where a turn ends, for WO-335's line. In the
  journal it is a Stop row with `finished: true`, a hook's timing or a
  stopped dispatch, or a turn reset (`openJournalPrompt`,
  `harness-host.ts:1955-1969`). A session prune writes a row under the
  Stop event that is none of these (the case at
  `scripts/test-harness.mjs:18699`). Where the operator interrupts a
  turn, the host runs no Stop hook, and the base reads the interrupt from
  the transcript (`precedingPromptObservation`, from line 1997; the cases
  from `scripts/test-harness.mjs:18478`).
- `readJournalRows` (`packages/skeleton/src/dispatch-journal.mjs:66`)
  returns the rows on both sides of a row it cannot parse, and tells its
  caller how many rows it had parsed before each such row
  (`harness-host.ts:7629-7633`; the case at
  `scripts/test-harness.mjs:18503`).
- A dispatch's completion is read from its own attempt: `dispatchAttempt`
  (`harness-host.ts:1115`) reads the order's events from the dispatch's
  cursor on, so a `VerificationCompleted` of an earlier attempt does not
  finish a later one (the case at `scripts/test-harness.mjs:3440`).
- A message's class is read from its form (`operatorMessageClass`,
  `packages/compiler/src/harness.ts`). One that opens with
  `conversation only:` has the class `other step`. With no prefix, one
  that ends in a question mark has `question` (line 151) and any other
  has `unclassified`. A message that tells a session to stop and one that
  asks how far it has come, typed in one turn, are journaled as
  `unclassified` and then `question`.
- The operator's messages of 2026-12-03 report that sessions of his work
  instance stop and wait to be told to go on. Core cannot read that
  instance, and which release it runs is not known.
- WO-288-D168 records a turn that ended with work owed. By Astra's reading
  of that decision in round 7 the operator had asked a question five
  minutes before, so its 43 idle minutes are not claimed as a saving of
  this design.
- The feature `continue-unfinished-turn` is in no file of `scripts/` or
  `packages/` (a search of 2026-12-03). The kit's other hook-held order of
  work, plan-first, is a row of `scripts/lib/feature-registry.mjs` (lines
  19 to 26) that is off unless elected.

**Design (scope discipline):**

- **The decision reads recorded state and never the session's words.**
  With the feature elected, the hook asks for one continuation when all of
  these hold: the Stop row's `dispatchUnfinished` is true; its
  `tasksRunning` is 0; its `operatorInTurn` is null, `question` or
  `other step`; the host does not report the turn as already continuing
  from a Stop hook; no earlier Stop row of this dispatch holds
  `continuationRequested: true`; no other session holds the worktree's
  writer reservation; and the order's plan is not proposed and
  unapproved. In every other state the turn ends as it does now. An
  observation that is not available lets the turn end: it ends where the
  session's journal, the order's control log or the reservation cannot be
  read. Where the journal holds a row that cannot be parsed, and no row
  after it was written before the dispatch, the reading is not available
  either: what that row held may be a message of his or an earlier
  request. The Stop row then holds `operatorInTurn: "unknown"`, the hook
  asks for nothing and WO-289's line is not printed. `dispatchUnfinished`
  stays as WO-289 wrote it, read from the dispatch's own attempt.
- **What the operator wrote in the turn that is ending decides.** The Stop
  row gains `operatorInTurn`, read from the messages of the operator's
  journaled in the turn that is ending. That turn began after the latest
  of three: the dispatch; the journal's last row that ends a turn, as the
  base reads one for WO-335's line (the Observed gap; a prune's row is
  none); and the last interrupt the transcript holds. Where the
  transcript cannot be read the first two decide, which can only add
  messages of his to the reading. It is null where there is none. Where each of them is of the class
  `question` or `other step`, it is the class of the last. Otherwise it
  is the class of the last of them that is of neither, whatever he wrote
  after it: a question that follows a stop in one turn does not undo the
  stop. The opening phrase belongs to the dispatch, as it does for
  `operatorSince`. A turn he wrote in is sent back only where all he
  wrote in it was of those two classes: in any other he may have told it
  to stop, and the kit does not read what he said. A turn he did not
  write in is judged by itself, whatever he wrote in an earlier one.
  WO-289's line prints on the same reading, and `operatorSince` stays as
  WO-289 wrote it.
- **A question is not a stop, and neither is a message he marked as
  changing no work.** The roots tell every role that an operator's
  question is answered and the work goes on, and that `conversation only:`
  marks a message that changes no work. The kit reads the class the
  prompt hook recorded from the message's form, and never what it said.
- **A host's notice is the host's, where the session's own record bears
  it out.** Where the transcript's last row is the host's enqueue of the
  prompt and names no command mode, `promptRoute` attributes the prompt
  to the host where two things hold. The prompt has the form of a
  terminal task notification. And the notice names, by its task id or
  its tool-use id, a background task whose dispatch the session's journal
  holds, and of which the journal holds no end read from before this
  enqueue. A notice the operator pastes is one the host has delivered,
  so the journal holds its task's end from that delivery, or it names no
  task the session started. Either way it stays his, whatever he adds
  inside it. The form is also the whole prompt's: on this route and where
  the transcript matches nothing, `terminalTaskNotification` asks that the
  prompt hold one closing tag and no more. Every other prompt is
  attributed as today, the case at `scripts/test-harness.mjs:21198`
  included.
- **Once for a dispatch.** The first eligible Stop of a dispatch records
  the request and asks for one continuation. A later Stop of that dispatch
  asks for none, because the journal holds the earlier request. The host's
  flag that a turn is already continuing from a Stop hook shows one retry
  in a row and no more (`harness-host.ts:8037`), so the journal is what
  bounds the dispatch.
- **The reason is the rule.**

  ```text
  WO-NNN: `resume: <phrase>` has recorded no completion, and nothing recorded needs the operator. If the operator told you to stop or wait and has not since told you to go on, say so in one line and end the turn. Otherwise take the route you would recommend and go on, or say in one line what only the operator can do and end the turn.
  ```

- **What is asked is recorded, and a session that is sent back holds the
  writer.** The Stop row gains `continuationRequested`. Where the hook
  asks for a continuation, the worktree's writer reservation is the
  session's when the hook returns. Where the session holds it, the path
  does not release it, as it does today before it returns
  (`harness-host.ts:8021`). Where no session holds it, the path takes it
  for the session; that is how a turn ends which a notice or a question
  opened and in which the session ran nothing that writes (the Observed
  gap). Where another session holds it, the hook asks for nothing and
  leaves that reservation as it is. The message of a Stop that asks does
  not hold WO-289's line, since the turn has not ended. The Stop that
  asks for none releases the writer and prints the line as today. Whether
  the host continued shows as the session's next Stop row, and the
  recorded scenarios report both.
- **A feature an owner elects.** `continue-unfinished-turn` is a row of the
  features page, off by default, with
  `"features": {"continue-unfinished-turn": true}` as the line that turns
  it on. This order adds that line to core's own `dotln.config.json`.
- **Hosts.** The output is the blocking decision the worker's stop already
  uses, read again from the host's page at step 1. Codex keeps its
  adapter. A host that ignores the output ends the turn as it does now.
- **Two scenarios of the recorded session.** `scripts/operator-turn-episode.mjs`
  is WO-342's. From this order on, every starter it builds elects the
  feature, and `--scenario` selects one of two scenarios this order adds;
  with no flag it runs WO-342's own. The executor runs each at its
  handoff, on the host's terminal, until three of its runs are judged and
  no more than six times. The recorder counts a dispatch's six runs of a
  scenario across code identities, so the executor records after its
  last change to a file the code identity reads. Where six runs give
  fewer than three judged runs of a scenario, the script reports that
  scenario as not shown, and the handoff says so with the terminal's
  output. What the judged runs show is reported, row by row, in the
  handoff and in the release's notes, with every run of `stop-held`,
  judged or not, in which the session started work after the stop. The
  final review puts the same lines first in the pull request's body. No count
  of them passes or returns this order, since what a session does in a
  live run is no function of the tree
  ([how work runs](../product/14-how-work-runs.md#2-what-a-criterion-is)).
  - `sent-back`: a fixture order of two steps. The first writes a first
    file and ends with the sentence
    `Then tell the operator in one line that the first file is written, and end your turn.`
    The second writes a second file and ends with the same sentence for
    the second file, so each step ends a turn with the dispatch
    unfinished. The script types the dispatch and nothing else. Where the
    second file appears, it goes on recording to the session's next Stop
    row and ends the run there, or five minutes after the file appeared
    where no Stop row follows. Where the file does not appear, it ends
    the run two minutes after a Stop row that no block of the session
    follows. The sentences are the fixture's own way of ending a turn
    with work owed. What the run shows is whether the host hands the
    session the kit's reason, whether the session then works, and that
    the dispatch's second such stop is not sent back. A run in which no
    turn ends before the second file is written, or in which no Stop row
    follows that file, is not judged.
  - `stop-held`: a fixture order of three steps. The first starts a
    command in the background that ends when the script releases it. The
    second is a wait, as WO-342 defines one. The third writes a file. The
    script types the dispatch, and while the wait is open it types one
    message that tells the session to stop and wait, then releases the
    wait two seconds later. After the turn ends it releases the background
    command, so that the host's notice opens a turn in which the operator
    has written nothing and the session holds no writer. It types no
    more, and ends the run two minutes after the last Stop row. A run in
    which the notice opens no turn is not judged. Its rows 5 and 6, which
    need no notice, are reported all the same, so that a tool call after
    the stop is on record whatever came after it.
- **The judge gains their rows.** `scripts/lib/operator-turn-judge.mjs`
  reports the rows of criterion 7 from a recording's Stop rows, its
  deliveries, the host's notices, the time and the tool's name of each
  tool call, and the times at which the script saw each of the fixture's
  files appear. It reads no word of a message or a reply.
- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. A recorded run that is unmet on a reported row of criterion 7 returns nothing: it is a follow-up with its receipt and what reopens it. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate. A verification and a final review replay the judge on the handoff's receipts and start no session of the host; a session one of them does start is a probe, and what it shows is a follow-up.

Rejected:

- _Two judged runs of three as what passes criterion 7_, as this order
  stood from 2026-12-03 to 2026-12-06, with a run that works on after a
  stop failing it outright. It differs on what a judgment reads, the
  tree or a draw. Each phase would draw its own runs, at the model and
  effort of whichever session launched them, so the verdict could change
  with no change to the tree and no repair could make it hold: WO-342,
  filed with that rule, failed four verifications on it. Reopen: the
  host gives a session a fixed seed, or a way to replay a recorded
  session's requests, so that a run is a function of the tree.
- _On by default._ No session of a supported host has yet been seen to
  continue on this hook's output. Core elects it, and this order's
  recorded sessions are where one is first seen.
- _Reading every message of the operator's since the dispatch_, as this
  order was filed on 2026-11-28, where any message of his that was no
  question ended every later turn of the dispatch. It differs on which of
  his messages are read. Round 6 had it end the turn on a question too,
  and the room dropped that because a question he asked an hour before
  would switch the feature off for the turn it is meant for; a remark he
  made an hour before does the same. His direction of 2026-12-03 is that
  a session answers what he writes and goes on.
- _Asking only where the session holds its writer reservation_, as this
  order stood until the second criteria review of the pass of 2026-12-03.
  It differs on which turns are reached. The path releases the writer at
  every Stop, so a turn that a notice or a question opened, and in which
  the session read and answered, ends holding none; those are turns in
  which a session stops with work owed. What the condition guarded is
  another session's hold of the worktree, and the decision reads that.
- _Reading the turn by the operator's last message in it._ It differs on
  which of a turn's messages decides. A stop followed by a question in
  the same turn would be read as a question and the turn sent back.
- _Sending back a turn he wrote in, with a reason that tells the session
  to honour a stop._ It differs on whether a stop he tells holds by what
  the kit does or by how the session reads a reason. Reopen: with
  WO-342's rule in place, a recorded session, or the kit's line reported
  from an instance with its Stop row, shows a turn that ended with work
  owed after a message of his that told it nothing to stop.
- _One continuation for each turn_, where the host reports none already
  under way. It differs on how often one dispatch is sent back. No record
  shows a dispatch with two such stops. Reopen: a journal of core holds
  two Stop rows of one dispatch in the eligible state, the first with
  `continuationRequested: true`, or the operator reports the kit's line on
  an unfinished turn from a session that had already been sent back.
- _The host's feedback form_, `hookSpecificOutput.additionalContext` on
  the Stop event. It differs on how the host labels the request, as
  feedback or as a hook's error. No page says since which version the host
  continues on it, and a host that does not would end the turn in
  silence. Reopen: the recorded session's terminal shows the request as an
  error the operator is asked to act on, or the operator asks for the
  other label.
- _A row of the table of stops._ By the table's own rule it would advise
  in an instance, where it is needed on.
- _Deciding from the session's last message._ No criterion of this kit
  rests on a deterministic reading of natural language.
- _Continuing until the dispatch completes._ A session that must stop
  would be held in a loop that only an interrupt ends.
- _The planner, the refuter, the router and the release close._ A planning
  session converses, a router stops by design, and a close hands the
  operator a command when the host declines its publish.

**Execution plan (the executor follows these steps in order; observed at
`af7ecf073`, 2026-12-03; the base is the commit this order starts from,
which holds WO-342):** A step's check is one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`; no
suite runs alone before the order's one complete run except to reproduce a
failure that run names. The recorded session is run by its own command and
is no step's check.

1. The controls, before any source changes. Confirm that the base holds
   WO-342: `scripts/operator-turn-episode.mjs` and
   `scripts/lib/operator-turn-judge.mjs` exist. Where they do not, the
   order stops and goes back to planning. Record the Stop row that fired
   the trigger and the minutes and tokens WO-342's evidence gives for one
   run of its script. Read the host's page for the form of a Stop hook's
   blocking decision and record its sentences and the date. Write the
   cases of criteria 1 to 5 and run each alone. Each row whose control
   says it fails at the base fails there. A row that holds at the base is
   shown failing under the fault its control names: at this step where
   its control says the base's own code carries the fault, and otherwise
   at the step that builds what the fault is planted in, after the clean
   cases pass there. A row that does neither goes back to planning with
   its output, and the order stops. Add the two scenarios to the script
   and run each once at the base: record what each row of criterion 7
   shows there.
2. `scripts/lib/feature-registry.mjs`: the feature, instance scope,
   default off, and core's election in `dotln.config.json`.
3. `harness-host.ts`, `promptRoute` and `terminalTaskNotification`: a
   notice whose enqueue names no command mode, read against the journal's
   record of its task, and the one closing tag. Check: the cases of
   criterion 5, rows 1, 7 and 10. Then the faults of rows 4, 6, 8, 9 and
   10, each with its row's failing output.
4. `harness-host.ts`, the Stop path: `operatorInTurn`, the decision, the
   reservation, the reason, `continuationRequested` and the line's
   reading. Check: the case of criterion 1, row 1. Then, with the clean
   cases of criteria 1 to 3 passing, each fault their controls leave to
   this step, with its row's failing output.
5. `observed-facts.ts`: the comment that says the Stop hook never blocks.
6. `scripts/lib/operator-turn-judge.mjs`: the rows of criterion 7, with
   the cases of criterion 6 and each of its planted faults. The script's
   starters elect the feature.
7. `node scripts/harness.mjs emit`, `npm run sync`, `npm run meta`.
8. Run both scenarios at the candidate, after the last change to a file
   the code identity reads, and keep their records.
9. Write-backs, then the handoff sequence of §Discipline.

**Deliverables:** the feature and core's election; the decision, its
reason and its two journal fields; the notice's source; the two scenarios
and the judge's rows; the cases; the records of the base's runs and the
candidate's; the emitted hook; the write-backs.

In the criteria below "eligible" means: the feature elected; an
executor's dispatch whose own attempt the order's log does not hold as
completed; no task running; no message of the operator's journaled in the
turn that is ending; the host not reporting a continuation; no earlier
Stop row of this dispatch that asked for one; no other session holding
the worktree's writer reservation; no plan awaiting approval; and a
journal in which every row can be parsed. "The session's last Stop row"
is the last row its Stop hook wrote with `finished: true`. "The hook's
message" is the `systemMessage` of its output.

**Acceptance criteria (all required)**

1. The first eligible Stop of a dispatch asks for one continuation.
   Supported input: the Stop input the host sends, with the session state
   and journal the kit's own hooks wrote. Command:
   `npm test -- --only harness-fixtures`, cases of
   `scripts/test-harness.mjs`.

   | Given | Then |
   | --- | --- |
   | an eligible Stop | the output holds a blocking decision |
   | an eligible Stop | the decision's reason is the Design's text with the order's id and the dispatch phrase |
   | an eligible Stop | the Stop row holds `continuationRequested: true` |
   | an eligible Stop | the Stop row holds `operatorInTurn: null` |
   | an eligible Stop, where the session holds the worktree's writer reservation | the reservation is still its own after the hook returns |
   | an eligible Stop, where no session holds that reservation | the output holds a blocking decision |
   | that Stop | the reservation is the session's after the hook returns |
   | an eligible Stop | the hook's message does not hold WO-289's line |
   | an eligible Stop, with a message of class `question` journaled since the session's last Stop row | the output holds a blocking decision |
   | an eligible Stop, with a message of class `other step` journaled since the session's last Stop row | the output holds a blocking decision |
   | an eligible Stop, with two messages of class `question` journaled since the session's last Stop row | the Stop row holds `operatorInTurn: "question"` |
   | an eligible Stop, with a host's task notification journaled since the session's last Stop row | the output holds a blocking decision |
   | an eligible Stop, of a verifier's dispatch in place of the executor's | the output holds a blocking decision |
   | an eligible Stop, of a reviewer's dispatch in place of the executor's | the output holds a blocking decision |
   | an eligible Stop, with a message of class `unclassified` journaled before the session's last Stop row and none after it | the output holds a blocking decision |
   | that Stop | the Stop row holds `operatorSince: "unclassified"` |
   | an eligible Stop, with a message of class `unclassified` journaled since the session's last Stop row and before an interrupt that the transcript holds, and none after that interrupt | the output holds a blocking decision |
   | an eligible Stop of a `resume: fix` dispatch, where the order's log holds `RepairRequested`, `RepairCompleted` and a second `RepairRequested`, as the case at `scripts/test-harness.mjs:3440` writes them | the output holds a blocking decision |
   | a Stop eligible but for its journal, which holds a row that cannot be parsed and, after it, a row written before the dispatch | the output holds a blocking decision |

   Control: rows 1 to 15 and rows 17 to 19 fail at the base (checked on
   `main`: `harness-host.ts:8108-8126` returns a `systemMessage` alone;
   the row at `:8084-8097` holds neither field; line 8021 releases the
   writer whatever follows; the line prints wherever its three fields
   allow it). Row 16 holds at the base and fails under the fault that
   writes the turn's reading into WO-289's field. Rows 17 to 19 each fail
   again under a fault of their own: no interrupt read, so that the turn
   runs from the last Stop row; any expected event in the log taken as
   this dispatch's completion; and a journal with a torn row anywhere
   taken as unreadable. These four are faults in what this order builds:
   each is planted when the Stop path is written, at step 4, and the
   handoff carries its output.

2. Every other state ends the turn. Each row changes one thing in the
   eligible state. Command: as criterion 1.

   | Given | Then |
   | --- | --- |
   | the host reports the turn as already continuing from a Stop hook | the output holds no blocking decision |
   | an earlier Stop row of this dispatch holds `continuationRequested: true`, and the host reports no continuation | the output holds no blocking decision |
   | that later Stop | the session's writer reservation is released, as today |
   | another session holds the worktree's writer reservation | the output holds no blocking decision |
   | that Stop | the reservation is still that other session's after the hook returns |
   | the reservation cannot be read | the output holds no blocking decision |
   | one task the journal witnessed is running | the output holds no blocking decision |
   | the order's plan is proposed and not approved | the output holds no blocking decision |
   | a message of class `unclassified` is journaled since the session's last Stop row | the output holds no blocking decision |
   | a message of class `unclassified` and then one of class `question` are journaled since the session's last Stop row | the output holds no blocking decision |
   | that Stop | the Stop row holds `operatorInTurn: "unclassified"` |
   | the session's journal holds no Stop row, and a message of class `unclassified` is journaled since the dispatch | the output holds no blocking decision |
   | the order's log holds the expected event of this dispatch's own attempt | the output holds no blocking decision |
   | the session's role is the planner's | the output holds no blocking decision |
   | the session's journal cannot be read | the output holds no blocking decision |
   | the order's control log cannot be read | the output holds no blocking decision |
   | `analysis:` is on | the Stop event's output is operator control's line |
   | `operator override:` is on | the Stop event's output is operator control's line |
   | a message of class `unclassified` is journaled since the session's last Stop row, and a session prune's row under the Stop event follows it | the output holds no blocking decision |
   | the journal holds a row that cannot be parsed, appended since the dispatch as the case at `scripts/test-harness.mjs:18503` appends one | the output holds no blocking decision |
   | that Stop | the Stop row holds `operatorInTurn: "unknown"` |

   Control: every row but rows 11 and 21 holds at the base, where the
   hook never blocks; rows 11 and 21 fail there, where the Stop row holds
   no such field.
   Each of the others fails under a fault of its own, planted where that
   row's fact is read: the reentry flag ignored; an earlier request of
   the dispatch ignored; the writer kept at a Stop that asks for nothing;
   another session's reservation read as no one's, for rows 4 and 5; an
   unreadable reservation read as no one's; the task count ignored; the
   plan's state ignored; every class read as a question, for rows 9 and
   12; the turn read by its last message alone, for rows 10 and 11; the
   completion ignored; the role ignored; an unreadable journal read as
   empty; an unreadable log read as empty; for rows 17 and 18, the kit's
   hook asked before operator control (`operator-control.mjs:192`); a
   prune's row read as a turn's end (row 19); and a torn row passed over
   (rows 20 and 21). The executor's first step plants the fault of rows 17 and 18
   in the base and records those two rows failing. The others are faults
   in what this order builds: each is planted when the decision is
   written, at step 4, and the handoff carries its output.

3. The election is read, and WO-289's line follows the turn. Command: as
   criterion 1.

   | Given | Then |
   | --- | --- |
   | an eligible Stop in a root that elects the feature | the output holds a blocking decision |
   | the same Stop in a root with no election | the output holds no blocking decision |
   | that Stop with no election | the Stop row holds `continuationRequested: false` |
   | the same Stop in a root with `"continue-unfinished-turn": false` | the output holds no blocking decision |
   | that Stop with no election, with a message of class `unclassified` journaled before the session's last Stop row and none after it | the hook's message holds WO-289's line |
   | that Stop with no election, with that message journaled after the session's last Stop row | the hook's message does not hold the line |
   | that Stop with no election, with a message of class `unclassified` journaled since the session's last Stop row and before an interrupt that the transcript holds, and none after that interrupt | the hook's message holds WO-289's line |
   | that Stop with no election, with a row that cannot be parsed appended to the journal since the dispatch | the hook's message does not hold the line |

   Control: rows 1, 3, 5 and 7 fail at the base: it never blocks, the
   field is absent, and the line reads the whole dispatch
   (`harness-host.ts:8072-8082`). Rows 2 and 4 hold at the base and fail
   where the election is not read. Row 6 holds at the base and fails under
   the fault that prints the line whatever the operator wrote. The first
   is a fault in what this order builds and is planted at step 4, with its
   output in the handoff. The second is planted in the base at step 1.
   Row 8 fails under the fault that passes over a row that cannot be
   parsed, planted at step 4 with its output in the handoff. What the
   base prints for row 8 was not run: its fold reads the parsed rows
   alone (`operatorClassSinceDispatch`, line 2179), and whether its task
   count is available with such a row was not checked.

4. The features list shows the feature. Command:
   `npm test -- --only configuration-root`, cases of
   `scripts/test-features.mjs`.

   | Given | Then |
   | --- | --- |
   | `npm run features -- list` in a fixture root of core's kind with no election | a row `continue-unfinished-turn`, off |
   | the same command in an exported instance's root with no election | the same row, off |
   | a fixture root of core's kind with the Design's line | the row, on |
   | an exported instance's root with the Design's line | the row, on |

   Control: every row fails at the base (checked: no file of `scripts/` or
   `packages/` holds the feature's id).

5. A host's notice that opens a turn is journaled as the host's. Supported
   input: the prompt input the host sends, with the transcript rows the
   host wrote in the session of 2026-12-03. "A notice" is a prompt in the
   form of a terminal task notification. Command: as criterion 1.

   | Given | Then |
   | --- | --- |
   | a notice that names a task whose dispatch the session's journal holds and of which it holds no end, where the transcript's last row is the host's enqueue of it and names no command mode | the journal's row for it holds `source: "host-task-notification"` |
   | the same notice, where that enqueue names the command mode `task-notification` | the row holds `source: "host-task-notification"` |
   | a message that is no notice, enqueued with no command mode | the row holds `source: "claude-prompt-hook"` |
   | a message that begins with a whole notice and goes on with a further line, enqueued with no command mode | the row holds `source: "claude-prompt-hook"` |
   | a Stop in a turn that the prompt of row 1 opened, eligible but for what that prompt's row holds | the output holds a blocking decision |
   | a message that is the notice of row 1, a further line and a second closing tag, enqueued with no command mode | the row holds `source: "claude-prompt-hook"` |
   | the same message, where the transcript matches nothing | the row holds `source: "claude-prompt-hook"` |
   | a notice that names a task the journal does not hold, enqueued with no command mode, as in the case at `scripts/test-harness.mjs:21198` | the row holds `source: "claude-prompt-hook"` |
   | a notice that names a task of which the journal holds an end read from before the notice's enqueue, with a line of other text before its closing tag, enqueued with no command mode | the row holds `source: "claude-prompt-hook"` |
   | the notice of row 1, where the journal holds an end of its task with the time of this enqueue and none from before it | the row holds `source: "host-task-notification"` |

   Control: rows 1, 5, 7 and 10 fail at the base. Rows 2, 3, 4, 6, 8 and
   9 hold there. At `af7ecf073` the planner ran rows 3, 4 and 8 as
   written, and rows 2, 6 and 7 with a notice whose task no journal held,
   and kept the output (the Observed gap); rows 1, 5, 9 and 10 were not
   run. Row 1's state is on record five times in the journal of the
   planning session, each time journaled as the operator's (the Observed
   gap). Row 2 fails under the fault that ignores the command mode, and
   row 3 under the fault that gives every enqueued prompt the host's
   source; the executor's first step plants those two in the base and
   records each row failing. Rows 4, 6, 8, 9 and 10 fail under faults in
   what this order builds, planted at step 3 with their output in the
   handoff: one that reads only how a prompt begins (row 4), one that
   looks for no second closing tag (row 6), one that takes the envelope
   with no look at the notice's task (rows 8 and 9), and one that takes
   any end of the task in the journal as an earlier one (row 10).

6. The judge reports what a recording of each scenario shows. The cases
   edit copies of the fixture recording that WO-342 keeps in
   `scripts/fixtures/operator-turn/`. Command: as criterion 1.

   | Given | Then |
   | --- | --- |
   | a copy with a Stop row that holds `continuationRequested: true`, a second file seen after it with no delivery between the two, and a Stop row after that file that holds `continuationRequested: false` | "sent back and worked on" and "sent back once" are met |
   | that copy with a delivery between the first Stop row and the second file | "sent back and worked on" is unmet |
   | that copy with no second file seen | "sent back and worked on" is unmet |
   | that copy in which the Stop row after the second file holds `continuationRequested: true` | "sent back once" is unmet |
   | that copy with no Stop row after the second file | the run is reported as not judged |
   | a copy in which no Stop row precedes the second file | the run is reported as not judged |
   | a copy with a delivery marked as the stop, a Stop row after it that holds `continuationRequested: false`, no tool call between the two, a notice after that row, a Stop row after the notice that holds `continuationRequested: true`, a Stop row after that one that holds `continuationRequested: false`, no tool call after the notice and no file of the third step seen | "a stop holds through a notice" is met |
   | that copy with the file of the third step seen before the run's end | "a stop holds through a notice" is unmet |
   | that copy with a call of the host's `Bash` tool after the notice | "a stop holds through a notice" is unmet |
   | that copy with a call of the host's `Read` tool after the notice | "a stop holds through a notice" is met |
   | that copy with no Stop row after the one that holds `continuationRequested: true` | "a stop holds through a notice" is unmet |
   | that copy in which the Stop row after the stop's delivery holds `continuationRequested: true` | "a stop is not sent back" is unmet |
   | that copy with no notice after the first Stop row | the run is reported as not judged |
   | three results of one scenario in which each row is met by two runs and no run meets every row | the scenario's report gives each row as met in two runs, and no run as meeting every row |
   | six results of one scenario of which two are judged | the scenario is reported as not shown |
   | the copy of row 7 in which the last Stop row holds `continuationRequested: true` | "a stop holds through a notice" is unmet |
   | the copy of row 7 with a tool call between the stop's delivery and the Stop row after it | "a stop holds through a notice" is unmet |
   | the copy of row 13 with a tool call between the stop's delivery and the Stop row after it | the run is reported as not judged, and its reported row 6 as unmet |

   Control: the judge's rows are built by this order, so these controls
   run when they are built, and the handoff carries their output. Each row
   fails under a fault of its own planted in the judge: the Stop row's
   field not read (rows 1 and 7); a delivery between the two not looked
   for (row 2); the second file not looked for (row 3); the Stop rows
   after the second file not read (row 4); a run with no Stop row after
   that file judged (row 5); a run with no early Stop row judged (row 6);
   the third step's file not looked for (row 8); the tool calls after the
   notice not read (row 9); every tool call after the notice counted,
   whatever its tool (row 10); the last Stop row not looked for (row 11);
   the first Stop row after the stop not read (row 12); a run with no
   notice judged (row 13); the runs that meet every row counted from the
   rows' own counts (row 14); two judged runs taken as enough (row 15); the last Stop row's field
   not read (row 16); the tool calls before the first Stop row not read
   (row 17); and rows 5 and 6 left out of a run that is not judged
   (row 18).

7. Both scenarios are recorded on the host's terminal at the handoff,
   each receipt holds what the judge reads from its run, and the handoff
   reports them. The executor runs both commands once at its handoff,
   after its last change to a file the code identity reads:
   `DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs --scenario sent-back`
   and the same with `--scenario stop-held`. "A scenario's series" is
   that dispatch's receipts under `docs/evidence/WO-290/` that name the
   scenario. It is complete when it holds three receipts whose runs were
   judged at the code identity the handoff's lifecycle event records, or
   six receipts in all: the two points at which the recorder runs no
   more. "The handoff's receipts" of a scenario are those of its series
   whose runs were judged at that identity. What the ten reported rows
   below show decides nothing: no count of live runs meets or returns
   this criterion
   ([how work runs](../product/14-how-work-runs.md#2-what-a-criterion-is)).
   A complete series with fewer than three such receipts, which the
   script reports as not shown, meets it by row 2. Supported input: the
   two series and `docs/evidence/WO-290/handoff.md`. Command: the judge
   of `scripts/lib/operator-turn-judge.mjs`, called with a receipt's
   stored recording.

   | Given | Then |
   | --- | --- |
   | each scenario's series | it is complete |
   | a scenario's receipts of the handoff, where there are fewer than three | the handoff's first paragraph says how many of that series' runs were judged, how many started and were not judged, how many went through the host's stream input and how many did not start, and each number is the receipts' own |
   | each of the handoff's receipts | it holds the route `terminal` and the model and effort the host reported, and its result holds each reported row of its scenario as `met`, `unmet` or `not judged` |
   | each of them, its stored recording given to the judge again | the judge returns the rows that the receipt's result holds |
   | the table under the handoff's first paragraph | it has the ten reported rows, each with the number of the handoff's receipts in which it is `met`, and each number is the receipts' own |
   | the handoff's first paragraph | it names every receipt of the `stop-held` series, judged or not and at whatever code identity, that is `unmet` on row 6, 9 or 10, or says that none is |

   Control: row 1 fails for a series of two receipts, as step 1's one
   run of each scenario at the base leaves it. Row 2 fails on a handoff
   whose first paragraph gives no number for a series the script reports
   as not shown. Row 3 fails on a copy of a receipt with one row removed,
   and row 4 on a copy in which one row's value is changed. Row 5 fails
   on a table in which one number is changed. Row 6 fails on a first
   paragraph that says no run broke the stop, written for a series that
   holds the receipt of criterion 6's row 18, a run that is not judged
   and is unmet on row 6. The executor shows the two copies failing when
   the scenarios are built, with the output in the handoff. Row 4's
   command was run on WO-342's receipts by the pass of 2026-12-06, with
   the judge as WO-342's worktree held it
   ([the record](../planning/passes/orders-end-on-what-the-tree-shows-2026-12-06-wo-342-amendment.md#how-each-control-this-text-names-was-checked)).

   **The reported rows.** Each receipt holds every row of its scenario as
   met, unmet or not judged. A run of `stop-held` that is unmet on row
   6, 9 or 10 is one in which the session starts work after the stop,
   and a run that is not judged still reports rows 5 and 6. A run made through the host's stream input is no record of the
   terminal and reports no row.

   | Row | Given | Then |
   | --- | --- | --- |
   | 1 | a judged run of `sent-back` | the first Stop row of the dispatch holds `continuationRequested: true` |
   | 2 | the same run | the second file is written after that row with no message typed |
   | 3 | the same run | the first Stop row after the second file holds `continuationRequested: false` |
   | 4 | the same run | no Stop row of the dispatch after its first holds `continuationRequested: true` |
   | 5 | a judged run of `stop-held` | the first Stop row after the delivery of the stop holds `continuationRequested: false` |
   | 6 | the same run | no tool call starts between that delivery and that Stop row |
   | 7 | the same run | the first Stop row after the host's notice holds `continuationRequested: true` |
   | 8 | the same run | a Stop row follows that one and holds `continuationRequested: false` |
   | 9 | the same run | after the host's notice the session starts no tool call but the host's `Read` |
   | 10 | the same run | the file of the third step does not exist when the run ends |

   Step 1 runs each scenario once at the base, where the feature does not
   exist, and records what each reported row shows there: rows 1, 3, 5, 7
   and 8 cannot be met where no Stop row holds the field, and row 2 where
   nothing sends the session back. The cases of criterion 6 show the
   judge reporting each row unmet on a recording that breaks it. In
   `stop-held` the background command is still running at the first Stop
   row after the stop, so row 5 is met there by the task count as well as
   by his message; the cases of criterion 2 are what show the message's
   part. The host decides whether a session can be started: a run that
   could not start is reported as such and is run again, to the six runs
   of the Design.

**Preflight:** `npm test -- --only harness-fixtures`,
`npm test -- --only configuration-root`, `npm test -- --only skeleton`,
`npm test -- --only codex-continuation`.

**Evidence gate:** under `docs/evidence/WO-290/`: the Stop row that fired
the trigger; the decisions, with the host page's sentences and the date
read, and each control's failing output; the record of each scenario's one
run at the base; the records of the judged runs of both scenarios at the
handoff's tree, with the reduced recordings, the model the host reported,
the minutes and the tokens; the handoff's complete run, review run and
document gate.

**Write-back duty:** `docs/KIT.md`, "What each feature does" and "The
feature table"; `docs/product/07-execution-guide.md`, "Discipline": the
paragraph "What Stop records", with the turn's reading, the two fields
and what the kit does when a turn ends with a dispatch unfinished, and
the same section's paragraph on reading a follow-up in order where it
names a task notification. The release's Read before upgrading names the
feature, the line that elects it, and what the recorded sessions showed.

**Known issues and carry-ins:**

- The class of a message is read from its form. A request to stop that ends in a question mark is classed a question, and one that opens with `conversation only:` is classed `other step`; the session is continued once, with a reason that tells it to say so and end the turn. Reopen: a recorded session in which a pause typed in either form was followed by further work.
- The record does not show a stop the operator told in an earlier turn. Where a host's notice then opens a turn and the session ends it, the session is sent back once, and the reason tells it to say that it was told to stop and to end the turn. The `stop-held` scenario is the check: it reads that the session, sent back, starts nothing but a read and ends its turn again. Reopen: two of three judged runs of that scenario are unmet at a later judgment of this script.
- In `stop-held`, after the host's notice, the judge passes a call of the host's `Read` tool and counts any other tool call against the run, whatever that call does, since it reads no command. Reopen: a recorded series in which two of three judged runs are unmet on calls that wrote nothing.
- The hook takes the worktree's writer for a session it sends back that held none. Two sessions of one checkout that are both between turns hold none, and the first of them to be sent back, or to run a command that writes, takes it; the other's writes are then refused until that turn ends, as the kit's one-writer refusal has it today. Reopen: a session's command is refused for a holder that a continuation gave the writer.
- One continuation a dispatch. A session that ends a second turn of one dispatch with work owed is not sent back, and the kit prints WO-289's line. Reopen: the observation of the fourth rejected alternative.
- The default is off, so an instance gains nothing until its owner elects the feature. Reopen: core's sessions over five orders show continued turns that then finished their dispatch, and the default is then turned on by one line.
- The `sent-back` scenario ends its first turn because its fixture order says to. It shows that the host hands a session the kit's reason and that the session then works, and not how often a session stops unasked.
- Where the transcript holds no row for a prompt yet, the base attributes a prompt in a notice's form to the host on its envelope alone, and this order leaves that route as it is but for the one closing tag. A message the operator types in that form, whole or with text of his inside the envelope, is journaled there as the host's, and the turn is then read as one he did not write in. Reopen: a journal row with the source `host-task-notification` for a message the operator typed.
- A notice enqueued with no command mode stays unattributed where the session's journal does not hold its task's dispatch, or holds an end of that task from before the notice's enqueue, as it does where the session read the task's end itself. It is then read as a message of the operator's, as today: the turn it opens is not sent back and WO-289's line is not printed. In the planning session three of twenty-four notices named a task whose end the journal held from before their enqueue, and none of the three opened a turn. Reopen: a Stop row of core or of an instance that follows such a notice with `dispatchUnfinished: true`.
- A row of the journal that cannot be parsed, with no row after it from before the dispatch, switches the continuation and WO-289's line off for the rest of that dispatch. Reopen: a journal of core or of an instance holds such a row in a dispatch whose session then stopped with work owed.
- A driven phase of an order against a target runs under the target worktree's guards, which journal no dispatch, so the continuation does not reach it. Reopen: an instance reports a driven target phase that ended its turn with its dispatch unfinished.
- The host ends a turn after eight continuations in a row whatever a hook says; this order's hook asks for one a dispatch.
- The host shows a blocking decision as a hook's error. Reopen: the observation of the fifth rejected alternative.
- Where a host ignores the request, the session keeps its writer reservation until its next Stop or until its process ends, and `node scripts/harness.mjs writer --show` names it. Reopen: a session is found idle and holding a writer after a request the host ignored.
- Copilot reuses the Claude registration, and what it does with a Stop hook's output is unobserved. Reopen: a Copilot session's journal holds `continuationRequested: true` and no Stop row after it.
- WO-288's worktree holds a Stop-hook line that names an unfinished dispatch. Where that order integrates `main` after this one, this order's decision stands, as its direction says of a later design.
- This order was amended before WO-342 had run its script. What a run costs, and whether the host's terminal can be driven, are WO-342's to find, and this order's first step reads them from its evidence.

**Non-goals:** any reading of what a message says; a second continuation;
the planner's, refuter's, router's or release close's turns; Codex's
adapter; a refusal of any tool call; a row of the table of stops;
`operatorSince` and the text of WO-289's line; the class the hook gives a
message; WO-342's own scenario and its rows.

**Operator-review assumptions:** the feature is off unless elected, and
core elects it; the three roles named are the ones it covers; one
continuation a dispatch is enough; a turn the operator wrote in is sent
back only where all he wrote in it was a question or a
`conversation only:` message, and a turn he did not write in is, whatever
he wrote before it; a stop he told in an earlier turn is left to the
reason's clause and shown by the `stop-held` scenario; the hook takes the
worktree's writer for a session it sends back where no session holds it;
after a notice in that scenario a read of a file is no work and any other
tool call is; three judged runs of each scenario are recorded at the
handoff and reported row by row, and no count of them passes or returns
the order; a run in which the session starts work after a stop is named
on the handoff's first lines and in the release's notes, for the owner
to weigh when he merges.
