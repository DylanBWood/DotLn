# A reached daily figure no longer tells a session to end its turn

Where an instance sets `spend.daily` in `docs/control/budgets.json`, every prompt's facts carry a line with the day's use beside that figure. Until now, once the use reached the figure, that line told the session to finish the step in hand, write the standing and end the turn, and the executor's rule on stopping said the same. A figure in tokens counts cached input, so it is reached early in a working day, and sessions stopped to wait for the operator with their work unfinished.

At or above the figure the line now ends "The daily figure is reached. It is stated for the operator and ends no turn: go on with the order." The executor's rule now opens "A day's figure in a prompt's facts ends no turn." It still says, as before, that an executor stopping with its order unfinished finishes the step in hand and writes `docs/evidence/WO-NNN/standing.md`. Below the figure the line is unchanged byte for byte. Nothing new refuses, and how the day's use is counted or priced is unchanged.

What changed:

- `renderDailyUse` in `packages/skeleton/src/observed-facts.ts`: the appended sentence and the function's comment.
- The `standing-file` rule in `packages/skeleton/src/loadouts/contributor.ts`: its opening. Both emitted executor roots go from 43,226 to 43,222 bytes, and the other twelve role roots are unchanged.
- Three cases pin the new texts. They add a below-the-figure row and a guard that no sentence naming a day's figure ends a turn.
- The kit guide and product 07 describe the line and the standing file this way. The rule table row, the hook wrappers and the harness manifest are regenerated.
- `@dotln/skeleton` 0.94.1, in release v1.4.1 (patch).

Validation: the complete review run passed all 44 suites at code identity `3ebffa84b744` in 0 h 18 min, and verification VER-001 passed. Each changed case fails at the base, as the [handoff's controls](../../evidence/WO-297/handoff.md) show. The final review's completion consumes a passing `npm run test:docs` row for this exact tree.

Limits: no starter at this tree has recorded a session going on at the figure or stopping on an explicit pause. The export refuses an uncommitted tree, so that episode is deferred to the starter this release's close refreshes ([WO-297-D005](../../evidence/WO-297/decisions.md#wo-297-d005--the-starter-episode-is-not-recorded-in-this-phase-the-export-refuses-this-tree)). The sentence "go on with the order" reaches every role's prompts, including roles that hold no order, because the order fixes that sentence byte for byte. No setting restores the old stop at the figure. Two notes are boarded as follow-ups. The executor-root case's guard admits "ends its turn" ([WO-297-D010](../../evidence/WO-297/decisions.md#wo-297-d010--final-review-the-executor-root-cases-sentence-guard-is-narrower-than-its-comment-and-is-boarded)). The work-order map's row for this order says less than the rule does ([WO-297-D011](../../evidence/WO-297/decisions.md#wo-297-d011--final-review-the-work-order-maps-wo-297-row-says-less-than-the-rule-does-and-is-boarded)).

Upgrading: an instance that set both `spend.daily` figures to null, or removed the key, to keep its sessions working may set its figure again.

Reports: [verification VER-001](../../verifications/WO-297/VER-001.md), [final review FINAL-001](FINAL-001.md) and [the order's decisions](../../evidence/WO-297/decisions.md).

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-11-29T14:56:23.892Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-297/executor | 2 h 17 min | unknown | unknown | 367 | 736 | 0 | 0 |
| WO-297/verifier | 0 h 11 min | 7,944,418 | unknown | unknown | 64 | 0 | 0 |
| WO-297/reviewer | 0 h 0 min | unknown | unknown | 71 | 76 | 0 | 0 |
| WO-297/router | 2 h 20 min | 1,382,508 | unknown | 21 | 32 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-297.

Against WO-287, the previous closed order: wall clock 26 h 52 min less; tokens unknown; USD unknown; commands 3,256 fewer; steps 3,890 fewer; bound stops unchanged; bound acceptances 3 fewer.

<!-- dotln-process-meter:end -->
