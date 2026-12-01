## Release overview

The instructions the kit gives a dispatched session now agree on when a turn ends. A session takes the route it would recommend in the same turn. It ends a turn to wait only when the operator said to pause or stop, when only the operator can clear a block, or when it is waiting on a task of its own. The executor announces its next queued item and goes on instead of offering a pause. When a turn ends with its dispatch unfinished all the same, the finish hook records that and says so in one line, so such turns can be counted instead of found by an operator looking at an idle session.

## Read before upgrading

The default executor no longer offers a pause between announcing a queued action and taking it. It still reads the messages already available at a safe tool boundary, and a veto, a redirection or a request to pause still applies before the item starts. In the recorded starter episodes an executor on this kit took its second queued step in the turn that announced it. Whether a session goes on remains the model's choice, and this release changes what the session is told and what is recorded, not what the host permits.

The author's `blocked-turn` rule says more than it did. It used to speak only of a block the operator must clear. It now also tells the session to take its recommended route in the same turn, and it names the three reasons to end a turn and wait. It is still the author's rule, and an instance removes it as before with `"unequip": ["blocked-turn"]` in the build overlay. The router keeps the earlier sentence in its own procedure, with or without the rule.

When a turn ends while an executor's, verifier's or reviewer's dispatch is unfinished, no task the session started is still running, and the operator has sent nothing since the dispatch or only a question, the finish hook prints one line: ``DotLn: this turn ended with WO-NNN's `resume: <phrase>` unfinished, and nothing recorded needs the operator.`` The line is information for whoever watches the session. The turn ends as it did before, and nothing is refused or held back.

Four advisories are shorter. An exported instance answers these stops at the `advise` level by default, and there each now reports what it found and that the work goes on: a spent dispatch bound (`dispatch-bound`), a write during a live gate (`live-gate`), a worker launch past the cap (`worker-cap`), and a drive's whole budget of worker uses (`driven-budget`), which shares the worker cap's producer. The sentences that said how to authorize an overrun, stop the gate or state a larger cap are printed only where the stop refuses, and every refusal reads as it did. The routes are unchanged: `npm run resume -- accept-overrun` still records a larger bound or cap. The shared rule on dispatch bounds follows the same split. Where a spent bound refuses, a session starts only diagnosis and focused reproductions unless authorized, and where it advises, the session goes on and states the overrun at handoff.

## Substantive changes

**What a session is told.** Six role roots (executor, verifier, reviewer, release close, planner and refuter) carry the rewritten `blocked-turn` rule and the new last sentence of the dispatch-bounds rule, under both hosts' skill directories. Operator Check-In no longer offers a steering opportunity or a turn boundary, and Intent to Act ends with going on in the same turn within existing authority. The dispatch briefing's Intent to Act line and the prompt hook's dispatch context say the same.

**What Stop records.** The finish row of the session journal gains three fields. `dispatchUnfinished` is true while the dispatch's completion event is not in the order's record. `tasksRunning` counts the background tasks this session's journal saw start and not finish. `operatorSince` is the class of the operator's last message since the dispatch began, or null. A host task notification and a worker's hand-back are the host's messages and never count as the operator's. The bare dispatch phrase that opens the session is not counted either, while direction attached to the phrase, or a later message that repeats it, is. The hook reads that a message was sent and its recorded class, and never what it said.

**How completion is judged.** The Stop record, the completion feedback and the cleanup of a finished session's scratch now share one judgment of whether the current attempt is complete. It reads the order's records where the instance configures them, starts at this session's own entry, and treats a reopened handoff as work owed again. A session kept across the upgrade is judged from the request position it had already stored.

## Progressive polish

The kit guide says what the `blocked-turn` rule now tells a session and that the default executor announces and goes on. The execution guide's Discipline section states when a dispatched session waits and how to read the finish row. The pattern library's Operator Check-In entry and the rule table's reasons follow the new texts.

## Evidence and compatibility

This release is v1.8.0, prepared on `main` at v1.7.0. The changed component is `@dotln/skeleton` 0.98.0. The complete review run passed all 45 suites at the reviewed code identity, and the verification found every criterion met. The final review built the previous release's source and ran the refusal case against it: the three refusals have the same bytes before and after. [Verification](../../verifications/WO-289/VER-001.md) and [final-review probes](../../evidence/WO-289/final-review-001-probes.md)

In an updated starter, an executor was dispatched on an order of two queued steps in seven launches. Five took both steps in the first turn and ended on a scripted pause. One ran with restricted host grants, ended its first turn with both steps pending and printed the new line. One exposed a recorder error and established nothing. On the final kit the executor recorded its second step in the queue before acting, and its chat named that step only afterwards. [Starter episode](../../evidence/WO-289/episode.md)

Finish rows written before this release lack the three fields. A prompt row written before it lacks the flag that marks a bare dispatch phrase, so the reader recognizes the exact phrase by its digest and otherwise keeps the row's recorded class.

Known limits. No command counts the new rows yet, so they are read in the session journal. In an order that elects plan-first, the line can print while the proposed plan awaits the operator's approval. Under Codex the continuation adapter still looks for a completion in the default record location, so an instance with relocated order records is judged there as before. An advisory reaches the session's user and not the model's context, as before. No Codex or Copilot session and no whole drive was exercised for this release. [Decisions and before-and-after texts](../../evidence/WO-289/decisions.md#wo-289-d003)
