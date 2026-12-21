# FINAL-001 — WO-354 passes

**Why** Each of the 8 criteria holds on passing rows at code identity `42199cc7`, the 5 kept reproductions exit 0, and no ground of product 14 §3 returns the order.

## Criteria

| Criterion | Judgment | What was run or read, and what it showed |
| --- | --- | --- |
| 1 | met | The complete run passed `resume` at this code. A record with 9 faults, given to the validator here, is answered with all 9, a left-out follow-up among them. |
| 2 | met | The complete run passed `github-body` at this code. The punctuation case passes here and fails under each of 2 faults planted in the www link. |
| 3 | met | The complete run passed `release-preparation`. Here `release render` wrote both files before the gate, and its second run reports the publication current. |
| 4 | met | The complete run passed `worktree` and `target-worktree`. The changed-word case passes here and fails once the new control line's screen is disabled. |
| 5 | met | The executor's document gate passed `docs-check-fixtures` at this code. The forms check exits 0 here and in 2 updated clones. |
| 6 | met | `no-style-profiles.mjs` finds no reference in 26 files here, and the starter's and an instance's clones hold page 15 and the forms file after an update. |
| 7 | met | Products 07, 08, 14 and 15 and `docs/KIT.md` hold replacements. This review rescoped 1 paragraph of product 08 (F2), and the index lists D001 to D066. |
| 8 | met | The complete review run passed 123 fresh tasks at code identity 42199cc7, `git diff --check` is clean, and the document gate runs after this page. |

## Findings

### F1 — follow-up, escape

- **What is wrong:** A recorded text that names an account, an issue or a commit reaches GitHub as a mention, a link or a shortened id, which WO-354-D063 records.
- **Input:** `@octocat`, `@param`, `#1`, `GH-1` and a 40-character commit id, each inside a recorded text.
- **What happened:** GitHub's markdown endpoint returns a mention link for each name, 2 links to pull request 1, and `7fd1a60` for the commit id.
- **What should happen:** GitHub shows each as the words recorded, which WO-354-D021 decides for every recorded text.
- **Reproduction:** [recorded-mention-reaches-github.mjs](../../evidence/WO-354/recorded-mention-reaches-github.mjs) exits 1 while it stands. GitHub's half is in the decision.

### F2 — follow-up, escape

- **What is wrong:** Product 08 gave a summary no sentence quota beside the form's limits and named no request for either, which WO-354-D064 records.
- **Input:** `docs/product/08-publication-compiler.md` lines 340 to 342 at the verified tree, read as a final reviewer reads them.
- **What happened:** The section told its reader that each text has a limit and that a summary may need several paragraphs.
- **What should happen:** The rule names the request written by hand, and a rendered request keeps its form's limits. This review made that edit.
- **Reproduction:** None.

### F3 — follow-up, new-scope

- **What is wrong:** The `host-scratchpad` grant refuses the scratchpad that Claude Code 2.1.353 prints, the defect of WO-342-D029, which WO-354-D065 records.
- **Input:** This review's first scratch write, a script into `<tmp>/claude-<uid>/s/<number>/scratchpad`.
- **What happened:** The outside-write hook refused it with `DOTLN_HARNESS_REFUSED` as a write outside the project.
- **What should happen:** The grant admits the scratchpad that the host prints for the session.
- **Reproduction:** None.

### F4 — follow-up, escape

- **What is wrong:** The release notes say that verification ran a gate where it used a row that another role recorded, which WO-354-D066 records.
- **Input:** This order's own records: VER-003 consumed the executor's complete run of 2026-12-21T01:56:45Z.
- **What happened:** RELEASE-NOTES.md says `Verification ran npm test at 2026-12-21T01:56:45.999Z.`
- **What should happen:** The line names the gate row that the verification used and its time, and gives no role a run that its session did not make.
- **Reproduction:** None. [RELEASE-NOTES.md](RELEASE-NOTES.md) holds the line.

## What I tried to break

| Tried | Showed |
| --- | --- |
| `main` fetched again, then `npm run worktree -- integrate WO-354` | It took in nothing. `main`, `origin/main` and the branch's base all stand at `42f959f73`. |
| The 5 kept reproductions of VER-001 F1 to F3 and VER-002 F1 and F2, each alone | Each exits 0 at this tree, in 0 h 3 min together. |
| An update of a scratch clone of the public starter at v1.17.0 | 1,135 files replaced, 6 added, 4 removed and 0 refused. The kit verifies 1,141 files, and no reader file stays. |
| An update of a scratch clone of a local instance at v1.14.0 that registers a target | 1,129 replaced, 13 added, 4 removed. Its 9 emitted harness files stay until `harness emit`; the check then passes. |
| `--apply` on that instance, which does not set `kit.applyInstanceActions` | The update is refused before any write, and the refusal names the setting. |
| 2 faults planted in memory in the renderer's www link | The punctuation case of `scripts/test-github-body.mjs` fails on each and passes without them. |
| The screen of the pass's new control line, disabled in memory | The changed-word case fails, since the pass accepts the inherited description. Unchanged, it passes. |
| 4 texts that hold a mention, an issue reference and a commit id, on GitHub's markdown endpoint | Each reaches the request as written, and GitHub links or shortens it (F1). |
| Every changed line of the 12 generated hooks and of the role texts in both roots | The hooks change snapshot ids and 2 hashes alone. Both roots change the same lines as their source. |
| origin's tags, `release prepare` against them, and 2 runs of `release render` | origin holds v1.17.0 and no v1.18.0, the target stays v1.18.0, and the second render changes nothing. |

## Duties

| Duty | Done or not done, with the evidence or the reason |
| --- | --- |
| 1 | Done: the integration took in nothing, since the branch stands on `main` at `42f959f73`; no two sides meet. |
| 2 | Done in part: of VER-003's 6 unread items, 2, 5 and 6 were run or read. Items 1, 3 and 4 stay under Unread. |
| 3 | Done: v1.18.0 against origin's tags, skeleton 0.108.0 in package and lockfile, the notes and the 3 upgrade steps. |
| 4 | Done: the 5 kept reproductions each exit 0 at this tree. |
| 5 | Done: the diffs of products 07, 08, 14 and 15, `docs/KIT.md`, `README.md` and `docs/OPERATOR.md`; 08 was rescoped (F2). |
| 6 | Done: the complete review row of 2026-12-21 01:56 UTC stands at code identity `42199cc7`, which this review kept. |
| 7 | Done: WO-354-D021, D062 and D066 stand in Still open with what reopens each; D063 adds its observation to D021. |

## Unread

| Not read or not run | What could be wrong because of it |
| --- | --- |
| A pull request opened on GitHub itself; this review's publish opens the first rendered one. | GitHub could show a whole body otherwise than its lines on the markdown endpoint. |
| An instance's own update route on a real instance: a merge of the starter, then the emit and the sync. | A conflict or an unresolved read could appear that core's route to 2 clones does not show. |
| The diffs of the test files, beyond the 3 cases that the planted faults reach. | A weakened assertion in another case would pass. |
| A target order's rendered request and records request on a real target repository. | The outward request could differ from the fixtures' on a real forge. |
| The suites as whole suites; the complete run's rows at this code identity are consumed. | A fault that only a second run shows would be missed. |
| The change on Linux and in a Copilot session; the executor ran in Codex. | A briefing or a path could differ there. |
| The generated fixtures and the console's expected pages, line by line. | A line that their generator and its check both miss would pass. |
| The 3 worker reports of the repair, beyond the decisions that answer them. | A reviewer could have met a case that no decision records. |
| The growth rule on 2 real releases; v1.17.0 holds no forms file, so fixtures alone show it. | The first form that grows after v1.18.0 could be judged otherwise than the fixtures show. |

## Gates and cost

| Gate or counter | What was used |
| --- | --- |
| Complete review run | The row recorded 2026-12-21T01:56:45.999Z at code identity `42199cc7`, which took 1 h 13 min. This review started none. |
| Document gate | `npm run test:docs` runs once after this page's last edit, and the completion consumes its row. |
| Probes | Each ran alone under `node scripts/harness.mjs bounded`: the 6 reproductions, 4 update rehearsals in scratch clones, 5 single-test runs and the short scripts. |
| Terms screen | `node scripts/terms.mjs branch` screens the changed files and lists 0 lines in refuse mode and 0 in context mode, so none is left to read. |
| Tokens | 264,256 at entry and 32,106,649 at handoff, from `claude-transcript-message-usage` at dispatch scope. |
| Time | 0 h 35 min from the dispatch at 04:29 UTC to the handoff reading at 05:05 UTC on 2026-12-21. |
| Workers | 0 of 20. No worker ran, and no complete run of the 3 allowed was started. |
| Instrument | `scripts/resume.mjs` and `scripts/release.mjs`, which record and render this review, and the hooks that observed it are part of the change. |
