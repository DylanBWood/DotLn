# WO-318 — A planning dispatch keeps an accepted worker cap (version assigned at activation)

**Model:** Each role may use any capable model. Each role records the model and effort used for its run.  
**Effort:** executor xhigh, verifier xhigh, reviewer high.  
**Track:** machinery  
**Review ladder:** paired  
**Release classification:** minor. This order extends `worker-cap` admission to an accepted planning-dispatch ceiling. Core defaults to `refuse` and instances default to `advise`. The release classification is assigned at activation under the standing opt-out default.  
**Judged base:** `77b5fc11e`.  
**Cost:** The order replaces the two-line orderless fallback. It adds an estimated 85–105 production lines by using the existing acceptance, counter and dispatch journal. The planning and re-entry flags replace a one-pass edit to standing budgets and a counter rebuilt by hand (`scripts/lib/dispatch-bound.mjs:142`, `docs/control/budgets.json:3`).  
**Nomination provenance:** The nomination comes from the 2026-11-25 planning pass’s record of worker-cap usage ([The session of 2026-11-25](../planning/passes/data-is-the-record-2026-11-25.md#the-session-of-2026-11-25)).  
**Depends on:** none.  
**Recommended placement:** This order follows WO-301 in the cut and precedes the next planning dispatch that needs a higher accepted cap.  
**Architecture:** §5 How a pass ends and how the process changes.

**Objective:** The owner’s accepted higher `subagentCap` reaches admission through the native hook and the helper for the original planning dispatch, including its authorized re-entry.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):** On November 25 the pass reached its twenty-use cap with an independent read still outstanding. The current dispatch fold returns the configured cap for a planner without an order, and `accept-overrun` selects a legal work-order phase. In an in-memory probe, the existing fold returned `20` for a planner journal with a supplied synthetic acceptance of `23` ([The session of 2026-11-25](../planning/passes/data-is-the-record-2026-11-25.md#the-session-of-2026-11-25), `scripts/lib/dispatch-bound.mjs:131`, `scripts/resume.mjs:2602`).

**Design (scope discipline):**

- The existing host dispatch journal binding gains the planning branch, original dispatch boundary and current session attachment. The admitted `plan start` route registers the binding. `npm run plan -- start <slug> --resume` reattaches to the one matching open dispatch using its retained branch and boundary. The command skips startup effects already completed. The cap fold uses the ordinary cap when the binding is absent, ended or ambiguous.
- `accept-overrun subagentCap --planning` resolves the open planning dispatch first and uses the existing acceptance and capture checks. The command requires admitted host evidence attributing the exact accepted ceiling and scope to the owner for that dispatch. The normalized flags describe the actor that records the acceptance. The attributed capture establishes who accepted it. The command records one scoped `DispatchBoundAccepted` per acceptance identity in the existing journal, using a higher whole-number ceiling or `unlimited`.
- Both admission adapters use the same planning binding and cap fold. They recover already observed launches and re-tasks on re-entry. They collapse duplicate observations only when an existing stable invocation identity identifies the same launch. The existing usage output reports unavailable attribution as unknown usage, and the adapters keep the configured stop behavior.
- The acceptance ends at the recorded cutoff, at cancellation or when the original dispatch’s existing planning publication command completes successfully. The completion binds the command’s result to the original branch and dispatch. Only a result that establishes success can supply completion. A later dispatch starts under its applicable policy. `accept-overrun` preserves the existing order-phase route (`scripts/lib/dispatch-bound.mjs:83`, `scripts/refute-plan.mjs:389`, `scripts/refute-plan.mjs:499`, `packages/skeleton/src/subagent-budget.ts:124`, `scripts/lib/review-worker.mjs:1632`).

- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

**Preflight:** The executor uses a fixture with an admitted planning dispatch, `worker-cap: refuse` and twenty charged uses. For the two base controls, the executor equips independent copies with the base runtime and dispatch fold, sets `subagentCap` to `20`, and binds each session as a planner without a work order. The executor seeds a synthetic `DispatchBoundAccepted` directly in each fixture’s dispatch journal for `subagentCap` at ceiling `23`, scoped to the fixture branch and original dispatch boundary. The executor gives the native `PreToolUse` hook a fresh `Agent` invocation and runs the helper as a Codex session with the fixture’s `CODEX_THREAD_ID` and a counted fixture launcher (`scripts/test-harness.mjs:4833`, `scripts/test-review-worker.mjs:433`, `scripts/test-review-worker.mjs:1233`).

Once the planning acceptance and re-entry routes are built, the executor prepares the synthetic capture through the host adapter and records the acceptance with this command.

```sh
npm run resume -- accept-overrun subagentCap --planning --ceiling 23 --reason 'Review the remaining criteria' --capture "$capture" --capture-hash "$capture_hash" --harness claude-code --harness-version unknown --model unknown --effort unknown --source terminal
```

The executor re-enters with `npm run plan -- start fixture --resume` and reads the scoped usage with `node scripts/harness.mjs usage planner-fixture`. The executor selects one `WO-318 planning cap` case at a time with `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^WO-318 planning cap' scripts/test-dispatch-bound.mjs`.

**Execution plan:**

1. The executor records the activation-base commit in the first decision and runs every control that can run on that base, one case at a time, before any source changes. The executor runs criterion 1 rows 1 and 2 using the seeded fixture and the existing hook and helper admission paths. The executor keeps the commands, outputs and traces. If a control fails to show its named failure, including when the base already meets the row’s acceptance observable, the executor records the output in a decision and in the order’s standing file, ends the dispatch without a handoff and returns the order for amendment.
2. The executor implements the planning binding, acceptance, re-entry and admission changes in the Design. When each path is ready, the executor runs the clean cases first and then the controls that plant faults in that path. The executor retains both outputs for the handoff.
3. The executor runs the Evidence gate.

**Acceptance criteria (all required)**

1. The native hook and the helper admit launches up to the accepted ceiling for the original planning dispatch, and keep its count across an authorized re-entry.

   | Input | Observable | Control |
   | --- | --- | --- |
   | The native hook sees launch 21 under accepted ceiling `23`. | The hook admits launch 21. | The executor sends launch 21 through the native hook on the seeded base fixture and records `DOTLN_SUBAGENT_CAP_REFUSED` with count `20` and cap `20`. |
   | The helper sees launch 21 under accepted ceiling `23`. | The helper launcher is called once. | The executor runs `npm run worker -- review --kind criteria --host codex --subject planning` on the seeded base fixture and records `DOTLN_SUBAGENT_CAP_REFUSED` with count `20`, cap `20` and zero calls to the launcher. |
   | The dispatch re-enters with authorization before launch 21. | Usage reports `20` before launch. | The plant resets the counter on reattachment. |
   | The helper sees launch 24 under accepted ceiling `23`. | The helper launcher is called zero times. | The plant treats a finite acceptance as unlimited. |
   | The owner accepts `unlimited` for the open dispatch. | The effective cap is `null`. | The plant ignores accepted unlimited. |
   | Two adapters see the same attributable invocation. | The charged increment is `1`. | The plant gives each adapter a separate launch ID. |
   | A host supplies a use with unavailable attribution. | Usage reports an unknown remainder. | The plant reports the observed count as complete. |

2. An acceptance belongs to the owner and to its dispatch: it is recorded once, from a message of his that the host attributed, it changes no standing limit, and it ends with the dispatch.

   | Input | Observable | Control |
   | --- | --- | --- |
   | The command receives the same capture and acceptance twice. | The acceptance event count is `1`. | The plant appends the event before deduplication. |
   | The command records an acceptance for this dispatch. | The standing budget digest equals the original. | The plant changes the standing budget file to implement the ceiling. |
   | Another dispatch presents the original acceptance. | Its effective cap is `20`. | The plant looks up the acceptance by metric alone. |
   | The journal records successful publication for the original dispatch. | Re-entry reports that the dispatch ended. | The plant ignores recorded completion. |
   | The original dispatch’s recorded cutoff has passed. | Its effective cap is `20`. | The plant ignores the recorded cutoff. |
   | The original dispatch has a recorded cancellation. | Re-entry reports that the dispatch ended. | The plant ignores cancellation. |
   | A worker return supplies identical text and hash. | The new acceptance event count is `0`. | The plant admits a hash without host provenance. |

**Evidence gate:** The executor retains the two admission observations, the scoped acceptance, the recovered usage and the evidence that the standing budget digest matches the original. The executor states which host paths attribute launches and re-tasks, measures the installed roots with their applicable floors, runs the applicable product and document qualification and updates the existing cap and recovery instructions (`scripts/test-dispatch-bound.mjs:203`, `packages/skeleton/src/subagent-budget.ts:419`, `docs/KIT.md:2530`).

**Known issues and carry-ins:** A recorded planning stop at another metric’s bound reopens the question of extending this scope. A reversal removes the planning binding, cap read and re-entry flags together and preserves the acceptance and usage as evidence.

**Non-goals:** The scope of planning-dispatch acceptance is limited to `subagentCap` for the original dispatch and its authorized re-entry.
