# WO-354 — ready to verify at `5b8eb53f57f8585c49b4df7ae2ba6fb4ecfc940c`

**What it does now**

Reviewers can correct text before acceptance. Teams can use their own naming rules and keep private checks. Updates follow moved guides. Later rule changes leave accepted publications intact.

## Criteria

| Criterion | Observed result | Evidence |
| --- | --- | --- |
| 1 | Completion names invalid fields, counts unsettled items and accepts older reviews. | `scripts/test-phase-result.mjs` |
| 2 | Both documents keep their headings, empty sections and waived rows. Links keep their address. | `scripts/test-github-body.mjs` |
| 3 | Two renders match. The pass leaves both files alone and keeps the accepted forms. | `scripts/test-release-preparation.mjs` |
| 4 | A changed word stops either publish. The local forge gets the corrected text. | `worktree` and `target-worktree` suites |
| 5 | The page reflects the limits and an increase needs a matching rule. | `scripts/test-docs-check.mjs` |
| 6 | 26 paths are clear. Export carries both files and respects local edits. | `no-style-profiles.mjs` and `scripts/test-launchpad-export.mjs` |
| 7 | The guides cover the change. The index reaches D045. | `npm run meta` and `npm run publication:check` |
| 8 | All 45 review groups and 27 document groups passed. The diff was clean. | `npm test -- --review`, `npm run test:docs` and `git diff --check` |

## Where to look first

| Place | Why |
| --- | --- |
| `target-text-refused-after-pass.mjs` | Target text must be correctable before acceptance. The same screen covers selected release notes. |
| `moved-control-root.mjs` | The updater and review command must agree on the configured location of the forms. |
| `accepted-record-judged-again.mjs` | Changes to limits and decisions after a pass must leave the accepted edition intact. |
| `scripts/test-target-worktree-publish.mjs` | The team can decline naming checks and retry a missing private list without changing the review. |
| `scripts/test-launchpad-export.mjs` | An older local lint survives an update. Links and a local form survive two folder moves. |

## Duties

| Duty | Result |
| --- | --- |
| 1 | Done at implementation. D001, D002 and base-controls.txt record 11 controls before the first source edit. |
| 2 | Done. All three retained reproductions passed, as did the added cases for other teams, paths and decisions. |
| 3 | Done. One combined repair review, with all eight findings judged in D038 and D039 and fixed. |
| 4 | Done. Reread the repair diff, including the later fixes. Checked generated files through their generators. |
| 5 | Done. Products 07, 08, 14 and 15, KIT.md, the release, decisions and index are current. |
| 6 | Done. Both gate rows passed. The branch terms check listed 0 lines, so 0 needed reading. |
| 7 | Done. VER-001 F1 to F10 are covered here and in D028 to D045. The register returns no open item. |

## Not done

None.

## Review

| Found | Fixed | Recorded | Rounds |
| --- | --- | --- | --- |
| 8 | 8 | 0 | 1 |

The combined review covered the repair since VER-001. Its report is
`docs/control/local/reviews/WO-354/repair-6/since-e2458e726b4b/round-1-combined.md`.

The fixes after that round changed 899 lines before this handoff, including
472 in scripts and tests. I read the changes and ran both suites. There was
no second independent review. Publication tests used a local forge.

## Process cost

The dispatch counter rose from 96,721 tokens at 2026-12-20T05:31:53.262Z
to 60,348,268 at 2026-12-20T08:48:36.112Z over 3 h 17 min, including gate time.
The source was `codex-transcript-counter`.

Codex CLI 0.179.0 reported gpt-6.3-astra at max effort. The worker's model
and effort were unavailable from the host.
