# FINAL-002 — WO-344 passes

**Why:** No ground of [how work runs §3](../../product/14-how-work-runs.md#3-what-ends-an-order) returns the order: its 24 listed rows and 43 kept cases pass, and the hook fails at no call's end in 43 replayed recorded sessions.

## Criteria

| Criterion | Judgment | What was run or read, and what it showed |
| --- | --- | --- |
| 1 | Met | Rows 1.1 to 1.13 pass at this tree, the 5 kept reproductions pass 43 of 43 cases, and the [replay](../../evidence/WO-344/recorded-sessions-replay.mjs) of 43 recorded sessions flags none of 13,782 own call ends. |
| 2 | Met | Rows 2.1 to 2.9 pass, and all 14 generated role files hold both forms in the sentence that begins `After any message of theirs`. |
| 3 | Met | Rows 3.1 and 3.2 pass, and the replay finds no handed-over text of 12 characters or more in a journal after any of 129 hand-overs. |
| 4 | Met | The section of `docs/KIT.md` holds no `waits longest` and names the hand-over at the end of the first tool call, and its case runs in the document gate. |
| 5 | Met | The guide, product 07, the roles and the upgrade note carry the change, and the index lists D001 to D067 once each after `npm run meta`. |
| 6 | Met | The complete review run of 2026-12-18 20:30 UTC passed at this code identity, `git diff --check` is clean, and `npm run test:docs` judges the final tree. |

## Findings

**F1 — follow-up, new-scope.** The order asks its executor for 1 series and has it, and no criterion and no instruction to a verifier asks for a session on the final build ([D065](../../evidence/WO-344/decisions.md#wo-344-d065--no-session-is-recorded-on-the-build-that-v1160-ships)).

- **Wrong:** No session is recorded on the build that v1.16.0 ships: the 3 recorded sessions ran code identity `71bf4605610a`, before 5 repairs.
- **Input:** The 5 receipts under `docs/evidence/WO-344/operator-turn/`, read against the candidate's code identity, `2e218b7311e8`.
- **Happened:** The release notes and the pull request carry 3 rows from Claude Code 2.1.347 on the earlier build, and say so.
- **Expected:** The recorder runs once at the handoff, after the last change to a file the code identity reads ([the planning screen](../../product/07-execution-guide.md#operator-opened-planning-pass)).
- **Reproduction:** None.

## What I tried to break

| Tried | Showed |
| --- | --- |
| The hook at every own call's end in 43 recorded sessions, on the rows that Claude Code and the hook wrote ([D064](../../evidence/WO-344/decisions.md#wo-344-d064--a-replay-of-43-recorded-sessions-shows-no-call-that-fails-criterion-1)) | 13,782 call ends give 120 hand-overs, each waiting, in its turn, once, in order, with its time and text: 0 flags. |
| The emitted hook as its own process against the hook in process, at each hand-over and every 40th other call | 439 runs agree, and 4 of them also carry the shell diagnostic, which criterion 1 keeps. |
| Where Claude Code's own copy stood for each replayed hand-over | 109 of 120 came with the same result, 4 came 1 call later and 7 came 1 to 17 calls later, as a prompt. |
| The 5 kept reproductions of the 6 earlier blocking findings, and every `held prompt` and `WO-344` case of the suite | 43 of 43 and 144 of 144 pass, the 24 listed rows among them. |
| Seeds 61, 62 and 63 on the 3 kept sweeps, whose rows a judge composes | 0 of 180 scenarios differ. |
| [host-shape-delivery-ids.mjs](../../evidence/WO-344/host-shape-delivery-ids.mjs), the kept file of VER-004's follow-up | 6 of 8 cases match the suite's, and the 2 `new only` cases differ, as [D049](../../evidence/WO-344/decisions.md#wo-344-d049--a-delivery-takes-the-oldest-copy-waiting-in-its-words) left them. |
| The hook's time at a tool call's end, from the journals' own timings | The median is 180 ms over 135 calls of this session, against 156 to 192 ms in sessions on earlier kits. |
| Integration: `main`, and the 4 files that both sides changed | `main` is still `66bb35569`, commands write 3 of the files, and the passages in product 07 do not meet. |
| Release surfaces: the version, the package versions and pins, the upgrade note and the manifest | v1.16.0 follows v1.15.0, the manifest changes in hashes and versions alone, and no grant changes. |
| Changes outside the order's named files: a publish lane's fetch flag, a WO-276 table line and the comment baseline | Each has its decision ([D038](../../evidence/WO-344/decisions.md#wo-344-d038), [D012](../../evidence/WO-344/decisions.md#wo-344-d012), [D062](../../evidence/WO-344/decisions.md#wo-344-d062)), and `harness check` matches 37 generated surfaces. |

## Duties

| Duty | Done, with its evidence |
| --- | --- |
| 1 | Done: `worktree integrate` took in nothing at `66bb35569`, and [D061](../../evidence/WO-344/decisions.md#wo-344-d061) holds the carried-forward claims. |
| 2 | Done but for the [unread](#unread) rows: 43 recorded sessions replayed, `harness check` and the delivery-ID file run. |
| 3 | Done: v1.16.0, the package versions and pins, the upgrade note, and the notes written with this review. |
| 4 | Done: the 5 kept reproductions pass 43 of 43 cases. |
| 5 | Done: the guide, product 07, FEATURES, README and OPERATOR read as current text, with no dated account. |
| 6 | Done: 2026-12-18 20:30 UTC at code identity `2e218b7311e8`, 44 suites. |
| 7 | Done: D013, D025, D057, D065 and D067 each hold a register id and what reopens it. |

## Unread

| Not read or run | What could be wrong because of it |
| --- | --- |
| A live Claude Code session on this build | A model could leave a hand-over unanswered, or answer Claude Code's later copy a second time. |
| [queue-row-shapes.mjs](../../evidence/WO-344/queue-row-shapes.mjs) on Claude Code 2.1.352 and 2.1.353, since it starts a session | A newer host could write a message taken back, sent at once or lost at a resume in rows the hook does not read. |
| Recorded sessions of other machines, terminals and instances | A host or terminal could write rows that none of the 43 sessions holds. |
| The review lane's reports of every round | A reviewer could have met a case that its round's decision does not record. |
| The 37 generated surfaces, line by line | A bundle could differ from its source where `harness check` compares nothing. |
| The authority editions, beyond edition 019 and its comparison with 018 | One could record a grant that the manifest and the settings, which show none, leave out. |

## Gates and cost

| Item | Reading |
| --- | --- |
| Complete review run | Passed 2026-12-18 20:30 UTC at code identity `2e218b7311e8`, in 1 h 11 min, 44 suites |
| Document gate | `npm run test:docs`, once after the last edit of this report and its record |
| Kept replay | 9 bounded runs, ended 2026-12-18 23:50 UTC, 0 h 14 min in all |
| Terms screen | `node scripts/terms.mjs branch` screened 159 changed files and listed 0 lines, so 0 lines were read |
| Tokens | 108,270 at entry and 63,858,228 at handoff |
| Time | 1 h 5 min of 8 h 0 min |
| Source | `claude-transcript-message-usage`, dispatch scope, read at 2026-12-19 00:02 UTC, before the document gate |
| Workers | None |
| Session | Claude Code 2.1.353, `claude-fable-5-2`, selected effort `max` read from `CLAUDE_EFFORT` |
| Refused write | The `host-scratchpad` grant refused the scratchpad the host printed ([D066](../../evidence/WO-344/decisions.md#wo-344-d066--the-scratchpad-grant-refuses-the-scratchpad-claude-code-21353-prints)) |
