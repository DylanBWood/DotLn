# WO-318 repair handoff

The [verification](../../verifications/WO-318/VER-001.md) returned the
order because `plan start` refused sessions that had already asked for
status or release close. Both saved cases now open the branch. A prior
verifier and a planner with a different open pass can also open one.
Both criteria are met on the [recorded subject](handoff-2.json).

## When to open a fresh session

If the pass may need a higher worker cap or re-entry, open it in a fresh
planner session. A session retaining a different role or open pass
keeps its observations. The new branch uses the configured cap, with
no new dispatch to resume or extend. The
[kit guide](../../KIT.md#a-planning-pass-that-needs-more-workers)
covers this choice and recovery before or after branch creation.

The [dispatch decision](decisions.md#wo-318-d014) also covers the four
follow-ups from verification. Publication survives a damaged journal
line. An opening interrupted before branch creation can retry from clean
main. Refusals name the attempted command. An attached worker admission
reads the original journal. Opening and re-entry still check for competing
origins across the checkout.

## Checks on the repair

The [first run](repair-checks.json) covers the earlier roles and the
local publication fixture. One independent combined review then found
a missing newline could join two valid records. I reproduced the loss
and fixed it. The reviewer also reported that zsh treats a variable
in the filed copy helper as read-only. The
[review decision](decisions.md#wo-318-d015) keeps the original evidence
and gives the working scratch command. I checked the 45 changed source
and test lines after that review.

The [recheck](repair-recheck.json) passed 19 planning cases and seven
saved probes. All five clean controls passed and all twelve planted
faults tripped their intended checks.

| Observable | Result |
| --- | --- |
| Re-entry under a grant of 23 | Both adapters recovered 19 launches and one re-task. The original budget digests matched. |
| Admission | The hook allowed use 21. The helper made one call at 21 and zero at 24. A shared stable invocation counted once. |
| Grant and expiry | A worker copy granted nothing. Concurrent replay recorded one grant. Cancellation, cutoff and successful publication ended it. Failed publication kept it open. |
| Last journal line | An unreadable row withheld the higher cap. A complete object missing its newline stayed readable. Both publications recorded the branch and commit. |

The native hook charges observable launches and re-tasks and literal
worker commands. The Codex helper charges its own launches. Direct Codex
spawns and re-tasks need manual accounting, and unavailable attribution
remains unknown. The tests used synthetic sessions and a local forge.
Both installed planner roots measured 35,968 bytes with the 7,943-byte
common floor, under the accepted ceiling of 39,444.

The full `npm test -- --review` run passed 46 suites with 123 fresh tasks
in 1 h 14 min. Main stayed at `75aaa41fb`. Local preparation kept
v1.15.0. Sync and publication checks passed. The branch terms screen
found no refusal or context lines, so I read zero lines in context.
The lifecycle completion checks the separate document result.

## Cost and scope

The dispatch counter reported 50,431 tokens at entry and 22,807,548
at 08:28 UTC before the document gate, from `codex-transcript-counter`.
The clock read 1 h 42 min of 8 h 0 min, including the product run.
I counted one direct default Codex worker of 20, with no descendants.
The host reported zero observed launches and supplied no effective
worker model or effort. The executor readback was Codex CLI 0.177.4,
gpt-6.3-astra, max.

The outcome matches the repair goal. Leaving startup unchanged would
have stranded both documented sessions. Preserving the old role keeps
its records intact at the cost of needing a fresh planner for a
resumable pass. Verification and final review remain separate.
