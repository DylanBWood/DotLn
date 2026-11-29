# WO-314 — Plan-first applies the patch bound to the approved proposal

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** an approved plan-first proposal resolves to different bytes, or a patch is applied to a different candidate.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Last B delivery. Qualify in the already supported elected-instance fixture. Core's default election stays off. Architecture §1 **What programs read**.

**Promise.** The owner can discuss an example patch and approve a particular candidate revision. Apply uses exactly the approved binary patch in the elected code root.

Reuse the existing candidate, `PlanProposed` document hashes and `PlanApproved` capture. Bind the candidate token, base commit, exact patch bytes, conversation digest, transformations and ordinal to the proposal event. Store the patch under the existing candidate's contained storage. Screen the real conversation before admission. Keep the readable proposal and its exact reviewed bytes. Use one captured approval for this episode. It is distinct from a grant for unattended orders.

At apply, use the accepted digest, candidate ownership and applicable approval under the writer's exclusion through the effect. Use Git's binary patch and preserve file modes. Record the intended preimages and postimages of touched paths under the candidate operation. After interruption, a proved completed operation recovers with zero extra applies. A clean preimage can retry once. A mixed or unowned state reports `unavailable`. An observation alone writes nothing. Keep code and document roots distinct for targets. `scripts/lib/plan-first.mjs:138`, `scripts/lib/plan-first.mjs:239`, `scripts/lib/plan-first.mjs:387`, `scripts/resume.mjs:2147`, `scripts/resume.mjs:2172`, `scripts/lib/control.mjs:451`.

**Acceptance criteria.** Each row runs `npm test -- --only harness-fixtures`. The fixture drives the existing `plan-proposed`, `plan-approved` and `node scripts/plan-first.mjs apply WO-099` routes. `scripts/test-harness.mjs:1`, `scripts/test-plan-first.mjs:49`, `scripts/test-plan-first.mjs:84`.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | A reviewed proposal quotes an extra example containing a real outer diff marker. | The accepted candidate digest equals `P`. | Base, the existing duplicate-outer-block fixture reaches `candidate diff does not match proposal.md`. A marker inside patch payload already passes. `scripts/test-plan-first.mjs:73`, `scripts/lib/plan-first.mjs:369`. |
| 2 | A genuine proposal turn uses different human heading wording. | `PlanProposed` occurs once. | Base, the existing check requires `conversation.md requires dated writer headings`. `scripts/lib/plan-first.mjs:328`. |
| 3 | The reviewed conversation changes after approval. | Apply effects are `0`. | Plant comparison of only the candidate digest in the existing changed-document fixture. `scripts/test-plan-first.mjs:175`. |
| 4 | The approved patch contains the fixture binary file. | Its applied bytes are exactly `[0,255,1]`. | Plant text-only extraction in the existing binary patch fixture. `scripts/test-plan-first.mjs:101`. |
| 5 | The current candidate token changes immediately before apply. | Apply reports `candidate-lease-mismatch`. | Plant validation only before the last effect in the existing `applyPlanCandidate` double. |
| 6 | Another accepted proposal supersedes the approval before the first write. | Writes from the superseded approval are `0`. | Schedule supersession between the current `requirePlanApproval` and Git effect. `scripts/lib/plan-first.mjs:387`. |
| 7 | A target order is approved. | The changed code root is the fixture's registered target. | Plant using `documentRoot` for the Git effect in the existing target fixture. `scripts/test-plan-first.mjs:298`. |
| 8 | Execution stops after applying the patch and before acknowledging it. | Re-entry performs `0` additional Git applies. | Interrupt the existing successful apply immediately after its effect. `scripts/lib/plan-first.mjs:387`. |
| 9 | Only a subset of expected postimages can be proved on recovery. | Its application status is `unavailable`. | Plant “any postimage means complete” in the existing apply recovery fixture built from the candidate's touched paths. |
| 10 | An enrolled instance has plan-first off. | Proposal-related writes for an ordinary start are `0`. | Plant unconditional candidate creation in the existing feature-election fixture. `scripts/lib/feature-registry.mjs:20`, `scripts/test-harness.mjs:22015`. |

**Removal.** Delete 82 lines in `readPlanMarker`, `proposalDiff` and the marker/heading admission branches at `scripts/lib/plan-first.mjs:260`, `scripts/lib/plan-first.mjs:311` and `scripts/lib/plan-first.mjs:346`. Add three functions and an estimated 78 production lines. Already accepted legacy episodes are checked against their recorded document and patch digests. No new command, election, stop or general-purpose proposal store.

**Handoff and reversal.** Retain the clean and example cases, the original approval, patch digest, binary result and interrupted apply. Update the elected feature's own guide. There is no recorded operator incident for this move. Its evidence is a reachable public-fixture refusal and a real patch-writing boundary. Restore the previous writer for future proposals on rollback. Preserve approved bytes and the original approval requirement for pending ones.
