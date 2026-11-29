# WO-340 — A self-order publish confirms the reviewed pull request (version assigned at activation)

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** a publication of one of this repository's own orders leaves the branch pushed while the reviewed pull request is absent, a draft, stale or unconfirmed, and the owner has to reconcile it.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Sol seat of the room and attacked by the other three seats in round 7, and its author answered them in rounds 8 and 9. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-298",
    "relation": "hard",
    "reason": "The exact observation uses the publication-pending route and its attended handoff."
  }
]
<!-- dotln-dependencies:end -->

**Model:** Any capable model. Record the model and effort actually run.  
**Effort:** executor xhigh, verifier xhigh, reviewer high.  
**Track:** machinery  
**Review ladder:** paired  
**Release classification:** minor. The existing publisher can confirm and recover the exact reviewed self-order PR. Assigned at activation under the standing opt-out default.  
**Judged base:** `77b5fc11e`.  
**Standing:** Unfiled record. Reopen on a retained self publish that requires owner reconciliation after the branch was pushed and the exact PR is still unconfirmed.  
**Recommended placement if filed:** After WO-298 and before WO-306.  
**Architecture:** §1 What programs read and §4 How the queue runs.

**Objective.** An attended or driven self publication identifies the exact reviewed PR from a forge observation and recovers previously completed effects.

**Observed gap.** The existing route checks committed final review, pushes the branch, runs create and prints a link from create output. The planning publisher’s recovery compares an observed head and base, while its create-success path returns from the printed URL. `scripts/worktree.mjs:1635`, `scripts/worktree.mjs:1851`, `scripts/worktree.mjs:1873`, `scripts/lib/launchpad-publish.mjs:187`, `scripts/lib/launchpad-publish.mjs:213`.

## Design

- Keep the self publisher’s committed review, clean-tree, disclosure, content and credential checks. Pin the exact reviewed commit, activation and canonical destination before the first effect. Share the existing forge transport and exact-object push. Keep the new exact comparison scoped to self-order publication.
- The comparison checks the destination repository and PR identity, open state, draft state, source repository, expected head branch, full reviewed head object and base `main`. Use it after create and on retry. A matching remote branch proves a push. A matching observed PR proves publication. A different or unreadable observation leaves `awaiting-publish` with the affected identity and current remedy.
- Serialize effects with the existing host operation reservation for the order. Record/reconcile the attempted effect in the existing operation or drive state. Observe the remote before repeating an effect. A qualified absent result can enter the existing create route after any earlier attempt has settled. An unknown in-flight result retains its checkpoint. An exact observed existing PR is adopted with its title and body intact.
- Return the confirmed tuple through the existing publisher result. The drive retains it with the activation, and ordinary status reads the retained result. The drive and attended publisher share the producer boundary where WO-306 can later check admission. `scripts/lib/launchpad-publish.mjs:157`, `scripts/lib/launchpad-publish.mjs:195`, `scripts/lib/drive-session.mjs:1195`.

**Removal line.** Delete the self publisher’s inline push-and-create callback and its one-off failure branch, an estimated 21 base lines in one function. Add an estimated 65–110 production lines. Reuse the existing publisher result and drive state. The saving to measure is the owner’s reconciliation after partial publication. `scripts/worktree.mjs:1851`, `scripts/worktree.mjs:1868`.

## Acceptance criteria

Use an admitted committed self final review and a recording forge. Command is `npm run worktree -- publish WO-901 --title 'Fix the fixture' --body-file reviewed-body.md`. Select individual cases with `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^WO-340 self publication' scripts/test-plan-refutation.mjs`. Reach the existing publisher with valid review and body inputs before varying the observation. Exercise the active drive and status consumer where the row names them.

| Input | Observable | Control |
| --- | --- | --- |
| The forge observes the exact open reviewed PR | The confirmed head equals the full reviewed object. | Plant reporting the local tip without the observed head. |
| Create prints a plausible URL and the observed head differs | Confirmed PR count is `0`. | Base inference. The existing self publisher prints the URL. |
| The observed head branch differs | Confirmed PR count is `0`. | Plant omission of the head branch comparison. |
| The observed base is `staging` | Confirmed PR count is `0`. | Plant omission of the base comparison. |
| A fork supplies the same head branch name | Confirmed PR count is `0`. | Plant matching on branch name alone. |
| The observed PR is a draft | Confirmed PR count is `0`. | Plant treating every open PR as confirmed. |
| The forge read after create is unavailable | The active drive reports `awaiting-publish`. | Plant confirmation from create output. |
| Create fails after an admitted successful push | The retained observation reports `branch pushed`. | Plant discarding the successful effect on the later failure. |
| A push succeeded and its response was lost | The push count stays `1` on re-entry. | Base inference. The existing route pushes before every create. |
| Create succeeded and its response was lost | The create count stays `1` on re-entry. | Plant retry without the exact pre-create read. |
| A prior create may still be in flight | The further create count is `0`. | Plant treating an unavailable observation as absence. |
| Two recovery entries contend for the same publication | The create count stays `1`. | Plant effect admission outside the common reservation. |
| Status is requested after a confirmed observation | The forge call count is `0`. | Plant routing status through active observation. |

**Evidence and delivery.** Retain the reviewed Git object, exact forge tuple, driver handoff and independent effect counts. Carry WO-298’s declined-publish behavior. Qualify the product and documents at the handed-over identity and document the same publish command as the retry. State the distinction between a pending publish and a PR ready for the owner’s merge. `scripts/test-plan-refutation.mjs:10903`, `scripts/test-plan-refutation.mjs:11152`, `docs/KIT.md:414`.

**Grounds for return.** A named scenario or required suite fails at the judged identity under its applicable conditions. A kept blocker reproduction shows its violation. On supported input, the change breaks a stated invariant, accepts a wrong result, or loses or misfiles a record. A supported behavior regresses against `main`. A clean-room, authority or credential boundary is breached. An unavailable check supplies no judgment.

**Known issue and reversal.** This observation covers self publication. Reopen target adoption on an attributable target publication misdescribed by its own record. Reverse the publisher and consumer together, preserving retained observations and unresolved effects.
