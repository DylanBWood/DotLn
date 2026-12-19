## Release overview

**Before:** The kit printed a publish with blanks for its title, body and branch; sessions added to 30 of 56 recorded publishes, and after the host denied one such publish its session waited 24 min.

**Now:** Each publish is one printed command with no blanks, its title read from its body's opening heading, and for one with only output handling added the hook hands Claude Code the bare command to run.

**For example:** In a Claude Code 2.1.353 session on a disposable starter, `node scripts/refute-plan.mjs publish 2>&1 | tail -20` ran as `node scripts/refute-plan.mjs publish` and the turn went on.

## Read before upgrading

- An order's publish is `node scripts/worktree.mjs publish WO-NNN`, and every title is its body's opening `# ` heading. Put `PR.md` beside the final review, `TARGET-PR.md` there for a target and `draft-body.md` in its evidence for a draft.
- A planning pass and a starter update publish with no flags, and the flagged forms of every publish still run. Write `docs/control/local/plan/pr-body.md` for a pass and `update-body.md` beside it for an update.
- The hook's answer for an altered publish needs the harness emitted again, and auto mode can still decline the command. Run `node scripts/harness.mjs emit`, and with `autoMode.classifyAllShell` set, write what the host did in `FOR-CORE.md`.

## Substantive changes

- **An order's publish:** `node scripts/worktree.mjs publish WO-NNN` reads the order's record and its publication log and sends what is next: a target's draft, its reviewed change or the order's records.
- **A target's branch:** A target publish with no `--branch` keeps the branch its draft is recorded on, and otherwise derives one from the title's gitmoji and the order file's name, such as `feat/scene-courses`.
- **A planning pass and a starter update:** `node scripts/refute-plan.mjs publish` and `node scripts/launchpad.mjs update --publish` read title and body from `docs/control/local/plan/`, and a pass with no body there is refused by that path.
- **The printed next step:** A passing final review, a drive's stop before a publish and a refusal over a review word each print the finished command on its own line, with the launchpad's absolute script in a target's checkout.
- **Claude's permissions hook:** For a publish or a dispatched release close with only a redirect, a pipe to a printer or a `cd` to its own root added, it answers `allow` with the bare command and names what it removed.
- **What the hook leaves as written:** A publish with other work beside it, of another order, after a failed review or after a typed correction gets no changed command, and the host judges the call as the session wrote it.
- **The reviewer's and the planner's texts:** Each names its finished command and holds one sentence for a publish that the host declines: say so in the host's words, give the operator the command and go on with every other step.
- **The guide and the execution guide:** Each shows every publish as its finished command and says where its body stands, and `docs/KIT.md` lists which forms of the command the hook runs.

## Progressive polish

- A publish whose branch and pull request are already on the remote answers `Already published` and the request's address.
- A usage refusal of a flagged publish ends with the finished command on a line of its own.
- A title whose gitmoji stands for no branch kind gives a `chore/` branch.
- The guide's steps for taking a release end with the bare `node scripts/launchpad.mjs update --publish`.
- An emitted harness pins `packages/compiler/dist/src/publish-helpers.mjs` among its runtime files.

## Evidence and compatibility

- Versions: v1.17.0 is a minor release after v1.16.0, with `@dotln/compiler` 0.49.0, `@dotln/skeleton` 0.107.0 and harness host 0.47.0, and the flagged form of every publish still runs.
- Order: [WO-353](../../work-orders/WO-353-a-publish-is-one-command-the-kit-finishes-and-an-altered-one-runs-as-the-kit-wrote-it.md), verified in [VER-001](../../verifications/WO-353/VER-001.md) and reviewed in [FINAL-001](FINAL-001.md).
- Gate run: the complete review run recorded at 2026-12-19 05:12 UTC passed at code identity `7604d3d795de`, the identity that VER-001 and FINAL-001 judge.
- Failed judgments: none. VER-001 and FINAL-001 each judge the 8 criteria met, and no criterion is waived.
- Recorded session: [1 session](../../evidence/WO-353/host-session.md) on Claude Code 2.1.353 with `claude-opus-5-5` at `xhigh`, in default permission mode, ran the returned command, and a recording forge received 1 push and 1 pull request.
- Hook answers: [final-review-hook-answers.mjs](../../evidence/WO-353/final-review-hook-answers.mjs) gets the stated answer in 81 of 81 rows, and [altered-publication-advice.mjs](../../evidence/WO-353/altered-publication-advice.mjs) passes its 3 controls and shows the 3 cases of the 2 open follow-ups.
- Compatibility: the hook's answer needs Claude Code, and a second PreToolUse hook of an owner's own sees the command as the session wrote it. Codex and Copilot CLI sessions run the same finished commands.
- Not checked: auto mode and `autoMode.classifyAllShell`. The host could decline the returned command, or judge it again and ask.
- Not checked: Copilot CLI's handling of a hook's `updatedInput`. A Copilot session could run an altered publish as written, with no advice.
- Not checked: a live Claude Code session at this code identity beyond the 1 on record. A later host could apply `updatedInput` in another way.
- Not checked: the order's count of 30 altered publishes in 56. It rests on this machine's transcripts, and a recount could differ.
- Not checked: 11 of the 12 emitted hooks, the manifest and the console pages, line by line. A generated file could hold a line that its check does not compare.
