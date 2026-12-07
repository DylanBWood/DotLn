# WO-319 implementation handoff

**Actor attestation:** {"harness":"codex-cli","harnessVersion":"0.174.0","model":"gpt-6.2-astra","effort":"max","source":"codex-session-readback"}

After two failed judgments in the same activation, the repair briefing gives a fresh planner and a fresh refuter the items that came back. The next repair handoff checks their answers. The owner can withdraw an amendment they admitted. The staged application release is v1.12.0 and the skeleton component is 0.102.0. [Release notes](../../final-reviews/WO-319/RELEASE-NOTES.md)

## Acceptance

**Criterion 1:** met. Ten repair-handoff scenarios exercise the first failure, the second failure at the core and advisory levels, the latest worker pair, and an owner's waiver after the second failure. A returned item or an unbound evidence replacement holds the core handoff and names the command that can resolve it. Rounds filed too early or for another order give the expected refusal. [Lifecycle tests](../../../scripts/test-judgments.mjs)

**Criterion 2:** met. The second-failure fix briefing identifies both failed report paths, the planner's `--recut` command and the refuter's `--recheck` command. A correction moving a filed report preserves the identity of its completion. At the activation base, one report was already visible and the complete briefing case failed. [Baseline and correction](decisions.md#wo-319-d002--judge-the-complete-briefing-case-at-the-baseline)

**Criterion 3:** met. The public worker request assigns a shared criterion to both reports and a criterion-free blocking finding to its originating report. It also assigns a newly returned criterion and marks unrecorded legacy items for the workers to identify and judge. The planner request binds the filed order digest, and the refuter request binds the accepted planner digest. [Filed worker requests and answers](fixture-recut.json)

**Criterion 4:** met. The public amendment command bound the exact admitted replacement, recorded both worker digests and passed the planning check. The negative cases identify unassigned keys, a changed byte, an unrelated span, a returned observable, a missing cited passage, and mismatched or stale rounds. A genuine integration retime bound successfully. A heading left untouched by integration had no release authority. An accepted amendment survived successive checkpoint corrections and replayed in a branch-only clone. [Bound amendment](fixture-recut.json) and [integration and checkpoint replays](decisions.md#wo-319-d011--require-a-release-edit-and-retain-corrected-checkpoint-provenance)

**Criterion 5:** met. Status shows the refuter, retired evidence and the withdrawal command with the amendment row. After withdrawal, a new refuter over the withdrawn planner could not revive the amendment. The replacement needs a fresh pair. [Withdrawal regression](decisions.md#wo-319-d010--preserve-worker-amendments-across-publication-integration-and-withdrawal)

**Criterion 6:** met. The installed verifier and reviewer roots passed the nine wording checks under the Claude and Codex skill paths. The dispatched verification briefing after repair passed the tenth check. The roots carry the five grounds for return and define what each judge reads after repair. The exported guide supplies the section they cite. [Role-emission tests](../../../packages/skeleton/test/executor-supports.test.ts) and [installed-root measurements](decisions.md#wo-319-d009--correct-the-cold-start-account-and-remeasure-the-roles)

## Executable evidence

All six named baseline cases failed at `e676b0456bad63ae0785939bd9c7b345720ab122`. Each of ten deliberately broken implementations failed its intended observation. In the real two-worker episode, the refuter returned a proposal to replace an exact stdout value with any nonempty output and admitted the separate repair. These lifecycle failures were recorded on fixture order WO-999. [Baseline](decisions.md#wo-319-d003--establish-the-baseline-for-the-six-criteria), [fault results](decisions.md#wo-319-d007--run-the-planted-faults-against-the-named-observations) and [live worker episode](worker-episode.json)

The complete `npm test -- --review --keep-going --serial` selection passed all 45 suites in 0 h 19 min. The runner executed seven structural tasks, the skeleton suite and the worktree integration suite. It reused 113 passing task executions from the preceding complete run, which had executed all 122 at the same code identity. The standing review receipt was recorded at 2026-12-07 06:01 UTC on tree `8a8cadfb8c6ed470aec429528b5ac7dcd74e1c71` with code identity `1cf0d8ee833d3b6818d11e054110a17208b9832ceb36abe08bc72c1599ad0780`. Both code and build output were stable. [Complete-run repairs and timing replays](decisions.md#wo-319-d012--classify-the-shared-planning-fixture-with-the-test-helpers)

The branch vocabulary screen reported zero lines to refuse and zero context lines to read. The document receipt for this handoff is recorded by `npm run test:docs`.

## Independent reviews

self-review: found 21; fixed 20; recorded 1; rounds 3; unreviewed 463 lines (the final two repairs, complete-run fixture repairs, their evidence, generated projections and this handoff)

The local reports are under `docs/control/local/reviews/WO-319/`. Counts group duplicate reports of the same outcome within a round. [Finding judgments](decisions.md#wo-319-d008--judge-the-first-independent-reviews)

| Round | Reviewed tree | Reports | Raw | Distinct | Fixed | Recorded |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| 1 | `0d1f042ae41cfdea4ea0b462bba870711c6c92a6` | `round-1-criteria.json`, `round-1-design.json`, `round-1-consistency.json`, `round-1-combined.json` | 19 | 15 | 14 | 1 |
| 2 | `7c53626746c41564c99221b4a6e00a051e080635` | `round-2-criteria.json`, `round-2-design.json`, `round-2-consistency.json`, `round-2-combined.json` | 7 | 4 | 4 | 0 |
| 3 | `0f1042217e396479c1180c664debb2786e8e81d2` | `round-3-combined.json` | 2 | 2 | 2 | 0 |

The recorded finding concerns a damaged, unrelated accepted review. The reviews identified no writer that produces it. Reopen if a supported writer or recovery path produces such an input and blocks a valid later pair. The executor judged the delta after the last independent review. [Round-three judgment](decisions.md#wo-319-d011--require-a-release-edit-and-retain-corrected-checkpoint-provenance)

## Scope and process cost

The order forecast about 135 net lines. Across the 18 changed implementation files under `scripts/` and `packages/skeleton/src/`, the change adds 1,332 lines and removes 103. Exact authority recovery, release attribution, archive replay and withdrawal account for part of the difference. The verifier's installed root moved from 34,847 to 34,739 bytes and the reviewer's from 38,398 to 39,120. Including their shared instructions gives 42,682 and 47,063 bytes against accepted ceilings of 42,811 and 50,086. [Corrected measurement](decisions.md#wo-319-d009--correct-the-cold-start-account-and-remeasure-the-roles)

The component release required version edits to two registered feedback-source files, the skeleton manifest and workspace lock. The feedback check validated the carried edition with ten positive regressions and ten removal failures. [Component decision](decisions.md#wo-319-d006--stage-the-component-release-and-measure-the-installed-roots)

The order assigned executor effort `xhigh`. Session readback reported `max`. Two live fixture assignments and nine review assignments used Codex `gpt-6.2-sol` at recorder-attested `max`. The primary dispatch token counter is available in the ignored usage receipt. Its handoff observation uses `codex-transcript-counter` through 2026-12-07 06:01 UTC. Dollar cost was unavailable.
