# :sparkles: Carry a release's Read before upgrading on the starter's tag and Release

**Before** The kit guide told an instance's owner to read a release's Read before upgrading, and only core's own GitHub Release held it; the starter's tag gave the release's name and core's commit alone.

**Now** The starter's tag and Release for a release carry its Read before upgrading, and two lines in the kit guide print the newest release's note in an instance that holds no starter tag.

**For example** In the release suite's starter, git for-each-ref --format='%(contents)' refs/tags/v0.2.1 prints Starter v0.2.1, the Core commit line and, under Read before upgrading, - Rename the widget folder.

**For maintainers** Release close hands the starter refresh the note that core's notes print, where 6 of 11 rows failed at the base, and a resumed worker counts as running, where 4 of 5 cases failed before the fix.

## Read before upgrading

- **The starter's tags and Releases carry a release's Read before upgrading from this release on.** Print it with the two lines under Take a starter update in the kit guide; for an earlier release, read core's Release.

## Check before you merge

- **The harness fix for resumed workers rides in this patch on a reading of the operator's message.** Read WO-351-D012 and WO-351-D008 in docs/evidence/WO-351/decisions.md, and say at the pull request if the message asked for no fix here.
- **Release close writes the upgrade item into the starter's v1.18.1 tag, and a published tag is never rewritten.** Read the Read before upgrading section of docs/final-reviews/WO-351/RELEASE-NOTES.md as an owner who holds the starter alone.
- **The kit guide's example of a named release names v1.18.1.** Before the merge, git ls-remote --tags origin v1.18.1 prints nothing; a retime to another version changes the example by hand.

## What the final review changed

- **Three pending follow-up rows are deferred again in docs/planning/followups.json.** Each reopens when an order edits a file this order edits, and the edits change nothing the rows ask for (WO-351-D013).
- **Decisions WO-351-D011 to D014 and final-review-probes.txt join the order's evidence.** They hold the review's judgment, its live readings and a scratchpad refusal the review met.

## Not checked

- **A release close with a note against the live starter; v1.18.1's own close is the first.** A fault there leaves a wrong or missing note on a starter tag that is never rewritten.
- **A resumed worker on Copilot, or on any host that exports no process id.** There a turn's end can still remove a prepared review's input, as on main (WO-351-D009).
- **An update's publish with every starter tag under refs/upstream-releases/ was read in code and not run.** Its verdict and its 2.5 s of added time rest on WO-351-D004's one measurement with 71 tags.
- **npm run worker -- review --prepare in a live session; only the owner function was called live.** A prepared input could get another owner than the suite's case shows and go at a turn's end.
- **The ladder's 9 review reports, which VER-001 read against WO-351-D006 to D009.** A finding the executor judged wrongly would pass unseen by this review.

## Still open

- WO-351-D010 — **A worker whose end is journaled before its resume shows a negative elapsed time.** A host recording shows an end before the recorded resume, or the task timing calculation changes.

## After the merge

Run `npm run release -- close WO-351 --publish` from the main checkout.

## How it was judged

| Criterion | Verification | Final review |
| --- | --- | --- |
| 1 | met | met |
| 2 | met | met |
| 3 | met | met |
| 4 | met | met |

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-22T03:57:21.617Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-351/executor | 3 h 45 min | 98,046,377 | unknown | 665 | 715 | 0 | 0 |
| WO-351/verifier | 0 h 12 min | 13,547,349 | unknown | unknown | 99 | 0 | 0 |
| WO-351/reviewer | 0 h 34 min | 43,661,956 | unknown | 119 | 179 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-351.

<!-- dotln-process-meter:end -->
