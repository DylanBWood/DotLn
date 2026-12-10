# The status command no longer holds the whole gate record in memory

The plain status command, `npm run resume -- status`, whose output `resume: status` prints, now reads the gate record one archive at a time and keeps of each row only the fourteen fields its meter reads. Until this change it parsed every archive into memory before it looked at a row. What the command prints is unchanged, and so is how it ends on a record it cannot read.

This matters because the gate record only grows, and the document gate starts that command. On 2026-12-03 the gate stopped its `console-docs` task at the task's memory limit three times running on `main` ([the trigger](../../evidence/WO-299/decisions.md#wo-299-d001--the-trigger-the-document-gate-stopped-the-consoles-document-task-at-its-memory-limit-three-times-running-on-main-on-2026-12-03)). Over one copy of main's record, 3,461 archives, that task peaked at 3,599 and 3,726 MiB of its 3,686 MiB budget with the base's code, and the guard stopped the second run. With this change it peaked at 2,263 and 2,037 MiB and passed both. The status command itself, in the main checkout, peaked at 1,061 to 1,064 MiB where the base's code peaked at 1,271 to 2,253 MiB, and each pair of runs printed the same bytes ([the measurements](../../evidence/WO-299/decisions.md#wo-299-d019--the-peaks-with-the-handed-off-code-the-status-command-at-1061-to-1064-mib-in-the-main-checkout-and-the-console-docs-task-at-2037-and-2263-mib-where-the-bases-reached-its-budget)).

## What changes

- **A scan of the gate record.** `scanGateChecks` in `packages/skeleton/src/gate-evidence.mjs` reads the hot index first and keeps it, then reads one archive, hands each of its rows to the caller and lets the archive go before it reads the next, and hands on the kept hot rows last. A row that an archive and the hot index both hold is handed on once.
- **The meter keeps what it reads.** `collectMeta` in `scripts/lib/meta.mjs` takes its rows through the scan, reduces each as it arrives (`meterGateRow`: fourteen fields, of a timeline each task's `executed` alone, of a dispatch bound its role alone) and then sorts the kept rows by the whole reader's own comparison.
- **The whole reader stays.** `readGateChecks` returns what it returned and its other callers are untouched. It, the writer's merge and the scan now share one named row identity, and it and the meter one named order.
- **Two repairs the order's gates forced.** A review fixture now writes its rendezvous file whole and renames it into place, after a complete run failed on a case that read the file before it was written. The docs check now gives a heading whose text ends in punctuation after a space the anchor GitHub gives it, with the hyphen kept, after the document gate failed on the decisions index's link to such a heading.
- **Versions.** The kit goes to v1.13.2, a patch. `@dotln/skeleton` goes to 0.103.2 and exports three more names: `scanGateChecks`, `gateRowIdentity` and `byRecordedAt`.

## Validation

- The base's own output for a fixture record was frozen before any source changed, and the cases hold the candidate to it: every figure the meter takes from the gate record, and the health line, for a record with interleaved archives, a legacy archive and a repeated hot row, and for the same root with its hot index alone.
- Each case was shown failing first: at the base where the change is what makes it pass, and under a planted fault where it already held. The controls are in [the decisions](../../evidence/WO-299/decisions.md#wo-299-d013--the-faults-planted-again-on-the-first-rounds-code-every-row-fails-as-before-and-the-new-case-fails-under-each-fault-it-guards).
- The complete review run passed all 44 suites, 121 tasks, at the reviewed code identity in 0 h 57 min, and the document gate passes on the reviewed tree.
- [The verification](../../verifications/WO-299/VER-001.md) passed. It judged criteria 2, 3 and 4 met and recorded criterion 1 as defective: the criterion's three rows hold, but its control asks the health line to change when any kept field is dropped, and the line reads nothing that five of the fourteen fields feed. [The final review](FINAL-001.md) confirmed that with its own run and passed with no blocking finding. The line above the process table names the command that undoes the record if it is wrong.
- The final review ran both versions over the main checkout's real record. The meter's whole result was the same 1,121,048 bytes from the base's code and from this change, and a trace of the status command showed every one of the 3,461 archives read through the scan and through no other reader ([commands and output](../../evidence/WO-299/final-review-001/results.md)). Integrating `main` took in nothing.

## Limits

- The change lowers memory, not time. The scan still reads every archive in each run, six to seven seconds over main's record before and after.
- What the command still holds is the hot index, one archive at a time and the reduced rows. On main's record the largest archive is 136 MB on disk, and a scan that keeps nothing peaked at 820 MiB there.
- No case asserts a memory figure, by the order's design, so a later change that kept whole rows as well would pass every case. The peaks are the evidence, from a few runs a side, and are no promise that the task stays under its budget as the record grows.
- Seventeen other calls of `readGateChecks` in fourteen files still name no tree and parse the whole record, among them `scripts/measure-gates.mjs` and the `correct` action. They are outside this order.

## Follow-ups

Three rows go to planning, none against this change: the other readers that parse the whole record, deferred again until one is reported slow or stopped for memory; the dispatch bound's idle meter, which counted an operator's wait as worked time during this order ([D022](../../evidence/WO-299/decisions.md#wo-299-d022--the-wait-for-the-operators-restart-counted-as-worked-time-and-passed-the-dispatch-bound-the-operators-reply-authorizes-the-remaining-work-up-to-12-h-0-min-worked)); and the host-scratchpad grant, which refused the reviewer's write again ([D028](../../evidence/WO-299/decisions.md#wo-299-d028--the-final-review-was-refused-a-write-into-the-scratchpad-the-host-printed-on-claude-code-21341)). [The dispositions](../../evidence/WO-299/decisions.md#wo-299-d029--the-final-review-disposes-three-follow-up-rows-and-leaves-the-thirteen-it-only-matched).

<!-- dotln-criterion-records:start -->

- Criterion 1: defective (contradiction) by ordinal 5; npm run resume -- retract 5 --work-order WO-299 in the order's worktree undoes a wrong record before the merge.

<!-- dotln-criterion-records:end -->

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-10T16:05:07.692Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-299/executor | 11 h 53 min | 178,114,245 | unknown | 1,048 | 1,246 | 0 | 1 |
| WO-299/verifier | 0 h 12 min | 10,191,426 | unknown | unknown | 78 | 0 | 0 |
| WO-299/reviewer | 0 h 44 min | 44,664,506 | unknown | 159 | 221 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-299.

Against WO-343, the previous closed order: wall clock 8 h 7 min more; tokens 127,228,195 more; USD unknown; commands 502 more; steps 674 more; bound stops unchanged; bound acceptances 1 more.

<!-- dotln-process-meter:end -->
