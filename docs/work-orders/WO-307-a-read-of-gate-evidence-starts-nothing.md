# WO-307 — A read of gate evidence starts nothing (version assigned at activation)

**Model:** Each role may use any capable model. Each role records the model and effort used for its run.  
**Effort:** executor xhigh, verifier xhigh, reviewer high.  
**Track:** machinery  
**Review ladder:** paired  
**Release classification:** minor. This order adds `--status` and the explicit producer spelling `--run`. Both `--wait` entries observe existing activity. The bare producer and its `--fail` form stay supported. The release classification is assigned at activation under the standing opt-out default.  
**Judged base:** `77b5fc11e`.  
**Cost:** The order deletes an estimated 18 base lines of broad wrapper reservation and cleanup and the separate producer option check. Moved wait logic earns zero deletion credit. The order adds an estimated 90–110 production lines by reusing the source evidence readers, existing outcome lineage and existing record types. The executor measures the transient reservations and runtime preparation avoided (`scripts/harness-entry.mjs:6`, `scripts/harness-entry.mjs:38`, `scripts/harness.mjs:346`).  
**Nomination provenance:** The nomination comes from the round-9 examination of the npm wrapper’s preparation and the direct waiter’s run selection (`scripts/harness-entry.mjs:11`, `scripts/harness.mjs:281`, `scripts/harness.mjs:297`).  
**Depends on:** none.  
**Recommended placement:** This order follows WO-318 in the cut. The executor uses the evidence reader present at activation.  
**Architecture:** §1 What programs read and §6 How each part is reversed.

**Objective:** A cold checkout can read the current gate evidence or wait for a previously observed gate without starting a gate, worker, build, restore or writer. The output and exit of a wait identify the same run.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):** The npm wrapper marks an evidence run before classifying `--wait` and can build or restore its runtime. The direct waiter polls all active runs after selecting its original IDs and separately chooses the newest non-structural row of the tree. In an in-memory probe, a later run caused a timeout after the original completed. Another input printed a later passing row with exit `1` from the original failed run. The source tree identity can also invoke content conversion (`scripts/harness-entry.mjs:11`, `scripts/harness.mjs:281`, `scripts/harness.mjs:297`, `packages/skeleton/src/gate-evidence.mjs:809`).

**Design (scope discipline):**

- Both evidence entries classify the arguments before importing compiled runtime or preparing either entry. `node scripts/harness.mjs evidence --status` and `npm run harness -- evidence --status` use the build-free path that handles observations and waits. A successful status read reports the active count and its current candidate-tree observation, including the check and scope of any row it names. A recorded failure is readable data. When no matching row exists, the read reports `no current result` and gives `npm run harness -- evidence --run` as the producer hint. The read identifies a retained older-tree observation as stale when it finds one within the bounded read. Its output distinguishes an incomplete run from an unreadable selected record.
- The observer uses a read-only branch of the existing candidate identity calculation. It may use bounded Git reads. If exact identity needs content conversion, a lazy fetch, index updates or runtime preparation, the observer returns `unavailable` before the effect. It reads the hot index before the matching archive and visits only the needed tree archive. WO-299’s broad meter scan can land independently.
- `--wait` snapshots the logical gate runs present at entry. Existing producer lineage identifies the owning run across wrapper and child. The producer either reuses one owning reservation through preparation and recording or carries the canonical owner’s ID in the outcome. The waiter settles only the entry selection. Later arrivals add zero wait and supply zero rows to its result. If several runs are present at entry, the waiter waits for those runs and reports the deterministically selected completed result with its run ID. It uses the existing outcome’s reference to the exact writer row. The waiter can use a legacy row when its attribution is unique. The waiter exits `2` for an ambiguous, incomplete or unavailable selected outcome. It exits `0` for a passing observed run and `1` for a failing one. With no active run at entry, the waiter returns the matching completed observation if one is available.
- `--run` and the bare command use the existing full producer. `--run --fail` and `--fail` use the existing diff-only producer. The entries validate syntax and target scope before reservation. `--stop` follows the existing route. A target reader uses its admitted launchpad. The live-gate read form is exactly `node scripts/harness.mjs evidence --status`. The guard continues to admit the existing wait form. The executor migrates owned producer and reader examples to their explicit spellings (`scripts/harness.mjs:323`, `scripts/harness.mjs:345`, `packages/skeleton/src/gate-evidence.mjs:568`, `packages/skeleton/src/gate-evidence.mjs:870`, `packages/skeleton/src/gate-evidence.mjs:1122`, `packages/skeleton/src/harness-command.ts:1523`).

- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

**Preflight:** The executor uses a cold fixture without carried runtime, a fixture with recorded current and older checks, and a fake clock or controlled child for waits. The executor runs the rows independently against both public entries where applicable.

For the base npm controls, the executor equips the fixtures so runtime preparation succeeds and the child reaches the wait or the intended refusal. The executor completes the passing run after the child’s first active-run read. The executor also runs `node scripts/harness.mjs evidence --wait --timeout 3` on its own copy of the passing fixture. The registered target fixture sets `DOTLN_LAUNCHPAD` to its distinct launchpad root.

For the implementation cases, the executor selects the status and producer cases with `node scripts/harness.mjs bounded -- node --test --test-name-pattern '^WO-307 evidence' scripts/test-process-debt.mjs` and uses the same selector in `scripts/test-harness.mjs` for the wait cases. The executor records effects at the producer boundary so the trace detects a reservation created and released in one invocation.

**Execution plan:**

1. The executor records the activation-base commit in the first decision and runs every control that can run on that base, one case at a time, before any source changes. The executor runs the npm controls in criterion 2 rows 1 and 8 and criterion 3 rows 5 and 7. For criterion 2 rows 2 and 3, the executor runs `node scripts/harness.mjs evidence --wait --timeout 3` with only A active at entry. The executor records the timeout while B remains active in row 2 and the printed B row with A’s exit `1` in row 3. The executor keeps the commands, outputs and traces. If a control fails to show its named failure, including when the base already meets the row’s acceptance observable, the executor records the output in a decision and in the order’s standing file, ends the dispatch without a handoff and returns the order for amendment.
2. The executor implements the observer, wait, producer and guard changes in the Design. When each path is ready, the executor runs the clean cases first and then the controls that plant faults in that path. The executor retains both outputs for the handoff.
3. The executor runs the Evidence gate.

**Acceptance criteria (all required)**

1. `evidence --status` reads the gate's record of the current tree, through both public entries, and starts nothing.

   | Input | Observable | Control |
   | --- | --- | --- |
   | The executor calls `evidence --status` in a cold checkout with no current check. | The result says `no current result`. | The plant imports compiled runtime before classification. |
   | The executor calls `evidence --status` in a cold checkout with no current check. | The preparation and mutation trace is empty. | The plant routes the query through existing wrapper preparation. |
   | The current tree has a recorded failure. | The status verdict is `failed`. | The plant selects a passing companion row. |
   | The matching row is diff-only. | Status identifies the row’s scope as diff-only. | The plant rates any executed pass as a complete gate. |
   | A retained observation belongs to an older tree. | Status identifies that observation as stale. | The plant returns it as a current result. |
   | One live gate marker exists. | The active count is `1`. | The plant reads completed outcomes in place of active markers. |
   | A tracked file selects a converter. | The converter invocation count is `0`. | The plant uses ordinary conversion. |
   | The selected matching archive is malformed. | The result is `unavailable`. | The plant reads corruption as an empty archive. |
   | The status read finds no current result. | Its producer hint is `npm run harness -- evidence --run`. | The plant drops the hint. |

2. `evidence --wait` answers for the runs that were present when it was entered: the row it prints and its exit belong to the same run.

   | Input | Observable | Control |
   | --- | --- | --- |
   | The executor invokes `npm run harness -- evidence --wait --timeout 3` while a passing run completes. | The waiter exits `0`. | The executor runs that command at the base and records exit `2` after the passing run completes while the wrapper’s own reservation remains active (`scripts/harness-entry.mjs:12`, `scripts/harness.mjs:287`). |
   | Run B starts after entry and remains active when selected run A ends. | The waiter returns A while B is still active. | The base probe found that the waiter followed all active markers. |
   | Run A fails and a later passing row belongs to run B at the same tree. | The waiter’s printed result names A. | The base probe found that the waiter printed B’s row. |
   | A passing companion row follows run A’s failure at the same tree. | The waiter exits `1`. | The plant uses the companion’s exit. |
   | The selected logical gate has wrapper lineage with a child outcome. | The printed run ID identifies the selected logical gate. | The plant treats wrapper and child as unrelated gates. |
   | The selected run has an outcome without a uniquely attributable writer row. | The waiter exits `2`. | The plant chooses the latest row by time alone. |
   | The selected run remains active at timeout. | The waiter exits `2`. | The plant reports a pass from the marker. |
   | The npm waiter observes an existing passing run. | The new reservation trace is empty. | The executor runs the npm wait command from row 1 at the base and traces the wrapper’s new reservation before the child wait and its release after the child exits (`scripts/harness-entry.mjs:12`, `scripts/harness-entry.mjs:38`). |

3. The producer forms keep their checks, and a call that is refused prepares nothing first.

   | Input | Observable | Control |
   | --- | --- | --- |
   | The executor calls the bare `evidence` command on a producer fixture. | The check IDs are `["git diff --check","npm test"]`. | The plant routes the bare command to the diff-only producer. |
   | The executor calls `evidence --run` on a producer fixture. | The check IDs are `["git diff --check","npm test"]`. | The plant routes `--run` to the diff-only producer. |
   | The executor calls `evidence --fail` on a producer fixture. | The check IDs are `["git diff --check"]`. | The plant drops diff-only selection for `--fail`. |
   | The executor calls `evidence --run --fail` on a producer fixture. | The check IDs are `["git diff --check"]`. | The plant drops diff-only selection for `--run --fail`. |
   | The executor calls `npm run harness -- evidence --unknown`. | The setup trace is empty. | The executor runs the command at the base and traces runtime preparation before the child refuses the unknown flag (`scripts/harness-entry.mjs:17`, `scripts/harness.mjs:346`). |
   | The executor calls `evidence --run --wait`. | The setup trace is empty. | The plant classifies the call on the first flag alone. |
   | The executor calls `evidence --run` in a registered target worktree. | The setup trace is empty. | For the npm control, the executor runs the base’s bare `npm run harness -- evidence` in that fixture and traces runtime preparation before the child refuses the target scope (`scripts/harness-entry.mjs:17`, `scripts/harness.mjs:354`). For the direct entry, the plant reserves a run before the target check. |

4. During a live gate the guard admits the status read and refuses a producer call, and a stop request takes the existing route.

   | Input | Observable | Control |
   | --- | --- | --- |
   | The executor calls `node scripts/harness.mjs evidence --status` during a refusing live gate. | The guard admits the read. | The plant uses the producer classification. |
   | The executor calls `node scripts/harness.mjs evidence --run` during a refusing live gate. | The guard refuses the producer call. | The plant treats all evidence forms as reads. |
   | The executor calls `node scripts/harness.mjs evidence --stop`. | The stop request follows the existing path. | The plant routes the call to the observer. |

**Evidence gate:** The executor retains each selected case, CLI output, current identity, run-to-row observation and effect trace. The executor qualifies both public entries in an installed starter and qualifies the exact direct live-gate read. The executor runs the applicable product and document qualification and documents `--status`, `--wait`, `--run` and the preserved compatibility forms (`scripts/test-harness.mjs:1535`, `scripts/test-harness.mjs:1579`, `scripts/test-process-debt.mjs:6036`, `docs/product/07-execution-guide.md:5609`).

**Known issues and carry-ins:** A selected conversion or inaccessible object can make exact current identity unavailable. An adapter that can establish the same identity read-only reopens that limit. A reversal reverts both CLI entries, guard syntax and owned caller changes together. Historical gate rows retain their original identity and writer.

**Non-goals:** The full and diff-only check sets and the existing stop operation are outside the scope of this change.
