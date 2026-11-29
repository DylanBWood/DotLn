# WO-309 — A decision is filed once by the role that made it

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** a decision is duplicated or attributed to the wrong order; or a marker claims an integration that did not finish; or an amendment can adopt different decision bytes; or a decision loses its identity on the way to a target or a resident.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Architecture §1 **What programs read**.

**Promise.** Integration retries, amendments and target filing can identify the exact decision its author made.

`npm run meta -- --decision decision.json` replaces manual insertion of a heading and JSON fence. Use the existing decision fields, with an order-scoped operation key, revision link, provenance and typed optional experiment, correction, follow-up and write-back references. The role supplies the reasoning. The writer allocates the ID under an order lock. Use the checkpoint as integration's operation key. A repeated identical request recovers the original revision. Competing payloads conflict. Publish a complete durable entry before rendering its human view. A reader selects the last complete accepted revision. An explicit writer can repair a view. A status read has no write effect.

Keep old anchors, committed amendment bytes and unknown historical provenance. Move the decision record with the view when a registered target is its elected home. The target reader verifies the referenced blob. `scripts/lib/meta.mjs:119`, `scripts/lib/meta.mjs:328`, `scripts/lib/worktree-integration.mjs:397`, `scripts/lib/plan-receipts.mjs:1332`, `scripts/lib/target-record-reader.mjs:85`.

**Acceptance criteria.** Rows 1–5 run `npm test -- --only worktree-integration`. Rows 6–8 run `npm test -- --only meta`. Rows 9–11 run `npm test -- --only target-worktree`.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | A prose example contains this checkpoint's exact marker. | One genuine decision is allocated. | Base, `decisionStub` returns immediately on the marker. `scripts/lib/worktree-integration.mjs:397`. |
| 2 | The page quotes an unused `D900` after actual `D001`. | The next decision ID ends in `D002`. | Base, the stub scans the page for its largest number. `scripts/lib/worktree-integration.mjs:410`. |
| 3 | Two different operations reach the same order concurrently. | The resulting ID set is exactly `["D002","D003"]` in the fixture's local numbering. | Plant the current text-number allocation behind a barrier that lets both writers read first. |
| 4 | The accepted checkpoint operation is repeated. | Its decision ID equals the first accepted ID. | Plant unconditional allocation on retry in the existing integration writer. |
| 5 | A retried checkpoint changes its grounds. | The writer reports `decision-conflict`. | Plant marker-only recovery in `decisionStub`. |
| 6 | A role's paraphrase sounds like an operator dispatch. | The increment to owner interventions is `0`. | Base, `operatorDirections` classifies dispatch wording. `scripts/lib/meta.mjs:1199`. |
| 7 | A correction follows an amendment that bound the original revision. | The amendment's decision digest remains `H`. | Plant latest-revision selection in the existing committed amendment reader. `scripts/lib/plan-receipts.mjs:1339`. |
| 8 | Writing stops after durable admission and before the view. | Re-running the writer produces one anchor for the accepted ID. | Plant allocating again on missing view in the existing append/render path. |
| 9 | The current decision lives in the registered target. | Resident grounds equal `fixture-ground`. | Plant launchpad-only reading in `readTargetRecord`. `scripts/lib/target-record-reader.mjs:91`. |
| 10 | The target path contains a different decision blob. | The result reports `decision-blob-mismatch`. | Plant a path-only check in the existing target record reader. |
| 11 | A resident requests a decision window of zero. | Decision-history reads are `0`. | Plant eager history loading in `observeMissionDocuments`. `packages/skeleton/src/mission-check-source.ts:396`. |

**Removal.** Delete 52 lines across the integration marker/number branches and release preparation's stub and append paths. Add four functions and an estimated 135 production lines for serialized append, revision selection, rendering and transfer. Historical fence decoding remains. The net increase buys conflict detection and preserves exact amendment identity through a target move. `scripts/lib/worktree-integration.mjs:397`, `scripts/lib/worktree-integration.mjs:488`, `scripts/lib/release-preparation.mjs:63`, `scripts/lib/release-preparation.mjs:93`.

**Handoff and reversal.** Retain the two-writer trace, old amendment replay and tampered-target result. Replace the hand-edit instruction in role guidance. No new stop. Render the prior form for future writers on rollback. Preserve accepted IDs and the revision resolver for decisions already cited.
