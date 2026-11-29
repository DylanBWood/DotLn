# WO-329 — Release and target filing carry the bound order

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** release preparation assigns a policy other than the filed one, or a target receives an incomplete or a different revision of an order. It needs WO-302's contract first.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Requires 302's contract and the bound identity from 321. Enable ordinary modern filing after 322 is installed in the root. Derived filing also requires 323. Architecture §1 **What programs read**.

**Promise.** Preparing a release and moving its records to a registered target preserve the reviewed order, including the distinction between its release policy and the version it later receives.

`npm run release -- prepare --local` reads the contract policy at the bound revision. Use the existing release assignment and integration records for the chosen version. Include the sidecar and its narrative in the target record commit with their configured relative paths. Verify the contract blob, the records commit's parent and the footer revision. For an individual migration, compare both old projections with the new fields before accepting the binding. Existing activations, parked orders and signed judgments keep their original sources. `scripts/lib/release-preparation.mjs:151`, `scripts/lib/release-preparation.mjs:176`, `scripts/release.mjs:902`, `scripts/lib/target-worktrees.mjs:155`, `scripts/lib/target-records.mjs:186`.

**Acceptance criteria.** Rows 1–3 run `npm test -- --only release-preparation`. Rows 4–7 run `npm test -- --only target-worktree`.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | The title in the rationale quotes a different release class. | Preparation uses `minor` from the accepted policy. | Plant the base `headerFields("Release classification")` selection at preparation. |
| 2 | Integration assigns a later available version. | The judged contract digest remains `H`. | Plant the old inline version rewrite against the authority bytes. `scripts/lib/release-preparation.mjs:160`. |
| 3 | A proposed conversion drops a preflight duty. | The comparison reports `preflight` for that order. | Plant comparison of title and criteria only using the old independently read preflight list. `scripts/lib/handoff-ledger.mjs:97`. |
| 4 | The target is the elected record home. | The target contract blob equals the blob of the bound file. | Base, the source list includes only the Markdown order. `scripts/lib/target-worktrees.mjs:155`. |
| 5 | A different valid contract occupies that path at the target. | Verification reports `contract-blob-mismatch`. | Plant a path-exists-only check in `readTargetRecord`. `scripts/lib/target-record-reader.mjs:85`. |
| 6 | A records commit has an unexpected parent. | The fixture records `0` accepted target filings. | Plant acceptance of any commit containing the right path. `scripts/lib/target-records.mjs:186`. |
| 7 | An already active legacy target order is filed after the upgrade. | The filed authority digest equals the activation's original `H`. | Plant eager conversion during target source collection. |

**Removal.** Zero physical lines. The 32 lines of old heading/class selection and ten lines of target order enumeration remain addressable for legacy orders. Add two functions and an estimated 61 production lines. They preserve the judged identity across a repository boundary and allow the planning-only pilot to become the normal filing path.

**Handoff and reversal.** Retain an ordinary self release, an actual target blob comparison in local Git and a repeated import with zero new bindings. Document the default switch and existing-instance treatment in Read before upgrading. No new command or stop. Roll back future filing to the previous writer. A published target commit and earlier judged bytes keep their readers.
