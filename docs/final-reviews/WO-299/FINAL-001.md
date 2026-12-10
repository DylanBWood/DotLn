# WO-299 final review: the status command reads the gate record one archive at a time

**Verdict:** pass

**Subject:** FINAL-001, 2026-12-10. The worktree of [WO-299](../../work-orders/WO-299-the-status-command-reads-a-long-gate-record-a-tree-at-a-time.md) at code identity `98644dc913ead3cba1873c63f396847ad8c23970eab911f302ca01e49e6ea590`, on base `75d5eecc4111d1abd4f80f667b7ed9f623d2cf54`, with [VER-001](../../verifications/WO-299/VER-001.md) and the [implementation handoff](../../evidence/WO-299/handoff.md).

**Actor:** Final review in Claude Code 2.1.341 with claude-fable-5-2. The session's selected effort read back as max, where the order recommends high for the reviewer. No worker was launched.

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.341","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

**Process cost:** entry 111,349 tokens; handoff 44,664,506 tokens; source claude-transcript-message-usage

The change is accepted for release as v1.13.2. The plain status command prints what it printed and no longer holds the whole gate record to print one line of it. Over the main checkout's record of 3,461 archives, this review saw the base's status command and the candidate's print the same 1,426 bytes, the first at a peak of 2,319 MiB and the second at 1,064 MiB, and saw the candidate reach the record through the new scan alone. Integrating `main` took in nothing, so the tree reviewed is the tree verified. Criteria 2, 3 and 4 are met. Criterion 1 stays under its defect record, which this review confirms with its own run. Nothing found returns the order; one finding goes to planning.

## Criterion judgments

**Criterion 1:** unmet, defective (contradiction) by 5

The criterion's three rows hold on this tree. Its named case passes, and this review's own probe built the fixture root and the same root without its archive directory, found each to be the input the base's figures were frozen over, and got the frozen gate figures and the frozen health line from both.

The control is what no candidate can meet. It asks every row to fail under the fault that drops one field from the reduced row, one fault for each field the row keeps. The probe dropped each of the fourteen kept fields in turn. The gate figures differed from the frozen ones under all fourteen, so rows 1 and 3 fail as the control says and each field is one the meter reads. The health line differed under nine and was byte for byte the frozen line under five: `boundStop`, `dispatchBound`, `role`, `executionMode` and `evidenceRef`. `metaHealth` builds the line from the budget rows' verdicts, the latest order's tokens, the first verifications, the decision conditions and the count of reopening candidates, and its twelve lines are the same at the base and here. Those five fields feed stop details and cost reconciliation, which the line does not read. Row 2 holds the line to the base's, and the design has the reduced row keep every field the meter reads, so no candidate can make row 2 fail under those five faults without failing row 2 itself. Of the five classes, contradiction is the one that describes this. I confirm the record at ordinal 5 and judge the criterion neither met nor failed by the product. [The probe and its output](../../evidence/WO-299/final-review-001/results.md); [the decision](../../evidence/WO-299/decisions.md#wo-299-d026--criterion-1s-defect-record-at-ordinal-5-is-confirmed-the-health-line-is-the-same-under-five-of-the-fourteen-field-drops-its-control-asks-to-change-it).

**Criterion 2:** met

`scripts/lib/meta.mjs` holds no call of `readGateChecks`; its one read of the record is `scanGateChecks` at line 1937, whose visitor pushes each row through the reducer as the scan hands it on. The criterion's case passed on this tree among the 17 WO-299 cases of `scripts/test-process-debt.mjs`, and it passed in the complete review run at this code identity. VER-001 planted the fault that saves every row and reduces at the end, and both timing rows failed under it. On the main checkout's real record, this review's trace of the plain status command counted each of the 3,461 archive files read once, every one under `scanGateChecks` called from `collectMeta`, where the base's command read them all under `readGateChecks`.

**Criterion 3:** met

The scan's case passed on this tree, 6 of 6 tests counting the case and its five rows, and in the complete review run. I read `scanGateChecks` against the whole reader. It reads the hot index first and keeps it, hands on each archive's rows as it reads that archive, and hands on the kept hot rows last, each row once by the digest of the identity the whole reader uses. That is the whole reader's order before its sort, and `collectMeta` then sorts by the whole reader's own comparison. A file that cannot be parsed throws from the same file read as in the whole reader, and both read the hot index before any archive. VER-001's added run, in which the writer evicted all 256 hot rows after the first archive was visited, handed on each of the 266 rows present at entry once.

**Criterion 4:** met

The status case passed on this tree: over a record with one archive cut to 40 bytes the command exited 1, and its error output was `error: ` followed by the message the whole reader threw for that root in the same run. VER-001 compared the base's command and the candidate's on three more damaged records, and each pair gave the same exit, output and error output.

## Integration

`npm run worktree -- integrate WO-299` took in nothing: `origin/main` was already an ancestor of the worktree's `HEAD`. The base VER-001 compared with and the base integrated are the same commit, `75d5eecc4111d1abd4f80f667b7ed9f623d2cf54`. No path was resolved, and the helper made no checkpoint, stash or merge commit. The code identity is the one VER-001 names as its subject and the one the complete review run of 2026-12-09 passed at, recorded at 22:34 UTC after 0 h 57 min, with all 44 suites passed and 121 fresh tasks.

Every claim is carried forward on its original evidence, because no byte it rests on changed: criteria 2, 3 and 4 as VER-001 judged them, and criterion 1 as its record stands. On the integrated tree this review ran the order's own cases, 17 of 17 and 6 of 6, the two cases of the repairs made after the review ladder, and the probes below. The order owes the document gate, which runs after this report's last edit.

The release stays v1.13.2. `origin` holds the tags v1.13.0 and v1.13.1 and no v1.13.2, and `main`'s skeleton package is 0.103.1, so neither the kit's version nor the package's 0.103.2 collides. [The integration decision](../../evidence/WO-299/decisions.md#wo-299-d025--the-final-reviews-integration-took-in-nothing-both-bases-are-75d5eecc4-and-every-claim-is-carried-forward-on-its-own-evidence).

## The change as read

- **The scan and the shared row rules** (`packages/skeleton/src/gate-evidence.mjs`). `scanGateChecks` is new. `gateRowIdentity` names the identity the whole reader and the writer's merge already held rows by, and `byRecordedAt` the whole reader's order; the code that wrote each inline now calls it. `readGateChecks` returns what it returned, and its other callers are untouched.
- **The meter** (`scripts/lib/meta.mjs`). `collectMeta` takes its rows through the scan and keeps `meterGateRow` of each: fourteen fields, of a timeline each task's `executed` alone, of a dispatch bound its role alone. A row or a task that is no object passes through unchanged, and the order's third case shows the meter ending on three damaged records with the error it ends on with whole rows.
- **The cases and fixtures.** Four cases in `scripts/test-process-debt.mjs`, one with five rows in `scripts/test-runner.test.mjs`, the fixture writers in `scripts/test-gate-record-fixture.mjs` and `scripts/test-meter-fixture.mjs`, and the frozen base figures in `scripts/fixtures/meter-base.json`, whose SHA-256 is the one the evidence copy carries. `scripts/lib/machinery-sources.mjs` declares the new files as sources of the two suites.
- **Two repairs outside the order's change.** The handoff counts 28 lines no review round read. I read both diffs and ran each one's case here. The review fixture writes its rendezvous file whole under a sibling name and renames it into place; only test fixtures load it. The docs check trims a heading before it removes punctuation, so a character removed beside a space at the heading's end leaves a hyphen. The executor inferred that GitHub does the same and rendered no page; a public README that GitHub rendered shows it, with `## Pourquoi ?` linked as `#pourquoi-`. [The decision](../../evidence/WO-299/decisions.md#wo-299-d027--the-two-repairs-made-after-the-review-ladder-are-read-and-stand-and-a-page-github-rendered-shows-the-anchor-rule-d020-inferred).
- **Generated harness files.** The manifest and thirteen hooks change in their pins alone: the runtime snapshot's name, the built reader's hash and each hook's own hash.

## What the verification left to this review

VER-001 names two limits. The gate reader under review also supplied the handoff's own lookup of gate rows, which the verifier corroborated with the base's reader. And the timing cases cannot detect a collector that keeps a second copy of the whole rows, so the paired footprint is the evidence for that. On the first, the whole reader's diff moves its list of archive names, its row identity and its comparison into named functions and changes nothing else in it. On the second, this review took the measurement further on the main checkout's record, which it read and did not write.

- **The whole result is the same.** The base's `collectMeta` and the candidate's, run over that record with one fixed time, returned the same 1,121,048 bytes of JSON with the same SHA-256, key by key across all 17 top-level keys, and the same health line. The collector alone peaked at 2,348 MiB with the base's code and 1,053 MiB with the candidate's; an earlier pair gave 2,336 and 1,081 MiB.
- **The status command reaches the record through the scan alone.** With a preload counting each read of a gate-record file by the functions on its stack, the candidate's plain status command read the hot index once and each of the 3,461 archives once, all under `scanGateChecks` called from `collectMeta`, and no other reader. The base's read them under `readGateChecks`. Both printed the same 1,426 bytes. The peaks were 2,319 MiB for the base and 1,064 MiB for the candidate, one run each with the preload loaded.

These agree with the executor's three alternating pairs (1,271, 2,212 and 2,253 MiB against 1,064, 1,061 and 1,064 MiB) and VER-001's pair (2,177 against 1,070 MiB). [Commands and output](../../evidence/WO-299/final-review-001/results.md).

## Release surfaces

- **Version.** The order's heading, `README.md` and the generated `docs/OPERATOR.md` each name v1.13.2, a patch under the order's classification. `packages/skeleton/package.json` is 0.103.2, the console's pin and the lockfile follow it, and the console and compiler keep their versions.
- **Changed standing documents.** `README.md`: the one version line replaced. The work order: the version in its heading. `docs/evidence/current.json`: the authority edition's pointer replaced with WO-299's third edition, which exists; the reader is a registered evidence source, so `npm run sync` minted it. `docs/siblings/tag-observations.json`: one object, for `75d5eecc4` at v1.13.1, beside the starter sibling's receipt of its refresh to that commit. Each is a replacement or a command's own row; none adds a dated account under a standing heading.
- **Generated pages and carried records.** The control projection, the decisions index, the follow-up register, the work-order index and history, the sibling page, the release history's v1.13.1 object and the starter sibling's receipt of 2026-12-09 are their commands' output. The last three record what followed WO-343's release, the tag object of v1.13.1 and the starter sibling's refresh to it. They come with this branch as the same records for v1.13.0 came with WO-343's, and are bookkeeping.
- **Write-back duty.** The order names none in the kit guide or product 07. A search of `docs/product`, `docs/KIT.md`, `README.md` and `docs/publication` finds none of `readGateChecks`, `scanGateChecks`, `gateRowIdentity`, `byRecordedAt` or `meterGateRow`, so no standing document describes how the meter reads the record. The duty it does name is discharged in [the release notes](RELEASE-NOTES.md): Read before upgrading says the status command no longer loads the whole gate record and gives the measured peaks.
- **Evidence gate.** The order's evidence directory holds the trigger (D001), the frozen figures, each control's failing output and the fourteen fields with the meter's read of each (D003 to D005, D007, D008, D013), the status command's peaks before and after in three runs each (D011, D019) and the `console-docs` task's (D019), and the handoff names its complete run, review run and document gate. The task's peaks were taken by the suite in two clones over one copy of main's record, where the order asks for the document gate's own record; D019 gives the reason, and the peaks are evidence and no criterion.
- **Pull request and notes.** [PR.md](PR.md) and [RELEASE-NOTES.md](RELEASE-NOTES.md) are written from this review. `release prepare` adds the pull request's line for criterion 1's record and the process table.

## Follow-ups and known issues

`npm run plan -- followups --touching` matched fifteen pending rows. Three are disposed and thirteen read and left as they are, each named in [the decision](../../evidence/WO-299/decisions.md#wo-299-d029--the-final-review-disposes-three-follow-up-rows-and-leaves-the-thirteen-it-only-matched).

- **FUP-387396da66627b3f**, every reader of the gate record that names no tree parses all of it. Its first condition occurred: the order's trigger fired on 2026-12-03, and this order took that read out of the status command. A search lists seventeen other calls of `readGateChecks` in fourteen files that still pass no tree. The order's known issue names two of them, `scripts/measure-gates.mjs` and the `correct` action. The row is deferred again until a command other than the Stop hook is reported slow or stopped for memory with this read in its profile.
- **FUP-ef0a1cb0ac1d3090**, the dispatch bound's idle meter, which the executor boarded in D022. I read `idleTime`: a gap counts as idle only where it begins at a turn's end, so the wait after a later `SubagentStop` row counts as worked. I ran no case on it. The row is open for the next planning pass.
- **FUP-b6592b8000b51120**, the host-scratchpad grant, reopened by this review's finding below.

The reopening lines of the order's known issues are not crossed. The `console-docs` task peaked at 2,263 and 2,037 MiB with the handed-off code, below four fifths of its budget (2,949 MiB). The status command peaked at 1,061 to 1,070 MiB in the executor's, the verifier's and this review's runs, below half of it (1,843 MiB). D001 names no process as the largest in the stopped runs. Nothing has merged from WO-288 or WO-307 since the base. Neither `scripts/measure-gates.mjs` nor the `correct` action was stopped for memory.

## Limits

- This review ran no complete run. It rests on the passing complete review row at the unchanged code identity, as the closeout selection allows, and on the cases it ran alone.
- Its probes on the main checkout's record are single runs, two for the collector. They show the same output and the direction and rough size of the fall, not a distribution. The base's status command has ranged from 1,271 to 2,319 MiB across the three sessions' runs.
- No case can show that a collector keeps no second copy of the whole rows; the peaks are the evidence, as the order's design chose.
- The scan still reads every archive in each run, so the status command takes as long as it did, six to seven seconds over that record. What it still holds is the hot index, one archive at a time and the reduced rows. D011 measured a scan that keeps nothing at 820 MiB over that record, whose largest archive is 136 MB on disk.
- The `console-docs` peaks are the executor's two runs a side and were not measured again.
- GitHub's anchor was observed for a heading that ends in punctuation after a space. A heading that begins that way follows the same rule in the docs check and was not looked up.

## Process cost and goal alignment

Usage is the session's own reading from `node scripts/harness.mjs usage`, scope dispatch: 111,349 tokens at entry, at 15:21 UTC, and 44,664,506 at 16:04 UTC, before the document gate, of which 43,790,135 were cached input, 679,884 cache writes, 378 input and 194,109 output, over 219 steps and 157 commands. Dollar cost and reasoning tokens are unavailable from that source. The dispatch then stood at 0 h 43 min worked of its bound of 8 h 0 min, with none of its 3 complete runs and none of its 20 workers used. The gate, the result, the commits and the publication follow that reading; the final counters stay in the session's receipts and the reviewer's reply.

The choice that set the cost was to reuse the complete review row. The identity had not moved, so a second run would have spent about an hour to show what the row already shows. The review spent its time instead on what no earlier phase had: the whole result and the readers reached on the real record, the two unreviewed repairs, and the anchor rule's premise.

The terms screen, `node scripts/terms.mjs branch`, screened the 59 changed files and listed no line, so none was read in context.

The outcome matches the order's objective. A release was being held because the console's document task ran out of memory behind a status command that loaded every gate's detail to print one line. The command now prints the same line and peaks at 1,061 to 1,070 MiB on the main checkout's record, where the base's code reached 2,319 MiB, and over a copy of that record the task ran at 55 and 61 percent of its budget where the base's code reached it.

## Findings

One finding, for planning. It was not in the verified subject: the grant lies in code this order does not change, so its class is new-scope. The verification's own finding, on criterion 1's control, stands as VER-001 listed it and is judged on the criterion's line above; it is not counted again here.

<!-- dotln-findings:start -->

```json
[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "On Claude Code 2.1.341 the outside-write hook refused the reviewer's write into the scratchpad the host printed, which the role's text grants (WO-299-D028, reopening WO-342-D029; FUP-b6592b8000b51120)."
  }
]
```

<!-- dotln-findings:end -->
