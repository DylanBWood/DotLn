# :sparkles: Make a publish one finished command that Claude Code still runs with a pipe added

**Before:** The kit printed a publish with blanks for its title, body and branch; sessions added to 30 of 56 recorded publishes, and after the host denied one such publish its session waited 24 min.

**Now:** Each publish is one printed command with no blanks, its title read from its body's opening heading, and for one with only output handling added the hook hands Claude Code the bare command to run.

**For example:** In a Claude Code 2.1.353 session on a disposable starter, `node scripts/refute-plan.mjs publish 2>&1 | tail -20` ran as `node scripts/refute-plan.mjs publish` and the turn went on.

**For maintainers:** `scripts/lib/publish-command.mjs` (163 lines) now tells 4 scripts what a publish sends, the hook's near-miss advisory is gone, and `harness-host.ts` grows from 11,213 to 11,434 lines.

## Read before upgrading

- An order's publish is `node scripts/worktree.mjs publish WO-NNN`, and every title is its body's opening `# ` heading. Put `PR.md` beside the final review, `TARGET-PR.md` there for a target and `draft-body.md` in its evidence for a draft.
- A planning pass and a starter update publish with no flags, and the flagged forms of every publish still run. Write `docs/control/local/plan/pr-body.md` for a pass and `update-body.md` beside it for an update.
- The hook's answer for an altered publish needs the harness emitted again, and auto mode can still decline the command. Run `node scripts/harness.mjs emit`, and with `autoMode.classifyAllShell` set, write what the host did in `FOR-CORE.md`.

## Check before you merge

- One live session shows the host running the returned command, on Claude Code 2.1.353 in default permission mode. [Its record](../../evidence/WO-353/host-session.md) holds the request, the hook's answer and the result, and measures neither auto mode nor `autoMode.classifyAllShell`.
- After a declined publish a session now reports the host's words, gives the operator the command and goes on. Each of the 4 emitted reviewer and planner roots holds that sentence once: search `.claude/skills/dotln-reviewer/SKILL.md` for `with nothing added`.
- A published title is now its body's first heading, which the order records as an operator-review assumption. A title that differs from its page's heading still takes the flagged form, `--title` with `--body-file`.
- The hook answers `allow` with a changed command only where the bare command passes its own admission. `node scripts/harness.mjs bounded -- node docs/evidence/WO-353/final-review-hook-answers.mjs` prints 81 rows: 20 admitted and 61 left as written.
- The branch also carries the record of v1.16.0's tag and of the starter's refresh to it, in a commit of its own. `docs/control/release-history.json` and `docs/siblings/tag-observations.json` each gain 1 entry, and the registry page gains the receipt of 2026-12-19.

## What the final review changed

- It added [final-review-hook-answers.mjs](../../evidence/WO-353/final-review-hook-answers.mjs) to the order's evidence. VER-001 left a target's publish and a repeated `--confirm-terms` untried, and the script holds the rows that try them.
- It added decisions [D016](../../evidence/WO-353/decisions.md#wo-353-d016--the-host-scratchpad-grant-refused-a-write-of-the-final-review) and [D017](../../evidence/WO-353/decisions.md#wo-353-d017--the-handoff-the-verification-and-14-decisions-of-this-order-depart-from-their-forms) and refreshed the decisions index and the follow-up register. Each records a defect that the review met and did not fix: a refused scratchpad write, and records outside their forms.
- It changed no source, test or standing document. The code identity stays the one that the complete run and VER-001 judged.

## Not checked

- Auto mode and `autoMode.classifyAllShell`. The host could decline the returned command, or judge it again and ask.
- Copilot CLI's handling of a hook's `updatedInput`. A Copilot session could run an altered publish as written, with no advice.
- A live Claude Code session at this code identity beyond the 1 on record. A later host could apply `updatedInput` in another way.
- The order's count of 30 altered publishes in 56. It rests on this machine's transcripts, and a recount could differ.
- 11 of the 12 emitted hooks, the manifest and the console pages, line by line. A generated file could hold a line that its check does not compare.

## Still open

- `WO-353-D004` ([D004](../../evidence/WO-353/decisions.md#wo-353-d004)): the trial counts altered publishes again at the fifth release after v1.17.0. Reopens when that count shows the same interruption, or the host stops applying `updatedInput`.
- `FUP-04bcc03ee0534406` ([D014](../../evidence/WO-353/decisions.md#wo-353-d014)): the advice for a redirect between the helper's words names the command without its order. Reopens when a recorded session writes a redirect or another operator between a publication helper's words.
- `FUP-8c28d16234cce56d` ([D015](../../evidence/WO-353/decisions.md#wo-353-d015)): a Copilot CLI session gets no advice for a publish or dispatched close inside a pipe. Reopens when Copilot CLI runs a hook's `updatedInput`, or a recorded Copilot session pipes a publication helper.
- `FUP-b6592b8000b51120` ([D016](../../evidence/WO-353/decisions.md#wo-353-d016--the-host-scratchpad-grant-refused-a-write-of-the-final-review)): the scratchpad grant refuses the scratchpad that Claude Code 2.1.353 prints. Reopens when a Claude Code session's write into the scratchpad that its host prints passes the outside-write hook.
- `FUP-42aa2998fd5893f5` ([D017](../../evidence/WO-353/decisions.md#wo-353-d017--the-handoff-the-verification-and-14-decisions-of-this-order-depart-from-their-forms)): this order's handoff, verification and 14 decisions depart from the forms of product 15. Reopens when WO-356 is withdrawn or closes without rendering them, or the next order's handoff leaves out a part.

## After the merge

In the main checkout run `git pull --ff-only`, then type `resume: release close` in a session there, which runs the close command that this publish prints.

## How it was judged

| Criterion | [VER-001](../../verifications/WO-353/VER-001.md) | [FINAL-001](FINAL-001.md) |
| --- | --- | --- |
| 1 | Met | Met |
| 2 | Met | Met |
| 3 | Met | Met |
| 4 | Met | Met |
| 5 | Met | Met |
| 6 | Met | Met |
| 7 | Met | Met |
| 8 | Met | Met |

No judgment failed, and no criterion is waived.

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-19T15:32:50.529Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-353/executor | 4 h 56 min | 60,235,030 | unknown | unknown | 420 | 0 | 0 |
| WO-353/verifier | 0 h 48 min | 49,209,701 | unknown | 236 | 257 | 0 | 0 |
| WO-353/reviewer | 0 h 46 min | 57,183,285 | unknown | 236 | 282 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-353.

Against WO-344, the previous closed order: wall clock 27 h 54 min less; tokens 335,726,174 fewer; USD unknown; commands 1,097 fewer; steps 1,365 fewer; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
