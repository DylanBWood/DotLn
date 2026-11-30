# WO-293 final review

**Verdict:** Pass. All seven criteria are met. Core held a fixture order at its third failed judgment, and the shipped instance default stopped the drive while leaving attended repair available. In both cases the owner's captured acceptance admitted the next repair.

**Actor attestation:** {"harness":"codex-cli","harnessVersion":"0.172.0","model":"gpt-6.2-astra","effort":"max","source":"codex-session-readback"}

**Process cost:** entry 52868 tokens; handoff 9084374 tokens; source codex-transcript-counter

The dispatch-scoped observations ended at 19:12:12 UTC and 19:17:49 UTC on 2026-11-30. The handoff observation includes 8,890,496 cached input tokens. The host supplied no dollar cost. This review used no workers.

## Subject and integration

The activation, the verifier's base and the fetched main commit all resolve to `e0a7049f86238bd730d1eb85765274628966e899` (v1.5.1). The integration command took in no changes. The working tree and the dispatch checkpoint have the same product code identity, `dc57334f48367a24f0798e35d687fb2db8ca01a8291be56968d0d678808f9009`. The complete review run recorded at 17:56 UTC passed all 46 required suites on that identity, including `resume`, `harness-fixtures` and `skeleton`. Reusing it saved a repeat of the 0 h 50 min run. The final document gate judges the authored review and publication text. [Implementation handoff](../../evidence/WO-293/handoff.md) · [Order control record](../../control/orders/WO-293.jsonl)

VER-001 is the complete verification sequence. Its current SHA-256 matches the digest on its passing completion. I reviewed the implementation and tests against the original criteria, the six carry-ins and the planning receipt. The verifier replayed 210 order logs, including WO-288, and found that every state field present on the base kept its value. WO-288 remained in repair with 15 failures. The fixture tests separately cover its prospective release from a hold at 16 by accepting a ceiling of 17. [Verification](../../verifications/WO-293/VER-001.md) · [Replay evidence](../../evidence/WO-293/verification-001-probes.md#s7-the-real-corpus) · [Planning judgment](../../planning/refutations/2026-11-29-planning-d8d392a395a083be-074.md)

## Criteria

**Criterion 1:** met. All eight fold cases passed. Both kinds of failure count from the latest activation. A pass preserves the count, a new activation resets it, and a recorded count inconsistent with its events is refused. [Fold cases](../../../scripts/test-judgments.mjs)

**Criterion 2:** met. All 14 result cases passed, including interruption after append and before projection. I reproduced an identical `FINAL-003` retry that adopted the completion and a conflicting verdict that was refused. In the exported instance, `VER-003` recorded one advisory and returned criterion 1 in the same failed completion. [Result and retry evidence](../../evidence/WO-293/verification-001-probes.md)

**Criterion 3:** met. All four action cases passed. In the core reproduction, the held order offered no next dispatch and listed the five specified off-ramps. The matching acceptance made `fix` the next action. [Core reproduction](../../evidence/WO-293/verification-001/s2-final-hold.mjs)

**Criterion 4:** met. All six ceiling cases passed. I reproduced a release from three to four followed by a second hold at four. Two concurrent releases of that second hold produced one acceptance for `VER-004`. The verifier separately checked a stale hold reference, an unlimited ceiling and refusal of an invalid capture. [Acceptance evidence](../../evidence/WO-293/verification-001-probes.md)

**Criterion 5:** met. All 19 drive cases passed, including mixed failures, legacy events, the current root setting and completion of an attempt that ends in a hold. A clean starter export reproduced the default behavior with two earlier failures and a third result from the exported command. Its drive stopped at `judgment-bound` and routed `fix` after an accepted ceiling of four. [Export observation](../../evidence/WO-293/decisions.md#wo-293-d014--carry-the-verified-judgments-forward-and-check-the-exported-default)

**Criterion 6:** met. Both status cases passed. The core reproduction showed three of three at `refuse`, the held flag and the release command. The export showed the same count at `advise` with the held flag false. Both expose the version 2 status object. [Status observations](../../evidence/WO-293/verification-001-probes.md)

**Criterion 7:** met. All three emitted-router cases passed. Each installed router root is 11,754 bytes, down from 11,788, and names the two new stops. The complete run includes the skeleton build and tests. [Emission tests](../../../packages/skeleton/test/executor-supports.test.ts)

## Release and compatibility

The release surfaces agree on DotLn v1.6.0 and the console's pin to skeleton 0.96.0 matches the lockfile. The kit guide covers hold release and attended repair. The execution guide describes capture, replay and the drive's current stop setting. The upgrade notes distinguish the new status schema from the existing control-event schema and explain when the native checkout lock first needs the host compiler. [Release notes](RELEASE-NOTES.md) · [Operator guide](../../KIT.md#when-an-order-keeps-failing)

I checked the surfaces VER-001 left for final review. The 12 changed hook wrappers and the harness manifest differed from the base only in digests and snapshot paths. Both authority editions refer to the same historical transcript blob. The current evidence pointer selects edition 002, and the authority checker passed 40 bundle comparisons. The work-order and decisions indexes trace to the order, its control events and its decisions. The meter snapshot is a dated observation. A disposable export of the dispatch checkpoint verified all 1,115 manifest files, including its emitted harness. Live target-repository operation, Linux and WSL2 were outside the executions recorded here. [Authority edition](../../evidence/WO-293/authority/002/bundle-diff.json) · [Review decision](../../evidence/WO-293/decisions.md#wo-293-d014--carry-the-verified-judgments-forward-and-check-the-exported-default)

I read zero context lines from the branch terms screen. It reported zero refusals.

## Findings

<!-- dotln-findings:start -->
[]
<!-- dotln-findings:end -->
