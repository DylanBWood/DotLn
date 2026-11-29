# WO-297 final review 001

**Verdict:** pass

**Subject:** The `wo-297` worktree at code identity `3ebffa84b74446d28cebb72dbd38cac27018335325f1c261e89e999e789e5b68`, against base `main` at `4c8ac38355fc`. This is the identity VER-001 judged: integration took in nothing, and this review changed no source.

**Actor:** Claude Code 2.1.332, the version the session hook observed. Model `claude-opus-5-5`, as the session's environment names it. Effort xhigh, read from `CLAUDE_EFFORT`, which is the host's selected effort and not its effective effort. The order recommends high for the reviewer.

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.332","model":"claude-opus-5-5","effort":"xhigh","source":"claude-session-readback"}

**Process cost:** unknown; cause harness-no-readback

## Criterion judgments

**Criterion 1:** met. The day's-line case of `scripts/test-observed-facts.mjs` passed when I ran it alone under the bounded wrapper (1 test, 1 pass). It asserts the Design's sentence at the figure and above it, the absence of `end the turn` there, and, for the same figure with a use one token below, a line that holds neither `The daily figure is reached` nor `ends no turn`. I read `renderDailyUse` in `packages/skeleton/src/observed-facts.ts`. Only the appended sentence and the comment changed, and the `reached` condition is as it was. VER-001 compared 40 below-threshold outputs with the base byte for byte, across token and dollar figures, and I found nothing in the diff that its comparison misses. The kept controls show the first row failing at the base (`controls/base-p2-line.txt`) and the second failing alone on a line that appends the sentence whatever the use (`controls/mutant-same-figure-row.txt`). The case also stands on the complete review row below (harness-fixtures suite).

**Criterion 2:** met. The case of `scripts/test-harness.mjs` that reads a prompt's facts passed alone under the bounded wrapper (1 test, 1 pass). With 1,650 tokens used of a figure of 1,650, it asserts that the hook's day's line ends with the Design's sentence. Its base control fails (`controls/base-p2-hook.txt`). VER-001 also ran the installed `UserPromptSubmit` hook across all seven roles and got the sentence at and above the figure, and only the use below it. The case stands on the complete review row (harness-fixtures suite).

**Criterion 3:** met. The emitted-root case in `packages/skeleton/dist/test/executor-supports.test.js` passed alone under the bounded wrapper (1 test, 1 pass). I also read the committed roots directly. Both `dotln-executor/SKILL.md` files hold `A day's figure` once and the clause ``finish the step in hand, write `docs/evidence/WO-NNN/standing.md` and end the turn`` once, and both are 43,222 bytes. A search of `.claude/skills` and `.agents/skills` for `figure is reached` matched no file (grep exit 1). The case's sentence guard fails on the Design's mutant (`controls/mutant-ends-the-turn.txt`). It admits one wording it does not name, which I board as F2 below. That gap breaks neither row of the criterion.

**Criterion 4:** met. The complete review row recorded at 2026-11-29T08:18:33Z took 0 h 18 min and passed all 44 suites. It stands at code identity `3ebffa84…`, which I computed again with `gateCodeIdentity` for this tree, so it covers `npm test -- --review` and `npm test` and the completion consumes it. `npm run test:docs` runs once after this report's last edit, and the completion consumes only a passing row for that exact tree.

## Integration and release surfaces

`npm run worktree -- integrate WO-297` reported that the worktree is not behind `main`, so there was nothing to resolve. `npm run release -- prepare`, observing origin's tags, reported that v1.4.1 remains current. It rewrote only the order's meter snapshot, and it writes the meter block into `PR.md`. The release-surface claims are consistent with each other. The order's heading says v1.4.1. The README release block and the generated operator commands page say `v1.4.1`. `@dotln/skeleton` moves to 0.94.1, and the console's exact pin moves with it in both `packages/console/package.json` and the lockfile ([WO-297-D004](../../evidence/WO-297/decisions.md#wo-297-d004--the-skeleton-component-takes-a-patch-version-0941)). No other component's source changed.

## Implementation review

I read the whole subject diff of 35 tracked files and the order's untracked records. The behavioral change is two string literals. The regenerated hook wrappers and harness manifest differ only in snapshot references and `fnv1a64` hashes; I counted the changed lines of the manifest by shape. The rule table's `standing-file` row moves from 580 to 576 bytes, which matches the four bytes the rule loses. A search of tracked files for both old texts found, beyond this order's evidence and WO-276's, only dated records: the WO-271, WO-276 and WO-297 orders, two planning passes, a planning refutation and the decisions index. No source, case or standing document still holds either old text. I also searched `packages/*/src`, `scripts` and `scripts/lib` for any source text naming a daily figure, with test files excluded. Beyond the two changed sources, only the budget loader's comment in `scripts/lib/process-budget.mjs` matched.

I judged each changed standing document as a whole. In `docs/KIT.md`, under "Pace an order across days", the bullet on the reached figure and the sentence on the standing file are replacements. The section reads coherently, and it links the new decision beside WO-276's. In `docs/product/07-execution-guide.md`, the standing-file passage is a replacement too. It now says that an executor stopping with its order unfinished writes the standing and that a day's figure asks for no stop, with both decisions linked. Neither adds a dated account under a standing heading. The README's change is its generated release line.

VER-001 named the live starter episode as unread. It is still absent. The order admits an absence with the host's reason, and the record says plainly that the reason is the kit's export refusal and the executor's choice of cost, not the host's ([WO-297-D005](../../evidence/WO-297/decisions.md#wo-297-d005--the-starter-episode-is-not-recorded-in-this-phase-the-export-refuses-this-tree)). The episode is evidence and no criterion. Its follow-up `FUP-0272bb45029d327c` defers it to the starter that this release's close refreshes. The release notes therefore say only what the texts now tell a session, and they make no claim that a session goes on at the figure.

The handoff left 96 lines unreviewed by its workers: decisions D007 to D009, their index rows, the follow-up disposition and the handoff itself. I read them. D009's account of the first complete run agrees with the handoff: one suite failed on an npm cache that lacked a package, the cache was filled, and no file of the tree changed. The second run is the row criterion 4 stands on. D008 is a same-day correction in the `misread`, `meant` and `changed` form.

The handoff recorded eight notes without fixing them. Two of them were defects that carried no named follow-up, so I boarded them. In [WO-297-D010](../../evidence/WO-297/decisions.md#wo-297-d010--final-review-the-executor-root-cases-sentence-guard-is-narrower-than-its-comment-and-is-boarded), the executor-root case's guard rejects only `end(s) the/your/a turn` while its comment claims more. A bounded probe showed that the guard rejects "A day's figure ends the turn." and admits "A day's figure ends its turn." In [WO-297-D011](../../evidence/WO-297/decisions.md#wo-297-d011--final-review-the-work-order-maps-wo-297-row-says-less-than-the-rule-does-and-is-boarded), the work-order map's row for this order says that the rule no longer names the day's figure, when it still names the figure as one that ends no turn. `npm run plan -- followups --sync` registered them as `FUP-109228962d0537ba` and `FUP-67f72e7d19f33585`. The other six notes are design choices that the order's text or its operator-review assumption fixes, diagnostics only, or dated citations that were true at their commit. None is a defect.

The latest planning judgment of this order (receipt `2026-11-29-planning-d8d392a395a083be-074`) raised two known issues. The first was that criterion 3 could pass on a text that still ends the turn at the figure. The sentence guard answers that for every wording the receipt named, and D010 boards the residue. The second was that no owner setting keeps a stopping figure. That follows from the order's operator-review assumption that a reached figure ends nothing in every role, and the receipt's reopening condition stands. The release notes state it as a compatibility change. No ideation receipt is filed under `docs/evidence/WO-297/`, so the order's nomination provenance and that receipt are what I read for its origin.

## Checks

- Bounded single cases: the three criterion cases above, each 1 test, 1 pass.
- `node scripts/terms.mjs branch` ran before the document gate over 64 changed files, this report and the publication drafts among them. It found 0 lines in refuse mode and 0 in context mode, so I read 0 lines.
- `node scripts/release.mjs check-surfaces --local` exited 0, with the stored PR body and the release notes passing the GitHub body profile.
- `npm run format`, `npm run meta` and `npm run plan -- followups --sync` ran after the records were written.
- `npm run test:docs` runs after the last document edit.

## Workers and usage

This review launched no worker (0 of the cap of 20; the driven count stands at 9 of 80). `node scripts/harness.mjs usage 622e312f-e9ba-470c-b916-ab90fd5da03d` read source unavailable at entry (2026-11-29T14:46:36Z), with every token and cost counter unknown (`session-counters-unavailable`). The handoff reading at 2026-11-29T14:57:05Z was the same: source unavailable, every counter unknown. Dispatch standing at that reading was 0 h 11 min of 8 h 0 min, with 0 of 3 complete runs, because the standing row covered the identity. Reusing that row instead of a fresh `npm test -- --review` saved one complete run of about 0 h 18 min to 0 h 45 min, as this order's two runs took, and fixing D010's guard now would have spent another one for a defect that breaks no criterion.

## Goal alignment

Three traps would have changed what I did. The first was a fresh complete run the standing row already covers: I made no source edit and reused the row. The second was editing the planning map, which is outside the order's surfaces: I boarded it instead. The third was any write while a gate runs: every record was written before the document gate. The outcome matches the objective. A reached figure is stated for the operator and ends no turn. The executor's root no longer ends a turn for the figure. The rest of the day's line and of the standing file is as it was. The one gap is the starter episode, which is evidence and no criterion, and its follow-up carries it.

<!-- dotln-findings:start -->
[{"id":"F1","route":"follow-up","class":"escape","summary":"No starter episode at this tree shows a session going on at the figure or stopping on an explicit pause; D005's follow-up FUP-0272bb45029d327c carries it to the refreshed starter."},{"id":"F2","route":"follow-up","class":"escape","summary":"The executor-root case's sentence guard admits 'ends its turn' though its comment claims any wording; boarded as WO-297-D010 (FUP-109228962d0537ba)."},{"id":"F3","route":"follow-up","class":"new-scope","summary":"The work-order map's WO-297 row says the rule no longer names the day's figure, when it names it as one that ends no turn; boarded as WO-297-D011 (FUP-67f72e7d19f33585)."}]
<!-- dotln-findings:end -->
