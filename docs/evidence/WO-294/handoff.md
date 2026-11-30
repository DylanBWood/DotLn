# WO-294 repair handoff

**Actor attestation:** {"harness":"codex-cli","harnessVersion":"0.172.0","model":"gpt-6.2-astra","effort":"max","source":"codex-session-readback"}

The repair addresses the linked-checkout failure in VER-001. After Git removed the checkout where a drive began, the retained fixture read the active phase, explained the missing account and delivered `resume: next` to the order's worktree again. An existing primary account resurfaced in the two-account fixture. When Git had deleted the only account, the next drive started at attempt 1. [Verification finding](../../verifications/WO-294/VER-001.md#finding) · [Repair evidence](decisions.md#wo-294-d015)

A linked owner now records its Git registration. The tests moved the original owner, reused its path and took the replacement checkout offline. Its empty registration could not claim the drive. Taking the genuine owner offline produced the full relative recovery path in status, why and the drive command. Remounting it restored the account. Earlier path-only records acquire their registration on the next linked write. A mixed-version probe also checked that the control plane can route an order whose older reader still reports a stale refusal. All phase launches in these repair checks used a stand-in host. [Review findings and corrections](decisions.md#wo-294-d016)

Main can also read, drive and integrate an order whose own kit admits later configuration. The control plane is the checkout holding main when available, or the primary checkout otherwise. Local release preparation confirmed v1.5.1. The staged skeleton version is 0.95.1 with the console's exact dependency and the workspace lock. [Changed sites and commands](decisions.md#sites-exercised)

## Acceptance criteria

**Criterion 1:** met. With both a later section and a later elected feature admitted by the order's own kit, main's `drive.mjs status` exited successfully and found the active order in its relocated control directory. The same command at the base refused the later section. [Fixture controls](decisions.md#wo-294-d004)

**Criterion 2:** met. The fake host's independent launch record contains one `resume: next` in the order worktree. The launch used the control plane's sandbox election even though the order elected a different level. The base refused the configuration before launch. [Drive and budget reads](decisions.md#wo-294-d003)

**Criterion 3:** met. Main's `scripts/worktree.mjs integrate WO-998` ran from the order worktree with the phase's launchpad environment and a conflict-free fixture. It exited successfully, kept the order's configuration, completed its receipt and made main's tip an ancestor of the order branch. The base refused the later section. The active plan-first target also resolved its own binding, documents and HEAD. A separate target closeout checked that an order running its own script reads its own settings. [Integration control](decisions.md#wo-294-d009) · [Plan-first projection](decisions.md#wo-294-d010) · [Closeout](decisions.md#wo-294-d011)

**Criterion 4:** met. With the primary on a planning branch and no checkout holding main, status exited successfully and reported the order's active phase. The fixture retained the older order's route failure and observed the fallback from the driver. The base failed to find a control plane. [Off-main route](decisions.md#wo-294-d006)

**Criterion 5:** met. In that topology the fake host recorded one launch of the next phase in the registered target. The saved drive record appeared under `local/drives/WO-999.json` in the primary checkout's configured control directory. The base failed before the launch. Native Codex entry in an already-open older order can still run that order's older resolver after launch. Qualification of that subsequent step is recorded separately. [Native entry follow-up](decisions.md#wo-294-d008)

**Criterion 6:** met. A checkout running its own `node scripts/harness.mjs check` refused an unknown section, named the key and exited nonzero on both the base and the candidate. Giving that fixture's strict reader the roots-only implementation made the assertion fail. The candidate also refused the same input at its own integration CLI. [Strict-validation control](decisions.md#wo-294-d004) · [Local integration boundary](decisions.md#wo-294-d009)

**Criterion 7:** met. The complete `npm test -- --review` row at `2026-11-30T07:57:52.712Z` passed all 46 suites and ran all 123 tasks afresh at code identity `770fb909ea23999a8ad6a730a7dff4973f0c7a88a222f8bac9e5d83c853e12cf`. The selection covers plain `npm test` and all five preflight suites. At that code identity, `npm run test:docs` passed all 29 suites afresh at `2026-11-30T08:01:46.211Z`. Its document tree excluding this order's evidence is `91dd6460d05fb97bac705d80ae83430ac758e1c4`. Publication checks passed with 265 product headings indexed and both editions current.

## Independent review

self-review: found 2; fixed 2; recorded 0; rounds 1; unreviewed 159 lines (source and test insertions and deletions after the single combined repair review, including fixture updates)

The `default` Codex worker reviewed tree `ec143e4f6460a8b91efac788bfd991742c13e06f` against verification tree `b32b9a8108274d0c4302742efa0c65dd7c7472ba`. Its report is `docs/control/local/reviews/WO-294/repair-3/since-b32b9a810827/round-1-combined.md`. I replayed its two original failure probes after fixing them, then ran the complete gate. This repair used one of 20 available worker uses. The launch selected `gpt-6.2-sol` at `max`. The worker had no independent settings readback. [Dispositions and remaining compatibility limit](decisions.md#wo-294-d016)

The repair outcome matches the verifier's rule. A removed owner releases its claim, and an offline owner can be identified and restored. [Repair decision](decisions.md#wo-294-d015)

The branch terms screen for the repair reported zero refuse lines and zero context lines. I read 0 context lines.

**Process cost:** The complete run took 0 h 50 min and the document run took 0 h 3 min. The `codex-transcript-counter` supplied dispatch-scope token counters at entry and through the handoff read at `2026-11-30T08:01:48.861Z`. Monetary cost was unavailable.

## Implementation review history

The implementation's three rounds found 16 distinct issues, fixed 15 and recorded one. Its last changes comprised 123 lines after independent review, including eight for the target closeout gate repair.

Nine native Codex reviewer reports used the selected `gpt-6.2-sol` model and `max` effort. Effective worker settings were unavailable. Reports are under `docs/control/local/reviews/WO-294/`.

| Round | Reviewed tree | Reports | Findings and disposition |
| --- | --- | --- | --- |
| 1 | `40b5c41c5b0e68cb5da40b011d0344b7782ed7cb` | `round-1-criteria.md`, `round-1-design.md`, `round-1-consistency.md`, `round-1-combined.md` | 19 raw, 11 distinct. Fixed ten. Recorded one claimed local integration regression after the base and candidate both refused the input. [Judgments](decisions.md#wo-294-d005) |
| 2 | `18a19eb546fb2a211adc53f4d7a7daaa5a4e4b35` | `round-2-criteria.md`, `round-2-design.md`, `round-2-consistency.md`, `round-2-combined.md` | Five raw, four distinct. Fixed all four. The native entry observation has its own follow-up. [Judgments](decisions.md#wo-294-d007) |
| 3 | `fd1f398dfefc1c3c9486332c93518b8c4419eeb5` | `round-3-combined.md` | All five rechecks held. Fixed its one new finding and replayed the active plan-first case, the qualified integration and the strict local controls. [Judgment](decisions.md#wo-294-d010) |

The first complete run exposed a disagreement between the target's own integration and its briefing about what changed. The isolated reproduction and the next complete run passed after the integration used its executing kit's settings. The second complete run passed 45 of 46 suites. Two discovery subprocesses timed out during skeleton and both original cases passed individually. The final complete run exercised skeleton again with the same limits and code and passed. The cause of the intermittent timeouts remains unknown. [Closeout repair](decisions.md#wo-294-d011) · [Discovery evidence](decisions.md#wo-294-d012)

The first document gate found a direct decision link in the kit guide’s First steps entry point. That section now links to the standing checkout guidance. The merge section carries the original decision citation through to the exported guide. [Document recovery](decisions.md#wo-294-d013)

The outcome matches the initial goal. The later order can use its new settings, main can operate on that order's files, and an operator can start the drive while the primary is on a planning branch. The base fixtures demonstrate the cost of leaving the two refusals in place. [Design and controls](decisions.md#wo-294-d003)

The implementation's three complete runs took 0 h 44 min, 1 h 8 min and 0 h 10 min. Reusing results at the unchanged identity allowed the last run to repeat the timed-out suite while retaining the completed coverage. Its two document runs took 0 h 2 min and 0 h 3 min. Its usage receipt was read at `2026-11-30T04:36:01.310Z`.
