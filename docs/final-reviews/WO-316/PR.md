# :speech_balloon: Name the paths that keep an update from finishing, title a prepared release's decision, and list a follow-up request's fields in the usage

Three messages the kit gives an instance's operator now carry what the operator needs to act on them. Until now each one led to a step done by hand: running `git status` after a refusal that named no path, adding a title to a generated heading, and reading the kit's source for the fields of a request. Nothing these messages guard has changed, and no refusal is added.

## What changes

- **`update --finish` in a checkout that is not clean.** The refusal keeps its opening line, then lists each path as `git status --porcelain --untracked-files=all` prints it, one to a line, and ends with what to do: commit, move or remove the listed paths, then run the same command again. A rename shows both names. `main` does not move, and a clean checkout finishes as before.
- **The decision a release preparation writes.** Its heading carries a title, `## <id> — Assign application target <version>` or `## <id> — Retime application target <old> to <new>`, as an authored decision's does, so it can be found by what it decided. Its reasons describe the instance's own release and no longer cite one of core's orders by number, which an instance does not hold. A preparation whose target is current still appends nothing.
- **The usage of `npm run plan -- followups`.** After the command's forms it names the seven fields of an `--apply` request, says that a batch is a nonempty array of requests with one `expectedRevision`, and names the six statuses a row may take. What the command admits is unchanged.

The kit guide carries the same in two places. [The commands a pass runs](../../KIT.md#the-commands-a-pass-runs) gives a request's form, with which statuses need a reopening condition and what `targets` holds for each. [Take a starter update](../../KIT.md#take-a-starter-update) says what the refusal lists and what to do about it.

## Validation

The complete review run passed at code identity `d37988cf64141c7f58baa3d04a898682ced7cc581f3bbb3807dbc5ca19134e96`: 43 suites and 118 tasks in 0 h 55 min. Final review changed no source after it, and `main` had not moved, so integration took in nothing. [VER-001](../../verifications/WO-316/VER-001.md) judged all three criteria met, with its own probe of each and the new cases run against a copy of the base.

[FINAL-001](FINAL-001.md) ran each criterion's cases alone (11, 8 and 7 cases, none failing) and the two paths the verification named as not run. A preparation that reads origin's tags wrote both titled headings, named no other order anywhere in either decision, and left the decisions file alone on a second run (20 of 20 checks). A refusal over 20,000 untracked files listed every one and reached the command's error output whole, at 880,130 bytes; five other dirty shapes the verification had not tried each produced the opening line, Git's own status lines and the remedy (26 of 26 checks). The commands and results are in [the review's runs and probes](../../evidence/WO-316/final-review-001/results.md).

## Limits and what is left

- Not run on Windows, or with a Git other than 2.55.0. The refusal's listing is Git's own output, so a name with a space, a quote or a non-ASCII letter appears quoted as that Git prints it.
- A refusal lists every dirty path, however many there are.
- The usage and the request validator each keep the lists of fields and statuses. A case fails when a field leaves the validator, and a field added to the validator alone would pass. This is deferred until either list changes ([WO-316-D006](../../evidence/WO-316/decisions.md#wo-316-d006--keep-the-export-links-usable-and-record-the-usage-maintenance-note)).
- Two other texts the kit writes into an instance still name one of core's orders: the generated history page's Sources and limits section, and the release entry of an order that committed no reviewed notes. Both are as on `main` and outside this order's three messages. The review found them while reading what the verification had left unread and recorded them for planning ([WO-316-D012](../../evidence/WO-316/decisions.md#wo-316-d012--board-two-more-places-where-the-kit-writes-an-order-number-of-cores-into-an-instance)).
- WO-288's worktree holds earlier forms of the same three messages, worded differently. When that order integrates `main`, this order's cases decide which text stands.

## Also in this branch

The review moved three of WO-282's decision links in the kit guide's section on taking upstream updates onto the Decisions line of the subsection each belongs to, as an earlier follow-up asked of the next order to write there ([WO-316-D010](../../evidence/WO-316/decisions.md#wo-316-d010--move-three-decision-links-of-wo-282-to-their-subsections-in-the-kit-guide)). It disposed four follow-up rows this change met and left nine it only matched ([WO-316-D011](../../evidence/WO-316/decisions.md#wo-316-d011--dispose-four-follow-up-rows-this-change-met-and-leave-nine-it-only-matched)). The first commit records release v1.9.0 in the release history, with the starter's refresh that followed it. Those records were written after the previous order merged, and this branch commits them as the branch before it committed the record of v1.8.1.

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-02T19:48:40.283Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-316/executor | 1 h 26 min | 39,652,873 | unknown | unknown | 215 | 0 | 0 |
| WO-316/verifier | 0 h 20 min | 21,902,145 | unknown | 118 | 129 | 0 | 0 |
| WO-316/reviewer | 0 h 35 min | 41,941,567 | unknown | 160 | 228 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-316.

Against WO-292, the previous closed order: wall clock 1 h 25 min less; tokens 27,527,339 fewer; USD unknown; commands 4 more; steps 3 more; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
