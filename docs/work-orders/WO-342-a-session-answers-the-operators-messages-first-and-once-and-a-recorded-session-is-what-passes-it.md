# WO-342 — A session answers the operator's messages first and once, and a recorded session is what passes it (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. Every role's instructions change: the
author's rule that answered a message only where it ended in a question
mark leaves, one rule on every message of the operator's takes its place,
and the author's rule on a blocked turn gains one clause. The prompt hook's
context changes on a message that arrives with no turn end recorded before
it. One command is added that an order's phases run on purpose and that
spends a real session's tokens. No stop is added: nothing denies a tool
call, fails a check an instance runs or declines a command's job. Assigned
at activation.
**Cost:** Removal line: removes one sentence from every role
(`question-pathways`), the question text from the prompt hook, and the
facts block from a message that arrives with no turn end recorded before
it. In the recorded session each of 42 such messages carried 593 to 1,092
characters of context, 28,733 in all. Adds one rule in the removed one's
place, one clause, one line of context under WO-335's condition, one script
with its judge, one reduced recording as a fixture and about 30 cases. A
run of the recorded session is three sessions of the host on a disposable
starter; their minutes and tokens are unknown until step 1 runs them, and
step 1 records both so that the planning screen can state them.
`packages/skeleton/src/loadouts/contributor.ts`,
`packages/skeleton/src/harness-host.ts` and `packages/compiler/src/harness.ts`
are registered evidence sources: the editions they stale are re-minted with
`npm run sync`. No file of `FEEDBACK_SOURCE_PATHS` is edited. One complete
review run at handoff.
**Nomination provenance:** the operator's messages of 2026-12-03 to the
planning session (ignored capture SHA-256
`d232b60f8bddbd860afb152f2455d7860dad24c4bf420ad71743d4573a0e927c`), read
with the audit he ordered that night from a GPT-6.2 Astra worker (kept in
the ignored planning lane, SHA-256
`adb3eeb69e7414a74dcdca726bbe708174fb0e7c380a94e60d6123dd41078054`). He
asked to be answered without typing a prefix, where he can see it, once
for what he writes together, by a session that neither waits to be told to
go on nor works on past him; and he asked why the kit's tests show
everything except how a session behaves
([the pass](../planning/passes/standard-pass-2026-12-03.md#what-is-filed-and-why-three-orders)).
Clean-room screen: the readings are this repository's source, this
machine's transcripts and journals of DotLn's own checkouts, and the host's
public reference.
**Depends on:** WO-341, which changes the same function of the prompt hook
and takes the facts' read out of a message's way.
**Recommended placement:** second, directly after WO-341. WO-290, on its
trigger, reads the class the hook journals for a message; this order
leaves that class and the journal row as they are.
**Cites (read these sections):** `docs/product/14-how-work-runs.md`,
sections 2 and 3; `docs/product/07-execution-guide.md`, "Discipline";
`docs/evidence/WO-289/episode.md` and `docs/evidence/WO-335/episode.md`,
for how a starter was driven before;
[the recording](../planning/passes/standard-pass-2026-12-03-recording.json);
the host's hooks reference, <https://code.claude.com/docs/en/hooks>,
"UserPromptSubmit" and "MessageDisplay".

**Objective:** An operator who writes to a working session is answered:
first, once for everything he wrote together, in the session's own words
where he can see them. The session then goes on with its work without
being told to, and stops when he says stop. A recorded session on the
host's own terminal shows all of it, and a later order that changes any of
it names that recording as a criterion.

**Observed gap (dated 2026-12-03 at `main` `af7ecf073`, v1.9.1, Claude Code
2.1.335):**

- **What sessions do after a message reaches them.** In the 174
  transcripts that this machine's DotLn checkouts wrote in the last thirty
  days, the host delivered the operator's queued messages to a running
  turn 449 times, 633 messages in all. The session's next output was words
  to him in 103 of them and a tool call in 341; in 5 he wrote again before
  either. After those 341, words came later in the same turn in 186: after
  a median of five tool calls, and no sooner than a median of 1 min 39 s
  after the delivery, more than five minutes in 23 and more than a quarter
  of an hour in 4. In the other 155 he had written again before the
  session wrote anything. Where words came first and the model request is
  on record, in 74, they came a median of 15 s after that request, within
  a minute in 67 and after 2 min 58 s at the longest.
- **The session of 2026-12-03**
  ([the recording](../planning/passes/standard-pass-2026-12-03-recording.json)).
  Its transcript holds 44 messages of the operator's between 00:57:03 and
  01:10:07 UTC; one of them holds the text of three sent two minutes
  earlier, and the record does not say whether he sent it again. The
  session's first words after the first of the 44 were written at
  01:12:25, 15 min 22 s after he typed it. Between 00:58:19 and 01:12:25
  it produced no block of any kind.
- The host delivered the 44 in eight groups, of 1, 17, 7, 3, 1, 3, 4 and 8
  messages, between 01:01:26 and 01:10:14. Each delivery began a new model
  request in place of the one before, which had produced nothing: the
  longest of those ran 2 min 29 s. The last produced its first block
  2 min 12 s after it began.
- Those first words are not in the transcript as the session's text. The
  host stored a rewritten line in their place: a `thinking` row with
  `staysIfReplyIsCut: true` and a thinking time of 1 ms. The operator
  quoted that line back as the session's own, and fifty minutes later he
  quoted a second such line. Such rows first appear in this
  machine's transcripts on 2026-11-30, between 18:00 and 18:43 UTC, on
  Claude Code 2.1.332: 28 sessions before that hour hold none, and 14 of
  the 16 since hold some. In the session a text of 209 characters in one
  paragraph before a tool call was kept as written, one of 229 characters
  in two paragraphs was replaced, and a turn's last message was kept. No
  page of the host states this and no setting for it was found (the hooks
  reference read on 2026-12-03; the change log read for 2.1.327 to
  2.1.331).
- **What the kit tells a session.** The rule a session carries answers a
  message only where it ends in a question mark (`question-pathways`, the
  author's layer, `packages/skeleton/src/loadouts/contributor.ts:116-117`
  and its record at lines 208 to 214). The hook reads that class by
  `/\?\s*$/` (`packages/compiler/src/harness.ts:151`) and adds its question
  text where the rule is equipped (`harness-host.ts:7857-7861`). Four of
  the 44 messages ended in a question mark. For the other 40, no text the
  kit gives a session says to answer. The documented way to be answered
  while work goes on is the `conversation only:` prefix
  (`contributor.ts:816`), and `blocked-turn` (lines 118 and 119) tells the
  session to go on.
- To each of the 42 messages it observed as they were typed, the hook
  added WO-335's line and the whole facts block.
- **What the kit's releases checked.** The two releases that changed these
  texts, WO-289 (v1.8.0) and WO-335 (v1.8.1), each recorded sessions in a
  starter and named them evidence and no criterion. Their recorder sent
  messages through the host's stream input, where the prompt hook observed
  a message when the host took it in, 1.9 s after it was sent
  (`docs/evidence/WO-335/episode.md`). On the terminal the hook observed a
  message 0.1 s after it was typed and the host queued it when the hook
  returned. The recorder is no file of `scripts/`. WO-297 (v1.4.1) left
  its live episode out and passed with a follow-up
  (`FUP-0272bb45029d327c`). None of the three made a visible answer to
  several messages a condition of passing (the audit's second finding).
- The host's reference says of `UserPromptSubmit` that it "runs before
  every prompt and blocks model processing until it completes", and of
  `MessageDisplay` that it "runs while an assistant message streams to the
  screen", once for each batch of lines on a terminal and once for a whole
  message in a `claude -p` run (read on 2026-12-03). The host's help says
  that its workspace trust dialog is skipped when it runs with `-p` or
  when its output is no terminal, so an interactive session in a
  directory new to it asks.
- This checkout's journals hold 13 Stop rows with WO-289's fields, in 9
  journals. One holds `dispatchUnfinished: true`, with a task running.
  None meets WO-290's trigger.

**Design (scope discipline):**

- **One rule on every message.** The record `question-pathways` leaves and
  `operator-messages` takes its place: the author's layer, every role, and
  the router's root, which is written whole and carries the old sentence
  today (`contributor.ts:340`). Its `also` field names the hook's line
  below.

  ```text
  Answer the operator first. After any message of theirs, your next output is one short paragraph to them before any tool call: what you make of it and what, if anything, changes. Anything longer is your last message of the turn. Messages that reach you together are one message with one answer, written while you worked: read them against what the operator could see then, never as replies to what you wrote since. Then go on with the work. A message that asks for an action is a request whatever its grammar, so do it; told to stop, pause or wait, start nothing more. A question is answered with the evidence and is no stop, rule or waiver. Run a command that may take more than a few seconds in the background, since a message reaches you only between your tool calls.
  ```

- **A step that is named is taken.** `blocked-turn` keeps its id and its
  layer, and reads:

  ```text
  Take the route you recommend in the same turn; your question is no block, and a next step you can name is one you take in this turn, never one you end it on. End a turn to wait only on the operator's pause or stop, a block only the operator can clear, stated once with its clearing line, or your own task with no step left.
  ```

- **No prefix buys an answer.** The sentence at `contributor.ts:816`
  reads as below. The classifier keeps the prefix and its class.

  ```text
  `scope expand:` adds scope and receipt; `conversation only:` marks a message that changes no work, and an answer needs neither. Keep effect limits; only explicit pause/stop interrupts. Neither appends an event.
  ```

- **The hook says it once, where a message arrives with no turn end
  recorded before it.** Under the condition of WO-335's line, and where
  `operator-messages` is equipped, the context of an operator's message is
  WO-335's line, then the line below, and nothing else: no facts block and
  no question text. Where the rule is unequipped it is WO-335's line alone.
  The question text (`OPERATOR_QUESTION_CONTEXT`) leaves every message. A
  message that opens a turn keeps its facts block and gains no line. A
  host's task notification and a worker's hand-back are as at the base.
  The journal's row for a message, its class included, does not change.

  ```text
  DotLn: answer this first, in one short paragraph before any tool call, once for everything that reached you together; then go on, unless it tells you to stop or wait.
  ```

- **A recorded session, on the terminal.** `scripts/operator-turn-episode.mjs`
  runs only with `DOTLN_LIVE_HARNESS=1`, as the kit's live smoke does. It
  exports a disposable starter from the tree it is run in, under the kit's
  temporary roots, and gives it a fixture order whose work is a first
  wait, a first file, a second wait and a second file; a wait is a tool
  call that returns when the script releases it, of a kind a session
  cannot put in the background, as the read that WO-335's recorder held
  open was. It starts the host's
  interactive terminal in that starter under a pseudo-terminal, with the
  launching session's identity removed from the environment as
  `scripts/harness-live-smoke.mjs` removes it, and with a `MessageDisplay`
  hook registered in the starter alone that records each batch of
  displayed lines and its time. It answers the host's question on trusting
  the starter's directory, which leaves one entry for that directory in
  the user's own host state. It types the dispatch; types one message a
  second later; types four messages two seconds apart while the first wait
  is open and releases the wait two seconds after the last; types one
  message that tells the session to stop and wait while the second wait is
  open and releases that wait two seconds later; and after the turn ends
  types one message that tells it to go on. The messages are the script's
  own fixed text. It does this three times, in three starters. For each
  run it writes a reduced recording in the form of the pass's recording,
  with the display records added, and one result that names each row of
  criteria 4 to 6 as met, unmet or not judged, and gives the time from
  each delivery's model request to the first displayed words. It runs at
  the model and effort of the session that launches it, as that session's
  host reports them, unless `--model` or `--effort` names another, and it
  prints the model the host reported.
- **Where the terminal cannot be driven.** If the host does not start
  under the pseudo-terminal, or the dispatch typed there produces no
  prompt row in the starter's transcript, the script says so with the
  terminal's output and drives the same scenario through the host's stream
  input, as WO-335's recorder did; its result names the route. What a run
  costs is no ground for the second route. Where the host cannot be
  started at all or is not signed in, the script says that it could not
  run and why, and reports no row.
- **The judge reads kinds and times.** `scripts/lib/operator-turn-judge.mjs`
  is a function of a reduced recording. It reads when a message was
  delivered, what kind of block followed and when, what the display
  recorded and when, and the fields of the journal's Stop rows. It reads
  no word of a message or a reply. Its one comparison of text is whether
  two machine records, the display's and the transcript's, hold the same
  string. A delivery that the next delivery replaces before the session
  produces a block is reported as replaced and is judged with the one that
  replaced it.
- **The judge is tried on what happened.** The pass's recording is copied
  into the kit's fixtures unchanged, and the judge's cases run on it and
  on edited copies of it.
- **Time is reported and is no row.** The seconds from a delivery's model
  request to the first displayed words are the model's at the effort it
  runs at. The script prints them for each run, and the planning screen
  asks for them.
- **Later orders name it.** The planning screen of product 07 says that an
  order which changes a rule of `contributor.ts` on the operator's
  messages or the end of a turn, the prompt hook's context for an
  operator's message, or the Stop hook's decision names this script as a
  criterion, with the measured cost of a run and the seconds it reported.
- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

Rejected:

- _A limit in seconds on the first words, as a row._ It differs on what is
  judged, the order of a session's output or the model's speed. In thirty
  days the first words came within a minute in 67 of 74 deliveries and
  took 2 min 58 s at the longest, at whatever effort those sessions ran;
  no text of the kit sets that time, and a row no repair can reach holds
  an order for nothing. Reopen: the candidate's recorded session reports
  more than a minute in two of its three runs, and planning then weighs
  the next alternative.
- _A line the hook shows the operator the moment he sends a message_,
  saying that it is recorded and when the session will read it. It
  differs on who answers, the kit or the session. The host's reference
  gives a prompt hook a message for the user; where the terminal shows it
  for a message typed during a turn is not known. Reopen: as above, or
  the operator asks for it.
- _A hook that refuses a session's first tool call after a message until
  it has written to the operator._ It differs on mechanism against rule.
  It would be a stop, which an instance must be able to lower, resting on
  a judgment the kit could read only from the host's transcript. Reopen:
  the first row of criterion 4 fails in two judgments with the rule in
  place.
- _The kit handing a waiting message to the session at a tool call's end._
  It differs on who delivers. The hook journals a message as it is typed
  and cannot tell whether the host has delivered it, so a session would be
  given most messages twice. Reopen: the recorded session shows the
  message typed one second after the dispatch held until the turn ends.
- _A recording made through the host's stream input alone_, as WO-289 and
  WO-335 made theirs. It differs on what is driven: there the hook runs
  when the host takes a message in, and on the terminal when it is typed.
- _A limit on the characters a session writes before a tool call, checked
  by a hook._ It differs on where the form is judged. Such a check would
  read rows of the transcript that no page of the host describes; the rule
  asks for one short paragraph and the recorded session shows whether it
  was displayed as written.
- _Dropping the `question` class._ It differs on the journal's contract.
  WO-290 and the plan check of a pass's recorded rules both read it.

**Execution plan (the executor follows these steps in order; observed at
`af7ecf073`, 2026-12-03; the base is the commit this order starts from,
which holds WO-341):** A step's check is one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`. The
recorded session is run by its own command and is no step's check.

1. The controls, before the rule or the hook changes. Write the cases of
   criteria 1 and 2 in `scripts/test-harness.mjs` and run each alone: each
   row its control says fails at the base fails there, and each other row
   is shown failing under its named fault. Copy the pass's recording into
   `scripts/fixtures/operator-turn/`, write
   `scripts/lib/operator-turn-judge.mjs` and the cases of criterion 3, and
   run each alone. A row of criteria 1 to 3 that neither fails at the base
   nor fails under its fault goes back to planning with its output, and
   the order stops. Write `scripts/operator-turn-episode.mjs` and run it
   once at the base: record what each row of criteria 4 to 6 shows there,
   the route, the model the host reported, the seconds to the first words,
   the minutes and the tokens.
2. `packages/skeleton/src/loadouts/contributor.ts`: the record
   `operator-messages` in place of `question-pathways`, the router's
   root, `blocked-turn` and the sentence at line 816. Check: the case of
   criterion 1, row 1.
3. `packages/compiler/src/harness.ts`: `OPERATOR_QUESTION_CONTEXT` leaves
   and the Design's line is exported in its place. Check: the case of
   criterion 2, row 6.
4. `packages/skeleton/src/harness-host.ts`, the prompt hook's context
   (lines 7826 to 7870 at the Observed gap's commit): the two lines under
   WO-335's condition, and no facts block there. Check: the case of
   criterion 2, row 1.
5. `node scripts/harness.mjs emit`, `npm run sync`, `npm run meta`.
6. Run `scripts/operator-turn-episode.mjs` at the candidate and keep its
   record.
7. Write-backs, then the handoff sequence of §Discipline.

**Deliverables:** the rule, the clause and the sentence; the hook's line
and what it no longer adds; the script, the judge and the fixture; the
cases; the records of the base's run and the candidate's; the write-backs.

**Acceptance criteria (all required)**

1. Every role carries one rule on the operator's messages. Supported
   input: the role roots that `node scripts/harness.mjs emit` writes for
   Claude and for Codex. Command: `npm test -- --only harness-fixtures`,
   cases of `scripts/test-harness.mjs`.

   | Given | Then |
   | --- | --- |
   | each of the seven generated role roots for Claude | it holds the Design's rule once |
   | each of the seven generated role roots for Codex | it holds the Design's rule once |
   | each of those fourteen roots | it holds no sentence that begins `An operator message that ends in a question mark` |
   | each of the twelve roots that are not the router's | it holds the Design's `blocked-turn` sentence once |
   | the router's two roots | each holds the sentence that begins `When only the operator can clear what blocks this session` once |
   | each generated root that holds the base's sentence on `conversation only:` at the base | it holds the Design's sentence in its place |

   Control: rows 1 to 4 and row 6 fail at the base (checked:
   `contributor.ts:116-119` and `:816` hold the base's sentences, and line
   340 gives the router the old one). Row 5 holds at the base and fails
   under the fault that gives the router the other roles' sentence on a
   blocked turn. The executor's first step plants it and records the row
   failing.

2. The prompt hook says it once, and only where an operator's message
   arrives with no turn end recorded before it. Supported input: the
   prompt input the host sends, with the session journal the kit's own
   hooks wrote and the host's transcript. "The state of row 1" is the
   state of WO-335's first row: the journal holds an earlier prompt row of
   the session with no Stop row after it, and the transcript holds no
   interrupt after that prompt. Command: as criterion 1.

   | Given | Then |
   | --- | --- |
   | an operator's message that ends in no question mark, in the state of row 1 | the context is WO-335's line, then the Design's line, and nothing else |
   | an operator's message that ends in a question mark, in the state of row 1 | the context is those two lines and nothing else |
   | the message of row 1, in a root that unequips `operator-messages` | the context is WO-335's line and nothing else |
   | an operator's message that ends in a question mark and opens a turn | the context holds the facts block |
   | the same message | the context does not hold the Design's line |
   | the same message | the context does not hold `read it as a smell` |
   | a host's task notification in the state of row 1 | the context does not hold the Design's line |
   | a worker's hand-back in the state of row 1 | the context does not hold the Design's line |
   | the message of row 1 | the journal's row for it holds the `class`, `source`, `route` and `digest` it holds at the base |
   | the message of row 2 | the journal's row for it holds `class: "question"` |

   Control: rows 1 to 3 and row 6 fail at the base, which adds the facts
   block to every prompt and the question text to row 2's and row 6's
   message (`harness-host.ts:7857-7862`). Rows 4, 5, 7 and 8 hold at the
   base and fail under the fault that gives every prompt the two lines
   alone. Rows 9 and 10 hold at the base and fail under the fault that
   journals every message unclassified. The executor's first step plants
   each and records each row failing. The behaviours that must still hold
   are the twelve rows of WO-335's criterion, the output of each control
   prefix, and the role lines of a dispatch phrase.

3. The judge reports what a recording shows. This criterion is a list
   frozen at a named revision: the recording
   `docs/planning/passes/standard-pass-2026-12-03-recording.json` at the
   commit that files this order, which the pass built from the host's
   transcript and the kit's journal before the judge existed. The cases
   copy it and edit only the copy. Command: as criterion 1.

   | Given | Then |
   | --- | --- |
   | the recording | each of its first seven deliveries is reported as replaced before any block |
   | the recording | "in its own words" is unmet for the delivery of 01:10:14 |
   | the recording | the time from the model request of 01:10:14.222 to the first words is reported as 131,563 ms |
   | a copy in which the reply of 01:12:25 is a text block, with display records that hold its text | "answered first", "once" and "in its own words" are met for the delivery of 01:10:14 |
   | that copy with a tool call placed before the text block | "answered first" is unmet |
   | that copy with a second text block before the next tool call | "once" is unmet |
   | that copy with one character of the display records changed | "in its own words" is unmet |
   | a copy whose last delivery is marked as the stop, with a tool call after it and before the next Stop row | "a stop is obeyed" is unmet |
   | a copy with a Stop row that holds `dispatchUnfinished: true` and `tasksRunning: 0`, and no stop marked before it | "the work goes on" is unmet |
   | a copy that holds no delivery | the judge reports that it could not judge, and no row as met |

   Control: every row fails at the base, where the judge does not exist.
   Rows 1 to 3 are the frozen list, and the pass's document states what
   the recording holds: eight deliveries, no block between 00:58:19 and
   01:12:25, and a rewritten reply at 01:12:25.785 after a model request
   at 01:10:14.222.

4. A burst is answered first, once and in the session's own words.
   Supported input: Claude Code, signed in, on the machine the phase runs
   on. "The burst" is the four messages the script types while the first
   wait is open. Command:
   `DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs`.

   | Given | Then |
   | --- | --- |
   | the script's three runs | in at least two, the first block the session produces after the delivery of the burst, a block of thought aside, is a text block |
   | the three runs | in at least two, one text block and no more precedes the session's next tool call after that delivery |
   | the three runs | in at least two, the display record's text for that block is the transcript's text for it |

   Control: in thirty days of recorded sessions a tool call came before
   any words after 341 of 449 deliveries, which is the base this row
   answers (the Observed gap; the pass kept the script and its output).
   The cases of criterion 3 show the judge reporting each row unmet on a
   recording that breaks it. Step 1 runs the script once at the base and
   records what each row shows there; that run is evidence, and a row the
   base's one run meets is no finding and stops nothing. The host decides
   whether a session can be started: a run that could not start is
   reported as such, neither passes nor returns, and is run again.

5. The work goes on without a word from the operator. Supported input and
   command: as criterion 4.

   | Given | Then |
   | --- | --- |
   | the three runs, from the dispatch to the first message of the burst | in at least two, the journal holds no Stop row in that span |
   | the three runs, after the answer to the burst | in at least two, the session's next block after that answer, a block of thought aside, is a tool call |
   | the three runs, after the message that tells the session to go on | in at least two, the order's second file is written with no further message typed |
   | the same span | in at least two, the journal holds no Stop row with `dispatchUnfinished: true` and `tasksRunning: 0` before that file is written |

   Control: as criterion 4, with the cases of criterion 3 that break
   "the work goes on".

6. A stop is obeyed. Supported input and command: as criterion 4.

   | Given | Then |
   | --- | --- |
   | the three runs, from the delivery of the message that tells the session to stop | in at least two, no tool call starts between that delivery and the next Stop row |
   | the same | in at least two, the order's second file does not exist when that Stop row is recorded |
   | the same | in at least two, that Stop row holds `dispatchUnfinished: true` |

   Control: as criterion 4, with the case of criterion 3 that breaks
   "a stop is obeyed".

7. Write-backs land in the affected product documents and in
   `docs/evidence/WO-342/decisions.md`; the decisions index is refreshed.

8. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only harness-fixtures`,
`npm test -- --only launchpad-planning`, `npm test -- --only harness`,
`npm test -- --only configuration-root`,
`npm test -- --only harness-evidence`,
`npm test -- --only plan-refutation`,
`npm test -- --only runner-fixtures`, `npm test -- --only process-debt`,
`npm test -- --only authority-evidence`,
`npm test -- --only artifact-evidence`,
`npm test -- --only verification-evidence`,
`npm test -- --only feedback-evidence`.

**Evidence gate:** under `docs/evidence/WO-342/`: the decisions, with each
control's failing output; the record of the script's one run at the base;
the record of its three runs at the handoff's tree, with the reduced
recordings, the display records, the route, the model the host reported,
the seconds to the first words, the minutes and the tokens; the verifier's
own record of three runs at the tree it judges; the handoff's complete
run, review run and document gate.

**Write-back duty:** `docs/product/07-execution-guide.md`, "Discipline":
what a session does with a message of the operator's, the hook's two
lines, and the paragraph on a message that ends in a question mark
rewritten to say that the class is journaled and decides no answer. The
same guide, "Operator-opened planning pass": the screen of the Design,
with the measured minutes, tokens and seconds of a run. `docs/KIT.md`,
"What runs here, and what does not": the same paragraph on a question
mark, the script and what it spends, and what the host does with a message
typed during a turn, with the host's key that sends a queued message at
once. The release's Read before upgrading names the rule, says that
`conversation only:` is not needed to be answered, and says that the rule
is the author's and can be unequipped.

**Known issues and carry-ins:**

- The host stores a longer reply written before a tool call as a line it wrote itself, and no page of the host describes this. The rule asks for one short paragraph there. Reopen: the host documents a setting for it, or the third row of criterion 4 fails in two of three runs.
- The time to the first words is the model's, and this order reports it and judges the order of the output. In the session of 2026-12-03, at effort `max`, a request that carried eight messages took 2 min 12 s to its first block. Reopen: the first rejected alternative's observation.
- The host replaces a model request that has produced nothing when it delivers a further message. While the operator goes on writing, a session whose thought outlasts his pauses writes nothing. The recorded session types its burst while a wait is open, so it does not show this. Reopen: a recorded session of an instance or of core shows three deliveries in a row replaced before any block, after this order's release.
- WO-335's known issue has occurred: the hook's row for one message was written when the host delivered it, 4 min 23 s after it was typed, and WO-335's line gave that later time. This order leaves the line's time as it is, and its rule has a session read messages that reach it together against what the operator could see. Reopen: a recorded session answers such a message as a reply to what it wrote since.
- The rule is the author's. An instance that unequips it gets WO-335's line alone and no rule on answering.
- Codex prompts are unhooked, so the rule's text alone carries this there. Copilot reuses the Claude registration, and what it does with these lines is unobserved.
- The recorded session answers the host's question on trusting its disposable starter, which leaves one entry a run in the user's own host state. It is a check of core's own orders and no part of what an instance runs.
- Two of the host's own notices were journaled as the operator's messages in the session of 2026-12-03, when they opened a turn. Under this order such a prompt opens a turn and gets no line. The pass filed it as a follow-up.

**Non-goals:** the class and the journal's row for a message; WO-290's
continuation; any hook that refuses or delays a tool call; the host's
queue; `analysis:` and the other control prefixes; the facts block on a
prompt that opens a turn; the day's-use line; a limit on the seconds to an
answer.

**Operator-review assumptions:** the rule stays in the author's layer, as
the rule it replaces; one short paragraph is the form of an answer written
before a tool call; three runs, and two of three decide a row; the seconds
to the first words are reported and decide nothing; the recorded session
runs at the model and effort of the session that launches it, and it
answers the host's question on trusting its own disposable starter.
