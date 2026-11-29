# WO-311 — Planning and the board read the same capability assessments

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** planning loses a dated or scoped capability assessment, or the board conflates two.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Architecture §1 **What programs read**.

**Promise.** A planner and a board reader can identify the same assessment, its scope and its evidence. An assessment of one recovery path cannot replace a different live assessment of the same capability.

The product editor files identified capability entries with capability ID, scope, level, date or original ordinal, evidence and source revision. Preserve every older assessment in source order. Select the latest applicable assessment per scope. Feed the existing subject and board projections. Bind new subjects to the accepted revision. Keep the legacy parser for old receipts. General product standards, audience metadata, pending rungs and beacons have separate dispositions in B. `scripts/lib/plan-subject.mjs:650`, `scripts/lib/plan-subject.mjs:1000`, `scripts/lib/plan-continuation.mjs:544`, `packages/console/src/text-sources.ts:144`.

**Acceptance criteria.** Rows 1–4 run `npm test -- --only plan-refutation` through `plan subject`. Rows 5–7 run `npm test -- --only console` through normal collection.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | Two `runtime.resident` assessments have different live scopes. | Both original scope IDs are present. | Plant a map keyed solely by capability ID in the existing capability fold. `docs/work-orders/WO-088-phrase-table-single-source.md:813`. |
| 2 | Two assessments of the same scope have the same displayed date. | Their evidence IDs remain in original ordinal order. | Plant date-only deduplication in the existing history projection. `scripts/lib/plan-continuation.mjs:544`. |
| 3 | The later WO-056 assessment applies to `runtime.independent-verification`. | Its selected evidence reference is `WO-056`. | Plant first-row selection in `capabilityRows`. `docs/work-orders/WO-088-phrase-table-single-source.md:692`. |
| 4 | An old signed planning subject is rebuilt. | Its digest equals the original `H`. | Plant current assessments in the committed reader. `scripts/lib/plan-receipts.mjs:287`. |
| 5 | A rendered capability table's heading is renamed. | The board row still identifies the accepted assessment `C1`. | Plant the existing table-based `parseCapabilities` as the current source. `packages/console/src/text-sources.ts:144`. |
| 6 | The current assessment file is corrupt. | The affected section reports `capabilities-unavailable`. | Plant an empty-success catch in the existing board collector. |
| 7 | The board collects capabilities in the populated fixture. | The Markdown-structure child receives `0` capability documents. | Base, collection explicitly includes the capability document. `packages/console/src/collect.ts:142`, `packages/console/src/collect.ts:359`. |

**Removal.** Remove the two capability-input associations at `packages/console/src/collect.ts:146` and `packages/console/src/collect.ts:359`. The 31-line board parser and nine-line planner reader remain for identified older revisions. Add two functions and an estimated 64 production lines. The gain is preservation of scoped assessments and one fewer document traversed. The full board still invokes its shared structure child for two other documents.

**Handoff and reversal.** Retain frozen scoped rows, historical receipt and child arguments. Update capability editing instructions. No new command or stop. Export the prior table with all scoped rows and ordinals intact. Adopt any actual assessment change through the existing planning authority.
