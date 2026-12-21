# :sparkles: Render the pull request and release notes from the final review's record

**Before** A final reviewer wrote the pull request and the release notes by hand, and their parts, order and length differed from one order to the next.

**Now** The reviewer fills in one record, the launchpad renders both documents from it in one form, and a pass is refused while the record breaks that form.

**For example** A record that leaves the open follow-up WO-354-D062 out of Still open is refused with the line publication.open omits WO-354-D062.

**For maintainers** docs/control/document-forms.json holds both forms and 3 modules of 965 lines render and check them, where the reader profiles' 2 modules held 904 lines.

## Read before upgrading

- **A final review opened before the update keeps its version 1 record.** Finish it with its hand-written PR.md and RELEASE-NOTES.md.
- **A final review opened after the update writes a version 2 record.** Fill in publication and run npm run release -- render WO-NNN before the document gate.
- **npm run reader, the reader profiles and their examples are gone.** Remove the command from local scripts and take each form from product 15.

## Check before you merge

- **This request is the first that the launchpad renders and publishes from a record.** Compare its parts with the Pull request table of docs/product/15-what-each-document-says.md.
- **The final review rewrote 1 paragraph of product 08 as 3.** Read the 3 paragraphs above Commit distinct coherent changes in docs/product/08-publication-compiler.md.
- **GitHub turns a recorded account name or issue number into a mention or a link.** Read WO-354-D063 in docs/evidence/WO-354/decisions.md before a recorded text names either with its sign.
- **The branch carries v1.17.0's tag record and the starter's refresh to it.** See docs/control/release-history.json and docs/siblings/README.md, as the branch of WO-353 carried v1.16.0's.
- **The notes say that verification ran npm test at 01:56 UTC, where the executor ran it.** Read the first line under Evidence and compatibility in RELEASE-NOTES.md beside WO-354-D066.

## What the final review changed

- **Product 08 gives the rule of no sentence quota to a request written by hand alone.** The section set that rule beside the form's limits and named no request for either.
- **Decisions D063 to D066 and 1 reproduction stand under docs/evidence/WO-354.** Each records a defect that the review met: 3 are left open, and 1 is the edit to product 08.

## Not checked

- **A pull request opened on GitHub itself; this review's publish opens the first rendered one.** GitHub could show a whole body otherwise than its lines on the markdown endpoint.
- **An instance's own update route on a real instance: a merge of the starter, then the emit and the sync.** A conflict or an unresolved read could appear that core's route to 2 clones does not show.
- **The diffs of the test files, beyond the 3 cases that the planted faults reach.** A weakened assertion in another case would pass.
- **A target order's rendered request and records request on a real target repository.** The outward request could differ from the fixtures' on a real forge.
- **The suites as whole suites; the complete run's rows at this code identity are consumed.** A fault that only a second run shows would be missed.

[All unchecked items in the final review](FINAL-001.json)

## Still open

- WO-354-D021 — **A recorded address, account name, issue number or commit id can reach GitHub as other characters or as a link.** A pull request or a release note shows a recorded text with other characters.
- WO-354-D062 — **npm test -- --only runs a suite again where a passing row at the code identity already holds it.** A verifier runs again a suite that a passing row holds at the same code identity, with no finding to reproduce.
- WO-354-D066 — **The release notes say that verification ran a gate where it used a row that another role recorded.** A release's notes say that a role ran a gate that its session did not run.

## After the merge

Run `npm run release -- close WO-354 --publish` from the main checkout.

## How it was judged

| Criterion | Verification | Final review |
| --- | --- | --- |
| 1 | met | met |
| 2 | met | met |
| 3 | met | met |
| 4 | met | met |
| 5 | met | met |
| 6 | met | met |
| 7 | met | met |
| 8 | met | met |

[VER-001](../../verifications/WO-354/VER-001.md) failed.

[VER-002](../../verifications/WO-354/VER-002.md) failed.

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-21T04:51:12.218Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-354/executor | 14 h 34 min | 202,260,976 | unknown | unknown | 1,319 | 0 | 0 |
| WO-354/verifier | 4 h 27 min | 156,791,228 | unknown | 1,131 | 1,205 | 0 | 0 |
| WO-354/reviewer | 0 h 0 min | 264,256 | unknown | 105 | 124 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-354.

<!-- dotln-process-meter:end -->
