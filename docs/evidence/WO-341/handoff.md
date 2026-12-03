# WO-341 implementation handoff

The installed prompt and Stop now select gate files by the session's bound when rendering gate durations. All 13 scenarios and both reader cases passed individually. A trace on an ordinary dispatched executor Stop also establishes the limit of this change.

**Criterion 1:** unmet — contradiction. The displayed session facts, timestamp allowance, full-history caller, and prune assertions passed. On valid writer-produced data, the dispatched Stop opened older hot and archive files to check standing completion evidence and count phase-wide runs. The order expressly preserves those other callers. The verifier has a physical read counterexample, the independent reproductions, and planning follow-up `FUP-04959ccf4eefeac9`. [Decision](decisions.md#wo-341-d004) [Paired review](decisions.md#wo-341-d006)

**Criterion 2:** met — the Discipline section describes the gate-duration bound and the historical completion and accounting lookups. The decisions contain the base failures, six fault observations and their dispositions. The regenerated index lands at the start of each decision. [Execution guide](../../product/07-execution-guide.md#discipline) [Controls](decisions.md#wo-341-d002) [Decisions index](../../lineage/decisions-index.md)

**Criterion 3:** met — the complete `npm test -- --review` row passed at 2026-12-03T09:23:39.484Z and covers the product test requirement. The corrected `npm run test:docs` row passed all 29 suites at 2026-12-03T09:29:54.061Z. Its candidate tree was `9853b9580fc3d3d9977415106bc33a738c6abdf6` and its tree excluding this order's evidence was `2079e1d93522f96fc839fbe94f413d60a4501b9d`. `git diff --check` was clean. [Document repair](decisions.md#wo-341-d007)

## Executable evidence

The single selected `npm test -- --review` completed in 0 h 48 min. Its passing `npm test` row covers all 43 required suites. All ten preflight names passed, four as top-level suites and six as checks within the generated suite. It recorded 120 freshly executed tasks, zero reused tasks and zero unrun suites at 2026-12-03T09:23:39.484Z. Code identity was `ca33e858ce25cdaa286313774725ba2387308eda028669ec46653665a864e888`. Code identity and build output stayed stable across the run. The closeout selection consumes this complete review row for the product test requirement.

The before-and-after samples used the same 37,103,834-byte hot index and 3,386 archive files totalling 581,663,332 bytes. Across five invocations per hook and revision, median process latency fell 95% for the fresh prompt and 97% for the fresh Stop. These measurements cover undispatched sessions. Host delivery latency and dispatched-session latency were unmeasured. [Samples and method](hook-timings.json)

## Review and cost

self-review: found 5; fixed 2; recorded 3; rounds 1; unreviewed 170 lines (document edits after round 1 including this handoff, counting additions and deletions; zero product code lines).

The four independent `default` workers reviewed tree `d553983c253044a0ec59d7950bc87be1068787a6`. The local reports are `round-1-criteria.md`, `round-1-design.md`, `round-1-consistency.md` and `round-1-combined.md` under `docs/control/local/reviews/WO-341/`. Their ten entries described five distinct findings. The document-only fixes ended the ladder after round 1. The historical readers, journal reread at prune, and repeated reads of recent gate files are recorded with their evidence and reopening conditions. [Judgments](decisions.md#wo-341-d006)

The change removes full-history parsing from the session's gate-duration lookup. It adds file modification-time checks, one bounded reader, a shared hook scope and 15 cases. Release preparation assigned kit v1.9.2 and skeleton 0.99.1. The skeleton manifest and workspace lockfile are feedback source paths with version-only changes. The feedback checker normalizes those pins. Authority evidence was re-minted at revision 001 and the publication source lock was regenerated. [Release and generated evidence](decisions.md#wo-341-d005)

The authorized session-facts change achieved its measured outcome. The whole-Stop file-open requirement remains for independent judgment. The scope decisions and remaining work are recorded in this order's evidence and follow-up register.

Executor attestation is Codex CLI 0.173.0, gpt-6.2-astra at max, from `codex-session-readback`. The dispatch usage source was `codex-transcript-counter`. The entry cutoff was 2026-12-03T08:15:40.690Z and the handoff observation cutoff was 2026-12-03T09:29:54.768Z. Dollar cost was unavailable. Four Codex reviewer launches and zero re-tasks were observed directly. The harness usage counter omitted those launches.

The branch terms screen listed zero context lines for reading and zero refuse lines.
