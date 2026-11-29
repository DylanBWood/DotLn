# WO-326 — Release close reads the worktree's cleanup outcome

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** a message makes an incomplete cleanup read as settled.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Split from 310. Architecture §1 **What programs read**.

**Promise.** An interrupted close can report which cleanup effect occurred and resume at the first outstanding effect.

The existing finish/settle operation gives its release caller a private structured result for the invocation. Carry operation identity, actual or prospective removal, blocker, retained journal and proof. Verify observable filesystem and Git state. Keep the present human display. `npm run release -- close WO-901` and the existing `worktree finish` and `settle` commands keep their purposes. `scripts/release.mjs:2685`, `scripts/release.mjs:2717`, `scripts/release.mjs:2791`, `scripts/release.mjs:2814`.

**Acceptance criteria.** Each row runs `npm test -- --only release-preparation` using the existing finish/release doubles and their effect counters. `scripts/test-release-preparation.mjs:902`.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | The journal was retained and the success message is reworded. | The close result records `journal-retained`. | Base, retention is extracted from printed output in `finishPublishedWorktreeOperation`. `scripts/release.mjs:2699`. |
| 2 | A dry run reports prospective worktree removal. | Actual removals are `0`. | Plant treating the existing prospective-removal line as completion. `scripts/release.mjs:2793`. |
| 3 | The child reports completion but the worktree still exists. | Removal is `unconfirmed`. | Plant trust in the child result alone instead of the existing physical observation. `scripts/release.mjs:2791`. |
| 4 | Publication succeeds and cleanup then fails. | On retry, additional publication effects are `0`. | Plant restarting at publication in the existing partial-close fixture. |
| 5 | The cleanup result is lost before its proof is durable. | Cleanup status is `unknown`. | Plant success from the existing `finished` display line alone. |
| 6 | A live journal blocks removal. | The recorded outstanding action is `retain-journal`. | Plant an empty-success result at the current blocker branch. `scripts/release.mjs:2814`. |

**Removal.** Delete 61 lines in three output-interpretation blocks of `finishPublishedWorktreeOperation` at `scripts/release.mjs:2699`, `scripts/release.mjs:2793` and `scripts/release.mjs:2814`. Add two functions and an estimated 80 production lines. The 19-line net cost separates a completed effect from language describing a prospective one.

**Handoff and reversal.** Retain physical before/after observations and per-effect counts. Update the existing close help for partial results. No new public flag or stop. An older caller can render the same messages. Preserve a partial close's recorded effects across rollback.
