# WO-293 verification 001: probes

The record behind [VER-001](../../verifications/WO-293/VER-001.md), written
by the verifier on 2026-11-30. Every probe ran alone under
`node scripts/harness.mjs bounded`, from the repository root, against
disposable fixtures under the system's temporary directory. None changed
the implementation. The probe scripts are in
[verification-001/](verification-001/). Each resolves the repository from
its own location, so it runs again in any checkout of this tree.

**Subject.** Branch `wo-293` at `e0a7049f8` with the order's uncommitted
change. Its code identity is
`dc57334f48367a24f0798e35d687fb2db8ca01a8291be56968d0d678808f9009`, which
`gateCodeIdentity` gave for the working tree before this record was written.
That is the identity of the executor's complete `npm test -- --review` row
(gate `816e4129-181d-4076-9388-2b8f14d963b1`) and its structural row. The
handoff's checkpoint is `refs/dotln/checkpoint/WO-293/4`. Since the handoff,
only the order's control log (the `VerificationRequested` event) and the
generated projections have changed.

## The criteria's own commands, each alone

Each ran as the order states it, with the case name as the pattern. Every
selected case passed and none failed.

| Criterion | Command's pattern and file | Cases |
| --- | --- | --- |
| 1 | `WO-293 criterion 1`, `scripts/test-judgments.mjs` | 8 of 8 |
| 2 | `WO-293 criterion 2`, `scripts/test-judgments.mjs` | 14 of 14 |
| 3, 4 and 6 | `WO-293 criterion [346]`, `scripts/test-judgments.mjs` | 12 of 12 |
| 5 | `WO-293 criterion 5`, `scripts/test-drive.mjs` | 19 of 19 |
| 7 | `WO-293 criterion 7`, `packages/skeleton/dist/test/executor-supports.test.js` | 3 of 3 |

The executor's further cases also passed when re-run: the seven other
`WO-293` cases of `scripts/test-judgments.mjs` (simultaneous results,
final-review retries, both waiver-retraction retries, the real worktree's
level, the release from linked main and the portable tracked projection);
`WO-293 a denial after a judge records a hold preserves its release`, the
router stop table, the repair-bound case, the repair-loop driver case and
the three `WO-287 criterion D4` cases of `scripts/test-drive.mjs`; and
`WO-287 criterion D1` of `scripts/test-harness.mjs`, which reads every
phase's refusal, `held` included.

Both emitted router roots are 11,754 bytes. At `e0a7049f8` they were
11,788. Each holds `held, judgment-bound` once and no longer holds
`three verification failures`. No other role's root changed.

`npm run format:check` passed on the whole tree.

## The verifier's probes

Each varies something the executor's fixtures held constant. A fixture is
a fresh Git checkout that copies the real `scripts/resume.mjs`,
`scripts/lib` and the inputs of
`scripts/test-verification-review.fixture-inputs.json`, as the executor's
`checkout` helper does ([fixture.mjs](verification-001/fixture.mjs)).

### S1: a richer failing report

[s1-returned.mjs](verification-001/s1-returned.mjs). The order has three
criteria. The operator's capture waives criterion 3. The report judges 1
met, 2 plainly unmet and 3 `unmet, waived by` the waiver's ordinal. Its
findings block holds a blocking finding with a criterion basis, a
follow-up, a blocking finding with a regression basis and a blocking
finding with no basis.

| Observed | Expected by the design |
| --- | --- |
| `judgment` `{"failed": 1, "ceiling": 3, "level": "refuse"}` | the count plus one, the ceiling and core's level |
| `returned.criteria` `["2"]` | only the plainly unmet criterion, not the waived or met ones |
| `returned.findings` `F1` (`{"criterion": "2"}`), `F3` (`{"regression": …}`), `F4` (`null`) | the blocking entries with their bases, `null` where none is given, and no follow-up |
| `returned.report` `VER-001` | the report's id |
| text status before any failure: `- Judgments: 0 failed of a ceiling of 3.` | the count line for an order that is not held |

### S2: the third failure is a final review

[s2-final-hold.mjs](verification-001/s2-final-hold.mjs). Three rounds of a
passing verification and a failed final review, with repairs between them.
The executor's cases hold at a third failed verification.

| Step | Observed |
| --- | --- |
| `FINAL-003` fail | event `judgment` 3 of 3 at `refuse`; output names the hold and the release command |
| status | phase `held`; `judgments` `{"failed": 3, "ceiling": 3, "level": "refuse", "held": true}`; no next action; the five off-ramps in the order the design lists; route stop `held` |
| text status | `- Judgments: 3 failed of a ceiling of 3; held.` and the release line |
| identical retry of `final-review-result fail` | `Already recorded FINAL-003: fail.`, nothing appended |
| `final-review-result pass` for it | refused, naming `FINAL-003` |
| `verify`, `final-review` while held | refused, naming the `accept-overrun failedJudgments` release |
| `accept-overrun failedJudgments --ceiling 4` | phase `needs-fix`, ceiling 4, next action `fix` |
| the judge's identical retry after that release | still adopted, nothing appended |
| repair, then `VER-004` fail | `judgment` 4 of 4 at `refuse`; phase `held` again, its source `VER-004` |
| two simultaneous `--ceiling 6` releases | one recorded; the other refused with `count 4, ceiling 6` |

### S3 to S5: off-ramps while held, acceptance variants and a legacy log

[s3-offramps.mjs](verification-001/s3-offramps.mjs).

| Input | Observed |
| --- | --- |
| held at 3, then `waive 1` from the operator's capture | recorded; the order stays `held` with no next action |
| then `withdraw --disposition superseded` | phase `withdrawn`; route `off-ramp` |
| then `activate` of a changed revision with a reactivation note | phase `active`; `judgments.failed` 0 |
| `accept-overrun failedJudgments` in `verifying` at count 0 | refused: `no reached judgment bound to extend: count 0, ceiling 3` |
| held at 3: `--ceiling 3.5`, `0`, `-1` | each refused with its own remedy |
| held at 3: `accept-overrun wallClockMs` | refused, naming the `failedJudgments` release |
| held at 3: `--ceiling unlimited` | phase `needs-fix`; ceiling `null`; text `of a ceiling of unlimited.` |
| then another acceptance | refused: `count 3, ceiling unlimited` |
| three failed verifications written without `judgment`, core's level | phase `needs-fix`; route stop `judgment-bound`; `fix` legal for an attended session |
| attended `fix` | phase `repairing`; route still `judgment-bound` |
| `repair-complete` | phase `ready-to-verify`; route `verify` |
| `VER-004` fail | `judgment` 4 of 3 at `refuse`; phase `held`, the order's own known issue that an order past three is held at its next failure |

### S7: the real corpus

[s7-corpus.mjs](verification-001/s7-corpus.mjs) folded every control
segment of this checkout through the base fold (extracted from
`e0a7049f8` with `git archive`) and through the candidate fold. It also
folded WO-288's untracked log in that order's own worktree
(`wt:docs/control/orders/WO-288.jsonl`), a total of 210 logs.

- Neither fold refused any log.
- No log's phase differs, and no field of the base's state changed value.
  The candidate only adds fields.
- No log folds to `held`, so no order is held after the fact.
- 110 logs record at least one failed judgment.
- WO-288 folds to `repairing` with 15 failed judgments, its last `VER-015`.
  Its next failed judgment under this code would be the sixteenth, as the
  order says.

### S8: working directory, a race and an unknown level

[s8-cwd-race.mjs](verification-001/s8-cwd-race.mjs).

- An identical retry of `verification-result fail`, run from `docs/` after
  the first ran from the root, was adopted. One completion remained.
- In six fresh fixtures, the third failed verification and an owner's
  `--ceiling 4` acceptance started together. In four, the acceptance ran
  first and was refused (`count 2, ceiling 3`), and the result then held
  the order. In two, the result ran first and held the order, and the
  acceptance then released it to `needs-fix` at ceiling 4. Every run ended
  in one of those two states, and none left a torn or inconsistent log.
- `"stops": {"judgment-bound": "maybe"}` printed the configuration's own
  advisory, and the failed result recorded `level` `refuse`, the kit's
  default.

### S9: the owner's release needs the owner's captured words

[s9-capture.mjs](verification-001/s9-capture.mjs). The fixture order is
held at 3 by a completion written as the result command writes it. Each
attempt below is refused, the order stays `held` and no acceptance is
appended.

| Attempt | Refusal |
| --- | --- |
| no `--capture` or `--capture-hash` | the command's usage line |
| a digest that does not match the capture | `operator capture hash mismatch` |
| a capture file outside the ignored intake root | `requires --capture <path> naming an ignored capture under docs/intake/` |
| no actor flags | the command's usage line |

## Variations that do not apply

- **A target order's result.** The two result commands read the level
  from the launchpad, as every stop is read, and the tracked projection's
  portability has the executor's own case, which passed. No registered
  target repository was available to drive end to end.
- **A host without a C compiler.** The new lock uses the native helper
  `main` already needs for drives, releases and the bounded wrapper. No
  such host was available.
- **A Codex or Copilot session.** The result commands were run as plain
  processes. The executor's own completion ran under Codex with the lock
  in place.
- **A paths-introduced-by-a-repair attack.** This is the order's first
  verification.
