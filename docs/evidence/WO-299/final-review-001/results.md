# WO-299 final review 001: what the review ran and what each run showed

Recorded on 2026-12-10 by the final review, at code identity `98644dc913ead3cba1873c63f396847ad8c23970eab911f302ca01e49e6ea590`, with the worktree's `HEAD`, `origin/main` and their merge base all at `75d5eecc4111d1abd4f80f667b7ed9f623d2cf54`. Every probe ran alone under `node scripts/harness.mjs bounded --` from the order's worktree. In the commands below `<worktree>` is that worktree and `<main>` is the main checkout, each given to the command as its absolute path. The peaks are the wrapper's own `peakFootprintBytes`, which it reads from `proc_pid_rusage`.

The main checkout was read and not written. Before the first run and after the last it was at `75d5eecc4`, and `git status --porcelain` printed no line there. Its gate record held one hot index and 3,461 archives throughout. The digest that [meter-parity.mjs](meter-parity.mjs) takes of the record's file names, sizes and modification times was `e31b4a7e27f3bd92` before and after each of its four runs.

## Integration

```text
$ npm run worktree --silent -- integrate WO-299
Integration took in nothing: the worktree is not behind main.
Owed by this order (its closeout selection; not run):
  npm run test:docs
The complete launchpad run is satisfied: a passing complete review row stands at the current code identity, recorded 2026-12-09T22:34:02.309Z (it took 0 h 57 min), and completion consumes it. Only the document gate is owed; an edit to documents alone owes no complete run. The run was owed because this is a launchpad order, and the complete run is its own repository's gate.
```

`git ls-remote origin` then gave `refs/heads/main` at `75d5eecc4` and the tags `v1.13.0` and `v1.13.1`, the second on `75d5eecc4`. It listed no `v1.13.2`. On `origin/main` the skeleton package is 0.103.1, the console 0.7.0 and the compiler 0.46.0; the worktree changes the skeleton alone, to 0.103.2. The code identity computed after the review's three probe files were added to this directory is the one above.

## The order's cases on the integrated tree

| Command                                                                         | Result              |
| ------------------------------------------------------------------------------- | ------------------- |
| `node --test --test-name-pattern '^WO-299' scripts/test-process-debt.mjs`       | 17 of 17 passed     |
| `node --test --test-name-pattern '^WO-299' scripts/test-runner.test.mjs`        | 6 of 6 passed       |
| `node --test --test-name-pattern 'W46' scripts/test-review-worker.mjs`          | 1 of 1 passed       |
| `node --test --test-name-pattern 'a heading that ends in punctuation after a space' scripts/test-docs-check.mjs` | 1 of 1 passed |

The status case of criterion 4 printed its diagnostic: exit 1, with the error output `error: Unterminated string in JSON at position 40 (line 1 column 41)` and a line end, which is the whole reader's own message for that root in the same run.

## Criterion 1's control: one kept field dropped a run

[drop-one-field.mjs](drop-one-field.mjs) builds criterion 1's fixture root with the order's own `writeMeterRoot`, and the same root without its archive directory. For each it runs `collectMeta` once with the order's reducer and once for each field the reduced row keeps, with that field deleted from every reduced row. It compares the gate figures and the health line with the frozen ones in `scripts/fixtures/meter-base.json`.

```text
$ node docs/evidence/WO-299/final-review-001/drop-one-field.mjs <worktree>
record: input is the frozen input: true
  unplanted: {"figures":true,"health":true}
  figures differ from frozen under: drop-workOrder, drop-checkId, drop-recordedAt, drop-executed, drop-exitCode, drop-durationMs, drop-freshSuites, drop-reusedSuites, drop-taskTimeline, drop-boundStop, drop-dispatchBound, drop-role, drop-executionMode, drop-evidenceRef
  health line differs under: drop-workOrder, drop-checkId, drop-recordedAt, drop-executed, drop-exitCode, drop-durationMs, drop-freshSuites, drop-reusedSuites, drop-taskTimeline
  health line identical under: drop-boundStop, drop-dispatchBound, drop-role, drop-executionMode, drop-evidenceRef
  errors: {}
hotIndexOnly: input is the frozen input: true
  unplanted: {"figures":true,"health":true}
  figures differ from frozen under: drop-workOrder, drop-checkId, drop-recordedAt, drop-executed, drop-exitCode, drop-durationMs, drop-freshSuites, drop-reusedSuites, drop-taskTimeline, drop-boundStop, drop-dispatchBound, drop-role, drop-executionMode, drop-evidenceRef
  health line differs under: drop-workOrder, drop-checkId, drop-recordedAt, drop-executed, drop-exitCode, drop-durationMs, drop-freshSuites, drop-reusedSuites, drop-taskTimeline
  health line identical under: drop-boundStop, drop-dispatchBound, drop-role, drop-executionMode, drop-evidenceRef
  errors: {}
fields kept: 14: workOrder, checkId, recordedAt, executed, exitCode, durationMs, freshSuites, reusedSuites, taskTimeline, boundStop, dispatchBound, role, executionMode, evidenceRef
```

The run began at 15:37:14 UTC, took 1.4 s and exited 0. `metaHealth` in `scripts/lib/meta.mjs` reads the budget rows' verdicts, the latest order's tokens, the first verifications, the decision conditions and the count of reopening candidates. Its twelve lines are the same at `75d5eecc4` and in the worktree.

## The meter over main's record, with the base's code and with the candidate's

[meter-parity.mjs](meter-parity.mjs) imports `collectMeta` and `metaHealth` from one checkout, runs them over another root with a fixed time, and prints the size and SHA-256 of the whole result as JSON, a digest of each top-level key, and the health line.

```text
$ node docs/evidence/WO-299/final-review-001/meter-parity.mjs <main> <main> 2026-12-10T15:30:00.000Z
$ node docs/evidence/WO-299/final-review-001/meter-parity.mjs <worktree> <main> 2026-12-10T15:30:00.000Z
```

Both printed the same lines, compared with `diff`: 1,121,048 bytes with SHA-256 `0582d68f542863667de35be4c7bc53c792f6a8285b9d9d93cecf7f24edeb75ca`, the same digest for each of the 17 top-level keys, and this health line.

```text
Process health: 1 budget breaches; WO-343 tokens 106,615,746; first verification failed in 2 of the last 8 closed orders; 0 reopen candidates; unset limits remain unset.
```

| Run, UTC                     | Code      | Peak footprint                 | Duration | Exit |
| ---------------------------- | --------- | ------------------------------ | -------- | ---- |
| 15:30:38, from session scratch | base    | 2,448,974,800 bytes, 2,336 MiB | 6.1 s    | 0    |
| 15:30:59, from session scratch | candidate | 1,134,022,624 bytes, 1,081 MiB | 5.8 s  | 0    |
| 15:37:36, the filed script   | base      | 2,461,886,880 bytes, 2,348 MiB | 5.9 s    | 0    |
| 15:37:50, the filed script   | candidate | 1,104,383,464 bytes, 1,053 MiB | 5.9 s    | 0    |

The first pair ran from a copy in session scratch that differs from the filed script in its comments alone. Its outputs were the same as the second pair's.

## The readers the plain status command reaches

[status-reads.mjs](status-reads.mjs) starts `node scripts/resume.mjs status` of one checkout in another root, as the order's status case does, with a preload that wraps the file read and counts each read of a gate-record file under the first four functions on its stack. The output below leaves out the health line and the empty error output, and joins the lines of each read.

```text
$ node docs/evidence/WO-299/final-review-001/status-reads.mjs <worktree> <main>
 "exit": 0,
 "archivesInRecord": 3461,
 "statusBytes": 1426,
 "statusSha256": "8d2e5cd9ededc0f9b4966a04d9f9bf1473a289412efb52ced16c87cd4409bd4d",
 "reads": [
  { "chain": "hot index: readChecksFile < scanGateChecks < collectMeta < run", "files": 1 },
  { "chain": "archive: readChecksFile < scanGateChecks < collectMeta < run", "files": 3461 }
 ]

$ node docs/evidence/WO-299/final-review-001/status-reads.mjs <main> <main>
 "exit": 0,
 "archivesInRecord": 3461,
 "statusBytes": 1426,
 "statusSha256": "8d2e5cd9ededc0f9b4966a04d9f9bf1473a289412efb52ced16c87cd4409bd4d",
 "reads": [
  { "chain": "hot index: readChecksFile < readGateRecord < readGateChecks < collectMeta", "files": 1 },
  { "chain": "archive: readChecksFile < Array.flatMap < readGateRecord < readGateChecks", "files": 3461 }
 ]
```

Each run printed the health line above and no error output. The candidate's run began at 15:42:15 UTC, took 6.3 s and peaked at 1,115,672,688 bytes, 1,064 MiB. The base's began at 15:42:30 UTC, took 6.2 s and peaked at 2,431,592,336 bytes, 2,319 MiB. Each figure is one run with the preload loaded.

## What GitHub gives a heading that ends in punctuation after a space

The executor's WO-299-D020 inferred GitHub's rule from the `github-slugger` package and rendered no page. The final review asked GitHub's own renderer.

```text
$ gh api -X POST /markdown -f mode=gfm -f text='## Sample heading that ends in punctuation after a space "x: "'
<h2>Sample heading that ends in punctuation after a space "x: "</h2>

$ gh api repos/Grafikart/grafisearch/readme -H "Accept: application/vnd.github.raw" | grep -n "^#"
1:# GrafiSearch
5:## Pourquoi ?
18:## Comment ?
23:## Développement frontend

$ gh api repos/Grafikart/grafisearch/readme -H "Accept: application/vnd.github.html"
<h2 class="heading-element" dir="auto">Pourquoi ?</h2><a id="user-content-pourquoi-" class="anchor" aria-label="Permalink: Pourquoi ?" href="#pourquoi-"
<h2 class="heading-element" dir="auto">Comment ?</h2><a id="user-content-comment-" class="anchor" aria-label="Permalink: Comment ?" href="#comment-"
```

The Markdown endpoint returns headings with no anchor, so it shows nothing. The rendered page of a public repository's README, found by a code search for a heading of that shape, gives each such heading an anchor that ends in a hyphen. Only the lines for the two headings are kept above, each cut after its link target. A heading that begins with a removed character and a space was not looked up.

## The callers of the whole reader that name no tree

```text
$ grep -rn "readGateChecks(" --include='*.mjs' --include='*.ts' scripts packages/skeleton/src packages/compiler/src packages/console/src .claude/hooks
```

Tests, fixtures and built output left out, the search lists seventeen calls in fourteen files that pass no tree, or pass none on one of their paths: `scripts/worktree.mjs` (line 2165), `scripts/measure-gates.mjs` (321), `scripts/resume.mjs` (3477, the `correct` action), `scripts/lib/planning-conditions.mjs` (590 and 591), `scripts/lib/review-worker.mjs` (320), `scripts/lib/plan-failures.mjs` (578 and 1182), `scripts/lib/temporary-prune.mjs` (326), `scripts/lib/dispatch-bound.mjs` (377), `scripts/lib/target-worktree-close.mjs` (865), `scripts/lib/gate-reuse.mjs` (156), `scripts/lib/target-gate.mjs` (116), `scripts/lib/harness-prune.mjs` (1466), `packages/skeleton/src/observed-facts.ts` (243) and `packages/skeleton/src/gate-evidence.mjs` (1556 and 1614). `scripts/harness.mjs` (299) and `packages/skeleton/src/harness-host.ts` (5630) name a tree. The search is by the function's name, so a call made through another name is not in it. `scripts/lib/meta.mjs` holds no such call; its one read of the record is `scanGateChecks` at line 1937.
