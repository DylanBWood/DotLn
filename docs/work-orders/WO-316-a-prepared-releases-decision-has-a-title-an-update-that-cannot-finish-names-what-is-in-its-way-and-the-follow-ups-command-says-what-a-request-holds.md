# WO-316 — A prepared release's decision has a title, an update that cannot finish names what is in its way, and the follow-ups command says what a request holds (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** delivery
**Review ladder:** paired
**Release classification:** patch. Three messages an instance's operator
reads say what he needs: the decision a local release preparation writes
has a title and cites no order of core's by number; `update --finish` in a
checkout that is not clean names each path that keeps it so; and the
follow-ups command's usage names the fields of a request and the statuses
a row may take. No refusal is added: the one refusal here exists and
gains words. Assigned at activation under the standing opt-out default.
**Cost:** Removal line: deletes three hand steps an instance's operator takes
today: adding a title to a generated heading, running `git status` to
find what a refusal would not name, and reading the kit's source for a
request's fields. Deletes one order number of core's from an instance's
record. Adds one argument to a function, one list to a message, two
sentences to a usage string and about eight cases. Adds no command, no
record type and no stop.
`scripts/lib/release-preparation.mjs`, `scripts/launchpad.mjs`
and `scripts/refute-plan.mjs` are edited; whether any is a registered
evidence source is read at step 1, and an edition it stales is re-minted
with `npm run sync`. One complete review run at handoff.
**Nomination provenance:** the operator's direction of 2026-11-19 on what
his work instance met, built as criteria 37 to 39 of WO-288 (its Part F)
and unshipped while that order did not close. The room the operator
convened ruled in round 8 that the three faults get one order that waits
on nothing.
**Depends on:** none.
**Recommended placement:** after WO-292. It waits on no order. It is
withdrawn as superseded only if a release close ships WO-288's Part F
before it starts.

**Objective:** An instance's operator reads, in three places where the
kit speaks to him, what he needs to act: a decision he can find by its
title, the paths that keep an update from finishing, and what a follow-up
request must hold.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):**

- `appendDecision` in `scripts/lib/release-preparation.mjs` (lines 93 to
  101) writes the decision's heading as `## <id>` with no title, where an
  authored decision's heading is `## <id> — <title>`. The preparation
  appends a decision in two cases (lines 349 to 395). The first is the
  common one: it assigns a target to an order whose heading reads
  `(version assigned at activation)`, as this order's own heading does,
  and that decision gives as a reason "The tag is the record and the
  roadmap's release history is generated from tags (WO-086)" (line 360).
  The second is a version collision, whose decision gives as a reason "A
  version collision is recorded once, as this decision (WO-086)" (line
  377). Both cite an order an instance does not hold. It appends none
  for a collision under `--integration` (lines 383 to 385) and none
  where the target is current (line 311).
- `update --finish` in `scripts/launchpad.mjs` refuses a checkout that is
  not clean with "update --finish requires a clean tree; checkout is
  dirty" (lines 3464 to 3467) and names no path. It has read them: the
  check is `git status --porcelain --untracked-files=all`.
- The follow-ups command's usage (`scripts/refute-plan.mjs:86-87`) names
  `--apply <request.json or batch.json>` and nothing of what a request
  holds. The command admits exactly `expectedRevision`, `id`,
  `sourceRevision`, `status`, `reason`, `reopenWhen` and `targets`
  (`scripts/lib/planning-followups.mjs:683-690`), and a row's status is
  one of `open`, `deferred`, `allocated`, `declined`, `duplicate` and
  `settled` (lines 41 and 42).
- WO-288's worktree holds a built form of all three, met at its fifteenth
  verification: a title argument to `appendDecision`, the dirty paths in
  the refusal with what to do about them, and a usage that names the
  fields and statuses. This order ports the three behaviors.

**Design (scope discipline):**

- **The decision has a title.** `appendDecision` takes a title and writes
  `## <id> — <title>`. The assignment's title says which target was
  assigned, and the collision's title says what was retimed. No reason
  the preparation writes, in either decision, cites an order other than
  the one it prepares.
- **The refusal names the paths.** The message keeps its opening and adds
  each path that `git status --porcelain --untracked-files=all` lists,
  and one sentence on what to do: commit, move or remove them, then run
  the same command again.
- **The usage says what a request holds.** After the forms it has, the
  usage names the seven fields of a request, says what a batch is, and
  names the six statuses.
- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

Rejected:

- _Three orders, one a fault._ Each would pay a full cycle for a change of
  one message. The chair ruled one order.
- _Waiting for WO-288._ Nothing waits on that order.

**Execution plan (the executor follows these steps in order; observed at
`77b5fc11e`, 2026-11-28):** A step's check is one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`; no
suite runs alone before the order's one complete run except to reproduce a
failure that run names.

1. The controls, before any source changes. Write the cases of criteria 1
   to 3 and run each alone. Each row whose control says it fails at the
   base fails there, and each row that holds at the base is shown failing
   under its named fault. A row that does neither goes back to planning
   with its output, and the order stops.
2. `scripts/lib/release-preparation.mjs`: `appendDecision` and its
   caller; the assignment's reason and the collision's reason.
3. `scripts/launchpad.mjs`: the refusal of `update --finish`.
4. `scripts/refute-plan.mjs`: the usage.
5. `npm run sync` and `npm run meta` where step 1 found an edition
   staled. Write-backs, then the handoff sequence of §Discipline.

**Deliverables:** the titled decision; the refusal's paths; the usage;
the cases; the write-backs.

**Acceptance criteria (all required)**

1. Each decision a local preparation writes has a title and cites no
   other order. Supported input: `npm run release -- prepare --local` in
   two fixture roots, one for each case in which the preparation appends
   a decision: a root whose order's heading holds
   `(version assigned at activation)`, and a root whose target version
   collides with a published one. Command:
   `npm test -- --only release-preparation`, cases of
   `scripts/test-release-preparation.mjs`, beside the existing cases
   whose names open
   `a placeholder heading is assigned the next version` and
   `release preparation records a collision once`.

   | Given | Then |
   | --- | --- |
   | the decision appended where the heading holds the placeholder | its heading matches `## <id> — ` followed by at least one word |
   | that assignment decision's JSON | no `reason` holds `WO-` and digits other than the prepared order's own id |
   | the decision appended where the target collides | its heading matches `## <id> — ` followed by at least one word |
   | that collision decision's JSON | no `reason` holds `WO-` and digits other than the prepared order's own id |
   | a preparation whose target is current | the decisions file's bytes are unchanged |

   Control: rows 1 to 4 fail at the base (checked:
   `release-preparation.mjs:93-101` writes `## <id>` alone for both, line
   360 holds `(WO-086)` in the assignment's reason and line 377 holds it
   in the collision's). Rows 1 and 2 also fail under the fault that
   titles and cleans the collision's decision alone, and rows 3 and 4
   under the fault that does so for the assignment's alone. Row 5 holds
   at the base (line 311) and fails where a decision is always appended.

2. An update that cannot finish names what is in its way. Supported
   input: `node scripts/launchpad.mjs update --finish` on `main` of a
   fixture checkout. Command: `npm test -- --only launchpad`, cases of
   `scripts/test-launchpad-update.mjs` beside the case whose name opens
   `WO-226 update finish fast-forwards clean main`.

   | Given | Then |
   | --- | --- |
   | one tracked file modified | the message names that file's path |
   | one untracked file | the message names that file's path |
   | either of those | the command exits non-zero and `main` has not moved |
   | a clean checkout | the update finishes as the existing case has it |

   Control: rows 1 and 2 fail at the base (checked:
   `launchpad.mjs:3464-3467` names no path). Rows 3 and 4 hold at the
   base; row 3 fails where the refusal becomes an advisory, and row 4
   where a clean checkout is refused.

3. The follow-ups command's usage says what a request holds. Supported
   input: a call of `npm run plan -- followups` that the command answers
   with its usage, as the existing case at
   `scripts/test-process-debt.mjs:9426` makes one. Command:
   `npm test -- --only process-debt`.

   | Given | Then |
   | --- | --- |
   | the usage | it names `expectedRevision`, `id`, `sourceRevision`, `status`, `reason`, `reopenWhen` and `targets` |
   | the usage | it names `open`, `deferred`, `allocated`, `declined`, `duplicate` and `settled` |
   | a request file that holds those seven fields with a current revision | the command applies it, as today |
   | a request file with an eighth field | the command refuses it, as today |

   Control: rows 1 and 2 fail at the base (checked:
   `refute-plan.mjs:86-87`). Rows 3 and 4 hold at the base
   (`planning-followups.mjs:683-690`) and guard that the usage and the
   validator name the same fields: each fails under the fault that
   changes the validator's list and not the usage's.

**Preflight:** `npm test -- --only release-preparation`,
`npm test -- --only launchpad`, `npm test -- --only process-debt`,
`npm test -- --only plan-refutation`.

**Evidence gate:** under `docs/evidence/WO-316/`: the decisions, with each
message before and after and each control's failing output; the handoff's
complete run, review run and document gate.

**Write-back duty:** `docs/KIT.md`, where it shows the refusal of
`update --finish` and where it gives a follow-up request's form. The
release's Read before upgrading names the three messages.

**Known issues and carry-ins:**

- `scripts/lib/release-preparation.mjs` holds an order number of core's on four lines at the base: two comments (lines 106 and 244) and the two reasons this order changes (lines 360 and 377). What other modules write into an instance's record was not read for order numbers of core's. Reopen: an instance's record holds another.
- WO-288's worktree holds these three changes. Where that order integrates `main` after this one, its text stands only where this order's cases pass, as its direction says of a port.
- A decision writer and a release's publication record are decided and not filed (section 1 of `docs/product/14-how-work-runs.md`). If either is filed, it may replace `appendDecision`, and the title then moves with it.

**Non-goals:** the six notes of WO-288's criterion 40, which are boarded
in the register; any other message of these three commands; what
`update --finish` requires; what the follow-ups command admits.

**Operator-review assumptions:** the three messages change and nothing
they guard does.
