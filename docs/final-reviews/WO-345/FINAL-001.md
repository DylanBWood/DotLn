# FINAL-001 — WO-345 passes

**Why** The reviewer's own runs pass every listed row and the kept case of VER-001 F1 at the verified code, which integrating `main` left unchanged, and neither finding breaks a criterion.

## Criteria

| Criterion | Judgment | Evidence |
| --- | --- | --- |
| 1 | Met | The bounded run passed rows 1 to 8, and the kept logs show rows 1 and 2 failing on the base and rows 3 to 8 under their faults, row 3 by D012's control. |
| 2 | Met | The bounded run passed rows 1 to 15 and 5 cases of a line that dispatches, and the kept case of VER-001 F1 passed unchanged in an isolated copy. |
| 3 | Met | The bounded runs passed rows 1 to 3 and rows 4 to 6, and this session's usage readback prints both ways to continue before the pause. |
| 4 | Met | The 4 changed guides replace their passages with no dated account, the harness check matches 37 surfaces and the index lists D001 to D018. |
| 5 | Met | The review row of 17:16 UTC stands at this code identity with 123 tasks, completion consumes the document row for this tree and the diff check is clean. |

## Findings

### F1 · Follow-up · Escape

| Item | Evidence |
| --- | --- |
| Defect | `recordContinuation` takes the acceptance's effort and source from `CLAUDE_EFFORT` without asking which host runs the command. |
| Input | A Codex thread whose environment also holds `CLAUDE_EFFORT=high` sends its phrase after a recorded stop and runs `npm run resume -- next`. |
| Observed | The event's actor reads `codex-cli` with effort `high` and source `claude-session-readback`. |
| Expected | The actor reads effort `unknown` and source `unobserved`, as it does for a Codex thread without the variable. |
| Reproduction | [FINAL-001-probes.txt, part 5](../../evidence/WO-345/FINAL-001-probes.txt) · [Decision D017](../../evidence/WO-345/decisions.md#wo-345-d017--final-001-passes-and-the-actor-of-a-phrases-acceptance-is-a-follow-up) |

The class is escape: the function stood in the verified subject, inside the whole change that VER-001 read. The route is follow-up: no row of criterion 2 names the actor, `main` recorded no such event, and the environment is the reviewer's composition, which [the return rule](../../product/14-how-work-runs.md#3-what-ends-an-order) lets return no order. The acceptance's metric, ceiling and phrase are right in both probes.

### F2 · Follow-up · New scope

| Item | Evidence |
| --- | --- |
| Defect | The reviewer's `host-scratchpad` grant covers a path that the host no longer prints. |
| Input | Claude Code 2.1.355 printed this session's scratchpad under `<tmp>/claude-<uid>/s/<id>/`, and the review's first scratch file was written there. |
| Observed | The hook refused the write with `DOTLN_HARNESS_REFUSED`, naming no equipped outside-write grant for role reviewer. |
| Expected | The grant covers the scratchpad the host prints for the session, as the role's text says. |
| Reproduction | [FINAL-001-probes.txt, part 7](../../evidence/WO-345/FINAL-001-probes.txt) · [Decision D018](../../evidence/WO-345/decisions.md#wo-345-d018--the-scratchpad-this-claude-code-session-printed-is-outside-the-kits-grant) |

The class is new scope: `claudeHostScratchpad` is no part of the order's change, and the refusal met this review alone. The kit's session scratch held every scratch file after it.

## What I tried to break

| Attack | What it showed |
| --- | --- |
| Integrate `main` with the kit's command. | It took in nothing: `origin/main` is the activation base `8bcfe62c3`, so no two sides meet. |
| Look on origin for `v1.19.0` and for a baseline newer than `v1.18.1`. | Neither exists, and `release prepare` against origin's tags keeps the target `v1.19.0`. |
| Run the bound suite's 32 cases of this order and the drive suite's 1 under the bounded wrapper. | All 33 pass at this tree. |
| Append the kept case of VER-001 F1 to an isolated copy of the suite. | It passes, where it failed at its exit assertion on the code VER-001 judged. |
| Give a Codex thread's command the Claude host's `CLAUDE_EFFORT`. | The acceptance is right and its actor's source is wrong, which is F1. |
| Trace each reader of a prompt hook's rows for a message that the new phrase row counts twice. | The 4 readers select `OperatorMessageObserved` rows, and the phrase row carries no such mark. |
| Read the continuation for a way a session continues itself. | Only a phrase journaled before its command counts, and the message's own row names that earlier moment. |
| Check the generated hooks and the console's copied input against their sources. | The harness check matches 37 surfaces, and the input equals the feedback record byte for byte. |
| Read each changed guide for a dated account under a standing heading. | Each edit replaces its passage, and the guide's table agrees with what the commands do in the cases. |
| Compare the release surfaces with one another. | README, the order's heading and D006 name `v1.19.0`, and the package versions agree with the lockfile. |

## Duties

| Duty | Result |
| --- | --- |
| 1 | Done. Integration took in nothing, since `origin/main` is the activation base. |
| 2 | In part. The recordings and D002 to D015 were read, and no live, Copilot or target session was run. |
| 3 | Done. `v1.19.0` stands against origin's tags, and the upgrade items carry the allotment and the unchanged levels. |
| 4 | Done. The kept case of VER-001 F1 passes in an isolated copy at this tree. |
| 5 | Done. The kit guide, product 07, the playbook and the security page replace their passages with no dated account. |
| 6 | Done. The row of 17:16:02 UTC stands at code identity `dff81d951fa4`, which is the integrated one. |
| 7 | Done. D007, D009, D015, D017 and D018 stand in Still open with their reopening events. |

## Unread

| Limit | Risk |
| --- | --- |
| No live session was started in this review, so a model's use of the stop's new words rests on the recorded sessions. | A session can still spend calls on the bound before it works, as one live Codex session did for 22 s. |
| A wait directly after a call that was cancelled, interrupted or died with its session, as WO-345-D009 to D011 record. | The host writes no row for such a call, so the wait reads as worked and can stop a dispatch within its bound. |
| A model request of more than 10 minutes that makes no tool call, which WO-345-D002 records as read idle. | A dispatch can run past its bound unnoticed for the length of such a request. |
| A session started inside a target's worktree and a Codex session whose project hooks are not trusted (WO-345-D015). | No hook journals the phrase there, so the command refuses it until the session records the operator's words. |
| Copilot's response to a stopped dispatch, since the account's policy refused both launches of its CLI (WO-345-D007). | Its prompt hook is Claude's registration, which is proven for the phrase by reading alone. |
| The complete run was not repeated, and the row of 17:16 UTC at this code identity was consumed in its place. | A failure that depends on the machine's state after that run would not show. |
| The generated hooks' text and the changes to the bound suite's cases older than this order were not read line by line. | A weak assertion or an emitted difference that harness check and the complete run both pass would go unseen. |

## Gates and cost

The repair's `npm test -- --review` row of 17:16:02 UTC on 2026-12-22 stands at code identity `dff81d951fa4` with 123 tasks in 1 h 6 min, and no source file changed after it. Completion consumes the `npm run test:docs` row for this tree, run after the last document edit. `git diff --check` printed nothing and `npm run format` changed no file.

The first document gate, recorded at 18:59:56 UTC, failed at its document check on 2 absolute temporary paths that this review wrote in D018 and in F2's row. Both now use the placeholders the check admits, and the check alone then passed with 0 failures.

The 4 bounded probes ran 35 cases: 32 of the bound's suite, 1 of the drive's, the kept case of VER-001 F1 and the probe of F1. The branch screen listed 0 context lines to read and 0 refusals over 102 changed files. Reusing the complete row avoided a run of 1 h 6 min, and boarding F1 in place of fixing it avoided a second.

Claude Code 2.1.355 ran claude-fable-5-2 at max effort, the host's selected value, against the order's recommendation of high. The dispatch counter `claude-transcript-message-usage` read 116,265 tokens at 18:28:57 UTC and 45,895,113 at 19:04:09 UTC. The latter covers 0 h 35 min of work and waiting, through the first document gate and its correction and before the second gate and the filing, with 0 of 3 complete runs and 0 of 20 worker uses. Dollar cost is unknown.
