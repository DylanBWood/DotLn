# WO-343 implementation handoff

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.340","model":"claude-fable-5-2","effort":"xhigh","source":"claude-session-readback"}

Every publish command the kit writes to be run in the launchpad checkout is now spelled `node scripts/worktree.mjs publish`, which the emitted allow rule `Bash(node scripts/worktree.mjs publish *)` admits. Three texts changed: the reviewer's rule in both hosts' role roots, the line a launchpad order's passing final review prints, and the route's `awaiting-publish` stop. A target order's two lines keep the npm form, because `briefingCommands` gives that form the launchpad's absolute path. The sentence on a declined publish, the emitted allow list, the hook and the publish command's usage lines are unchanged. The staged application release is v1.13.1 (patch) and the skeleton component is 0.103.1.

## Acceptance

**Criterion 1:** met. Six cases named `WO-343 criterion 1 row 1:` to `row 6:` in `scripts/test-harness.mjs` read the role roots and the settings that emit writes, and take the command from the root, not from a literal of their own. Rows 1 to 4 failed at the base; rows 5 and 6 passed at the base and failed under the faults the order names. Each passed alone after the change and in the complete run's three `harness-fixtures` shards. [Controls](controls.md#criterion-1), [control results](decisions.md#wo-343-d003--every-control-row-behaved-as-the-order-says-and-four-expected-strings-follow-the-printed-command), [how the cases read the root](decisions.md#wo-343-d004--the-cases-read-the-command-from-the-root-and-four-target-rows-share-one-fixture)

**Criterion 2:** met. Rows 1 and 2 are the drive cases `reviewed publication: launchpad branch absent` and `reviewed publication: target log absent` (`scripts/test-drive.mjs`); row 3 is the expected line of `scripts/test-worktree.sh`; row 4 is the expected line of `scripts/test-resume.sh`; rows 5 to 8 are the four cases named `WO-343 criterion 2 row 5:` to `row 8:` in `scripts/test-target-worktree-start.mjs`. Rows 1 to 4 failed at the base. Rows 5 to 8 passed at the base and failed under the fault that wrote the node spelling into a target order's two lines. Each row passed alone after the change, and the suites `harness-fixtures`, `worktree`, `resume` and `target-worktree` passed in the complete run. [Controls](controls.md#criterion-2), [the spelling and where it stops](decisions.md#wo-343-d002--the-publish-run-in-the-launchpad-checkout-is-written-in-the-node-spelling)

**Criterion 3:** met. `docs/PLAYBOOK.md` gives the reviewed branch's publish in the node spelling in its two passages. `docs/product/07-execution-guide.md` says so in the passage on the durable publication mechanism, and its passage on the three emitted rules now says the worktree rule also admits an order's reviewed branch. `docs/KIT.md` says the same in its bullet on that rule. Decisions D001 to D012 are in [decisions.md](decisions.md), and `npm run meta` refreshed `docs/lineage/decisions-index.md`. `npm run publication:check` passes.

**Criterion 4:** met. `npm test -- --review` passed on tree `b99478b5679eeb86a29b0febe21a132ba0614460`: 45 suites, none failed, 122 fresh tasks, 1 h 0 min, recorded 2026-12-09 02:59 UTC. That complete row covers `npm test`. `npm run test:docs` passed after this file was written: 29 tasks, none failed, 0 h 3 min, recorded 2026-12-09 03:21 UTC. It was run three times, each passing: a wording correction in D007 after the first pass, of 03:06 UTC, and the correction record D012 after the second, of 03:11 UTC, each changed the generated decisions index, so the gate was run again. This sentence was added afterwards, inside the order's evidence directory, which that row sets apart. `git diff --check` is clean.

## Read before upgrading, for the release notes

No kit writer produces this text for this change: release preparation writes such lines for a changed page renderer or settings emitter, and neither changed. The order's write-back duty asks the release notes to say two things, which the final reviewer writes:

- A reviewer is now told to publish a reviewed branch with `node scripts/worktree.mjs publish`, the spelling the emitted allow rule admits.
- An instance whose own settings admit the other form, `npm run worktree -- publish`, needs to change nothing.

## Executable evidence

The fourteen rows were run alone at the base before any source line changed, and each behaved as the order's controls say. The three planted faults were removed afterwards and the files confirmed to have no difference. [Controls](controls.md)

After the change each row passed alone: the six criterion 1 cases, the eight `reviewed publication:` drive cases, `scripts/test-worktree.sh` in 0 h 5 min, `scripts/test-resume.sh` in 0 h 8 min, and the four target rows.

The complete run started at 01:59 UTC, after the review round, the meta critic's report and the corrections to the records, and judged the tree as it stands in this handoff apart from this file. Main had not moved (`ab3e6caf6`), so nothing was integrated.

## Independent reviews

self-review: found 12; fixed 5; recorded 7; rounds 1; unreviewed 372 lines (comment and document edits made after round 1, the records of the round, of the meta critic and of one correction, generated projections and this handoff; rounds 2 and 3 were skipped under the ladder's rule because no fix changed code)

| Round | Reviewed tree | Reports | Raw | Distinct | Fixed | Recorded |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| 1 | `6bbc3be40bf96f6621c1cae559d4e873dacb5821` | `round-1-criteria.json`, `round-1-design.json`, `round-1-consistency.json`, `round-1-combined.json` | 15 | 12 | 5 | 7 |

The reports are under `docs/control/local/reviews/WO-343/`. The four reviewers ran on the worker table's `default` and each gave its model as `claude-opus-5-5` from the host. Their effort is `xhigh` by the host's per-turn field in each worker's transcript, a selected value and no effective-effort readback; the recorded reports say unknown, because the workers could not read it and that field was read only afterwards. No finding was blocking. [Round 1 judgment](decisions.md#wo-343-d007--round-1-of-the-paired-ladder-twelve-distinct-findings-none-blocking-five-fixed-in-comments-and-documents-seven-recorded-and-no-later-round)

The five fixes are two comments in `scripts/resume.mjs`, one clause of the execution guide, a corrected reopening condition in D004, and the text above for the release notes. Of the seven recorded findings, four went to planning as two follow-ups: `FUP-27423199ac2bba2e` for two texts that still give the node-spelled worktree publish to the target alone ([D008](decisions.md#wo-343-d008--two-texts-outside-this-orders-fence-still-give-the-node-spelled-worktree-publish-to-the-target-alone)), and `FUP-d83505913af20ad8` for one builder and one spelling of the publish command ([D009](decisions.md#wo-343-d009--one-builder-and-one-spelling-for-the-publish-command-are-left-to-planning)). The other three name an input no writer produces today and carry their reopening conditions in D007.

What the reviewers did not reach, and what therefore rests on the executor's runs alone:

- No reviewer ran a gate, and none ran the controls at the base tree.
- `scripts/test-resume.sh` was run by no reviewer, and `scripts/test-worktree.sh` by the criteria reviewer alone.
- The consistency and combined workers could not run `node scripts/authority-evidence.mjs --check`, and the consistency reviewer could not run `node scripts/harness.mjs check`, because a pinned review copy holds no runtime snapshot. Both pass in the working tree, run under the bounded wrapper at 01:55 UTC.
- The design reviewer did not read the regenerated manifest, hooks, indexes or source lock.

The operator asked for one meta critic on the Codex host's Astra model after the review rounds. It judged the executor's conduct from a screened copy of the session's transcripts and made six points, all accepted; none changed code. [The launch](decisions.md#wo-343-d010--the-operators-direction-one-meta-critic-on-gpt-astra-after-the-review-rounds-launched-on-a-screened-copy-of-the-transcripts), [the six points](decisions.md#wo-343-d011--the-one-meta-critic-the-operator-asked-for-its-six-points-each-checked-against-the-transcript-and-accepted-one-with-a-fact-corrected)

## Deviations and limits

- The order's cost line said no feedback-source file is edited. The release-surface check required the skeleton component to move to 0.103.1, which edits two such files. [D005](decisions.md#wo-343-d005--the-skeleton-package-moves-to-01031)
- The bullet in `docs/KIT.md` is outside the order's named write-backs. It was edited before it was queued or announced, which the meta critic's second point records; the operator has been told and can redirect it. [D006](decisions.md#wo-343-d006--the-kit-guides-line-on-the-worktree-publish-rule-says-what-the-rule-now-covers)
- Two review replies were first refused for their form and recorded after their workers restated them, before the comparison with the originals had succeeded. The whole comparison was made afterwards from each worker's own transcript: no finding and no other surviving field changed.
- The order's line numbers were taken at an earlier commit and had moved; each site was found again by its text.
- No case can show a host's permission decision. That the host runs the node form with no prompt rests on the publishes the order's known issues name.

## Goal alignment

The traps named before the cases were written are in D004: a case that holds the command as its own literal, the node spelling written into a target order's lines, and doing nothing. The outcome matched the aim: the cases follow the root and the emitted list, the target lines are unchanged and guarded by four rows, and the reviewer's root no longer names a spelling no rule admits.

## Scope and process cost

The source change is one sentence of `packages/skeleton/src/loadouts/contributor.ts`, one line of `scripts/lib/drive-route.mjs` and one line of `scripts/resume.mjs` with two comments; the rest is cases, expected strings, guides, records and regenerated surfaces.

The order assigned executor effort `high`; the session's selected effort, read from `CLAUDE_EFFORT`, was `xhigh` on `claude-fable-5-2`. The dispatch's usage readback at 03:00 UTC, before the document gate, gives 47,371,721 tokens in all, of which 254,400 are output, from the source `claude-transcript-message-usage` at the scope `dispatch`. Reasoning tokens and dollar cost are unavailable. The dispatch had run 2 h 36 min of its 8 h 0 min bound, with one complete run of 20.

Eight worker uses of the cap's 20 were spent. The session's use record charges seven: four reviewer launches, two re-tasks to restate a refused reply, and one use for a command that asked the review helper for its help text and launched nothing. The meta critic's launch is the eighth, counted by hand as its instrument says, because the hook charges nothing for that launcher. Seven workers ran. [D012](decisions.md#wo-343-d012--the-worker-count-is-eight-uses-of-20-a-help-request-was-charged-one-and-the-critics-launch-is-counted-by-hand)

The branch vocabulary screen read 52 changed files and listed no line in either class, so there was no context line to read.
