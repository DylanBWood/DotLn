# WO-291 final review

**Verdict:** Pass. The ten criteria are met at the reviewed code identity. Integration took in nothing, because `main` had not moved. The executor handed criteria 1 and 3 over as unmet on an input their tables do not list. This review judges both met, as VER-001 did, on its own run of the cases. Two findings of this review were fixed in documents and block nothing.

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.333","model":"claude-fable-5-2","effort":"xhigh","source":"claude-session-readback"}

**Process cost:** entry 423111 tokens; handoff 11233696 tokens; source claude-transcript-message-usage

The entry figure is the dispatch-scope total read at 2026-12-01T05:04:15Z. The handoff figure was read at 2026-12-01T05:16:20Z, before this report was written, and 10870939 of its tokens are cached input. The host supplied no dollar cost. The dispatch stood at 0 h 13 min of its 8 h 0 min bound at that reading, with no complete run started. This review launched no worker: 0 of the 20 agent uses. The reviewer ran in Claude Code 2.1.333, the version the session's hook observed, as `claude-fable-5-2`, which the host reports. The effort `xhigh` is the session's selected value, read from `CLAUDE_EFFORT`. The order names `high` for its reviewer, and effective effort is unknown.

## Subject and integration

The subject is branch `wo-291` at `46c2914452be3e126b6c3371117edadf58c2e4dc` with the order's uncommitted change. `origin/main` was fetched in this review and is that same commit, the merge base. `npm run worktree -- integrate WO-291` printed that the worktree is not behind `main` and took in nothing. The code identity is `66ce74fff4bbbc0ede1441c5ab6a914d66cdf2d5079a7719bcc186708f25cdd1`. The passing complete review row at that identity was recorded at 2026-12-01T00:32:24Z: 45 required suites in 2 h 32 min. This review changed documents only, so that row still stands and the document gate alone was owed.

VER-001 is the whole verification sequence. I read the order, the handoff, VER-001 with its probe record, decisions D001 to D019 and the whole diff against the merge base: every changed source, test, fixture and authored document. The generated hook files differ only in the runtime snapshot's path, and the manifest only in hashes and that path. The generated index pages, the decisions index and the follow-up register were read for what changed in them, not line by line.

## Criteria

**Criterion 1:** met. Each of the six rows passed alone in this review, under the bounded probe wrapper, at the reviewed identity: `remote advanced`, `fetch failed`, `fetch timed out`, `no origin`, `explicit pin` and `clone hooks and upload program`. Each case reads the worktree's `HEAD`, both registrations, the activation event, the clone's unmoved refs and the two marker files. The executor's unmet line rests on a seventh input, a partial clone whose cached commit lacks a file its checkout needs after a missed fetch. The table does not list it. The start refuses it with the missing object, the saved commit and the retry command, and the execution guide states that stop. The two committed cases for it passed here as well: the retry starts at the saved commit once the object is restored. An order pinned to that commit cannot start on that clone either, as VER-001's probe shows. No defect is recorded, because the rows as written can be met and are. [The judgment](../../evidence/WO-291/decisions.md#wo-291-d021--final-review-criteria-1-and-3-stand-as-verified-and-the-matched-follow-up-rows-are-read)

**Criterion 2:** met. The `remote advanced` case asserts that the activation event and the registry entry in both checkouts equal the fetched tip, and it passed alone here. `activation of an unpinned order needs its started worktree` passed alone: the command exits non-zero, the control log gains no event and the message holds `worktree start`. The interrupted-retry case passed too, with one activation at the first resolved commit after the origin advanced.

**Criterion 3:** met. In this review's run the failed fetch, the passed limit and the clone without `origin` each exit 0 with exactly one advisory holding the full commit id and its committer date in ISO 8601, and the successful fetch prints none. The incomplete-cache input is judged as under criterion 1: it prints the one advisory and then stops with its remedy.

**Criterion 4:** met. The four board cases are in `scripts/test-work-orders.mjs`, which the `work-orders-fixtures` suite runs, and that suite passed in the consumed complete row. I read the cases against the table: an open unpinned member shows the registered branch, an activated one the recorded commit, and both pinned rows the commit. VER-001's probes reproduced the first three rows outside the suite.

**Criterion 5:** met. The withdrawal cases are in `scripts/test-off-ramps.mjs`, which the `resume` suite runs, and that suite passed in the consumed complete row. The unpinned withdrawal's event holds `repositoryId` and no `baseCommit`, and the pinned one holds both. VER-001's probe reproduced both events.

**Criterion 6:** met. `a derived target heading is final as filed and the compiled base is pinned` is in the `derived-orders` suite of the consumed row, and VER-001 ran it alone. For the second row, every start scenario this review ran uses a fixture heading with no placeholder, exits 0 and records its activation.

**Criterion 7:** met. The release-preparation case asserts exit 0, an empty `git status --porcelain` and both required texts, and its suite passed in the consumed row. The line `scripts/release.mjs` prints holds both texts as the criterion spells them.

**Criterion 8:** met. The planning case asserts the order's path, the changed line's number, `restore the judged line` and `npm run plan -- amend-order` for an edited heading and for a body line edited before and after an admitted version assignment. Its suite passed in the consumed row and VER-001 ran the case alone. This review did not run it again.

**Criterion 9:** met. The parser's refusal holds `expected **Repository:** <id> or **Repository:** <id> @ <40-or-64-hex-base-commit>`, read in `scripts/lib/work-order-repository.mjs` and asserted by the case in the `work-orders-fixtures` suite of the consumed row.

**Criterion 10:** met. `npm test -- --review` and `npm test` stand on the passing complete review row at the reviewed code identity, `host-gate:66ce74fff4bbbc0ede1441c5ab6a914d66cdf2d5079a7719bcc186708f25cdd1:npm test`, whose review selection holds the plain product suites. `npm run test:docs` stands on the document row this review's own run records for the tree holding this report, which the completion consumes.

## Findings

<!-- dotln-findings:start -->

```json
[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "integration",
    "summary": "The staged upgrade notes and the standing guides did not say that a pinned start no longer runs the clone's post-checkout hook; stated in this review."
  },
  {
    "id": "F2",
    "route": "follow-up",
    "class": "integration",
    "summary": "The staged release notes named none of the limits verification recorded; added in this review."
  }
]
```

<!-- dotln-findings:end -->

Both are `integration`: each is a gap in the release surfaces, which VER-001 left to this review. Neither is counted as an escape, since verification found the behavior behind each and boarded it.

- **F1, fixed.** VER-001's fourth finding shows that the host now creates every target worktree with the clone's hooks off, where `main` ran a `post-checkout` hook for a pinned start. Row 6 of criterion 1 requires that for the unpinned form, and the host's publish and review already work that way, so the behavior stands. What was missing was the statement. The execution guide's passage on the start, the kit guide's section on how a session reaches the target and the release's Read before upgrading now say it, and the follow-up row `FUP-744195553978071a` is settled. [WO-291-D020](../../evidence/WO-291/decisions.md#wo-291-d020--the-start-runs-none-of-the-clones-hooks-for-either-form-of-the-line)
- **F2, fixed.** The release notes now name the board's reading of an order started ahead of the clone's local base branch, the whole-branch import on a partial clone, the advisory's missing cause and the fact that every Git fixture is local.

VER-001's other four findings stay on the board as filed, each with its reproduction: the incomplete-cache fallback (WO-291-D010 and D013), the board's integration reading (D016, `FUP-2ea3a33c59a5c760`), the partial-clone import (D017, `FUP-d8480be6a1a6a1c8`) and the advisory's cause (D019, `FUP-6665c8716b619e4f`). None fails a criterion or breaks behavior `main` had.

## What this review checked beyond the criteria

- **Readers of the recorded base when it is ahead of the clone's refs.** An unpinned start leaves the recorded base ahead of the clone's remote-tracking ref. `targetBase` in `scripts/lib/target-base.mjs` keeps the activation base in that state, so the commit lint and the publish range hold the order's own commits and none of the upstream ones. `changeInBase` in `scripts/lib/drive-route.mjs` asks only whether the order's head reached the tracking ref. The board is the one reader that misreads the state, which is VER-001's second finding.
- **The host's Git options on a pinned start.** `HOST_GIT_READ` turns off hooks, the file-system monitor and signature programs and nothing else. It closes no protocol, and only the unpinned start closes the clone's transport. A probe of this review, run alone under the bounded wrapper, started an order pinned to a commit on a blobless clone with a reachable origin: exit 0, `HEAD` at the pin, and the file the clone lacked checked out with its content. A pinned start on a partial clone therefore still fetches what its checkout needs, as on `main`.
- **The delegated choice.** The ignored capture WO-291-D013 cites is in this worktree's intake under the digest the decision gives, and it shows the operator handing the incomplete-cache choice to the executor with a consultation.
- **Standing documents.** Each changed standing passage replaces what it held with the current state and links its decision: the execution guide, product 12's registered-target field, the kit guide, the order template, the workstream convention and its kit template, and the engineer edition's summary with its source lock. None adds a dated account under a standing heading, and each reads on its own.
- **Release surfaces.** The heading, the README block and the generated commands page name `v1.7.0`, the next minor above `v1.6.0`. The skeleton moves to 0.97.0 for the new row of the table of limits and the console to 0.7.0 for the branch-valued base, with the lockfile's two workspace records. The release notes hold the five sections, and their Read before upgrading carries the three statements the order's write-back duty names.
- **Follow-up rows.** `npm run plan -- followups --touching` listed 32 pending rows, and I read each. Twenty-eight name a changed file and a condition this change did not meet, and stay as they are. Four are VER-001's own, of which F1 settles one.
- **Sibling records.** The starter's receipt for `v1.6.0` is dated a minute before this order's activation, and the sibling index and tag observations follow from it. I infer that the start carried it here as a pending receipt, which is what the start does with one. It records the release this order's base carries and is no finding.

## Limits

- I ran the start, fallback and activation cases of `scripts/test-target-worktree-start.mjs`, one probe of my own and no other suite. Criteria 4 to 9 stand on the consumed complete row, on reading their cases and on VER-001's reproductions.
- Every Git fixture is a local repository on one host. No network transport, credential helper or forge was exercised, and the fetch limit was exercised at one millisecond only.
- No start ran against a registered target of this checkout.
- VER-001's planted-fault controls were not repeated here.

## Process notes

Two material choices were made. The first was how to judge criteria 1 and 3. The traps were the three VER-001 named: carrying the executor's unmet lines into a repair with nothing to change, recording a defect class that does not fit, and passing over a real failure by reading the tables too narrowly. Against the third I ran every listed row and both incomplete-cache cases myself and read the capture behind the delegated choice. The outcome matched: no row fails.

The second was what to do with the hooks rule. The traps were returning the order on a behavior no document promised, and shipping a release that changes what a pinned start runs without saying so. The no-op was to leave the row for planning. I stated the rule in the three places an operator reads, which costs the document gate and no complete run. The outcome matched.

`node scripts/terms.mjs branch` listed no line to read in context mode after this report and the pull-request body were written: 0 lines read.

The reviewed branch is published with `node scripts/worktree.mjs publish`, the spelling the project's allow rule admits (WO-297-D012).
