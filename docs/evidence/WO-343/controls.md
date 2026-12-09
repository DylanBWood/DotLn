# WO-343 controls: each row run alone before any source changed

Run on 2026-12-09 (UTC) in the order's worktree at `ab3e6caf6`, by the executor, as step 1 of the execution plan. "Base" is the tree with the cases and the four expected strings written and no source line changed: `packages/`, `scripts/lib/drive-route.mjs` and `scripts/resume.mjs` had no difference from that commit. Each row ran alone under `node scripts/harness.mjs bounded --`. A planted fault was a temporary edit of the named source, removed after its run, and each removal was confirmed by `git diff --quiet` on the file. Paths under the home directory and the temporary directory are left out of the quoted output.

## Criterion 1

Command, for row N: `node scripts/harness.mjs bounded -- node --test --test-name-pattern "WO-343 criterion 1 row N:" scripts/test-harness.mjs`, after `npm run build`.

| Row | Tree | Result | Output of the failing assertion |
| --- | --- | --- | --- |
| 1 | base | fails, exit 1 | `AssertionError [ERR_ASSERTION]: node scripts/worktree.mjs publish <id> --title <reviewed-title> --body-file <contained-committed-PR.md>`, actual `false`, expected `true` |
| 2 | base | fails, exit 1 | the same assertion on the Codex root, actual `false`, expected `true` |
| 3 | base | fails, exit 1 | actual `[ '.agents/skills/dotln-reviewer/SKILL.md', '.claude/skills/dotln-reviewer/SKILL.md' ]`, expected `[]` |
| 4 | base | fails, exit 1 | `"npm run worktree -- publish WO-999 --title 'A reviewed title' --body-file docs/final-reviews/WO-999/PR.md" begins with the shell pattern of one emitted rule of ["node scripts/launchpad.mjs update --publish ","node scripts/refute-plan.mjs publish ","node scripts/worktree.mjs publish "]`, actual `0`, expected `1` |
| 5 | base | passes | none |
| 5 | fault A | fails, exit 1 | `"node scripts/refute-plan.mjs publish --title 'A planning pass' --body-file docs/planning/passes/PR.md" begins with the shell pattern of one emitted rule of ["node scripts/launchpad.mjs update --publish ","node scripts/worktree.mjs publish "]`, actual `0`, expected `1` |
| 6 | base | passes | none |
| 6 | fault B | fails, exit 1 | `Expected values to be strictly equal: 1 !== 2` (the root split on the sentence's opening gives one part, so the sentence stands in it no times) |

Fault A takes the planner's rule out of the emitted list: the line `"Bash(node scripts/refute-plan.mjs publish *)",` deleted from `PUBLISH_HELPER_ALLOW_RULES` in `packages/compiler/src/harness.ts`, then `npm run build`.

Fault B drops the sentence: the text from `A publish that a stop or the host declines is not tried again` to `then end the turn.` deleted from the reviewer's rule in `packages/skeleton/src/loadouts/contributor.ts`, then `npm run build`.

## Criterion 2

| Row | Tree | Command after `node scripts/harness.mjs bounded --` | Result | Output |
| --- | --- | --- | --- | --- |
| 1 | base | `node --test --test-name-pattern '^reviewed publication: launchpad branch absent$' scripts/test-drive.mjs` | fails, exit 1 | `AssertionError [ERR_ASSERTION]: Launchpad branch wo-999 has no record in this clone. In the launchpad checkout, supply the reviewed values and run:` then `npm run worktree -- publish WO-999 --title "<title>" --body-file <contained-reviewed-body-path>` |
| 2 | base | `node --test --test-name-pattern '^reviewed publication: target log absent$' scripts/test-drive.mjs` | fails, exit 1 | `AssertionError [ERR_ASSERTION]: Target branch wo-999 has no record in this clone. In the launchpad checkout, supply the reviewed values and run:` then `npm run worktree -- publish WO-999 --target-worktree --branch <type>/<slug> --title "<title>" --body-file <contained-reviewed-body-path>` |
| 3 | base | `bash -x scripts/test-worktree.sh` | fails, exit 1 | the status printed `npm run worktree -- publish WO-099 --title "<title>" --body-file <contained-reviewed-body-path>`; the trace's last test line is `+ grep -Fq 'node scripts/worktree.mjs publish WO-099 --title "<title>" --body-file <contained-reviewed-body-path>'`, after `+ grep -Fq 'Route for WO-099: awaiting-publish'` passed |
| 4 | base | `bash -x scripts/test-resume.sh` | fails, exit 1, after 0 h 8 min | the trace's last test line is `+ grep -Fq 'node scripts/worktree.mjs publish WO-099 --title "<title>" --body-file <contained-reviewed-body-path>'`, read from the passing final review's output |
| 5 | base | `node --test --test-name-pattern "WO-343 criterion 2 row 5:" scripts/test-target-worktree-start.mjs` | passes | none |
| 6 | base | the same with `row 6:` | passes | none |
| 7 | base | the same with `row 7:` | passes | none |
| 8 | base | the same with `row 8:` | passes | none |
| 5 | fault C | as row 5 | fails, exit 1 | the briefing holds `Publish the target with node scripts/worktree.mjs publish WO-999 --target-worktree --branch <type>/<slug> --title <title> --body-file <path>, and publish the instance records with node scripts/worktree.mjs publish WO-999 --title <title> --body-file <path>.` and no absolute form; actual `false`, expected `true` |
| 6 | fault C | as row 6 | fails, exit 1 | the same briefing; actual `false`, expected `true` |
| 7 | fault C | as row 7 | fails, exit 1 | the line holds `Publish the target with node scripts/worktree.mjs publish WO-999 --target-worktree --branch <type>/<slug> --title "<title>" --body-file <contained-reviewed-body-path>, and publish the records with node scripts/worktree.mjs publish WO-999 --title "<title>" --body-file <contained-reviewed-body-path>.` and no absolute form; actual `false`, expected `true` |
| 8 | fault C | as row 8 | fails, exit 1 | the same line; actual `false`, expected `true` |

Fault C writes the `node` spelling into a target order's two lines of `scripts/resume.mjs`: each `npm run worktree -- publish` of the final-review sentence of `targetBriefing` and of the target branch of the passing `final-review-result` message, four in all, replaced by `node scripts/worktree.mjs publish`. `briefingCommands` then passes them over, since it reads the `npm run <script> --` form. The launchpad order's pass line was left as the base has it.

At the base, rows 5 to 8 read the absolute form from the same fixture: `DOTLN_LAUNCHPAD='<launchpad>' node '<launchpad>/scripts/worktree.mjs' publish WO-999 --target-worktree`, where `<launchpad>` is the fixture order's launchpad worktree.
