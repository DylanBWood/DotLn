# WO-345 — ready to verify at `9002fca6e875cdb7fb371d23bf8e2009a3084fe8`

**What it does now**

The dispatch bound counts only time worked. After a stop there, the phase's lifecycle phrase sent again continues the dispatch by one more allotment, and the kit records it.

## Criteria

| Criterion | Observed result and evidence |
| --- | --- |
| 1 | The 8 rows pass, with 23 cases of a call that has no end row. `base-controls.txt` and `planted-faults.txt` show each row fail as named. |
| 2 | The 15 rows pass on roots the kit's own commands made. `planted-faults.txt` shows rows 1 to 7 fail on the base and rows 8 to 15 under their faults. |
| 3 | The 6 rows pass in the two suites the order names. `planted-faults.txt` shows them fail on the base's text, and row 3 with the command dropped. |
| 4 | `docs/KIT.md`, product 07, the playbook, the security page and the instruction block hold the write-backs. The decisions index lists D001 to D011. |
| 5 | `npm test -- --review` passed 46 groups and 123 tasks, `npm run test:docs` passed 27 groups and `git diff --check` is clean. |

## Where to look first

| Place | Why |
| --- | --- |
| `runningCalls` in `scripts/lib/dispatch-bound.mjs` | Every review round returned it, and no reviewer has read its last form (WO-345-D010 and D011). |
| `phraseContinuation` in `scripts/lib/dispatch-bound.mjs` | It decides what counts as the operator's phrase, so a fault there lets a session continue itself. |
| `record` and `recordDispatch` in `packages/skeleton/src/harness-host.ts` | One names the worker on its rows, the other journals the phrase before its command. The order foresaw neither. |
| `stoppedDispatch` in `scripts/resume.mjs` | The phrase also continues a verification and a review, past the two commands the design names (WO-345-D004). |
| `packages/console/fixtures/inputs/selfhostMaturity.json` | It copies this order's feedback report by hand, and goes stale when the compiler's version moves. |

## Duties

| Duty | Result |
| --- | --- |
| 1 | Done. Criterion 1's rows 1 and 2 and criterion 2's row 1 ran at `8bcfe62c3` before the first source edit. |
| 2 | Done. The 3 steps ran in order, with the clean cases before the planted faults. |
| 3 | Done. WO-345-D008, D009 and D010 judge the 3 rounds. D011 fixes one finding that D009 had recorded. |
| 4 | Done. The whole change was read after round 3's fix, and the code D011 changed was read again after it. |
| 5 | Done. The guide, product 07 and the instruction block's source are changed, and two more pages that name the refusal. |
| 6 | Done. Both gate rows stand at code identity `b979aa402e1c`. The private-term screen lists 0 lines to read. |
| 7 | This is no repair. |

## Not done

| What | Why |
| --- | --- |
| A recorded Copilot session | The account's policy refuses the CLI. WO-345-D007 names the follow-up. |
| A wait directly after a cancelled, interrupted or killed call read as idle | The host writes no row for any of them, so it reads as worked, as on `main` (WO-345-D010). |
| The release's Read before upgrading | The final reviewer writes the release notes. The wording below fits their form. |

- What: After a stop at the dispatch bound, the phase's lifecycle phrase sent again now continues the dispatch by one more allotment.
- What to do: Nothing. A root that sets `dispatch-bound` to `advise` or `off` sees no change.

## What the recorded sessions showed

Claude Code and Codex were each stopped at a fixture bound and sent `resume: next` again, once before round 1 and once on this code. Each time both went on with the order's work and spent no call on the bound.

In the first recording Codex also ran with its project hooks not trusted. It was refused again and recorded the operator's words itself.

## Review

| Round | Readers | Found | Fixed | Recorded |
| --- | --- | --- | --- | --- |
| 1 | criteria, design, consistency and combined | 11 | 7 | 4 |
| 2 | the same four | 5 | 4 | 1 |
| 3 | one fresh combined reader, over the change since round 2 | 4 | 2 | 2 |

The reports are under `docs/control/local/reviews/WO-345/`. After round 3 no reviewer runs, so 1,373 added lines are unread by one: 417 written by hand, 60 of them production code and 157 tests, and 956 generated. In their place the meter was read over 569 kept journals, 48,000 generated histories and this dispatch's own last wait (`real-journals.txt`).

A first complete run passed at 07:37 UTC. The wait for it showed the fault that WO-345-D011 fixes, so the run was repeated on the changed code.

The change adds 439 production lines and removes 94, where the order estimates 60 to 90 added. The rest is the phrase's journaling in the hooks of both hosts, the two further phases and the reading of a call with no end row.

## Process cost

The claude-transcript-message-usage dispatch counter went from 113,602 tokens at 2026-12-22T04:20:20Z to 133,737,987 at 2026-12-22T09:06:52Z over 4 h 47 min, including checks and waiting. Dollar cost is unavailable.

Of 3 complete runs, one was stopped after 1 min for a comment's wrap, one passed on the code that WO-345-D011 then changed, and one passed on this code. The kit counts 7 worker launches and 8 re-tasks, 15 of 20 uses. The attestation is the session's selected effort, which is not its effective effort.
