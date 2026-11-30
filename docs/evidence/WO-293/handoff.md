# WO-293 implementation handoff

The third failed verification or final review in one activation now holds a core order. An exported instance using its default `advise` level lets an attended operator continue and stops a drive before the next repair. The owner can raise the activation's ceiling with `accept-overrun failedJudgments`. [Release notes](../../final-reviews/WO-293/RELEASE-NOTES.md)

**Actor attestation:** {"harness":"codex-cli","harnessVersion":"0.172.0","model":"gpt-6.2-astra","effort":"max","source":"codex-session-readback"}

## Acceptance criteria

**Criterion 1:** met. Eight fold cases exercise failures from both kinds of judgment, an intervening pass, the three stop levels, a copied count, a raised ceiling and a new activation. The third failure at `refuse` produces a hold with reason `judgment-bound`. The new activation starts its count at one on its first failure. [Fold cases](../../../scripts/test-judgments.mjs) · [Individual results](candidate-output.txt)

**Criterion 2:** met. The real result commands write the count, ceiling, level and returned items in the completion that determines the phase. Fourteen cases cover mixed and legacy history, the persisted advisory, a blocking finding with a regression basis, replay after the append, and identical and conflicting retries. Additional process tests cover simultaneous callers, conflicting final-review bytes or actors, and retries across a waiver retraction. Two simultaneous calls produced one completion and one hold. [Result and retry cases](../../../scripts/test-judgments.mjs) · [Individual results](candidate-output.txt)

**Criterion 3:** met. Held status offers zero next actions and lists `accept-overrun`, `waive`, `withdraw`, `correct` and `override-record` as its five off-ramps. The real `fix` command identifies the owner's release command. A matching acceptance restores `fix`. The projection writer lets the previous beacon age while held. [Held-phase cases](../../../scripts/test-judgments.mjs) · [Projection writer](../../../scripts/resume.mjs)

**Criterion 4:** met. A captured owner acceptance raises the absolute ceiling from three to four and from sixteen to seventeen. The command rejects a ceiling equal to the count, and replay of an acceptance for an older hold leaves the current hold in place. An unlimited acceptance releases the order and persists through the next failure. [Acceptance cases](../../../scripts/test-judgments.mjs) · [Individual results](candidate-output.txt)

**Criterion 5:** met. Nineteen drive cases cover legacy and mixed failures, an accepted ceiling, the current root's stop level, repair eligibility and the subsequent lifecycle phases. A verification that ends in a hold consumes zero incomplete attempts. Additional tests retain a later host refusal on the attempt and execute the printed acceptance from linked main, confirming that it releases the selected order. [Drive cases](../../../scripts/test-drive.mjs) · [Linked-checkout case](../../../scripts/test-judgments.mjs)

**Criterion 6:** met. Version 2 of JSON status shows `judgments` with `failed`, `ceiling`, `level` and `held`. Text status gives the same count and names the release. A target fixture refreshes the tracked status and checks that its command can travel with the checkout. [Status and portability cases](../../../scripts/test-judgments.mjs) · [Retained status fixture](../../../scripts/test-resume.sh)

**Criterion 7:** met. Three generated-skill cases exercised the router under both hosts. Each installed root now names `held` and `judgment-bound` and dropped the separate verification limit. Each changed from 11,788 to 11,754 bytes. [Installed-guidance cases](../../../packages/skeleton/test/executor-supports.test.ts) · [Byte measurements](decisions.md#wo-293-d004--one-completion-owns-the-count-the-returned-items-and-any-hold)

## Execution evidence

The checkout creation record and the activation checkpoint's parent both identify base `e0a7049f86238bd730d1eb85765274628966e899`. I stopped prematurely when my first advisory assertion matched an unrelated configuration warning. I filed the critical execution error in D003, corrected the assertion to check the advisory recorded by that completion and resumed the original activation. The corrected base had the specified outcomes on all 56 rows, with 46 failing and ten passing. The candidate passed all 56. Ten isolated mutations produced 22 expected failures paired with 22 passing controls. [Critical error and correction](decisions.md#wo-293-d003--critical-execution-error-premature-stop-on-a-false-positive-control) · [Baseline probe](baseline-probe.mjs) · [Corrected baseline](baseline-corrected.txt) · [Fault probe](fault-probe.mjs) · [Paired results](fault-output.txt)

Main integration found the checkout current. The first two complete runs found test defects in the concurrency callback and the retained waiver message. The corrected resume preflight passed in 0 h 5 min, followed by a passing complete run in 0 h 52 min. After the historical replay test changed, a fresh `npm test -- --review --keep-going` passed all 46 required suites in 0 h 50 min, including `resume`, `harness-fixtures` and `skeleton`. It ran 123 fresh tasks and reused zero. The final product gate ID is `816e4129-181d-4076-9388-2b8f14d963b1`, its tree is `ee93fdd805ce2e7ba01da6e363320151f522ed68` and its code identity is `dc57334f48367a24f0798e35d687fb2db8ca01a8291be56968d0d678808f9009`. [Callback repair](decisions.md#wo-293-d010--read-concurrent-child-output-through-its-callback) · [Waiver fixture repair](decisions.md#wo-293-d011--keep-the-retained-waiver-refusal-oracle-current) · [Historical replay repair](decisions.md#wo-293-d013--check-the-new-judgment-fields-against-the-historical-events)

The local release preparation assigned application v1.6.0 and `@dotln/skeleton` 0.96.0. The console pin and lockfile select that component. The feedback checker verified the existing behavior edition after the version-label edits. [Release assignment and component evidence](decisions.md#wo-293-d005)

## Independent review

self-review: found 14; fixed 11; recorded 3; rounds 3; unreviewed 58 lines (the product and document gates required three test repairs after round 3)

The local reports are in `docs/control/local/reviews/WO-293/`.

| Round | Reports | Disposition |
| --- | --- | --- |
| 1 | `round-1-criteria.md`, `round-1-design.md`, `round-1-consistency.md`, `round-1-combined.md` | Reviewed the whole change. Ten of 13 findings received fixes and three were recorded. |
| 2 | `round-2-criteria.md`, `round-2-design.md`, `round-2-consistency.md`, `round-2-combined.md` | Corrected one incomplete round-one fix and one newly found portability defect. |
| 3 | `round-3-combined.md` | Rechecked both repairs and found zero further defects. |

The three recorded items concern the checkout lock's duration, a hand-written acceptance that no supported command produces, and a review worker's inability to run the feedback check that the executor subsequently ran. Since the last reviewed tree, 19 lines changed in the concurrent-process test, three in the off-ramp test and 36 in the historical replay test. [Round-one dispositions](decisions.md#wo-293-d007--paired-implementation-review-round-1) · [Round-two repairs](decisions.md#wo-293-d008--execute-the-displayed-release-from-main-and-keep-the-tracked-projection-portable) · [Final review round](decisions.md#wo-293-d009--complete-the-review-ladder)

**Process cost:** The dispatch-scoped `codex-transcript-counter` observation at 2026-11-30 17:59 UTC covered 3 h 5 min and four complete product runs. The host supplied no dollar cost. The nine review reports used ten worker tasks, including one correction to report labels. [Review accounting](decisions.md#wo-293-d009--complete-the-review-ladder)

The first document gate found ten decision descriptions missing their execution prefix. I added the recorded dispatch to those fields and regenerated the decision index. The next run passed 28 of 29 suites. Its historical comparison expected the state fields captured in v0.6.0. The corrected test checks the new count, ceiling and last failed report against the original events before comparing every captured field. All seven replay tests passed in isolation. The branch terms screen listed zero context lines and zero refusals. I read zero matched lines. [Decision-record correction](decisions.md#wo-293-d012--bind-the-decision-records-to-their-execution-dispatch) · [Historical comparison](decisions.md#wo-293-d013--check-the-new-judgment-fields-against-the-historical-events)

The final `npm run test:docs -- --keep-going` passed all 29 suites in 0 h 3 min on the same code identity as the final product gate. Document gate `030eb024-e236-42bc-9066-777ba2c5a072` records tree `08a47a5f4d3896d76c413b8078f57d0ac4367e71` and the tree excluding this order's evidence, `eb6d0677771dc396da2831f865ff888743a5886c`.
