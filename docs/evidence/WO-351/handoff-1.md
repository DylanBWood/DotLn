# WO-351 — ready to verify at `4e20926e14eef52278c5e8bc13c86578781e48bb`

**What it does now**

A starter's tag and Release carry the release's Read before upgrading, and the kit guide prints it with two lines. A reviewer resumed by message counts as running and keeps its input.

## Criteria

| Criterion | Observed result and evidence |
| --- | --- |
| 1 | 6 of the 7 cases in `scripts/test-launchpad-update.mjs` cover the 11 rows, and all pass. `planted-faults.txt` shows each row fail as named. |
| 2 | The case in `scripts/test-docs-check.mjs` finds the 3 fragments in `docs/KIT.md`. `base-controls.txt` shows none of them at the base. |
| 3 | `docs/KIT.md`, its operator page and product 07 hold the write-backs. The decisions index lists WO-351-D001 to D009. |
| 4 | `npm test -- --review --keep-going` passed 44 groups and 121 tasks, `npm run test:docs` passed 27 groups and `git diff --check` is clean. |

## Where to look first

| Place | Why |
| --- | --- |
| `currentTurn` in `packages/skeleton/src/observed-facts.ts` | The operator asked for this fix (WO-351-D008), so no criterion judges it, and no reviewer read its last change. |
| `ensureSiblingRelease` in `scripts/lib/starter-refresh.mjs` | A published starter tag and Release are permanent, so a wrong text there stays. |
| `releaseEdition` in `scripts/release.mjs` | Core's own notes come from the same rendering, and a retried close compares them byte for byte. |
| §Preview a named starter release in `docs/KIT.md` | Its example names v1.18.1 and changes by hand if integration moves the version. |
| `sessionHostIdentity` in `packages/skeleton/src/harness-host.ts` | Where a host exports no process id, a prepared review still belongs to a short command, as on `main`. |

## Duties

| Duty | Result |
| --- | --- |
| 1 | Done. Every row of criteria 1 and 2 ran at `68bba9d7f` before the first source edit. See `base-controls.txt`. |
| 2 | Done. The 3 steps ran in order, with the clean cases before the planted faults. |
| 3 | Done. WO-351-D006, D007 and D009 judge the 3 rounds. |
| 4 | Done. The whole production change was read again after the last code edit. |
| 5 | Done. The guide's paragraph, the operator's line beside it and product 07's refresh passage are changed. |
| 6 | Done. Both gate rows stand at code identity `cdc90c284e79`. The private-term screen lists 0 lines to read. |
| 7 | This is no repair. |

## Not done

| What | Why |
| --- | --- |
| The release's note that starter tags carry the section from this release on | The final reviewer writes the release notes. The wording below fits their form. |

- What: The starter's tags and Releases carry Read before upgrading from this release on.
- What to do: Print it with the two lines in the kit guide's Take a starter update. For an older release, read core's Release.

## Review

| Round | Readers | Found | Fixed | Recorded |
| --- | --- | --- | --- | --- |
| 1 | criteria, design, consistency and combined | 10 | 7 | 3 |
| 2 | the same four | 1 | 0 | 1 |
| 3 | one fresh combined reader, over the harness fix | 4 | 2 | 2 |

The reports are under `docs/control/local/reviews/WO-351/`. After round 3 no reviewer runs, so 930 lines are unread by one: 158 written by hand, 115 of them the fold and its cases, and 772 generated.

Round 2 met the harness fault that WO-351-D008 and D009 fix. It cost the four replies their files, and each was rebuilt from its worker's own write calls and filed unchanged.

The note adds 67 production lines where the order estimates 20 to 40, and the harness fix adds 85. Skeleton takes a patch, 0.108.1.

## Process cost

The claude-transcript-message-usage dispatch counter went from 109,958 tokens at 2026-12-21T22:55:46Z to 96,231,771 at 2026-12-22T02:39:53Z over 3 h 44 min, including checks and waiting. The document gate first stopped at its host check, on a file-events daemon of 5.3 GB, and passed once the operator had restarted it. Dollar cost is unavailable.

The executor launched 5 workers and resumed them 7 times, 12 of 20 uses. The attestation is the session's selected effort, which is not its effective effort.
