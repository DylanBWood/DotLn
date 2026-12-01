# :sparkles: Start a target order at its base branch's current tip, with no commit to file or refresh

An order against a registered repository can now name the repository alone, as `**Repository:** <id>`. When the order starts, `worktree start` fetches the registered base branch from the clone's `origin`, creates the target worktree at that commit and records it. Every later step reads the recorded commit as it did before. Until now each order carried the commit that was current when it was filed, and bringing a stale one up to date took an amendment the operator had to authorize. An order that needs a named revision still writes `**Repository:** <id> @ <commit>` and starts there.

The fetch runs in a repository the host owns, so the clone's transport settings and hooks run nothing and none of its existing refs move. If the fetch fails, passes its limit of 0 h 10 min or the clone has no `origin`, the start goes on from the commit the clone already holds and prints one advisory with that commit's id and date. One input stops instead. A partial clone can hold the cached commit while a file its checkout needs is still on the remote. The start then names a missing object, keeps the commit pending and creates no worktree, and a retry starts at the saved commit once the object is restored. The executor handed criteria 1 and 3 over as unmet on that input. Verification and this review judge both met: every listed row holds, the stop names its remedy, the execution guide states it, and an order pinned to the same commit cannot start on that clone either. [Why the stop was chosen](../../evidence/WO-291/decisions.md#wo-291-d013--when-a-cached-commit-lacks-checkout-content) · [The review's judgment](../../evidence/WO-291/decisions.md#wo-291-d021--final-review-criteria-1-and-3-stand-as-verified-and-the-matched-follow-up-rows-are-read)

A target order's heading no longer says a version will be assigned, since none is: the template and the derived contract write it without the placeholder, and `release prepare` says the heading stays as filed. The planning check's refusal of changed order bytes now names the file, the first changed line and both ways out. The workstream board shows the registered branch for an unpinned order until it starts, then the recorded commit. An order withdrawn before it starts records the repository id, with the commit only where one was filed.

Two things change for an instance that upgrades. The start now creates every target worktree with the clone's Git hooks off, for a pinned order as well, so a `post-checkout` hook no longer runs then. This review added that rule to the execution guide, the kit guide and the upgrade notes. A control log or JSON status can also show a repository id without a base commit, for an unpinned order withdrawn before start. [Upgrade notes](RELEASE-NOTES.md)

The complete review run passed all 45 suites at the reviewed code identity. This review ran the sixteen start, fallback and activation cases again, alone, and all passed. `main` had not moved, so integration took in nothing. Four limits are recorded as follow-ups and block nothing: the board reads an order started ahead of the clone's local base branch as stale, a start on a partial clone imports the whole base branch, the advisory does not say why a fetch missed, and the incomplete-cache stop above. Every Git fixture is a local repository, so no network transport, credential helper or forge was exercised. [Verification](../../verifications/WO-291/VER-001.md) · [Final review](FINAL-001.md)

<!-- dotln-process-meter:start -->

Observation cutoff: 2026-12-01T05:17:58.298Z; source: canonical control events and the recorded gate, usage and harness observations collected by npm run meta.

| Dispatch | Wall clock | Tokens | USD | Commands | Steps | Bound stops | Bound acceptances |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| WO-291/executor | 5 h 3 min | 138,721,738 | unknown | unknown | 831 | 0 | 0 |
| WO-291/verifier | 0 h 29 min | 31,194,960 | unknown | 110 | 135 | 0 | 0 |
| WO-291/reviewer | 0 h 13 min | 11,233,696 | unknown | 48 | 79 | 0 | 0 |

No dispatch is recorded for release-close, planner, refuter, router: no completed phase attempt, usage observation, journal row or bound event names those roles for WO-291.

Against WO-293, the previous closed order: wall clock 1 h 51 min more; tokens 54,430,853 more; USD unknown; commands 39 more; steps 64 more; bound stops unchanged; bound acceptances unchanged.

<!-- dotln-process-meter:end -->
