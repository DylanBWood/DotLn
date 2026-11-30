# Operator reference

What the operator types to run DotLn, and what happens next. Every session
follows the [execution guide](07-execution-guide.md), which is the contract
each role reads; this page is the operator's side of it, and each section links
the guide's section that binds the session.

## Dispatching a phase

A whole message of the form `resume: <intent>` dispatches the role that the
order's canonical phase selects; the session reads the order and the durable
control state itself, so the phrase needs nothing else.

| Operator says          | What runs                                                                                                                                 |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `resume: next`         | The executor implements the selected order, or reports the next in-flight order when it is closed.                                          |
| `resume: fix`          | The executor repairs the named failure of a verification or final review.                                                                    |
| `resume: verify`       | The verifier judges the candidate independently and files its report.                                                                      |
| `resume: final review` | The reviewer integrates main, judges the whole order and, on a pass, publishes the reviewed branch and opens its pull request.              |
| `resume: release close`| In the main checkout after the merge reaches your main (`git pull --ff-only` first): the close publishes the tag and Release and refreshes the declared starter. Typed before the pull, it waits as a pending dispatch that the close's own fast-forward records ([decision](../evidence/WO-258/decisions.md#wo-258-d007)). |
| `resume: status`, `resume: times` | A read-only report of canonical status or of the phase times.                                                                   |

The contract each phrase dispatches is in the guide's
[§Operator resume phrases](07-execution-guide.md#operator-resume-phrases--how-you-get-dispatched).
You review and merge each pull request yourself; no role merges.

## Driving an order

Type `drive: WO-NNN` in the checkout on `main`, or in the primary checkout
when no checkout holds `main`. The drive runs each lifecycle phase in a
fresh pinned worker. It carries the authority of the
phrases it dispatches, including final-review publication and the release close
after your merge, and never merges.

A drive stops for publication, the operator merge, an operator finding, an operator's
recorded direction (a waiver, retraction, reopened handoff, override record or
withdrawal; a defect record or a bound acceptance does not stop it) or typed
correction, analysis or override, refused dispatch, a recorded judgment hold,
a pending repair at the judgment ceiling, two ended incomplete attempts in one phase, or an
exhausted budget. A stop's facts describe the log the drive last saw, so a
transition recorded since, by hand or otherwise, clears a stale refusal or incomplete
count; a repair bound limits only the repairs still to come. Type the same phrase to
re-enter. A phase that can proceed receives its same briefing in a fresh session.

The failed-judgment ceiling starts at three per activation and counts both
verification and final review. A held order's status prints the owner's release
command. An advisory stop also names an attended repair and the stop setting.
[When an order keeps failing](../KIT.md#when-an-order-keeps-failing).

At `awaiting-publish`, run the publish command named for each reviewed branch.
Enter the same drive phrase after publication.
[Publication handoff](../KIT.md#when-a-routed-run-stops).

Release close requires the launchpad merge and, for a target, the reviewed
change in its registered base branch on the remote, as close itself judges it:
the branch itself, one commit of the same patch (a squash) or its commits
replayed (a rebase). Where a target's change landed under an edited patch the
drive stops for the merge and its stop names the attended close with
`--merged-as <commit>`
([decision](../evidence/WO-276/decisions.md#wo-276-d087--part-m-as-built-a-target-order-closes-when-its-base-holds-the-reviewed-change-by-ancestry-a-squash-or-a-rebase-or-under-a-commit-named-for-it-the-instance-lists-its-authors-and-the-drive-settles-a-targets-own-release)).
Status reads local refs; a drive of a closed order fetches both bases first, because a
hosted merge reaches neither clone by itself and a failed fetch reads as not yet merged. A merge also needs the order's passing final review in its own control record on the base, as close asks of that base, since a branch with no commits of its own is trivially an ancestor. A target merge counts once its change has reached the remote base, and the drive also requires the branch to have left its recorded base; in a partial clone status asks only whether the branch is in the base's history, since comparing patches there could fetch their blobs: its stop says nothing was compared and names the attended close, which judges it. A target that declares a release policy is released once its close records the target's own release published or current with the cleanup clean and the target removed. What a real attempt of the close recorded stands when a later attempt, a dry run among them, rewrites the record: a branch it deleted is never a merge to wait for.
A close the host declines is not retried. The drive stops at `awaiting-close`
and names the next step: type `resume: release close` in the launchpad's main
checkout for the order or, after a Codex decline, re-enter with `--host claude`,
the one admitted host change, for that activation's release close only; the
driver refuses any other phase under it, a later activation drives on the host
recorded before it, and a decline is carried only while it is the order's
current fact. The drive record keeps the declined item in the enumerated
vocabulary with the reason the host printed, its URLs, paths and queries masked,
or that it printed none, and a declined or failed phase's raw stream, stderr and
Codex session rollouts stay
beside the record in ignored storage; the live fixture moves them to
`docs/control/local/live-drive-reports/` before removing its trees
([WO-247-D003](../evidence/WO-247/decisions.md#wo-247-d003--what-a-declined-phase-retains-and-where)).

## Session commands

These prefixes join `resume:`, `planning:` and `ideation:` and create no
lifecycle event ([WO-043](../evidence/WO-043/decisions.md)):

| Operator says                   | Meaning                                                                                                                                                                                                                                                                                                                   |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scope expand: <addition>`      | Authorize the stated addition to the current task. Preserve existing work and obligations, record the bounded scope expansion and its evidence/review duties, and continue under the existing effect boundaries. The prefix alone does not authorize publication, destructive effects or unrelated work.                  |
| `conversation only: <question>` | Answer a side question briefly while continuing the active work order. The question changes no scope, phase or obligation, opens no ideation capture, and requires no repeat `resume:` instruction. Tools and changes already authorized by the work order continue. Only an explicit pause or stop interrupts that work. |
| `quality pass: <target>`        | Improve the named documents, list, folder, described set or passage in the current session under §Discipline's usefulness and passage rules, then continue the active task. It authorizes only those document edits and changes no phase, gate or record protection.                                                      |

## Recovery controls

Begin a message with `analysis:` to pause the work for diagnosis or direction,
or with `operator override:` to suspend DotLn's gates for a recovery you
authorize; the same prefix followed by `off` ends either. Both are admitted
whatever state the repository or harness is in, and host permissions still
apply. Under Codex, `node scripts/operator-control.mjs
analysis|override|off|status` does the same without a build. The guide's
[§Operator recovery controls](07-execution-guide.md#operator-recovery-controls)
is what each role does under them.

## Planning and ideation

`planning:` on clean main opens a planning pass: `npm run plan -- start <slug>`
creates the planning branch and the pass document under `docs/planning/passes/`,
prints the failures, conditions, documents report and follow-up feed, and the
pass ends with a refutation receipt and its `:memo:` pull request, which you
merge. `planning: refute` and `planning: refute full` run the refuter;
`planning: entropy reducer` consumes or runs an Entropy Reducer review.
`ideation:` captures and synthesizes ideas into the ledger. The routes are in
the guide's [§Operator-opened planning pass](07-execution-guide.md#operator-opened-planning-pass)
and [§Operator-opened ideation mode](07-execution-guide.md#operator-opened-ideation-mode);
the [planning README](../planning/README.md) names what a pass reads.

## Releases

Each order's final review publishes its reviewed branch and opens the pull
request; after you merge it, update your main checkout (`git pull --ff-only`),
then `resume: release close` there publishes the order's tag and Release. The release route and its classification
are in the guide's
[§Workflow closeout and releases](07-execution-guide.md#workflow-closeout-and-releases).
