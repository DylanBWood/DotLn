# WO-308 — The queue has one declared sequence

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** the marked sequence loses, changes or wrongly pairs a live entry, or the sequence that was judged differs from the one displayed.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** This order owns sequence data only. Architecture §1 **What programs read** and §4 **How the queue runs**.

**Promise.** The index and planning subject agree about queue order, lane groups, placement and the evidence that makes a conditional entry eligible.

The planner edits `sequence.json` under the configured planning root. It has a version, ordered groups, order IDs and labels, placement, and references to eligibility observations where applicable. The existing index exposes that projection to planning, entropy, resident cards and the board. A group is scheduling information. Starting both entries requires the owner's applicable authority. WO-304 owns pass identity and close. A historical subject selects its original sequence at its recorded revision. A fresh export seeds a valid queue using the same writer. `scripts/work-orders.mjs:189`, `scripts/lib/plan-subject.mjs:489`, `scripts/lib/entropy-review.mjs:2628`, `scripts/launchpad.mjs:1268`.

**Acceptance criteria.** Rows 1–6 run `npm test -- --only work-orders-fixtures` through `npm run work-orders -- index --json`. Rows 7–8 run `npm test -- --only plan-refutation` through `npm run plan -- subject`. Row 9 runs `npm test -- --only launchpad-planning` through the existing export fixture. `scripts/test-launchpad-planning.mjs:233`.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | A paragraph quotes a second complete, real sequence block. | The registered sequence remains `["WO-901","WO-902"]`. | Base, two top-level marker pairs produce `expected one marked proposed sequence`. `scripts/work-orders.mjs:189`. |
| 2 | The registered pair is reversed. | The index order is `["WO-902","WO-901"]`. | Plant reading of the unchanged display block in `readIndex`. `scripts/work-orders.mjs:304`. |
| 3 | An empty eligible group is explicitly retained. | Its projected members are `[]`. | Plant the base blank-line group reconstruction, which can create groups only when it sees an item. |
| 4 | A registered order occurs twice. | The field error names `duplicate:WO-901`. | Plant first-entry-wins in the existing sequence duplicate check. |
| 5 | A trigger has no observed witness. | Its queue disposition is `conditional`. | Plant selection from the order's position alone at index topology projection. `scripts/work-orders.mjs:244`. |
| 6 | A parked order has an otherwise satisfied dependency. | Its queue disposition is `parked`. | Plant eligibility from dependency satisfaction alone. |
| 7 | A pass narrative includes another dated planning heading. | The pass ID still equals the ID supplied by 304. | Base, `planningPasses` derives an ID from a dated heading. `scripts/lib/plan-subject.mjs:1011`. |
| 8 | An old receipt binds the byte extent of the original sequence. | Its reconstructed subject digest equals `H`. | Plant current queue selection in the existing committed subject reader. `scripts/lib/plan-subject.mjs:502`. |
| 9 | A fresh starter receives an empty queue. | Its index's ordered IDs are `[]`. | Plant the old narrative-only seed in the existing export path. `scripts/launchpad.mjs:1268`. |

**Removal.** Replace 15 lines of sequence seeding at `scripts/launchpad.mjs:1268`. The 77 lines of old sequence parsing and subject slicing remain for historical subjects. Add two functions and an estimated 69 production lines. One declared queue supplies a stable eligibility observation to a drive and removes repeated interpretation of editorial formatting.

**Handoff and reversal.** Retain exported and populated queue comparisons, groups and legacy replay. Record reads and peak memory on the ordinary planning check. Update sequence editing instructions. No new command or stop. Regenerate the prior queue form for older consumers from the last accepted sequence. Keep historical pass aliases with 304.
