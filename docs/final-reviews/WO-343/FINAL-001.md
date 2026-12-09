# WO-343 final review FINAL-001

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.340","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

The reviewer is Claude Code 2.1.340, the version the session's hook observed, running `claude-fable-5-2`. The session reads its selected effort from `CLAUDE_EFFORT` as `max`, which is selected effort and not effective effort. The order recommends `high` for the reviewer. The operator selected `max` for this session before the dispatch, and this report records that selection.

**Process cost:** entry 103948 tokens; handoff 33332192 tokens; source claude-transcript-message-usage

Both readings come from `node scripts/harness.mjs usage` for this session, at the scope `dispatch`. The entry reading was observed at 2026-12-09T15:02:08Z. The handoff reading was observed at 2026-12-09T15:38:07Z, before the document gate and the result, so the final total is larger. Of it, 152,574 tokens are output, 508,591 are cache writes and nearly all the rest is cached input. Reasoning tokens and cost in dollars are unavailable. The dispatch had then run 0 h 36 min of its 8 h 0 min bound. The review launched no worker and started no complete run: the one that stands took the executor 1 h 0 min.

## Verdict

**Pass.** All four criteria are met at the integrated tree. Integrating `main` took in nothing, so the tree the verification judged is the integrated one, and its code identity is the one the passing complete run tested. I ran the node cases of both criteria again, read the fourteen installed role roots and the changed source myself, and traced the three changed texts to their consumers. The two rows that are lines of shell suites rest on the complete run and on the verifier's runs. I found no defect in the change. Two follow-ups are recorded, neither against the change: a kit defect this session met, and a cost condition the planning judgments named for reopening a known issue. [The order](../../work-orders/WO-343-a-reviewer-is-told-to-publish-in-the-spelling-the-host-admits.md) · [VER-001](../../verifications/WO-343/VER-001.md)

## Criterion judgments

**Criterion 1:** met. The six cases `WO-343 criterion 1 row 1:` to `row 6:` of `scripts/test-harness.mjs` pass at this tree, selected by name and run under the bounded wrapper after a build. Rows 4 and 5 take the command from the emitted root and not from a literal of their own, so they follow the root. I also read the installed roots directly: all fourteen role roots exist, none holds `npm run worktree -- publish`, and both reviewer roots hold `node scripts/worktree.mjs publish <id> --title <reviewed-title> --body-file <contained-committed-PR.md>` once, with the sentence on a declined publish once and whole. At the base commit both reviewer roots held the npm spelling once and the node spelling nowhere. The emitted `.claude/settings.json` has no difference from the base and its allow list holds `Bash(node scripts/worktree.mjs publish *)`. [Controls](../../evidence/WO-343/controls.md#criterion-1)

**Criterion 2:** met. The eight `reviewed publication:` cases of `scripts/test-drive.mjs` pass at this tree, selected by name, `launchpad branch absent` and `target log absent` among them, and so do the four cases `WO-343 criterion 2 row 5:` to `row 8:` of `scripts/test-target-worktree-start.mjs`. Rows 3 and 4 are lines of the two shell suites, `worktree` and `resume`, which pass in the complete run at this code identity and which the verifier also ran. In the source, `publishStep` and the launchpad branch of the passing message hold the node spelling, and a target order's two lines keep the four npm forms that `briefingCommands` rewrites to the launchpad's absolute path. A passing order that names a repository always takes the target branch of that message, because `reviewedTargetSubject` returns a subject or throws, so no target session is printed the relative spelling. [Controls](../../evidence/WO-343/controls.md#criterion-2)

**Criterion 3:** met. The playbook's two passages and the execution guide's passage on the durable publication mechanism give the node spelling, each as a replacement of the text that stood there. `docs/evidence/WO-343/decisions.md` holds fifteen decisions, three of them this review's, and `npm run meta` refreshed the decisions index, which lists all fifteen. `npm run publication:check` passes at this tree. The release's Read before upgrading says both things the write-back duty asks for. [Release notes](RELEASE-NOTES.md) · [Decisions](../../evidence/WO-343/decisions.md)

**Criterion 4:** met. A passing complete review row stands at the current code identity `8af09107ad4e09c74bb3231c8edfdbef9b4796f8ce74447aeb6e5765d499b1a0`, read through the kit's own reader: recorded 2026-12-09T02:59:18Z on tree `b99478b5679eeb86a29b0febe21a132ba0614460`, 45 required suites, 122 fresh tasks, none reused, none unrun, exit 0, in 1 h 0 min. That row covers `npm test` and the twelve Preflight checks: nine are suites of the row, and `authority-evidence`, `feedback-evidence` and `harness-evidence` each ran with exit 0 inside the row's `generated` suite. The review edited documents alone, so it owes the document gate and no complete run. `npm run test:docs` is run once after this report's last edit and the result consumes its row for the exact candidate tree. `git diff --check` is clean.

## Integration

`npm run worktree -- integrate WO-343` fetched `origin/main` and took in nothing: `main`, `origin/main` and the branch's base are all `ab3e6caf6`, the commit that released v1.13.0. No decision carried forward and no conflict arose. Origin's newest release tag is `v1.13.0`, no pull request is open against the repository and no `wo-343` branch exists on origin, so the staged target `v1.13.1` collides with nothing.

## Release surfaces

`npm run release -- check-surfaces --local` passes all 57 checks. The release block reads `v1.13.1` against the order's target. `@dotln/skeleton` moved from 0.103.0 to 0.103.1 because its source changed by the one sentence, the console package follows the pin, the lockfile's two lines follow, and every other component reads its source unchanged ([D005](../../evidence/WO-343/decisions.md#wo-343-d005--the-skeleton-package-moves-to-01031)). The order's cost line expected no feedback source to be edited, and the bump edits two: `node scripts/feedback-evidence.mjs --check` passes at this tree, carrying the audit of WO-300.

The branch also carries records of the close of v1.13.0, as WO-290's record commit carried those of v1.12.0: the release table's row for `v1.13.0`, the sibling registry's refresh for that release with its receipt, and WO-290's release line in the history page. They are bookkeeping of the previous release and no part of this order's change.

## What the verification left unread

The verification named three limits.

1. **The base and fault runs.** The verifier took them from the executor's record and did not run them again. I did not plant the faults either: each edits a gate input, and the record holds every row's command and failing output. I checked what the record rests on. At the base commit the installed reviewer roots hold the npm spelling and no node spelling, which is what rows 1 to 4 of criterion 1 fail on. Rows 5 and 6 would fail under their faults by the cases' own arithmetic: one pattern of the emitted list must begin the planner's command, and the sentence's opening must split the root in two. For criterion 2, `briefingCommands` rewrites `npm run <script> --` and `node scripts/plan-first.mjs` and nothing else, so a node spelling written into a target order's lines would reach the reader unchanged, with no absolute form and with the relative one, which is what rows 5 to 8 assert against. None of the three faults is in the tree: `packages/compiler/src/harness.ts` has no difference from the base, and the differences of `contributor.ts` and `scripts/resume.mjs` are the reviewed lines alone. This is a reading of the source, not a rerun.
2. **The host's own decision.** No case can show whether a host admits the command, and the planning judgments filed that as a known issue. The review's own publish, run after this report is committed, is the next occasion that shows it. Its outcome is reported in the review's closing message, and a decline under the emitted settings reopens [D014](../../evidence/WO-343/decisions.md#wo-343-d014--the-final-review-disposes-the-three-follow-up-rows-this-order-opened-and-leaves-the-rows-it-only-matched).
3. **The cost figures.** The executor's snapshot left machinery share and elapsed time per code byte unmeasured. The meter now reads them: machinery share 0.088 and 575.272 ms of elapsed time for each code byte, before this review's time is counted. The planning judgments of 2026-12-03 and 2026-12-06 named 483 as what reopens their known issue on criterion 4, so that condition occurred and goes to the next planning pass ([D015](../../evidence/WO-343/decisions.md#wo-343-d015--the-planning-judgments-cost-condition-for-this-order-occurred-575-ms-of-elapsed-time-for-each-code-byte-against-483)). Their third known issue did not reopen: the reviewer's cold start is 47,113 bytes in each skill root, 50 more than the previous edition and inside the acceptance of 50,086.

The handoff counted 372 lines no review round read: comments, document edits, records and regenerated surfaces. I read the two comments of `scripts/resume.mjs` against the code beside them and both say what the code does.

## Standing documents

Four hand-written standing documents changed, and each change is a replacement inside the passage it belongs to. None adds a dated account.

- `docs/PLAYBOOK.md`: the two publish commands are respelled, with one sentence and one trailing comment that say why.
- `docs/product/07-execution-guide.md`: the passage on the durable publication mechanism says where the kit writes the command and what a target order's reviewer is printed. The passage on the three emitted rules gains one clause, inside the parenthesis on the third rule, saying that the rule also admits an order's reviewed branch. That paragraph was long before the change and reads in the same order as before.
- `docs/KIT.md`: one parenthesis now describes the worktree rule as covering an order's reviewed branch as well as a target's publication. The order's write-back duty does not name this line. The executor recorded it as an adjacent repair and told the operator ([D006](../../evidence/WO-343/decisions.md#wo-343-d006--the-kit-guides-line-on-the-worktree-publish-rule-says-what-the-rule-now-covers)). I keep it: without it the guide would give the rule to a target alone while the reviewer's root relies on it for every reviewed branch.
- `README.md`: the generated release line.

The two guide passages that still name the npm form describe the hook's advisory for a target's publish, which withholds that form. That is the order's non-goal and both are accurate.

## Consistency trace

| Changed contract | Consumers read | Observation |
| --- | --- | --- |
| The reviewer's rule in `packages/skeleton/src/loadouts/contributor.ts` | both emitted reviewer roots; `.claude/harness-manifest.json`; the twelve hooks; the authority edition; the engineer edition's source lock; the cold-start measure | One line differs in each root and the two bodies are identical. The manifest's 47 changed lines are 44 hashes and 3 copies of the runtime snapshot path, and the hooks' changes are that path alone. `node scripts/harness.mjs check` verifies 37 generated surfaces and `node scripts/authority-evidence.mjs --check` verifies 40 bundle comparisons. |
| `publishStep` in `scripts/lib/drive-route.mjs` | `resume status` and `status --json`; the drive's stop and its account; two expected strings of `scripts/test-drive.mjs`; one of `scripts/test-worktree.sh`; the kit guide, the execution guide and the operator reference | The account says to run the publish command above and names no spelling. The kit guide, the operator reference and the execution guide's passage on the drive describe the stop without spelling its command, and the execution guide's changed passage gives the node spelling. |
| The launchpad pass line in `scripts/resume.mjs` | the reviewing session; one expected string of `scripts/test-resume.sh` | A search of `scripts` and `packages` finds no other reader of the line's text. |
| Component versions | `packages/console/package.json`; `package-lock.json`; the release-surface check; the feedback evidence | Covered under Release surfaces. |

The four expected strings changed with the command they expect, and [D003](../../evidence/WO-343/decisions.md#wo-343-d003--every-control-row-behaved-as-the-order-says-and-four-expected-strings-follow-the-printed-command) names their cause and provenance. Outside dated records, a search of the tracked files finds the npm spelling of this publish in seven places: the two target lines, the two guide passages on the hook's advisory, two lines of one test file, one asserting that no role root holds it and one giving it to the hook as input, and a context baseline pinned to an earlier commit. Not searched: the ignored local lanes and the installed runtime snapshots.

## Findings

Neither finding is against the change, and neither arose from integrating `main` or preparing the release, so both are classed `new-scope`.

<!-- dotln-findings:start -->

```json
[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "On Claude Code 2.1.340 the outside-write hook refused the reviewer a redirect into the scratchpad the host printed, which the role's text grants; recorded in WO-343-D013, reopening WO-342-D029."
  },
  {
    "id": "F2",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "The order's elapsed time per code byte read 575.272 ms against the 483 the planning judgments named for reopening their known issue on criterion 4; recorded in WO-343-D015 for the next planning pass."
  }
]
```

<!-- dotln-findings:end -->

**F1.** The refusal cost one command, and the review used DotLn session scratch for everything else. The grant is outside this order's criteria and surfaces. [D013](../../evidence/WO-343/decisions.md#wo-343-d013--the-final-review-was-refused-a-write-into-the-scratchpad-the-host-printed-on-claude-code-21340)

**F2.** A cost figure is none of the grounds that return an order, and criterion 4 names the gates, which pass. [D015](../../evidence/WO-343/decisions.md#wo-343-d015--the-planning-judgments-cost-condition-for-this-order-occurred-575-ms-of-elapsed-time-for-each-code-byte-against-483)

## Follow-ups

`npm run plan -- followups --touching` listed 29 pending rows for the change, and 32 once this review's records and documents were written. I recorded four dispositions and left the other 28 as matched only ([D014](../../evidence/WO-343/decisions.md#wo-343-d014--the-final-review-disposes-the-three-follow-up-rows-this-order-opened-and-leaves-the-rows-it-only-matched)).

| Row | Source | Disposition |
| --- | --- | --- |
| `FUP-27423199ac2bba2e` | [D008](../../evidence/WO-343/decisions.md#wo-343-d008--two-texts-outside-this-orders-fence-still-give-the-node-spelled-worktree-publish-to-the-target-alone), two texts that still give the worktree rule to the target alone | open: both stand as found |
| `FUP-d83505913af20ad8` | [D009](../../evidence/WO-343/decisions.md#wo-343-d009--one-builder-and-one-spelling-for-the-publish-command-are-left-to-planning), one builder for the publish command | open: planning weighs it |
| `FUP-c9f0abd84470425d` | D015, the cost condition | open: the next planning pass reads it |
| `FUP-b6592b8000b51120` | WO-342-D029, the host-scratchpad grant | open: met again in this review |

The nomination's own row, `FUP-f6686358b769fef3`, stands allocated to this order as planning left it. One row I left deferred showed its defect again: the refusal of F1 carried a clause about a target-worktree root on an order that has no target, which is what `FUP-dc138fc0fac6a3fc` records.

## Process notes

The traps I named before judging were three. A passing case could be taken for the host's permission decision, so the report keeps the two apart and leaves the second to the publish. A one-clause fix to the allow list's source comment would have released a compiler source no run saw, so it stays a follow-up. A cost figure could be mistaken for a ground to return the order, so it is recorded for planning. The outcome matched: the review changed documents and records alone.

One slip of my own changed nothing. I asked the evidence command for its help text with a flag, which it refuses before it starts a gate. I then read its usage from the source. The executor's twelfth decision records the same habit with another helper.

The branch vocabulary screen, run before the document gate, read 56 changed files and listed no line in either class, so I read zero matched lines.
