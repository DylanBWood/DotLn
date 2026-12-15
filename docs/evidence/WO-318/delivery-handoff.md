# WO-318 repair after final review

Both criteria are met on the [recorded subject](handoff-3.json).
[FINAL-001](../../final-reviews/WO-318/FINAL-001.md) showed that Claude
Code can deliver an owner's message after the prompt hook. The installed
hook replay now records one grant and raises the planning cap from 20 to
23 in either order. The original hook observation stays intact.

## What the planner can rely on

The command checks the exact typed words and the host's evidence for
that submission in the attached planning session. An older copy, a
worker's return or a system notice cannot supply the grant. Repeating
the command leaves one acceptance. A queued repeat cannot hide an
earlier grant, and another queued message can arrive first.

If delivery is still pending, retry after it arrives. If the original
transcript or its private session lookup is unavailable, have the owner
type the grant again in the attached session. Save all the typed words,
including any conditions beside an attachment. The
[planner instructions](../../KIT.md#a-planning-pass-that-needs-more-workers)
cover the command, limits and recovery. The [opening rule](decisions.md#wo-318-d014)
from the earlier repair still applies.

## What changed after review

The planner and refuter retained both promises. The first refuter result
failed the VER-001 reference check. A new launch on the same request
admitted both answers. The single combined review compared the
[first repair](decisions.md#wo-318-d018) with the exact FINAL-001 tree.
It found three refusals on supported inputs. I reproduced and fixed all
three, then checked the [changes after review](decisions.md#wo-318-d019)
and the case of an attachment already visible at the hook. The reviewer's
sandbox blocked its probe before the test ran. I ran the cases in the
order worktree.

The [first check](delivery-checks.json) and the
[recheck](delivery-recheck.json) use synthetic sessions and the installed
hook. The live ordering evidence comes from FINAL-001. I did not launch a
live Claude Code planner or test a live Copilot session.

| Check | Result |
| --- | --- |
| Grant delivery | The retained hook-first case went from zero grants at 20 to one at 23. Disabling just delayed confirmation brought back the refusal. |
| Re-entry and admission | Both paths recovered 19 launches and one re-task. Both admitted use 21. The helper made zero calls for use 24. |
| Scope | The standing budget digests matched. Grant replay, expiry, cancellation, failed publication and successful publication behaved as specified. |
| Isolated checks | All 28 planning cases, nine saved probes and five clean controls passed. All 12 planted faults reached the expected assertions. |
| Installed roots | Each planner used 28,025 bytes plus the 7,943-byte floor, totaling 35,968 of 39,444 bytes. |
| Generated files | Sync selected authority edition 004. The checks covered 37 generated surfaces and both publication editions. Local preparation retained v1.15.0. |
| Product | `npm test -- --review` passed all 46 suites with 123 fresh tasks in 1 h 11 min. Main remained at `75aaa41fb`. |

The Claude hook charges observable launches, re-tasks and literal kit
launch commands. The Codex helper charges its own launches. Direct
Codex launches and re-tasks need manual accounting. A shared invocation
ID gives one charge. The unobservable remainder stays unknown.

## Cost and limits

Leaving the hook-time rule in place would have refused the documented
grant. The outcome matches the repair goal. Confirmation can read the
transcript again for each eligible pending occurrence. Subsequent
worker admissions use the recorded grant.

The executor used Codex CLI 0.177.4, gpt-6.3-astra at max, from session
readback. At 21:30 UTC on 2026-12-14 the dispatch counter reported
28,505,852 tokens against 42,608 at entry, from `codex-transcript-counter`.
The clock read 1 h 53 min of 8 h 0 min before the document gate. Four
Codex worker launches of 20 were observed, with zero re-tasks. All used
the default worker pinned to gpt-6.2-sol at max. The worker reports have
no effective effort readback.

The branch wording screen found zero refusals and zero lines requiring
context, so I read zero lines in context. Completion checks the document
result. Verification and final review remain separate.
