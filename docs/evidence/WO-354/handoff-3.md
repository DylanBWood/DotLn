# WO-354 — ready to verify at `b7280d6f4d075442ba855f47cfd11d446b5b175e`

**What it does now**

Updated kits point roles to the guides the owner moved. A final review catches text the publisher would refuse while the reviewer can still correct it and retry the same review.

## Criteria

| Criterion | Observed result and evidence |
| --- | --- |
| 1 | The completion command names bad fields together and still accepts an older review. See `scripts/test-phase-result.mjs`. |
| 2 | The headings match, empty lists say `None.` and waived rows remain. `scripts/test-github-body.mjs` also checks link text and destinations. |
| 3 | `scripts/test-release-preparation.mjs` checks repeat rendering, the gate receipt, unchanged files and the forms used after both verdicts. |
| 4 | `scripts/lib/target-worktree-fixture.mjs` checks refusals, corrected publications, titles, headings and a stored link rewritten for the forge. |
| 5 | `scripts/test-docs-check.mjs` catches an edited page and unapproved growth, permits cuts and applies approval to the named limit alone. |
| 6 | `no-style-profiles.mjs` found 0 references in 26 files. `scripts/test-launchpad-export.mjs` checks both files and required reads after moves. |
| 7 | The kit guide, products 07, 08 and 15 and `docs/lineage/decisions-index.md` reflect the repair. `npm run publication:check` passed. |
| 8 | `npm test -- --review --keep-going` passed 46 groups, `npm run test:docs -- --keep-going` passed 27 and `git diff --check` was clean. |

## Where to look first

| Place | Why |
| --- | --- |
| `scripts/lib/harness.mjs` and `scripts/lib/harness-context.mjs` | A moved document has to resolve in both installed skill directories, including when its name contains punctuation. |
| `scripts/lib/branch-terms.mjs` and `scripts/lib/review-publication.mjs` | Review must catch refused text both on the branch and in the new line that saves the forms. |
| `scripts/lib/document-forms.mjs` | A visible address can look right while the link points elsewhere. |
| `notePartsAt` in `scripts/lib/review-publication.mjs` | Only a pass stores its forms. Draft notes can survive a failed review. |
| `scripts/launchpad.mjs` and `scripts/test-launchpad-update.mjs` | An opted-in root move must affect the first update. The second application must change no bytes. |

## Duties

| Duty | Result |
| --- | --- |
| 1 | Done. `base-controls.txt` and WO-354-D001 preserve all 11 original controls at `42f959f73`. |
| 2 | Done. The 10 steps stand. The 5 saved reproductions passed on the repaired code. |
| 3 | Done. WO-354-D050 and D057 record the 2 scope checks and the combined review. |
| 4 | Done. Read the repair again against VER-002 and checked the final changes against the reviewed tree. |
| 5 | Done. See the kit guide, products 07, 08, 14 and 15, decisions, index and the v1.18.0 preview. |
| 6 | Done. All 46 review groups and 27 document groups passed. The private-term screen listed 0 lines to read. |
| 7 | Done. D051 to D060 cover all 4 findings from VER-002, the combined review and both check failures. |

## Not done

None.

## Review

The combined repair review found 3 issues in 1 round. All 3 are fixed and 0 remain. The report is `docs/control/local/reviews/WO-354/repair-10/round-3-combined.md`. The tool numbers it 3 after the planner and refuter checked the 5 returned cases.

The 359 lines added or removed after that review include its fixes, tests, decisions and regenerated documents. The executor checked those changes. The review covered tree `3e74a4441273e7c9cf8b54327840846d38f2c155`.

The link checks use the local Markdown parser. Both publication paths use a recording forge. No live pull request was opened.

## Process cost

The codex-transcript-counter dispatch counter went from 48,670 tokens at 2026-12-20T22:56:06.150Z to 50,249,835 at 2026-12-21T02:03:34.432Z over 3 h 8 min, including checks and waiting. Dollar cost is unavailable.

The executor launched 3 workers. The host supplied no worker usage counters. The executor attestation comes from the Codex session readback.
