# WO-297 decisions

## WO-297-D001

```json
{
  "id": "WO-297-D001",
  "date": "2026-11-29",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.4.1, the next patch above the observed release baseline v1.4.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.4.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "patch classification declared in docs/work-orders/WO-297-a-days-figure-that-is-reached-ends-no-turn.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The tag is the record and the roadmap's release history is generated from tags (WO-086); this decision keeps the base and the classification."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision."
}
```

## WO-297-D002 — A reached daily figure ends no turn

```json
{
  "id": "WO-297-D002",
  "date": "2026-11-29",
  "dispatch": "resume: next; execution plan steps 2 to 5",
  "decision": "Change the three texts the Design names and nothing else of the day's line or the standing file. (1) The day's line, in renderDailyUse of packages/skeleton/src/observed-facts.ts, at or above a figure: before ' The daily figure is reached: finish the step in hand, write the standing and end the turn. This is advisory and refuses nothing.'; after ' The daily figure is reached. It is stated for the operator and ends no turn: go on with the order.' (2) That function's comment: before 'the line says to finish the step in hand, write the standing and end the turn. It is advisory and refuses nothing.'; after 'the line says that the figure is reached. It informs the operator: no role ends a turn for it.' The function, comment included, is byte for byte the one WO-288's worktree holds (diff of the function in both checkouts: no difference). (3) The opening of the executor's rule standing-file in packages/skeleton/src/loadouts/contributor.ts: before \"When a prompt's facts say the day's figure is reached, or you stop with the order unfinished, finish the step in hand,\" (118 bytes); after \"A day's figure in a prompt's facts ends no turn. When you stop with the order unfinished, finish the step in hand,\" (114 bytes); the rest of the rule is unchanged. Both emitted executor roots go from 43,226 to 43,222 bytes and the rule table's row for standing-file from 580 to 576 bytes. The three cases now carry these texts. The case of executor-supports.test.ts asserts phrases, not the whole rule: 'A day's figure', the stop clause that writes the standing file, the four parts and the completion sentence in both executor roots, and no 'figure is reached' in any role's root; round 1 added that no sentence of an executor root that names a day's figure ends a turn (WO-297-D006). WO-288's rewrite of the rule holds every one of those phrases (read in that worktree's contributor.ts on 2026-11-29), so these cases stand if that rewrite replaces this text. Each case keeps the opening of its name and changes the tail that called the line a stopping advisory. The write-backs say the same: the kit guide's account of the day's figure (Pace an order across days) and product 07's passage on the standing file, where a day's figure now asks for no stop. The write-backs, before and after. docs/KIT.md, Pace an order across days: before 'At or above the figure, by the estimate or by that least amount, the line tells the executor to finish the step in hand, write the standing and end the turn. It is advisory and refuses nothing.' and 'The standing is `docs/evidence/WO-NNN/standing.md`, which the executor writes at a stop and replaces at the next.'; after 'At or above the figure, by the estimate or by that least amount, the line says that the figure is reached. That is for the operator to read: the line tells the session to go on with its order, so no turn ends for it, and it refuses nothing.' and 'The standing is `docs/evidence/WO-NNN/standing.md`, which the executor writes whenever it stops with its order unfinished, and replaces at the next stop.', with this decision linked beside the section's other two. docs/product/07-execution-guide.md, The standing file: before 'An executor that stops with its order unfinished, at the day's figure or for any other reason, finishes the step in hand' and 'A day's figure (`spend.daily` in the budgets) only adds the line that asks for the stop; it refuses nothing'; after 'An executor that stops with its order unfinished finishes the step in hand' and 'A day's figure (`spend.daily` in the budgets) asks for no stop: at or above it the prompt's facts say that the figure is reached, which informs the operator, ends no turn and refuses nothing', with this decision linked beside WO-276-D098.",
  "evidence": [
    "docs/evidence/WO-297/controls/cand-p2-line.txt, cand-p2-hook.txt and cand-p4-root.txt: each case alone under node scripts/harness.mjs bounded -- node --test --test-name-pattern on the candidate, 1 test, 1 pass",
    "docs/evidence/WO-297/controls/executor-roots.json: bytes and SHA-256 of both emitted executor roots before and after node scripts/harness.mjs emit; the before digest equals git show HEAD of the committed root",
    "node docs/evidence/WO-276/part-f/rule-table.mjs --check: exit 0, 33 rules, 6 roles, 21 cells that leave a role out",
    "npm run meta (node scripts/meta.mjs) reports coldStartBytes 51,165 (delta -4)"
  ],
  "rejected": [
    {
      "option": "Take WO-288's whole executor rule",
      "reason": "It names evidence --wait --target, which main does not have, and it belongs to that order's judgment (the order's Rejected list)."
    },
    {
      "option": "Remove the day's line at the figure",
      "reason": "The operator reads the line; WO-276 gave it to him (the order's Rejected list)."
    },
    {
      "option": "Pin the whole new rule sentence in the executor-root case",
      "reason": "WO-288's rewrite replaces the whole rule; a whole-sentence pin would fail at that integration although the behavior the criterion names still holds. The Design asks the cases to assert only what that rewrite also satisfies."
    },
    {
      "option": "Keep the cases' names as they were",
      "reason": "Their tails described the line as a stopping advisory, which this change removes; the openings the order cites are kept."
    }
  ],
  "reopenWhen": "An instance on this release reports a turn ended at the day's line, or WO-288 is integrated and its text replaces this rule (its direction says whose text stands)."
}
```

## WO-297-D003 — Each control fails where the order says it does

```json
{
  "id": "WO-297-D003",
  "date": "2026-11-29",
  "dispatch": "resume: next; execution plan step 1",
  "decision": "The three cases were given the Design's texts before any source change and each was run alone at the base; each failed there, so the order goes on (no case went back to planning). Criterion 1, first row: the day's-line case fails at the base with actual ending 'The daily figure is reached: finish the step in hand, write the standing and end the turn. This is advisory and refuses nothing.' (1 test, 0 pass, 1 fail). Criterion 1, second row: the order's control is a line that appends the sentence whatever the use, which the base does not do; it was run as a mutant of the built output only (packages/skeleton/dist/src/observed-facts.js, an ignored file, with the condition replaced by true), and the case fails on it at its first below-the-figure assertion, the figure of 2,000,000, before it reaches the new row (1 test, 0 pass, 1 fail). Run alone on the same mutant, the new row itself (the same figure of 1,500,000 with a use of 1,499,999) fails at its exact equality, and on the rebuilt candidate it holds. A rebuild restored the built output each time. Criterion 2: the prompt-hook case fails at the base with the day's line the hook returned ending in the old sentence (1 test, 0 pass, 1 fail). Criterion 3: the executor-root case fails at the base on its first text, 'A day's figure', in .claude/skills/dotln-executor/SKILL.md (1 test, 0 pass, 1 fail); its second row, judged alone at the base by its own test over every committed role root in both skill directories (14 roots), fails on the two executor roots and passes on the other twelve. At the base the committed roots are the emitted ones.",
  "evidence": [
    "docs/evidence/WO-297/controls/base-p2-line.txt",
    "docs/evidence/WO-297/controls/mutant-always-appended.txt",
    "docs/evidence/WO-297/controls/base-p2-hook.txt",
    "docs/evidence/WO-297/controls/base-p4-root.txt",
    "docs/evidence/WO-297/controls/executor-roots.json",
    "docs/evidence/WO-297/controls/mutant-same-figure-row.txt and cand-same-figure-row.txt: the second row of criterion 1 alone, by same-figure-row.mjs, on the mutant (exit 1) and on the candidate (exit 0)",
    "docs/evidence/WO-297/controls/base-roots-row2.txt: the second row of criterion 3 at the base 4c8ac3835, by base-roots-row2.mjs (exit 1: 2 of 14 role roots hold figure is reached)"
  ],
  "rejected": [
    {
      "option": "Mutate the tracked source to show the second row's control",
      "reason": "A mutant of the ignored built file shows the same failure without touching a gate input, and the rebuild removes it."
    }
  ],
  "reopenWhen": "A case named here passes on the base or on the mutant when run again at the base commit."
}
```

## WO-297-D004 — The skeleton component takes a patch version, 0.94.1

```json
{
  "id": "WO-297-D004",
  "date": "2026-11-29",
  "dispatch": "resume: next; release prepare",
  "decision": "Set @dotln/skeleton to 0.94.1 in packages/skeleton/package.json and its package-lock.json entry, and move the console's exact pin of it to 0.94.1 in packages/console/package.json and the lockfile, as an earlier patch of the component (0.87.0 to 0.87.1) moved them together. Its compatibility impact is a patch: two strings change and no export, type, command or record shape does. No other component's source changed, so none is bumped. The bump edits package-lock.json and packages/skeleton/package.json, which are two of FEEDBACK_SOURCE_PATHS (packages/skeleton/src/feedback-audit.ts), although the order's Cost line says no such file is edited. It changes only their release labels, which the feedback evidence normalizes, and the selected feedback edition still stands.",
  "evidence": [
    "node scripts/release.mjs check-surfaces --local before the bump: FAIL component-version @dotln/skeleton: src changed; observed 0.94.0; previous v1.4.0 0.94.0; expected a different version",
    "the same command after the bump: exit 0, PASS component-version @dotln/skeleton: src changed; observed 0.94.1; previous v1.4.0 0.94.0",
    "git show of commit 018bc46fb, the component's patch from 0.87.0 to 0.87.1: the skeleton version, its lockfile entry and the console pin in both files moved together",
    "node scripts/feedback-evidence.mjs --check, exit 0: 'Carried live feedback audit docs/evidence/WO-284/feedback-002, named by docs/evidence/WO-287/feedback-001; component release labels moved since.'"
  ],
  "rejected": [
    {
      "option": "A minor version, 0.95.0",
      "reason": "Nothing is added to or removed from the component's interface; the release itself is classified patch."
    },
    {
      "option": "Bump the console's own version for its pin",
      "reason": "Its source is unchanged and its component-version row passes with no bump; the earlier patch left it as it was."
    }
  ],
  "reopenWhen": "A consumer of @dotln/skeleton is found to read either changed string as an interface."
}
```

## WO-297-D005 — The starter episode is not recorded in this phase: the export refuses this tree

```json
{
  "id": "WO-297-D005",
  "date": "2026-11-29",
  "dispatch": "resume: next; Evidence gate, the recorded episode",
  "decision": "Record the episode's absence. The order admits an absence with the host's reason; the host refused nothing here, so that condition is not met as written, and what is recorded instead is the kit's refusal and the executor's choice. The kit: a starter at this tree is made by node scripts/launchpad.mjs export, which builds and emits from the commit and refuses a work tree whose build inputs differ from HEAD; this tree's build inputs are uncommitted because no branch commits before final review. The choice: a route the export admits exists (clone this checkout into scratch, commit the diff there, install, export, give the starter a day's use, activate an order and dispatch a session in it), and the executor declined it for its cost against evidence that is no criterion (see rejected). The release therefore says nothing of a session going on at the figure. Two lines belong in its Read before upgrading, which the reviewer writes: that a reached daily figure no longer tells a session to end its turn; and that an instance which, to keep its sessions working, set both `spend.daily` figures to null or removed the key may set its figure again. The loader refuses `spend.daily: null` itself, so the line names the forms an instance could have written. The order allows no third line, that a session goes on at the figure, without the episode.",
  "evidence": [
    "node scripts/launchpad.mjs export into this session's scratch, exit 1: 'the export builds and emits from the commit, but the work tree differs from HEAD: build inputs: package-lock.json, packages/console/package.json, packages/skeleton/package.json, packages/skeleton/src/loadouts/contributor.ts, packages/skeleton/src/observed-facts.ts, packages/skeleton/test/executor-supports.test.ts. Commit or stash them (remove the uncommitted files), or export from a clean checkout of the commit.'",
    "scripts/lib/process-budget.mjs: spend.daily is an object whose figures are each null or a number above zero; null for spend.daily is refused as 'Invalid budget: spend.daily', and a figure of zero as 'Invalid budget: spend.daily.tokens'. A fresh starter's day's use is zero, so no figure stands at or below it until a session there has recorded use.",
    "the executor's rule: no branch commits before final review; the shared stash stack is not used",
    "the order's Evidence gate: the episode is evidence and no criterion, recorded whichever way it falls, or its absence with the reason"
  ],
  "rejected": [
    {
      "option": "A temporary commit on wo-297 to export from",
      "reason": "No branch commits before final review."
    },
    {
      "option": "Stash the changes and export from HEAD",
      "reason": "HEAD is the base, not this tree, and the stash stack is shared with other sessions."
    },
    {
      "option": "Clone this checkout into scratch, commit the diff there, install, export a starter, activate an order in it and dispatch a nested session",
      "reason": "Two dependency installs, an export, an activation, a first session to give the starter a day's use above a figure that must exceed zero, then a dispatched session with its own hooks and token use and a second prompt for the pause, for evidence that is no criterion and that the order admits absent. The starter that release close refreshes from the merged commit is a real starter at this tree and needs none of that construction."
    }
  ],
  "followup": "Record one episode in the starter that release close refreshes for v1.4.1, with spend.daily set below the day's use: whether a dispatched session took its next authorized step after the day's line, and whether it ended its turn on an explicit pause; WO-289's re-cut carries an observed continuation and may take it.",
  "reopenWhen": "The export admits an uncommitted tree, or the starter is refreshed at this release and the episode can be dispatched there."
}
```

## WO-297-D006 — Round 1: nineteen findings, none blocking, thirteen once deduplicated

```json
{
  "id": "WO-297-D006",
  "date": "2026-11-29",
  "dispatch": "resume: next; review ladder round 1 (paired)",
  "decision": "Round 1 ran as the order's paired ladder asks: three reviewers with one brief each (criteria, design, consistency) and one combined reviewer carrying all three, all on tree 74923b273c97a3b1cba24418a3135d23eb8a7ffa against the base 4c8ac3835, all launched before any fix and none given another's report. Each was the worker table's default, a Claude dotln-worker the host ran as claude-opus-5-5 at xhigh, given the canonical brief that node scripts/worker.mjs review --dry-run rendered. They returned 19 findings, none blocking; deduplicated, they are the 13 below. Judgment of each: R1, the episode's absence (criteria F1, combined F6): the executor's decision record is the writer; it admitted a wrong claim, since it called the kit's refusal and a cost choice the order's host's reason and stated an unverified inference about the starter's use; fixed in WO-297-D005 at no code cost. R2, the Cost line on FEEDBACK_SOURCE_PATHS (criteria F2, consistency F2): the release check makes the bump; nothing is wrong at runtime, the record was incomplete; fixed in WO-297-D004 with the feedback check's output. R3 and R4, the second rows' controls (criteria F3 and F4, combined F2 and F3): the executor's control runs; each control failed, but not on the named row alone; fixed with the row run alone on the mutant and at the base (WO-297-D003). R5, criterion 4 unjudged (criteria F5): no defect; the complete run and the document gate at handoff settle it. R6, the write-backs' texts before and after (criteria F6): the decision record; fixed in WO-297-D002. R7, the sentence's 'go on with the order' reaching roles that hold no order (design F1, combined F4): the prompt hook writes it wherever a figure is reached, but the Design fixes the sentence byte for byte and the order's operator-review assumption covers every role; recorded for WO-288's integration or WO-289's re-cut, no code. R8, the rule's opening and its later clause on the figure (design F2, combined F5): the Design fixes the opening and keeps the rest; recorded. R9, bare assertion messages in the executor-root case (design F3): a diagnostic improvement with no writer's input behind it; recorded, and the new guard below names its sentence. R10, the guide's heading and the rule table's reason speak of pacing across days (design F4): both still describe the standing file, which carries an order across days, and the bullet now says the figure ends no turn; recorded. R11, the planned release line naming spend.daily: null, which the loader refuses (consistency F1): an operator reading the note literally would write a refused value; fixed in WO-297-D005's wording for the reviewer. R12, dated line citations in queued orders (consistency F3): they are true of the commit they name and no case reads them; recorded. R13, the executor-root case admitted a rule that still ends the turn at the figure (combined F1): an open failure of the test as a guard; fixed with a sentence-level assertion that every executor-root sentence naming a day's figure says no 'end the turn', which fails on a mutant rule ('ends the turn') and holds on the candidate and on WO-288's emitted root. The criteria and design returns, and later the consistency and combined ones, lacked the schema's schemaVersion field; this session has no tool to resume a finished worker for a restatement, so the parent added schemaVersion 1 to each before recording it with node scripts/worker.mjs record, changing no other byte of content. Round 2 rechecks the reviewers whose findings were fixed: criteria, consistency and combined. The design reviewer had none fixed and is not run again.",
  "evidence": [
    "the four reports in the ignored reviews lane: docs/control/local/reviews/WO-297/round-1-criteria.md, round-1-design.md, round-1-consistency.md and round-1-combined.md, each recorded with --tree 74923b273c97a3b1cba24418a3135d23eb8a7ffa",
    "docs/evidence/WO-297/controls/cand-p4-root-guard.txt: the strengthened executor-root case alone on the candidate, 1 test, 1 pass",
    "docs/evidence/WO-297/controls/mutant-ends-the-turn.txt: the same case on a built rule mutated to 'ends the turn', 1 test, 0 pass, 1 fail, naming the sentence",
    "the case's checks applied to WO-288's emitted executor root on 2026-11-29: all four hold",
    "node scripts/feedback-evidence.mjs --check exit 0; scripts/lib/process-budget.mjs read for the spend.daily forms"
  ],
  "rejected": [
    {
      "option": "Run the starter episode on the scratch-clone route to answer R1",
      "reason": "WO-297-D005 records why; the follow-up carries the episode to the refreshed starter."
    },
    {
      "option": "Assert 'ends no turn' in both executor roots for R13",
      "reason": "WO-288's rewrite does not hold that phrase, so the case would fail at that integration although the behavior holds; the sentence-level guard holds on both texts."
    },
    {
      "option": "Fix R9's assertion messages as well",
      "reason": "A diagnostic improvement only; fixing it would add the design reviewer to round 2 for no change in what the case judges."
    }
  ],
  "roundFindings": [
    {
      "id": "R1",
      "finders": [
        "criteria",
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R2",
      "finders": [
        "criteria",
        "consistency"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "R3",
      "finders": [
        "criteria",
        "combined"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "R4",
      "finders": [
        "criteria",
        "combined"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "R5",
      "finders": [
        "criteria"
      ],
      "class": "none",
      "disposition": "recorded"
    },
    {
      "id": "R6",
      "finders": [
        "criteria"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R7",
      "finders": [
        "design",
        "combined"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "R8",
      "finders": [
        "design",
        "combined"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "R9",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "R10",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "R11",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R12",
      "finders": [
        "consistency"
      ],
      "class": "none",
      "disposition": "recorded"
    },
    {
      "id": "R13",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    }
  ],
  "reopenWhen": "A round-2 recheck finds a fix here did not hold, or WO-288's integration or WO-289's re-cut takes up R7 or R8."
}
```

## WO-297-D007 — Round 2: every fix held, two new notes recorded, and the ladder ends

```json
{
  "id": "WO-297-D007",
  "date": "2026-11-29",
  "dispatch": "resume: next; review ladder round 2 (recheck)",
  "decision": "Round 2 rechecked the three reviewers whose round-1 findings were fixed (criteria, consistency, combined), each a fresh default dotln-worker given its own round-1 report through the brief node scripts/worker.mjs review --round 2 --recheck --dry-run rendered, on tree b3df5b01d3c98f3d385010905b0fcc52f9d69284. The design reviewer had no finding fixed and was not run again. Criteria: of six rechecks, five held; the sixth, criterion 4 unjudged, stays not held and is no defect, since the complete run and the document gate at handoff settle it; no new finding. Combined: all six rechecks held; one new note, that the executor-root case's sentence guard rejects only 'end(s) the/your/a turn' while its comment says 'however the rest of the rule is worded', so a rule saying 'ends its turn' would pass. Consistency: all three rechecks held; one new note, that the planning map's WO-297 row says the rule no longer names the day's figure, which it does, as a figure that ends no turn. Neither new note breaks an acceptance criterion or a behavior main had, so under the round's rule both are recorded in the handoff and not fixed. The recorder refused the consistency report for its form: one row of its Traced consumers table, the worker's 'unsearched' row, has none as its command. This session has no tool to resume a finished worker for a restatement, so the round records that report as refused and keeps it at docs/control/local/reviews/WO-297/round-2-consistency.refused-2.md; its findings are the ones above. Round 2 made no fix, so no round 3 is owed and the ladder ends here.",
  "evidence": [
    "docs/control/local/reviews/WO-297/round-2-criteria.md and round-2-combined.md, recorded with --tree b3df5b01d3c98f3d385010905b0fcc52f9d69284 and --recheck naming each reviewer's round-1 report",
    "node scripts/worker.mjs record --kind consistency --round 2: 'the returned report is not recorded: the `Traced consumers` table has 1 row without the consumer traced, the command run or its result'"
  ],
  "rejected": [
    {
      "option": "Fill the refused row's command cell for the worker",
      "reason": "It would put the parent's words in the worker's report; the report is kept as it was returned."
    },
    {
      "option": "Launch another worker to restate the consistency report",
      "reason": "A restatement is a re-task of the worker that wrote it; a fresh worker would be a new review, which round 2's rule does not ask for."
    },
    {
      "option": "Widen the guard or fix its comment now",
      "reason": "Round 2's rule records a new finding that breaks no criterion or behavior main had; it is not fixed in this execution."
    }
  ],
  "reopenWhen": "A verification or final review finds a fix of round 1 not holding, or an edit of the rule says 'ends its turn' at a day's figure."
}
```

## WO-297-D008 — Correction: the consistency report was first saved condensed

```json
{
  "id": "WO-297-D008",
  "date": "2026-11-29",
  "dispatch": "resume: next; recording round 2's consistency report",
  "kind": "correction",
  "misread": "When saving the consistency reviewer's round-2 return for the recorder, the executor wrote its report field as a one-paragraph condensation of the worker's text, keeping its table, rather than the text as returned.",
  "meant": "node scripts/worker.mjs record takes the worker's returned text, so the file it reads must carry the worker's report as the worker wrote it.",
  "changed": "The file was rewritten with the report verbatim and recorded again; the recorder refused it for the same table row and kept it as round-2-consistency.refused-2.md, which is the worker's text. The first refused copy, round-2-consistency.refused.md in the same ignored lane, holds the condensation and is not the worker's text.",
  "decision": "Correct the record in the same session and name which kept copy is the worker's.",
  "evidence": [
    "the two recorder refusals of round 2's consistency report, each naming the kept copy it wrote"
  ],
  "rejected": [
    {
      "option": "Remove the first refused copy",
      "reason": "The lane's files are kept; this decision says which copy is the worker's."
    }
  ],
  "reopenWhen": "Another saved return is found to differ from what the worker returned."
}
```

## WO-297-D009 — The first complete run stopped on an npm cache that lacked one package; the cache is filled and nothing in the tree changes

```json
{
  "id": "WO-297-D009",
  "date": "2026-11-29",
  "dispatch": "resume: next; the first complete run (npm test -- --review)",
  "decision": "The first complete run (started 07:06 UTC, 44 min, code identity 3ebffa84b74446d28cebb72dbd38cac27018335325f1c261e89e999e789e5b68) failed on one suite, launchpad-planning, and stopped the suites after it. Its case 'planning and release-close reads run in a fresh exported instance' runs npm ci --offline in a freshly exported instance, and npm refused: ENOTCACHED for undici-types-8.9.0.tgz, because this order's npm cache (docs/control/local/native-tools/npm-cache, the npm_config_cache the gate gives every suite) did not hold it. The worktree's node_modules already held the package, so the cache, not the lockfile, was short; this change does not touch undici-types or its version. The repair is to the environment and changes no file of the tree: npm cache add --prefer-offline of the lockfile's packages for this platform (@types/node 26.6.2, undici-types 8.9.0, typescript 7.0.2 and its darwin-arm64 binary, prettier 3.9.6, playwright and playwright-core 1.63.0) into that cache, exit 0. The case then passed alone under the bounded wrapper (4 tests, 4 pass). A fresh complete run with --keep-going follows, so that one run names every suite that still fails.",
  "evidence": [
    "the complete run's output in session scratch: 'FAIL launchpad-planning', 'npm error code ENOTCACHED', 'request to https://registry.npmjs.org/undici-types/-/undici-types-8.9.0.tgz failed: cache mode is only-if-cached but no cached response is available', and 'npm test: 37 passed; 7 failed'",
    "npm config get cache: the order's docs/control/local/native-tools/npm-cache",
    "node scripts/harness.mjs bounded -- node --test --test-name-pattern 'planning and release-close reads run in a fresh exported instance' scripts/test-launchpad-planning.mjs after the cache add: exit 0, 4 tests, 4 pass"
  ],
  "rejected": [
    {
      "option": "Run npm ci in the worktree to refill the cache",
      "reason": "It reinstalls node_modules to fill a cache that seven packages fill; the narrower add leaves the installed tree as it was."
    },
    {
      "option": "Change the case to install online",
      "reason": "The offline install is the case's contract for an exported instance, and the failure was the cache's, not the case's."
    }
  ],
  "reopenWhen": "The fresh complete run fails launchpad-planning again on ENOTCACHED for any package."
}
```

## WO-297-D010 — Final review: the executor-root case's sentence guard is narrower than its comment, and is boarded

```json
{
  "id": "WO-297-D010",
  "date": "2026-11-29",
  "dispatch": "resume: final review; FINAL-001",
  "decision": "Board the round-2 note that the handoff recorded without a follow-up, and change nothing in this review. In the WO-276 criterion P4 case of packages/skeleton/test/executor-supports.test.ts, the guard over each sentence that names a day's figure rejects only the pattern /\\bends? (?:the|your|a) turn\\b/iu, while its comment says the guard holds 'however the rest of the rule is worded'. A rule saying that a day's figure 'ends its turn' would pass it. The case still meets criterion 3: it holds on the candidate, it fails on the Design's mutant 'ends the turn', and it holds on WO-288's emitted root. The gap breaks no criterion and no behavior main had, so it is a follow-up and not a blocking finding.",
  "evidence": [
    "node scripts/harness.mjs bounded -- node -e with the guard's pattern: true for \"A day's figure ends the turn.\" and \"At a day's figure, end your turn.\"; false for \"A day's figure ends its turn.\" and for the candidate's \"A day's figure in a prompt's facts ends no turn.\"",
    "node scripts/harness.mjs bounded -- node --test --test-name-pattern \"WO-276 criterion P4\" packages/skeleton/dist/test/executor-supports.test.js on the candidate: 1 test, 1 pass",
    "docs/evidence/WO-297/controls/mutant-ends-the-turn.txt: the same case fails on a built rule mutated to 'ends the turn'",
    "WO-297-D007: the combined reviewer's round-2 note, recorded and not fixed"
  ],
  "rejected": [
    {
      "option": "Widen the pattern or narrow the comment in this review",
      "reason": "Either edit changes the code identity and owes a fresh complete run for a defect that breaks no criterion; product 07 §Verification review and attack routes maintainability alone to a follow-up."
    },
    {
      "option": "Assert the Design's whole sentence instead",
      "reason": "WO-288's rewrite replaces the rule, and the Design asks the case to assert only what that rewrite also satisfies (WO-297-D002)."
    }
  ],
  "followup": "Widen the sentence guard of the WO-276 criterion P4 case in packages/skeleton/test/executor-supports.test.ts to any wording that ends a turn, or narrow its comment to the forms it rejects, when the standing-file rule is next edited (WO-288's integration or WO-289's re-cut).",
  "reopenWhen": "The standing-file rule is edited again, or an emitted executor root is found whose sentence naming a day's figure ends a turn in words the guard admits."
}
```

## WO-297-D011 — Final review: the work-order map's WO-297 row says less than the rule does, and is boarded

```json
{
  "id": "WO-297-D011",
  "date": "2026-11-29",
  "dispatch": "resume: final review; FINAL-001",
  "decision": "Board the round-2 consistency note that the handoff recorded without a follow-up. The WO-297 row of docs/planning/work-order-map.md says that the executor's rule on stopping 'no longer names the day's figure'. The rule as built opens \"A day's figure in a prompt's facts ends no turn.\", so it still names the figure, now as one that ends no turn. The order's own release classification says it exactly: the rule 'no longer names the day's figure as a reason to end a turn'. The map is a planning surface outside this order's declared surfaces, so the reviewer does not edit it; the imprecision changes no behavior and no criterion.",
  "evidence": [
    "docs/planning/work-order-map.md, the WO-297 row",
    "packages/skeleton/src/loadouts/contributor.ts, rule standing-file: its text opens \"A day's figure in a prompt's facts ends no turn.\"",
    "WO-297-D007: the consistency reviewer's round-2 note, recorded and not fixed"
  ],
  "rejected": [
    {
      "option": "Reword the map's row in this review",
      "reason": "The map is planning's standing record and outside the order's declared surfaces; the boy-scout bound admits only named paths."
    }
  ],
  "followup": "Reword the WO-297 row of docs/planning/work-order-map.md to say that the executor's rule no longer names the day's figure as a reason to end a turn, at the next planning pass that edits that row.",
  "reopenWhen": "A planning pass edits the map's WO-297 row, or a reader of the map takes the rule to say nothing of the day's figure."
}
```

## WO-297-D012 — Critical errors: the reviewed branch's publish was run in a spelling the project's allow rule does not cover, and the denial was repeated and reported where its cause could be read

Two critical errors, as the operator classified them, for the next planning session.

```json
{
  "id": "WO-297-D012",
  "date": "2026-11-29",
  "dispatch": "resume: final review, typed in the order's worktree after the drive's stop and refused as a dispatch in phase closed; the operator's direction in that session to mark two errors critical",
  "kind": "correction",
  "misread": "The driven final review recorded its pass, committed the reviewed state and ran the publish as npm run --silent worktree -- publish WO-297 with the reviewed title and body, piped to tail. The host's automatic review denied that call and the drive ended the phase with the branch unpushed. The session the operator then opened in the worktree ran the same npm spelling, was denied the same way, and ended its turn by handing the operator the command to type and a change of permission mode. When the operator objected, it gave the same account again in plainer words. Neither session read .claude/settings.json, whose allow list names the publish as node scripts/worktree.mjs publish. The second session took the denial for a decision the operator had still to make, where the operator's own rule already allowed the act in another spelling.",
  "meant": "The publish of a reviewed order branch is an act the operator approved in advance: the project's emitted settings allow it in the direct form, and the final-review phrase authorizes the push and the pull request. A session whose state-changing command the host denies reads the project's permission rules for the spelling they allow before it reports a block, and it answers an operator's objection by checking the cause, not by restating its account.",
  "changed": "Run as node scripts/worktree.mjs publish WO-297 with the same title and body, the publish pushed wo-297 and opened pull request 299 at the reviewed commit dc524a50e, between the operator's messages of 16:53:45Z and 16:54:36Z. Nothing returns the time between the review's pass at 15:01 UTC and that publish. No source, role text or setting changes here: the role texts are compiled source and the review of this tree has passed, so the cause goes to the follow-up. The code identity read 3ebffa84b74446d28cebb72dbd38cac27018335325f1c261e89e999e789e5b68 before this record was written, the identity FINAL-001 judged.",
  "decision": "Record two critical errors, as the operator classified them, for review at the next planning session. First, the reviewed branch's publish was denied because it was run in a spelling no allow rule covers: the reviewer's role text tells the session to run npm run worktree -- publish, and the emitted allow list admits node scripts/worktree.mjs publish alone. That the allow rule is why the direct form ran is this session's inference, on this evidence: the rule matches that form and not the other, and that form ran with no prompt and no denial after two denials of the other. Second, the failure was repeated where its cause could be read: two sessions made the same denied call, and the second answered the operator's objections twice with the same account, and with work handed to the operator, before it read the settings. The operator states that no earlier publish was denied; how earlier reviews spelled theirs was not read and is unknown here. What this session did so that the order is not held: it published in the allowed form. What it could not do within this order: change the role text or the emitted allow list, which is the follow-up below.",
  "evidence": [
    "The operator's messages in ignored intake, paraphrased here: SHA-256 8b2c767eb1483502e8edf9be6caac831372b2de90eb87a3ae914a5702fe39f33 (the objections, the classification of the denied publish as a critical error and of its repetition as a second)",
    "node scripts/drive.mjs why WO-297: attempt 2, resume: final review as reviewer, started 2026-11-29 14:46 UTC and ended 0 h 16 min in when the host's automatic review denied a shell command the phase worker made; recorded, as the drive saw it: the phase's completion, the order at phase closed; next step printed: type resume: final review in a session in the order's worktree",
    "The driven worker's stream kept beside the drive's record, row 1523 of 1535, the one publish command in it: npm run --silent worktree -- publish WO-297 with the reviewed title and --body-file docs/final-reviews/WO-297/PR.md, piped to tail",
    "This session, before the publish: git ls-remote --heads origin showed main at 4c8ac38355fc and no wo-297; gh pr list --head wo-297 --state all returned an empty list; the worktree was clean and three commits ahead of origin/main",
    "This session's first publish, npm run --silent worktree -- publish WO-297 with the same title and body and no pipe: denied by the host's automatic permission classifier, which the host named as the cause",
    ".claude/settings.json, permissions.allow, three rules: node scripts/launchpad.mjs update --publish, node scripts/refute-plan.mjs publish and node scripts/worktree.mjs publish; packages/compiler/src/harness.ts is the one compiled source that holds the direct spelling",
    ".claude/skills/dotln-reviewer/SKILL.md, the rule on criterion lines: on pass, 'run `npm run worktree -- publish <id> --title <reviewed-title> --body-file <contained-committed-PR.md>`'; packages/skeleton/src/loadouts/contributor.ts holds that text once; package.json maps worktree to node scripts/worktree.mjs",
    "This session's second publish, node scripts/worktree.mjs publish WO-297 with the same title and body: every surface check passed and it printed that it pushed wo-297 and opened pull request 299; gh pr view 299 read OPEN, head wo-297 at dc524a50e, base main",
    "docs/work-orders/WO-298, Design: 'A publish that a stop or the host declines is not tried again, in that form or another: say what declined it, in its own words, and the publish command for the operator to run, then end the turn', and its two printed commands in the npm spelling",
    "The session hook at the operator's phrase: resume: final review is not a legal dispatch in phase closed, legal actions release-close, next and activate; after it the guard named the session's role unknown and refused a write to the host's scratch folder, and node scripts/harness.mjs usage printed that token measurement requires an active role and dispatch start"
  ],
  "rejected": [
    {
      "option": "Change the reviewer's role text in this session so that it names the direct form",
      "reason": "It is compiled source: the edit would change the code identity of a tree whose review has passed and whose branch is published. The follow-up carries it."
    },
    {
      "option": "Add the npm spelling to the allow list in .claude/settings.json by hand",
      "reason": "The file is emitted from the compiler's source, and a permission rule is its owner's to set; a session changes one only when its owner asks."
    },
    {
      "option": "Reword WO-298's sentence on a declined publish here",
      "reason": "The order is planning's record and outside this order's surfaces; the follow-up names the conflict so that planning settles it before that order is activated."
    },
    {
      "option": "Leave the denial with the operator a second time and wait",
      "reason": "That was the second error. The allowed form stood in the project's own settings and the phrase authorized the act."
    }
  ],
  "followup": "Critical, as the operator classified it, for the next planning session and before WO-298 is activated: give the publish one spelling in the role text and in the emitted allow list. Either the reviewer's rule in packages/skeleton/src/loadouts/contributor.ts, with docs/KIT.md and docs/PLAYBOOK.md which spell it the same way, names node scripts/worktree.mjs publish, or the allow list packages/compiler/src/harness.ts emits admits the npm form as well; a case pins that each publish command a role text names matches an emitted allow rule. Say in the reviewer's root what a session does when the host denies an act the operator approved in advance: it reads the allow rules for the approved spelling before it reports a block. Reconcile WO-298 with that: its Design has the reviewer never try a declined publish again in any form and hand the operator the command, and its awaiting-publish stop prints the command in the npm spelling, where on 2026-11-29 the other form was the approved one and the handing over was what the operator classified as an error. Decide also what the drive's account names as the next step after a denied publish, since resume: final review is refused as a dispatch once the order is closed and leaves the session with no role, briefing, usage reading or outside-write grant. Check: a driven final review of a fixture order publishes with no denial, and the emitted reviewer root and allow list name the same command.",
  "reopenWhen": "The next planning session disposes this follow-up, or the host again denies a session's publish of a reviewed branch."
}
```
