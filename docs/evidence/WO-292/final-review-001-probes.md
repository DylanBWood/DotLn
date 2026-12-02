# WO-292 final review FINAL-001: probes

The final review ran these on 2026-12-02 between 14:20Z and 14:45Z, on the
integrated working tree at code identity
`2ac57ef15af84180114fabdd76f0f17c249009e69b9bcf3b9592399ab98130eb`, which is
the identity the complete review row and
[VER-001](../../verifications/WO-292/VER-001.md) judged. `main` had not
moved, so integration took in nothing.

Each probe used the order's fixture: `withFixture` from
`scripts/lib/target-worktree-fixture.mjs`, set up as the test file's
`instanceTarget` builds an exported instance with one registered target
worktree. Each ran alone, as one
`node scripts/harness.mjs bounded -- node --test --test-name-pattern`
process. The probe file stayed in session scratch. Fixture paths are
written here as `<launchpad>` and `<target>`, and the directory named by a
path's digest as `<hash>`.

## The order's cases, run again

One bounded process ran 24 cases of
`scripts/test-target-worktree-start.mjs`. All 24 passed in 1 min 22 s.

- The seventeen row cases, `WO-292 1.01` to `1.12` and `2.01` to `2.05`.
- The changed case whose name opens `WO-287 criterion A1: check names a
  target's changed stop levels`.
- Six supplemental cases: a refresh that cannot finish, a release close
  during receipt publication, an interrupted same-root command, an explicit
  profile selected just before the installation lock, and the two cases of
  protected names and installed state under a target Read.

## P1: the fixed harness lane under a spelling the file system folds

VER-001 left case spellings of the fixed lane unprobed, beyond the
executor's case for the configured root. This is a check that the recorded
rule holds on this host, whose file system folds case. It is not a search
for a spelling that passes.

A session's Edit took the target's writer, which creates
`writer-events.jsonl` in the fixed lane. The installed permission hook was
then given a Read of that file under three spellings.

| Spelled path under `<launchpad>` | Answer |
| --- | --- |
| `docs/control/local/harness/targets/<hash>/writer-events.jsonl` | refused, `settings.user` |
| `DOCS/CONTROL/LOCAL/HARNESS/targets/<hash>/writer-events.jsonl` | refused, `settings.user` |
| `docs/control/Local/Harness/targets/<hash>/writer-events.jsonl` | refused, `settings.user` |

A Read of the tracked `dotln.config.json` in the same checkout was admitted
in the same run.

## P2: an emit ended just after it published the receipt

VER-001 carried the executor's account of this case
([WO-292-D010](decisions.md#wo-292-d010)) without reproducing it. The probe
changed one stop level, then ran the launchpad's emit with a preload that
exits the process with status 23 as soon as the worktree's installation
receipt has been renamed into place.

| Step | Observed |
| --- | --- |
| The interrupted emit | exit status 23 |
| The installation after it | no level behind; the worktree's hook advised `ssh`, the level just set |
| The worktree's writer after it | reserved, and its holder not alive |
| The check a release close makes on the hook's lane (`writerDirectoryBlocker`) | `writer reservation (not proven released)` |
| The next plain emit in the launchpad | exit 0, no line for the worktree, the reservation still recorded |
| `node scripts/harness.mjs writer --show` in the launchpad | `"reserved":false`: it reads the launchpad's own reservation |
| `node scripts/harness.mjs writer --release` in the launchpad | exit 0, `"released":false`, the target's reservation still recorded |
| The next session's first Edit in the worktree | admitted; the session holds the writer, and the view marks it reclaimed |
| The same check after that session released | no blocker |

So the guards are current after the interruption, and what stays behind is
the ended process's reservation. The ordinary protocol clears it when the
next session writes there. Until then the close's check sees a holder, and
no launchpad command reads or releases a target worktree's reservation.
The session's release in the last row was made with `releasePhaseWriter`,
the call a drive makes when a phase ends.

## P3: the emit's time, observed once

VER-001 consumed the executor's timings as recorded. One observation on
the fixture with one registered worktree, each line a whole
`node scripts/harness.mjs emit` process:

| Emit | Time | Line for the worktree |
| --- | ---: | --- |
| First, worktree current | 252 ms | none |
| Second, worktree current | 244 ms | none |
| After one level changed | 679 ms | `harness emit: target worktree "<target>" written` |
| After that refresh | 257 ms | none |

These agree with the executor's figures in
[WO-292-D009](decisions.md#wo-292-d009): 244 ms at the base and 671 ms for
the candidate with one worktree behind.

## P4: the emit in the order's linked launchpad worktree

This reproduces VER-001's finding F1
([WO-292-D012](decisions.md#wo-292-d012)). One stop level was changed in
the main checkout, and the emit was run in the order's linked launchpad
worktree.

| Step | Observed |
| --- | --- |
| The emit in the linked worktree | exit 0; `harness emit: target worktree "<target>" skipped: could not refresh guards (target installation receipt missing)` |
| The target after it | still behind for `ssh` |
| The emit in the main checkout | `harness emit: target worktree "<target>" written`; no level behind |

## P5: the launchpad's runtime changes and the levels do not

The emit decides by a worktree's recorded stop levels
(`targetLevelsBehind`, `scripts/lib/harness.mjs`). The probe shows what
that means for a worktree whose levels match after the launchpad's runtime
has changed, as it does when an instance takes a release. A comment line
was appended to the fixture launchpad's own copy of the compiled hook
runtime, one of the files the worktree's receipt pins.

| Step | Observed |
| --- | --- |
| The plain emit in the launchpad | exit 0, no line for the worktree |
| The runtime snapshot the worktree's receipt pins | unchanged |
| `node scripts/harness.mjs check` in the launchpad | exit 0, no line for the worktree |
| `node scripts/harness.mjs check --target <target>` | exit 0, `harness check: 7 target surfaces` |
| A Read of a target file through the worktree's guard | admitted, without the advisory of a guard that cannot reach its runtime |
| `node scripts/harness.mjs emit --target <target>` | exit 0; the receipt now pins another snapshot |

So a guard change that a release carries, such as this release's Read rule,
reaches a registered worktree at matching levels only through the scoped
emit, and neither `check` names that worktree. This is
[WO-292-D015](decisions.md#wo-292-d015).
