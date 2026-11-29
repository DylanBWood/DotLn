# WO-310 — A release reads the publication its reviewer approved

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** released content differs from the reviewed content, or a supported disclosure is omitted or a body substituted.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Use 301's final-result attachment. Listings, cleanup, starter provenance and order policy have their own deliveries. Architecture §1 **What programs read**.

**Promise.** A local or target publication uses the exact reviewed body, notes and evidence revision. A complete record still exposes a broken link in the delivered page.

The reviewer supplies publication fields with the existing final-review result. They name the order, reviewed repository and tree, sections, required criterion disclosures, meter source, evidence path/blob pairs and destination. Render the PR and release notes before signing their exact digests. The final event identifies the result containing that publication digest. Release validates the event and consumes the same verified bytes at the effect. A publication field cannot sign its own future judgment. Compare required evidence membership with the independently bound criterion and phase obligations. Continue checking Markdown, definitions, raw HTML and literal footer paths against the actual commit. `scripts/lib/github-body.mjs:1272`, `scripts/lib/release-notes.mjs:129`, `scripts/lib/target-records.mjs:53`, `scripts/lib/target-records.mjs:186`, `scripts/worktree.mjs:1844`.

**Acceptance criteria.** Rows 1–4 run `npm test -- --only release-preparation`. Rows 5–8 run `npm test -- --only target-publish`. Use a local forge double for every effect.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | A reviewed section body contains another section heading as an example. | The published section ID list equals `["changes"]`. | Plant `parseReleaseNotes` as the source of section membership. `scripts/lib/release-notes.mjs:129`. |
| 2 | The tracked PR body is changed to another structurally valid body after review. | The effect count is `0`. | Plant the base shape-only body check at the last publication boundary. `scripts/lib/github-body.mjs:1305`. |
| 3 | The release notes change after review. | The mismatch names `release-notes-digest`. | Plant parsing of the latest tracked notes in the existing release route. `scripts/release.mjs:1190`. |
| 4 | A final-review receipt belongs to another tree. | The mismatch names `reviewed-tree`. | Plant joining by order ID alone at the existing final-review lookup. `scripts/resume.mjs:2497`. |
| 5 | A required evidence member `p.txt` is missing from the publication list. | The missing member is `p.txt`. | Plant verification of supplied members only at the existing target record selection. |
| 6 | An extra raw HTML link in the rendered body points at uncommitted `extra.txt`. | The broken target is `extra.txt`. | Plant Markdown-only link traversal in the existing target evidence check. `scripts/lib/target-records.mjs:75`. |
| 7 | The reviewer omits required disclosure `C1`. | The missing disclosure is `C1`. | Plant body presence as sufficient in the existing criterion disclosure check. `scripts/lib/github-body.mjs:1272`. |
| 8 | A valid target publication reaches the local forge. | The exact body received by the forge hashes to reviewed `H`. | Plant rereading a mutable working file between verification and the existing effect. `scripts/worktree.mjs:1734`. |

**Removal.** Zero physical lines credited. The 61-line notes reader and 13-line criterion document checker still serve older releases and outward checks. Remove their authority to supply reviewed facts for new releases in this delivery. Add three functions and an estimated 86 production lines. The increase binds an externally visible effect to the actual approved bytes.

**Handoff and reversal.** Retain the fake forge body digest, broken HTML and absent-member observations separately. Update the reviewer and release procedures. No new command or stop. Preserve existing publication elections and 298's independent eligibility repair. A rollback can publish new work through the previous reviewed-file route. Already reviewed and partially published work retains its digest-bound route.
