# WO-335 — A prompt reports that its session had recorded no end to the turn before it (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor high; verifier high; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** patch. When the prompt hook observes a message
of the operator's and the session's journal shows that the turn before it
has recorded no end, the hook adds one line of fact to that message's
context. The line states what the journal shows and makes no claim about
when the message was written or what a reply saw. No refusal is added.
Assigned at activation under the standing opt-out default.
**Cost:** Removal line: deletes nothing from the source. It removes a
correction the operator makes by hand, when a session answers a message
he sent during a turn as though he had read the reply that followed.
Adds one line of context under one condition and about eight cases. Adds
no command, no record type and no stop. It is worth its addition because
the operator asked for it by name and it costs one line.
`packages/skeleton/src/harness-host.ts` is a registered evidence
source: the editions it stales are re-minted with `npm run sync`. One
complete review run at handoff.
**Nomination provenance:** the operator's message of 2026-11-23 (ignored
capture SHA-256
`3ffc5079c83d649f33b881817d99b3bc64acdb4fd4e26d12d52bc116bf9bb07c`): a
session had answered a message as though he wrote it in reply to the
session's own last reply
([the timeline](../planning/passes/the-kit-keeps-working-2026-11-23.md#a-message-sent-while-a-turn-was-running)).
**Depends on:** none.
**Recommended placement:** directly after WO-289. It waits on no order.

**Objective:** A prompt can report the absence of a recorded turn end.
When the prompt hook observes an attributable message of the operator's
and the session's journal holds no Stop after the prompt before it, the
message's context says so, with the time the hook observed it. The line
says nothing of when the message was sent, of whether a turn was running,
or of what the operator had read.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):**

- The prompt hook journals each message as `OperatorMessageObserved` with
  a route, a class and a source that tells the operator's prompt from a
  host's task notification and a worker's hand-back
  (`recordOperatorMessage`,
  `packages/skeleton/src/harness-host.ts:1793-1836`).
- The route is read from the last row of the host's transcript
  (`promptRoute`, lines 1718 to 1792). The pass of 2026-11-23 found it
  `unknown` for all eight messages the operator typed in one session of
  Claude Code 2.1.330, since the host wrote its queue row after the hook
  had run.
- The same journal holds a row for each run of the Stop hook
  (`finished: true`, lines 7619 and 7620). A prompt row with no Stop row
  after it is a turn that has recorded no end.
- No context the hook gives a message says any of this. It gives an
  unprefixed question its two pathways (line 7448) and names no time.
- The host does not run the Stop hook when the user interrupts, so a
  prompt row with no Stop row after it can also be an interrupted turn.
  The transcript shows an interrupt as a user row
  `[Request interrupted by user]` (`promptRoute`, lines 1772 to 1776).

**Design (scope discipline):**

- **One line of what the journal shows.** Where the journal holds an
  earlier prompt row of this session with no Stop row after it, and the
  transcript holds no interrupt after that prompt, the hook adds the line
  below to the message's context, with the time the hook observed the
  message.

  ```text
  DotLn: at hook observation time <time>, this session had no recorded Stop after its preceding prompt.
  ```

- **No claim beyond it.** The line does not say when the operator wrote
  the message, whether a turn was running or what any reply was written
  without. Only the host's own observation of queueing would support a
  queued label, and a route of `unknown` supplies no timing
  (`promptRoute`, lines 1718 to 1792). A session compares the time with
  its own replies.
- **Nothing where the record is not there.** A message that opens a turn,
  a message after an interrupt, a host's notification, and any message
  where the journal or the transcript cannot be read get no line.
- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

Rejected:

- _Saying that a reply sent after that time was written without the
  message_, as round 6 had it. Two seats showed that the hook's row
  records when the hook observed a message, and that this proves neither
  when it was sent nor what the model had seen.
- _Deciding from the route alone._ The route was `unknown` for every
  typed message in the session that was observed.

**Execution plan (the executor follows these steps in order; observed at
`77b5fc11e`, 2026-11-28):** A step's check is one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`.

1. The controls, before any source changes. Write the cases of criterion
   1 and run each alone. The first row fails at the base, and each other
   row is shown failing under its named fault. A row that does neither
   goes back to planning with its output, and the order stops.
2. `harness-host.ts`, the prompt hook's context.
3. `node scripts/harness.mjs emit`, `npm run sync`, `npm run meta`.
4. Write-backs, then the handoff sequence of §Discipline.

**Deliverables:** the line and its condition; the cases; the write-back.

**Acceptance criteria (all required)**

1. A prompt reports the absence of a recorded turn end. Supported
   input: the prompt input the host sends, with the session journal the
   kit's own hooks wrote and the host's transcript. Command:
   `npm test -- --only harness-fixtures`, cases of
   `scripts/test-harness.mjs`.

   | Given | Then |
   | --- | --- |
   | the journal holds an operator's prompt row of this session with no Stop row after it, and the transcript holds no interrupt after that prompt | the message's context holds the Design's line with the time the hook observed the message |
   | the same journal, and the transcript holds an interrupt after that prompt | the context holds no such line |
   | the journal holds a Stop row after the session's last prompt row | the context holds no such line |
   | the journal holds no earlier prompt row of the session | the context holds no such line |
   | the message being observed is a host's task notification | the context holds no such line |
   | the session's journal cannot be read | the context holds no such line |
   | the host's transcript cannot be read | the context holds no such line |

   Control: row 1 fails at the base, where the hook gives a message no
   line that names a time (checked: `harness-host.ts:7448` is the one
   context it adds to an operator's message, for a question). Rows 2 to 7
   hold at the base and each fails under the fault that adds the line to
   every message; the executor's first step plants it and records each
   row failing.

**Preflight:** `npm test -- --only harness-fixtures`,
`npm test -- --only skeleton`.

**Evidence gate:** under `docs/evidence/WO-335/`: the decisions, with the
control's failing output; the handoff's complete run, review run and
document gate; and one recorded session in a starter updated to this tree
in which the operator sends a second message while the first is being
answered: the journal's rows and the context the second message received.
The session is evidence and no criterion.

**Write-back duty:** `docs/product/07-execution-guide.md`, "Discipline"
(what the line says and what it does not). The release's Read before
upgrading names the line.

**Known issues and carry-ins:**

- The line rests on the prompt hook running when the message is sent, which the pass of 2026-11-23 saw in one session of Claude Code 2.1.330 and no page of the host states. Reopen: a recorded session shows the hook's row for such a message written after the host delivered it; the line is then wrong and is removed.
- A turn that WO-290's continuation keeps going has a Stop row behind it, so a message sent during it gets no line. Reopen: WO-290 is released and such a message is misread.
- `promptRoute` returns `unknown` for a message the operator types. This order does not change it.

**Non-goals:** the route's reader; any claim about when a message was
written; any change to what a session does with a message.

**Operator-review assumptions:** the line states only what the journal
shows.
