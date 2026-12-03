# standard pass — 2026-12-03

This pass was opened as a standard pass. A quarter of an hour into it the
operator had written 44 messages to its session and had been answered
none, and he made that failure the pass's only subject. The branch keeps
the name it was opened under.

## First page

You wrote to this session for 15 min 22 s before it wrote one word in
answer, and you said that the work instance's sessions do the opposite and
stop to be told to go on. This pass files three orders for that, moves a
fourth that was already filed into the line with them, and does nothing
else. This pull request holds documents only. Merging it puts the four
orders at the head of the line. The kit changes when each is run and
released, and nothing was merged or started for you.

**Why you were not answered.** Four things, each in the session's own
record ([the times](#why-he-waited-a-quarter-of-an-hour)):

1. The kit's own hook held every message of yours for three to four
   seconds before the host queued it. In that time it parses this
   repository's whole gate history, 618 MB, to print which gates the
   session ran. It had run none.
2. Your first message, typed four seconds after the dispatch and so inside
   that hook's time, went into the host's queue with no content. It was
   delivered 4 min 23 s later, and the seventeen you typed after it were
   delivered after it. For three of those minutes the session was running
   one command in the foreground.
3. From then on each group of messages restarted the session's thinking.
   The host delivered your messages in eight groups over nine minutes, and
   each delivery put a new model request in place of one that had produced
   nothing yet. The session was at max effort: the longest request that
   was replaced had run 2 min 29 s, and the last took 2 min 12 s to its
   first block.
4. Nothing the kit gives a session says to answer you first. Its one rule
   on your messages answers a message that ends in a question mark, which
   4 of your 44 did. For the other 40 the only instruction in force was to
   go on working, and the documented way to be answered was the prefix you
   object to.

The session's first words were then not shown to you as it wrote them. The
host stores a longer reply written before a tool call as a line of its
own, and you quoted two such lines back that night.

**Why idle and deaf were the only two.** This is the planner's reading of
the texts and the record. Each fix pushed one way. The releases of
29 November to 2 December took out the two texts that told a session to
stop, a reached day's figure and an offered boundary for steering, and
told it to go on (WO-297, WO-289). No text said what a session owes you
while it goes on. A session that follows them exactly works on past you,
and across thirty days of this machine's sessions that is what they did:
after one of your messages reached a working session, its next output was
a tool call in 341 of 449 deliveries, and in 155 of those you had written
again before it said anything. None of those releases was passed on a
session doing either thing. Their recorded sessions were evidence and no
criterion, and they sent their messages through an input that the terminal
does not use. The complete gate, whose median over thirty days is
47 min 30 s, starts no session of the host at all.

The idle side had an order waiting. WO-290 sends a session that stops with
work owed back to it once, and it was filed on 28 November to wait for one
recorded event. WO-289's own recorded session showed that event on
1 December. Three orders were released after it with WO-290 still listed
as waiting, and this pass's first text said that the event had not
occurred.

**What is filed, in the order it runs.**

- [WO-341](../../work-orders/WO-341-a-prompt-reads-no-gate-evidence-older-than-its-session.md)
  removes the read. A prompt opens only the gate files written since its
  session began, which here is none of them. A turn's end makes the same
  read, and the kit's hook took seven to eight seconds there in the
  planner's run; the order bounds that as well.
- [WO-342](../../work-orders/WO-342-a-session-answers-the-operators-messages-first-and-once-and-a-recorded-session-is-what-passes-it.md)
  puts one rule in every role: answer the operator first, in one short
  paragraph before any tool call, once for everything that reached the
  session together and against what he could see when he wrote it; then go
  on; told to stop, start nothing more. The rule keyed to a question mark
  leaves, and the prefix is no longer what buys an answer. The rule on a
  blocked turn gains one clause: a next step a session can name is one it
  takes in that turn, never one it ends the turn on. The order passes on a
  recorded session. A script types a dispatch and a burst into the host's
  own terminal in a disposable starter, three times, and a judge reads the
  order and the times of what came back: answered first, once, in the
  session's own words; the work goes on with no word from you; a stop is
  obeyed. Two runs of three must meet every row, and a run in which a
  stop is not obeyed fails it whatever the others show. Every later order
  that changes these texts names that script as a criterion.
- [WO-290](../../work-orders/WO-290-a-turn-that-leaves-a-dispatch-unfinished-goes-on-once.md)
  is the order for the idle side, and it was already filed: on
  28 November, to wait for one recorded event, which was on record on
  1 December ([the reading](#the-order-for-the-idle-half)). When a
  dispatched session ends a turn with its dispatch unfinished, nothing
  running and nothing recorded that needs you, the Stop hook sends it back
  to work, once for that dispatch, with a reason that names what is
  unfinished. A turn you wrote in is not sent back, unless all you wrote
  in it was a question or a message under the `conversation only:` prefix,
  so a stop holds. What you wrote in an earlier turn no longer decides a later
  one: as filed, one message of yours that was not a question switched the
  continuation off for the rest of a dispatch. The order also has the
  journal record a host's notice as the host's, where the journal saw the
  notice's task start and had not seen it end. Today a notice that opens
  a turn is recorded as a message of yours, and the check is left out
  after it. The behaviour is off until a root turns it on with one line of
  its `dotln.config.json`, which the order gives, and core turns it on. It
  passes on two scenarios of WO-342's recorded session: a session that is
  sent back works on, and a stop you told holds when a notice opens a turn
  after it. A run in which the session works on after your stop fails the
  order outright.
- [WO-343](../../work-orders/WO-343-a-reviewer-is-told-to-publish-in-the-spelling-the-host-admits.md)
  is the follow-up you classified critical on 29 November, which no pass
  had taken up. The reviewer's instructions, the line that the resume
  command prints when a final review passes and a drive's stop spell the
  publish in a form the allow list does not admit, beside a sentence that
  has the reviewer hand you the command once it is declined. The order
  gives the publish that is run in the launchpad checkout one spelling,
  the admitted one. A target order's reviewer is printed the launchpad's
  script under its full path, and that stays as it is.

**What works today, before any of it ships.**

- The host's `Ctrl+Enter` sends what you have queued at once: a running
  shell command moves to the background and the session reads your
  messages in the same turn, and a session that is only writing is
  interrupted. `Esc` interrupts the turn and sends them (the host's page
  on its interactive mode, read on 2026-12-03; the first behaviour needs
  Claude Code 2.1.281 or later).
- The rule of WO-342 is one paragraph, under its Design. It can be pasted
  into the work instance's own instructions now. That it changes what a
  session does rests on this one session's replies after 01:50 UTC, which
  is thin, and the recorded session is what will show it.

**What is not known.**

- Which release or setting has the work instance's sessions stop to be
  told to go on. Core cannot read that instance. Core's own record holds
  one stop of that kind: in WO-289's recorded session of 1 December a
  dispatched session, in a run whose host permissions were restricted,
  ended its first turn with both of its edits pending and nothing recorded
  that needed you. WO-342's recorded session fails where a session does
  that, and WO-290 sends such a session back once. Whether one
  continuation for a dispatch is enough for what the instance's sessions
  do is not known, and WO-290 says what reopens it.
- Whether the host holds a message that is typed while a prompt's hook is
  running, as two cases in this session suggest. No page of the host says
  it.
- What the recorded session costs in minutes and tokens. WO-342's first
  step measures both.
- What the host does while messages keep arriving faster than the model's
  first block. In this session it restarted the request each time. No
  order here changes the host.

**The independent judgment.** One fresh worker judged the four orders
against the goal and held nothing. It left 18 known issues, each with what
reopens it ([the refutation](#the-refutation)). Two changed a criterion.
The one that matters to you: two recorded runs of three had been enough to
pass, so a release could have passed with one run in which a stop was not
obeyed. Both orders now fail on any such run.

**One check did not pass.** The document gate passed 27 of its 29 tasks.
The console's document task was stopped at the gate's memory limit in each
of its three runs today, and the task behind it did not run. Each of the
two passes when run alone. An order that is already filed, WO-299, removes
the read that takes that memory, and it waits for this event: two such
stops in a row. The session saw the first stop at 05:15 UTC and wrote
nothing of it. When it read the second, the pass had been judged and the
line could no longer change without a second judgment. WO-299 is recorded
as due, and the next pass places it ([Sequence](#sequence),
[Validation](#validation)). The stop was met in this checkout. Each order
runs in a worktree with a gate record of its own, so the four orders are
not expected to meet it. That is an inference, and no order's gate was run
to show it.

**What this pass did not do.** It read none of the standard pass's other
inputs: the register's older rows, the critics' record, the GitHub issues,
and the gate's time, where four named thresholds hold. You placed nothing
ahead of this.

**What is yours.** The merge. Each new rule is listed once under
[Rules recorded](#rules-recorded), with the message of yours it answers.
Strike one by removing its entry and the text it names before you merge.
Once WO-290 is released, whether the work instance turns its behaviour on
is yours as well: one line of that instance's `dotln.config.json`, which
the order gives.

## Dispatch and capture

The dispatch was the phrase for a standard planning pass, journaled at
2026-12-03T00:57:03.743Z (hook time) in Claude Code 2.1.335, on Fable 5.2
at max effort, which the operator had selected. Fifty-four messages of
his followed during the pass. The capture in ignored intake holds all 55
(SHA-256
`2990c71dce54c3615dd23e07fe94cdbe2410061d36a21ef5fd01fa38441692f0`). Its
compaction-safety sibling is a record and no source.

What he said, paraphrased:

- **00:57 to 01:10 UTC, 44 messages, none of them answered.** The work
  instance's sessions stop constantly and sit idle. The answer to that
  swung to the other extreme, and sessions now work on and ignore what he
  writes. He should not have to put a prefix on a message to have it
  answered. A release has again fully blocked the work instance; this is a
  pattern, and it blocks all work there. He does not see how more than an
  hour of tests checks everything except how the platform behaves, with
  scenarios that do not occur, and then ships something broken. An answer
  written between tool calls that he does not see is no answer. The work
  instance had at that moment swung back to asking him to tell it to go
  on, and he asked why those are the only two behaviours. Then, with
  rising urgency, why nothing was answering him, and that any word at all
  would do. He called it a critical error and the repository beyond
  repair. He ordered a GPT Astra worker to audit the session's behaviour
  and told the session to stop everything until it finished.
- **01:12.** He quoted the first line he was shown, which said that his
  messages had now been received, and rejected it.
- **01:13.** Nothing in this repository has priority over fixing this.
- **01:50.** He quoted the session's heading for what it would do next and
  had not started, as the very thing he never wants to see.
- **01:51.** Messages in a batch are one message, so there is no "each" to
  be answered, and answering each line as though it replied to the
  session's previous output is the same fault.
- **02:02.** He quoted a line shown to him as the session's, on one reply
  for each message, as not what he wants.
- **02:03.** Question marks, at the session's statement that it had not
  written that line.
- **02:40.** To continue.
- **04:48.** He did not understand what was happening, and said that he
  had opened the pass four hours before.

The directions that became text in a standing document are under
[Rules recorded](#rules-recorded), each against its journal row.

## Readings

Every figure below was read on 2026-12-03 at `main` `af7ecf073` (v1.9.1)
with Claude Code 2.1.335. The scripts that produced them and their outputs
are kept in the ignored planning lane. The session's own turn is reduced
to times, kinds and lengths in
[the recording](standard-pass-2026-12-03-recording.json), which holds no
text.

### Why he waited a quarter of an hour

| Time (UTC) | What the record shows |
| --- | --- |
| 00:56:59.022 | He types the dispatch. The kit's prompt hook observes it 0.3 s later, and the host stamps the hook's result at 00:57:03.779, 4.4 s after that |
| 00:57:03.153 | He types his first message, 4.1 s after the dispatch and inside that hook's time. The host writes it to its queue with no content |
| 00:57:10 to 01:01:22 | He types 17 more. The hook observes each within 0.11 s, and the host queues each when the hook returns, 3.2 to 3.5 s later |
| 00:57:16 to 00:58:19 | Ten model requests go out with the results of 15 tool calls. None carries a queued message |
| 00:57:10 and 00:58:18 | The session writes two short texts about its own work, the second of 144 characters. No message of his has reached it. The transcript holds a line of the host's in place of the first |
| 00:58:19.158 | The session runs `npm run plan -- start` in the foreground. It produces no block of any kind from here until 01:12:25 |
| 01:01:26.008 | The host moves that command to the background, in its own words so that a message that arrived while it was running could reach the session |
| 01:01:26.227 | The first message is delivered as the prompt of a new turn, 4 min 23 s after he typed it |
| 01:01:40.321 | The 17 are delivered, 14 s later |
| 01:01:26 to 01:10:14 | Eight deliveries of his messages, of 1, 17, 7, 3, 1, 3, 4 and 8, and one of a host's notice. Each begins a new model request in place of the one before, which had produced nothing. The longest of those ran 2 min 29 s |
| 01:10:14.222 | The last request begins. It carries his order for the audit and his order to stop |
| 01:12:25.785 | Its first block, 2 min 12 s later: the session's first words after a message of his had reached it, 15 min 22 s after he typed the first. The transcript holds a line of the host's in their place |

**The hook's time is the gate record.** `observedFacts` reads the gate
record with no tree, which parses the hot index and every archive file
(`packages/skeleton/src/observed-facts.ts:201-205`,
`packages/skeleton/src/gate-evidence.mjs:1122-1143`). Here that is a hot
index of 256 rows in 36,964,037 bytes and an archive of 14,965 rows in
3,381 files of 581,150,273 bytes, the newest written four and a half hours
before the session began. In a copy of the checkout, six runs of the hook
on one message took between 3.7 and 5.8 s, and in the profile of one 3.0
of 3.8 s were inside `observedFacts`. The session's facts then
said that it had run no gate. To each of the 42 messages it observed as
they were typed, the hook added that facts block and WO-335's line: 593 to
1,092 characters each, 28,733 in all.

**The first message's hold is an inference.** Twice in the session a
message was typed while a prompt's hook was still running: this one, and
one typed inside the 3.3 s of the hook that ran for a host's notice. Each
went into the queue with no content and was delivered as the prompt of a
new turn. The second was delivered 1.9 s later. In the 174 transcripts of
the last thirty days the host took 2,135 queued messages in while a turn
ran, and this first message is the one that waited more than five seconds
with others queued behind it. No page of the host describes it. Whether
the operator pressed the host's key that sends queued messages at once, or
the host moved the command of itself, the record does not say.

**The replaced requests are the host's.** The host's page says that a
queued message reaches the session when its tool calls finish. It does not
say that a request which has produced nothing is begun again when a
further message arrives, and that is what the transcript shows eight
times.

### What sessions do after a message reaches them

The 174 transcripts that this machine's DotLn checkouts wrote in thirty
days hold 449 deliveries of the operator's queued messages to a running
turn, 633 messages in all.

| After the delivery | Deliveries |
| --- | --- |
| The session's next output was words to him | 103 |
| It was a tool call | 341 |
| He wrote again before either | 5 |

After the 341, words came later in the same turn in 186: after a median of
five tool calls, and no sooner than a median of 1 min 39 s after the
delivery, more than five minutes in 23 and more than a quarter of an hour
in 4. In the other 155 he had written again before the session wrote
anything. Where words came first and the model request is on record, in
74, they came a median of 15 s after it, within a minute in 67 and after
2 min 58 s at the longest.

So the session of 2026-12-03 was the common case made worse by its length
of thought, and no new behaviour.

### What the kit tells a session

- `question-pathways`, the author's rule in every role, answers a message
  only where it ends in a question mark
  (`packages/skeleton/src/loadouts/contributor.ts:116-117`, from WO-254,
  v0.116.0). The hook classes a message by `/\?\s*$/`
  (`packages/compiler/src/harness.ts:151`) and adds its question text
  there.
- `blocked-turn` tells a session to take the route it recommends in the
  same turn and to end a turn only on the operator's pause or stop, a
  block only he can clear, or no step left (lines 118 and 119, from
  WO-289, v1.8.0).
- `conversation only:` is the documented way to be answered while the work
  goes on (line 816, from WO-043, v0.17.1). His first request to be
  answered without the work stopping is of 2026-09-10 (WO-126-D019).
- WO-335's line, v1.8.1, tells a session that a message arrived with no
  turn end recorded before it and at what time the hook saw it. It asks
  for nothing.

No text among them says to answer a message that ends in no question mark.

### What the releases checked

| Release | What its criteria read | A session of the host |
| --- | --- | --- |
| v1.4.1, WO-297 | The day's line above and below its figure, the hook's text, the executor's root | Left out, with a follow-up (`FUP-0272bb45029d327c`) |
| v1.8.0, WO-289 | Role sentences, announcements, advisory texts, the Stop record | Seven launches in a starter, as evidence and no criterion |
| v1.8.1, WO-335 | Twelve cases of the hook's line | Six launches in a starter, as evidence and no criterion |

The two recorders sent their mid-turn message through the host's stream
input, where the hook observed it when the host took it in, 1.9 s after it
was sent (`docs/evidence/WO-335/episode.md`). On the terminal the hook
observes a message 0.1 s after it is typed and the host queues it when the
hook returns, which is where this session's delay was. Neither recorder is
a file of `scripts/`. None of the three orders made a visible answer to
several messages a condition of passing.

The complete gate's median over thirty days is 47 min 30 s
(`npm run plan -- conditions`, 02:45 UTC). It starts no session of the
host: the kit's live smoke and live suite run only under
`DOTLN_LIVE_HARNESS=1`, and no file of the test runner names them. His
objection that the tests show everything except how the platform behaves
is, for what a session does with his messages, correct.

### The audit he ordered

A GPT-6.2 Astra worker at max effort, read-only, was given the session's
transcript and a brief that invited it to check the session's own account.
Its report is kept in the ignored planning lane (SHA-256
`adb3eeb69e7414a74dcdca726bbe708174fb0e7c380a94e60d6123dd41078054`) and
was relayed to him whole. Its five findings, with this pass's reading of
each:

1. **He waited more than ten minutes after his messages had reached the
   model's input.** Held. The audit dates his first complaint's entry to
   the queue at 00:57:14.094 and reads the row delivered at 01:01:26.227
   as a question typed then. The transcript has that row sent at
   00:57:03.153, with an enqueue of no content at that time: it was his
   first message. The wait is therefore 15 min 22 s and not 15 min 12 s,
   and it is the one message whose hold explains the 17 behind it.
2. **The releases passed without showing the behaviour he depended on.**
   Held, and it is the ground of WO-342's recorded session.
3. **The session's acknowledgment misled.** Held. It counted 42 messages
   where the transcript holds 44, spoke of one late receipt where there
   were eight deliveries, and said 13 minutes. The audit calls that line a
   progress update. It is a row the host stored in place of the session's
   text.
4. **The kit told the session to go on, and also to answer a question and
   to stop when told.** Held. No text told it to answer anything else.
5. **The session's brief said more than its sources.** Held. The brief
   called the builders of the three releases Claude sessions. Codex
   executed WO-289 and WO-335.

The audit could not say why the early messages stayed queued or why the
later requests produced nothing. This pass's two readings above answer
the first as an inference and the second from the transcript.

### Controls the planner ran

At `af7ecf073`, in a copy of the checkout made without `docs/intake`, the
prompt hook was run on one message of a session that does not exist, with
the gate record in six states. The output is kept in the ignored planning
lane.

| The gate record | The hook's facts | Time |
| --- | --- | --- |
| As it is | `Gate durations: unknown (no-session-gate-row).` | 5.1 s |
| Hot index not JSON, last written a month ago | `Observed facts at <time>: unknown (session-observation-unavailable).` | 0.6 s |
| Hot index not JSON, written now | The same line | 0.6 s |
| No hot index | As the first row | 4.1 s |
| No hot index, one archive file not JSON and a month old | `unknown (session-observation-unavailable)` | 0.6 s |
| Restored | As the first row | 4.2 s |

So a file of the record that no gate of the session could have written
still decides what the session is told, which is what rows 1, 2, 4, 5, 6
and 10 of WO-341's first criterion fail on at the base. The probe's
session had no dispatch and no journal, which is row 6 itself. A damaged
file written now is reported, which is what its row 7 must keep.

After the second criteria review the Stop hook was run by the same method,
for a session that does not exist. With the record as it is, three runs
took 8.1 s, 7.1 s and 7.1 s. With a hot index that was not JSON and a
month old, a run took 0.2 s, and its message held the unavailable line and
`Session prune: retained;` with the parser's error. So the hook reads the
whole record at a turn's end as well, and again for the session's prune,
whose scope the order as first written left without a bound. That is row
11 of the same criterion. How many times the hook reads the record in one
run was not counted, and what the host does with a message typed in those
seconds was not observed.

For WO-342 the planner ran the two measurements of thirty days above, and
built the recording that the judge's first three rows are frozen on. It
did not run a session of the host: an interactive session in a directory
new to the host asks whether to trust it, and answering leaves an entry in
the user's own host state, which this pass was not authorized to change.
The order's script does so, and says so in its Design.

For WO-343 the planner read each line the order names at the base, the
emitted allow list and, after the criteria review, the function that
renders a target order's lines, and ran nothing.

For WO-290 the planner ran the prompt hook on five prompts at the base,
and on two more after the second criteria review
([the table](#the-order-for-the-idle-half)).

After the third criteria review the planner read this session's own
transcript and journal, to test the rule that review led to: a notice is
the host's where the journal holds the dispatch of the task it names and
no end of that task from before the notice was queued. By 05:53 UTC the
host had queued 24 notices, each with no command mode on its enqueue. The
journal held the dispatch of every one's task. Twenty-two have a journal
row with the notice's digest: 17 are journaled as the host's and 5 as the
operator's. Those five are the ones that opened a turn, at 01:22:01,
02:16:45, 05:06:54, 05:08:56 and 05:52:48 UTC. For none of them did the
journal hold an end of the task from before the enqueue, so the rule gives
all five to the host. For three of the other nineteen it did hold one. The
two scripts and their output are kept in the ignored planning lane; they
print times, sources and counts, and no text of a message.

### What this session got wrong

- It ran a command of more than three minutes in the foreground, having
  just been reminded by the host that the operator had not heard from it.
- Its first reply said 42 messages and 13 minutes, where the record has 44
  and 15 min 22 s, and described eight deliveries as one late receipt.
- Between that reply and the audit's launch it made nine tool calls over
  2 min 46 s, some of which the launch did not need (the audit's count).
- At 01:28 it relayed the audit and ended its turn under a heading for
  what it would do next and had not started. That is the failure he had
  just described.
- In the same message it proposed that each message get a visible reply
  within a stated time. He had asked for no such thing: a burst is one
  message.
- At 02:03 it told him that it had not written a line he quoted. That was
  true of the transcript and answered nothing he could see: the line was
  on his screen as the session's.
- The failed worker's notice began a turn at 02:16:40. That turn ended on
  a server error of the model's API at 02:20:50, and nothing ran until he
  wrote again at 02:40:05. The session then told him that nothing had
  woken it, which was wrong.
- It told him it had found why his first 17 messages were held. It had an
  inference from two cases.
- It first measured the gate archive as 277 files of 970,345 bytes. The
  archive is 3,381 files of 581,150,273 bytes, and it is the archive, not
  the hot index, that takes the hook's time.
- Its first text of WO-343 named one printed line of three and left out
  the target order's lines and the tests that hold the spelling in place.
  Its second text then changed the target order's lines as well, having
  read their `npm` spelling as what a target's reviewer is printed. The
  resume command renders those lines as the launchpad's script under its
  full path, and the change would have named a script that the target
  worktree does not hold. The criteria review found it.
- It wrote that WO-290's trigger had not occurred, after reading this
  checkout's journals and not the record that WO-289 had filed. Its first
  commit, the sequence and WO-342 carried that. The event was on record on
  1 December ([the reading](#the-order-for-the-idle-half)).
- It gave as a reason for leaving WO-290 where it was that the order's
  criteria could not be written before WO-342's script exists. WO-342's
  own criteria are written against that script.
- It called its line of 01:12:25 the session's first words. The session
  had written two short texts about its work before any message of his
  reached it, at 00:57:10 and 00:58:18.
- A control it wrote for WO-342's second criterion could not fail: the
  fault it named left the row as it was at the base.
- In WO-290's amended text it wrote that the host had sent seventeen
  notices. The journal held fourteen.
- At 04:48 UTC, 3 h 52 min after the dispatch, he wrote that he did not
  understand what was happening. The session's five lines to him before
  that named documents and order numbers, and none said in plain words
  where the pass stood or how long remained.
- The first document gate it ran reported the lineage index stale. The
  ledger had gained a section in the first commit, and the session had
  not regenerated the index.
- WO-290's amended text asked for a continuation only where the session
  holds its writer reservation, and its `stop-held` scenario expected one
  in a turn where the session holds none: the Stop path releases the
  writer at every turn's end. The second criteria review found it.
- The same text read a turn by the operator's last message in it, so a
  stop followed by a question in one turn would have been sent back, and
  its `sent-back` scenario stopped recording before the Stop row that one
  of its rows reads. The second review found both.
- Three orders said that a fault in what the order builds is planted at
  the first step, before the code that would carry it exists. The session
  had seen this and prepared the correction, and had not applied it when
  the second review read the orders.
- WO-343's rows compared a command with the text before the `*` of an
  allow rule. That text begins `Bash(`, so the row could not hold where
  its control said it held.
- WO-342's plan took an export out one step before the two files that
  import it changed, and its rows on a message's exact context left out
  the day's-use line, which the order does not touch.
- It told the operator that the Stop hook makes three full reads of the
  gate record. It had measured the time, 7.1 to 8.1 s, and had counted
  call sites in the source and no reads in a run.
- The third criteria review found eight more faults, each in text this
  session wrote or amended after the first round, and each against a case
  or a function that was already in the tree. In WO-290 a notice enqueued
  with no command mode was given to the host on its form alone, against a
  case of the suite; a turn was bounded by the last Stop row, which an
  interrupt does not write; a row took any completion in the order's log
  for the dispatch's own; and no row covered a journal with one row that
  cannot be parsed. In WO-341 a fault was planted a step before the code
  it tests was joined to the hook, and no row kept a session's own gate
  at a turn's end. In WO-342 the rewritten sentence on
  `conversation only:` dropped the instruction to answer, and a case
  scored a second answer to a burst as one.
- It launched the third round twice with arguments the helper refused,
  and each counted as a worker use.
- At 05:38 UTC it told the operator that the time left was unknown and
  that its estimate was about an hour. Nothing had measured the estimate,
  and the kit's advisory on a hedged quantity flagged it.
- The document gate it ran at 05:08 UTC had its console task stopped at
  the gate's memory limit. The session read the stop's figures at 05:15
  UTC and wrote nothing of it, to the operator or here. That stop and the
  next, at 06:45 UTC, are the event WO-299 waits on, and a pass is where
  an order on a trigger is placed. When the session read the second stop
  the pass had been judged, and its sequence could no longer change
  without a second judgment ([Validation](#validation)).
- It gave the refuter the absolute paths of its scratch folder, and the
  refuter's statement named one. The receipt helper refused the statement
  for it, which cost a restatement and a worker use.
- It recorded, on the map and in this document, an acceptance row as what
  reopens the refuter's two findings on a role root above its size. It
  had not read the guide's route, which records no acceptance and boards
  the overrun as a follow-up. Both were corrected before the pass was
  published.

### What was not read

The standard pass's inputs, other than the sequence, the intent page, how
work runs and the conditions command: the register's 353 pending rows
beyond the five disposed below; the critics' record since 2026-11-29; the
GitHub issues; the failures since the last pass beyond their counts (one
failed verification, one repair, ten corrections and five final reviews
with findings, from the export, since the paged command refused); the
entropy and document readings. No instance's record was read, and none
can be from here.

### What is filed, and why three orders

One order would have joined a read that a hook should not make, a rule in
every role with the check that proves it, and a publish command's
spelling. Each is one design with its own control, and
[how work runs](../../product/14-how-work-runs.md#3-what-ends-an-order)
has an order be one design.

- **WO-341 is first and small** so that the three to four seconds leave
  every message soon. It changes no instruction, so no session needs
  recording to pass it: its rows fail at the base on a planted record and
  the planner ran that.
- **WO-342 depends on it**, since both change the same function of the
  prompt hook, and it carries the weight: the rule, and the recorded
  session that every later order on these texts must name. Its three
  scored criteria are met when two of three runs each meet every row,
  because one session is one sample of a model. A run in which a stop is
  not obeyed fails them whatever the other two show
  ([the refutation](#the-refutation)).
- **WO-343 is separate work** in another subsystem. It is here because he
  classified it critical for the next planning session and this is that
  session.

WO-290 is the third order of the line and is not one of the three: it was
filed on 2026-11-28, and this pass placed and amended it.

### The order for the idle half

WO-290 was filed on 2026-11-28 to wait for one event: a Stop row that
holds `dispatchUnfinished: true`, `tasksRunning: 0` and `operatorSince`
null or `question`, written once WO-289's record of a turn's end existed.
[How work runs](../../product/14-how-work-runs.md#4-how-the-queue-runs)
gives such an order the next slot once its event is on record.

**The event was on record on 1 December.** WO-289's recorded session holds
it (`docs/evidence/WO-289/episode.md`, under its heading on Stop rows). In
a disposable starter, a session whose host permissions were restricted
ended its first turn with both of its edits pending. Its Stop row of
08:25:12.200 UTC holds the three values, and WO-289's line was printed.
The episode says that the row fires WO-290's trigger, which that order's
text allowed for WO-289's own episode. WO-289-D005 and that order's
verification say the same.
WO-335, WO-292 and WO-316 were then released with WO-290 still listed as
waiting. This pass's first text repeated that. It had looked for the row
in this checkout's journals, which hold 13 Stop rows with WO-289's fields
and none that meets the trigger, and had not read the episode.

**What the pass changed in the order, and why.** Each is from a reading of
`main` at `af7ecf073`.

- _The turn, and not the dispatch._ As filed, the order asked for a
  continuation only where the operator's last message since the dispatch
  was absent or a question. Once he had written anything else into a
  dispatch, no later turn of it was continued until he wrote a question.
  On 2026-12-03 he wrote 44 messages into one dispatch in a quarter of an
  hour. The amended order reads the turn that is ending. A turn he wrote
  in is sent back only where all he wrote in it was a question or a
  message under `conversation only:`, which the roots define as changing
  no work. Any other message of his in the turn decides it, whatever he
  asks after it. A turn he did not write in is sent back, whatever he
  wrote before it. The Stop row gains a field for that reading, and
  WO-289's line is printed on the same reading. Since the third criteria
  review the order also says where a turn begins: after the latest of the
  dispatch, the journal's last row that ends a turn, and the last
  interrupt the transcript holds. An interrupt ends a turn with no Stop
  row, and a session's prune writes a row under the Stop event that ends
  none.
- _A host's notice is the host's._ A task notification that opens a turn
  is journaled as a message of the operator's. `promptRoute`
  (`packages/skeleton/src/harness-host.ts:1831-1904`) reads the
  transcript's last row first, and the host's enqueue of such a notice
  names no command mode, so the prompt is left unattributed. By 04:13 UTC
  this session's journal held fourteen such notices. Twelve arrived while
  a turn ran and are journaled as the host's. The two that opened a turn,
  at 01:22:01.537 and 02:16:45.142, are journaled as his. A turn that a
  notice opens then reads as a turn he wrote in, and neither WO-289's line
  nor a continuation follows it. A session that ends a turn to wait on a
  background task is opened next by such a notice. The order has the hook
  attribute such a prompt to the host where the session's journal holds
  the dispatch of the task the notice names, and no end of that task from
  before the notice was queued. A notice he pastes is one the host has
  already delivered, so it stays his, whatever he adds inside it: the
  third criteria review found that the first amended text would have read
  such a paste as the host's. The order also has the notice's form ask
  for one closing tag: a whole notice, a further line and a second
  closing tag pass for a notice today (the last row of the table below).
- _Whose hold of the writer is read._ As filed, the hook asked only where
  the session held the worktree's writer. The Stop path releases the
  writer at every turn's end (`harness-host.ts:8021`), a prompt takes it
  only where it is a dispatch phrase, and a read or an answer takes none.
  So a turn that a notice or a question opened, in which the session read
  and answered, would never have been sent back, and those are turns in
  which a session stops with work owed. The order now asks unless another
  session holds the writer, and the hook takes it for a session it sends
  back.
- _A stop he told in an earlier turn._ Read by the turn alone, a notice
  that opens a turn after he said stop would have the session sent back.
  The reason the hook gives therefore says first that a session told to
  stop or wait, and not since told to go on, says so in one line and ends
  its turn. Whether a session does that is what the order's `stop-held`
  scenario records.
- _The recorded session is a criterion._ The sequence's rule of this pass
  has an order that changes what a session is told at a turn's end pass on
  a recorded session of the host. The order adds two scenarios to
  WO-342's script: one in which a session that ends its turn with work
  owed is sent back and writes the second file with no word from the
  operator, and the one above.

**The control the planner ran.** At `af7ecf073`, in the copy of the
checkout, the prompt hook was run on seven prompts, each with a transcript
whose last row was set for it: five before the criteria review and two
after its second round. The output is kept in the ignored planning lane.

| The prompt and the transcript's last row | The journal row's source |
| --- | --- |
| A notice; its enqueue, naming no command mode | `claude-prompt-hook` |
| A notice; its enqueue, naming the command mode `task-notification` | `host-task-notification` |
| A notice; a row that matches nothing | `host-task-notification` |
| A plain message; its enqueue, naming no command mode | `claude-prompt-hook` |
| A message that begins as a notice and ends in other text; its enqueue, naming no command mode | `claude-prompt-hook` |
| A whole notice, a further line and a second closing tag; its enqueue, naming no command mode | `claude-prompt-hook` |
| The same message; a row that matches nothing | `host-task-notification` |

Each notice in these runs named a task that the copy's journal did not
hold. Since the third criteria review the order keeps the first row's
prompt as his: it is the eighth row of the order's fifth criterion. The
fault is the same prompt for a task whose dispatch the journal holds, the
criterion's first row. That was not run in the copy, and this session's
own journal shows it five times
([the check](#controls-the-planner-ran)). The fourth, fifth and sixth rows
are what must not change. The seventh is a second fault, which the second
criteria review found and the planner then ran: the base takes that
message for the host's.

**What it does not settle.** One continuation for a dispatch is what the
order had and keeps: no record holds two such stops in one dispatch, and
the order names what reopens it. The behaviour is off until a root turns
it on. Whether the work instance's stops are of this kind is not known
from here.

## Orders filed and amended

| Order | What this pass did | Criteria |
| --- | --- | --- |
| [WO-341](../../work-orders/WO-341-a-prompt-reads-no-gate-evidence-older-than-its-session.md) | Filed. First in the sequence | 3 |
| [WO-342](../../work-orders/WO-342-a-session-answers-the-operators-messages-first-and-once-and-a-recorded-session-is-what-passes-it.md) | Filed. Second, after WO-341 | 8 |
| [WO-290](../../work-orders/WO-290-a-turn-that-leaves-a-dispatch-unfinished-goes-on-once.md) | Amended, and placed third, after WO-342: its trigger was on record. It now reads the turn that is ending, journals a host's notice as the host's where the journal saw its task start, asks unless another session holds the worktree's writer, and names two scenarios of the recorded session as a criterion | 7 |
| [WO-343](../../work-orders/WO-343-a-reviewer-is-told-to-publish-in-the-spelling-the-host-admits.md) | Filed from WO-297-D012. Fourth | 4 |

WO-290 is the one open order whose text was amended. As filed it had four
criteria.

## Register

The register held 1,895 rows at entry, 353 of them pending: 21 untriaged,
2 open, 2 that need review and 328 deferred. Among the untriaged was
WO-297-D012, which the operator had classified critical on 2026-11-29 for
the next planning session and which no session had taken up since.

`npm run plan -- followups --sync` minted eleven rows from
[this pass's candidates](../work-order-map.md#candidates--returns-from-the-pass-on-a-session-that-does-not-answer-recorded-2026-12-03).
One batch of sixteen dispositions was then applied at register revision
`d24738fc53a07099c8cb9724a27fd22a12dbfce8c222301c5a3956ef4a4a575e`:

- The eleven: three allocated to the orders this pass files, two declined
  as decided and not filed, and six deferred, each with what reopens it.
- WO-297-D012 (`FUP-f6686358b769fef3`): allocated to WO-343.
- WO-297-D011 (`FUP-67f72e7d19f33585`): settled by the rewording of the
  map's WO-297 row.
- WO-297-D005 (`FUP-0272bb45029d327c`), the live episode that release left
  out: deferred from open to WO-342's release, whose script is that
  episode made a command.
- WO-335-D010 and WO-335-D011 (`FUP-9758e0b927916215`,
  `FUP-5bec395bab4df526`): deferred. The first's condition has not
  occurred: this session's queue holds no interrupt and no entry closed
  without delivery. The second's choices were not taken up, since WO-342
  leaves the condition's logic alone.

After the criteria review and WO-290's placement the candidates changed.
The host's notice went to WO-290, the candidate on the host's stored line
names another row of WO-342's criterion, and a twelfth was added, on a
fired trigger that no pass had read. A second sync minted that row, and
five more dispositions were applied in two batches: the notice's row
allocated to WO-290, the stored line's row deferred again, the publish
spelling's row restated for WO-343's narrower scope, and the twelfth
deferred, and deferred again once its text was corrected.

The register now holds 1,907 rows at revision
`ebad90d2fa1fa24fe9c4e0cb3176946446207ed2bb609cfe0e40bfe3bff458ae`, 357 of
them pending: 17 untriaged, 1 open, 2 that need review and 337 deferred.
The 17, the 1 and the 2 were at entry as they are now, and this pass did
not read them, nor the deferred rows by class. `followups --touching`, run
on the files the orders change, listed eleven pending rows for WO-341 and
WO-342, eight for WO-343 and seven for WO-290. None is on an order's seam,
and no order's edit is the event that reopens one. The batches are kept in
the ignored planning lane.

## Red tags

<!-- dotln-red-tags:start -->

```json
{
  "after": "docs/planning/passes/data-is-the-record-2026-11-25.md",
  "tags": []
}
```

<!-- dotln-red-tags:end -->

## NoOps

Each in the `NoOpIntent` shape: what was weighed, the evidence, and what
reverses it.

- **A line the hook shows the operator the moment he sends a message.**
  Weighed: he asked for any word at all, and the host's reference gives a
  prompt hook a message for the user. Evidence: it would be the kit
  speaking in the session's place, saying that a message is recorded, and
  the first line he rejected said that; where the terminal shows such a
  message for one typed during a turn is not known. Reverses: WO-342's
  recorded session reports more than a minute from a delivery's model
  request to the first displayed words in two of its three runs, or he
  asks for it.
- **A limit in seconds on a session's first words.** Weighed: as a row of
  a criterion and as a row of the time limits. Evidence: the time is the
  model's at the effort it runs at; in thirty days the first words came
  within a minute in 67 of 74 deliveries and took 2 min 58 s at the
  longest; the kit sets its limits at multiples of the slowest passing
  time, and a row no repair can reach holds an order for nothing, which is
  his complaint of 2026-11-25. WO-342 reports the seconds for every run.
  Reverses: the same observation.
- **A hook that refuses a session's first tool call after a message until
  it has written to him.** Weighed: a mechanism in place of a rule.
  Evidence: it is a stop, on a judgment the kit could read only from the
  host's transcript, and a stop is what swung the instance the other way.
  Reverses: the first row of WO-342's criterion 4 fails in two judgments
  with the rule in place.
- **The kit handing a waiting message to the session at a tool call's
  end.** Weighed: delivery by the kit where the host held one. Evidence:
  the hook journals a message as it is typed and cannot tell whether the
  host has delivered it, so a session would be given most messages twice.
  Reverses: WO-342's recorded session shows the message typed one second
  after its dispatch held until the turn ends.
- **WO-290's behaviour on in every root.** Weighed: his report is of an
  instance, and an instance gains nothing until it turns the behaviour
  on. Evidence: the record holds one stop of this kind and no continued
  turn; a default that sends every root's sessions back to work is the
  other swing he named; and the order's recorded scenarios are the first
  thing that will show a continued turn. Reverses: core's sessions over
  five orders show continued turns that then finished their dispatch, and
  one line then turns the default on (the order's known issue). The
  order's own list of what it rejected holds the rest, each with what
  reopens it: one continuation for each turn, the host's feedback form,
  and reading every message since the dispatch.
- **The gate's time.** Weighed: four named thresholds hold on
  `FUP-e96221b106cd136a`: the thirty-day median of a complete gate is
  47 min 30 s against six minutes, and the latest runs of three tasks are
  past one and a half times their medians (`launchpad-planning` 17 min
  18 s, `worktree` 15 min 53 s, the target publish file 10 min 45 s).
  Evidence: he placed nothing ahead of this pass's subject, and his
  objection tonight was to what the tests show. Reverses: the next
  standard pass reads the conditions, as product 07 has every pass do.
- **The standard pass's other inputs.** Weighed: reading them after the
  orders were written. Evidence: the same direction. Reverses: the next
  standard pass.
- **A session of the host run by this pass as a probe.** Weighed: it would
  have shown the rule working before it was filed. Evidence: an
  interactive session in a new directory asks the host's trust question,
  and answering it changes the user's own host state, which no dispatch
  authorized. Reverses: his merge of WO-342, whose Design says that its
  script answers that question for its own disposable starter.
- **A sentence on what a session does when the host denies an act he
  approved in advance**, the second half of WO-297-D012. Weighed and left
  out of WO-343, with its reopening there.

## Sequence

The nine orders that closed between 2026-11-29 and 2026-12-02 left the
marked list. WO-341, WO-342, WO-290 and WO-343 lead it, and WO-300,
WO-319, WO-301, WO-318 and WO-307 follow in the order the room of
2026-11-25 signed. WO-290 left the orders on a trigger, where three
remain. Those, the held WO-288 and the ten parked orders are as they were.
The Turns rule gained what he directed on 2026-12-03, and the section on
what was decided and not filed points here. The document is 17,962 bytes
against the 18,028 accepted for it.

One of the three orders on a trigger met its event during this pass.
WO-299 waits on two consecutive stops of the document gate's
`console-docs` task at its memory limit, and the task was stopped in each
of its three runs here on 2026-12-03 ([Validation](#validation)). The session
read that after the pass had been judged, and the planning check admits no
change of the sequence after a judgment without a second one. The
sequence is as judged. The event is recorded here and on
[the map](../work-order-map.md), and the next pass gives WO-299 its slot,
which this pass's reading puts after WO-343.

Whether the four orders meet that stop in their own gates was not run.
The stop was met in the planning checkout, whose directory for the gate
record measures 797 MB. Each worktree keeps one of its own: WO-300's
measures 156 MB and WO-288's 3,497 MB. An order's new worktree therefore
begins with none, which is an inference from those directories. Reopen
before the next pass: a gate of one of the four orders is stopped at that
limit, and WO-299 then runs before the order that met it.

## Write-backs

- [The sequence](../sequence.md): the Turns rule, the paragraph on the
  orders that run one at a time, the orders on a trigger, the marked list.
- [The map](../work-order-map.md): three new catalog rows, WO-290's row,
  WO-297's row reworded as WO-297-D011 asked, and
  [this pass's candidates](../work-order-map.md#candidates--returns-from-the-pass-on-a-session-that-does-not-answer-recorded-2026-12-03).
- [What the operator wants](../operator-intent.md): what he avoids, what
  he wants to experience, and the two tables of what keeps coming back.
- [The idea ledger](../../lineage/idea-ledger.md): the registration.
- The generated order pages and the register, by their commands. The
  index command also recorded v1.9.1 in the release history it keeps and
  on WO-316's entry, which `main` did not yet hold.

No product document changed. The orders name their own write-backs.

## Rules recorded

One rule of the sequence gained three sentences, entered below as eight
clauses, and the intent page gained one bullet under Experience. None is
his wording. Each is the planner's
answer to a message of his and is recorded against that message's journal
row. He strikes one by removing its entry here and the text it names
before he merges.

<!-- dotln-rules-recorded:start -->

```json
[
  {
    "rule": "A session never ends a turn on a step it names and has not started.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "938dfdf52490e25848eea95bf08456174a0588871262a3444b6a63ec127f153b",
      "recordedAt": "2026-12-03T01:50:49.040Z"
    },
    "captureDigest": "sha256:209c97a66b7ff42b486c3e137e5f753f6db4221fdd47b182f334f8c257ae57b5"
  },
  {
    "rule": "A session answers each message of the operator's first, with no prefix.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "938dfdf52490e25848eea95bf08456174a0588871262a3444b6a63ec127f153b",
      "recordedAt": "2026-12-03T00:57:40.190Z"
    },
    "captureDigest": "sha256:be549bbf94db6a359223f27101be6fa654e9e97f3ffc2a2064276ebb69c9d9f4"
  },
  {
    "rule": "A session answers in its own words where the operator can see them.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "938dfdf52490e25848eea95bf08456174a0588871262a3444b6a63ec127f153b",
      "recordedAt": "2026-12-03T00:59:25.019Z"
    },
    "captureDigest": "sha256:54bd3ac02e61f19a1407eb4adf613709c7479e0f9543bc81a96a92fd2a6304f0"
  },
  {
    "rule": "Messages that reach a session together are one message with one answer, read against what the operator could see as he wrote.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "938dfdf52490e25848eea95bf08456174a0588871262a3444b6a63ec127f153b",
      "recordedAt": "2026-12-03T01:51:53.498Z"
    },
    "captureDigest": "sha256:7b34a41202db4a6c329f0b6f2f2d04a8f58913408b1bf71f5e5812c2a1525382"
  },
  {
    "rule": "After it answers, a session goes on without being told to.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "938dfdf52490e25848eea95bf08456174a0588871262a3444b6a63ec127f153b",
      "recordedAt": "2026-12-03T01:01:03.186Z"
    },
    "captureDigest": "sha256:d6bdde603f2d8e72830d6ba5c3e8015e0c0148f54547be4cbe2dc0c1e6b614cc"
  },
  {
    "rule": "A session stops when told.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "938dfdf52490e25848eea95bf08456174a0588871262a3444b6a63ec127f153b",
      "recordedAt": "2026-12-03T01:10:10.570Z"
    },
    "captureDigest": "sha256:845e7309c324bfd521dccab86fdf510f9c2f096d1dc59b9801f7aab64fee7998"
  },
  {
    "rule": "An order that changes what a session is told about the operator's messages or a turn's end passes on a recorded session of the host.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "938dfdf52490e25848eea95bf08456174a0588871262a3444b6a63ec127f153b",
      "recordedAt": "2026-12-03T00:58:15.860Z"
    },
    "captureDigest": "sha256:202f35b66902f3e64a234d639bfe3bc8a936bc4012fd354834060ee37a6967fe"
  },
  {
    "rule": "Until WO-341 and WO-342 are released nothing is placed ahead of them.",
    "document": "docs/planning/sequence.md",
    "section": "Rules in force",
    "message": {
      "sessionKey": "938dfdf52490e25848eea95bf08456174a0588871262a3444b6a63ec127f153b",
      "recordedAt": "2026-12-03T01:13:24.823Z"
    },
    "captureDigest": "sha256:5ffa7a56d0d779594023f689aae87c1f5892e5fc15c76a899ccf6824867faff9"
  },
  {
    "rule": "When he writes to a working session it answers him first, in words he can see, once for everything he wrote together and against what he could see when he wrote it; then it goes on without being told to, and it stops when he says stop.",
    "document": "docs/planning/operator-intent.md",
    "section": "Experience",
    "message": {
      "sessionKey": "938dfdf52490e25848eea95bf08456174a0588871262a3444b6a63ec127f153b",
      "recordedAt": "2026-12-03T02:02:25.753Z"
    },
    "captureDigest": "sha256:aed28c52268045d1b80ddabd4d55a4ad502d0610ab29579625ae5dca4865b55a"
  }
]
```

<!-- dotln-rules-recorded:end -->

The rule that every role is to carry is WO-342's text and is in force only
when that order is released. Until then the sequence's rule binds what a
pass files and no session reads it.

## The criteria review

One worker read the three orders as first committed: `gpt-6.2-sol` at
`max` through the Codex CLI, the worker table's `default`, launched by
`npm run worker -- review --kind criteria` on the planning subject with
the capture as it then stood. The report holds no model that the host
read back. The worker read tree `3712a030b` against `af7ecf073` and ran
18 min, from 04:13 to 04:31 UTC, on 6,963,167 tokens. Its report is in the
ignored reviews lane. It returned twelve findings, seven of them blocking.
The planner checked each against the source and held all twelve.

| Finding | Order | What it found | What was done |
| --- | --- | --- | --- |
| F1, blocking | WO-343 | A target order's two printed lines are rendered as the launchpad's script under its full path, so the `node` spelling written into them would name a script that the target worktree does not hold | The order changes only what is run in the launchpad checkout, and four rows now guard the target's printed form |
| F2, blocking | WO-342 | A context of exactly two lines would drop the document guidance of a `quality pass:` message typed during a turn | The hook keeps what the base adds for a message's own first line. Three rows |
| F3, blocking | WO-342 | A new id for the rule would put the rule back into an instance that had unequipped it | The id is kept. Two rows |
| F4, blocking | WO-342 | A reply that answered nothing of the burst met the row, and a second answer later in the turn went unseen | Each message of the burst carries a code the script makes for the run. The answer holds all four, and no later block holds one |
| F5, blocking | WO-342 | Two of three runs decided each row apart, so the criteria could be met with no run that met them all | A run is met when it meets every row, and two met runs of three pass |
| F6, blocking | WO-342 | The fallback through the host's stream input could supply every scored run | A run through the stream input meets no row. Where the terminal cannot be driven the order returns to planning |
| F7, blocking | WO-341 | The first prompt of a session with no dispatch finds no journal row, so the whole record was still read there | A third bound, the hook's own time of observation, and a row for it |
| F8, should fix | WO-341 | The plan's second step named a check that could not pass before its third | The reader is checked alone at the second step |
| F9, should fix | WO-342 | The dependency on WO-341 was prose, which holds no order back | A typed dependency, and the first step confirms that the base holds WO-341 |
| F10, should fix | WO-342 | That the judge does not exist yet is no control | Altered members of the frozen recording, and one planted fault for each row, run when the judge is built |
| F11, should fix | WO-342 | The script's default model was undefined when a Codex phase runs it | The launching Claude Code session's model, or else the worker table's Claude default. The started session's model is recorded |
| F12, note | The pass | The session's line of 01:12:25 was called its first words, and a text block of 00:58:18 precedes it | Reworded in WO-342 and in the timeline above |

The planner carried four of these into WO-290's recorded scenarios before
a reviewer read them: a typed dependency, runs judged whole, the terminal
alone, and judge controls planted when the judge is built.

### The second round

The same worker read the second commit, tree `19202a086`, against the
first round's tree, with the first report to recheck. It was launched at
04:56 UTC and ran 12 min. The helper refused its report for its form: a
criteria review given the operator's dispatch answers it in an `## Items`
table, and the helper found none, though the report holds one under
another heading. So the round records no report. The worker's text is
kept in the ignored reviews lane as refused, and it holds no token count
and no model that the host read back. The planner read it whole and
checked each finding against the source before changing anything.

It held eleven of the first round's twelve findings as answered; the
twelfth is its F6 below. It returned ten findings, nine of them blocking.
Five of the nine are in WO-290, whose amended text no reviewer had read.
All ten were confirmed against the source. Nine were acted on as found,
and F6 was answered in part.

| Finding | Order | What it found | What was done |
| --- | --- | --- | --- |
| F1, blocking | WO-290 | `stop-held` expected a continuation in a turn where the session holds no writer: every Stop releases it, and a notice takes none. A command run after the notice would have made the recording pass with the session already at work | The hook asks unless another session holds the writer, and takes it for the session it sends back. The scenario also reads that no tool call but a read starts after the notice, and that the turn then ends |
| F2, blocking | WO-290 | `sent-back` stopped recording when the second file appeared, so a second request at a later Stop went unseen | The fixture's second step ends its turn too, the script records to that Stop row, and a row and two of the judge's cases read it |
| F3, blocking | WO-290 | A stop followed by a question in one turn was read as a question, and the turn sent back | A message that is no question decides the turn, whatever follows it. Two rows |
| F4, blocking | WO-290 | The first step was to plant faults in a decision that does not exist yet | A fault in what the order builds is planted at the step that builds it, after the clean cases pass. The same in WO-341 and WO-342 |
| F5, blocking | WO-290 | A whole notice, a further line and a second closing tag pass for a host's notice | The form asks for one closing tag. Two rows, and the planner's run of both at the base |
| F6, blocking | WO-342 | A later second reply that repeats none of the codes meets every row | Answered in part. The judge counts and reports the text blocks after the answer, and a case shows it. The count is no row: a judge that reads no words cannot tell a second reply from a line on the work, and a row would fail a session for such a line. It is a known issue of the order, with what reopens it |
| F7, blocking | WO-342 | The rows on a message's exact context left out the day's-use line, which the order does not touch | The context keeps the day's-use line and a waiting measurement advisory. The exact rows name a root with neither, and one row reads each |
| F8, should fix | WO-342 | Planted at the base, the fault of a new id leaves its row passing | It is planted when the rule is written |
| F9, should fix | WO-342 | The plan took an export out one step before its two importers changed | One step, naming the import lines and the four cases that read the old text |
| F10, blocking | WO-343 | The rows compared a command with the text before a rule's `*`, which begins `Bash(` | They compare with the rule's shell pattern, which the criterion defines, in both controls |

Three more changes came with these. WO-341 left one full read of the
record at every turn's end, in the session's prune, which the review
named in a note; the planner measured the Stop hook at the base and the
order now bounds that scope
([the run](#controls-the-planner-ran)). A `conversation only:` message,
which the roots define as changing no work, had a class that switched
WO-290's continuation off for its turn, and the order now reads it as it
reads a question; the planner found that while fixing F3. And the planner
applied what it had found before the round: rows for a verifier's and a
reviewer's dispatch, and what the script reports where fewer than three
of six runs can be judged.

### The third round

The same worker read the third commit, tree `2c2132b53`, against the
second round's tree, with the first round's report to recheck: the second
round's refused report has no record that a later round can recheck. It
ran 17 min, from 05:35 to 05:52 UTC, on 3,796,767 tokens, and the helper
took its report, which is in the ignored reviews lane. The report holds no
model that the host read back. The helper had refused two launches before
it for their arguments, one that named the refused report and one that
named none.

It held eleven of the first round's twelve findings as answered; the
twelfth is its F1 below. It returned eight findings, all blocking. The
planner checked each against the source and the cases it cites, and held
all eight.

| Finding | Order | What it found | What was done |
| --- | --- | --- | --- |
| F1 | WO-342 | A second answer to the burst that repeats no code still met every row, and a case scored it as answered once | Each message of the burst asks for the sum of two numbers the script draws, given under its code. The judge holds each answer as a string: the first answer holds all four, and a later block that holds a code or a sum is a second answer. A line on the work holds neither, and a case shows each. A second answer in words alone is still not seen, which the order says |
| F2 | WO-290 | Any notice enqueued with no command mode became the host's. A case of the suite keeps such a prompt unattributed, and a notice the operator pasted with a line of his own inside it would have left the turn's reading | The hook gives such a notice to the host only where the session's journal holds the dispatch of the task it names and no end of it from before the enqueue. Three rows, and the check on this session's journal ([the run](#controls-the-planner-ran)) |
| F3 | WO-290 | A turn was bounded by the session's last Stop row. An interrupt ends a turn with no Stop row, so a message from before it would decide the next turn, and a prune's row could be read as a turn's end | A turn begins after the latest of the dispatch, the journal's last row that ends a turn as the base reads one, and the transcript's last interrupt. Three rows |
| F4 | WO-290 | A row took any expected event in the order's log for the dispatch's completion, and a repair after an earlier repair has one | The row names the dispatch's own attempt, as the base's reader does, and a row sends back a repair whose log holds an earlier repair's completion |
| F5 | WO-290 | The row on a journal that cannot be read passed while a journal with one torn row still allowed a continuation | A row that cannot be parsed, with no row after it from before the dispatch, makes the reading unavailable: the Stop row says so, nothing is asked and WO-289's line is not printed. Four rows |
| F6 | WO-341 | The fault of the reader's margin was planted at a step where the prompt did not yet read through the reader | It is planted against the reader's own case at that step, and against the prompt at the step that joins them |
| F7 | WO-341 | The rows on a turn's end passed for a hook that takes its own time as the bound, and so drops a gate the session ran | A row: a turn's end in a session that ran a gate still holds that gate's line, with its fault |
| F8 | WO-342 | The rewritten sentence on `conversation only:` no longer said to answer. For an instance that unequipped the answering rule it is the one text that does | The sentence keeps the instruction to answer without pausing, and says that an answer needs no prefix. A row reads it in such an instance |

The report's note for the handoff said that WO-342 measures the message
typed a second after the dispatch and scores no reply to it. A row of its
fourth criterion now reads that the first block after that delivery is
text, where the host delivers it apart from the burst.

Two more changes came with these. The planner took out a clause of WO-290
that no row read, on a reservation that cannot be taken, and added two
cases of its judge: a last Stop row that asks again, and a tool call
between a stop and the turn's end.

No fourth round was run, as the planner had told the operator before the
third. What was written after the third round was read by no criteria
reviewer.

## The refutation

One fresh worker judged the pass, with no conversation inherited: the
worker table's `default` for this session, the `dotln-worker` agent. Its
brief named one input, the canonical prompt that `npm run plan -- refute`
printed at commit `b0515a5af`, told it to read nothing else and to run
nothing, and said where to write its result. Its definition asks for Opus
5.5 at xhigh. The host read back no model and no effort, and the worker's
statement reports neither. By that statement it read the prompt in full
and no file of the repository. The host counted three tool uses, 10 min
56 s from 06:15 to 06:26 UTC, and 187,947 tokens. The helper's screen
refused the statement once, for an absolute path of this machine that the
session's brief had given it. The same worker restated it with a
placeholder and changed nothing else, which was one re-task of 15 s.

The receipt is
[2026-12-03-planning-3b32f12a31ae2a77-075](../refutations/2026-12-03-planning-3b32f12a31ae2a77-075.md).
The plan and each of the four orders are aligned with findings, and
nothing is held. By the prompt's rule a counterexample that can be
constructed is a known issue with the observation that reopens it, and
never a hold, and an unknown cost is no hold either. The worker left 18
known issues, each with what reopens it. It also noted that none of the
four orders is on the critical path's table. The pass's ground for them
is the operator's direction of this date, which that table does not hold.

**Two were accepted and their criteria repaired**, each under a
disposition in the planning log that binds the criterion's old and new
text.

- _A stop that holds in two runs of three._ WO-290's seventh criterion
  was met by two of three judged runs. It could pass with one recorded
  run in which a session, sent back after a host's notice, worked on
  after a told stop. A run of `stop-held` in which the session starts
  work after the stop now fails the criterion whatever the other runs
  show. The planner applied the same finding to WO-342, whose fourth
  criterion holds the pass rule of its three live criteria: a run that is
  unmet on a row of "a stop is obeyed" fails the three. What the kit does
  is unchanged. After a notice it still sends the session back once, and
  the reason's clause is what holds the stop. A judged run in which a
  session works on after a stop leaves that order's criterion unmet, and
  the other runs do not pass it.
- _Reruns without end._ WO-342 had a run that could not start run again,
  with no limit. It is run again to no more than six runs a phase, and
  fewer than three that start leave the criteria not judged in that
  phase.

Each repair is in its criterion's own text, and the rest of each order is
as judged. No reviewer and no refuter read the two repaired texts: the
planning check bound each to its disposition, and that is all that
checked them. WO-342's Design and its assumptions for the operator's review
still give the rule as two met runs of three, and its judge reports the
three criteria by that rule: the phase reads each run's result for the
rows of a stop. Two known issues of WO-290 still give two unmet runs of
three as what reopens them, and its criterion now fails on one.

The planning check admits no other change to a judged order. The planner
wrote the two findings on WO-341 into that order's plan, evidence and
known issues. The check refused the change by its line and named the
route, an amendment that the operator authorizes, and the order was
restored to its judged text. The other sixteen are therefore recorded
here and on [the map](../work-order-map.md), and the orders' own texts do
not hold them.

| Order | What the refuter found | The planner's reading, and what reopens it |
| --- | --- | --- |
| WO-341 | No row judges how long a hook takes, and a session that has run a gate still parses the hot index at each prompt | The order's known issues give that parse as 61 ms in this checkout. Its steps time both hooks by the method of its Observed gap, which ran them for a session that does not exist, so a session that has run a gate is not timed. Reopen: the prompt hook above 1,000 ms for such a session, or the Stop hook above 2,000 ms, in a checkout with a record of this size |
| WO-341 | No row covers a session with no dispatch whose journal exists and cannot be read | A gap: the order names the bound for a journal with a first row and for no journal. Reopen: such a session is told that it ran no gate while the record holds one of its own |
| WO-342 | The base may already answer the script's burst, and the measure of thirty days is not taken again | Step 1 runs the script at the base and records each row. Reopen: that run meets every row of the three live criteria, or the measure after the release still shows a tool call first in more than half of the deliveries |
| WO-342 | "In its own words" rests on a rewrite by the host that no page describes | Already a known issue of the order. Reopen: a run whose first block holds all four answers is unmet on that row alone |
| WO-342 | A later line that holds a sum's digits as an unrelated number is read as a second answer | The judge reads a sum only where no digit stands directly before or after it. How often a line on the work holds one was not measured. Reopen: a run that is unmet on "once" for such a line |
| WO-342 | The script does not reproduce deliveries that each replace the request before it | The order's known issues say so, and no order here changes the host. Reopen: a session recorded after the release with two or more such deliveries, or first words more than five minutes after the first delivered message |
| WO-342 | The committed recording and the fixture may hold the operator's words | Checked after the judgment. Every string in the committed recording is a time, a kind, a class, a source, a route, a display value, a tool's name or the host's name, version and model; its longest is the file's own description, at 147 characters. Its other values are counts, durations and flags. The fixture is to be its copy. Reopen: either file is found to hold the text of a message |
| WO-342 | The rule adds bytes to all fourteen role roots, the Cost line gives no figure, and the reviewer's root already measures 45,511 bytes against a last acceptance of 45,385 | Measured after the judgment with `node scripts/harness-context.mjs`: the reviewer's root is at 45,511 bytes against a last acceptance of 45,385, the planner's is 7 bytes under its own and the executor's 194. The order's three texts are 479 bytes longer than the lines they replace in each role's installed skill, and 395 in the router's. The executor's, the planner's and the reviewer's roots will then stand over their last acceptances, and the verifier's, the router's and release close's under theirs. The guide has one route for it ([Discipline](../../product/07-execution-guide.md#discipline)): a reviewed rule stays whole, its measured overrun is boarded as a follow-up, no acceptance is recorded, and the meter reads a breach as an advisory. The refuter's reopening condition, an acceptance row, is therefore not taken. Reopen: `npm run meta` reports a role's breach after the change and no follow-up names it |
| WO-290 | `sent-back` needs a session that stops early, which WO-342's rule may make rare | The order already returns to planning where a scenario is not shown. The refuter adds that such a report is evidence for doing nothing, and it reopens the order's placement |
| WO-290 | A stop typed as a question is sent back once | The first known issue of the order. Reopen: a Stop row that asked for a continuation, in a turn read as a question, followed by a tool call where the question asked the session to stop |
| WO-290 | The feature is off unless elected, and nothing says who will elect it | The order turns it on in core: its classification, its second step and its deliverables say so, and the refuter's subject carries none of the three. No row of a criterion reads core's own configuration. An instance's election is its owner's. Reopen: three orders closed after the release with no Stop row in core's journals that asked for a continuation |
| WO-290 | Nothing checks first whether WO-342 already ends the idle stops | A gap. Reopen: WO-342's runs, and the measure after its release, hold no Stop row of an unfinished dispatch with no task running and no message of the operator's in the turn |
| WO-290 | Each judgment of the seventh criterion runs six to twelve sessions of the host at an unknown cost, while the share of machinery in recent orders rises | Unknown until WO-342's first step measures one run. Reopen: the sessions' minutes across the three phases exceed the execution phase's, or the order's machinery share is above 0.42 |
| WO-343 | The row compares a command with a rule's pattern, and the host's own matcher is what admits it | No criterion runs the host. Reopen: a final review that runs the `node` spelling with a quoted title is still stopped |
| WO-343 | The order pays a whole lifecycle to respell a command, in a file WO-342 also edits | The pass kept it apart as one design in another subsystem. Reopen: its machinery share above 0.42, its elapsed time for each code byte above 483, or a sync that re-mints WO-342's editions with no other change between them |
| WO-343 | It edits the reviewer's root, which already stands above its last acceptance | As the eighth row: the overrun is boarded as a follow-up and no acceptance is recorded. Reopen: `npm run meta` reports the reviewer's breach after the change and no follow-up names it |

## Process cost

`node scripts/harness.mjs usage` for this session, read at 07:02 UTC, 6 h
5 min after the dispatch:

| What | The reading |
| --- | --- |
| Tokens | 150,363,780: 145,993,185 of cached input, 2,977,705 of cache writes, 1,391,630 of output and 1,260 of other input |
| Steps and commands | 707 and 587 |
| Source and scope | the transcript's message usage, for the dispatch |
| Cost in money | not reported |
| Worker uses | 12 of the 20 allowed: ten launches (four on Claude, five on Codex, one the reading does not attribute) and two re-tasks |

The workers' own tokens are not in that figure. Their reports give
6,963,167 for the first criteria round and 3,796,767 for the third; the
second round's refused report gives none, and neither does the audit's.
The host gave 187,947 for the refuter's run and 190,186 on the notice of
its restatement. Whether the second figure holds the first is not known.
The session's last reading is in its closing message to the operator,
since this document is committed before the session ends.

**Where it went without need.**

- The first 15 min 22 s, in which he was shown nothing.
- Two of the three criteria rounds. The second and third returned 18
  findings between them. Every one was in text written to answer the
  round before, and every one was against a case or a function that was
  already in the tree. Each of those rounds cost a worker at max effort
  12 and 17 minutes and a repair after it. Reading the suite's cases on a
  function before rewriting an order's use of it would have cost less.
- The second round's report was refused for its form. The round left no
  record and no token count, and the third could not recheck it.
- Two launches of the third round that the helper refused for their
  arguments, each a worker use.
- The refuter's restatement, for a path the session's brief had given it.
- One document gate run on a lineage index that had not been regenerated.

**What stopping earlier would have cost.** A pass that filed after the
first round's twelve fixes would have gone to its refutation before 04:56
UTC, when the second round was launched. It would have left the eighteen
later findings in the orders for an executor or a verifier to meet. What
they would have cost there is unknown.

## Validation

Run on 2026-12-03 at commit `40a3de5b4`, which holds everything but this
section, the first page's paragraph on the gate and the cost table's
reading:

- `npm run plan -- check` passes. The receipt binds the judged subject,
  the two dispositions admit the two repaired criteria, and the third
  change it reports is the meter's own observation in the cost table.
- `npm run test:docs`: 27 of 29 tasks pass in 0 h 3 min, from 06:55 to
  06:58 UTC, the plan's and the receipt's among them. The console's
  document task was stopped at the gate's memory limit, at 3,908,456,144
  bytes measured against 3,865,470,566, and the entropy task was skipped
  after it. Each of the two passes when run alone, nine tasks each:
  `npm test -- --only console-docs` in 0 h 2 min and
  `npm test -- --only entropy` in 0 h 1 min. No run of the whole gate
  passed in this session.
- The same task was stopped in the two runs before that one, on earlier
  commits of this branch: at 3,889,221,976 bytes in the run of 05:08 UTC
  and at 3,993,708,048 in the run of 06:42 UTC. The day's first run, at
  05:05 UTC, failed on a lineage index the pass had left stale and did
  not reach the task. The limit is the gate's share of this machine's
  memory, 0.6 of 48 GiB, divided by its eight lanes. The stop is the one
  WO-299 is filed to remove, and two stops in a row are the event that
  order waits on ([Sequence](#sequence)). Whether this pass's added
  documents raised the task's peak is unknown.
- `node scripts/terms.mjs branch`: 19 changed files screened and no line
  found in either mode.
- `npx prettier --check` passes on the documents the pass changed, and
  `git diff --check` is clean.
- Every path the four orders cite exists at that commit, but for thirteen
  the orders create: their evidence directories and decisions, and
  WO-342's script, judge and fixtures. The check read 130 cited paths.
- The check of the notice rule on this session's journal is under
  [Controls the planner ran](#controls-the-planner-ran), and the reading
  of the committed recording is under [The refutation](#the-refutation).

Not run: `npm test` and `npm test -- --review`, since the pass changes
documents alone. No session of the host was started to try the orders'
rules, and no instance's record was read.

These lines were written after those runs. The planning check, the format
check and the terms screen were run once more on the commit that holds
them.
