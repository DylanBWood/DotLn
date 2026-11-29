## Release overview

DotLn v1.4.1 stops a reached daily figure from telling sessions to end their turn. Where an instance declares what a day may use, the line in each prompt's facts now says, at or above the figure, that the figure is reached and that no turn ends for it. The executor's rule on stopping no longer gives the figure as a reason to stop. This matters to any instance with a daily figure. A figure in tokens counts cached input, so it was often reached early in the day, and sessions then waited on the operator with their work unfinished.

## Read before upgrading

- A reached daily figure no longer tells a session to end its turn. At or above `spend.daily` in `docs/control/budgets.json`, the day's line ends "The daily figure is reached. It is stated for the operator and ends no turn: go on with the order." The figure still refuses nothing, and no setting restores the old instruction to stop.
- An instance that set both `spend.daily` figures to null, or removed the key, to keep its sessions working may set its figure again.

## Substantive changes

- **What a session is told at the day's figure.** The prompt hook adds the day's line to every prompt's facts in every role. At or above the figure, by the dollar estimate or by the least token count the day is known to have used, the line now states that the figure is reached for the operator and ends no turn. Below the figure the line is unchanged byte for byte.
- **The executor's rule on stopping.** The rule now opens "A day's figure in a prompt's facts ends no turn." An executor that stops with its order unfinished still finishes the step in hand, writes `docs/evidence/WO-NNN/standing.md` and ends the turn, and the rest of the rule is unchanged. The executor's root is 4 bytes smaller.
- **Guides.** The kit guide's "Pace an order across days" and the execution guide's passage on the standing file describe the line and the standing file this way.

## Progressive polish

The installed hook wrappers and the harness manifest are regenerated, and only their snapshot references and hashes change. The rule table row for the standing-file rule, the operator commands page and the publication edition's source lock are regenerated too. `@dotln/skeleton` moves to 0.94.1, and the console's pin moves with it. Three test cases carry the new texts.

## Evidence and compatibility

- **Compatibility:** a patch. No command, record shape, export or type changes. `@dotln/skeleton` 0.94.1; every other component is unchanged.
- **Verification:** the complete review run passed all 44 suites at code identity `3ebffa84b74446d28cebb72dbd38cac27018335325f1c261e89e999e789e5b68` in 0 h 18 min. [Verification VER-001](../../verifications/WO-297/VER-001.md) and [final review FINAL-001](FINAL-001.md) passed, and each changed case fails at the base ([controls](../../evidence/WO-297/handoff.md)).
- **Known limitations:** no starter at this release has yet recorded a session going on at the figure or stopping on an explicit pause, and that episode is deferred to the starter this release's close refreshes ([decision](../../evidence/WO-297/decisions.md#wo-297-d005--the-starter-episode-is-not-recorded-in-this-phase-the-export-refuses-this-tree)). The sentence "go on with the order" reaches roles that hold no order too.
- **Source:** tag `v1.4.1`, whose annotated message carries the release manifest and the reviewed product-gate row. [The order's decisions](../../evidence/WO-297/decisions.md) record each changed text before and after.
