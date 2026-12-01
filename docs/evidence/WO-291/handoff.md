# WO-291 implementation handoff

A target order may name its repository alone. A fresh start fetches the registered base branch from the clone's first configured origin URL and records the chosen commit before activation. An explicit pin still starts at its named commit. The local release target is v1.7.0. [Execution decisions](decisions.md) · [Release notes](../../final-reviews/WO-291/RELEASE-NOTES.md)

## Acceptance criteria

**Criterion 1:** unmet. WO-291-D013. Suggested verifier class `absent-input`. The filed table promises a usable worktree even when a failed or timed-out fetch leaves a required file unavailable. All six named start scenarios pass with complete checkout content. Additional controls pass for SHA-256, a successful partial-clone fetch, Git's first configured origin URL and a local origin with a trailing space. The incomplete-cache cases retain the chosen commit and stop before creating a worktree or branch.

**Criterion 2:** met. Both target registrations and the activation event name the new worktree's HEAD. A direct activation without a bound target worktree adds no event and names `worktree start`. A retry after the origin advances again keeps the pending start's base.

**Criterion 3:** unmet. WO-291-D013. Suggested verifier class `absent-input`. Failed fetch, timeout and missing origin produce one advisory with the commit's full id and ISO committer date. A successful fetch produces none. When a partial clone lacks a checkout file, the command emits the advisory and exits nonzero. Both the offline and reachable-origin timeout fixtures preserve every ref, both worktree directories stay absent and the control log gains no event. Restoring the required blob and retrying activates at the saved commit after the origin has advanced.

**Criterion 4:** met. Each pinned and unpinned workstream fixture exercises the open and activated projections, the observation record and index freshness. An unstarted id-only order displays the branch while the stored base is `unknown`. After activation the board shows its recorded commit. Reading a newly amended draft before refresh also discards the former pin's integration and staleness. Replacing a pin with the branch on the board failed both pinned controls.

**Criterion 5:** met. Withdrawing an unstarted target records the repository id in both forms and includes the commit only when the order pinned it. Omitting the pin from every withdrawal failed the pinned fixture. An id-only activation still fails validation.

**Criterion 6:** met. The derived-order fixture reads the materialized target heading and its compiled pin. The target heading omits the version placeholder, and a self heading keeps it. A version-free target starts and records its activation. Requiring a placeholder makes that start fail.

**Criterion 7:** met. The target release-preparation fixture begins and ends with clean Git status. The command reports that the target records no release, changes no files and leaves the heading as filed, including a previously filed placeholder.

**Criterion 8:** met. The planning fixtures exercise an edited judged heading, an ordinary body edit after allowed version assignment, and invalid appendices after authorized amendments. The refusal identifies the physical order path and the first unadmitted line and gives the restore and authorized amendment routes.

**Criterion 9:** met. The parser accepts the repository id alone or with a full commit. A short pin fails and the diagnostic states both accepted forms.

**Criterion 10:** met. The complete review selection passed the plain product suites and its review additions, including all eight declared preflight suites. The separate document gate passed all 29 suites on the same code identity. Both passing rows are recorded below.

## Execution evidence

The branch terms check screened 69 changed files. It listed zero context lines to read and zero refusals. The adjacent-work queue held no items.

The complete run of `npm test -- --review --keep-going --serial` passed all 45 selected suites across 122 fresh tasks in 2 hours 32 minutes. The review selection includes the plain product gate. The prior complete runs and their repairs are recorded in WO-291-D011 and WO-291-D012. The passing complete row is `host-gate:66ce74fff4bbbc0ede1441c5ab6a914d66cdf2d5079a7719bcc186708f25cdd1:npm test`.

The document run of `npm run test:docs -- --keep-going` passed all 29 suites in 0 hours 3 minutes. Its evidence reference is `host-gate:66ce74fff4bbbc0ede1441c5ab6a914d66cdf2d5079a7719bcc186708f25cdd1:npm run test:docs`. The candidate tree was `fcac1423b04665166e6f1d24ec3f66c7ad859f7a`. Its companion tree `f201b153c73d07eda14c59efc4a65ce3861ae9f7` excludes this order’s evidence directory, so the passing row covers the final criterion judgments. [Document gate repair](decisions.md#wo-291-d014--route-the-kit-reader-through-standing-guidance)

The Git fixtures are local synthetic repositories. The timing samples, baseline controls, fault controls and reader-by-reader evidence are in the decisions. The new table entry sets the target remote lookup and fetch to 0 hours 10 minutes by default. The planning check also passed on the live work-order corpus. The release check passed for application target v1.7.0, skeleton 0.97.0 and console 0.7.0. The publication check found all linked source sections current.

The operator delegated the incomplete-cache choice and requested research from Claude Fable. The host reported `claude-fable-5-2` and the selected effort was `xhigh`. The implemented recovery uses one remote-fetch deadline. The regression checks both an unavailable origin and a timeout against a reachable origin, clone-owned hooks and transport settings, the selected commit's actual files and the absence of a newly created branch. A separate synthetic treeless clone identified its missing root tree. With 2,000 missing blobs, the bounded diagnostic still named a valid blob. [Fallback decision](decisions.md#wo-291-d013--when-a-cached-commit-lacks-checkout-content)

## Independent review

self-review: found 12; fixed 10; recorded 2; rounds 3; unreviewed 264 lines (post-review gate fixture repairs and the delegated partial-clone recovery, including its Git form inventory)

The count covers 216 additions and 48 deletions in the four authored source and test files and the Git form inventory since round 3's reviewed tree.

Round 1's criteria, design, consistency and combined workers raised nine distinct findings. Eight were fixed. The console lifecycle phase list remains a recorded design improvement. Round 2's four workers added three distinct cases. The trailing-space origin and the planning diagnostic after an authorized body amendment were fixed. Round 3's combined worker reproduced the incomplete-cache case and its recovery. The delegated product choice and the two additional fallback regressions came after the ladder. The nine review reports are under `docs/control/local/reviews/WO-291/`. Rounds 1 and 2 each have `criteria`, `design`, `consistency` and `combined` reports. Round 3 has `combined`. [Review decisions](decisions.md#wo-291-d010--final-delta-review-and-verifier-routing)

The nine review launches and rechecks used the instance's default Codex worker, selected as `gpt-6.2-sol` at `max`. Round 1's design and consistency workers had no independent model readback. The later research used two Claude CLI launch attempts, of which one reached Fable and returned a recommendation.

## Actor and usage

```json
{
  "harness": "codex-cli",
  "harnessVersion": "0.172.0",
  "model": "gpt-6.2-astra",
  "effort": "max",
  "source": "codex-session-readback"
}
```

The Codex transcript counter covers this dispatch. The entry observation was at 2026-11-30 19:39:23 UTC. The handoff observation was at 2026-12-01 00:40:37 UTC. The closeout response gives the final observed total.

The new default starts an unpinned target at the remote tip when the host fetch succeeds. A pinned order keeps its declared commit. The delegated fallback preserves the deadline and the chosen commit through recovery. The filed success promise still exceeds what an incomplete, unreachable cache can supply.
