# WO-290 — A turn that leaves a dispatch unfinished goes on once (version assigned at activation)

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
thing it holds back, for one turn, is a session's own stop. Assigned at
activation under the standing opt-out default.
**Cost:** Removal line: deletes nothing from the source. It removes a manual
step, the operator's prompt to a session that stopped with work owed.
Adds one decision to a hook that exists, one field to a journal row that
exists, one feature row and about eighteen cases. Adds no command, no
record type and no stop. It is worth its addition only if the record of
its trigger exists, which is why it waits for one.
It costs one continued turn for a session that stops early, whose tokens
are unknown until run. `packages/skeleton/src/harness-host.ts` and
`packages/skeleton/src/observed-facts.ts` are registered evidence sources:
the editions they stale are re-minted with `npm run sync`. No file of
`FEEDBACK_SOURCE_PATHS` is edited. One complete review run at handoff.
**Nomination provenance:** the operator's planning dispatch of 2026-11-23,
item 3 (ignored capture SHA-256
`0c80efbd379f8ab2ec03fe24a966d335faed0e8d35fc2b3cd9eb5770d075a270`), and
[the pass of 2026-11-23](../planning/passes/the-kit-keeps-working-2026-11-23.md#why-a-session-stops-and-asks).
The room the operator convened re-cut it against `main`, and ruled in
round 8 that it waits for a recorded trigger which WO-289 writes.
**Depends on:** none.
**Recommended placement:** on its trigger, and then next. The trigger is a
Stop row, written after WO-289's release, that holds
`dispatchUnfinished: true`, `tasksRunning: 0` and `operatorSince` null or
`question`: in a session journal of this repository, or reported from an
instance with the line the hook printed. Until one exists this order is
not started. WO-289's own recorded episode can fire it.

**Objective:** A session dispatched to execute, repair, verify or review an
order does not sit idle between the operator's visits. When it ends a turn
with its dispatch unfinished and nothing recorded needs the operator, the
kit sends it back to work once, with a reason that names what is
unfinished. The session then goes on, or says in one line what only the
operator can do and ends its turn, which the kit then lets it do.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):**

- The Stop hook lets every turn of the main session end. Its path
  (`packages/skeleton/src/harness-host.ts:7583-7680`) returns a
  `systemMessage` alone (7661 to 7679), and
  `packages/skeleton/src/observed-facts.ts:862` says "Stop never returns a
  blocking decision".
- The kit already answers a stop with a block and a reason in one place: a
  spawned worker's stop with tasks of its own still running
  (`harness-host.ts:6069-6109`), guarded against a second block by the
  host's reentry flag. The path of the main session reads that flag too
  (line 7632).
- While `analysis:` or `operator override:` is on, the kit's hooks are not
  asked: `operatorControl` answers every event
  (`packages/compiler/src/operator-control.mjs:192`).
- The pass of 2026-11-23 read the host's published reference
  (<https://code.claude.com/docs/en/hooks>, "Stop input" and "Stop decision
  control") for the form of a blocking decision, the reentry flag, the
  host's end after eight continuations in a row and the hook not running
  on an interrupt. This draft did not read the page again.
- WO-288-D168 records a turn that ended with work owed. By Astra's reading
  of that decision in round 7 the operator had asked a question five
  minutes before, so its 43 idle minutes are not claimed as a saving of
  this design.
- The feature `continue-unfinished-turn` is in no file of `scripts/` or
  `packages/` (a search of 2026-11-28). The kit's other hook-held order of
  work, plan-first, is a row of `scripts/lib/feature-registry.mjs` (lines
  20 to 27) that is off unless elected.
- The fields this order reads (`dispatchUnfinished`, `tasksRunning`,
  `operatorSince`) are WO-289's and are not on `main` at this base. Step 1
  runs at the commit this order starts from, where they are.

**Design (scope discipline):**

- **The decision reads recorded state and never the session's words.**
  With the feature elected, the hook asks for one continuation when all of
  these hold: the Stop row's `dispatchUnfinished` is true; its
  `tasksRunning` is 0; its `operatorSince` is null or `question`; the host
  does not report the turn as already continuing from a Stop hook; no
  earlier Stop row of this dispatch holds `continuationRequested: true`;
  the session holds its writer reservation; and the order's plan is not
  proposed and unapproved. In every other state the turn ends as it does
  now. An observation that is not available lets the turn end: it ends
  where the session's journal, the order's control log or the reservation
  cannot be read.
- **A question is not a stop.** The roots already tell every role that an
  operator's question is answered and the work goes on. A message of any
  other class since the dispatch means he is steering, and the turn ends.
  The kit reads the class the prompt hook recorded from the message's
  form, and never what it said.
- **Once for a dispatch.** The first eligible Stop of a dispatch records
  the request and asks for one continuation. A later Stop of that dispatch
  asks for none, because the journal holds the earlier request. The host's
  flag that a turn is already continuing from a Stop hook shows one retry
  in a row and no more (`harness-host.ts:7632`), so the journal is what
  bounds the dispatch.
- **The reason is the rule.**

  ```text
  WO-NNN: `resume: <phrase>` has recorded no completion, and nothing recorded needs the operator. Take the route you would recommend and go on, or say in one line what only the operator can do and end the turn.
  ```

- **What is asked is recorded, and the turn keeps its writer.** The Stop
  row gains `continuationRequested`. Where the hook asks for a
  continuation it does not release the session's writer reservation, which
  the path releases today before it returns (`harness-host.ts:7604`). The
  Stop that asks for none releases it as today. Whether the host continued
  shows as the session's next Stop row, and the Evidence gate counts both.
- **A feature an owner elects.** `continue-unfinished-turn` is a row of the
  features page, off by default, with
  `"features": {"continue-unfinished-turn": true}` as the line that turns
  it on. This order adds that line to core's own `dotln.config.json`.
- **Hosts.** The form of the output is the one the worker's stop already
  uses, read again from the host's page at step 1. Codex keeps its
  adapter. A host that ignores the output ends the turn as it does now.
- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

Rejected:

- _On by default._ No session of a supported host has yet been seen to
  continue on this hook's output. Core elects it and reports what it saw.
- _Ending the turn on any message of the operator's since the dispatch_,
  as round 6 had it. A question he asked an hour before would then switch
  the feature off for the turn it is meant for.
- _A row of the table of stops._ By the table's own rule it would advise
  in an instance, where it is needed on.
- _Deciding from the session's last message._ No criterion of this kit
  rests on a deterministic reading of natural language.
- _Continuing until the dispatch completes._ A session that must stop
  would be held in a loop that only an interrupt ends.
- _The planner, the refuter, the router and the release close._ A planning
  session converses, a router stops by design, and a close hands the
  operator a command when the host declines its publish.

**Execution plan (the executor follows these steps in order; the base is
the commit this order starts from, which holds WO-289):** A step's check is
one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`; no
suite runs alone before the order's one complete run except to reproduce a
failure that run names.

1. The controls, before any source changes. Record the Stop row that
   fired the trigger. Read the host's page for the form of a Stop hook's
   blocking decision and record its sentences and the date. Write the
   cases of criteria 1 to 4 and run each alone. Each row whose control
   says it fails at the base fails there, and each row that holds at the
   base is shown failing under the fault its control names. A row that
   does neither goes back to planning with its output, and the order
   stops.
2. `scripts/lib/feature-registry.mjs`: the feature, instance scope,
   default off, and core's election in `dotln.config.json`.
3. `harness-host.ts`, the Stop path: the decision, the reason and
   `continuationRequested`.
4. `observed-facts.ts`: the comment that says the Stop hook never blocks.
5. `node scripts/harness.mjs emit`, `npm run sync`, `npm run meta`.
6. Write-backs, then the handoff sequence of §Discipline.

**Deliverables:** the feature and core's election; the decision, its
reason and its journal field; the cases; the emitted hook; the
write-backs.

In the criteria below "eligible" means: the feature elected; an
executor's dispatch whose expected event the order's log does not hold; no
task running; no message of the operator's journaled since the dispatch;
the host not reporting a continuation; no earlier Stop row of this
dispatch that asked for one; the session holding its writer reservation;
no plan awaiting approval.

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
   | an eligible Stop | the session's writer reservation is still its own after the hook returns |
   | an eligible Stop, with a message of class `question` journaled since the dispatch | the output holds a blocking decision |
   | an eligible Stop, with a host's task notification journaled since the dispatch | the output holds a blocking decision |

   Control: every row fails at the base (checked on `main`:
   `harness-host.ts:7661-7679` returns a `systemMessage` alone; the row at
   `:7619-7629` holds no such field; line 7604 releases the writer
   whatever follows).

2. Every other state ends the turn. Each row changes one thing in the
   eligible state. Command: as criterion 1.

   | Given | Then |
   | --- | --- |
   | the host reports the turn as already continuing from a Stop hook | the output holds no blocking decision |
   | an earlier Stop row of this dispatch holds `continuationRequested: true`, and the host reports no continuation | the output holds no blocking decision |
   | that later Stop | the session's writer reservation is released, as today |
   | the session does not hold its writer reservation | the output holds no blocking decision |
   | the reservation cannot be read | the output holds no blocking decision |
   | one task the journal witnessed is running | the output holds no blocking decision |
   | the order's plan is proposed and not approved | the output holds no blocking decision |
   | a message of class `unclassified` is journaled since the dispatch | the output holds no blocking decision |
   | the dispatch's expected event is in the order's log | the output holds no blocking decision |
   | the session's role is the planner's | the output holds no blocking decision |
   | the session's journal cannot be read | the output holds no blocking decision |
   | the order's control log cannot be read | the output holds no blocking decision |
   | `analysis:` is on | the Stop event's output is operator control's line |
   | `operator override:` is on | the Stop event's output is operator control's line |

   Control: every row holds at the base, where the hook never blocks. Each
   fails under a fault of its own, planted where that row's fact is read:
   the reentry flag ignored; an earlier request of the dispatch ignored;
   the writer kept at a Stop that asks for nothing; the reservation
   ignored; an unreadable reservation read as held; the task count
   ignored; the plan's state ignored; every class read as a question; the completion ignored; the
   role ignored; an unreadable journal read as empty; an unreadable log
   read as empty; and, for the last two rows, the kit's hook asked before
   operator control (`operator-control.mjs:192`). The executor's first
   step plants each and records the row failing.

3. The election is read. Command: as criterion 1.

   | Given | Then |
   | --- | --- |
   | an eligible Stop in a root that elects the feature | the output holds a blocking decision |
   | the same Stop in a root with no election | the output holds no blocking decision |
   | that Stop with no election | the Stop row holds `continuationRequested: false` |
   | the same Stop in a root with `"continue-unfinished-turn": false` | the output holds no blocking decision |

   Control: row 1 fails at the base (as criterion 1). Rows 2 and 4 hold at
   the base and fail where the election is not read. Row 3 fails at the
   base, where the field is absent.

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

**Preflight:** `npm test -- --only harness-fixtures`,
`npm test -- --only configuration-root`, `npm test -- --only skeleton`,
`npm test -- --only codex-continuation`.

**Evidence gate:** under `docs/evidence/WO-290/`: the Stop row that fired
the trigger; the decisions, with the host page's sentences and the date
read, and each control's failing output; the handoff's complete run,
review run and document gate; and one recorded session in a starter
updated to this tree with the feature elected, in which a turn ends
unfinished: the Stop row with `continuationRequested: true`, whether a
further turn followed, the later Stop of that same dispatch that asked
for none, and a second session in which the operator typed a pause and
the turn ended. The sessions are evidence and no criterion. The
release claims that a turn is continued only where the first showed it.

**Write-back duty:** `docs/KIT.md`, "What each feature does" and "The
feature table"; `docs/product/07-execution-guide.md`, "Discipline" (what
the kit does when a turn ends with a dispatch unfinished). The release's
Read before upgrading names the feature, the line that elects it, and
what the recorded session showed.

**Known issues and carry-ins:**

- The class of a message is read from its form. A request to stop that ends in a question mark is classed a question, and the session is continued once and says so. Reopen: a recorded session in which a pause typed as a question was followed by further work.
- The default is off, so an instance gains nothing until its owner elects the feature. Reopen: core's sessions over five orders show continued turns that then finished their dispatch, and the default is then turned on by one line.
- A driven phase of an order against a target runs under the target worktree's guards, which journal no dispatch, so the continuation does not reach it. Reopen: an instance reports a driven target phase that ended its turn with its dispatch unfinished.
- The host ends a turn after eight continuations in a row whatever a hook says; this order's hook asks for one a dispatch.
- Where a host ignores the request, the session keeps its writer reservation until its next Stop or until its process ends, and `node scripts/harness.mjs writer --show` names it. Reopen: a session is found idle and holding a writer after a request the host ignored.
- Copilot reuses the Claude registration, and what it does with a Stop hook's output is unobserved. Reopen: a Copilot session's journal holds `continuationRequested: true` and no Stop row after it.
- WO-288's worktree holds a Stop-hook line that names an unfinished dispatch. Where that order integrates `main` after this one, this order's decision stands, as its direction says of a later design.

**Non-goals:** any reading of what a message says; a second continuation;
the planner's, refuter's, router's or release close's turns; Codex's
adapter; a refusal of any tool call; a row of the table of stops; the
fields WO-289 writes; the texts WO-289 changes.

**Operator-review assumptions:** the feature is off unless elected, and
core elects it; the three roles named are the ones it covers; one
continuation a dispatch is enough; a question from the operator does not end the
turn, and any other message of his since the dispatch does.
