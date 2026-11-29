# WO-297 handoff

The order's change is in: at or above a declared daily figure, the day's
line in a prompt's facts now ends with "The daily figure is reached. It is
stated for the operator and ends no turn: go on with the order." The
executor's rule on stopping now opens "A day's figure in a prompt's facts
ends no turn. When you stop with the order unfinished, finish the step in
hand," and the rest of the rule is as it was. Both emitted executor roots
carry it (43,226 to 43,222 bytes). The kit guide and product 07 say the same.
The release is v1.4.1 (patch), and `@dotln/skeleton` is 0.94.1. Decisions:
[the texts](decisions.md#wo-297-d002--a-reached-daily-figure-ends-no-turn),
[the controls](decisions.md#wo-297-d003--each-control-fails-where-the-order-says-it-does),
[the version](decisions.md#wo-297-d004--the-skeleton-component-takes-a-patch-version-0941)
and
[the episode](decisions.md#wo-297-d005--the-starter-episode-is-not-recorded-in-this-phase-the-export-refuses-this-tree).

## Criteria

**Criterion 1:** met. The day's-line case of `scripts/test-observed-facts.mjs` (in the harness-fixtures suite) asserts the Design's sentence at the figure and above it, no `end the turn` there, and, for the same figure with a use one token below, neither `The daily figure is reached` nor `ends no turn`. It stands on the passing complete review row at code identity `3ebffa84b74446d28cebb72dbd38cac27018335325f1c261e89e999e789e5b68` (recorded 2026-11-29T08:18:33Z, exit 0, 44 suites passed, harness-fixtures among them). Controls: it fails at the base (`controls/base-p2-line.txt`), its second row fails alone on a line that appends the sentence whatever the use (`controls/mutant-same-figure-row.txt`) and holds on the candidate (`controls/cand-same-figure-row.txt`).

**Criterion 2:** met. The case of `scripts/test-harness.mjs` that reads a prompt's facts declares 1,650 tokens used of a figure of 1,650 and asserts that the hook's day's line ends with the Design's sentence. It stands on the same complete review row (harness-fixtures suite). Control: it fails at the base (`controls/base-p2-hook.txt`).

**Criterion 3:** met. The executor-root case of `packages/skeleton/test/executor-supports.test.ts` (skeleton suite) asserts that both emitted executor roots hold `A day's figure` and the stop clause that writes the standing file, that every sentence of theirs naming a day's figure says no `end the turn`, and that no emitted role root holds `figure is reached`. It stands on the same complete review row (skeleton suite). Controls: the case fails at the base on its first text (`controls/base-p4-root.txt`); its second row fails at the base on the two executor roots of 14 role roots (`controls/base-roots-row2.txt`); and the sentence guard fails on a rule mutated to "ends the turn" (`controls/mutant-ends-the-turn.txt`).

**Criterion 4:** met. `npm test -- --review` passed at code identity `3ebffa84…` (the row above: 44 passed, 0 failed, 18 fresh tasks, 103 reused), which covers `npm test`; `npm run test:docs` is run once after this file and its passing row is the one the completion consumes.

## The complete runs

The first complete run (07:06 UTC, 44 min 31 s) failed on one suite,
launchpad-planning. Its offline install of a freshly exported instance
found no `undici-types-8.9.0.tgz` in this order's npm cache. The worktree's
`node_modules` already held the package. The repair filled the cache and
changed no file of the tree. The case then passed alone, and the second
run, started with `--keep-going`, passed every suite in 18 min 22 s
([the failure and its repair](decisions.md#wo-297-d009--the-first-complete-run-stopped-on-an-npm-cache-that-lacked-one-package-the-cache-is-filled-and-nothing-in-the-tree-changes)).

## Review

self-review: found 15; fixed 7; recorded 8; rounds 2; unreviewed 96 lines (decisions D007 to D009, their index rows and the follow-up disposition, all records written after round 2, and this handoff)

- **Round 1 (paired).** Tree `74923b273c97a3b1cba24418a3135d23eb8a7ffa`.
  Reports: `docs/control/local/reviews/WO-297/round-1-criteria.md`,
  `round-1-design.md`, `round-1-consistency.md` and `round-1-combined.md`.
  They held 19 findings, none blocking, which make 13 once deduplicated.
  Seven were fixed: the episode's stated reason, the feedback source paths,
  the two second-row controls, the write-backs' before-and-after texts, the
  release line on `spend.daily`, and a sentence guard in the executor-root
  case. Six were recorded
  ([round 1](decisions.md#wo-297-d006--round-1-nineteen-findings-none-blocking-thirteen-once-deduplicated)).
- **Round 2 (recheck).** Tree `b3df5b01d3c98f3d385010905b0fcc52f9d69284`,
  for the criteria, consistency and combined reviewers. Reports:
  `round-2-criteria.md` and `round-2-combined.md`. The recorder refused the
  consistency report for one row of its Traced consumers table and kept it
  as `round-2-consistency.refused-2.md`. Every fix held, and two new notes
  are recorded below. Round 2 made no fix, so no round 3 ran
  ([round 2](decisions.md#wo-297-d007--round-2-every-fix-held-two-new-notes-recorded-and-the-ladder-ends)).
- **What the parent changed in the returns.** All four round-1 returns
  lacked the schema's `schemaVersion` field, and this session has no tool to
  resume a finished worker. The parent added that one field before
  recording and changed no other content. One save of the round-2
  consistency report was first condensed and then corrected
  ([correction](decisions.md#wo-297-d008--correction-the-consistency-report-was-first-saved-condensed)).
- **Workers.** Seven launches, every one of them the worker table's
  `default`: a Claude `dotln-worker` the host ran as `claude-opus-5-5` at
  xhigh. None was re-tasked; 13 of the cap of 20 remain.

Recorded findings, not fixed in this order:

- The sentence "go on with the order" reaches every role's prompts,
  including roles that hold no order. The Design fixes the sentence byte for
  byte, and its operator-review assumption covers every role. This is for
  WO-288's integration or WO-289's re-cut.
- The rule's new opening and its unchanged later clause "The figure is
  advisory and refuses nothing" both speak of the figure. The Design keeps
  the rest of the rule.
- The executor-root case's assertion messages name the file but not the
  phrase.
- The kit guide's heading "Pace an order across days" and the rule table's
  executor reason still speak of pacing. Both still describe the standing
  file.
- Line citations of `observed-facts.ts` in WO-290 and WO-335 are one line
  early at this tree. They are dated at `77b5fc11e` and true there.
- Criterion 4 was unjudged by the reviewers, since the gates are the
  executor's.
- New in round 2: the sentence guard rejects only "end(s) the/your/a turn",
  so a rule saying "ends its turn" would pass, though its comment claims
  more.
- New in round 2: the planning map's WO-297 row says the rule no longer
  names the day's figure. It names it, as a figure that ends no turn.

## Evidence gate

- **Decisions.** Each changed text is recorded before and after in
  WO-297-D002. Each control's failing output at the base is in
  `controls/`. The executor root's bytes before and after are in
  `controls/executor-roots.json`.
- **The starter episode.** Not recorded. The export that would make a
  starter at this tree refuses a tree whose build inputs are uncommitted.
  The route around it was declined for its cost, and the host refused
  nothing, so the order's "host's reason" is not met as written. The
  follow-up `FUP-0272bb45029d327c` is deferred to the starter that release
  close refreshes for v1.4.1.
- **For the reviewer's Read before upgrading.** Two lines: that a reached
  daily figure no longer tells a session to end its turn; and that an
  instance which, to keep its sessions working, set both `spend.daily`
  figures to null or removed the key may set its figure again. Nothing may
  say that a session goes on at the figure, since no episode showed one.

## Checks

- `node docs/evidence/WO-276/part-f/rule-table.mjs --check`: exit 0.
- `node scripts/release.mjs check-surfaces --local`: exit 0.
- `node scripts/check-publication.mjs`: exit 0.
- `node scripts/feedback-evidence.mjs --check`: exit 0, the carried feedback
  edition with its release labels moved.
- `node scripts/terms.mjs branch`: 59 changed files screened, 0 lines found
  in refuse or context mode, so 0 lines read.

## Attestation and usage

- **Attestation.** Harness claude-code 2.1.332, the version the session
  hook observed. Model `claude-opus-5-5`, effort xhigh, from
  `CLAUDE_EFFORT` (claude-session-readback, the selected effort and not the
  effective one).
- **Usage.** `node scripts/harness.mjs usage
  64afded2-0f1e-4fa5-b0ea-c530aae2084b` at 2026-11-29T08:19:02Z: source
  unavailable, scope dispatch; every token and cost counter is unknown
  (session-counters-unavailable).
- **Standing at that time.** 1 h 7 min worked of 2 h 9 min elapsed against
  a bound of 8 h 0 min, and 2 complete runs of 20.
- **Workers.** The host's completion notices report 1,126,184 tokens across
  the seven workers: round 1 155,310, 141,035, 219,649 and 136,218; round 2
  127,267, 213,981 and 132,724. That is the hosts' figure, not this
  session's counter.
- **What the cost bought.** Waiting on workers took 24 min 38 s (round 1
  13 min 40 s, round 2 10 min 58 s, each to its last report), and the two
  complete runs 1 h 3 min. The paired round cost four
  launches on a two-sentence change, as the order foresaw. It returned no
  blocking finding, and seven record or test fixes.

## Outcome against the objective

The objective is met as the criteria state it. A reached figure is said to
the operator and ends no turn. The executor's root no longer tells an
executor to end its turn when a prompt's facts say the figure is reached.
The rest of the day's line and of the standing file are as they were. What
the order also asked and this phase did not deliver is the starter episode,
recorded above with its follow-up.
