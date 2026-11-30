# A drive names a reviewed branch nobody pushed, and an instance's publish is no longer refused over a sign-off

A final review records its pass, which closes the order, and publishes after it. Until now a drive and `resume: status` told the operator to merge the reviewed pull request whenever an order was closed and not merged, whether or not any branch had been pushed. Separately, `npm run worktree -- publish` refused every commit whose author the root does not name as its own unless the commit carried a sign-off. A new instance names no author, so its own commits were refused, and the rule was not a stop its owner could set.

This change does three things:

- **A reviewed branch with no publication record is named.** For a closed, unmerged order in a main checkout that has an `origin`, the route now stops as `awaiting-publish` where this clone holds no record that the kit published a reviewed branch. For the order's own branch that means no remote-tracking ref and a tip that `origin/main` does not hold. For a registered target's branch it means no opened pull request in the order's log of target publications and a base that does not hold the reviewed change. The stop names each such branch and prints its `worktree publish` command, and it never says `merge`. Plain `resume: status` prints the same route. Every state the route cannot decide stays `awaiting-merge`, as before.
- **A reviewer does not retry a declined publish.** The reviewer's root now says that a publish a stop or the host declines is not tried again in any form: the reviewer says what declined it and gives the operator the command. The router's list of stops gains `awaiting-publish`.
- **The contributor sign-off is a stop an owner sets.** `contribution-signoff` is a row of the table of stops. Core keeps `refuse`, and its refusal now names the stop and the line that lowers it. An exported instance defaults to `advise`: the publish prints each commit's judgment and one advisory and goes on, and a root that names no author of its own gets one line saying so and no commit judged. `off` judges and prints nothing.

What changed:

- `scripts/lib/drive-route.mjs` reads the two publication records and the base state, with bounded local Git reads and no fetch. In a partial clone of a target it rules the change out from history alone or leaves the route at `awaiting-merge`. A completed final review's kept refusal is retired once its pass is committed on the order's branch, so an attended commit and push move the stop from refused to publish to merge.
- `scripts/lib/contributions.mjs` and `scripts/worktree.mjs`: the publish asks the stop's level before `gh` and before any push. The notice a worktree start prints follows the same level. The publish's push now leaves the branch's tracking ref in a single-branch clone too, since that ref is the record the route reads.
- `packages/skeleton/src/stops.mjs` and `packages/skeleton/src/loadouts/contributor.ts`: the row, the reviewer's sentence and the router's stop. The emitted roots, hooks, manifest and features page are regenerated.
- `scripts/launchpad.mjs`: an export rewrites a carried guide's link titled `Core evidence` to the upstream pointers in `UPSTREAM.md`, so the three new citations lead somewhere in a kit that does not carry core's evidence.
- The kit guide, product 07 and the operator reference describe the stop, the sign-off levels and what the operator types.
- `@dotln/skeleton` 0.95.0 with the console's pin, in release v1.5.0 (minor).

Validation: the complete review run passed all 45 suites, 122 tasks run fresh, at code identity `a6ac76a3aac2` in 1 h 6 min. [Verification VER-001](../../verifications/WO-298/VER-001.md) passed with every criterion met and reproduced both controls of criterion 1 against the base's route module. This review ran each criterion's cases alone and they pass ([probes](../../evidence/WO-298/final-001/results.md)). Integration took in nothing, since the branch already stood on `main`. The review's completion consumes a passing `npm run test:docs` row for this exact tree.

Limits:

- The route decides two states from what the kit's own publish leaves in this clone. A branch pushed from another clone or by a plain `git push`, and a target published with the request-file form, read as never published. A draft pull request, a tracking ref behind the branch's tip and an unreadable log stay `awaiting-merge`.
- The reviewer's root still names the publish as `npm run worktree -- publish`, the printed commands use that spelling, and the emitted allow list admits `node scripts/worktree.mjs publish`. The order before this one records the host denying the first spelling, and its follow-up for planning to give the publish one spelling is not yet disposed ([WO-297-D012](../../evidence/WO-297/decisions.md#wo-297-d012--critical-errors-the-reviewed-branchs-publish-was-run-in-a-spelling-the-projects-allow-rule-does-not-cover-and-the-denial-was-repeated-and-reported-where-its-cause-could-be-read)). With the new sentence a reviewer whose publish is denied hands the command over. This review published in the allowed spelling ([WO-298-D018](../../evidence/WO-298/decisions.md#wo-298-d018)).
- Nothing observes whether a reviewer declines to retry. The sentence is role text.
- The reviewer's root with the instruction file is 45,506 bytes against a ceiling of 45,385, boarded for optimization ([WO-298-D005](../../evidence/WO-298/decisions.md#wo-298-d005)).
- The drive of this order stopped after its executor phase and launched no verifier. Its one driver process judged the newly emitted reviewer root against the role loadout it had loaded before the executor changed it, and read drift. `main` holds that defect, any order that changes an emitted role rule meets it, and it is boarded with a reproduction ([WO-298-D017](../../evidence/WO-298/decisions.md#wo-298-d017)). Verification and this review ran attended.
- A released order whose last drive kept a refusal still reads `dispatch-refused`, as on `main` ([WO-298-D015](../../evidence/WO-298/decisions.md#wo-298-d015)). An export rewrites only links titled `Core evidence`, and the guides' other links into core evidence are carried as before ([WO-298-D016](../../evidence/WO-298/decisions.md#wo-298-d016)).

Upgrading: an exported instance's publish is advised over a missing sign-off and goes on. To require sign-offs there, set `"stops": { "contribution-signoff": "refuse" }` in `dotln.config.json`. Core's level is unchanged.

Reports: [verification VER-001](../../verifications/WO-298/VER-001.md), [final review FINAL-001](FINAL-001.md) and [the order's decisions](../../evidence/WO-298/decisions.md).

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-11-30T00:10:04.009Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-298/executor | 4 h 26 min | unknown | unknown | unknown | 568 | 0 | 0 |
| WO-298/verifier | 0 h 34 min | 31,932,226 | unknown | 102 | 144 | 0 | 0 |
| WO-298/reviewer | 0 h 0 min | 101,776 | unknown | 65 | 94 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-298.

Against WO-297, the previous closed order: wall clock 2 h 16 min more; tokens unknown; USD unknown; commands 292 fewer; steps 606 fewer; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
