# WO-360 — A withdrawal reaches the queue, and the kit retires its worktree with the work kept (version assigned at activation)

**Model:** any capable model. State the model and effort actually run
(07-execution-guide.md §Model-specific notes).
**Effort:** executor xhigh; verifier xhigh; reviewer high.
**Track:** machinery
**Review ladder:** paired
**Release classification:** minor. `worktree finish` takes an order that
`main` records as withdrawn, and `worktree start` runs it for each such
worktree before it opens its own. A phase dispatched in one reads the
withdrawal and records nothing. A worktree that cannot be retired stays, is
named and stops no other order. The classification is assigned at activation
under the standing opt-out default.
**Judged base:** `ba2a2e7af`.
**Cost:** Adds an estimated 110 to 160 production lines in
`scripts/worktree.mjs`, `scripts/resume.mjs` and `scripts/refute-plan.mjs`,
and thirteen cases. It removes a folder that no command of the kit can
remove and that no session may remove by hand: 7.3 GB for the two orders
withdrawn after they had started.
**Nomination provenance:** The operator's questions of 2026-12-21 on why
WO-288 was still listed, why a withdrawn order should cost a step and when
that gap closes (ignored captures SHA-256
`c01a634f44450a310c52ce34a45c6594119137626e7e3d964be1957d745d1317` and
`8e1a798d2d82f13bbe2a44118572236fa110fe0d5fcdf6571dc963a146410767`). A Codex
planner drafted it in that pass's trial, and this text is cut from the draft
([the trial](../planning/passes/the-line-serves-the-focus-2026-12-21.md#codex-as-a-planner)).
**Depends on:** none.
**Recommended placement:** sixth, after WO-348. The kit lost an act of the
operator's, once, and a plan now carries that act.
**Architecture:** [How work runs](../product/14-how-work-runs.md#4-how-the-queue-runs),
section 4, what is the owner's alone;
[Owned cleanup and retention](../KIT.md#owned-cleanup-and-retention).

**Objective:** The operator withdraws an order that had started, by a word to
a session or by merging a plan, and does nothing more. The next planning pass
records it in the queue if `main` lacks it. At the next start the worktree is
gone, its files are at a checkpoint, and its intake and journals are where a
close keeps them.

**Observed gap (dated 2026-12-21 at `main` `ba2a2e7af`, v1.18.0):**

- **A withdrawal in a worktree never reaches `main`.** On 2026-12-13 the
  operator ran the command a planning pass had printed, and the session
  recorded WO-288's withdrawal at 2026-12-14T00:41Z. The event stands in
  that worktree's log alone. The order stood in the list for eight more
  days, and a planning session then told the operator that no session had
  withdrawn it.
- **A withdrawal on `main` never reaches the worktree.** A phase reads its
  own checkout's log (`scripts/resume.mjs:2195`). In a scratch clone whose
  `main` holds WO-355's withdrawal, `resume -- status` in the order's
  worktree printed `Phase: ready-to-verify` and `Legal next actions:
  verify`. A drive asks that checkout's script
  (`scripts/lib/drive-session.mjs:69-99`).
- **`worktree finish` refuses such a worktree three times**: its files are
  uncommitted (`scripts/worktree.mjs:2092`), the phase in its commit is not
  closed (`:2113-2115`), and its branch is not merged (`:2150-2153`). In the
  same clone it stopped at the first.
- **Nothing needs to be lost.** `createCheckpoint` writes every tracked and
  untracked file to a recovery ref and leaves ignored files out
  (`scripts/lib/checkpoint.mjs:133-164`). For a closed order `finish`
  already moves intake and session journals into `main`'s checkout
  (`scripts/worktree.mjs:2188-2215`).
- **Two orders have been withdrawn after they started**, WO-288 and WO-355.
  Their worktrees hold 7.3 GB, 27 intake entries and their journals.

**Design (scope discipline):**

- **`main` decides.** In an order's worktree, `status` and each phase
  command read the order's segment at `refs/heads/main` beside their own.
  Where it holds a withdrawal and no later activation, the phase is
  `withdrawn`, and the commands refuse as they do today for that phase.
- **`worktree finish` takes a withdrawn order.** Where `main`'s committed
  state says withdrawn, it takes a checkpoint first, compares that tree with
  the worktree's under the writer lock, then does what a close does: it moves
  intake and journals and removes the worktree and its branch. The
  checkpoint's parent is the branch's tip, so no commit is lost. A live
  writer, an active gate run or a tree that changed in between leaves
  everything in place.
- **The next start runs it.** `worktree start` finishes each worktree whose
  order `main` shows withdrawn, before it opens its own. One that is refused
  is named with its reason, and the start goes on.
- **The next planning pass is told.** `plan start` names each order whose
  worktree records a withdrawal that `main` lacks, with the disposition and
  the reason, so that the pass records it in its plan.
- **What is kept is what a close keeps**, for as long as a close keeps it.
  Where a file was staged and then changed again, the checkpoint holds its
  last bytes. The staged version is not kept.
- **Alternatives not taken.**
  - _A withdrawal that writes to `main`'s checkout from a worktree._ It
    differs on who changes the queue: a merge does. Reopen: a planning pass
    is recorded leaving out a withdrawal it was told of.
  - _A store that keeps the staged versions and the journals without
    expiry._ The first draft had it, at an estimated 450 lines of code and as
    many of tests. It differs on what a dropped order is worth. Reopen: work is wanted from a retired order that
    its checkpoint does not hold.
  - _No order._ A Codex planner that was asked whether to file chose this:
    the worktrees ask no act of the operator. It did not weigh the
    withdrawal that was lost.
- The grounds for returning this order and the scope of re-verification
  are in [How work runs §3](../product/14-how-work-runs.md#3-what-ends-an-order).

**Execution plan:**

1. Record the activation-base commit in the first decision. Before any
   source changes, run criterion 1's row 1, criterion 2's row 1 and
   criterion 3's row 1 at that base and keep the outputs. If a control fails
   to show its named failure, record the output in a decision and in the
   standing file, end the dispatch without a handoff and return the order
   for amendment.
2. `scripts/resume.mjs:2195` and `:2249`: the order's segment at
   `refs/heads/main`, read with the local one. Check: criterion 1.
3. `scripts/worktree.mjs:2083-2225`: `finish` for a withdrawn order. Check:
   criterion 2.
4. `scripts/worktree.mjs:1605`: the same step before a start opens its own
   worktree. `scripts/refute-plan.mjs:540`: the withdrawals `main` lacks,
   beside the other startup steps. Check: criterion 3.
5. Write-backs, then the Evidence gate.

**Acceptance criteria (all required)**

1. A session in a withdrawn order's worktree reads the withdrawal. Supported
   input: a fixture order started in a worktree and handed off there, whose
   withdrawal the kit's own command recorded on `main` or on another branch.
   Command: `npm test -- --only resume`, cases of
   `scripts/test-off-ramps.mjs`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `resume -- status --json` in that worktree, the withdrawal committed on `main` | its phase is `withdrawn` |
   | `resume -- verify` there | the worktree's log gains no event |
   | the same status, the withdrawal committed on a planning branch alone | its phase is `ready-to-verify` |
   | the same status, the order activated again on `main` after the withdrawal, on a changed revision | its phase is `ready-to-verify` |

   Control: rows 1 and 2 fail at the base (row 1 run by the pass at
   `ba2a2e7af` in a scratch clone: the phase was `ready-to-verify`). Rows 3
   and 4 hold at the base. Row 3 fails under the planted fault that reads
   every branch, and row 4 under the one that ignores a later activation.

2. `worktree finish` retires a withdrawn order's worktree and keeps its
   work. Supported input: the same order, with a tracked edit, an untracked
   file, an ignored intake file and a session journal in its worktree.
   Command: `npm test -- --only worktree`, cases of
   `scripts/test-worktree.sh`.

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `worktree finish` for the order, run from `main` | the worktree's directory is gone |
   | the same run | the order's newest checkpoint holds the tracked edit and the untracked file, byte for byte |
   | the same run | `main`'s intake holds the intake file, byte for byte |
   | the same run | the order's retained lane holds the journal, byte for byte |
   | the same command while a live writer holds the worktree | the directory stands with every file unchanged |
   | the same command for an order that `main` shows neither closed nor withdrawn | the directory stands with every file unchanged |

   Control: rows 1 to 4 fail at the base, where the command refuses the
   worktree (run by the pass at `ba2a2e7af` in a scratch clone: `Close
   blocker class: not-clean`). Rows 5 and 6 hold at the base. Row 5 fails
   under the planted fault that skips the writer check, and row 6 under the
   one that takes a clean checkpoint as leave to remove.

3. The kit does both without being asked. Supported input: the fixture's
   clean `main` with a withdrawn order's worktree beside it. Commands:
   `npm test -- --only worktree` (rows 1 and 2) and
   `npm test -- --only plan-refutation` (row 3, cases of
   `scripts/test-plan-refutation.mjs`).

   | Given (one input) | Then (one observable) |
   | --- | --- |
   | `worktree start` for another order | the withdrawn order's directory is gone |
   | the same start while a live writer holds the withdrawn order's worktree | the other order's worktree exists |
   | `plan start`, with a withdrawal in a worktree's log that `main` lacks | the output names that order and its disposition |

   Control: rows 1 and 3 fail at the base, where neither command looks at
   another order's worktree. Row 2 holds at the base and fails under the
   planted fault that ends the start on a refused retirement.

4. Write-backs land in the affected product documents and in
   `docs/evidence/WO-360/decisions.md`; the decisions index is refreshed.

5. `npm test`, `npm test -- --review` and `npm run test:docs` are green,
   and `git diff --check` is clean.

**Preflight:** `npm test -- --only worktree`, `npm test -- --only resume`,
`npm test -- --only plan-refutation`, `npm test -- --only release`,
`npm test -- --only launchpad`.

**Evidence gate:** under `docs/evidence/WO-360/`: the decisions, with each
control's failing output; the handoff's complete run, review run and document
gate.

**Write-back duty:** `docs/product/07-execution-guide.md`, its passage on
`withdraw` and the sentence of _Operator-opened planning pass_ that keeps
phases out of a withdrawn order's worktree; `docs/KIT.md`, where it says what
a close removes and what a start does.

**Known issues and carry-ins:** The change reaches `main`'s checkout, and
each worktree runs the scripts it was opened with, so WO-288's and WO-355's
keep reading as open until the first `worktree start` after this release
retires them. The order takes register row FUP-14da4612c6a95a79, candidate 9 in
[the map](../planning/work-order-map.md). The cases use fixture repositories;
no case touches the two real worktrees.

**Non-goals:** A registered target's worktree pair, which keeps its own
route; how long a close keeps journals; the withdrawal command's form and its
captured words; ending a session that is at work in a withdrawn order.
