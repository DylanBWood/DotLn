# WO-325 — The board reads release-list rows

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** a printed row of the release listing loses or misstates a release.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Split from 310. Architecture §1 **What programs read**.

**Promise.** A display heading can change without making an actual release disappear from the board.

`npm run release -- list --json` exposes the same tag, commit, application and order data used by the human listing. This flag replaces the board's TSV extraction. Select the old adapter only for an identified older producer. Preserve the special `v0.2.0` attribution from its pinned evidence revision. `scripts/release.mjs:4396`, `scripts/lib/release-tags.mjs:159`, `packages/console/src/text-sources.ts:239`.

**Acceptance criteria.** Each row runs `npm test -- --only console` against the release-list producer and board adapter.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | The fixture localizes the TSV header. | The board still contains tag `v1.2.3`. | Base, `parseReleases` throws `release-list header changed`. |
| 2 | A tag points to fixture commit `T` in the local Git repository. | The displayed release commit equals `T`. | Plant the current checkout's HEAD in `listPublishedReleases`. `scripts/release.mjs:4396`. |
| 3 | A fresh clone reads the early `v0.2.0` attribution. | Its order set equals the set frozen from the exceptional historical source. | Freeze the set before implementation from the committed early page. Plant use of the current editable copy at `historicalWorkOrders`. `scripts/lib/release-tags.mjs:159`. |
| 4 | A known current producer returns a malformed row. | The source reports `release-list-invalid`. | Plant fallback to an empty display list in the existing console collector. `packages/console/src/collect.ts:340`. |

**Removal.** Zero physical lines. Remove the 24-line TSV parser from the current path in this delivery, retain it for an identified old kit, and add one projection of an estimated 22 lines. This keeps older roots inspectable while allowing the current board to consume the producer's result.

**Handoff and reversal.** Retain the human listing and JSON from the same repository. Add the flag to existing listing help. No new stop. Restore the previous display for an older board without rewriting release attribution.
