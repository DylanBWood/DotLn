# WO-316 implementation handoff

**Actor attestation:** {"harness":"codex-cli","harnessVersion":"0.173.0","model":"gpt-6.2-astra","effort":"max","source":"codex-session-readback"}

## Read before upgrading

Local release preparation gives each new assignment or collision decision a title with the target version and explains the choice in terms of the instance's own release. If `update --finish` finds a dirty checkout, it lists the paths to commit, move or remove before retrying. The usage for `npm run plan -- followups` gives the seven request fields, six disposition statuses and batch form for `--apply`.

## Acceptance

**Criterion 1:** met. The `release-preparation` suite ran the local release command in separate placeholder and collision fixtures. Both headings named the new target, the collision also named the old target, each rejection reason passed the order-reference check, and a repeat preparation preserved the decision file byte for byte. [Release controls and messages](decisions.md#wo-316-d004--name-both-kinds-of-prepared-release-decision)

**Criterion 2:** met. In the `launchpad` suite, a tracked edit and an untracked file each produced a named path and recovery instruction, exited 1 and kept `main` at its original commit. A staged rename reported both paths beside an untracked file. The clean retry advanced to the incoming commit. The export fixture also verified the guide's upstream links. [Update controls](decisions.md#wo-316-d002--show-gits-status-lines-in-the-update-refusal) · [Export recheck](decisions.md#wo-316-d008--close-the-review-ladder-after-both-export-rechecks)

**Criterion 3:** met. The `process-debt` suite checked the usage for every field and status and for the shared-revision batch form. A current seven-field request applied. Adding an eighth field refused the request and preserved the register revision. [Follow-up controls and usage](decisions.md#wo-316-d003--show-the-request-form-in-follow-up-usage)

## Validation and release

`npm test -- --review` passed on code identity `d37988cf64141c7f58baa3d04a898682ced7cc581f3bbb3807dbc5ca19134e96`. Its row was recorded at `2026-12-02T17:15:21.507Z` after 0 h 55 min. All 43 suites passed in one complete run of 118 fresh tasks, including the four declared preflights (`release-preparation`, `launchpad`, `process-debt` and `plan-refutation`).

`npm run test:docs` passed all 29 checks in 0 h 3 min. The row recorded at `2026-12-02T17:20:00.661Z` judged tree `f05a87242d718d33ef0b403f6ebc0644744c1ee0`, including the kit guide, core decision fragments, generated indexes, follow-up register and handoff. Its document tree `32dc76caa841e134fa8ee0683e1af5605b5538be` binds the result across this receipt in the order's own evidence.

Local preparation assigned the patch target `v1.9.1` from the ancestral `v1.9.0` tag. The three commands ship as kit scripts. `npm run sync` reported the generated operator page and every selected evidence edition current at closeout. `npm run publication:check` passed. Local `main` and `wo-316` both pointed at `01da6a1ad` before closeout. [Patch assignment](decisions.md#wo-316-d001--assign-application-target-v191) · [Generated page and release-note source](decisions.md#wo-316-d005--carry-the-generated-operator-page-for-the-patch)

The branch terms screen found zero refusal lines and zero context lines in the 25 changed files. There were zero context lines to read.

## Independent reviews

self-review: found 2; fixed 1; recorded 1; rounds 2; unreviewed 53 lines (round 2 decision, generated decision-index row and executor handoff)

Four `default` workers reported `gpt-6.2-sol` at `max`. Their reports are under `docs/control/local/reviews/WO-316/`.

- Round 1 judged tree `1b46a77deaa555647c60af9d60aab2d575a6ff55`. `round-1-criteria.md` found zero. `round-1-design.md` recorded one maintenance note. `round-1-consistency.md` and `round-1-combined.md` each found the same two broken guide links in an export. Marking the links and testing their exported destinations fixed the defect. The maintenance note is deferred under `FUP-7a051b4fad417bb5`; it reopens if the validator's accepted fields or statuses change or a request reveals a mismatch. [Round 1 judgments](decisions.md#wo-316-d006--keep-the-export-links-usable-and-record-the-usage-maintenance-note)
- Round 2 judged tree `2e7844f3229dc1d618f2b037c46fc34876eb3f38`. `round-2-consistency.md` and `round-2-combined.md` both confirmed the fix and found zero new issues. Round 3 was skipped because round 2 required no code edit. [Recheck judgment](decisions.md#wo-316-d008--close-the-review-ladder-after-both-export-rechecks)

**Process cost:** The executor counted four direct worker launches and six follow-up messages or rechecks against the 20-use cap. Three of those follow-ups supplied a missing result-envelope field. The session's dispatch-scoped `codex-transcript-counter` receipt carries token usage at its cutoff. Dollar cost was unavailable. [Recorder correction](decisions.md#wo-316-d007--supply-the-result-schema-to-direct-reviewers)
