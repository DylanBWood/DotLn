# WO-292 implementation handoff

**Criterion 1:** met. The launchpad emit refreshed registered targets with missing or differing stop levels, preserved the installed profile and left current guards untouched. The 12 acceptance cases exercised both writer contenders, release and retry, and the gone and occupied diagnostics. A failed manifest write restored the previous installation. Additional cases covered a current occupied target, concurrent profile selection and an actual release close during receipt publication. [Controls and refresh decisions](decisions.md#wo-292-d001)

**Criterion 2:** met. The installed Claude target permission hook admitted tracked launchpad files by their physical destination, including a directory link followed by a parent component. The five acceptance cases exercised the fixed harness lane, target credentials and paths outside both checkouts. The supplemental cases covered linked and edited configuration, moved control state and case aliases. [Read and recovery evidence](decisions.md#wo-292-d009)

## Validation

The complete `npm test -- --review` run passed 45 suites in 0 h 54 min. It ran 122 fresh tasks, including target-worktree, harness-fixtures, launchpad and skeleton. The review row recorded exit 0 at `2026-12-02T00:27:27.035Z`, for tree `25e2a7bba9f8d34837aaa59b9b53f8d41e723479` and code identity `2ac57ef15af84180114fabdd76f0f17c249009e69b9bcf3b9592399ab98130eb`. Both input identity and build output remained stable during the run.

The document check for this handoff is `npm run test:docs`. Its standing document row and the complete review row are the evidence consumed by `implementation-ready`. The branch terms screen listed zero context-mode lines for review. The generated commands page, authority edition WO-292/004, release surfaces and publication check passed. The local release preparation selected v1.9.0 and skeleton 0.99.0. [Release notes](../../final-reviews/WO-292/RELEASE-NOTES.md)

The first document run identified nine dispatch fields missing their control prefix. The corrected records passed the checker's dispatch predicate before the document gate was repeated. [Document repair](decisions.md#wo-292-d011)

## Independent review

self-review: found 16; fixed 13; recorded 3; rounds 3; unreviewed 116 lines (final review disposition, document gate repair and their generated projections)

Compared with the third reviewed tree, the document candidate has 69 changed lines in the decisions, 18 in the decision index and 29 in the follow-up register, counting additions and deletions. The final handoff belongs to the executor. The code is the reviewed version. Counts combine duplicate findings across workers in the same round.

| Round | Found | Fixed | Recorded | Reports under `docs/control/local/reviews/WO-292/` |
| --- | ---: | ---: | ---: | --- |
| 1, paired | 12 | 11 | 1 | `round-1-criteria.md`, `round-1-design.md`, `round-1-consistency.md`, `round-1-combined.md` |
| 2, recheck | 3 | 2 | 1 | `round-2-criteria.md`, `round-2-design.md`, `round-2-consistency.md`, `round-2-combined.md` |
| 3, combined delta | 1 | 0 | 1 | `round-3-combined.md` |

The default Codex worker furnished nine judgments. There were ten uses, including one re-task to correct the report shape. Host readback reported gpt-6.2-sol at max effort for eight judgments. The first combined worker's readback was unavailable. [Round dispositions](decisions.md#wo-292-d006)

## Compatibility and limits

- A registered target with matching stop levels retains its pinned runtime. A scoped emit on an idle worktree installs the updated hook. The Codex profile flag preserves a Codex installation. The hooked Read qualification used the Claude target profile. [Upgrade guidance](../../final-reviews/WO-292/RELEASE-NOTES.md#read-before-upgrading)
- A forced exit just after the receipt rename can leave a current installation with a dead target writer. The ordinary root emit and the unqualified release in either checkout left it in place in the fixture. Release close retained the worktree. The follow-up records this interruption boundary. [Recovery observation](decisions.md#wo-292-d010)
- Two version-pin files in the feedback-source inventory changed. Their judged feedback behavior matched the base. The work order's original estimate and the actual edits are both recorded. [Source inventory](decisions.md#wo-292-d006)

The outcome matches the order's objective. The ordinary update emit replaces the manual refresh for targets behind the launchpad's levels. The fixture measurements include the cost of performing those writes. Core's warm emit had no registered targets. [Before-and-after timings](decisions.md#wo-292-d009)

**Actor attestation:** `{"harness":"codex-cli","harnessVersion":"0.172.0","model":"gpt-6.2-astra","effort":"max","source":"codex-session-readback"}`

**Process cost:** At entry, the dispatch-scoped Codex transcript counter reported 93,238 total tokens through `2026-12-01T22:41:31.716Z`. The handoff readback used the same counter and scope through `2026-12-02T00:27:29.752Z`. The final counter belongs to the local usage receipt and executor response. Monetary cost was unavailable.
