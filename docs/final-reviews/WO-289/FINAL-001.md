# WO-289 final review 001

**Subject:** the uncommitted `wo-289` candidate on base `bc428fac4`, integrated with `origin/main` at that same commit, at gate code identity `fd4504f6c38948b2b1ea998cdf99611add182c7e6d17cd24da72e799546877c7`

**Verdict:** pass

**Actor:** Claude Code 2.1.333, the version this session's hook observed, running model `claude-fable-5-2`. The effort is the session's selection, `xhigh`, read from `CLAUDE_EFFORT`; that is the selected effort, not the effective one. The order recommends `high` for the reviewer.

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.333","model":"claude-fable-5-2","effort":"xhigh","source":"claude-session-readback"}

**Process cost:** entry 657810 tokens; handoff 15270586 tokens; source claude-transcript-message-usage

All five criteria are met at the reviewed identity, as VER-001 judged them. `main` had not moved, so integration took in nothing and every claim is carried on its original evidence. This review edited documents only. It measured the three refusals on a build of the base, which the verification had left to the executor's digests. It rewrote the release notes so that they name all four advisories the change shortens, which repairs VER-001's F1. It found one thing of its own, F1 below, which is a follow-up and blocks nothing. The probes and their outputs are in [the final-review probes](../../evidence/WO-289/final-review-001-probes.md), and the decisions are [WO-289-D014](../../evidence/WO-289/decisions.md#wo-289-d014) and [WO-289-D015](../../evidence/WO-289/decisions.md#wo-289-d015).

## Integration

- **Bases.** The verified base and the integrated base are the same commit, `bc428fac4b0bc47e5e9d2cf922170b007e391e76`. `npm run worktree -- integrate WO-289` fetched `origin/main` and printed `Integration took in nothing: the worktree is not behind main.` No path was resolved, no merge commit was made and no draft integration decision was written.
- **Carried-forward claims.** All of them. VER-001 judged gate code identity `fd4504f6…`, and that is still the candidate's identity: the helper and the briefing both print that a passing complete review row stands at the current code identity, recorded 2026-12-01 11:49:38 UTC, after this review's last edit.
- **Release target.** `npm run release -- prepare`, reading origin's tags, printed `WO-289 target v1.8.0 remains current.` The newest release is `v1.7.0`, which tags the base commit, so there is no version collision. `@dotln/skeleton` moves from 0.97.0 at the base to 0.98.0, with the console's pin and the lockfile in step.
- **Checks on the integrated result.** The closeout selection names the document gate alone. Its passing row at the candidate tree is what the completion consumes.

## Criteria

**Criterion 1:** met. `harness-fixtures` passed in the complete review row at this identity (45 suites, 122 fresh tasks, no unrun suite). Its case `emitted roles carry the turn and bound rules selected by the build` emits a fixture root for both hosts and checks the six roots, the router's own sentence and an overlay that unequips `blocked-turn`. VER-001 ran it again alone, 15 of 15, and counted the installed roots: each of the twelve holds the Design's line once, none holds the old ending, and both router roots hold the old sentence once and not the new one. The router root's diff in this change is its generated origin line alone.

**Criterion 2:** met. `skeleton` and `process-debt` passed in the same row. The skeleton case `the executor announces the next item and goes on in the same turn` reads both hosts' executor roots for the Design's Operator Check-In line, the Intent to Act ending and the absence of `steering opportunity` and `turn boundary`. The two `WO-131 prompt submission` cases pin the briefing line and the dispatch context through `before any tool call, then go on in the same turn`. I read the source texts against the Design's and the before-and-after record of WO-289-D003, and they agree.

**Criterion 3:** met. `harness-fixtures` passed in the same row, with the two cases `an encountered dispatch bound, live gate and worker cap at refuse` and `at advise`. I ran both on the candidate, 11 of 11. Rows 5 to 7 ask that each refusal be byte for byte the base's, and until this review that rested on digests the executor measured. I built `bc428fac4` outside the repository and ran the candidate's refuse case against it: the three digests hold there too. The advise case fails on that build in exactly the three `advises without a refusal remedy` rows, as the order's control says, which shows the build ran the base's code. Each refusal body is the base's string rebuilt from the split observation and the unchanged remedy (`scripts/lib/dispatch-bound.mjs:448-451`, `packages/skeleton/src/harness-host.ts:7092-7095`, `packages/skeleton/src/subagent-budget.ts:443-446`).

**Criterion 4:** met. The same emitted-roots case checks both hosts for the Design's `dispatch-bounds` sentence and the absence of `Without authorization, admit diagnosis`, and passed in the complete row. `node docs/evidence/WO-276/part-f/rule-table.mjs --check` passes on the integrated tree: 33 rules, 6 roles.

**Criterion 5:** met. The case `Stop records pending work, running tasks and the last operator class since dispatch` passed in the complete row and again for VER-001, 41 of 41, over the twelve rows in order. Its inputs go through the generated prompt hook in the host's own envelopes, so the `host-task-notification` and `host-agent-handback` rows are the kit's own. I read the Stop path at `harness-host.ts:7773-7850`: the three fields are written on the existing finish row, the task fold and the completion judgment are each guarded so an unreadable observation leaves a null field and no line, the fold over operator messages reads recorded metadata and no prompt text, and the hook returns a `systemMessage` with no decision. VER-001 added a verifier's and a reviewer's dispatch by probe, and both behaved as the Design says.

## What the verification named as unread

- **The base's refusal bytes.** Measured, under criterion 3.
- **The `v1.7.0` release-close record.** The untracked starter receipt, `docs/siblings/README.md`, `docs/siblings/tag-observations.json` and the `v1.7.0` row of `docs/control/release-history.json` are bookkeeping of the previous release, not this order's work. Product 07 has the next `worktree start` carry the pending sibling receipt into the new order's reviewed change and regenerate its registry. The receipt names core commit `bc428fac4b0b`, which `v1.7.0` tags, and the registry row and the tag observation agree with it. I commit them apart from the order's change.
- **A live host episode.** Not run again. The order makes it evidence and no criterion, and the executor recorded seven launches whichever way each fell.
- **Codex and Copilot sessions.** Not exercised. The Codex adapter's only change is its origin line, and its writer-reservation case passed in the complete run.
- **A whole drive with `driven-budget` at advise.** Not run. VER-001's probe calls the producer the drive calls.

## Standing documents

I read each authored standing passage this change touches as its reader would.

- `docs/KIT.md`: a paragraph on what `blocked-turn` now tells a session and how to remove it, a bullet on the default executor under the build overlay, and a rewritten "A blocked turn". Each states the current rule, links its decision with the title an export rewrites, and adds no dated account.
- `docs/product/07-execution-guide.md`, Discipline: "Blocked means one message" is replaced by "When a dispatched session waits", and "What Stop records" is new and states the three fields and when the line prints. The adjacent-work passage is rewritten in place. Both replacements read whole.
- `docs/product/05-pattern-library.md`: the Operator Check-In row and the adjacent-work paragraph follow the new texts. The row lost its column padding and one source line is long, which WO-289-D008 records; the rendered table is unaffected.

The other changed pages are generated and were judged by their checks: the role roots, hooks and manifest by `node scripts/harness.mjs check` (37 generated surfaces), the commands page, the README's release line, the indexes, the sibling registry and the publication locks by the document gate.

## Release surfaces

The executor's draft release notes said three stops' advisories were shortened and put that under Substantive changes. I rewrote the notes. Read before upgrading now says what the order's write-back duty asks: the executor no longer pauses after its announcement, the author's rule says more and is removed as before, and a turn ended with work owed prints one line. It says a session went on in the recorded episodes and that going on is still the model's choice, which the episode supports: five of seven launches took the second step in the turn that recorded its announcement. It also names the four shortened advisories, the drive's `driven-budget` among them, and says the `accept-overrun` route is unchanged. The pull-request body is new, and `release prepare` rendered its meter block last. The reviewer's row of that block was rendered at this review's handoff reading.

## Findings

VER-001's F1, the fourth advisory missing from the account of what changed, is repaired by the release notes above and its row `FUP-7d32ce63d76df952` is settled. It is VER-001's finding and stays counted there.

F1 of this review is a follow-up of class `new-scope`. The planning pass of 2026-11-23 deferred the register row of WO-287-D027 with a note that its second item, the form of a decision's dispatch field stated in the executor's role, was a boy-scout item of WO-289, and made the row reopen if this order closed without it. The order as re-cut and filed names no such item, so the verification had nothing to judge and the item is outside both the criteria and the instructed scope. Neither executor root states the form. Stating it now would be a source edit at a new code identity, so WO-289-D015 records the occurrence against WO-287-D027 and the row returns to planning as changed.

<!-- dotln-findings:start -->

```json
[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "The order closes without the boy-scout item the 2026-11-23 pass named for it, the dispatch-field form in the executor's role; WO-289-D015 reopens WO-287-D027's register row."
  }
]
```

<!-- dotln-findings:end -->

## Follow-up rows

`npm run plan -- followups --touching` listed 31 pending rows. One is settled and one is reopened, as above. `FUP-0d9d6af0e545707a`, the Codex adapter's completion lookup under relocated order records, stays pending for planning as the executor boarded it. The other 28 name a changed file or this order and a condition this change did not meet, and are left as they are. `FUP-64e6bd4cfc576948`, which this order was filed to carry, is allocated and not pending: all twelve roots hold the rewritten rule, so its reopening condition does not hold.

## Known issues and carry-ins

The carry-ins stand as VER-001 judged them, and the register row among them is under Follow-up rows above. That a session goes on is the model's choice. No command counts the Stop rows. The rule's line leaves out the two clauses of the text of 2026-11-23. The hook's question context and the role's sentence on a question are unchanged. An advisory still reaches the user and not the model. The other open orders that edited the same files are merged and in the base, and WO-290 waits on this order's record.

## Limits

- The base measurement covers the three refusals of criterion 3. I did not measure the `driven-budget` refusal on the base; VER-001's probe shows the candidate's still carries both remedy sentences, and its producer's refusal text is the worker cap's.
- I ran no complete gate. The complete review row at this identity is the executor's.
- I did not read the session journals, the reviews lane or any intake capture.

## Process

- I launched no worker; the cap is 20.
- The document gate runs once after this report's last edit, and the branch terms screen before it. The screen covered 88 changed files and listed 0 refuse lines and 0 context lines, so I read 0 lines.
- The dispatch began at 15:12 UTC. The handoff usage reading at 15:25 UTC, 0 h 13 min in, is within the 8 h 0 min bound and used 0 of 3 complete runs. Both readings are dispatch-scoped transcript counters, and the monetary cost is unavailable. The session's final reading belongs to the ignored receipts and the closeout response.
- Goal alignment: three traps could have changed the outcome, and I acted on each. A digest pinned on the candidate proves nothing about the base, so I measured the base. The previous release's refresh record in this worktree is the rule's carry and not a finding. A missing role sentence is not the reviewer's to write into a passed tree, so it is recorded. The outcome matched the order's goal.
