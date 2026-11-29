# WO-302 — Planning can file one order contract beside its narrative

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** an order written in the form of section 2 of how work runs and read by the criteria review is still returned because its declaration was misread.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Astra seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

**Minor delivery.** Place before 295. Architecture §1 **What programs read** and §2 **What a criterion is**.

**Promise.** The owner can review one proposed promise in a normal two-file diff. The planner can validate and build a subject from it before any live order changes authority.

The planner authors the sidecar directly. `npm run plan -- check --contract docs/work-orders/WO-901.contract.json` replaces manual comparison of headers and numbered prose. It validates both the proposed file and its pairing. `npm run plan -- subject` uses the admitted format at the subject's revision. The narrative contains rationale, alternatives and integration notes. It may quote an entire other order. No duplicated title field, effort declaration, criterion table or hidden contract block is required in that narrative.

`OrderContract` v1 carries identity, title, objective, scope and non-goals, role/model/effort, track and ladder, cost, nomination, repository and base policy, `judgedBase`, release classification, dependency relations, provenance, preflight, paths, live-evidence and write-back duties, known issues and reopening conditions. Criterion IDs are stable and never reassigned. Each criterion declares the supported producer/input, behavior, exact public command and exactly one proof form:

| Form | Required shape owned by 302 |
|---|---|
| Scenarios | Each identified case has one input, one observable, and a control with a case reference, reason and base or plant. |
| Invariant | The entry names the choke point, prohibited raw operation, reach of the check and a supported counterexample or bypass to exercise. |
| Frozen list | The entry names the source, revision, independent enumeration and comparison that accounts for its members. |

WO-295 owns whether a structurally valid proof establishes the criterion, the prediction and the `criterion-form` stop. The release version and activation identity are later facts.

Select old orders by membership at a pinned cutover revision in the two configured authority roots. Select later individual migrations by reviewed identity binding. An existing active order remains pinned to its activation. An allocation proves its own origin. A missing file for a current identity is damaged evidence. A numeric threshold and file presence are insufficient selectors. No queued or parked population is bulk-converted. Pilot one real proposed order in a review diff. Enable the production default under 329 after the execution and card readers are available.

**Acceptance criteria.** Each row runs `npm test -- --only plan-refutation` against filing and `plan subject`. Rows 1 and 2 also use the existing index/activation readers as independent base oracles. `scripts/lib/plan-subject.mjs:323`, `scripts/work-orders.mjs:155`, `scripts/resume.mjs:547`, `scripts/resume.mjs:580`, `scripts/lib/paths.mjs:114`, `scripts/lib/paths.mjs:146`.

| ID | Supported input | Observable | Control |
|---|---|---|---|
| 1 | The rationale contains a fenced example with a second `**Effort:**` line. | The filed outer effort is `xhigh`. | Base, activation throws `work order has duplicate **Effort:** lines` while the index reads the outer header. A `>` quotation already passes and is no red arm. |
| 2 | The planner changes only the sidecar's observable to `ready`. | The planning subject's observable for `C1` is `ready`. | Plant the existing Markdown-only `parsePlanOrder` selection on the paired fixture. |
| 3 | A second criterion reuses `C1`. | The field error is `criteria.C1.duplicate`. | Plant last-row-wins in the existing ordered-criterion projection. `scripts/lib/plan-subject.mjs:344`. |
| 4 | The dependency names an absent order `WO-999`. | The unresolved reference is `dependencies.WO-999`. | Plant membership from the submitted row itself in the existing topology check. `scripts/work-orders.mjs:244`. |
| 5 | `C1` carries no proof variant. | The field error is `criteria.C1.proof`. | Plant the base criterion projection that accepts text alone. `scripts/lib/plan-subject.mjs:350`. |
| 6 | A declared evidence path escapes the configured root. | The field error is `evidence.path`. | Plant lexical joining in place of containment in the existing authority-path fixture. `scripts/lib/paths.mjs:146`. |
| 7 | A current sidecar disappears while valid-looking narrative remains. | The current order reports `contract-missing:WO-901`. | Plant selection by existence in the existing two-root order lookup. |
| 8 | Both authority roots claim `WO-901`. | The identity error is `duplicate-authority:WO-901`. | Plant first-root-wins in the existing normal/derived lookup. `scripts/lib/derived-orders.mjs:195`. |
| 9 | A genuinely old order has no sidecar. | Its subject digest equals its previously filed `H`. | Plant unconditional current-format selection in the committed receipt reader. `scripts/lib/plan-receipts.mjs:287`. |
| 10 | An amendment described as proof-only changes the objective. | The changed field reported is `objective`. | Plant comparison of criteria alone at the existing amendment check. `scripts/lib/plan-continuation.mjs:438`. |

**Removal.** Zero physical lines. The 62-line legacy `parsePlanOrder` remains for old subjects. Add four functions and an estimated 155 production lines for the pair, version selector, structural validation and subject projection. This is the enabling cost for removing the live disagreement between filing, execution and judgment. `scripts/lib/plan-subject.mjs:323`.

**Handoff and reversal.** Retain the real pilot diff, previous and proposed projections, and historical replay. Publish the field definition once in the filing guidance. Measure the same populated planning check before and after. Roll back new planning admission per root and retain the decoder for any already bound subject.
