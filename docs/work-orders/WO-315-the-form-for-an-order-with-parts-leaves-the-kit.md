# WO-315 — The form for an order with parts leaves the kit (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor high; verifier high; reviewer high.
**Track:** machinery
**Review ladder:** paired
**Release classification:** minor. The review helper no longer takes
`--part`, the executor's root no longer carries the sentence on an order
whose plan is divided into parts, and product 07's section "The queue
form" and the kit guide's line on a part's ladder are removed. No order
filed after the pass of 2026-11-25 has parts, and this order removes what
served them. A closed order's records are untouched. Assigned at
activation under the standing opt-out default.
**Cost:** Removal line: deletes the option and its checks in
`scripts/lib/review-worker.mjs` (the review usage at line 71 and the
record usage at line 2310, which both name it, the option at 90,
the validation at 120 to 135, the field at 546, the two brief sentences at
758 and 759, the refusal at 833), the cases that pin them
(`scripts/test-review-worker.mjs:2401-2450`), one sentence of 479 bytes in
the executor's root (`packages/skeleton/src/loadouts/contributor.ts:368`),
one section of 6,176 bytes in product 07 (lines 2674 to 2774) with its
line 4262, and one bullet of the kit guide (`docs/KIT.md:2502`). Adds two
cases. Adds no command, no record type and no stop.
`contributor.ts` is a registered evidence source: the editions
it stales are re-minted with `npm run sync`. One complete review run at
handoff.
**Nomination provenance:** the room the operator convened. The form let
several queued orders land as the parts of one; WO-276, WO-287 and WO-288
used it, and WO-288, its third use, held six parts and 41 criteria and
took fifteen verifications. The pass of 2026-11-25 removed the rule that
offered it. This order removes its machinery.
**Depends on:** none.
**Recommended placement:** on its trigger, and then at the next free
slot. The trigger is WO-288 closed or withdrawn. An order held in the
sequence is neither: while WO-288 is open it may still be given its
attempt, and its direction keeps its parts.

**Objective:** The kit carries no instruction, option or guide text for a
form of order that no order uses.

**Observed gap (dated 2026-11-28 at `main` `77b5fc11e`, v1.4.0):**

- The review helper takes `--part <letter>` or a range and writes a brief
  that says "This launch reviews Part C of an order whose execution plan
  is divided into parts" (`scripts/lib/review-worker.mjs:90`, `:120-135`,
  `:758-759`). Cases pin it (`scripts/test-review-worker.mjs:2401-2450`).
  The helper has two commands and two usages, and both name the option:
  `review` (`REVIEW_USAGE`, line 71) and `record` (`RECORD_USAGE`, line
  2310). Both read their arguments through one parser, which refuses with
  the usage of the command that called it (lines 74 and 2559 to 2562).
- The executor's root carries one sentence of 479 bytes that opens "For an
  order whose execution plan is divided into parts"
  (`contributor.ts:368`). The verifier's and the reviewer's roots do not.
- Product 07 holds the section "The queue form" (lines 2674 to 2774) and
  names `--part` at line 4262. The kit guide has a bullet on a part's
  ladder (`docs/KIT.md:2502`).
- One open order has parts, WO-288. WO-300 rewrites the review helper
  before this order's trigger can fire, so the lines above will have
  moved; step 1 finds them again.

**Design (scope discipline):**

- **The option leaves.** A review launched with `--part` is refused with
  the review usage, and no file of the helper names the option any
  longer, in whichever form WO-300 left the record command. The brief has
  one form.
- **The sentence leaves.** The executor's root loses it, and no root
  gains one.
- **The guide text leaves.** Product 07's section and its line, and the
  kit guide's bullet, are removed in the write-backs.
- **A closed order keeps its records.** Reports and decisions of WO-276,
  WO-287 and WO-288 that speak of parts are records and are not edited.
- **What returns this order, and what is read again.** These are the rules of section 3, What ends an order, of `docs/product/14-how-work-runs.md`. The order carries them in its own text until the verifier's and the reviewer's instructions say the same (WO-319). A criterion is met when its named evidence holds at the tree's identity and no ground below applies. The order returns to repair on:
  - a scenario below or a required suite failing at that identity, reproduced alone where possible and under the recorded concurrency and limits where the failure depends on them;
  - a kept reproduction of an earlier blocking finding that still shows its violation;
  - on supported input, in what this order adds or alters, a counterexample to an invariant a criterion states, a wrong result accepted or a record lost or misfiled;
  - a regression against `main` on supported input;
  - a breach of the clean-room floor or of an authority or credential boundary.

  Supported input is what a kit writer produces or a documented command's contract admits, and a faithful fixture of either counts whoever typed it. A refusal that names its remedy returns nothing where the contract permits that refusal. A check that could not run neither passes nor returns, and counts as no failed judgment. Anything else is recorded as a follow-up with what reopens it.

  The first verification attacks the whole change. After a repair, the verifier reproduces the blockers, judges again what the repair reaches and widens its read where that reach is uncertain. The final review judges the integration, the release surfaces and what the verification named as unread. Every new code identity still gets the full product gate.

Rejected:

- _Removing the form while WO-288 is open._ Its direction governs its
  remaining dispatches and its worktree keeps its own roots, but an
  integration would then delete text its own cases pin.
- _Keeping the option for a later use._ A planner who needs it files the
  order that restores it, with the evidence that the form paid.

**Execution plan (the executor follows these steps in order; the base is
the commit this order starts from):** A step's check is one case run under
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`.

1. The controls, before any source changes. Record the event that fired
   the trigger. Find the sites of the Observed gap at the commit the order
   starts from and record their lines. Write the cases of criteria 1 and
   2 and run each alone; each fails there. A row that passes goes back to
   planning with its output, and the order stops. The cases at
   `scripts/test-review-worker.mjs:2401-2450`, as they stand then, are
   deleted with the code.
2. The review helper: the option, its checks, the brief's two sentences
   and the option's name wherever a file of the helper still holds it.
3. `contributor.ts`: the sentence.
4. `node scripts/harness.mjs emit`, `npm run sync`, `npm run meta`, and
   the rule table's rebuild where the sentence is a row of it.
5. Write-backs, then the handoff sequence of §Discipline.

**Deliverables:** the helper without the option; the executor's root
without the sentence; the two cases; the write-backs.

**Acceptance criteria (all required)**

1. The review helper has no option for a part. Rows 1 and 2 judge the
   `review` command, where a part is selected. Row 3 judges the helper
   whole and names no form of the `record` command: WO-300 replaces that
   command's form with `record --request <id> --from <slot>` and refuses
   a call in the form `main` has, before this order can start. Command:
   `npm test -- --only plan-refutation`, cases of
   `scripts/test-review-worker.mjs`.

   | Given | Then |
   | --- | --- |
   | a review of a fixture order launched with `--part C` | the helper refuses it with the review usage |
   | the review usage, `REVIEW_USAGE` | it does not hold `--part` |
   | the files under `scripts/` that are not test files | none holds `--part` |

   Control: the three rows fail at the base. Rows 1 and 2 were checked on
   `main`: `review-worker.mjs:90` admits the option, line 71 names it in
   the review usage, and the case at `test-review-worker.mjs:2403` builds
   a brief with it. WO-300 as filed keeps the selection of a part at
   `review` (its section "Public routes and authority", the first item),
   so both still fail at the commit this order starts from. Row 3 fails on
   `main`, where `scripts/lib/review-worker.mjs` holds the option on six
   lines (71, 90, 125, 130, 833 and 2310) and no other file under
   `scripts/` but the test file holds it, and it fails after WO-300 for
   as long as row 2 does. Row 3 also fails under a fault that rows 1 and
   2 pass: the option taken out of the parser and the review usage, and
   its name left in any other text of the helper.

2. No root tells a role about parts. Command:
   `npm test -- --only skeleton`, a case of
   `packages/skeleton/test/executor-supports.test.ts`.

   | Given | Then |
   | --- | --- |
   | the emitted `dotln-executor` root under each host | it does not hold `divided into parts` |

   Control: the row fails at the base (checked: the root holds the phrase
   once, by a count of 2026-11-28).

**Preflight:** `npm test -- --only plan-refutation`,
`npm test -- --only skeleton`, `npm test -- --only harness-fixtures`.

**Evidence gate:** under `docs/evidence/WO-315/`: the event that fired the
trigger; the decisions, with the lines removed and the executor root's
bytes before and after; the handoff's complete run, review run and
document gate.

**Write-back duty:** `docs/product/07-execution-guide.md`, the section
"The queue form" and line 4262 removed, and its copy of the review usage
loses the option; `docs/KIT.md`, the bullet at line 2502 and the row for
`--part` in its options table (line 2406) removed. The release's Read before upgrading says that `--part` is
gone and that no order has parts.

**Known issues and carry-ins:**

- An instance may hold an order with parts of its own. Reopen: an instance reports one, and the option is then kept for it behind its own election.
- If WO-288 passes, its release carries its own roots and this order then removes the sentence from them too. If it is withdrawn, nothing of it reaches `main`.

**Non-goals:** any closed order's records; the review ladder's size; the
paired form; WO-300's record.

**Operator-review assumptions:** no order is filed with parts from the
pass of 2026-11-25 on, and this order runs only once WO-288 is closed or
withdrawn.
