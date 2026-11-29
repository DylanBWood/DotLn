# WO-312 — The installed manifest names what each role reads

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** a supported installation charges or omits the wrong read, or credits an installed support to the wrong source.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Architecture §1 **What programs read**.

**Promise.** A role's directed-read meter reports declared selectors and counts the actual bytes installed for them.

The loadout producer supplies fixed and conditional selectors by host and role. Extend the install manifest with those selectors, elected supports, scope and origin. Validate required references when resolving a selector. Preserve whole-file versus owned-block hash scope, custom floors and custom `Secrets` sections. Allow an instance to retain previously measured custom reads explicitly on upgrade. Keep the guide's existing marked command examples and its pre-install command page. `scripts/lib/harness.mjs:507`, `scripts/lib/harness-context.mjs:219`, `scripts/lib/operator-commands.mjs:198`, `scripts/lib/features.mjs:312`.

**Acceptance criteria.** Rows 1–5 run `npm test -- --only harness-context`. Rows 6–7 run `npm test -- --only harness-fixtures`. Row 8 runs `npm test -- --only authority-evidence`.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | An ordinary example says “inspect `example.md`”. | The declared directed-read set contains `0` entries for `example.md`. | Base, `readDirectives` recognizes “inspect” and `directedReads` follows it. `scripts/lib/harness-context.mjs:219`, `scripts/lib/harness-context.mjs:360`. |
| 2 | An order-dependent selector applies to the fixture order. | Its resolved selector ID is `condition-1`. | Plant using only the base fixed-read filter at `directedReads`. |
| 3 | Two declared selectors overlap on installed lines. | The measured byte count equals the independent union of the byte ranges. | Plant summing both ranges before deduplication in the existing meter. `scripts/lib/harness-context.mjs:263`. |
| 4 | An installed selected file grows by eight ASCII bytes. | Measured selected bytes increase by exactly `8`. | Plant measurement from expected manifest size at the existing byte reader. `scripts/lib/drive-prompts.mjs:183`. |
| 5 | A declared required section is absent. | The unresolved selector is `section-1`. | Plant counting a missing section as a zero-byte success in the current selector resolver. |
| 6 | A custom floor is present on a second emit. | Its independently hashed custom bytes still equal `H`. | Plant replacing the entire floor at the existing marked-block write. `scripts/lib/features.mjs:323`. |
| 7 | An unequipped host lacks support `S1`. | Its manifest's elected count for `S1` is `0`. | Plant union of the two hosts' elections in the existing install fixture. `scripts/lib/harness.mjs:510`. |
| 8 | An installed comment claims a different origin. | Reported origin equals the producer's `fixture-origin`. | Base, the authority comparison reads an `Origin:` comment. `scripts/authority-evidence.mjs:1014`. |

**Removal.** Delete eight lines of comment-based attribution at `scripts/authority-evidence.mjs:1014`. Remove live prose selector discovery for identified manifest profiles. Keep the 35-line reader for an old install or an explicit custom-read import. Add three functions and an estimated 75 production lines. The owner can then distinguish actual installed bytes, declared reads and an instance's additions.

**Handoff and reversal.** Retain host-by-role bytes, applicable ceiling, real range union, floor hashes and repeat-emit diff. Report the removed instruction lines and resulting role sizes. No new command or stop. Roll back writer defaults by emitting the older supported form. Keep each installed manifest's own decoder.
