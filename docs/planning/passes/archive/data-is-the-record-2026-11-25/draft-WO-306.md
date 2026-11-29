# WO-306 — A merged grant carries named orders to a reviewed PR and verification (version assigned at activation)

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** a wait for the owner's merge leaves a second merged order idle that could have run by itself, and a host is shown to enforce the bound publication effects. It needs WO-305 and WO-340 first.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Sol seat of the room and attacked by the other three seats in round 7, and its author answered them in rounds 8 and 9. No seat read it again after it was set aside, and it has had no criteria review. The GPT-6.2 Astra seat still holds three blocks from round 9: the host's qualification must name the installed entry and the producer that controls the forge effect; one active phase writer must be shown across two grants before final review; and a revocation or an expiry must be shown to stop a worktree creation and a phase launch, by counting them.

**The text below is its author's last revision, unchanged.**

---

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-305",
    "relation": "hard",
    "reason": "The run uses pinned start and its activation binding."
  },
  {
    "workOrderId": "WO-293",
    "relation": "hard",
    "reason": "The run consumes the lifecycle's recorded hold and completed-attempt result."
  },
  {
    "workOrderId": "WO-340",
    "relation": "hard",
    "reason": "An exact confirmed reviewed PR is the condition for staging a successor during the merge wait."
  }
]
<!-- dotln-dependencies:end -->

**Model:** Any capable model. Record the model and effort actually run.  
**Effort:** executor xhigh, verifier xhigh, reviewer high.  
**Track:** machinery  
**Review ladder:** paired  
**Release classification:** minor. Adds an elected merged grant to the existing drive. Existing writer and budget protections apply. Assigned at activation under the standing opt-out default.  
**Judged base:** `77b5fc11e`.  
**Standing:** Unfiled record. Reopen on a retained merge wait with a second independently eligible merged order idle and a host that can enforce the relevant effect boundaries.  
**Recommended placement if filed:** After the three prerequisites.  
**Architecture:** §1 What programs read, §4 How the queue runs and §6 How each part is reversed.

**Objective.** With one writer and two eligible named self orders, a selected grant can reach one confirmed reviewed PR and carry one successor through verification during the merge wait.

**Observed gap.** The current driver returns at the selected order’s stop. Its host lock is per order. The November pass records one attributable avoidable wait and a historical series ending at final review. `scripts/lib/drive-session.mjs:257`, `scripts/lib/drive-session.mjs:284`, `scripts/lib/drive-session.mjs:1195`, `docs/planning/passes/data-is-the-record-2026-11-25.md:426`.

## Design

- A planner may file one `ExecutionGrant` v1 under the configured planning root. It binds a unique ID, canonical repository, ordered self-order revisions, elected effects and destinations, UTC expiry, maximum phase admissions and `onHeld` of `stop` or `next`. Each revision is `{workOrderId, path, sha256}` for the contained tracked order at the reviewed and merged object. The digest is of the exact authority bytes. An order can enter in the same PR as the grant. The retained issue proof records the PR head and merge commit independently of the grant bytes.
- The owner’s merge issues the exact grant. The host observes the PR’s canonical repository, exact reviewed head, merge actor and merge into canonical `main`. Establish the actor through the host’s existing trusted owner identity. Bind the grant and order bytes at the reviewed head and their incorporation in the merge. A changed or removed grant at current origin ends its prior authority. New terms take a new reviewed ID. When issue or any required effect cannot be observed or enforced, stop at the attended handoff. `docs/product/07-execution-guide.md:757`, `scripts/lib/launchpad-publish.mjs:157`.
- The reviewed grant list supplies the ready selection. The planner checks placement and any trigger before asking for its merge. At start, validate each named digest at WO-305’s pinned current origin object, the ordinary typed prerequisites and the lifecycle state. A planning change that removes a named order from readiness withdraws the affected grant in the same merge or follows a live pause. Use the existing authority reader for a named file. No queue projection is needed for the grant.
- Select or re-enter from canonical main with `node scripts/drive.mjs WO-NNN --grant <id>`, using the first listed order as the stable selection. `node scripts/drive.mjs status WO-NNN --grant <id>` observes retained state. Extend that state with the grant binding, durable admissions, current delivery and optional verified successor. The launchpad’s delivery reservation binds the activation and survives router exit. It applies to competing grants and attended re-entry into a governed delivery. The per-worktree writer reservation still protects each phase.
- Check the active grant immediately before each new phase launch, worktree creation, branch push and PR creation. At the owning boundary, serialize local controls with durable admission of the exact effect. Record a phase admission once, before launch. Observing an unknown count leaves further phase authority unavailable. Keep previously admitted effects pending until their actual outcomes are reconciled. Keep one active writer through cancellation and recovery.
- Acquire the delivery slot before final review. A confirmed exact PR permits one independently eligible successor through `verified`. The first activation retains the final-review-through-close slot. A pre-publication lifecycle hold can advance under `onHeld: next` only after the prior writer has ended and its publication effects are settled. An unresolved effect, global pause or unavailable admission stops the run. There is no merge effect. Through WO-306, a merge leads to attended close. WO-320 can use the same grant only where it explicitly elects close and names its destinations.
- The host handles owner input `drive: WO-NNN --grant <id> --pause` or `drive: WO-NNN --grant <id> --revoke` ahead of phase routing. Persist it under the admission lock and request cancellation of the active attempt through the existing stop path. Re-entry can lift a pause for a current grant. Revocation ends the issue. Reconcile any earlier admitted effects. `scripts/lib/drive-session.mjs:1184`, `scripts/lib/drive-session.mjs:1202`, `scripts/worktree.mjs:1851`.

**Removal line.** Zero production lines removed from the ordinary drive. Estimated additions are 180–280 lines, one grant shape and fields in the existing drive state. Measure the separate successor dispatch and owner observation that the trial saves. The allowance never changes a judgment ceiling.

## Acceptance criteria

Use a recording forge and two eligible self-order fixtures `WO-901` and `WO-902`. Run `node scripts/drive.mjs WO-901 --grant trial` through `scripts/test-drive.mjs` with individually selected cases prefixed `WO-306 grant`. Use the `status` form and the two documented prompt controls where named. Qualify an admitted positive arm before each plant. Compare independent start, phase and forge traces.

| Input | Observable | Control |
| --- | --- | --- |
| Exact reviewed grant and both order revisions incorporated by the owner’s merge | The first start is `WO-901`. | Plant choosing the first board item. |
| Identical grant only on the planning PR head | The start trace is empty. | Plant reading the unmerged head. |
| Identical grant only in local-ahead main | The start trace is empty. | Plant reading the local branch. |
| Identical grant supplied from a worker checkout | The start trace is empty. | Plant use of the submitted path. |
| Merge actor differs from the trusted owner | The result names unconfirmed owner merge. | Plant ancestry as sole issuer proof. |
| Canonical repository differs from the PR observation | The result names a repository mismatch. | Plant comparison of PR number alone. |
| Order bytes at the current origin object differ from the named digest | The start trace for that order is empty. | Plant comparison of order ID alone. |
| The same grant names an order with an unsatisfied typed prerequisite | The start trace for that order is empty. | Plant skipping the ordinary start admission. |
| An earlier grant remains current while another planning PR waits | Its first start uses the current merged origin object. | Plant selection from the newer planning branch. |
| The grant declares a merge effect | The new effect trace is empty. | Plant accepting an unrecognized effect. |
| The first PR is confirmed and remains unmerged | `WO-902` reaches `verified`. | Plant return at the first `awaiting-merge` without staging. |
| `WO-902` is verified behind that unmerged PR | Its final-review launch count is `0`. | Plant bypass of the delivery slot. |
| The branch is pushed and the PR result is unknown | The successor start trace is empty. | Plant treating a branch push as confirmation. |
| A settled pre-publication hold and `onHeld: next` | The next admission is for `WO-902`. | Plant stopping on every order hold. |
| The same hold and `onHeld: stop` | The successor start trace is empty. | Plant ignoring the elected hold disposition. |
| A second grant enters while the first activation owns the slot | The second grant’s final-review count is `0`. | Plant using only per-order locks. |
| The first driver exits with its PR pending | The slot still names the first activation. | Plant storing it only in the process lock. |
| A pause arrives during a phase | The host requests cancellation once. | Plant handling the pause only after the phase returns. |
| A revoke arrives before branch push | Push count is `0`. | Plant checking only at phase entry. |
| Expiry occurs between push and create | PR creation count is `0`. | Plant reusing push admission for create. |
| A previously admitted push lands after revocation | Retained status says `branch pushed`. | Plant discarding the observed result when revocation wins. |
| The last phase allowance was durably admitted before interruption | A fresh phase admission count is `0`. | Plant resetting allowance at re-entry. |
| The saved admission count is unreadable | A fresh phase admission count is `0`. | Plant treating unreadable usage as zero. |
| Status is requested during the merge wait | The remote and launch trace is empty. | Plant routing status through active drive. |

**Evidence and delivery.** Retain the exact grant, issue proof, admission and mutation traces, and the installed-host boundary that qualified. Report the actual no-merge endpoint and attributable owner actions. Use a disposable reviewed PR for the host trial. The owner supplies its merge. Run the required product and document qualification at the handed-over identity and document selections, controls, the merge wait and the attended close. `scripts/test-drive.mjs:880`, `scripts/test-drive.mjs:2015`, `scripts/lib/launchpad-publish.mjs:195`.

**Grounds for return.** A named scenario or required suite fails at the judged identity under its applicable conditions. A kept blocker reproduction shows its violation. On supported input, the change breaks a stated invariant, accepts a wrong result, or loses or misfiles a record. A supported behavior regresses against `main`. A clean-room, authority or credential boundary is breached. An unavailable check supplies no judgment.

**Known issue and reversal.** The trial supports self orders and one verified successor. Reopen wider lookahead on repeated retained waits with another independently eligible delivery. Revocation returns future work to attended authority. Preserve the PR, successor worktree, admissions and unresolved effects for reconciliation.
