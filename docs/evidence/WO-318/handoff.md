# WO-318 implementation handoff

The two criteria are met on the integrated candidate. A planner can
resume an open pass and spend the remaining uses the owner approved.
The standing worker cap stays at 20. The [kit instructions](../../KIT.md#a-planning-pass-that-needs-more-workers)
cover recording the grant, resuming and ending the pass.

## What the commands showed

| Check | Observation |
| --- | --- |
| [Base hook](native.json) and [base helper](helper.json) | Before source edits, each independent copy had 20 charges and a seeded grant of 23. Both refused use 21 at cap 20. The helper made zero calls. |
| [Re-entry and admission](qualified.json) | A replacement planner recovered 19 launches and one re-task. The hook admitted use 21. The helper called the launcher once at 21 and zero times at 24. Unlimited produced a null cap. |
| Owner and dispatch | Replaying the grant, including two concurrent commands, left one event. A worker's copy added none. Unrelated dispatches kept the configured cap. The budget digests matched before and after. |
| End of authority | Cancellation, the cutoff and successful publication ended the allowance. Failed publication left the pass open. A new dispatch started at its own limit. |
| Fault controls | All 11 isolated cases passed. All 12 planted defects failed at their intended assertions. The four file digests in the results matched the files after the complete run. |

The [base driver](base-controls.mjs) and the [command cases](../../../scripts/test-dispatch-bound.mjs)
use isolated checkouts, synthetic host messages, a counted helper launcher
and a local publication fixture. These tests made no live publication.
The outcome matches the planning goal. Leaving the original path alone
would have blocked both admissions at 20.

## What the counts cover

The native hook sees Agent and Task launches, observable re-tasks such as
a resume or SendMessage, and literal worker commands. The Codex helper
charges the kit launch. A stable ID shared by the two adapters added one
charge in the fixture. The CLI has no ambient shell invocation ID.
Direct Codex launches and re-tasks require a manual count. The usage
report leaves the unobservable remainder unknown.

The grant check requires a host-attributed owner message for this
attachment and an exact capture. It accepts a clear total for the pass
or its branch, with an optional short review instruction. It refuses
conditions, conflicting totals and unrecognized continuations. Recheck
this boundary if a supported direction fails or a host supplies a new
identity. See [the binding decision](decisions.md#wo-318-d004).

Both [installed planner roots](roots.json) measured 35,968 bytes each,
including the 7,943-byte common instruction floor and a 28,025-byte
skill. The baseline is 24,576 bytes and the existing accepted limit is
39,444. No standing limit changed.

## Review and qualification

| Round | Reports and raw findings | Distinct dispositions |
| --- | --- | --- |
| [1](decisions.md#wo-318-d006) | Criteria 2, design 4, consistency 4, combined 6 | 10 fixed. The shared-ID coverage limit was recorded. |
| [2](decisions.md#wo-318-d007) | Criteria 1, design 1, consistency 1, combined 2 | Fixed the abandoned lock and the handling of follow-up directions. |
| [3](decisions.md#wo-318-d008) | Combined 1 | Fixed the refusal of a request to review the revised plan. |

I counted five launches and four re-tasks against 20 uses. The nine
reports are in the local review lane. The worker records identify
Codex. Effective worker model and effort were unavailable from the host.
The executor used Codex CLI 0.177.4, gpt-6.3-astra, max, as read back
by the briefing.

After the last independent read, the direction repair changed 24 code
and test lines and eight guide lines. The [first complete run](decisions.md#wo-318-d010)
then caught a changed refusal for ordinary sessions. Its repair changed
12 more code and test lines. The original refusal digest passed in the
isolated rerun. The planning case checks the planning command separately.
These 44 lines had executor review and the following checks.

- The [complete rerun](decisions.md#wo-318-d011) of
  `npm test -- --review --keep-going` passed 46 suites with 123 fresh
  tasks in 1 h 16 min. It also covered the [startup reader](decisions.md#wo-318-d003)
  for comma-separated effort assignments.
- After correcting [nine dispatch fields](decisions.md#wo-318-d012),
  `node scripts/terms.mjs branch` screened 77 changed files. It found
  zero refusal lines and zero context lines, so I read zero lines in
  context. `npm run test:docs -- --keep-going` passed all 29 suites in
  0 h 3 min. Its tree excluding this order's evidence matches the
  [phase record](handoff-1.json).

The local minor release target is v1.15.0 with compiler 0.47.0 and
skeleton 0.105.0. The [integration record](decisions.md#wo-318-d009)
retains both bases for final review. Independent verification and final
review remain separate dispatches.
