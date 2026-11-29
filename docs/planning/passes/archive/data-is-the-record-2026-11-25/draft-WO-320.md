# WO-320 — A drive closes a granted release and starts the next order (version assigned at activation)

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** a granted run reaches a merge of the owner's and then waits for the close and the next handoff, and its close and the destinations it must refresh can be bound in reviewed text. It needs WO-306 first.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Sol seat of the room and attacked by the other three seats in round 7, and its author answered them in rounds 8 and 9. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-306",
    "relation": "hard",
    "reason": "Close uses the merged grant, effect admission and retained delivery reservation."
  }
]
<!-- dotln-dependencies:end -->

**Model:** Any capable model. Record the model and effort actually run.  
**Effort:** executor xhigh, verifier xhigh, reviewer high.  
**Track:** machinery  
**Review ladder:** paired  
**Release classification:** minor. An elected grant can settle the existing release close on re-entry and advance the named selection. Assigned at activation under the standing opt-out default.  
**Judged base:** `77b5fc11e`.  
**Standing:** Unfiled record. Reopen on a retained granted run that reaches the owner’s merge, needs both the attended close and next-order handoff, and has bindable close destinations.  
**Recommended placement if filed:** After WO-306 and that observation.  
**Architecture:** §1 What programs read, §4 How the queue runs and §6 How each part is reversed.

**Objective.** After the owner merges the confirmed reviewed PR, one granted re-entry can settle its elected close and advance the next named, eligible self order.

**Observed gap.** The existing router can report release from local tag attribution. The close publishes the tag before the Release and runs cleanup and starter refresh. Refresh can block after launchpad publication. Advancing on the tag alone could leave an effect owed. `scripts/lib/drive-route.mjs:423`, `scripts/lib/drive-route.mjs:431`, `scripts/release.mjs:4110`, `scripts/release.mjs:4133`, `scripts/release.mjs:3240`.

## Design

- Re-enter with `node scripts/drive.mjs WO-NNN --grant <id>`. Observe the exact retained WO-340 PR merged by the owner and the matching review and ancestry on current `origin/main`. Use the existing close preparation, version authority and recovery receipts. A match still owing close displays `awaiting-close`.
- Validate the whole close against the reviewed election before its first mutation. Bind the canonical launchpad and owned cleanup, release version and merged head, and each required starter destination. Name each repository and branch in the grant. Derive tag and Release identities from the existing qualified version and refresh producer for that destination. Retain the derived identities before effects. Any additional or changed destination goes to attended close.
- Apply WO-306’s admission at each existing close and refresh mutation. Keep the already admitted effect and later observation in the existing close receipt. Re-observe exact remote state on retry and adopt a matching result. An ambiguous effect remains owed under the same reservation.
- Settle the slot only after the exact tag and Release, owned cleanup and all required successful or current refreshes, or the existing successful no-release close. Then advance the already verified successor or start the next independently eligible named revision from the current base. Final review uses the normal integration and version reconciliation. If the next ready order cannot start, report that order and reason after settling the close. The ordinary attended route stays callable. `scripts/release.mjs:433`, `scripts/release.mjs:3098`, `scripts/lib/starter-refresh.mjs:987`, `scripts/test-worktree-integration.mjs:2707`.

**Removal line.** Zero production lines removed from attended close. The granted route replaces its tag-only decision with the existing close result. Add an estimated 120–205 production lines, with no new record type or command flag. Measure the owner’s saved close and next-order handoffs after complete settlement.

## Acceptance criteria

Use the two-order integration fixture and recording forge with grant `trial`. Run `node scripts/drive.mjs WO-901 --grant trial` through `scripts/test-drive.mjs` using individually selected cases prefixed `WO-320 granted close`. Use WO-306’s prompt controls for the effect-interruption cases. Establish an admitted close with all destinations before varying one fact. The effect trace comes from the producer boundary.

| Input | Observable | Control |
| --- | --- | --- |
| The exact reviewed PR is open | The close mutation trace is empty. | Plant using confirmation as merge proof. |
| A different PR has merged to the same base | The close mutation trace is empty. | Plant comparing the base branch alone. |
| The owner’s exact merge is visible and the close settles | The next route names `WO-902`. | Plant return at the old single-order release stop. |
| `WO-902` was already verified when close settled | Its final-review integration uses the new main commit. | Plant use of the predecessor base. |
| The successor’s prepared version was taken by the prior release | Its reconciled version equals the next version due at current main. | Plant preserving the old version through integration. |
| The correct tag exists while its Release is owed | The next release effect creates the matching Release. | Base inference. Tag attribution alone can return `released`. |
| The launchpad Release exists while required refresh is pending | The successor final-review count is `0`. | Plant settlement on launchpad publication alone. |
| A required starter is missing from the grant | The close mutation trace is empty. | Plant checking destinations after tag publication. |
| A starter destination changes after issue | The handoff names the changed destination. | Plant accepting the new declared destination as granted. |
| A revoke arrives after tag push | The new Release creation count is `0`. | Plant one admission for tag and Release together. |
| A pause arrives after the starter branch push | The new starter tag-push count is `0`. | Plant one admission for the entire refresh. |
| The matching Release landed before its result was lost | Its create count stays `1` on re-entry. | Plant omission of the current Release observation. |
| The exact required starter refresh already landed | Its branch push count stays `1` on re-entry. | Plant rerunning the refresh after a matching observation. |
| The close qualifies without a release | The existing no-release receipt settles the slot. | Plant requiring a tag for every close. |
| An elected close advances its successor | The forge merge-call count is `0`. | Plant a merge action in the continuation. |

**Evidence and delivery.** Retain the owner merge proof, effect admissions and results by destination, settled close receipt and the successor’s integration identity. Qualify partial recovery and the supported installed-host close. Measure owner acts through settled close. Run the applicable product and document qualification. Document the exact re-entry and the standalone attended close for an unelected or unavailable effect. `docs/KIT.md:426`, `docs/product/07-execution-guide.md:1091`, `scripts/test-worktree-integration.mjs:2707`.

**Grounds for return.** A named scenario or required suite fails at the judged identity under its applicable conditions. A kept blocker reproduction shows its violation. On supported input, the change breaks a stated invariant, accepts a wrong result, or loses or misfiles a record. A supported behavior regresses against `main`. A clean-room, authority or credential boundary is breached. An unavailable check supplies no judgment.

**Known issue and reversal.** Target close can reopen on a retained case with paired approval, merge and destination proof. Revocation returns future effects to attended authority. Preserve the partial receipts and release the slot when the existing close reconciles them.
