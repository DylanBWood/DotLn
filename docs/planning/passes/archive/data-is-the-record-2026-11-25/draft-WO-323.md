# WO-323 — A derived order uses the common contract writer

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** a supported derived order loses its allocation or gains another's authority, or one is created with duplicate or mismatched provenance. It needs WO-302's contract first.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Requires 302. Place after the applicable execution reader before enabling modern derived starts. Architecture §1 **What programs read**.

**Promise.** Retrying an allocation recovers one order with its original parent, identity and contract.

Reuse the allocation lock, request hash, provenance, compiled payload and `WorkOrderIdentityAllocated` event. Materialize the pair from one accepted allocation. Keep draft-only intent in its present draft state when the compiler supplies only strings. A ready modern order must receive its actual proof from its producer. A legacy ready order can finish through its recorded allocator version. `scripts/lib/derived-orders.mjs:166`, `scripts/lib/derived-orders.mjs:194`, `scripts/lib/derived-orders.mjs:230`, `scripts/lib/derived-orders.mjs:289`, `packages/compiler/src/types.ts:116`.

**Acceptance criteria.** Each row runs `npm test -- --only work-orders-fixtures` through the allocation/materialization fixture and checks the existing control event or indexed order. The executor includes the public derived-order fixture in that selection and retains its selected count. The baseline calls the existing allocator directly if the surrounding selection lacks that case.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | The same request is delivered twice. | `WorkOrderIdentityAllocated` occurs once for its request hash. | Plant a second allocation in the existing retry branch. `scripts/lib/derived-orders.mjs:194`. |
| 2 | Materialization stops after its first file. | Recovery yields the original contract digest `H`. | Plant recomputation from current defaults during the existing event replay. `scripts/lib/derived-orders.mjs:245`. |
| 3 | An ordinary order already owns the next candidate number. | The number allocated is the independently known next free ID. | Plant a scan limited to the derived root in the existing allocator. `scripts/lib/derived-orders.mjs:195`. |
| 4 | A draft intent supplies only a criterion string. | Its activation count is `0`. | Plant `activate: true` in the existing draft-intent route. `scripts/lib/derived-orders.mjs:289`. |
| 5 | A ready derived order belongs to parent activation `A`. | The filed provenance names `A`. | Plant latest-parent-by-number in the existing allocation fixture. |
| 6 | A pre-cutover allocation carries a historical `sectionsHash`. | Replay returns the original `sectionsHash`. | Plant current rendering before validating the old recorded hash. `scripts/lib/derived-contract.mjs:131`. |

**Removal.** Zero physical lines. The old 29-line generated-section validator and allocator ABI still serve recorded allocations. Add two functions and an estimated 55 production lines for common materialization and recovery. A second allocator and proof invented from a string would both be costlier.

**Handoff and reversal.** Retain interrupted and concurrent allocation evidence. Update the derived-order authoring example. No new command or stop. Restore the earlier writer for future legacy allocations while keeping every used ID and accepted event.
