# WO-322 — The index and resident read the same order card

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** an order is wrongly blocked or started because of how the index projected it; or the board shows a scope or a standing other than the filed revision's; or a resident binds another revision; or the mission check accepts a wrong mission. It needs WO-302's contract first.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Requires 302. Architecture §1 **What programs read**.

**Promise.** An owner looking at an open order sees the same current contract in the index, resident card and mission projection. A warm resident notices a same-size replacement without reparsing every order on each request.

Feed the existing card projection the admitted contract. Include both authority roots and the applicable contract in invalidation. Use the committed blob identity for a committed revision. For dirty inputs, use a reliable change notification or file identity/change stamp and verify the affected bytes. Invalidate on overflow or uncertain provenance. A path with unknown contents produces an unavailable result. `scripts/lib/work-order-cards.mjs:21`, `scripts/lib/work-order-cards.mjs:44`, `scripts/resident-bind.mjs:378`, `scripts/lib/mission-documents.mjs:16`.

**Acceptance criteria.** Rows 1–2 run `npm test -- --only work-orders-fixtures` through `npm run work-orders -- index --json`. Rows 3–6 run `npm test -- --only resident-bind` on the same long-lived resident.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | A current contract declares `target-a`. | The index card's repository is `target-a`. | Plant the base `parseHeader` source in the index. `scripts/work-orders.mjs:114`. |
| 2 | A current contract is corrupt. | Its card reports `contract-invalid:WO-901`. | Plant an empty successful card in the existing card source. `scripts/lib/work-order-cards.mjs:97`. |
| 3 | An accepted revision changes `alpha` to `bravo` at the old length and modification time. | The already-running resident returns `bravo`. | Base, the stamp uses size and modification time and the authority filter selects `.md`. `scripts/lib/work-order-cards.mjs:35`, `scripts/lib/work-order-cards.mjs:45`. |
| 4 | The resident is asked again about the same clean committed identity. | Full reads of unrelated contract contents are `0`. | Plant a full authority-content scan on each existing card-cache hit. |
| 5 | The mission view asks for the changed objective. | Its objective is `bravo`. | Plant the old narrative-only `missionContract` adapter. `scripts/lib/mission-documents.mjs:16`. |
| 6 | The card is requested for an old pinned activation. | Its authority digest equals the original `H`. | Plant latest-by-order-ID selection at the existing resident binding. |

**Removal.** Delete the eight-line `stamp` body at `scripts/lib/work-order-cards.mjs:45`. Add two functions and an estimated 55 production lines. The old 58-line header reader and 29-line mission projection remain for old orders. The increase buys correct warm-cache invalidation with bounded reads.

**Handoff and reversal.** Retain actual card values and open-file counts for cold, warm and same-size changes. Update the resident evidence reference to the contract identity. No new command or stop. Older clients can be served the existing card shape from the accepted record.
