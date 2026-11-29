# WO-328 — Starter update reads the installed kit identity

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** prose selects the wrong upstream revision for an installed starter.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Split from 310. Architecture §1 **What programs read**.

**Promise.** Starter update compares the installed kit with the revision named by its validated manifest. An edited upstream page remains visible as document drift.

Use the existing export manifest and verify its commit and scope before selecting update inputs. Produce and check `UPSTREAM.md` from that identity. Convert every update branch currently using the page-derived `.named` value, including finish and already-current paths. Select the historical importer only for a pinned pre-manifest export. `scripts/launchpad.mjs:2622`, `scripts/launchpad.mjs:2650`, `scripts/launchpad.mjs:2862`, `scripts/launchpad.mjs:3244`, `scripts/launchpad.mjs:3273`.

**Acceptance criteria.** Each row runs `npm test -- --only launchpad-update` through the existing update fixture.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | A rendered page names another valid commit while the manifest binds `T`. | The selected installed revision is `T`. | Base, update branches consult the parsed `.named` field. `scripts/launchpad.mjs:3273`. |
| 2 | The rendered upstream page is stale. | The document check identifies `UPSTREAM.md`. | Plant a manifest-only success in the current provenance comparison. `scripts/launchpad.mjs:2650`. |
| 3 | A modern manifest is missing while the page looks valid. | The installed identity is `unavailable`. | Plant fallback by file presence at `kitProvenance`. |
| 4 | A known pre-manifest export is inspected. | Its revision equals the original pinned commit `T`. | Plant unconditional modern selection on the existing old export fixture. |

**Removal.** Zero physical lines. The 18-line `upstreamCommit` reader remains for pinned pre-manifest data. Its use to decide a current update ends here. Add one function and an estimated 22 production lines. The cost removes a mutable page from selection of an update base.

**Handoff and reversal.** Retain comparisons on one old export and one modern export. Update the provenance explanation. No new command or stop. Render the previously supported upstream page from the retained manifest for older tools.
