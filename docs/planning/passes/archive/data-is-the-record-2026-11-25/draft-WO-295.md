# WO-295 — Every criterion is filed with a control, a blind reader predicts that each control fails, and the executor's first step sees it fail (version assigned at activation)

**Draft, decided and not filed** by the planning pass of 2026-11-25 ([its document](../../data-is-the-record-2026-11-25.md)). It is no order: the index reads `docs/work-orders/` and not this folder, and nothing can start it.

**Its number is a label.** No filed order has it, and a pass that files this text keeps the number if it is still free.

**Files on:** the order contract (WO-302) is filed; or, of five orders filed after the merge, two start with a control that the planner recorded as failing and that does not fail; or the practice of section 2 again passes a missed control or a setup failure as the promised observation. This is the rewrite of an open order: WO-295 itself stays parked in `docs/work-orders/` as it was filed on 2026-11-23, and a pass that files this text puts it in that file's place.

**What filing takes:** the owner's word, and then a pass. The criteria review reads the text before the refutation, and the blocks the room recorded on it are answered. It was written by the Claude Opus 5.5 seat of the room and attacked by the other three seats in round 7, and its author answered them in round 8. No seat read it again after it was set aside, and it has had no criteria review.

**The text below is its author's last revision.** One word was added, "section" before a quoted title of product 07, so that the document check reads it as a title.

---

<!-- dotln-dependencies:start -->
[
  {
    "workOrderId": "WO-302",
    "relation": "satisfied-by-close",
    "reason": "the order's contract, whose criterion records this order gives their controls and checks"
  },
  {
    "workOrderId": "WO-300",
    "relation": "satisfied-by-close",
    "reason": "a review worker's whole validated result, which this order gives a controls[] field"
  },
  {
    "workOrderId": "WO-305",
    "relation": "satisfied-by-close",
    "reason": "resolvedBase on the activation event, which the execution briefing prints beside judgedBase"
  }
]
<!-- dotln-dependencies:end -->

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** machinery
**Review ladder:** paired
**Judged base:** `77b5fc11e`, for the commands and readers this order extends. Its activation's `resolvedBase` must hold WO-302, WO-300, WO-305 and the order that converts every open order to a contract. The executor's first step re-runs every control there.
**Release classification:** minor.
- Every criterion of a contract carries at least one control, whatever its form. Each control carries the observation the planner expects, and the planner's own run where the planner could make one.
- Before a pass is refuted, a code-facing criteria read predicts each control. It works blind, on its own packet, in a checkout of the commit the order is judged at.
- `plan check` refuses a pass whose controls are not predicted to fail as the planner expects. The exception is a disagreement that the refuter, who keeps no tools, admitted in the pass's receipt.
- The execution briefing lists each control with the commit the order was judged at and the commit it starts from.
- One stop row is added, `criterion-proof`, class `record`. It refuses in core and advises in an instance, and its owner sets it in `stops`.
- Assigned at activation under the standing opt-out default.

**Cost and removal:**
- **Deletes at the base:**
  - The wording advisory, `criteriaAdvisories` (`scripts/work-orders.mjs:1413-1433`, 21 lines), and its print in the index check (`:1600-1611`, 12 lines). This order runs after every open order carries a contract, so no order is left for the advisory to read.
  - Four of product 07's 19 screens before filing (`docs/product/07-execution-guide.md:2465-2606`), which the contract's fields and the checks now carry:
    - "A criterion that settles a boarded row by a case that fails without the fix names the control…";
    - "A criterion states one behavior and the command that shows it…";
    - "A criterion that claims something of every member of a set names the members…";
    - the first sentence of "Whether a criterion can be settled…", which waits for this order. WO-319 replaces the second sentence.
  - The paragraph on the `criteria advisory` lines that follows the screens. By count, this and the four screens are about 45 lines of prose.
  - The routine criteria review of a pass's whole planning tree. It becomes the one read on the packet, so the number of launches is the same.
- **Adds, by estimate:**
  - About 60 lines: the checks of `criterion-proof`.
  - About 50 lines: the `--controls` flag and its packet in `scripts/lib/review-worker.mjs`.
  - About 30 lines: the `controls[]` field's validation.
  - About 45 lines: `plan check`'s read.
  - About 20 lines: one section of the refuter's subject.
  - About 15 lines: the briefing's block.
  - About 9 lines: one stop row.
  - About 6 lines: one suite row.
  - About ten cases in one new test file.
- **No new command and no new record type.** The prediction is a round in the worker store. A disagreement's judgment is a hold or an admission in the existing refutation receipt. The controls are fields of WO-302's criterion records.
- **Net:** about 200 lines of code added, 33 removed, and 45 lines of prose removed. It is still worth it:
  - Two criteria reads on 2026-11-25 found 23 defects in four orders that a control failing at the base would have shown (`docs/planning/passes/data-is-the-record-2026-11-25.md:686`, `:724`).
  - WO-288's criterion 23 came back from ten of its first eleven verifications.
- `packages/skeleton/src/loadouts/contributor.ts` is a registered evidence source; the editions it stales are re-minted with `npm run sync`. No file of `FEEDBACK_SOURCE_PATHS` is edited.
- One complete review run at handoff. Wall-clock, tokens and steps are unknown until run.

**Nomination provenance:**
- The operator's directive of 2026-11-25 that an acceptance criterion is
  unambiguous before an order works on it (ignored capture SHA-256
  `ac612d6106656aec19520cb6a7e7a1d133256488e4d99546a1fa2dd9403efdca`).
- His directive of 2026-11-23 that criteria are the planner's and the
  refuter's to settle (ignored capture SHA-256
  `0c80efbd379f8ab2ec03fe24a966d335faed0e8d35fc2b3cd9eb5770d075a270`).
- The room's ruling of 2026-11-28 on who predicts: the code-facing criteria
  read, blind, on its own packet; the refuter judges the disagreements.

**Depends on:**
- WO-302, WO-300 and WO-305, as the block above types them.
- The order that converts every open order to a contract. That is the
  second half of WO-302 as Astra splits it; its number is Astra's, and it
  joins the block when it is numbered.

**Recommended placement:** after the conversion of the open orders, the
last of workstream C.

**Objective:**
- Before an order is filed:
  - each of its criteria has one of three closed forms and at least one
    control;
  - a reader other than the planner, given the code at the commit the
    order is judged at and not the planner's answer, has said that each
    control fails there with the observation the planner expects;
  - the refuter has judged every case where the two disagree.
- Before the order changes any source, its executor has seen each control
  fail where the order starts.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):**

- **A criterion is a numbered item of prose.** `declaredCriteria` returns
  each criterion's id and joined text (`scripts/lib/handoff-ledger.mjs:56-93`).
  No field holds a criterion's form, command, control or expected
  observation.
- **The index check advises on wording and refuses nothing.**
  `criteriaAdvisories` matches patterns in a criterion's text
  (`scripts/work-orders.mjs:1413-1433`). The check prints each line and
  refuses nothing on form (`:1600-1611`).
- **The refuter cannot read the code.** Its prompt says "No tools, planner
  narrative or prior judgments are granted"
  (`packages/skeleton/src/plan-refutation-protocol.ts:754-755`). Receipt
  072 records that tools were available and the isolation was not
  enforced, and that its refuter read no repository file
  (`docs/planning/refutations/2026-11-25-planning-c942bd00a086d268-072.md:13`).
- **The criteria read has the code, and sees the planner's answer.**
  - `npm run worker -- review --kind criteria --host <claude|codex> --subject planning`
    reads the planning checkout (`scripts/lib/review-worker.mjs:70-71`).
  - Its brief names the reviewed tree, the change and the planning
    documents (`:845-900`), so any expected answer the planner wrote in
    the branch can be reached.
  - Its result has five required fields and none for a prediction
    (`packages/skeleton/src/change-review-protocol.ts:205`).
- **`plan check` reads no prediction** (`checkPlanGate`,
  `scripts/lib/plan-receipts.mjs:1871`).
- **The execution briefing lists no control** (`executionBriefing`,
  `scripts/resume.mjs:1655-1677`).
- **The executor's first step exists only as each order's own text.**
  WO-297 writes it as its step 1 (`docs/work-orders/WO-297-a-days-figure-that-is-reached-ends-no-turn.md:156-159`).
  No role and no briefing carries it.

**Design (scope discipline):**

- **What a criterion is, and what returns an order:** §2 What a criterion
  is and §3 What ends an order, in `docs/product/14-how-work-runs.md`.
- **The boundary with WO-302.**
  - WO-302's validator checks shape: each criterion has exactly one form,
    with that form's own fields.
    - Scenarios: each with an `id`, a `given` and a `then`.
    - An invariant: its `chokePoint` and its `bypassCheck`.
    - A list: its `source`, `revision`, `path` and `sha256`.
  - This order adds the control to every form, and the checks of what a
    control and a list mean.
- **The control on every form.** Each control is
  `{expected, observed, plant?}`.
  - For a scenario, the control is the scenario's own case at the base, or
    a planted fault where the base already behaves.
  - For an invariant, the control is a planted raw call that bypasses the
    choke point, which `bypassCheck` must catch.
  - For a list, the control is a member removed or altered, which the
    check must name.
  - `expected` is the observation the planner expects at `judgedBase`: an
    exit and the literal a case asserts.
  - `observed` is the planner's own run (`{command, exit, outputSha256, excerpt}`),
    or `{notRun: <reason>}` where it cannot run it. On a planning branch a
    planner cannot write a new case, so most first runs are the
    executor's.
- **The checks, at the row `criterion-proof`.** `npm run work-orders -- index --check`,
  `npm run plan -- check` and the activation refuse, in core:
  - a criterion with no control;
  - a control with no `expected` or no `observed`;
  - a list whose file does not hash to its `sha256`;
  - a list whose `source` is a path the order's own scope changes, since
    that source is not independent of the code under judgment.
- **The prediction is the criteria read's, on its own packet.**
  - Command: `npm run worker -- review --kind criteria --host <claude|codex> --subject planning --controls`.
  - The helper builds the packet. For each order the pass files or
    changes, it lists each control's order, criterion and scenario ids,
    the `given`, `then`, `command` and `plant`, the contract's
    `judgedBase`, and the fixture paths the command names. It withholds
    `expected` and `observed`.
  - The worker runs in a checkout of `judgedBase` that the helper extracts
    with `git archive` into the worker's scratch root. The planning
    branch's files are not in it.
  - The worker answers, for each control:
    `{workOrderId, criterionId, scenarioId, predicted: "fails" | "passes" | "cannot-tell", observation, ran?, exit?, basis: [path:line, ...]}`.
    `observation` is the exit and literal it expects. A missing fixture, a
    setup that cannot run or a failure for another reason is
    `cannot-tell`.
  - The result is WO-300's `ReviewResult` v2 with one more field,
    `controls[]`, and the packet's digest. The recorder refuses a result
    that leaves a listed control without a prediction.
- **`plan check` reads it** (`checkPlanGate`). For each control of each
  order the pass files or changes, it requires all of these:
  - a controls round whose packet digest equals the digest of the current
    packet. The digest covers the packet's inputs only, so committing the
    round and the receipt leaves it unchanged;
  - the prediction `fails`;
  - the read's `observation` equal to the planner's `expected`, or the
    difference admitted by the refuter.
- **The refuter judges the disagreements.**
  - The refuter's subject gains one section listing each disagreement, with
    the planner's `expected` and `observed` beside the read's `observation`
    and `basis`.
  - The refuter, who keeps no tools, admits each one or holds it in the
    existing receipt. A hold is resolved the way a refutation hold is
    resolved today.
- **The start.**
  - The execution briefing prints each control's command and `expected`,
    with `judgedBase` from the contract and `resolvedBase` from the
    activation (WO-305).
  - Where the two commits differ, the briefing says in one line that the
    order was judged at one commit and starts from another.
- **The executor's first step, in its root:**

  ```text
  Before any source change, run each control your briefing lists, alone, at the commit the order starts from, and record each output. A control that does not show its expected observation, or cannot run, stops the order: record it in a decision and the standing file and end without a handoff, for a planner to amend the order.
  ```

- **The planner's root:**

  ```text
  File each criterion in its form with each control's expected observation and your own run where you can make one, and run the controls read (--controls) before the refutation.
  ```

- **The stop row** `criterion-proof`, beside the table's other `record`
  rows:

  ```text
  row("criterion-proof", "record",
    "an order's proof before filing: every criterion has a control, predicted blind to fail as the planner expects",
    "npm run work-orders -- index --check, npm run plan -- check and activation", [...])
  ```

Rejected:

- _The refuter predicts, given the code._ It differs on who has the code
  and how the refuter is isolated. The ruling of 2026-11-28 gives the
  prediction to the code-facing read and leaves the refuter without tools.
  Astra's dissent is a known issue below, with what reopens it.
- _A `plan controls` command and a `PlanControls` file._ They differ on
  what is reused. The round is already a validated record in the worker
  store, and the receipt already holds a refuter's holds (Astra's and Sol's
  round-7 blocks).
- _Binding the prediction to the pass's whole tree._ It differs on what
  changes the subject. Committing the prediction changed the tree it was
  bound to (Sol's round-7 block). The packet's digest covers only what the
  reader was given.
- _Accepting any `fails`._ It differs on why a control fails. A control
  that fails for a missing fixture is not the planner's control, so the
  read states the observation it expects, and a different one is a
  disagreement.

**Execution plan (the executor follows these steps in order; observed at
`77b5fc11e`, 2026-11-28, read again at the resolved base):** A step's
check is one case, run alone under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern "<case name>" <file>`.
No suite runs alone before the order's one complete run, except to
reproduce a failure that run names.

1. **The controls, before any source changes.**
   - Create `scripts/test-criterion-proof.mjs`, a `node:test` file, with a
     `nodeTests` row in `scripts/test-runner.mjs` beside `runner-fixtures`
     (`:1048`).
   - Each case makes its own owned root with `createFixtureRoot`
     (`scripts/lib/temporary-roots.mjs`). It builds a planning fixture with
     a judged horizon as `scripts/test-plan-refutation.mjs` does for its
     publish case (`:10903`), and drives the worker with the fixture
     transport as `scripts/test-review-worker.mjs:173` does.
   - Write the cases of criteria 1 to 7. Write criterion 8's case beside
     `WO-276 criterion P4` (`packages/skeleton/test/executor-supports.test.ts:310`).
   - Run each alone at the resolved base and record its failing output.
     Plant each fault the controls name.
   - A case whose control says it fails there and that passes goes back to
     planning with its output, and the order stops.
2. **The checks.** `criterion-proof` in `packages/skeleton/src/stops.mjs`,
   and its checks where WO-302's validator calls them. Check: criterion 6.
3. **The read.** The `--controls` flag and packet in
   `scripts/lib/review-worker.mjs`, and the `controls[]` field in WO-300's
   validator. Check: criteria 4 and 5.
4. **The planning check and the refuter's section.** `checkPlanGate` in
   `scripts/lib/plan-receipts.mjs`, and the subject builder in
   `packages/skeleton/src/plan-refutation-protocol.ts`. Check: criteria 1,
   2 and 3.
5. **The start.** `executionBriefing`. Check: criterion 7.
6. **The deletions.** `criteriaAdvisories`, its print, and product 07's
   four screens and paragraph. Check: a search of `scripts/` finds no
   `criteriaAdvisories`.
7. **The roots.** The two sentences, then `node scripts/harness.mjs emit`,
   `npm run sync` and `npm run meta`. Check: criterion 8.
8. **Write-backs.** As the Write-back duty lists.
9. **The handoff sequence of §Discipline.**

**Deliverables:** the controls' fields and checks; the stop row; the
`--controls` packet and the `controls[]` field; the planning check's read
and the refuter's section; the briefing's block; the deletions; the two
root sentences; the cases; the write-backs.

**Acceptance criteria (all required)**

1. **`plan check` refuses a pass whose controls lack a blind prediction
   that they fail.**
   - Supported input: a fixture pass that meets today's receipt,
     continuity and document checks, filing one order whose contract has a
     criterion with two scenarios.
   - Command: `node scripts/harness.mjs bounded -- node --test --test-name-pattern "WO-295 criterion 1" scripts/test-criterion-proof.mjs`.

   | Given | Then |
   | --- | --- |
   | A controls round that predicts `fails` for both scenarios, with the planner's expected observations | `npm run plan -- check` exits 0 |
   | No controls round | `npm run plan -- check` refuses, naming the order and `criterion-proof` |
   | Scenario 2 predicted `passes` | refuses, naming criterion 1 and scenario 2 |
   | Scenario 2 predicted `cannot-tell` | refuses, naming criterion 1 and scenario 2 |
   | No controls round, with `"stops": {"criterion-proof": "advise"}` | exits 0, and its output holds `criterion-proof` |

   Control:
   - Rows 2, 3 and 4 fail at the resolved base. There `checkPlanGate`
     reads no prediction (`scripts/lib/plan-receipts.mjs:1871`) and admits
     the pass. Each case asserts its named literal.
   - Row 5 fails there because the output does not hold `criterion-proof`.
     Its planted fault, a stop that refuses at every level, fails it.
   - Row 1 holds there. Its planted fault, a check that refuses every
     pass, fails it.
   - This was checked by reading. The executor's first step runs each row
     and each plant.

2. **A disagreement passes only when the refuter admitted it.**
   - Supported input: criterion 1's pass, with the read's `observation` for
     scenario 1 differing from the planner's `expected`.
   - Command: as criterion 1, `"WO-295 criterion 2"`.

   | Given | Then |
   | --- | --- |
   | The pass's receipt does not admit the disagreement | `npm run plan -- check` refuses, naming criterion 1 and scenario 1 |
   | The pass's receipt admits it | exits 0 |

   Control:
   - Row 1 fails at the resolved base, which admits the pass.
   - Row 2 holds there. Its planted fault, a check that ignores the
     receipt's admissions, fails it.

3. **A prediction is bound to the packet it was made on.**
   - Supported input: criterion 1's first-row pass.
   - Command: as criterion 1, `"WO-295 criterion 3"`.

   | Given | Then |
   | --- | --- |
   | Scenario 1's `given` changed by one byte after the round | `npm run plan -- check` refuses, naming the packet digest |
   | The round and the refutation receipt committed after the round, nothing else changed | exits 0 |

   Control:
   - Row 1 fails at the resolved base, which admits the pass.
   - Row 2 holds there. Its planted fault, a digest that covers the round's
     own record, fails it.

4. **The read is given its own packet and nothing of the planner's
   answer.**
   - Supported input: criterion 1's pass, with scenario 1's `expected`
     literal set to a distinct planted string.
   - Command: as criterion 1, `"WO-295 criterion 4"`, running
     `npm run worker -- review --kind criteria --host claude --subject planning --controls --dry-run`
     and a fixture launch.

   | Given | Then |
   | --- | --- |
   | The printed packet | names scenario 1 and scenario 2 |
   | The printed packet | does not hold the planted string |
   | The read's root | holds no file at the pass document's path |
   | The read's root | is the tree of the contract's `judgedBase` |

   Control:
   - Row 1 fails at the resolved base, where `--controls` is not an
     argument the helper takes (`scripts/lib/review-worker.mjs:74-140`);
     that shows only that it is absent.
   - Rows 2, 3 and 4 are shown by planted faults:
     - a packet that carries the contract's `expected` fails row 2;
     - a read run in the planning checkout, as the base's criteria read is
       (`:845-900`), fails rows 3 and 4.
   - The executor's first step runs each row and each plant.

5. **A controls round that leaves a control unpredicted is not recorded.**
   - Supported input: canned worker results, as the case at
     `scripts/test-review-worker.mjs:433` cans them.
   - Command: as criterion 1, `"WO-295 criterion 5"`.

   | Given | Then |
   | --- | --- |
   | A result that predicts both scenarios | one round is recorded |
   | A result that predicts scenario 1 only | refused, naming scenario 2, and no round is recorded |

   Control:
   - Row 1 fails at the resolved base, whose closed v2 schema refuses the
     unknown `controls` field; that shows only that it is absent.
   - Row 2's case asserts the name scenario 2, which the schema's refusal
     does not give. Its planted fault, a recorder that admits a partial
     `controls[]`, fails it.

6. **Every form has a control, and a list's source is independent of the
   code it judges.**
   - Supported input: a fixture order's contract, admitted by WO-302's
     shape check, with one fault each.
   - Command: as criterion 1, `"WO-295 criterion 6"`, running
     `npm run work-orders -- index --check`.

   | Given | Then |
   | --- | --- |
   | An invariant criterion with no `control` | refused, naming the criterion and `control` |
   | A list criterion whose `source` is a path the order's scope changes | refused, naming `source` |
   | A list criterion whose file does not hash to its `sha256` | refused, naming the list's path |
   | A scenario's control with no `expected` | refused, naming `expected` |

   Control: every row fails at the resolved base, where WO-302's shape
   check admits a contract with none of these fields checked. That is the
   boundary the Design states, and Astra keeps it. The planted fault, the
   proof check removed, fails each row alone.

7. **The briefing lists each control where the order starts.**
   - Supported input: the fixture order, started by `worktree start` from a
     local origin, as `scripts/test-worktree.sh:139` starts one.
   - Command: as criterion 1, `"WO-295 criterion 7"`.

   | Given | Then |
   | --- | --- |
   | The briefing of `npm run resume -- next` | lists scenario 1's command and its expected observation |
   | The same briefing | names the contract's `judgedBase` and the activation's `resolvedBase` |
   | A start from a commit later than `judgedBase` | the briefing holds the line that the order was judged at one commit and starts from another |

   Control: every row fails at the resolved base, where
   `executionBriefing` lists no control and no base
   (`scripts/resume.mjs:1655-1677`). This was checked by reading.

8. **The roots carry the two sentences.**
   - Command: `npm test -- --only skeleton` builds the package, and the
     case beside `WO-276 criterion P4` runs alone as
     `node scripts/harness.mjs bounded -- node --test --test-name-pattern "WO-295 criterion 8" packages/skeleton/dist/test/executor-supports.test.js`.

   | Given | Then |
   | --- | --- |
   | The emitted `dotln-executor` root under `.claude/skills` | holds `run each control your briefing lists` |
   | The emitted `dotln-executor` root under `.agents/skills` | holds `run each control your briefing lists` |
   | The emitted `dotln-planner` root under `.claude/skills` | holds `run the controls read (--controls)` |

   Control: every row fails at the base, where no emitted root holds
   either phrase. This was checked by reading the roots in
   `.claude/skills/` and `.agents/skills/`.

**Preflight:** `npm test -- --only plan-refutation`,
`npm test -- --only work-orders-fixtures`, `npm test -- --only resume`,
`npm test -- --only skeleton`.

**Evidence gate:** under `docs/evidence/WO-295/`:
- the decisions, with each control's failing output at the resolved base
  and each planted fault's;
- the two roots' bytes before and after;
- one packet, one controls round and one refutation section from the
  fixture;
- the handoff.

The complete review run and document evidence are those that §3 What ends
an order and §Discipline require.

**Write-back duty:**
- Product 07, section "Operator-opened planning pass": the controls, the read on
  its packet, and the refuter's section.
- Product 07: the four screens and the advisory paragraph that the Cost
  line names are removed.
- Product 07, "Discipline": the first step.
- `docs/work-orders/TEMPLATE.md`: the criterion's fields.
- The release's Read before upgrading says:
  - an order's criteria carry their controls with the observation each
    must show;
  - a pass runs the controls read before its refutation;
  - an executor's first step runs every control where its order starts.

**Known issues and carry-ins:**

- **A reader's prediction can be wrong.** What decides is the executor's
  first run. Reopen: twice in the next five orders, a first step finds a
  control that does not show the observation that the read predicted and
  the planner expected.
- **The read's isolation is the host's.** A host that does not confine a
  worker's reads lets it look outside its root (receipt 072, `:13`).
  Reopen: a controls round's `basis` cites a path outside its root.
- **Astra's dissent on who predicts.** Astra holds that the refuter, given
  read-only code and a neutral fixture, should own the prediction in the
  end. Reopen: a host enforces a read-only code sandbox for the refuter,
  and a controls round misses a control that a refuter given the code
  would have caught.
- **A planner's own run is often `notRun`.** On a planning branch the case
  does not exist yet. Reopen: a planning route admits a planner's scratch
  case outside `docs/`.

**Non-goals:**
- the contract's container and shape, which are WO-302's;
- a review worker's other fields, which are WO-300's;
- the count, the hold and the re-cut, which are WO-293's and WO-319's;
- a program's judgment of a reason, which stays the refuter's.

**Operator-review assumptions:**
- The code-facing read predicts, and the refuter judges where it and the
  planner disagree.
- The owner sees the controls and the disagreements in the planning diff.
- A control that does not fail at the start sends the order to a planner,
  not to him.
