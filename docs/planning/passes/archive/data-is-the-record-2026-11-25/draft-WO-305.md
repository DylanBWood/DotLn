# WO-305 — A drive can start a filed order (version assigned at activation)

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** the first order carried by `drive:` after WO-294 has reached its reviewed pull request, and the drive's account shows a separate start or handoff that cost the owner an act or a delivery window.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Sol seat of the room and attacked by the other three seats in round 7, and its author answered them in rounds 8 and 9. No seat read it again after it was set aside, and it has had no criteria review. The GPT-6.2 Astra seat still holds one block from round 9: the control of criterion 2 for an order that is visible locally, untracked, and absent at the fetched commit must require the diagnostic that names the missing authority, with the count of creations in a row of its own.

**The text below is its author's last revision, unchanged.**

---

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-294",
    "relation": "hard",
    "reason": "The combined command hands its activation to the corrected order-worktree lookup."
  }
]
<!-- dotln-dependencies:end -->

**Model:** Any capable model. Record the model and effort actually run.  
**Effort:** executor xhigh, verifier xhigh, reviewer high.  
**Track:** machinery  
**Review ladder:** paired  
**Release classification:** minor. Adds `--start` to the drive and records the source base on new activations. Assigned at activation under the standing opt-out default.  
**Judged base:** `77b5fc11e`.  
**Standing:** Unfiled record. Reopen after a real post-WO-294 drive reaches its reviewed PR and its retained account shows an owner action or lost delivery window at the start-to-drive handoff.  
**Recommended placement if filed:** After WO-294 and that episode.  
**Architecture:** §1 What programs read and §4 How the queue runs.

**Objective.** One explicit drive invocation from clean primary `main` starts a named merged self order and dispatches its first phase in the registered worktree.

**Observed gap.** The starter reads local authority before and after updating main. It creates the worktree using the moving name `origin/main`, then derives the base and authority digest from the new worktree. The admitted authority and creation operand can therefore refer to different objects. This is an inference from the separate reads. `scripts/worktree.mjs:1414`, `scripts/worktree.mjs:1454`, `scripts/worktree.mjs:1506`, `scripts/worktree.mjs:1515`.

## Design

- `node scripts/drive.mjs WO-NNN --start` explicitly selects one fresh self order. Share its self start and recovery path with `npm run worktree -- start WO-NNN <order-path>`. Verify the physical primary root, branch, cleanliness and writer admission. Resolve the fetched canonical `origin/main` once. Use the existing catalog, authority and prerequisite readers at that object. Admit one tracked regular order file at its contained configured path. The manual command verifies its named path against that result. A registered target uses the existing attended route and WO-291’s target tip.
- Before creation, persist the self start intent in the existing pending-start store. Bind order ID, authority path and digest, canonical repository, source commit, branch and physical worktree. Preserve the target format and reader. Create at the full selected commit and verify registration, branch, source and authority against the intent. Use the same checks when adopting an interrupted creation. Adopt an already-active matching activation only when its recorded identity matches the intent. Preserve conflicts and use the existing host-denial recovery for owned effects.
- Use one per-order host lock across start and driver handoff, with the existing worktree writer admission checked independently. Hold the pending binding through activation and preparation. Consume it after the prepared worktree can be recovered by canonical drive lookup. On re-entry, the ordinary lifecycle selects any already-recorded next action. The first new launch from an untouched prepared activation is `resume: next`.
- The activation append writes `WorkOrderActivated.resolvedBase` from the verified source binding. A supported direct self activation uses its verified source commit. A target uses the actual target base and verifies agreement with `baseCommit`. Legacy events replay without the field. The field identifies the base used, while control adjudication stays with the standing order instructions. `scripts/worktree.mjs:808`, `scripts/lib/target-worktrees.mjs:387`, `scripts/lib/drive-session.mjs:1195`, `scripts/resume.mjs:2122`, `scripts/resume.mjs:2129`.

**Removal line.** Delete the duplicate local self authority reads, post-create derivation and inline recovery program. The round-8 estimate is one function and 23 base lines removed, with 105–165 production lines added. Credit physical deletions. The new flag replaces one owner handoff on the elected route. `scripts/worktree.mjs:1414`, `scripts/worktree.mjs:1515`, `scripts/worktree.mjs:1545`.

## Acceptance criteria

Use a disposable local origin, one tracked fixture self order `WO-901`, a registered fixture target `WO-902` and the existing recording phase transport. Select each row independently through `scripts/test-drive.mjs` using `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^WO-305 exact start' scripts/test-drive.mjs`. For plants, first reach the same production boundary in a passing fixture and then introduce the named fault. Retain the literal assertion and selected case.

| Input | Observable | Control |
| --- | --- | --- |
| `node scripts/drive.mjs WO-901 --start` with an eligible merged order | The first launch phrase is `resume: next`. | Plant selection of `verify`. |
| The same eligible start | The first launch directory is the registered order worktree. | Plant a launch in main. |
| An order present only in a clean local-ahead main commit | Worktree creation count is `0`. | Base inference. The post-update local read can see that commit. |
| An order present only on a planning branch | Worktree creation count is `0`. | Plant admission from the planning ref. |
| An untracked order at the expected path | Worktree creation count is `0`. | Plant admission from the working file. |
| Two tracked catalog files claim the same ID | The command names multiple authorities for `WO-901`. | Plant selection of the first match. |
| The fetched ref moves from `C1` after admission | Worktree creation uses the full object ID `C1`. | Base inference. Creation currently takes the moving ref. |
| A required typed predecessor is open | Worktree creation count is `0`. | Base inference. The dependency check currently comes at activation. |
| The primary checkout contains an unrelated tracked edit | Worktree creation count is `0`. | Plant bypass of the cleanliness check. |
| `--start` names a registered target | The response names its attended `worktree start` form. | Plant automatic entry into target creation. |
| Interruption immediately after worktree creation | Recovery leaves the `worktree add` count at `1`. | Plant creation without checking the intent’s registered worktree. |
| Interruption immediately after activation append | Recovery leaves one matching `WorkOrderActivated`. | Plant a second activation. |
| Interruption after preparation before first dispatch | Re-entry’s first launch is `resume: next`. | Plant treating preparation as completed dispatch. |
| Two starts compete for the same intent | The transport records one first launch. | Plant disjoint start and drive locks. |
| The matching worktree has a live foreign writer | The phase-launch trace is empty. | Plant bypass of writer admission. |
| The recovered worktree’s authority digest differs | The command names the differing authority. | Plant adoption by path alone. |
| The recovered worktree’s source identity differs before activation | The command names the differing creation identity. | Plant omission of the base check. |
| `--start` names an already-closed activation | The new activation count is `0`. | Plant reuse of manual reactivation authority. |
| The self worktree was created at `C1` | Its `resolvedBase` equals `C1`. | Base. The activation field is absent. |
| `npm run worktree -- start WO-902 docs/work-orders/WO-902-fixture.md` creates a target at `T1` | Its `resolvedBase` equals target object `T1`. | Plant use of the launchpad commit. |
| `npm run resume -- status --json --work-order WO-903` reads a legacy active record | The projected phase is `active`. | Plant a new-field requirement on historical replay. |
| `node scripts/drive.mjs status WO-901` on an unactivated order | Start mutation trace is empty. | Plant implicit start in status. |
| `node scripts/drive.mjs WO-901` on that order | Start mutation trace is empty. | Plant start on an absent registration. |
| An eligible attended self start | The starter prints `enter: resume: next`. | Plant automatic dispatch on the manual route. |

**Evidence and delivery.** Retain the real drive that qualified placement, the pinned objects and digests, the registration and fold after each interruption, and an independent transport trace. Preserve existing manual self and target start tests. Record actual deletions and production additions, run the applicable product and document qualification for the handed-over identity, and document both start forms and `resolvedBase`. `scripts/test-worktree.sh:139`, `scripts/test-drive.mjs:597`, `docs/KIT.md:390`.

**Grounds for return.** A named scenario or required suite fails at the judged identity under its applicable conditions. A kept blocker reproduction shows its violation. On supported input, the change breaks a stated invariant, accepts a wrong result, or loses or misfiles a record. A supported behavior regresses against `main`. A clean-room, authority or credential boundary is breached. An unavailable check supplies no judgment.

**Known issue and reversal.** A planning branch occupying main can delay a fresh start. Reopen that boundary on a retained lost delivery window. Revert the opt-in and shared reader through a reviewed delivery that preserves accepted activations and pending recovery identities.
