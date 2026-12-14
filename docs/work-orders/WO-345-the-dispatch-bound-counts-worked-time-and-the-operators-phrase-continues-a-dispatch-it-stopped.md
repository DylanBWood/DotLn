# WO-345 — The dispatch bound counts worked time, and the operator's phrase continues a dispatch it stopped (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** machinery
**Review ladder:** paired
**Release classification:** minor. The meter reads less time as worked,
never more. A lifecycle phrase the operator sends after a recorded stop at
the bound records an acceptance where it was refused before. The
acceptance event gains one form of evidence. The classification is
assigned at activation under the standing opt-out default.
**Judged base:** `cc3c6fe41`.
**Cost:** Removes the turn's-end test from the idle meter
(`scripts/lib/dispatch-bound.mjs:263-271`) and adds an estimated 60 to 90
production lines for the continuation in that file and in
`scripts/resume.mjs`. It removes two of the operator's interventions in
five days: on 2026-12-09 and 2026-12-11 the meter counted 5 h 17 min and
16 h 11 min of waiting as worked and stopped two dispatches that were
within their bound, and the second stop cost a refused phrase, 6 min 33 s
of diagnosis and a forced message.
**Nomination provenance:** The follow-ups of
[WO-299-D022](../evidence/WO-299/decisions.md#wo-299-d022--the-wait-for-the-operators-restart-counted-as-worked-time-and-passed-the-dispatch-bound-the-operators-reply-authorizes-the-remaining-work-up-to-12-h-0-min-worked)
and
[WO-301-D022](../evidence/WO-301/decisions.md#wo-301-d022--the-operator-says-the-dispatch-continues-past-its-bound-the-acceptance-is-recorded-at-28-h-0-min-of-the-meters-worked-time)
(register rows FUP-ef0a1cb0ac1d3090 and FUP-abd403f697353797), and parts
two and three of the follow-up of
[WO-301-D023](../evidence/WO-301/decisions.md#wo-301-d023--correction-the-session-set-out-to-diagnose-the-operators-dispatch-phrase-instead-of-acting-on-it-and-the-host-held-the-operators-next-message-through-23-tool-calls-marked-for-planning-on-the-operators-direction),
which the operator directed to planning as first in line
(FUP-edb69459a844571a).
**Depends on:** none.
**Recommended placement:** after WO-344. It edits
`scripts/lib/dispatch-bound.mjs`, as the running WO-318 does in another
function; it is written against `main` and starts after WO-318's release.
**Architecture:** [How work runs](../product/14-how-work-runs.md#4-how-the-queue-runs),
section 4, what is the owner's alone: a stop acts at once, and each other
choice reaches him already made.

**Objective:** A dispatch is stopped at its bound only for time it worked.
When it is stopped and the operator sends its lifecycle phrase again, the
dispatch goes on: the kit records his phrase as the acceptance, and no
session is refused, asked to diagnose or left to choose a ceiling.

**Observed gap (dated 2026-12-13 at `main` `cc3c6fe41`, v1.14.0):**

- The idle meter counts a gap as idle only when it begins at a turn's end
  row (`idleTime`, `scripts/lib/dispatch-bound.mjs:251-287`). Two shapes
  of waiting begin at another row and are counted as worked. A row that
  marks no work, written about three minutes after a turn's end with no
  call open, makes the operator's wait after it worked time (WO-299-D022:
  5 h 17 min; WO-301-D022 shows the same row). A pause the host's usage
  limit makes inside a turn has no turn's end row before it (WO-301-D022).
- This pass ran the kit's function at `cc3c6fe41` on a synthetic journal
  of each shape: it read 0 min idle of a 300 min wait and 0 min idle of a
  360 min pause. On this checkout's own journals since 2026-11-13 it
  counts 8 h 10 min as worked in twelve gaps longer than ten minutes that
  begin at no turn's end and have no call open: ten begin at a
  `SubagentStop` row and none at a tool call's end.
- A lifecycle phrase sent after a session stopped at the bound is refused
  like any dispatch past its bound (`requireRedispatchBound`,
  `scripts/lib/dispatch-bound.mjs:607-620`, called by `resume next` and
  `resume fix`, `scripts/resume.mjs:2673` and `:3807`). The refusal's
  routes open with "Use analysis: to diagnose."
  (`scripts/lib/dispatch-bound.mjs:343-344`), and a drive's line for the
  same stop opens the same way (`scripts/lib/drive-diagnostics.mjs:464`).
  On 2026-12-11 a session that entered on such a phrase read the refusal
  as a refused dispatch to diagnose and worked 6 min 33 s and 45 tool
  calls before it recorded the acceptance (WO-301-D023).

**Design (scope discipline):**

- **The meter.** The rows of every session of the phase are read
  together, as today (`idleTime`,
  `scripts/lib/dispatch-bound.mjs:251-268`). A gap between two
  consecutive rows of them that is longer than the interval, with no
  tool call open across it in any session of the phase, is idle whatever
  row begins it, where that row belongs to a session whose journal shows
  a tool call. Another session's rows inside one session's quiet span
  therefore still break it into gaps, each measured by itself. A gap
  that begins at a row of a session whose journal shows no tool call is
  never idle, so such a session still reads elapsed time. The interval
  stays ten minutes.
- **The continuation.** `resume next` and `resume fix` find the phase's
  first dispatch past its bound, as today. They go on, and refuse nothing,
  when three things are on record: a stop at the bound for this attempt,
  in a journal of the phase's sessions; a row in the journal of the
  session that runs the command for a message of the operator's that is a
  lifecycle phrase, from the prompt hook or from Codex's dispatch phrase,
  recorded after that stop; and no acceptance recorded since that stop.
  The command then appends one `DispatchBoundAccepted` event for each
  metric the stop names. Its ceiling is the metric's value at the command
  plus the phase's base bound for that metric. In place of a capture file
  it names the phrase's journal row by session key, time and digest.
- **Otherwise the stop stands.** With no stop on record, the redispatch
  is refused and records its stop as today, so the operator is told once
  and his next phrase continues. A message that is no lifecycle phrase, a
  task notification, a worker's hand-back and a phrase recorded before the
  stop continue nothing. Neither does the phrase a drive launches its
  phase session with: that phrase is the driver's, and the kit knows such
  a session by the driven context it starts with (`phaseEnvironment`,
  `scripts/lib/drive-session.mjs:442-459`). A session that runs the
  command again by itself is refused as today.
- **What the stop says.** The routes of the refusal name the continuation
  first: the operator continues the dispatch by saying so in the
  conversation, which the session records with `accept-overrun`, or by
  sending its lifecycle phrase again, which the kit records. `analysis:`
  stays named after it, as a pause the operator may ask for. A drive's
  line for a phase stopped at the bound names the same two acts and says
  where the second is done: the phase's lifecycle phrase, sent in a
  session of the order's worktree, since the drive's own relaunch
  continues nothing.
- **Where the stop advises or is off**, nothing is refused today and
  nothing changes.
- **Sessions told the new text.** The stop's routes are what a session is
  told, so the handoff records one session of each host that is stopped
  at a fixture bound and then sent its lifecycle phrase, and reports what
  each did next. The handoff, the release notes and the pull request say
  what the recordings showed. No criterion counts them. What reopens the
  subject: a session entering on a lifecycle phrase after a recorded stop
  is again recorded diagnosing before it works.
- **Alternatives not taken.**
  - _A sentence in the executor's role that its first act after a bound's
    refusal is the acceptance or one question._ It differs on who makes
    the choice. The refusal's own words said "diagnose" at the moment the
    session chose, and a role sentence stood beside them. Reopen: a
    session entering on a lifecycle phrase after a recorded stop is again
    recorded diagnosing before it works.
  - _An acceptance with no ceiling on the phrase._ It differs on how far a
    phrase reaches. A phrase that says nothing of duration would end the
    bound for the phase. Reopen: the operator says a phrase should carry a
    phase to its end.
  - _A second, longer interval for a gap that begins inside a turn._ It
    differs on whether a long model request with no tool call is kept as
    worked. This checkout's journals show no such gap in thirty days, and
    reading one as idle errs toward not stopping. Reopen: a dispatch is
    recorded running past its bound unnoticed because a request was read
    as idle.
  - _Taking any message of the operator's after a stop as the
    continuation._ It differs on what the kit reads, a message's form or
    its meaning. The journal classes a message by its form alone.
  - _The same continuation for a `drive:` phrase._ It differs on where the
    phrase is journaled: the router's session holds it and the phase's
    session runs the command. This order corrects the drive's line and
    leaves its route as it is. Reopen: a drive stops at a dispatch bound
    and the operator's next `drive:` phrase is recorded refused.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run criterion 1's rows 1 and 2 and criterion 2's row 1
   at that base and keep the outputs. If a control
   fails to show its named failure, record the output in a decision and in
   the standing file, end the dispatch without a handoff and return the
   order for amendment.
2. Change the meter, then build the continuation and the two texts. For
   each, run the clean cases first and then the controls that plant a
   fault, and keep both outputs for the handoff.
3. Run the Evidence gate.

**Acceptance criteria (all required)**

1. The meter reads waiting as idle whatever row begins it, and reads work
   as it does today. Supported input: session journals as the kit's hooks
   write them, in fixtures, given to `idleTime` with the phase's start and
   the moment of reading; the interval is ten minutes. Command:
   `npm test -- --only harness-fixtures`, cases of
   `scripts/test-dispatch-bound.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a tool call, a turn's end row, a `SubagentStop` row 3 min later with no call open, and the next prompt 5 h after the turn's end | the idle time is the gap from the `SubagentStop` row to the prompt |
   | a tool call's end and the next call's start 6 h later, with no row between them | the idle time is 6 h |
   | one tool call open for 40 min with no row inside it | the idle time is 0 |
   | 9 min between a call's end and the next call's start | the idle time is 0 |
   | a session whose journal shows no tool call, with 5 h between a turn's end row and a prompt | the idle time is 0 |
   | a 5 h gap in one session while another session of the phase holds a call open across it | the idle time is 0 |
   | a tool call, a turn's end row and the next prompt 5 h later | the idle time is the gap from the turn's end row to the prompt |
   | two rows of one session 5 h apart while another session of the phase makes a 1 s tool call every 5 min between them | the idle time is 0 |

   Control: rows 1 and 2 fail at the base (run by the pass at
   `cc3c6fe41`: `idleTime` read 0 min idle for each). Rows 3 to 8 hold at
   the base (the same run: 0, 0, 0, 0, 300 and 0 min) and each fails under
   a planted fault, in order: open calls are not read; the interval is
   not applied; a session with no tool call is read as one that shows
   work; another session's calls are not read; a gap that begins at a
   turn's end row is skipped; each session's gaps are measured apart from
   the other sessions' rows. The executor's first step runs rows 1 and 2
   at the base and, when the meter is changed, plants each fault and
   records each row failing.

2. A lifecycle phrase the operator sends after a recorded stop at the
   bound continues the dispatch, and nothing else does. Supported input: a
   fixture order whose phase is past its wall-clock bound, made by the
   kit's lifecycle commands; journals as the hooks write them; the command
   as typed. Command: `npm test -- --only harness-fixtures`, cases of
   `scripts/test-dispatch-bound.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | a stop at the bound is on record for the attempt, the session's journal holds the operator's `resume: next` recorded after it, and the session runs `npm run resume -- next` | the command exits 0 |
   | the same fixture and command | the order's log gains one `DispatchBoundAccepted` event for `wallClockMs` |
   | the same fixture and command | that event's ceiling is the worked time at the command plus the phase's base bound |
   | the same fixture and command | that event names the phrase's journal row by its time and its digest |
   | the same fixture, and the command is run a second time with no new stop | the log gains no further event |
   | the stop names `completeRuns` as exceeded | the event recorded is for `completeRuns` |
   | a repairing phase with a recorded stop, the operator's `resume: fix` after it, and `npm run resume -- fix` | the command exits 0 |
   | no stop is on record for the attempt | the log gains no `DispatchBoundAccepted` event |
   | the operator's phrase was recorded before the stop | the log gains no `DispatchBoundAccepted` event |
   | the only row after the stop is the host's task notification | the log gains no `DispatchBoundAccepted` event |
   | the only row after the stop is a worker's hand-back | the log gains no `DispatchBoundAccepted` event |
   | the only row after the stop is a message of the operator's that is no lifecycle phrase | the log gains no `DispatchBoundAccepted` event |
   | a drive launched the session that runs the command, and its journal holds the launch's lifecycle phrase after the stop | the log gains no `DispatchBoundAccepted` event |
   | each of those six commands | its first error line begins with the bound's refusal code |
   | the stop's level in the root is `advise` | the log gains no `DispatchBoundAccepted` event |

   Control: row 1 fails at the base, where the command is refused; the
   executor's first step runs it there and keeps the refusal. Rows 2 to 7
   fail at the base with it. Rows 8 to 15 hold at the base and each fails
   under a planted fault, in order: any redispatch past the bound is
   accepted; the times of the stop and the phrase are not compared; every
   journal row after the stop counts (rows 10 and 11); any message of the
   operator's counts; the driven context is not read; the refusal is
   printed without its code; the acceptance is recorded at every level.
   The executor plants each when the continuation is built and records
   each row failing. The behaviors that must still hold are `accept-overrun`
   with a capture file, which this order leaves as it is, and the hold of
   a third failed judgment, which no phrase releases.

3. A stop at the bound names the continuation first. Supported input: the
   refusal a probe past the bound prints, and a drive's line for a phase
   stopped at the bound. Command: `npm test -- --only harness-fixtures`,
   cases of `scripts/test-dispatch-bound.mjs` and `scripts/test-drive.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | the refusal of a probe past the bound | it holds `sending its lifecycle phrase again` |
   | the same refusal | the text before that phrase holds no `analysis:` |
   | the same refusal | it holds `accept-overrun` |
   | a drive's line for a phase stopped at the bound | it holds `the phase's lifecycle phrase` |
   | the same line | the text before that phrase holds no `analysis:` |
   | the same line | it holds `in a session of the order's worktree` |

   Control: rows 1, 2 and 4 to 6 fail at the base, where neither text
   holds its phrase (checked at `cc3c6fe41`: the refusal's occurs nowhere
   in `scripts/lib/dispatch-bound.mjs` and the line's two nowhere in
   `scripts/lib/drive-diagnostics.mjs`, and each text names `analysis:`
   first, at `:344` and `:464`). Row 3 holds at the base and fails under
   the fault that drops the command from the routes.

4. Write-backs land in the affected product documents and in
   `docs/evidence/WO-345/decisions.md`; the decisions index is refreshed.

5. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only harness-fixtures`,
`npm test -- --only resume`, `npm test -- --only process-debt`.

**Evidence gate:** under `docs/evidence/WO-345/`: the decisions, with each
control's failing output; the handoff's complete run, review run and
document gate.

**Write-back duty:** `docs/KIT.md` and
`docs/product/07-execution-guide.md`, where they describe the dispatch
bound, its idle time and the route past it; the sentence of the harness
block in `CLAUDE.md` that names what the bound's refusal names, through
its source. The release's Read before upgrading says that a lifecycle
phrase sent after a stop at the bound now continues the dispatch by one
more allotment, and that a root which sets `dispatch-bound` to `advise` or
`off` sees no change.

**Known issues and carry-ins:** A model request longer than ten minutes
with no tool call is read as idle. WO-318 edits the cap fold of the same
file; this order's text stands for `idleTime`, `requireRedispatchBound`
and the routes, and WO-318's for the cap. The planning dispatch's bound,
which names no order, takes the changed meter and no continuation.

**Non-goals:** The bound's figures, the count of complete runs, the cap on
workers, the hold of a third failed judgment and its release, and a
`drive:` phrase as a continuation.
