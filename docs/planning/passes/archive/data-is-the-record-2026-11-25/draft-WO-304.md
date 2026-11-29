# WO-304 — A planning pass closes when it accounts for its subject (version assigned at activation)

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** a planning pass again closes with part of its own subject deferred, or loses part of what its dispatch commissioned.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the GPT-6.2 Sol seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision, unchanged.**

---

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-318",
    "relation": "hard",
    "reason": "Pass recovery attaches to the planning dispatch binding the accepted-cap route retains across sessions."
  }
]
<!-- dotln-dependencies:end -->

**Model:** Any capable model. State model and effort actually run.  
**Effort:** executor xhigh; verifier xhigh; reviewer high.  
**Track:** machinery  
**Review ladder:** paired  
**Release classification:** minor. Adds a recorded planning close. The existing `gate-plan-refutation-current` row also governs the sealed-pass requirement at publication. It defaults to `refuse` in core and `advise` in an instance. The owner can set `off`. Assigned at activation under the standing opt-out default.  
**Judged base:** `77b5fc11e`  
**Recommended placement:** After WO-318.  
**Architecture:** §1 What programs read. §5 How a pass ends and how the process changes. §6 How each part is reversed.

**Nomination provenance:** The November pass identified missing designs and a room whose latest clauses outlived the available independent reads. `docs/planning/passes/data-is-the-record-2026-11-25.md:619`, `docs/planning/passes/data-is-the-record-2026-11-25.md:686`, `docs/planning/passes/data-is-the-record-2026-11-25.md:724`

**Objective:** A planner can recover the obligations of a planning dispatch and show that the exact deliverables being published satisfy them.

**Observed gap:** The publisher’s readiness callback tests whether the paper is committed. The document check validates receipts, holds and continuity. The direct refutation reader selects a pass by dated headings and retains a pending refutation subject after selection. **Inference:** Each check can succeed while an original request has no disposition. `scripts/refute-plan.mjs:393`, `scripts/lib/plan-receipts.mjs:2033`, `scripts/lib/plan-direct.mjs:27`, `scripts/lib/plan-direct.mjs:219`

**Design:**

- `npm run plan -- start <slug>` registers the pass ID and the admitted dispatch binding before authored work begins. `PlanningPass` v1 carries the repository, baseline, original dispatch digest and registered obligation IDs. The original dispatch remains available through the existing host binding. The planner supplies a screened mapping from the authorizing words to obligations. The existing independent refutation packet checks coverage against that source. Its receipt binds the coverage finding and manifest digest. An authorized amendment has its own digest and provenance.
- `npm run plan -- check --pass` reads the current pass and its outstanding obligations. `npm run plan -- start <slug> --resume` recovers that pass using WO-318’s binding. The same result for an already disposed obligation is idempotent. A replacement needs a new judged subject.
- Register dispositions and their evidence in the pass record. A `filed` disposition identifies a complete order and its placement. A `decided` disposition names the adopted or proposed decision and reversal. A `declined` disposition names the grounds and authorizing scope. An owner-reserved disposition is valid where the mandate asked for a recommendation, default and effective point. `deferred`, an omitted original obligation, a missing disposition and an unsupported disposition remain pending.
- `npm run plan -- check --close` seals the exact committed delivery once. Compute the path, mode and byte digest manifest from the authored changes since the bound baseline and the referenced delivered files. Freeze the authored subject before refutation. Validate the existing receipt with holds answered and the passing document row on the pre-seal tree. Keep generated receipts and attestations outside the digest they attest. The only allowed post-check seal change is the generated envelope at the recorded path. The publisher and close use the same validator. A later authored change makes that seal stale.
- A room’s chair supplies the signed manifest and the evidence of each seat’s assent as a dispatch deliverable. The independent receipt judges that disposition against the mandate. The existing room procedure supplies and attributes the attestations. The pass record stores the evidence reference.
- At `refuse`, invalid closure evidence prevents the planning publisher’s first push. At `advise`, publication uses its existing checks and names the open obligation or stale seal. At `off`, publication follows the ordinary checks. The status still describes whether a valid seal exists. A pre-cutover pass keeps its original receipt and checks.

**Removal line:** Delete the inline readiness callback, one function and 11 source lines, and replace one 1,057-byte emitted planner paragraph at its one-line source. The committed-paper check survives as a legacy prerequisite in the shared validator. Add an estimated 3–5 functions and 155–235 production lines, one `PlanningPass` shape, a binding in the existing receipt, and `--pass` and `--close` on `plan check`. The flags replace manual status reconstruction and the planner’s final paper-existence handoff. The growth buys a closure decision the existing proof can actually settle. Measure both installed planner roots plus their floor. The base is 34,864 bytes per root against 34,876. Fund the new instruction from the paragraph it replaces. `scripts/refute-plan.mjs:393`, `packages/skeleton/src/loadouts/contributor.ts:473`, `.claude/skills/dotln-planner/SKILL.md:56`, `scripts/lib/process-budget.mjs:278`, `docs/control/budgets.json:301`

**Execution and delivery:**

1. Extend the existing launchpad publication fixture with an otherwise publishable clean branch, a recording forge, a real mandate and a passing pre-seal document row. Establish the publication control before adding the seal reader.
2. Bind the mandate at planning start. Expose its disposition status through `plan check`. Use the existing receipt pathway to judge the match to the original dispatch.
3. Add the seal validator at close and publication. Exercise retries after the seal and after the forge accepts creation. Retain and replay a real versioned historical receipt.
4. Replace the planner’s publication paragraph in the source and emitted roots. Put the exact route in the kit and product guide. `scripts/test-plan-refutation.mjs:10903`, `scripts/test-plan-refutation.mjs:11152`, `docs/product/07-execution-guide.md:1929`

## Acceptance criteria

1. The original mandate determines when a plan is ready. Supported input is a newly registered planning dispatch with a committed paper. Commands are `npm run plan -- check --pass`, `npm run plan -- check --close` and `node scripts/refute-plan.mjs publish --title 'Plan the fixture' --body-file body.md`. The fixture is `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^WO-304 obligation coverage$' scripts/test-plan-refutation.mjs`.

   | Given | Then | Control |
   | --- | --- | --- |
   | Obligation `O2` has disposition `deferred` in an otherwise publishable branch at `refuse`. | The forge mutation trace is `[]`. | **Base.** A committed paper reaches the forge through the current readiness callback. `scripts/refute-plan.mjs:393`, `scripts/test-plan-refutation.mjs:10939` |
   | `O2` has no disposition. | The close prints `pending obligation O2`. | **Plant.** Make publication readiness trust the submitted dispositions without comparing the registered ID set. `scripts/refute-plan.mjs:393` |
   | `O2` is removed after registration. | Status lists `O2` as pending. | **Plant.** Make the pass selector reconstruct the original ID set from the editable current paper. `scripts/lib/plan-direct.mjs:27` |
   | The registered mapping omits the original second request. | Close prints `original dispatch obligation O2 is missing`. | **Plant.** Use an otherwise valid refutation receipt that only compares the planner-supplied IDs. `scripts/lib/plan-receipts.mjs:1629` |
   | `O2` promises to file an order on a future pass. | Status lists `O2` as pending. | **Plant.** Let the existing readiness callback treat the paper’s existence as evidence for `O2`. `scripts/refute-plan.mjs:393` |
   | `O2` points to a complete tracked order with a recorded trigger and placement. | `O2` is `filed`. | **Plant.** At the publication boundary, make every disposition with a future trigger count as deferred. `scripts/refute-plan.mjs:383` |
   | `O2` is deferred at `advise`. | Publication prints `pending obligation O2` as an advisory. | **Plant.** Apply the new completeness check as an unconditional refusal in the existing publisher. `packages/skeleton/src/stops.mjs:506`, `scripts/refute-plan.mjs:383` |
   | `O2` is deferred at `off` in the same otherwise publishable fixture. | The forge creates one planning PR. | **Plant.** Apply the new completeness check without reading the row’s level. `packages/skeleton/src/stops.mjs:938` |

2. The seal authorizes one committed delivery. Supported input is a complete pass at a known Git tree. Use the close and publish commands above. The fixture is `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^WO-304 committed seal$' scripts/test-plan-refutation.mjs`.

   | Given | Then | Control |
   | --- | --- | --- |
   | Full dispositions with matching current proof. | The seal names the fixture’s frozen manifest digest. | **Plant.** Let the current receipt checker accept a receipt on a previous authored revision. `scripts/lib/plan-receipts.mjs:1629` |
   | The document row is missing. | The seal count is `0`. | **Plant.** Restore the committed-paper shortcut at the readiness boundary. `scripts/refute-plan.mjs:393` |
   | The same seal is requested again. | The seal count is `1`. | **Plant.** Make the recorder write a fresh envelope before its identical-retry comparison. `scripts/lib/plan-direct.mjs:366` |
   | The forge accepted the first publication but the caller lost the response. | The forge’s PR creation count stays `1`. | **Plant.** Bypass the existing exact adoption check. `scripts/lib/launchpad-publish.mjs:195` |
   | The committed sequence changes after seal. | The next publication’s mutation trace is `[]`. | **Base.** The paper-existence check still accepts a committed paper after an authored edit. `scripts/refute-plan.mjs:393`, `scripts/test-plan-refutation.mjs:11193` |
   | A referenced authored order changes by one byte after seal. | Close reports `stale planning seal`. | **Plant.** Omit the referenced order from the exact subject comparison. `scripts/lib/plan-receipts.mjs:2048` |

3. Recovery keeps the meaning of each pass. Supported inputs are the bound planning branch and a historical receipt. Commands are `npm run plan -- start fixture --resume` and `npm run plan -- check`. The fixture is `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^WO-304 planning resume$' scripts/test-plan-refutation.mjs`.

   | Given | Then | Control |
   | --- | --- | --- |
   | A fresh authorized session re-enters with `O1` filed and `O2` pending. | Its pending IDs are `["O2"]`. | **Plant.** Let re-entry rebuild obligations from the new session, as a fresh startup does. `scripts/refute-plan.mjs:499` |
   | The planner checks a pre-cutover pass with its versioned receipt. | The historical receipt validates. | **Plant.** Require a seal on the historical replay path. `scripts/lib/plan-receipts.mjs:2062` |

**Evidence gate:** Retain the mandate coverage observation, manifest digest, exact document row, seal, forge counters and recovered IDs. Retain the before and after cold-start byte counts for both roots. Report any unavailable host binding and the resulting pending disposition.

**Write-back duty:** Update planning startup, re-entry and publication in `docs/KIT.md`, product 07 and the emitted planner source. Record the removed readiness callback and planner paragraph.

**Known issues and carry-ins:** Ambiguous mandates can still need judgment. Reopen coverage on an independently confirmed requested outcome that the registered pass lost. The first consumer is the launchpad planning publisher. Use an attributable target planning completion incident before extending the seal to a target publisher.

**Operator-review assumptions:** The current-level closure decision applies to newly stamped planning passes. A reviewed rollback restores the older publisher and keeps sealed receipts replayable at their identities. Pending work retains its original dispatch and proof.
