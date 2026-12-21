# :sparkles: Render pull requests and release notes from the final review

**Before** A pull request could list five outstanding decisions without saying what any of them meant.

**Now** Each follow-up has its own entry with a decision ID, a description and the condition for reopening it.

**For example** The WO-999 fixture submits 201 characters for Before and receives “publication.before exceeds 200 characters”.

**For maintainers** One file defines the parts and limits of both documents, replacing a style system with 904 lines of production code.

## Read before upgrading

- **Final reviews opened before the update** Finish them with their version 1 records and hand-written files.
- **New final reviews** Fill in publication and run npm run release -- render WO-NNN with the order number before the document gate.
- **The npm run reader command is gone.** Remove it from local scripts and use the forms in product guide 15.

## Check before you merge

- **The reviewer’s account of the change** Compare Before and Now with the worked example.
- **Claims about untested work** Read Not checked beside the criterion judgments.

## What the final review changed

None.

## Not checked

- **Independent verification and final review are pending.** This executor preview cannot report their judgments or final changes.

## Still open

None.

## After the merge

Run `npm run release -- close WO-354 --publish` from the main checkout.

## How it was judged

| Criterion | Verification | Final review |
| --- | --- | --- |
| 1 | Pending | Pending |
| 2 | Pending | Pending |
| 3 | Pending | Pending |
| 4 | Pending | Pending |
| 5 | Pending | Pending |
| 6 | Pending | Pending |
| 7 | Pending | Pending |
| 8 | Pending | Pending |

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-19T19:02:07.084Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-354/executor | 0 h 0 min | 32,304 | unknown | unknown | 1 | 0 | 0 |

No dispatch is recorded for verifier, reviewer, release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-354.

<!-- dotln-process-meter:end -->
