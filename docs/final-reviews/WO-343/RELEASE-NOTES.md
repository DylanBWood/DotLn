## Release overview

This patch is for anyone whose final reviews publish a reviewed branch. A reviewer is now told to publish with the command that the kit's emitted permission rule admits, so a reviewer that follows its instructions no longer starts with a command that no emitted rule admits. The kit also prints that command in the line a passing final review prints and in the route's `awaiting-publish` stop.

Before this release those three texts gave `npm run worktree -- publish`, while the emitted allow list admits only `node scripts/worktree.mjs publish`. On 2026-11-29 two sessions at one order's final review in this repository had the first form declined, and the second form then ran with no prompt. The reviewer's next instruction says that a declined publish is not tried again, so a reviewer following both would make one declined attempt and then hand the publish to the operator.

## Read before upgrading

- A reviewer is now told to publish a reviewed branch with `node scripts/worktree.mjs publish`, the spelling the emitted allow rule admits.
- An instance whose own settings admit the other form, `npm run worktree -- publish`, needs to change nothing. That form still runs the same helper.
- No action is required. No command behaves differently, the emitted `.claude/settings.json` has the same bytes, and no record format changes.
- Text that the kit prints has changed. The `awaiting-publish` stop, which a drive and `resume status` print and which `status --json` carries as `route.stop.next`, and the line a launchpad order's passing final review prints now hold the node spelling. A script of your own that matches the old command in those texts needs the new one.
- A target order's reviewer is printed what it was printed before: the launchpad's script under its absolute path.

## Substantive changes

### The reviewer's instructions

- The reviewer's root, for Claude Code and for Codex, names `node scripts/worktree.mjs publish <id> --title <reviewed-title> --body-file <contained-committed-PR.md>` and calls it the spelling the emitted allow rule admits.
- The instruction on a declined publish is unchanged: the session says what declined it, gives the operator the command and ends its turn. The change removes the decline that the kit's own wording invited. An instance's own settings can still decline the publish.

### What the kit prints

- The line a launchpad order's passing final review prints gives the node spelling.
- The route's `awaiting-publish` stop gives it for a launchpad branch and for a target branch. Both are run in the launchpad checkout, and for a target's publish the kit's hook already granted that spelling alone.

### The guides

- The playbook's two passages on the reviewed branch's publish and the execution guide's passage on the publication mechanism give the node spelling and say why.
- The execution guide and the kit guide say that the emitted rule for `node scripts/worktree.mjs publish` covers an order's reviewed branch as well as a target order's publication.

## Progressive polish

- Ten cases hold the spelling in place. They read the reviewer's and the planner's commands from the emitted role roots and require each to begin with the pattern of exactly one emitted allow rule, and they hold what a target order's reviewer is printed. Four expected strings follow the printed command.
- Two comments in the lifecycle command say which printed texts take which spelling and why.

## Evidence and compatibility

- **Source.** Branch `wo-343` on base `ab3e6caf6a349d0f308bdea3dd672a1d88c7ac90`, reviewed at code identity `8af09107ad4e09c74bb3231c8edfdbef9b4796f8ce74447aeb6e5765d499b1a0`. Release close publishes the tag `v1.13.1` from the merged commit.
- **Versions.** The kit goes from v1.13.0 to v1.13.1. The skeleton package goes from 0.103.0 to 0.103.1, and the console package keeps 0.7.0 and follows the pin. Node stays at `^24.15.0 || ^26.0.0`.
- **Compatibility.** The emitted allow list, the hook's grant and advisory for a target's publish, the publish command and its usage lines are unchanged. This release changes no control-log event and no field of `status --json`. One value changes, the text of the `awaiting-publish` stop.
- **Verification.** [VER-001](../../verifications/WO-343/VER-001.md) passed with no finding. [FINAL-001](FINAL-001.md) passed with no blocking finding and two follow-ups, neither against the change. Integrating `main` took in nothing, and the complete review run passed all 45 required suites at the reviewed identity in 1 h 0 min.
- **Criteria.** All four criteria are met.
- **Known limits.** No case can show a host's permission decision: the cases show that the command the kit writes begins with an emitted rule's pattern, and that the host then runs it with no prompt rests on the publishes this repository has recorded. An instance's own settings can still decline the publish. Codex takes its permissions from its own configuration. A target order's printed publish carries the launchpad's absolute path and an environment prefix, so the host's own permission decides that command, as before.
- **Deeper notes.** [The order](../../work-orders/WO-343-a-reviewer-is-told-to-publish-in-the-spelling-the-host-admits.md), its [decisions](../../evidence/WO-343/decisions.md), its [handoff](../../evidence/WO-343/handoff.md), the [controls](../../evidence/WO-343/controls.md) and the follow-ups left open for planning: [two texts that still give the rule to a target alone](../../evidence/WO-343/decisions.md#wo-343-d008--two-texts-outside-this-orders-fence-still-give-the-node-spelled-worktree-publish-to-the-target-alone), [one builder for the publish command](../../evidence/WO-343/decisions.md#wo-343-d009--one-builder-and-one-spelling-for-the-publish-command-are-left-to-planning) and [the review's dispositions](../../evidence/WO-343/decisions.md#wo-343-d014--the-final-review-disposes-the-three-follow-up-rows-this-order-opened-and-leaves-the-rows-it-only-matched).
