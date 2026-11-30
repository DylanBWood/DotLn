# WO-298 final review 001: probes and their output

Run on 2026-11-29 from 23:55 UTC at code identity `a6ac76a3aac25108835882048ed9d7cc4ffe2aecc388cf0c63e392ec1bc68e94`, on Node 26.9.0 and Git 2.55.0. Each probe ran alone under `node scripts/harness.mjs bounded --`. `<scratch>` stands for the session's scratch directory, `<main>` for the main checkout at `c7f130ba9cd7` and `<order>` for the order's worktree.

## Why the drive stopped before verification

The drive's own account, from `node scripts/drive.mjs why WO-298`:

```text
WO-298: the last drive stopped at dispatch-refused, with 1 phase attempt recorded on codex.
Stop: harness drift: .agents/skills/dotln-reviewer/SKILL.md
Attempt 1: resume: next as executor, started 2026-11-29 18:37 UTC, ran 4 h 26 min of a 8 h 0 min limit; its process exited 0.
The attempt ended as its phase intends; the drive stopped for the reason the stop gives.
Recorded, as the drive saw it when the attempt ended: the phase's completion; the order stood at phase ready-to-verify.
```

The drive's record keeps `refused: null` and a stop of `dispatch-refused` whose next step is the drift line. That is the shape `runDriveUnlocked` writes when a launch throws (`scripts/lib/drive-session.mjs`, the `catch` around `driveLoop`). The throw is `checkHarness` in `phaseDefinition`, which every launch calls after importing `scripts/lib/harness.mjs` from the order's worktree.

Times, read from the record and from the files:

| What | When (UTC, 2026-11-29) |
| --- | --- |
| The driver process started and launched the executor | 18:37:43 |
| `packages/skeleton/src/loadouts/contributor.ts` last written | 18:57:09 |
| Both `dotln-reviewer` roots and the harness manifest last written | 19:01:41 |
| The executor's `npm run test:docs` row passed | 23:01:25 |
| The executor attempt ended, complete, at `ready-to-verify` | 23:03:58 |
| A fresh process's `node scripts/harness.mjs check` in the order's worktree: 37 generated surfaces, no drift | 23:57 |

The emitted roots did not change between the document gate that passed on them and the drive's check that refused them.

`drift-probe.mjs` shows the two facts the cause rests on:

```sh
node scripts/harness.mjs bounded -- node docs/evidence/WO-298/final-001/drift-probe.mjs <scratch> <main> <order>
```

```text
same-URL import after a rewrite: first=before second=before
base module, candidate files: harness drift: .agents/skills/dotln-reviewer/SKILL.md
candidate module, candidate files: no drift (37 generated surfaces)
```

A process that imports one module URL twice gets the first module again, whatever the file holds by then. The base's harness module, which carries the base's compiled loadout, reads the candidate's emitted files as drifted and names the same file the drive named. The candidate's own module reads them as current.

So the one driver process loaded the worktree's harness module and its compiled loadout when it launched the executor. The executor then changed the reviewer's and the router's rules and emitted the roots. When the driver came to launch the verifier, its second import returned the loadout from before that change, and the check compared the new roots with the old expectation.

What was not observed: the driver process itself at the moment of the check. The cause is an inference from its record, the source, the file times and the probe.

## The criteria's cases, run alone

| Command's case pattern and file | Result |
| --- | --- |
| `reviewed publication` in `scripts/test-drive.mjs` | 8 of 8 pass |
| `an order reads as merged once its pass reaches the base` in `scripts/test-drive.mjs` | 1 of 1 pass |
| `reviewed publication: emitted` in `scripts/test-harness.mjs` | 2 of 2 pass |
| `reviewed publication:` in `scripts/test-configuration-root.mjs` | 2 of 2 pass |
| `bash scripts/test-worktree.sh all-signoff` | `refuse`, `advise`, `unlisted` and `off` each print that the fixture passed |

`npm run features -- list` in this root prints the row `contribution-signoff` of class `record` at `refuse`. Each host's `dotln-reviewer` root holds the declined-publish sentence once and each `dotln-router` root holds `awaiting-publish` once; the two reviewer copies are the same bytes, 37,563 each.

## A pass recorded while nothing is committed

`route-uncommitted-pass.mjs` reads this order's worktree and control record before the pass, adds a passing final review in memory and writes nothing. The branch stood at `c7f130ba9cd7`, the tip of `origin/main`, and the clone held no tracking ref for it.

```sh
node scripts/harness.mjs bounded -- node docs/evidence/WO-298/final-001/route-uncommitted-pass.mjs <order> WO-298
```

```text
unpublished: null
awaiting-merge: The operator merges the reviewed pull request(s), then types the same drive phrase again.
```

The reviewed change exists only in the worktree there, and the route says to merge. WO-298-D019 boards it.
