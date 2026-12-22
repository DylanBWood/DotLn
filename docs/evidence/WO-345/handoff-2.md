# WO-345 — ready to verify at `5e13247dc8842ddd549275114efa58ce6ec70871`

**What it does now**

In an order's worktree every line that dispatches the phase's phrase now continues a stopped dispatch, in Claude and in Codex: also one that names workers, and one sent during an `analysis:` pause.

## Criteria

| Criterion | Observed result and evidence |
| --- | --- |
| 1 | The 8 rows pass, and the repair changes no line of the meter. Row 3's control is the one WO-345-D012 names. |
| 2 | The 15 rows pass, and 5 new cases send F1's line and lines like it. `repair-1.txt` shows each refused before and continued once now. |
| 3 | The 6 rows pass. The repair changes neither the refusal nor the drive's line. |
| 4 | `docs/KIT.md` and product 07 say which lines continue a dispatch. The decisions index lists D001 to D016. |
| 5 | `npm test -- --review` passed 46 groups and 123 tasks, `npm run test:docs` passed 27 groups and `git diff --check` is clean. |

## Where to look first

| Place | Why |
| --- | --- |
| `operatorMessageClass` in `packages/compiler/src/harness.ts` | It decides for every journal what a phrase is. A fault there loses a phrase or lets prose continue a dispatch. |
| `recovering` in `packages/compiler/src/codex-continuation.mjs` | Under a recovery control Codex's hook now runs on for a prompt. A fault there could hold back the control's answer. |
| `recordControlledSession` in `packages/skeleton/src/harness-host.ts` | Claude's row of a message typed under a control gets the worker names here, on a path the report did not name. |

## Duties

| Duty | Result |
| --- | --- |
| 1 | Done. 3 Codex cases failed on the judged code before the repair was built. The 2 paused cases came later and fail there too. |
| 2 | Done. The first dispatch did the order's 3 steps. The repair ran the gates of step 3 again. |
| 3 | Done. A repair has one combined reader. WO-345-D016 judges its 2 notes. |
| 4 | Done. The whole repair was read before the review, and only documents and evidence changed after it. |
| 5 | Done. The guide and product 07 are changed. The instruction block's sentence still holds. |
| 6 | Done. Both rows stand at code identity `dff81d951fa4`. The private-term screen lists 0 lines to read. |
| 7 | In part. D013's follow-up is fixed. Those of D007, D009 and D015 are open, with the reasons below. |

## Not done

| What | Why |
| --- | --- |
| A recorded Copilot session (WO-345-D007) | The account's policy refuses the CLI. |
| A call that died with its session read as over (WO-345-D009) | It needs a new hook on the host's session end, and no reading of 351 phases changed for want of it. |
| The phrase of a session started inside a target's worktree (WO-345-D015) | Its prompt hook records only the recovery controls. The guide sends the operator to the conversation there. |
| The release's Read before upgrading | The final reviewer writes the release notes. The wording in `handoff-1.md` still holds. |

## What the live session showed

Codex was stopped at a fixture bound and a fresh session was sent the line of F1. The kit recorded the line and the session went on with the order's work. It first read for 22 s, partly about the bound (`repair-1.txt`, part 4).

## Review

| Reader | Found | Fixed | Recorded |
| --- | --- | --- | --- |
| one fresh combined reader, over the change since the judged checkpoint | 2 | 1 | 1 |

The report is `docs/control/local/reviews/WO-345/repair-2/round-3-combined.md`. No line of code changed after it, so the complete run judged the code the reader read. Of the 86 lines added since, 5 correct a sentence in product 07 for its first note, 79 are decisions and evidence and 2 are generated.

## Process cost

The claude-transcript-message-usage dispatch counter went from 869,725 tokens at 2026-12-22T15:27:16Z to 49,303,864 at 2026-12-22T17:16:34Z over 1 h 49 min, including checks and waiting. Dollar cost is unavailable.

The repair took 1 complete run. The kit counts 1 worker launch and 1 re-task, for the form of the report, 2 of 20 uses. Beside that, 2 live Codex sessions used 471,076 tokens, most of them cached. The attestation is the session's selected effort, which is not its effective effort.
