# Give a reviewer the publish command the emitted allow rule admits

A reviewer who follows its instructions now publishes a reviewed branch with `node scripts/worktree.mjs publish`, the spelling that the emitted allow rule `Bash(node scripts/worktree.mjs publish *)` admits. Until this change the reviewer's root, the line a passing final review prints and the route's `awaiting-publish` stop all gave `npm run worktree -- publish`, which no emitted rule admits and which the kit's own hook tells a session to replace for a target's publish.

The cost of the old text is on record. On 2026-11-29 the host declined the npm form in two sessions at one order's final review, and the direct form then ran with no prompt ([WO-297's decision](../../evidence/WO-297/decisions.md#wo-297-d012--critical-errors-the-reviewed-branchs-publish-was-run-in-a-spelling-the-projects-allow-rule-does-not-cover-and-the-denial-was-repeated-and-reported-where-its-cause-could-be-read)). The root's next sentence says that a declined publish is not tried again in any form. Read together, the two sentences told a reviewer to make one declined attempt and then hand the publish to the operator.

## What changes

- **The reviewer's root, on both hosts.** One sentence names `node scripts/worktree.mjs publish <id> --title <reviewed-title> --body-file <contained-committed-PR.md>` and calls it the spelling the emitted allow rule admits, as the planner's root says of its own publish. The sentence on a declined publish stands as it was.
- **What the kit prints for the launchpad checkout.** The line a launchpad order's passing final review prints, and the `awaiting-publish` stop for a launchpad branch and for a target branch, give the node spelling. The words after the command are unchanged.
- **What a target order's reviewer is printed stays the same.** That reviewer works in the target worktree and is printed the launchpad's script under its absolute path. The two source lines behind it keep the npm form, because the function that supplies the absolute path reads that form. Written there, the node spelling would be left as a relative path, which a target session reads against the target worktree.
- **The guides.** The playbook's two passages and the execution guide's passage on the publication mechanism give the node spelling. The execution guide and the kit guide now say that the worktree rule covers an order's reviewed branch as well as a target's publication.
- **What does not change.** The emitted allow list, the hook's grant and advisory for a target's publish, and the publish command with its usage lines. `npm run worktree -- publish` still runs the same helper.

The kit goes to v1.13.1 and the skeleton package to 0.103.1, a patch for one sentence of role text.

## Validation

- Ten new cases read the commands from what the kit emits and prints. Six hold criterion 1: the reviewer's root on each host names the node command, none of the fourteen role roots names the npm form, the reviewer's and the planner's commands each begin with the shell pattern of exactly one emitted allow rule, and the sentence on a declined publish stands once. Four hold what a target order's reviewer is printed. Four expected strings follow the printed command.
- Before any source changed, the executor ran every row alone. Each row the change must turn green failed at the base, and each row that already held there failed under a planted fault. [Controls](../../evidence/WO-343/controls.md)
- The complete review run passed all 45 required suites at the reviewed code identity in 1 h 0 min, and the document gate passes on the reviewed tree.
- [The verification](../../verifications/WO-343/VER-001.md) passed with no finding. [The final review](FINAL-001.md) passed with no blocking finding. Integrating `main` took in nothing.

## Limits

- No case can show a host's permission decision. The cases show that the command the kit writes begins with an emitted rule's pattern. That the host then runs it with no prompt rests on the publishes this repository has recorded.
- An instance's own settings can still decline the publish. The root's next sentence then has the session give the operator the command and end its turn.
- Codex takes its permissions from its own configuration, and what it does with this command is the host's.
- A target order's printed publish carries the launchpad's absolute path and an environment prefix, where the emitted rules name the relative spelling. The host's own permission decides that command, before and after this change.

## Follow-ups

Four rows are open for planning, none against this change. Two texts outside this order's fence still give the worktree rule to a target's publish alone: the source comment on the allow list and the hook's advisory for a helper hidden by shell syntax ([D008](../../evidence/WO-343/decisions.md#wo-343-d008--two-texts-outside-this-orders-fence-still-give-the-node-spelled-worktree-publish-to-the-target-alone)). The publish command is now written by hand in two places, and one builder is left for planning to weigh ([D009](../../evidence/WO-343/decisions.md#wo-343-d009--one-builder-and-one-spelling-for-the-publish-command-are-left-to-planning)). The order's elapsed time per code byte crossed the figure the planning judgments named, which the next pass reads ([D015](../../evidence/WO-343/decisions.md#wo-343-d015--the-planning-judgments-cost-condition-for-this-order-occurred-575-ms-of-elapsed-time-for-each-code-byte-against-483)). The final review was again refused a write into the scratchpad the host printed ([D013](../../evidence/WO-343/decisions.md#wo-343-d013--the-final-review-was-refused-a-write-into-the-scratchpad-the-host-printed-on-claude-code-21340)).

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-09T15:38:17.608Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-343/executor | 2 h 59 min | 59,548,061 | unknown | 553 | 614 | 0 | 0 |
| WO-343/verifier | 0 h 17 min | 12,861,729 | unknown | unknown | 93 | 0 | 0 |
| WO-343/reviewer | 0 h 36 min | 33,332,192 | unknown | 152 | 179 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-343.

Against WO-290, the previous closed order: wall clock 12 h 28 min less; tokens 370,802,837 fewer; USD unknown; commands 1,369 fewer; steps 1,671 fewer; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
