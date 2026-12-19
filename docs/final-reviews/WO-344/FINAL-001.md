# FINAL-001 — WO-344 fails on criterion 1 and F1

**Why:** A `Read` of an image or of a file outside the worktree ends without the hand-over, so a waiting message reaches the session one or more calls late.

## Criteria

| Criterion | Judgment | What was run or read, and what it showed |
| --- | --- | --- |
| 1 | Unmet | In six of the nine cases of [observer-stops-before-hand-over.mjs](../../evidence/WO-344/observer-stops-before-hand-over.mjs) the message misses the first own call, and all three controls get it there. |
| 2 | Met | The hand-over block, the reminder and all 14 generated role files hold the one-sentence form, and its cases pass in the complete run. |
| 3 | Met | No journal of the 240 sweep scenarios holds a message's text, over 1,774 typed messages. |
| 4 | Met | `docs/KIT.md` holds no `waits longest` and names the hand-over at the first call's end, which F1 makes untrue for its calls. |
| 5 | Met | The guide, product 07, the roles and the upgrade note carry the change, and D001 to D040 stand once each in the index. |
| 6 | Met | The complete review run of 2026-12-16 18:24 UTC passed at this code identity, and `npm run test:docs` judges the final tree. |

## Findings

**F1 — blocking, escape, criterion 1.** Decision [D040](../../evidence/WO-344/decisions.md#wo-344-d040--final-001-returns-criterion-1-some-calls-end-without-the-hand-over).

- **Wrong:** The hook stops before the hand-over when it cannot record what a call read, or when the session's directory is not the worktree's root.
- **Input:** A waiting message, then a `Read` of an image, a `Read` of a file outside the worktree, or any call made from a subdirectory.
- **Happened:** The hand-over comes at call 2, after three such reads at call 4, and not at all when the read is the turn's last call.
- **Expected:** Every own call that ends hands a waiting message over once, whatever else about that call the hook cannot record.
- **Reproduction:** [observer-stops-before-hand-over.mjs](../../evidence/WO-344/observer-stops-before-hand-over.mjs)

## What I tried to break

| Tried | Showed |
| --- | --- |
| Overlapping calls, MCP results, denials, worker calls and a Stop sent back, in 240 [seeded scenarios](../../evidence/WO-344/overlapping-calls-sweep.mjs) | All 1,014 hand-overs agree with criterion 1, and the same sweep reports a difference once it holds F1's calls. |
| A `Read` the hook cannot record, and a call made from a subdirectory | F1, and no loss when such a `Read` fails, because a failed call takes another path. |
| The kept reproductions of VER-001, VER-002 and VER-003 | All 22 cases pass. |
| Whether Claude Code queues a message in other words than the hook journals, in 41 recorded sessions | All 160 queued messages and all 338 prompts match word for word. |
| How often F1 meets a waiting message in those sessions | Of 232 messages that still waited when their first call ended, 8 met such a `Read`, each for one call. |
| Integration: `main`, and the four files that both sides changed | `main` is still `2ae9131d6`, three of the files are generated, and the two passages in product 07 do not meet. |
| Release surfaces: the version, the upgrade note and the package versions | `v1.16.0` follows the latest tag, `v1.15.0`, and the note asks for no configuration change. |
| Generated surfaces: the hooks, the skills, the manifest and the lockfile | `harness check` passes, and the manifest and the lockfile change in versions and hashes alone. |
| The records written since product 15 merged, against its forms | VER-003, VER-004 and D033 to D039 hold prose outside their forms, and WO-356 is to render both kinds from records. |

## Duties

| Duty | Done, with its evidence |
| --- | --- |
| 1 | Done: `main` is still `2ae9131d6`, and this review completed D032, the record of the integration. |
| 2 | Done except the [unread](#unread) rows: the four row shapes ran, and the manifest, lockfile and review reports were read. |
| 3 | Done: the version, the upgrade note and the packages; no notes are written, because the order returns. |
| 4 | Done: the reproductions of VER-001, VER-002 and VER-003 pass, 22 of 22 cases. |
| 5 | Done: all read as current text, and F1 makes one sentence of the guide and one of product 07 untrue. |
| 6 | Done: 2026-12-16 18:24 UTC, at code identity `3d5b726b9e55`. |
| 7 | Done: D013, D014, D015, D023, D025 and D039 each hold a register id and a reopening condition. |

## Unread

| Not read or run | What could be wrong because of it |
| --- | --- |
| A live Claude Code session with a message typed before such a read | Claude Code might deliver the message with that very result, and the wait would be shorter than F1 says. |
| A call whose start the hook never recorded (`harness-host.ts:5683`), which also stops it before the hand-over | A repair of the three kinds in F1 alone would leave this one. |
| The hook bundles, line by line | A bundle could differ from its source where `harness check` does not compare them. |
| Authority editions 001 to 014 | One could record a grant that edition 015 no longer shows. |
| The review lane's request bundles and file lists | A reviewer could have met a case that its report leaves out. |

## Gates and cost

| Item | Reading |
| --- | --- |
| Complete review run | Passed 2026-12-16 18:24 UTC at code identity `3d5b726b9e55`, in 1 h 22 min |
| Document gate | `npm run test:docs`, once after the last edit of this report |
| Tokens | 112,739 at entry and 19,498,215 at handoff |
| Time | 0 h 53 min of 8 h 0 min |
| Source | `claude-transcript-message-usage`, dispatch scope, read at 2026-12-17 00:54 UTC, before the document gate |
| Workers | None |
