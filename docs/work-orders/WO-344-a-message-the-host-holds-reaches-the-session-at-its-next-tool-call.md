# WO-344 — A message the host holds reaches the session at its next tool call (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. The hook that runs at a tool call's end
gains one output. The prompt hook's reminder for a message that arrives
during a turn changes its wording, and so does one sentence of every
generated role. No command, record or setting changes its form. The
classification is assigned at activation under the standing opt-out
default.
**Judged base:** `cc3c6fe41`.
**Cost:** Adds an estimated 90 to 130 production lines in
`packages/skeleton/src/harness-host.ts` and deletes none: it reuses the
transcript reader the prompt hook already has (`transcriptMessages`,
`submittedText`, `nativeSubmissions`). A tool call's end reads the
transcript only in a turn whose journal shows a message typed since the
turn opened; every other call costs what it costs today. What it removes
is the operator's forced send. The addition without a deletion rests on
the operator's direction of 2026-12-11, which
[WO-301-D023](../evidence/WO-301/decisions.md#wo-301-d023--correction-the-session-set-out-to-diagnose-the-operators-dispatch-phrase-instead-of-acting-on-it-and-the-host-held-the-operators-next-message-through-23-tool-calls-marked-for-planning-on-the-operators-direction)
records.
**Nomination provenance:** The follow-up of WO-301-D023, part one, which
the operator directed to planning as first in line (register row
FUP-edb69459a844571a); the observation WO-342-D004 carried from
2026-12-03 (FUP-54a7613a66643a89); and one entry of an instance's return
of 2026-12-10 on the reminder's wording, restated here from this
repository's source and copied from nowhere
([the pass](../planning/passes/standard-pass-instance-returns-2026-12-13.md#orders-filed-and-amended)).
**Depends on:** none.
**Recommended placement:** first of the orders the pass of 2026-12-13
files, after the running WO-318.
**Architecture:** [How work runs](../product/14-how-work-runs.md#2-what-a-criterion-is),
section 2: a criterion's verdict is a function of the tree, and an order
that changes what a session is told records sessions at its handoff.

**Objective:** A message the operator types while a turn runs, which the
host has taken in and not passed to that turn, is given to the session by
the kit at the end of the next tool call, once, with the time it was
typed. The session answers it in one sentence and goes on, or stops when
the message says so.

**Observed gap (dated 2026-12-13 at `main` `cc3c6fe41`, v1.14.0):**

- On Claude Code 2.1.345 a message typed 92 s after a dispatch was held
  through 23 tool calls and 5 min 16 s. Two more typed behind it were held
  with it, until the operator sent one with the host's send-at-once key
  (WO-301-D023, with the host's own queue rows as its evidence). The
  prompt hook journaled each message as it was typed. No hook gave one to
  the session.
- `docs/KIT.md` says that the message which waits longest is one sent
  while the hook of the prompt before it is still running, about a second
  after a dispatch phrase. That session contradicts it.
- The reminder the prompt hook attaches to a message that arrives while
  the preceding prompt is still open reads "in one short paragraph before
  any tool call" (`OPERATOR_ANSWER_CONTEXT`,
  `packages/compiler/src/harness.ts:181-182`). Every role's text asks for one
  short sentence under 200 characters where a message arrives with a tool
  result (`packages/skeleton/src/loadouts/contributor.ts:126`), because
  the host shows the operator a summary in place of a longer one. The
  reminder is attached in the mid-turn case alone
  (`packages/skeleton/src/harness-host.ts:8106-8118`), so the hook asks
  for the form the role text rules out.
- The role's first sentence on answering asks for one short paragraph
  after any message of the operator's
  (`packages/skeleton/src/loadouts/contributor.ts:117`), and the sentence
  at `:126` asks for one sentence under 200 characters. For a message
  that arrives during the work the two disagree, and the
  [reading of the critics' corrections](../planning/passes/standard-pass-instance-returns-2026-12-13-critic-of-the-critics.md)
  recommends giving the first the length of the second.
- WO-342 set the hand-over aside because the hook "cannot tell whether
  the host has delivered" a message it journaled. The prompt hook has
  since gained a reader that can: an enqueue row of the host's transcript
  and the user row or queued-command attachment that delivers it are one
  submission, and an enqueue can still be awaiting delivery
  (`nativeSubmissions`, `packages/skeleton/src/harness-host.ts:1992-2014`).

**Design (scope discipline):**

- **When a message is held.** At the end of a tool call of the session's
  own, the `PostToolUse` and `PostToolUseFailure` events that carry no
  agent id, the hook looks for held messages. A message is held when all
  of these are on record: a journal row of an operator's message from the
  prompt hook, attributed to no task notification and to no worker's
  hand-back; recorded after the turn's opening prompt and before the
  ending call started; no turn's end row since; its enqueue in the host's
  transcript; and no delivery of it there. A message typed during the call
  now ending is left to the host, which can still deliver it with this
  call's result.
- **What the session is given.** For each held message not yet handed
  over, the hook adds one block to the tool result's context: the time
  the message was typed, its text as the transcript's enqueue row holds
  it, and two sentences. The first asks for an answer now, in one sentence
  under 200 characters, and then for the work to go on unless the message
  says to stop or wait. The second says that the host will deliver the
  same text again later and that the later copy needs no second answer.
  Several held messages go in one block, in the order they were typed.
  In a root that has unequipped the author's `question-pathways` rule the
  block holds the time, the text and one sentence, that the host will
  deliver the same text again later. It asks for no answer there, as the
  prompt hook attaches no reminder there today
  (`packages/skeleton/src/harness-host.ts:8116`).
- **Once.** The hook records a journal row for each hand-over, with the
  message's digest and the time and no text, and hands no message over
  twice.
- **The operator's words.** The text is read from the host's transcript at
  the hand-over and kept nowhere by the kit. The journal holds the digest,
  as it does today.
- **Positive evidence only.** Where the transcript cannot be read, holds
  no enqueue row for the message or shows it delivered, the hook hands
  nothing over and says nothing, so a host whose transcript changes form
  behaves as the kit behaves today. The hook reads the transcript as it
  stands when the call ends. A message whose delivery the host writes
  after that, with the same call's result, is handed over and then
  delivered, and the session reads it twice: the block's last sentence
  is there for that case.
- **The reminder.** `OPERATOR_ANSWER_CONTEXT` asks for the form the role
  text gives for a message that arrives during a turn: one sentence under
  200 characters before the next tool call, and anything longer as the
  turn's last message.
- **The role's rule.** The role's first sentence on answering keeps one
  short paragraph for a message that opens a turn and gains the form of
  its neighbor, one sentence under 200 characters, for a message that
  arrives during the work. Every generated role carries the sentence. A
  root that has unequipped `question-pathways` carries neither sentence
  in the roles composed of the shared rules, as today. The router's root
  is written whole and keeps both there
  (`packages/skeleton/src/loadouts/contributor.ts:354-355`).
- **The guide.** `docs/KIT.md`'s paragraphs on a message typed during a
  turn name the hand-over and say what this order's recorded sessions
  show.
- **Recorded sessions.** The executor records a series with
  `DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs` on the
  host version it runs, with a scenario that types a message during a
  model request after the turn's first tool call. For each run it reports
  whether the host held the message, at which tool call the hand-over
  reached the turn, whether the host delivered the same message with
  that call's result, and how many answers the session gave. The handoff,
  the release notes and the pull request carry those rows. No count of
  them passes or returns this order.
- **Alternatives not taken.**
  - _A hook that refuses the session's next tool call until it has written
    to the operator._ It differs on mechanism against context. It would be
    a stop, which an instance must be able to lower, and it would rest on
    reading the session's own output from the transcript. Reopen: this
    order's recorded sessions show a handed-over message unanswered before
    the next tool call in two of three runs.
  - _Handing every journaled message over without reading the
    transcript._ It differs on the evidence of a hold. A session would be
    given most messages twice, which is why WO-342 set the hand-over
    aside. Reopen: a host version whose transcript no longer shows an
    enqueue or its delivery.
  - _Keeping the message's text in the kit's journal at the prompt hook._
    It differs on where the operator's words live. The journal holds
    classes and digests and no prose. Reopen: the transcript's enqueue row
    stops carrying the text.
  - _A row that judges the live session_, such as the message answered
    within one tool call in two of three runs. It differs on what a
    judgment reads. A count of live runs is no criterion
    ([How work runs](../product/14-how-work-runs.md#2-what-a-criterion-is)).
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run criterion 1's first row and criterion 2's third
   row at that base, one case at a time, and keep the outputs. If a
   control fails to show its named failure, record the output in a
   decision and in the standing file, end the dispatch without a handoff
   and return the order for amendment.
2. Build the held-message read and the hand-over in the hook, then the
   reminder's wording and the role's sentence. For each, run the clean
   cases first and then the controls that plant a fault, and keep both
   outputs for the handoff.
3. Record the series of sessions, correct `docs/KIT.md` from what it
   shows, and run the Evidence gate.

**Acceptance criteria (all required)**

1. A message the host holds is handed to the session once, at the end of
   the first tool call of its own that started after the message was
   typed. Supported input: a session journal as the kit's hooks write it
   and a transcript as Claude Code writes it, in fixtures; the hook is
   driven with the event's payload. T is the time on the message's journal
   row. Command: `npm test -- --only harness-fixtures`, cases of
   `scripts/test-harness.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the journal holds an operator's message typed at T after the turn's opening prompt, the transcript holds its enqueue and no delivery, and a `PostToolUse` arrives for a call of the session's own that started after T | the hook's `additionalContext` holds the message's text |
   | the same fixture and event | the `additionalContext` holds T |
   | the same event arrives for a second call | the `additionalContext` does not hold the message's text |
   | the transcript shows the message delivered by a user row after its enqueue | no `additionalContext` holds the message's text |
   | the transcript shows the message delivered by a queued-command attachment | no `additionalContext` holds the message's text |
   | the message was typed after the ending call started | no `additionalContext` holds the message's text at that call's end |
   | the event carries an agent id | no `additionalContext` holds the message's text |
   | the journal row's source is the host's task notification | no `additionalContext` holds that row's text |
   | the journal row's source is a worker's hand-back | no `additionalContext` holds that row's text |
   | two messages are held, typed at T1 and then at T2 | one `additionalContext` holds the first text before the second |
   | a turn's end row follows the message in the journal | no `additionalContext` holds the message's text at a later call |
   | a `PostToolUseFailure` arrives for a call that started after T | the `additionalContext` holds the message's text |
   | the transcript file is absent | the hook returns its result for the call with no hand-over and no error |

   Control: rows 1, 2 and 12 fail at the base, where no hook reads a held
   message; the executor's first step runs row 1 there and keeps the
   output. Each other row holds at the base and fails under a planted
   fault, in order from row 3: the hand-over row is not written; delivery
   rows are ignored; user rows alone count as delivery; T is compared with
   the call's end; the agent id is not read; every prompt row is taken for
   the operator's (rows 8 and 9); the newest message alone is handed over;
   the whole journal is searched past a turn's end; a missing transcript
   throws. The executor plants each when the hand-over is built and
   records each row failing. The behaviors that must still hold are the
   shell diagnostic and the CLI binding the same events already answer
   with, which this order joins and does not replace.

2. What the session is told about such a message asks for one form, and
   asks for no answer where the root's owner removed the rule. Supported
   input: the same fixtures; a prompt event that arrives with the
   preceding prompt still open; a fixture root that has unequipped
   `question-pathways`; and the roles generated in a fixture root.
   Command: `npm test -- --only harness-fixtures`, cases of
   `scripts/test-harness.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a message is handed over | its block holds `one sentence under 200 characters` |
   | a message is handed over | its block holds `needs no second answer` |
   | a prompt arrives with the preceding prompt still open | the reminder holds `one sentence under 200 characters` |
   | the same prompt | the reminder holds no `one short paragraph` |
   | a message is handed over in the root that unequipped `question-pathways` | its block holds the message's text |
   | the same block | it holds no `one sentence under 200 characters` |
   | the same block | it holds no `needs no second answer` |
   | a generated role's sentence that begins `After any message of theirs` | it holds `one sentence under 200 characters` |
   | the same sentence | it holds `one short paragraph` |

   Control: rows 3, 4 and 8 fail at the base (checked at `cc3c6fe41`:
   `packages/compiler/src/harness.ts:182` reads "answer this first, in
   one short paragraph before any tool call", and the role's sentence at
   `packages/skeleton/src/loadouts/contributor.ts:117` holds no
   `under 200 characters`). Rows 1 and 2 fail under the fault that writes
   the base's reminder into the block. Row 5 fails at the base, where
   nothing is handed over, and under the fault that hands nothing over in
   such a root. Rows 6 and 7 fail under the fault that does not read the
   root's unequipped rules. Row 9 holds at the base and fails under the
   fault that drops the paragraph from the sentence. The executor plants
   each and records each row failing.

3. The hand-over keeps none of the operator's words. Supported input: the
   first fixture of criterion 1 after its hand-over. Command:
   `npm test -- --only harness-fixtures`, a case of
   `scripts/test-harness.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the session's journal file after the hand-over | it holds the message's digest on the hand-over row |
   | the same file | it does not hold the message's text |

   Control: both rows fail under the fault that writes the text on the
   hand-over row in place of the digest. The executor plants it and
   records both rows failing.

4. The guide no longer says that only a message sent in the second after
   a dispatch waits. Supported input: `docs/KIT.md`. Command:
   `npm run test:docs`, with a case of the document checks or of
   `scripts/test-harness.mjs` that reads the section.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the section on a message typed during a turn | it holds no `waits longest` |
   | the same section | it holds the sentence that names the hand-over at a tool call's end |

   Control: row 1 fails at the base (checked at `cc3c6fe41`: the phrase
   stands once, in the paragraph that begins "A message sent while the
   hook of the prompt before it is still running"). Row 2 fails at the
   base, where no such sentence stands.

5. Write-backs land in the affected product documents and in
   `docs/evidence/WO-344/decisions.md`; the decisions index is refreshed.

6. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only harness-fixtures`,
`npm test -- --only skeleton`, `npm test -- --only codex-continuation`.

**Evidence gate:** under `docs/evidence/WO-344/`: the decisions, with each
control's failing output; the recorded sessions' rows; the handoff's
complete run, review run and document gate.

**Write-back duty:** `docs/KIT.md`, the section on a message typed during
a turn. `docs/product/07-execution-guide.md`, where it describes the
prompt hook's reminder. The generated roles carry the changed sentence.
The release's Read before upgrading says that a
session may now be handed a message before the host delivers it, and that
the host's later copy is the same message. The order's decisions state
what reopens its subject for a planning pass: the recorded sessions show
context attached at a tool call's end not reaching the running turn, or a
handed-over message answered twice in two of three runs.

**Known issues and carry-ins:** A message typed while one long tool call
runs, such as a worker's whole run, waits for that call's end: no hook
event of the session's own falls inside it. A message typed during the
turn's last model request has no later tool call and is delivered by the
host at the turn's end, as today. Both stay as they are. Reopen: an
operator's stop is recorded held through one call for longer than ten
minutes. A check-in the host sends in the operator's name is journaled as his (register row FUP-797fb7afab87d0a4), so one that the host held would be handed over as his message; none is on record as held. The hook cannot see a delivery the host has yet to write for the call now ending, so a message typed before that call started can be handed over and delivered at the same call. The session then reads it twice, and the recorded sessions report how often.

**Non-goals:** The classes the prompt hook journals, the judgment of a
finished turn (WO-290), a refusal of any tool call, and Codex and Copilot
sessions, whose hooks see no tool call or whose queue is unobserved.
