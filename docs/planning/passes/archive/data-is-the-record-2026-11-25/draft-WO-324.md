# WO-324 — A candidate enters through the follow-up register

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** a heading makes a false follow-up candidate or drops an accepted one, or accepted intake is duplicated or lost.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** The candidate half of the former WO-308. Architecture §1 **What programs read**.

**Promise.** A note enters the queue of candidates when its author files it or a disposition command accepts it. Renaming the note preserves its identity.

Extend `npm run plan -- followups --apply candidate.json` with a candidate request. Reuse the existing register, lock, safe write and `FUP` IDs. An entropy acceptance submits its receipt and finding ID as the operation key. Keep original source references, dispositions and reopenings. `--sync` refreshes registered sources. Import legacy discoveries once against a pinned population. Decision filing links an existing ID or uses this writer. `scripts/refute-plan.mjs:87`, `scripts/lib/planning-followups.mjs:634`, `scripts/lib/planning-followups.mjs:643`, `scripts/lib/entropy-review.mjs:2278`.

**Acceptance criteria.** Rows 1–5 run `npm test -- --only process-debt` through `plan followups`. Rows 6–7 run `npm test -- --only entropy` through the existing disposition path.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | An unfiled `## Candidates` section has one real top-level bullet. | The register delta is `0`. | Base, the qualifying heading and bullet are discovered. `scripts/lib/planning-followups.mjs:229`, `scripts/lib/planning-followups.mjs:259`. |
| 2 | The planner files the same source explicitly. | The register delta is `1`. | Plant admission only through the old heading collector on the same source presented without that heading. |
| 3 | A filed source moves to a renamed page. | Its `FUP` ID equals the ID captured before the move. | Plant allocation by current source path in the existing sync fixture. |
| 4 | A disposed candidate is imported again. | Its disposition remains `declined`. | Plant replacement by the default open entry at `syncFollowups`. `scripts/lib/planning-followups.mjs:657`. |
| 5 | Concurrent requests file two different sources. | The accepted source set equals `["S1","S2"]`. | Plant a stale pre-lock register read in the existing locked writer. |
| 6 | One accepted entropy finding is delivered twice. | Its source key occurs once. | Plant the current unconditional prose append for both deliveries. `scripts/lib/entropy-review.mjs:2278`. |
| 7 | The same operation key is reused for another source. | Admission reports `source-conflict`. | Plant equality by operation key alone before the existing register write. |

**Removal.** Delete 52 lines of `appendCandidate` at `scripts/lib/entropy-review.mjs:2278`. Keep 86 lines of discovery for explicit import. Add two functions and an estimated 65 production lines. The 13-line net cost buys idempotent intake without an ongoing product-tree scan.

**Handoff and reversal.** Retain before/after source IDs and two concurrent outcomes. Update candidate and entropy instructions. No new command or stop. Export the accepted rows with their original IDs and source links before restoring legacy intake.
