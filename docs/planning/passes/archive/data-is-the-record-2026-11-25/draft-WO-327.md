# WO-327 — The board reads the beacon producer's observations

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** the board shows a beacon under a wrong group, age, refusal or provenance.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Split from 311. Architecture §1 **What programs read**.

**Promise.** The board can show a worktree, an unavailable observation and the group that the beacon producer actually observed, independently of terminal formatting.

`npm run worktree -- constellation --json` projects the public fields of the individual and group observations already passed to the renderer. This flag replaces the console's display parser for a current producer. Preserve observation age, codebook version, provenance and unknown states. Apply the same privacy boundary before either public rendering. `scripts/worktree.mjs:1240`, `scripts/lib/beacons.mjs:39`, `packages/beacons/src/control-beacon-fs.mjs:422`.

**Acceptance criteria.** Each row runs `npm test -- --only console` through the board's constellation collector. Capture the producer's rows independently before calling the renderer. `packages/console/test/board.test.ts:680`.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | The terminal renderer changes the `Group Beacon` heading. | The board's group count equals the captured producer count. | Base, `parseConstellation` throws `constellation group line is absent`. `packages/console/src/text-sources.ts:264`. |
| 2 | A worktree observation is unavailable. | Its public observation is `unavailable`. | Plant projection of an unavailable producer row as active at the existing console adapter. |
| 3 | A refusal carries a synthetic private directory. | Occurrences of the private directory in public output are `0`. | Plant serialization of the raw refusal row before the existing stripping boundary. `packages/console/src/text-sources.ts:296`. |
| 4 | A producer supplies an unknown phase under its recorded codebook. | The board phase is `unknown`. | Plant a default phase in the existing codebook projection. `scripts/lib/beacons.mjs:25`. |

**Removal.** Zero physical lines. Retire the 65-line `parseConstellation` from the current path in this delivery. It remains for an identified older producer. Add one projection and an estimated 35 production lines. The increase buys typed unavailable and privacy-preserving observations without duplicating beacon storage.

**Handoff and reversal.** Retain producer/board comparisons and the altered human output. Document the flag beside `constellation`. No new stop. Continue to render the older display from the same public projection when serving an older board.
