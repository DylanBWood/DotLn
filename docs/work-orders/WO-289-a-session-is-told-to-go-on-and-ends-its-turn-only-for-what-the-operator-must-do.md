# WO-289 — A session is told to go on, and a turn that ends with work owed is recorded (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** minor. The texts the kit gives a dispatched
session say one thing: go on, and end a turn to wait only on the operator's
pause or stop, on a block that is the operator's alone, or on a task of the
session's own. The author's rule on a blocked turn is rewritten under its
own id and stays the author's. The executor's two supports announce and go
on. An advisory says what was found and that the work went on, and asks the
operator for nothing. The Stop hook records whether a turn ended with its
dispatch unfinished, and says so in one line. No refusal, failing check or
fixed figure is added. Assigned at activation under the standing opt-out
default.
**Cost:** Removal line: deletes 138 bytes of the executor's root (the words of
two supports that offer a pause) and the sentences that ask the operator to
authorize, wait or run a command from three advisories. Adds 5 bytes to
each of five other roots, three fields to a journal row that exists, one
line to a hook message that exists, and about fourteen cases. Adds no
command, no record type and no stop. Over the seven roots the net is 108
bytes fewer.
By Astra's measure of round 7 the planner's root with its floor
stands at 34,864 bytes of a ceiling of 34,876, so 12 bytes are free; this
order adds 5 there and changes no instruction file. I did not measure that
again, so the executor records each root's bytes before and after.
`packages/skeleton/src/loadouts/contributor.ts`,
`packages/skeleton/src/loadouts/executor-supports.ts`,
`packages/skeleton/src/stops.mjs` and
`packages/skeleton/src/harness-host.ts` are registered evidence sources:
the editions they stale are re-minted with `npm run sync`. No file of
`FEEDBACK_SOURCE_PATHS` is edited. One complete review run at handoff.
Wall-clock, tokens and steps are unknown until run.
**Nomination provenance:** the operator's planning dispatch of 2026-11-23,
item 3 (ignored capture SHA-256
`0c80efbd379f8ab2ec03fe24a966d335faed0e8d35fc2b3cd9eb5770d075a270`): his
work instance's sessions say one thing and end the turn, each time with a
question. Core's record holds the same failure as WO-287-D090 and
WO-288-D168
([the pass of 2026-11-23](../planning/passes/the-kit-keeps-working-2026-11-23.md#why-a-session-stops-and-asks)).
The room the operator convened re-cut the order against `main`, cut it to
one design in round 8, and gave it the record that WO-290 waits on.
**Depends on:** none.
**Recommended placement:** after WO-291. It waits on no order.

**Objective:** A session that has been dispatched keeps working until its
dispatch records its completion. It takes the route it would recommend and
ends a turn to wait only where the operator said to pause or stop, where
something only the operator can do blocks it, or where it waits on a task
of its own. The texts the kit gives it at the moment of choice say so. When
a turn ends with work owed all the same, the kit records it, so the next
decision about such turns rests on a count and not on the operator finding
an idle session.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):**

- The executor is told to make room for the operator before it acts.
  `operatorCheckIn` in
  `packages/skeleton/src/loadouts/executor-supports.ts` (lines 36 to 40)
  has it "offer a reasonable opportunity for steering through available
  asynchronous input or a turn boundary", and `intentToAct` (65 to 69) has
  it proceed "after current work and a reasonable steering opportunity".
  Both are on by default (81 to 90), and both emitted executor roots carry
  them (`.claude/skills/dotln-executor/SKILL.md`, lines 62 and 63). The
  hook's dispatch context ends "before any tool call."
  (`packages/skeleton/src/harness-host.ts:1176`), and the briefing repeats
  the announcement (`scripts/lib/executor-readiness.mjs:62-65`).
- The one shared rule on ending a turn tells a session to end it.
  `blockedTurn` in `packages/skeleton/src/loadouts/contributor.ts` (118 and
  119; the rule row at 225, author layer, every role) reads "state the
  block and the one line that clears it in a single message, then end your
  turn". All seven emitted roots hold it once. The router's procedure
  takes the same constant (line 339).
- An advisory is the refusal's whole body with one sentence appended.
  `stopAdvisory` in `packages/skeleton/src/stops.mjs` (1011 to 1018) adds
  "advises in this root and the work goes on" after a body that still
  asks: "Use analysis: to diagnose. The operator can authorize
  proceeding…" (`scripts/lib/dispatch-bound.mjs:343-344` and `:449`);
  "…or wait for it to finish" (`harness-host.ts:6120`, `:6926`, `:1462`);
  "The operator can state a larger cap for this dispatch…"
  (`packages/skeleton/src/subagent-budget.ts:444`; `harness-host.ts:7808-7815`).
- The shared rule on dispatch bounds ends "Without authorization, admit
  diagnosis and focused reproductions but start no further complete gate,
  bounded probe or worker past an exhausted bound" (`contributor.ts:866-869`),
  in an instance as in core, although the stop advises in an instance. Six
  roots carry it; the router's does not.
- Nothing records a turn that ends with work owed. The Stop hook's path
  (`harness-host.ts:7583-7680`) journals `finished`, `completionReady`,
  `advisory`, `outputCount` and `outputBytes` (7619 to 7629) and returns a
  message (7661 to 7679). Neither says whether the dispatch was finished.
  The path already knows it: it folds the session's running tasks (7639 to
  7649), and `pruneCompletedHarnessSession` decides from the session's
  `expectedEvent` and `startingEventCount` whether the completion is
  recorded (8604 to 8611). The operator's messages are journaled with
  their class (`recordOperatorMessage`, 1793 to 1836). The same function
  journals a host's task notification and a worker's hand-back as rows
  of the same event, `OperatorMessageObserved`, under the sources
  `host-task-notification` and `host-agent-handback` (1822 to 1830), each
  with a class read from its form as an operator's message has: where no
  prefix opens it, `question` or `unclassified`
  (`packages/compiler/src/harness.ts:151`).
- No case pins the words "steering opportunity" or "turn boundary" (a
  search of `scripts/` and of the packages' tests, 2026-11-28).

**Design (scope discipline):**

- **The author's rule `blocked-turn`, rewritten.** Its text becomes the
  line below, 239 bytes where today's is 237, under the id and in the layer
  it has. The router gets a constant of its own that holds today's
  sentence, so its root is unchanged.

  ```text
  Take the route you recommend in the same turn; your question is no block. End a turn to wait only on the operator's pause or stop, a block only the operator can clear, stated once with its clearing line, or your own task with no step left.
  ```

- **The two supports announce and go on.** In `operatorCheckIn` the words
  from "offer a reasonable opportunity" to "a turn boundary," leave. In
  `intentToAct` the last sentence becomes "Then go on in the same turn
  within existing authority unless the operator vetoes or redirects; this
  is not a routine permission request." The briefing's line for Intent to
  Act and the hook's dispatch context each gain "then go on in the same
  turn".
- **An advisory reports and asks for nothing.** At `advise`,
  `stopAdvisory` is given the observation alone. The sentence that tells
  the operator to authorize, wait or run a command is said only by a
  refusal, whose text is unchanged.
- **The bound's rule follows the bound's message.** The last sentence of
  the rule `dispatch-bounds` becomes the line below, 152 bytes where
  today's is 149.

  ```text
  Where a spent bound refuses, start only diagnosis and focused reproductions unless authorized; where it advises, go on and state the overrun at handoff.
  ```

- **A turn that ends with work owed is recorded.** The row the Stop hook
  already journals gains three fields: `dispatchUnfinished`, true where
  the session's state names an executor's, a verifier's or a reviewer's
  dispatch whose expected event the order's log does not hold;
  `tasksRunning`, the count the path already folds; and `operatorSince`,
  the class of the last message of the operator's that the journal holds
  since the dispatch began, or null. A journaled message is the
  operator's unless its `source` is `host-task-notification` or
  `host-agent-handback`: those two are the host's, they are passed over
  wherever they stand, and a dispatch that has only such rows since it
  began has `operatorSince` null. Where the first is true, the second
  is 0 and the third is null or `question`, the hook's message gains the
  line below. The hook reads that a message was sent and its recorded
  class, and never what it said. It holds nothing back: the turn ends as
  it does today.

  ```text
  DotLn: this turn ended with WO-NNN's `resume: <phrase>` unfinished, and nothing recorded needs the operator.
  ```

- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

Rejected:

- _Making the rule a platform rule._ An owner who is not the author could
  then not remove one working style from his instance.
- _Ending `analysis:` at a dispatch_, which the text of 2026-11-23
  carried. It changes the operator's own pause, which his dispatch did not
  ask for. It is declined for this pass. Reopen: a session journal shows a
  dispatch phrase typed while analysis was on and no dispatch recorded.
- _A line for a message sent while a turn was running._ It is a separate
  behavior with its own evidence and is WO-335, which follows this order.
- _Continuing the turn from the Stop hook._ It is WO-290, which waits for
  the record this order writes.
- _Rewording `anti-oscillation` and `fail-conservative-correction`._ Both
  live in a judged feedback source and would owe a re-mint and a live
  episode.

**Execution plan (the executor follows these steps in order; observed at
`77b5fc11e`, 2026-11-28):** A step's check is one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`; no
suite runs alone before the order's one complete run except to reproduce a
failure that run names.

1. The controls, before any source changes. Write the cases of criteria 1
   to 5 with the Design's texts and run each alone. Each row whose control
   says it fails at the base fails there, and each row that holds at the
   base is shown failing under its named fault. A row that does neither
   goes back to planning with its output, and the order stops. Three
   existing cases change: in `scripts/test-harness.mjs`, the case whose
   name opens `WO-254 every emitted role root carries` reads the router's
   root for its own constant; in `scripts/test-process-debt.mjs`, the cases
   whose names open `WO-131 prompt submission records legal dispatches`
   and `WO-131 prompt submission stays open while dispatches retain` pin
   the dispatch context through `before any tool call.` (lines 12129,
   12162, 12571 and 12594) and take its new ending.
2. `contributor.ts`: the rule `blocked-turn` and the router's constant.
3. `executor-supports.ts`, the two supports;
   `scripts/lib/executor-readiness.mjs`, the briefing line;
   `harness-host.ts`, the dispatch context.
4. `stops.mjs`, `stopAdvisory`, and its three callers that advise.
5. `contributor.ts`, the rule `dispatch-bounds`.
6. `harness-host.ts`, the Stop path: the three fields and the line.
7. `node scripts/harness.mjs emit`, `npm run sync`, `npm run meta`, then
   `node docs/evidence/WO-276/part-f/rule-table.mjs` and its `--check`.
8. Write-backs, then the handoff sequence of §Discipline.

**Deliverables:** the rewritten rule and the router's constant; the two
supports, the briefing line and the dispatch context; the three
advisories; the bound's rule; the Stop row's fields and line; the cases;
the emitted roots and the rule table; the write-backs.

**Acceptance criteria (all required)**

1. The roots carry the rewritten rule, and the router keeps its sentence.
   Command: `npm test -- --only harness-fixtures`, a case of
   `scripts/test-harness.mjs` that emits into a fixture root.

   | Given | Then |
   | --- | --- |
   | the emitted executor, verifier, reviewer, release-close, planner and refuter roots under `.claude/skills` | each holds the Design's line for `blocked-turn` once |
   | the same six roots under `.agents/skills` | each holds that line once |
   | the twelve roots of the two rows above | none holds `then end your turn, because the host holds` |
   | the emitted `dotln-router` root under `.claude/skills` | it holds `then end your turn, because the host holds` once |
   | the same root | it does not hold `Take the route you recommend` |
   | a fixture root whose build overlay unequips `blocked-turn` | no emitted root but the router's holds either sentence |

   Control: rows 1 to 3 fail at the base (checked: each of the seven roots
   holds today's sentence once, by a count of 2026-11-28). Rows 4 and 5
   hold at the base and fail where the shared constant is rewritten and
   the router is given none of its own (`contributor.ts:339`). Row 6
   holds at the base for the old sentence and fails where a support or a
   procedure carries the rule whatever the overlay says. The executor's
   first step shows the two faults.

2. The executor is told to announce and go on. Commands:
   `npm test -- --only skeleton` for the root and
   `npm test -- --only process-debt` for the briefing and the context.

   | Given | Then |
   | --- | --- |
   | the emitted `dotln-executor` root under each host | its Operator Check-In line is the Design's |
   | the same root | its Intent to Act line ends with the Design's sentence |
   | the same root | it holds neither `steering opportunity` nor `turn boundary` |
   | the briefing of `resume: next` in a fixture root with Intent to Act equipped | the line that opens `Intent to Act is equipped` holds `then go on in the same turn` |
   | the context the prompt hook gives that dispatch | it holds `before any tool call, then go on in the same turn` |

   Control: every row fails at the base (checked:
   `executor-supports.ts:36-40` and `:65-69`;
   `executor-readiness.mjs:62-65`; `harness-host.ts:1176`).

3. An advisory reports and asks for nothing. Supported input: a call that
   meets the stop in a fixture root, at the level the row names. Command:
   `npm test -- --only harness-fixtures`.

   | Given | Then |
   | --- | --- |
   | the dispatch bound spent, `dispatch-bound` at `advise` | the advisory holds `advises in this root and the work goes on` |
   | the same call | the advisory holds neither `Use analysis:` nor `can authorize` |
   | a write during a live gate, `live-gate` at `advise` | the advisory holds neither `wait for it to finish` nor `evidence --stop` |
   | a worker past the cap, `worker-cap` at `advise` | the advisory does not hold `can state a larger cap` |
   | the dispatch bound spent, `dispatch-bound` at `refuse` | the refusal is byte for byte the base's |
   | a write during a live gate, `live-gate` at `refuse` | the refusal is byte for byte the base's |
   | a worker past the cap, `worker-cap` at `refuse` | the refusal is byte for byte the base's |

   Control: row 1 holds at the base and fails under the fault that cuts
   the advisory to the observation and drops the sentence `stopAdvisory`
   appends (`stops.mjs:1017`). Rows 2 to 4
   fail at the base (checked: `stops.mjs:1011-1018` appends its sentence
   to the whole body, and the three bodies end as the Observed gap
   quotes). Rows 5 to 7 hold at the base and each fails where its body is
   shortened for both levels. The executor's first step shows each.

4. The bound's rule follows the bound's message. Command:
   `npm test -- --only harness-fixtures`.

   | Given | Then |
   | --- | --- |
   | the six roots of criterion 1's first row | each holds the Design's line for `dispatch-bounds` |
   | the six roots of criterion 1's second row | each holds that line |
   | those twelve roots | none holds `Without authorization, admit diagnosis` |

   Control: all three fail at the base (checked: `contributor.ts:866-869`;
   six roots hold today's sentence once and the router's holds none).

5. A turn that ends with work owed is recorded. Supported input: the Stop
   input the host sends, with the session state and journal the kit's own
   hooks wrote. Command: `npm test -- --only harness-fixtures`, cases of
   `scripts/test-harness.mjs`.

   | Given | Then |
   | --- | --- |
   | an executor's dispatch whose expected event the order's log does not hold, no task running, no message of the operator's since the dispatch | the Stop row holds `dispatchUnfinished: true` |
   | the same state | the hook's message holds the Design's line with the order's id and the phrase |
   | the same state, with a message of class `question` journaled since the dispatch | the row holds `operatorSince: "question"` |
   | the same state, with a message of class `unclassified` journaled since the dispatch | the hook's message does not hold the line |
   | the same state, with a host's task notification journaled since the dispatch, its source `host-task-notification` and its class `unclassified` | the row holds `operatorSince: null` |
   | that state with the notification | the hook's message holds the line |
   | the same state, with a worker's hand-back journaled since the dispatch, its source `host-agent-handback` and its class `unclassified` | the row holds `operatorSince: null` |
   | the same state, with an operator's message of class `unclassified` journaled since the dispatch and a host's task notification journaled after it | the row holds `operatorSince: "unclassified"` |
   | the same state, with one task the journal witnessed still running | the row holds `tasksRunning: 1` |
   | that state with the task | the hook's message does not hold the line |
   | a dispatch whose expected event the log holds | the row holds `dispatchUnfinished: false` |
   | any of the states above | the hook's output holds no blocking decision |

   Control: rows 1, 2, 3, 5 to 9 and 11 fail at the base (checked:
   `harness-host.ts:7619-7629` writes none of the fields and
   `:7661-7679` returns no such line). Rows 5 to 7 also fail under the
   fault that takes the last `OperatorMessageObserved` row whatever its
   source: the prompt hook journals the host's two kinds of message as
   such rows (`harness-host.ts:1822-1830`), so that fault records
   `unclassified` after any background task ends and withholds the line.
   Row 8 fails under the fault that records null wherever the last such
   row is the host's. Rows 4 and 10 hold at the base, where no line
   exists, and fail under the fault that prints the line whenever the
   dispatch is unfinished. Row 12 holds at the base and fails where the
   hook blocks. The fault that sets `dispatchUnfinished` true always
   fails row 11. The rows of the two host sources are written by the
   kit's prompt hook, `recordOperatorMessage`, from a prompt in the
   host's envelope for each.

**Preflight:** `npm test -- --only harness-fixtures`,
`npm test -- --only process-debt`, `npm test -- --only skeleton`,
`npm test -- --only configuration-root`.

**Evidence gate:** under `docs/evidence/WO-289/`: the decisions, with each
changed text before and after, each control's failing output and each
root's bytes with its floor before and after; the handoff's complete run,
review run and document gate; and one recorded episode in a starter
updated to this tree, in which an executor is dispatched on an order of
two queued steps: whether it took its second step in the turn that
announced it, whether it ended its turn when the operator typed a pause,
and the Stop rows that session wrote. The episode is evidence and no
criterion. It is recorded whichever way it falls, or its absence with the
host's reason. A Stop row of that episode that meets WO-290's trigger
fires it.

**Write-back duty:** `docs/KIT.md`, "What is the kit's and what is the
author's" (what `blocked-turn` now says) and "The build overlay" (the two
supports no longer offer a pause);
`docs/product/07-execution-guide.md`, "Discipline" (when a turn ends, and
the Stop row's fields). The release's Read before upgrading says that an
instance's executor no longer pauses after its announcement, that the
author's rule on a blocked turn says more than it did and is removed as
before, and that a turn ended with work owed prints one line. It says that
sessions go on only if the recorded episode showed one do so.

**Known issues and carry-ins:**

- No criterion settles that a session goes on, which is a model's choice. The episode records one observation, and the Stop row counts the turns that ended with work owed. Reopen: WO-290's trigger.
- No command counts the Stop rows. The line reaches whoever watches the session, and the rows are in the session journal. Reopen: a planning pass needs the count and cannot get it from the meter.
- The rule's line leaves out two clauses the text of 2026-11-23 named: what a session says it will do if no answer comes, and that this rule decides where a unit or a support speaks of asking. Reopen: a session ends a turn citing a unit's or a support's words on asking.
- The hook's question context and the role's sentence on an operator's question are two wordings of one instruction and agree on `main` (`packages/compiler/src/harness.ts:181-182`; `contributor.ts:116-117`). Reopen: either wording is edited.
- An advisory reaches the session's user and no context reaches the model (WO-287-D088, FUP-f069f9a8b2399ee6). This order changes what an advisory says and not where it is delivered. Reopen: that register row is taken up.
- The register row this order settles: FUP-64e6bd4cfc576948 (WO-287-D090).
- Other open orders edit the same files. WO-297 edits another rule of `contributor.ts`; WO-298 and WO-293 edit the router's root; WO-290 edits the Stop path. Each is integration: whichever merges second regenerates what is emitted and keeps both changes.

**Non-goals:** a new rule or a rule no owner can remove; holding back a
turn's end (WO-290); how `analysis:` ends; the mid-turn line (WO-335); the
text of a refusal; the feedback units' texts; the day's line and the
executor's sentence on stopping, which are WO-297's; the delivery channel
of an advisory.

**Operator-review assumptions:** the rule on when a turn ends stays the
author's and its wording is the Design's; the executor keeps its one-line
announcement; and a turn that ends with work owed is recorded and told to
whoever watches, and is not held back by this order.
