# WO-298 implementation handoff

**Actor attestation:** {"harness":"codex-cli","harnessVersion":"0.172.0","model":"gpt-6.2-sol","effort":"max","source":"codex-session-readback"}

## Candidate

The local release preparation assigned v1.5.0. The skeleton advances to 0.95.0, and the console's exact skeleton dependency and workspace lockfile follow that pin. The drive and plain status name an unpublished reviewed branch and its attended publish command when local evidence establishes absence. The installed reviewer stops after a declined publish. The contribution sign-off stop defaults to `refuse` in core and `advise` in an exported instance.

The gate exercised publication through local fixture remotes and a synthetic forge. The shipped inline evidence links resolve through the export's upstream pointer page. The reviewer root with its instructions measured 45,506 bytes against a 45,385-byte ceiling. [Decisions and follow-ups](decisions.md)

## Acceptance criteria

**Criterion 1:** met. The `harness-fixtures` cases in `scripts/test-drive.mjs` cover an absent launchpad tracking ref, an absent target publication log, an opened target pull request, a launchpad without origin, launchpad ancestry on the remote-tracking base, and a merged target without a publication log. Tests check both branch-specific publish commands, the attended commit and push sequence, the closed-order status route, and a records-only commit of a target reviewed at its activation base. The worktree suite also exercises Git's tracking ref after a push from a narrow clone. [Baseline controls and observed routes](decisions.md)

**Criterion 2:** met. The `harness-fixtures` cases in `scripts/test-harness.mjs` read the emitted reviewer and router roots for both host directories and assert the required declined-publish sentence and `awaiting-publish` stop.

**Criterion 3:** met. The `worktree` suite runs the real no-`gh` publish preflight with one unsigned commit: `refuse` names the stop before the push, `advise` names the failed commit once with a declared roster, `advise` reports the missing roster once with no commit judgment, and `off` reaches the next prerequisite without sign-off output.

**Criterion 4:** met. The `configuration-root` suite runs the features list in core and an exported root and checks the new `contribution-signoff` row at `refuse` and `advise`, respectively. [Feature stops](../../control/FEATURES.md)

**Criterion 5:** met. The fresh `npm test -- --review --keep-going` row recorded at `2026-11-29T22:49:50.939Z` passed all 45 suites across 122 freshly executed tasks. Its review selection covers plain `npm test` and the six declared preflight suites at code identity `a6ac76a3aac25108835882048ed9d7cc4ffe2aecc388cf0c63e392ec1bc68e94`. At the same code identity, `npm run test:docs` passed all 29 suites at `2026-11-29T23:01:25.691Z`. Its document row binds tree `aaa358d269666c0ff5e66e7941a8ffcdee949a67` with this order's evidence directory excluded.

## Review and gate evidence

self-review: found 22; fixed 18; recorded 4; rounds 3; unreviewed 124 lines (final-round repairs and plain-status gate repair, counted as source and test insertions and deletions)

The counts combine distinct findings within each round. The worker table's `default` Codex helper delivered nine reports with command-selected `gpt-6.2-sol` at `max`. Effective worker readback was unavailable. Three earlier native launch attempts produced no review judgments and count as uses.

- Round 1 reviewed `7a618ed83dfd00d50b0c809d155874cc3184c994`. Four reports in `docs/control/local/reviews/WO-298/` are `round-1-criteria.md`, `round-1-design.md`, `round-1-consistency.md` and `round-1-combined.md`. They reported 22 raw findings, 13 distinct. Ten were fixed and three recorded. [Round 1 judgment](decisions.md#wo-298-d007)
- Round 2 reviewed `f8dc51e0ecff70bf5ba3d59b119d5e4866ffb35d`. The four reports in the same lane are `round-2-criteria.md`, `round-2-design.md`, `round-2-consistency.md` and `round-2-combined.md`. They reported seven raw findings, six distinct. All six were fixed. [Round 2 judgment](decisions.md#wo-298-d009)
- Round 3 reviewed `19817ed6decc8074cc9a612acc4f5e9968127066`. The report is `docs/control/local/reviews/WO-298/round-3-combined.md`. Two of its three findings were fixed. The reference-style citation note was recorded as a follow-up. [Round 3 judgment](decisions.md#wo-298-d011)

The first complete run stopped on a missing locked archive in the offline export fixture. The second found that plain status printed the publication command before the target-records recovery prompt. The original export fixture passed with its worktree cache populated, and the original recovery fixture passed after restoring that prompt's position. The final complete row recorded both outcomes on the candidate. [Gate recovery decisions](decisions.md#wo-298-d012)

The first document run required the kit entry point to link through a standing section and identified missing control prefixes in twelve decision entries. The entry point now reaches the same publication decision through the pull request merge section, and the decision entries carry their dispatch prefix. [Document recovery](decisions.md#wo-298-d014)

The branch terms screen returned zero refuse lines and zero context lines. I read 0 context lines.

**Process cost:** The three complete review runs lasted 0 h 44 min, 0 h 18 min and 1 h 6 min. The final run included 0 h 1 min of host-lane wait. Using the recovered cache preserved the offline check and let the second run expose the remaining source regression. The document runs lasted 0 h 2 min and 0 h 3 min. The harness usage receipt provides session-cumulative `codex-transcript-counter` data through `2026-11-29T23:01:27.320Z`. Dollar cost and the wrapped-command count were unavailable.
