# WO-298 verification 001: probes and their output

Run on 2026-11-29 from 23:24 UTC at code identity `a6ac76a3aac25108835882048ed9d7cc4ffe2aecc388cf0c63e392ec1bc68e94`, on Node 26.9.0. Each test case and probe script ran alone under `node scripts/harness.mjs bounded --`; the status, features, byte-count and gate-row reads ran directly. `<scratch>` stands for this session's scratch directory, which is outside the repository. The probe scripts beside this file take the repository's root as their first argument and import the kit's own fixture helpers from it.

## Criterion 1: the named cases, the base and the planted faults

The eight cases whose names begin `reviewed publication:` in `scripts/test-drive.mjs` passed on the candidate (8 of 8). The accounts they printed:

```text
launchpad branch absent: awaiting-publish
Launchpad branch wo-999 has no record in this clone. In the launchpad checkout, supply the reviewed values and run:
  npm run worktree -- publish WO-999 --title "<title>" --body-file <contained-reviewed-body-path>
main has no origin: awaiting-merge
The operator merges the reviewed pull request(s), then types the same drive phrase again.
target log absent: awaiting-publish
Target branch wo-999 has no record in this clone. In the launchpad checkout, supply the reviewed values and run:
  npm run worktree -- publish WO-999 --target-worktree --branch <type>/<slug> --title "<title>" --body-file <contained-reviewed-body-path>
target opened: awaiting-merge
target in base: awaiting-merge
target unchanged: awaiting-merge
```

The controls substitute one module's source in memory and write nothing to the repository. `substitute-register.mjs` serves a named file in place of `scripts/lib/drive-route.mjs` to the test process:

```sh
VERIFY_SUBSTITUTE='{"/scripts/lib/drive-route.mjs":"<scratch>/<substitute>.mjs"}' \
  node scripts/harness.mjs bounded -- node --import docs/evidence/WO-298/verifier-001/substitute-register.mjs \
  --test --test-name-pattern '^reviewed publication: (launchpad branch absent|main has no origin|target log absent|target opened|target in base)$|^target roots derive from the registered order' \
  scripts/test-drive.mjs
```

The sixth name selects the existing case that holds the fifth row's assertion (`The same bases read with no events have no pass to find there.`), whose text the change leaves as the base has it.

| Substitute | Row 1, launchpad branch absent | Row 2, target log absent | Row 3, target opened | Row 4, main has no origin | Row 5, existing case | Row 6, target in base |
| --- | --- | --- | --- | --- | --- | --- |
| none (the candidate) | pass | pass | pass | pass | pass | pass |
| the base's module (`git show HEAD:scripts/lib/drive-route.mjs`, with the one export the candidate's other modules import from it appended) | fail: `awaiting-merge`, expected `awaiting-publish` | fail: `awaiting-merge`, expected `awaiting-publish` | pass | pass | pass | pass |
| fault A, `make-faults.mjs`: stop as `awaiting-publish` whenever the order is closed and not merged | pass | its first assertion passes and a later one in the same case fails | fail | fail | fail | fail |
| fault B, `make-faults.mjs`: the target question asks the log alone | pass | its first assertion passes and a later one in the same case fails | pass | pass | fail | fail |

## Criterion 1: what the fixtures held constant

`route-launchpad.mjs` (exit 0):

```text
V1 unpushed, read from the order worktree: awaiting-publish
V1 unpushed, read from the main checkout: awaiting-publish
V2a unpushed after pack-refs: awaiting-publish
V13 drive of a closed unpublished order: awaiting-publish
V13 account lines:
    | WO-999: the last drive stopped at awaiting-publish, with 0 phase attempts recorded on claude.
    | Stop: Launchpad branch wo-999 has no record in this clone. In the launchpad checkout, supply the reviewed values and run:
  npm run worktree -- publish WO-999 --title "<title>" --body-file <contained-reviewed-body-path>
    | No phase worker started: the drive stopped before any launch.
    | Next: run the publish command above from the launchpad checkout.
V4 tracking refs now: refs/remotes/origin/main refs/remotes/origin/wo-9991
V4 a longer-named branch pushed: awaiting-publish
V3 plain push of the branch: awaiting-merge
V2b pushed, ref packed: awaiting-merge
V5 ref behind the tip (known issue): awaiting-merge
V6 pass recorded, nothing committed (design: tip in origin/main): awaiting-merge
V7 origin without an origin/main ref: awaiting-merge
```

`route-target.mjs` (exit 0). The fixture's target base stands one unrelated commit ahead of the order's activation commit, in a full clone:

```text
target base tip equals the activation commit: false
T1 neither branch published: awaiting-publish
    | Launchpad branch wo-999 has no record in this clone. In the launchpad checkout, supply the reviewed values and run:
    |   npm run worktree -- publish WO-999 --title "<title>" --body-file <contained-reviewed-body-path>
    | Target branch wo-999 has no record in this clone. In the launchpad checkout, supply the reviewed values and run:
    |   npm run worktree -- publish WO-999 --target-worktree --branch <type>/<slug> --title "<title>" --body-file <contained-reviewed-body-path>
T2 launchpad pushed, target log absent, full clone, base ahead of activation: awaiting-publish
T6 the main checkout reads the same stop as the order worktree: true
T6b read with the target worktree as root (no caller passes it; resume uses its launchpad): Launchpad branch wo-999 has no record in this clone. In the launchpad checkout, supply the reviewed values and run:
T5 routeFacts mean over 5 reads: 175 ms
T7 resume status --json route stop: awaiting-publish
T4 undecodable log (known issue): awaiting-merge
T12 log path is a file: awaiting-merge
T2b log removed again: awaiting-publish
T3 only a draft pull request in the log (known issue): awaiting-merge
```

T6b is no finding. `scripts/resume.mjs` passes `findLaunchpad()` to the route at each of its three call sites, so no caller reads the route with a target worktree as its root; the line records what a hand-built call returns, at the base as on the candidate.

`route-refusal.mjs` (exit 0), on the repair the last review round did not read:

```text
as expected: the final review's own refusal, pass committed: awaiting-publish
as expected: the same with the kit's reason kept: awaiting-publish
as expected: a refusal that is not the last attempt's: dispatch-refused
as expected: a refusal of an attempt that did not complete: dispatch-refused
as expected: a refusal of a release-close attempt: dispatch-refused
as expected: a refusal with no attempt recorded: dispatch-refused
as expected: a refusal stamped at an earlier log (stale): awaiting-publish
```

## Criterion 1: this repository's own orders

`node scripts/resume.mjs status --all --json` exited 0 and read 229 orders: 227 `released`, WO-298 routed to `verify`, WO-297 `dispatch-refused`, none `awaiting-publish` and none `awaiting-merge`. The same command with the base's route module substituted returned the same route for every order (0 of 229 differ).

WO-297 is the reproduction of finding F1. Its drive record in the main checkout holds a refusal stamped at the order's current event count (`factsAt` 6), and its last attempt is a completed `final-review` whose phase afterwards was `closed`, declined by the host's automatic review. The order is released: tag `v1.4.1` exists, `routeFacts` returns `released: true`, and no `wo-297` branch or tracking ref remains. `routeOrder` returns `dispatch-refused` with the host's denial as its next step, at the base as on the candidate.

## Criterion 2

The two cases `reviewed publication: emitted reviewer root` and `reviewed publication: emitted router root` of `scripts/test-harness.mjs` passed. On disk:

| Root | Bytes at the base | Bytes now | Phrase at the base | Phrase now |
| --- | --- | --- | --- | --- |
| `.claude/skills/dotln-reviewer/SKILL.md` | 37,367 | 37,563 | 0 lines | 1 line, the whole sentence of the Design |
| `.agents/skills/dotln-reviewer/SKILL.md` | 37,367 | 37,563 | 0 lines | 1 line, the same bytes as the other host's |
| `.claude/skills/dotln-router/SKILL.md` | 11,693 | 11,711 | 0 lines | 1 line holds `awaiting-publish` |
| `.agents/skills/dotln-router/SKILL.md` | 11,693 | 11,711 | 0 lines | 1 line, the same bytes as the other host's |

`CLAUDE.md` is 7,943 bytes, so the reviewer's root measures 45,506 against the 45,385 the order states as its ceiling. `docs/control/budgets.json` is unchanged by the subject.

## Criterion 3

`bash scripts/test-worktree.sh all-signoff` exited 0 after 0 h 2 min and printed `contribution sign-off fixture passed at` for `refuse`, `advise`, `unlisted` and `off`. The suite itself runs the script with no argument, which runs the same four and goes on.

`signoff.mjs` calls the publish's judgment (`checkPublicationSignoff`) and the start's notice (`advisePublicationAtStart`) in ten scratch repositories:

| Root | Publish | Lines printed |
| --- | --- | --- |
| A: core, no `stops` line, an outside unsigned commit | refused | 1 `FAIL`, names the stop |
| B: instance, no `stops` line, `operatorAuthor` declared, an outside unsigned commit | went on | 1 `FAIL`, 1 advisory |
| C: instance with no configuration file | went on | the one line that holds `names no author of its own`; no `PASS` or `FAIL` |
| D: instance, `contributions.authors` alone, its own commit and an outside unsigned one | went on | 1 `PASS`, 1 `FAIL`, 1 advisory |
| E: instance set to `refuse`, no author declared | refused | 1 `FAIL`, names the stop |
| F: instance, declared, every commit passes | went on | 2 `PASS`, no advisory |
| G: core set to `off` | went on | nothing |
| H: instance whose line gives `"warn"`, which is no level | went on | the instance default: 1 `FAIL`, 1 advisory, and the configuration reader's own advisory on the line |
| I: core set to `advise`, two outside unsigned commits | went on | 2 `FAIL`, 1 advisory |
| J: core, no commit on the branch | went on | nothing |

The start's notice printed the stop's advisory once in C, the earlier sign-off sentence once in E and nothing of its own in the other eight; in H the configuration reader's advisory on the line printed again.

The base's publish (`git show HEAD:scripts/worktree.mjs`, the lines after the gate block) prints each commit's line, sets the exit code and returns before `ensureGh` whenever a commit fails, reading no level; the base's table (`git show HEAD:packages/skeleton/src/stops.mjs`) holds no `contribution-signoff` row. That is a reading of the base's source and no run of it.

## Criterion 4

The two cases `reviewed publication: core lists the sign-off stop` and `reviewed publication: instance lists the sign-off stop` of `scripts/test-configuration-root.mjs` passed. `npm run features -- list` in this root printed:

```text
| contribution-signoff | record | the launchpad's contributor sign-off record | the launchpad branch's worktree publish | refuse | the kit | "stops": { "contribution-signoff": "advise" } |
```

## Criterion 5

The rows of `docs/control/local/harness/checks.json` at the current code identity:

| Check | Selection | Exit | Recorded |
| --- | --- | --- | --- |
| `npm test` | review; 45 required suites, 122 tasks run fresh, none unrun or stale | 0 | 2026-11-29T22:49:50.939Z |
| structural | structural | 0 | 2026-11-29T22:49:49.194Z |
| `npm run test:docs` | document | 0 | 2026-11-29T23:01:25.691Z |

`gateCodeIdentity` of this worktree returned the same identity during this verification. `npm run format:check` passed.
