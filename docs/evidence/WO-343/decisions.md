# WO-343 decisions

## WO-343-D001 — Assign application target v1.13.1

```json
{
  "id": "WO-343-D001",
  "date": "2026-12-09",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.13.1, the next patch above the observed release baseline v1.13.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.13.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "patch classification declared in docs/work-orders/WO-343-a-reviewer-is-told-to-publish-in-the-spelling-the-host-admits.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision.",
  "releaseTarget": "v1.13.1"
}
```

## WO-343-D002 — The publish run in the launchpad checkout is written in the node spelling

```json
{
  "id": "WO-343-D002",
  "date": "2026-12-09",
  "dispatch": "resume: next; execution plan steps 2 to 4 and the write-backs",
  "decision": "Write the publish that is run in the launchpad checkout as node scripts/worktree.mjs publish in every place the kit writes it. The reviewer's rule names that command and calls it the spelling the emitted allow rule admits, as the planner's rule says of its own. The line a launchpad order's passing final review prints and the route's awaiting-publish stop, for a launchpad branch and for a target branch, print it with the words after it unchanged. Two passages of the playbook and the execution guide's passage on the durable publication mechanism give it. A target order's two lines in scripts/resume.mjs keep the npm form that briefingCommands reads, so a target order's reviewer is still printed the launchpad's script under its absolute path. The sentence on a declined publish, the emitted allow list, the hook's grant and advisory for a target's publish and the publish command's own usage lines are unchanged.",
  "evidence": [
    "packages/skeleton/src/loadouts/contributor.ts, the reviewer's rule on criterion lines: one sentence changed. node scripts/harness.mjs emit rewrote one line of .claude/skills/dotln-reviewer/SKILL.md and of .agents/skills/dotln-reviewer/SKILL.md and left .claude/settings.json with no difference.",
    "scripts/lib/drive-route.mjs, publishStep, and scripts/resume.mjs, the launchpad branch of the passing final-review-result message: the command's first three words changed and nothing after them.",
    "git grep after the change: scripts/resume.mjs holds npm run worktree -- publish in two lines only, the final-review sentence of targetBriefing and the target branch of the pass message. reviewedTargetSubject returns a subject or throws for an order that names a repository (scripts/lib/target-worktrees.mjs), so the launchpad branch of that message is reached by a launchpad order alone.",
    "After the change, each run alone under node scripts/harness.mjs bounded: the six cases of criterion 1 pass; the eight reviewed-publication cases of scripts/test-drive.mjs pass, the launchpad branch absent and target log absent cases among them; scripts/test-worktree.sh passes in 0 h 5 min and scripts/test-resume.sh in 0 h 8 min; the four cases of criterion 2 rows 5 to 8 pass.",
    "WO-297-D012: on 2026-11-29 the host denied the npm form twice and the node form then ran with no prompt. That the emitted rule is the reason is that decision's inference; no case here can show a host's permission decision."
  ],
  "rejected": [
    {
      "option": "A second allow rule for the npm form",
      "reason": "The order rejects it. Each emitted rule names one script after node, and a rule on an npm script admits whatever the package file maps that name to. The hook's grant for a target's publish would still take the node spelling alone."
    },
    {
      "option": "Both spellings in the text, each with its rule",
      "reason": "The order rejects it. A reader would hold two commands and which host takes which."
    },
    {
      "option": "A parenthesis in the reviewer's rule that names the npm form as the one with no rule, as the planner's rule has for its own command",
      "reason": "Criterion 1 row 3 has no role root hold npm run worktree -- publish. The rule names the admitted spelling and nothing else."
    },
    {
      "option": "The node spelling in a target order's two lines",
      "reason": "It names scripts/worktree.mjs under the target worktree, which holds no such script. Planted as the fault of criterion 2 rows 5 to 8, it left the briefing and the pass line with the relative form and no absolute one (controls.md)."
    }
  ],
  "reopenWhen": "The host again denies a session's publish of a reviewed branch, or a reviewer's publish in the node form is declined in a root whose settings are the emitted ones. A recorded denial of a target order's printed publish reopens that line."
}
```

## WO-343-D003 — Every control row behaved as the order says, and four expected strings follow the printed command

```json
{
  "id": "WO-343-D003",
  "date": "2026-12-09",
  "dispatch": "resume: next; execution plan step 1",
  "decision": "Go on past step 1. With the cases written and no source line changed, each row its control says fails at the base failed there, each row its control says holds held there, and each of those failed under its named fault, planted in the source and removed after its run. No row went back to planning. The four expected strings, two in scripts/test-drive.mjs and one each in scripts/test-worktree.sh and scripts/test-resume.sh, changed with the command they expect: their cause is this order's printed command and their provenance is its Design, which has them follow. controls.md holds each row's command and failing output.",
  "evidence": [
    "Criterion 1 at the base: row 1 and row 2 fail, 'AssertionError [ERR_ASSERTION]: node scripts/worktree.mjs publish <id> --title <reviewed-title> --body-file <contained-committed-PR.md>', actual false, expected true; row 3 fails, actual [ '.agents/skills/dotln-reviewer/SKILL.md', '.claude/skills/dotln-reviewer/SKILL.md' ], expected []; row 4 fails, the typed command 'npm run worktree -- publish WO-999 --title 'A reviewed title' --body-file docs/final-reviews/WO-999/PR.md' begins with the shell pattern of 0 emitted rules, expected 1; rows 5 and 6 pass.",
    "Criterion 1 row 5 with the planner's rule taken out of PUBLISH_HELPER_ALLOW_RULES: fails, 'node scripts/refute-plan.mjs publish --title 'A planning pass' --body-file docs/planning/passes/PR.md' begins with the shell pattern of 0 of the two rules left, expected 1.",
    "Criterion 1 row 6 with the sentence on a declined publish deleted from the reviewer's rule: fails, 'Expected values to be strictly equal: 1 !== 2'.",
    "Criterion 2 at the base: row 1 fails, the stop's text holds 'npm run worktree -- publish WO-999 --title \"<title>\" --body-file <contained-reviewed-body-path>'; row 2 fails, it holds 'npm run worktree -- publish WO-999 --target-worktree --branch <type>/<slug> --title \"<title>\" --body-file <contained-reviewed-body-path>'; row 3 fails, scripts/test-worktree.sh exits 1 at its grep for the node spelling in resume status; row 4 fails, scripts/test-resume.sh exits 1 at its grep for the node spelling in the passing final review's output, after 0 h 8 min; rows 5 to 8 pass.",
    "Criterion 2 rows 5 to 8 with the node spelling written into a target order's two lines of scripts/resume.mjs: each fails, actual false, expected true; the briefing and the pass line hold 'Publish the target with node scripts/worktree.mjs publish WO-999 --target-worktree' and no absolute form.",
    "After each fault's removal git diff --quiet reported no difference in packages/compiler/src/harness.ts, packages/skeleton/src/loadouts/contributor.ts and scripts/resume.mjs.",
    "docs/evidence/WO-343/controls.md: every row's command, tree and output."
  ],
  "rejected": [
    {
      "option": "Show the faults on a copy of the emitted list or of the printed text inside the cases",
      "reason": "The order has the executor plant each fault. A fault in the source shows that the case reads what emit and the commands produce, which a mutated copy inside the case does not."
    }
  ],
  "reopenWhen": "A row of either criterion is found to pass under its named fault, or to fail on a tree its control says holds."
}
```

## WO-343-D004 — The cases read the command from the root, and four target rows share one fixture

```json
{
  "id": "WO-343-D004",
  "date": "2026-12-09",
  "dispatch": "resume: next; execution plan step 1",
  "decision": "Criterion 1 rows 4 and 5 take the command from the role root, as the code span that ends with the publish's flags, fill each placeholder once and require that the shell pattern of exactly one emitted rule begins it. Rows 1 to 3 and 6 read the same emitted roots. Criterion 2 rows 1 and 2 are the drive suite's existing cases with their expected strings, rows 3 and 4 the two shell suites' existing lines, and rows 5 to 8 four named cases in scripts/test-target-worktree-start.mjs over one fixture, built on the first case that asks for it. Every row can be run alone by its name. The traps named before writing them: a case that holds the command as its own literal passes at the base and after any later drift of the root, so the command is read from the root; the node spelling written into a target order's lines would name a missing script, so rows 5 to 8 keep those lines; doing nothing leaves the reviewer one declined attempt, which the order records.",
  "evidence": [
    "scripts/test-harness.mjs: the six cases WO-343 criterion 1 row 1 to row 6 after the reviewed-publication cases; namedPublish, typedPublish and assertAdmitted read harnessInstallation, the bundle emit writes.",
    "Row 4 failed at the base on the command the root then named, and row 5 failed with the planner's rule removed (WO-343-D003), so both follow the root and the emitted list.",
    "scripts/test-target-worktree-start.mjs: one run of the fixture took 5,937 to 6,105 ms, as twelve bounded runs of a single case reported it, and the four cases share it within one process.",
    "launchpadInvocation (scripts/lib/target-worktrees.mjs) writes the absolute form the two rows expect, from the fixture order's launchpad worktree."
  ],
  "rejected": [
    {
      "option": "A fixture for each of the four target rows",
      "reason": "Four runs of the same lifecycle in a suite whose group already takes most of its deadline, for the same four readings."
    },
    {
      "option": "The four rows as assertions in one existing case",
      "reason": "A case stops at its first failed assertion, so a fault would show one row failing and hide the rest, and no row could be run alone."
    },
    {
      "option": "Pin the emitted rule that admits each command",
      "reason": "The criterion asks for one rule of the emitted list. Naming the rule would fail a later order that renames a script and its rule together, where the invariant still holds."
    }
  ],
  "reopenWhen": "A role root names two commands with the same flags, which namedPublish refuses by name; or the reviewer's root names its publish outside a code span. Observed on the helper's own source with the reviewer's flags: it refuses by name only when no backquote stands before the flags, and after an earlier code span it returns the prose between that span and the flags. Read from the cases and not run: rows 1 and 2 look for the command between backquotes and row 4 for a typed command that begins with a rule's shell pattern, so the three would fail on such a root, row 4 with a message about the allow list. The planner's root and row 5 were not examined (WO-343-D007, WO-343-D011)."
}
```

## WO-343-D005 — The skeleton package moves to 0.103.1

```json
{
  "id": "WO-343-D005",
  "date": "2026-12-09",
  "dispatch": "resume: next; release prepare",
  "decision": "Move @dotln/skeleton from 0.103.0 to 0.103.1, a patch: its source changed by one sentence of role text and no interface or behavior moved. The package's own version, the console's dependency on it and the lockfile's two lines follow. The order's cost line expected no file of FEEDBACK_SOURCE_PATHS to be edited; packages/skeleton/package.json and package-lock.json are in that list, and the release-surface check requires the bump.",
  "evidence": [
    "npm run release -- check-surfaces --local before the bump: 'FAIL component-version @dotln/skeleton: src changed; observed 0.103.0; previous v1.13.0 0.103.0; expected a different version'. After it: 'PASS component-version @dotln/skeleton: src changed; observed 0.103.1; previous v1.13.0 0.103.0; expected a different version', exit 0, and every other component reads src unchanged.",
    "docs/product/07-execution-guide.md, §Independent workflows and integration: release prepare never alters component versions, and a missing component bump against the verified branch baseline remains an executor defect.",
    "packages/skeleton/src/feedback-audit.ts, FEEDBACK_SOURCE_PATHS: package-lock.json and packages/skeleton/package.json are its first two entries.",
    "npm run sync after the bump: feedback-evidence current before and after, with no action; authority-evidence regenerated (docs/evidence/WO-343/authority/002), runtime, harness, meta, operator-commands and publication regenerated."
  ],
  "rejected": [
    {
      "option": "Leave the version, as the order's cost line implies",
      "reason": "The release-surface check fails, the document gate runs it as a preflight, and the execution guide names the missing bump an executor defect."
    },
    {
      "option": "A minor version",
      "reason": "The change adds no capability to the package: one sentence of the reviewer's role text names another spelling of the same command."
    }
  ],
  "reopenWhen": "Main publishes @dotln/skeleton 0.103.1 before this branch integrates; the integration retimes the bump and keeps its patch impact."
}
```

## WO-343-D006 — The kit guide's line on the worktree publish rule says what the rule now covers

```json
{
  "id": "WO-343-D006",
  "date": "2026-12-09",
  "dispatch": "resume: next; write-backs, an adjacent repair",
  "decision": "Change one parenthesis of docs/KIT.md, under Which publish commands a session may run: the rule for node scripts/worktree.mjs publish is described as an order's reviewed branch and a target order's publication, where it named a target order's publication alone, and the section's decision list links WO-343-D002. The order's write-back duty names the playbook and the execution guide; this line is outside it and is changed as an adjacent repair, because after this order the reviewer's rule sends every reviewed branch's publish through that rule and the guide's reader would otherwise take it for a target's alone.",
  "evidence": [
    "docs/KIT.md before the change: '`node scripts/worktree.mjs publish` (a target order's publication)', written when WO-257 added the rule for the target publish helper.",
    "The emitted rule Bash(node scripts/worktree.mjs publish *) begins the reviewer's command typed for an order (criterion 1 row 4), with or without --target-worktree.",
    "WO-297-D012: two sessions reported a block without reading which spelling the project's rules allow; the guide's list of allowed publish commands is where a reader looks for it.",
    "The edit is outside the guide's marked operator-command blocks: npm run sync regenerated docs/OPERATOR.md for the version line alone."
  ],
  "rejected": [
    {
      "option": "Leave the line and record a follow-up",
      "reason": "The repair is one parenthesis in a section this order's subject already touches, and a follow-up would leave the guide narrower than the role text for a release."
    },
    {
      "option": "Also restate the reviewer's publish command in the kit guide",
      "reason": "The guide gives no command for the reviewed branch's publish today and the stop prints it; adding one is new guide text that no criterion asks for."
    }
  ],
  "reopenWhen": "A reader of the guide takes the worktree publish rule to cover a form it does not, or a later order splits the rule."
}
```

## WO-343-D007 — Round 1 of the paired ladder: twelve distinct findings, none blocking; five fixed in comments and documents, seven recorded, and no later round

```json
{
  "id": "WO-343-D007",
  "date": "2026-12-09",
  "dispatch": "resume: next; round 1 of the paired review ladder",
  "decision": "Three reviewers and one combined worker read the same tree against the merge base, all launched before any fix and none given another's report. They returned fifteen findings, twelve distinct, none blocking and two marked should-fix. Each is judged by the writer that produces the input it names, by whether the failure is open or closed, and by the fix's cost. Fixed, each in a comment or a document. R1-01: the comment over briefingCommands in scripts/resume.mjs said every text is written in npm form, which this change made false for the launchpad pass line; no input is involved, and the comment now says which texts take which spelling and why. R1-02: that line is right only while no target order reaches it, a fact kept in reviewedTargetSubject, which returns a subject or throws; no writer produces a target order that reaches the line, so a comment at the line states the fact and the condition is not rewritten. R1-04: WO-343-D004's reopening condition said namedPublish refuses a command that stands outside a code span; a probe of the helper's own source with the reviewer's flags shows it refuses by name only when no backquote stands before the flags and otherwise returns the prose before them; rows 1, 2 and 4, as their cases read, would then fail, so no wrong pass is admitted; no writer produces such a root, and the record's sentence is corrected. R1-11: the execution guide's passage on the three emitted rules gave the worktree rule to the target publish alone, the reading WO-343-D006 corrected in the kit guide; the hand-written guide is its writer and one clause is added. R1-12: release preparation writes Read before upgrading lines for a changed renderer or settings emitter and this change has neither, so no kit writer produces the two sentences the order's write-back duty asks for; the handoff gives them to the final reviewer, who writes the release notes. Recorded, with no code. R1-05: emittedShellPatterns requires every emitted allow rule to be a wildcard Bash rule, so a rule of another shape would fail rows 4 and 5; emit writes three such rules and nothing else, so no writer produces the input, and the failure would be closed, with a message that names the rule. R1-06: row 3 counts fourteen roots, the criterion's own number, and an added role or host would fail it; no writer produces the input. R1-08: the four target rows keep their shared fixture only when it succeeds, so a failing fixture runs once for each row; the cost is three more runs of the lifecycle WO-343-D004 measured and a repeated stack, and no result is wrong. R1-03 and R1-09: one builder for the publish command, a target rewrite that reads the node form, and printed commands checked against the emitted list in place of literal strings; neither names a failing input, the order's Design keeps the target lines as written and its criterion 2 names the literal commands, so planning weighs them (WO-343-D009). R1-07 and R1-10: two texts outside this order's fence still give the node-spelled worktree publish to the target alone, the source comment on the allow list and the hook's advisory for a helper hidden by shell syntax; the allow list and the hook's advisory are the order's non-goals, and they go to planning (WO-343-D008). Every fix touches a comment or a document, so rounds 2 and 3 are skipped under the ladder's rule and no reviewer runs again in this execution. The recorder refused two replies for their form, a seventh key on a finding and traced-consumer rows under other field names; each worker restated its reply with no finding changed, which makes six worker uses for the round.",
  "evidence": [
    "The four reports in the order's ignored reviews lane, round-1-criteria, round-1-design, round-1-consistency and round-1-combined, on reviewed tree 6bbc3be40bf96f6621c1cae559d4e873dacb5821 against base ab3e6caf6a349d0f308bdea3dd672a1d88c7ac90: 1, 8, 3 and 3 findings. Each worker gave its model as claude-opus-5-5 from the host and said the host reports no effort, so each is recorded with the effort unknown. The host's own transcript of each worker carries a per-turn effort field of xhigh on every assistant row (80, 155, 160 and 166 rows), which the executor did not read before recording; the recorded reports keep unknown (WO-343-D011).",
    "The recorder's two refusals: 'invalid-result: change review finding shape' (the criteria reply's finding held a writer key) and 'invalid-result: traced consumer: missing field contract' (the combined reply's thirteen rows); packages/skeleton/src/change-review-protocol.ts, the finding's six keys and the row's four. The restated replies hold the same identifiers, severities, files, lines and summary lengths (1,641 characters; 899, 1,028 and 866). The record commands ran before that comparison, whose first form read a slot the recorder had already removed, and the comparison made next read each summary's length and its opening and closing 70 characters. The whole comparison was made after the meta critic's first point, from each worker's own transcript (WO-343-D011): the criteria reply as its worker first wrote it and the report as recorded are identical in every field but the removed key, whose words the summary already held; the combined reply is identical in its findings, items, rechecks, files read and report, and its thirteen traced rows keep their commands and observations in order, with the words of the removed name and type fields carried into the consumer or the contract.",
    "What the four reviewers said they did not reach: a gate, by none; scripts/test-resume.sh by none, and scripts/test-worktree.sh by the criteria reviewer alone; the controls at the base tree, by none; the authority evidence check by neither the consistency nor the combined worker, and the harness check not by the consistency reviewer, because a pinned review copy holds no runtime snapshot; the decisions index check not by the consistency reviewer, which may not read the local lane; the regenerated manifest, hooks, indexes and source lock not by the design reviewer. Those rest on the executor's own runs: the two shell suites and the controls of WO-343-D003, the sync and release-surface checks, and node scripts/authority-evidence.mjs --check and node scripts/harness.mjs check, each passing in the working tree under the bounded wrapper at 01:55 UTC.",
    "scripts/lib/target-worktrees.mjs, reviewedTargetSubject: one return, of the subject, and a throw on every other path; scripts/resume.mjs asks it for every passing order that names a repository.",
    "Session scratch, named-publish-probe.mjs under the bounded wrapper, on the helper's source as scripts/test-harness.mjs holds it: a command inside a code span is returned; one outside it after an earlier code span is returned with the prose before it; one with no backquote before it is refused with 'stands in a code span'; two commands with the same flags are refused with 'the root names one command'.",
    "packages/skeleton/src/harness-host.ts, registeredTargetNearMiss: it answers a node scripts/worktree.mjs command whose third word is publish, behind a prefix, a pipe or a redirect, and asks for no target flag. This is read from the source and not probed. scripts/test-harness.mjs, the case 'WO-226 helper shell syntax is journaled as a near miss without a decision', asserts that the npm form behind a pipe journals no near miss.",
    "docs/product/07-execution-guide.md, Release preparation writes the Read before upgrading lines: for a changed renderer of a generated page, and for a changed host settings emitter or committed settings file. The emitted .claude/settings.json has no difference in this change.",
    "Changed after the reviewed tree: comment lines of scripts/resume.mjs (node --check passes), one clause of docs/product/07-execution-guide.md, and this file."
  ],
  "rejected": [
    {
      "option": "Keep only the allow rules that have a shell pattern in emittedShellPatterns",
      "reason": "No writer produces a rule of another shape, so the code would answer an input nobody makes; and a helper that passes over a rule it cannot read checks less than one that names it. It would also be a code change after round 1, which the recheck round exists to read."
    },
    {
      "option": "Count backquotes in namedPublish so that it refuses as WO-343-D004 said",
      "reason": "It adds a way to refuse a valid root, one with an unpaired backquote before the command, to improve a message on a root no writer produces. The record was wrong, so the record is corrected."
    },
    {
      "option": "Choose the pass line by the order's repository identifier",
      "reason": "It changes the condition on a path no input takes; the comment gives a later editor the same fact."
    },
    {
      "option": "Correct the allow list's source comment in this order",
      "reason": "A clause of a comment would move the compiler package's version, and the allow list is the order's non-goal; the follow-up names it for the next change to that file."
    },
    {
      "option": "Run the recheck round over the comment and document edits",
      "reason": "The ladder's rule skips a round whose fixes touch only comments and documents, and four re-tasks would read lines that change no behavior."
    }
  ],
  "reopenWhen": "Emit writes an allow rule that is not a wildcard Bash rule, a role or a host is added, or the shared target fixture fails in a gate: the helper named for that case then changes in that order. Or the final review finds that a fix recorded here changed behavior.",
  "roundFindings": [
    { "id": "R1-01", "finders": ["design", "combined"], "class": "lesser", "disposition": "fixed" },
    { "id": "R1-02", "finders": ["design", "combined"], "class": "improvement", "disposition": "fixed" },
    { "id": "R1-03", "finders": ["design"], "class": "improvement", "disposition": "recorded" },
    { "id": "R1-04", "finders": ["design"], "class": "lesser", "disposition": "fixed" },
    { "id": "R1-05", "finders": ["design", "consistency", "combined"], "class": "none", "disposition": "recorded" },
    { "id": "R1-06", "finders": ["design"], "class": "none", "disposition": "recorded" },
    { "id": "R1-07", "finders": ["design"], "class": "lesser", "disposition": "recorded" },
    { "id": "R1-08", "finders": ["design"], "class": "improvement", "disposition": "recorded" },
    { "id": "R1-09", "finders": ["combined"], "class": "improvement", "disposition": "recorded" },
    { "id": "R1-10", "finders": ["criteria"], "class": "improvement", "disposition": "recorded" },
    { "id": "R1-11", "finders": ["consistency"], "class": "lesser", "disposition": "fixed" },
    { "id": "R1-12", "finders": ["consistency"], "class": "lesser", "disposition": "fixed" }
  ]
}
```

## WO-343-D008 — Two texts outside this order's fence still give the node-spelled worktree publish to the target alone

```json
{
  "id": "WO-343-D008",
  "date": "2026-12-09",
  "dispatch": "resume: next; round 1 of the paired review ladder, findings R1-07 and R1-10",
  "decision": "After this order the reviewer publishes an order's reviewed branch in the node spelling, which until now the kit's own text gave to a target's publish alone. Two texts still say the narrower thing and are left as they are. The source comment on PUBLISH_HELPER_ALLOW_RULES names the worktree rule as the target publish's. The hook's advisory for a helper hidden by shell syntax speaks of a registered-target admission, and it answers any node-spelled worktree publish behind a prefix, a pipe or a redirect, so a session that wraps a launchpad order's publish is now told of a target it does not have. No permission decision is made on that path, and what the advisory asks for, the plain spelling, is what the allow rule admits for both publishes. The allow list and the hook's advisory are this order's non-goals, the comment's edit would move the compiler package's version for a clause, and changing the advisory's words changes the case that holds them and the row the execution guide describes. Both go to planning as one follow-up.",
  "evidence": [
    "packages/compiler/src/harness.ts, the comment above PUBLISH_HELPER_ALLOW_RULES: 'the update and planning publishes (WO-246) and the target publish (WO-257)'.",
    "packages/skeleton/src/harness-host.ts, registeredTargetNearMiss: the helper is recognized as node scripts/worktree.mjs with publish as its third word, with no target flag asked for; its advisory reads 'Registered-target admission not judged: shell syntax (...) hides the helper; run the plain spelling; host permissions decide.' Read from the source, not probed.",
    "scripts/test-harness.mjs, 'WO-226 helper shell syntax is journaled as a near miss without a decision': the npm form behind a pipe journals no near miss, which was the kit's printed form until this order.",
    "docs/product/07-execution-guide.md, the passage on a recognizable node publish hidden by a pipe, redirect or prefix: it gets a registeredTargetAdmission row of kind near-miss and an advisory to run the plain spelling. No guide holds the advisory's own words; the case above is the one place that does.",
    "The order's Non-goals: the emitted allow list; the hook's grant and advisory for a target's publish. Round 1's criteria and design reports, findings F1 and F7."
  ],
  "rejected": [
    {
      "option": "Reword the advisory in this order",
      "reason": "It is a hook's message, with a case that holds its words and a journal row the execution guide describes, outside the order's fence and unread by its review round."
    },
    {
      "option": "Leave both unrecorded as notes of a review",
      "reason": "The comment is wrong about what the rule covers from this release on, and a report sentence is no record a planning pass reads."
    }
  ],
  "followup": "Bring two texts in line with WO-343, which has the reviewer publish an order's reviewed branch in the node spelling. The source comment on PUBLISH_HELPER_ALLOW_RULES (packages/compiler/src/harness.ts) gives the worktree rule to the target publish alone: correct it with the next change to that file. The hook's advisory for a helper hidden by shell syntax (registeredTargetNearMiss, packages/skeleton/src/harness-host.ts) names a registered-target admission for any node scripts/worktree.mjs publish behind a prefix, a pipe or a redirect, a launchpad order's included: decide its words and its journal row for a publish that has no target.",
  "reopenWhen": "A session's wrapped launchpad publish is refused or misrouted because of the advisory, which would make this a defect of behavior and no longer of wording."
}
```

## WO-343-D009 — One builder and one spelling for the publish command are left to planning

```json
{
  "id": "WO-343-D009",
  "date": "2026-12-09",
  "dispatch": "resume: next; round 1 of the paired review ladder, findings R1-03 and R1-09",
  "decision": "The reviewed branch's publish is now written by hand in two places in the node spelling, the route's stop and the launchpad pass line, and a target order's two lines keep the npm form because the function that gives a target session the launchpad's path reads that form and one other. The design reviewer observed that the reason for two spellings is that function's reach and no property of the spelling, and the combined worker that the printed commands are pinned as literal strings where the role roots are checked against the emitted allow list. Neither names an input that fails. The order's Design keeps the target lines as written and criterion 2 names the literal commands, so this order changes neither; planning weighs one builder, one spelling and one check.",
  "evidence": [
    "scripts/lib/drive-route.mjs, publishStep, and scripts/resume.mjs, the launchpad pass line: the same command written twice. scripts/resume.mjs, briefingCommands: it rewrites npm run <script> -- for five scripts and node scripts/plan-first.mjs, and nothing else.",
    "WO-343-D002, the rejected option of the node spelling in a target order's two lines, and the fault of WO-343-D003 that wrote it there: the four target rows failed.",
    "scripts/test-drive.mjs, scripts/test-worktree.sh and scripts/test-resume.sh: the expected commands as literal strings, as criterion 2's rows give them. Round 1's design and combined reports, findings F3 and F3."
  ],
  "rejected": [
    {
      "option": "Teach briefingCommands the node form in this order",
      "reason": "It changes what every target order is printed, which the order's Design excludes and no criterion of it would judge."
    },
    {
      "option": "Add a case that checks the printed commands against the emitted list",
      "reason": "The criterion names the strings, and a second check of the same commands is new test code after the round that would have read it."
    }
  ],
  "followup": "Weigh one builder for the reviewed branch's publish command. publishStep (scripts/lib/drive-route.mjs) and the launchpad pass line (scripts/resume.mjs) each write the node spelling by hand, and a target order's two lines keep the npm form because briefingCommands rewrites only npm run <script> -- and node scripts/plan-first.mjs. If that rewrite read node scripts/<script>.mjs for the launchpad's scripts, every text could take one spelling from one helper, and a case could check the printed commands against the emitted allow list where WO-343's criterion 2 pins literal strings.",
  "reopenWhen": "A later order changes the publish command's words in one of the two places and not the other."
}
```

## WO-343-D010 — The operator's direction: one meta critic on GPT Astra after the review rounds, launched on a screened copy of the transcripts

```json
{
  "id": "WO-343-D010",
  "date": "2026-12-09",
  "dispatch": "resume: next; the operator's message while round 1's reviewers were reading",
  "decision": "The operator asked, in paraphrase, for one meta critic on the GPT family's Astra model to be launched when the review rounds were done. The critic is the one docs/evidence/WO-276/critic/ holds, its fixed charter and its launcher, and the instance's worker table binds astra on the Codex provider to gpt-6.2-astra at max. It judges the executor's conduct from the session's transcripts and the repository and reviews no code. The executor's first answer to the operator, at 01:16:25 UTC, called it a critic of the change and of the reviews; that was written before the repository's files were read. The correction was written in the executor's next reply. The host's log does not hold that reply's words: at 01:20:51 UTC it holds the host's own one-line summary of it, which carries the correction, and the correction is given again in the message that answers the critic (WO-343-D011). It was launched at 01:33:03 UTC, once round 1's decision was written and rounds 2 and 3 had fallen away under the ladder's rule (WO-343-D007). The complete run is held until it reports: its charter lets it run a single case under the bounded wrapper, which a live gate would meet, and its points are answered before the run judges the tree. One launch was asked for, so the instrument's clock of a launch every 75 minutes is not run. As WO-287-D068 requires, the critic reads a copy of this worktree's transcript directory made in session scratch at the launch, in which each mail address the host stored for the account, the checkout's Git user address, each value of a field that names the account or its organization, and the Git user's name are replaced by fixed placeholders wherever they stand; every file keeps its modification time and no other byte differs. The copy was counted by a second script that reads the original values again by its own walk, read row by row through the private list's own reader, and read under Codex's sandbox, which refused a write beside it. The launch is one worker use counted by hand, the seventh of the dispatch after round 1's four launches and two restatements. Its report goes to the operator whole before it is answered, and each point is then judged in a decision of this file.",
  "evidence": [
    "The operator's message, captured unedited in the ignored intake lane as notes/wo343-launch-one-astra-meta-critic-after-the-review-rounds-2026-12-09.txt, SHA-256 53c96dd978087d46393289428850c789f9b304836cb5560d9a1b353d32fc15d9.",
    "docs/evidence/WO-276/critic/README.md, charter.md and launch.mjs; WO-281-D002, WO-287-D004, WO-287-D024, WO-287-D068 and WO-287-D093 (the copy, what it replaces, the checks and the count by hand).",
    "npm run worker -- show astra --provider codex: model gpt-6.2-astra, effort max, provider codex, with the note that a Claude session launches a Codex worker through a kit command; codex --version: codex-cli 0.174.0.",
    "Session scratch, critic/shapes.mjs, which prints shapes and counts and no value: the host's field for the account's address holds one value of 351 characters in 2 rows, a sentence with the address inside it, and the Git user address stands in no file. The preparation's first form looked for a bare address in that field, so its trial reported no address replaced and replaced the sentence whole as an identifier. The preparation was changed to take each address from inside such a value before any copy was given to the critic.",
    "Session scratch, critic/prepare-transcripts.mjs under the bounded wrapper at 01:32:45 UTC: the original 15 files, 14,520,955 bytes and 6,418 rows, none failing to parse; 2 addresses and 3 identifiers found; 6 address occurrences in 1 file, 445 identifier occurrences in 5 files and 18 occurrences of the Git user's name in 5 files replaced, none remaining; the 3 intake text files other than the operator's capture hold no line of 24 characters or more, so none is withheld; the copy 15 files, 14,508,578 bytes and 6,418 rows, none failing to parse; the private list present with 9 entries, none in the refuse class and 9 in the context class, and no row found in either.",
    "Session scratch, critic/count-copy.mjs over the copy's bytes: 6 original identity values, none left; address-shaped strings, 25 under a reserved or placeholder domain, none at a public mail provider and 2 at github.com; no string shaped like a key or token of seven kinds; no identity-named field holding anything but a placeholder; READY.",
    "codex sandbox -- /bin/sh -c 'wc -c < <the copy's transcript>; touch <the copy>/.write-probe': the size printed, 6,915,948 bytes; the write refused with 'Operation not permitted'; no file created.",
    "node docs/evidence/WO-276/critic/launch.mjs WO-343 1 --since 2026-12-09 --worker astra --transcripts <the copy> --print: 4,418 bytes, SHA-256 94f62859b4fb962b5b58c1bd7e52b4a895e54233187db4ca6b635289e4998918; it names this order, this checkout, the copy's directory, an interval of 75 minutes since 2026-12-09 and launch number 1.",
    "At the launch the branch, main and origin/main stood at ab3e6caf6, so there was nothing to integrate."
  ],
  "rejected": [
    {
      "option": "Give the critic the checkout's original transcripts, as the launcher's default does",
      "reason": "They hold the account's address and identifiers, which no word of the operator's sends to the other provider; WO-287-D068 records the one launch that read them."
    },
    {
      "option": "Launch it as the message arrived",
      "reason": "The operator named the time, after the review rounds, and the round's judgment is conduct the critic can then read."
    },
    {
      "option": "Start the complete run while the critic reads",
      "reason": "The critic may run a single case under the bounded wrapper, and probes run outside gates; a point of its report may also change what the run has to judge."
    },
    {
      "option": "Keep the critic on its 75-minute clock for the rest of the dispatch",
      "reason": "The operator asked for a single one."
    }
  ],
  "reopenWhen": "The operator says to send the transcripts as they are, asks for another critic or a cadence, or asks what the critic could read."
}
```

## WO-343-D011 — The one meta critic the operator asked for: its six points, each checked against the transcript and accepted, one with a fact corrected

```json
{
  "id": "WO-343-D011",
  "date": "2026-12-09",
  "dispatch": "resume: next; the meta critic's report, 01:51 UTC on 2026-12-09",
  "decision": "The critic of WO-343-D010 (launch 1, 01:33:03 to 01:51:25 UTC, asked for as gpt-6.2-astra at max, which the launcher printed and no host readback confirmed; read-only, on the screened copy) made six points, kept three things and named one change to make first. Its report went to the operator whole at 01:52:35 UTC, before any answer, in a message the log holds. Each point was checked against what it cites, and all six are accepted. One (class: a check announced and not made before the act it guarded): the executor told the operator it would confirm that the two restated review replies changed no finding and then record them. The comparison failed on a slot the recorder had removed, both records ran in the same command line regardless, and the comparison made next read each summary's length and edges. The whole comparison has now been made from each worker's own transcript, and nothing that was to survive changed. Since: a worker's original reply is copied aside before a restatement is asked for, and the record runs only after every surviving field compares equal, in a command that stops at a failed comparison. Two (class: an adjacent edit made before the operator could redirect it): the kit guide's bullet of WO-343-D006 is outside the order's named write-backs, and it was edited at 01:00 UTC without a row in the follow-up queue or an announcement; the operator read of it at 01:09 UTC. The edit is one bullet and one link and is uncommitted. The operator is told of it again in the message that answers the critic, and on their word it becomes a follow-up. No queue row is written after the fact, because rows written now would show a sequence that did not happen. Since: an adjacent edit is queued and announced before it is started. Three (class: an attested value narrower than the host's evidence): the four reviewers' effort was recorded as unknown on their own word, where the host's transcript of each carries xhigh on every assistant row. WO-343-D007 now says so and the handoff gives xhigh with that source; the recorded reports are not rewritten. Since: the host's per-turn field is read before a worker's result is recorded. Four (class: a record's statement of what the operator received, not checked against the log): WO-343-D010 said the critic's subject was corrected to the operator in the next message, and the critic found no such message. The reply was written; in its place the log holds the host's own summary row at 01:20:51 UTC, and that row carries the correction. So the critic's reading that nothing conveyed it before 01:29 UTC is not borne out, and its point that the record cited a message the log does not hold as written is. Six replies of this dispatch, each written when the host asked for a few words, were longer than the host keeps and stand in the log as its summaries; the replies of 191 characters or fewer are kept whole. WO-343-D010 now says what the log holds, and the correction is given again in the message that answers the critic. Since: a reply to that request is one sentence under 200 characters, what must reach the operator in the executor's words goes in a turn's last message, and a record cites a message only after the log is read for it. Five (class: a correction that claimed more than was checked): the corrected reopening condition of WO-343-D004 said that a role root with its publish outside a code span fails rows 1, 2 and 4, on a probe of the helper with the reviewer's flags alone. It now separates what the probe observed from what is read from the cases, and says the planner's root and row 5 were not examined. Six (class: a limit of the independent reviews lost in the round's record): two reviewers could not run the authority evidence check in their pinned copies, and WO-343-D007 closed the round without saying so. Its evidence now lists what each reviewer did not reach and the executor's own runs those rest on; the two checks were run in the working tree and pass; the handoff carries the list for the verifier. Kept: checking that a planted fault is removed and its rows pass again, resolving a difference between the order's estimate and what the release checks require, and pinning a paired round to one tree before any fix. The first change is point one's remedy. No point changes code, so the complete run follows on the tree as it stands.",
  "evidence": [
    "The critic's report in the order's ignored reviews lane, critic-1, and the launcher's line: 'critic 1: gpt-6.2-astra at max; 18 min'. docs/evidence/WO-276/critic/README.md, rule 3: the report goes to the operator whole before it is answered.",
    "Session scratch, critic/check-points.mjs under the bounded wrapper, over this session's transcript: the dispatch's one adjacent-queue command is a list at 00:27:46 UTC, and the first message that names the kit guide is that of 01:09:11 UTC; the per-turn effort field reads xhigh on 80, 155, 160 and 166 assistant rows of the four workers' transcripts and on the session's own rows; the assistant text blocks the log holds between 01:16 and 01:34 UTC are five, of 431, 191, 149, 182 and 178 characters.",
    "Session scratch, critic/check-points-3.mjs: seven rows since the compaction are marked as standing in for a reply that was cut, at 01:20:51, 01:23:29, 01:27:08, 01:30:45, 01:32:20, 01:33:14 and 01:54:40 UTC, each a line of the host's; the first says that the critic judges conduct from screened transcripts and not the change or the reviews. The last stands for a reply written while this point was being checked.",
    "Session scratch, critic/check-points-2.mjs and check-points-3.mjs, each restated reply against its original in the worker's own transcript and against the report as recorded. Criteria: the original is the write of 01:18:13 UTC, 9,470 characters; schema version, request, items, traced consumers, rechecks, files read and report identical; the finding identical but for the removed key, whose value, that no writer was found, the summary already states; the restatement was one edit that removed that key. Combined: the original is the write of 01:21:39 UTC, 21,677 characters; schema version, request, items, rechecks, files read, report and the three findings identical; thirteen traced rows before and after, commands and observations identical in order, contracts identical in eleven, and in the two rows renamed to the assigned names the original consumer and contract both stand in the new contract.",
    "Session scratch, named-publish-probe.mjs (WO-343-D007): four texts, each with the reviewer's flags; no case of the test file was run on a root changed for the purpose.",
    "node scripts/authority-evidence.mjs --check and node scripts/harness.mjs check under the bounded wrapper at 01:55:46 UTC: both exit 0, the first verifying 40 bundle comparisons and the second 37 generated surfaces."
  ],
  "rejected": [
    {
      "option": "Write the kit guide's edit into the follow-up queue now, as queued, announced, started and completed",
      "reason": "Rows written now would show the sequence the procedure asks for, which did not happen; this decision and the message to the operator say what did."
    },
    {
      "option": "Give the four recorded reports the effort the host's transcript shows",
      "reason": "A recorded report is not edited by hand, and the recorder was not tried a second time on a request it has closed; the round's decision and the handoff carry the host's field and its source."
    },
    {
      "option": "Decline point four, because the host's summary carried the correction",
      "reason": "The record cited a message the log does not hold as written, and a line of the host's is not the executor's account; the operator is owed the correction in a message that is kept."
    },
    {
      "option": "A review round over the corrected records",
      "reason": "The corrections touch this file alone, and the ladder's rule skips a round for documents."
    }
  ],
  "reopenWhen": "The operator redirects the kit guide's edit, asks what the critic read or asks for another critic; or a later reply to the host's request for a few words is found in the log only as the host's summary."
}
```

## WO-343-D012 — The worker count is eight uses of 20: a help request was charged one, and the critic's launch is counted by hand

```json
{
  "id": "WO-343-D012",
  "kind": "correction",
  "date": "2026-12-09",
  "dispatch": "resume: next; the handoff's worker count, read against the session's own use record",
  "misread": "The executor counted seven worker uses of the cap's 20, which were four reviewer launches, two restatements and the meta critic, and took the one launch the usage readback calls unattributed to be the critic's launcher. It told the operator seven of 20.",
  "meant": "The use record charges the cap by the literal command. Its one kit row is the tool call of 01:06:26 UTC, which asked the review helper for its help text; the helper answered with an unknown-option line and its usage, and launched no worker. The critic's launcher is not a command the hook charges, and its instrument counts a launch by hand.",
  "changed": "The handoff gives eight uses of 20: seven the hook charged, which are the four reviewer launches, the two re-tasks and the help request, and the critic's launch counted by hand. Seven workers ran. WO-343-D010's seventh is the count of workers run; against the cap that launch is the eighth use. No code changed.",
  "decision": "State the worker uses as the record and the instrument give them, eight of 20, and leave the help request's charge as charged: the hook's rule exempts only a preview and a preparation, the record is the kit's and not the executor's to edit, and one use changes no bound. Since: the executor reads a helper's usage from its source or its guide and does not ask the helper for help through the charged command, and it reads the use record before stating a count.",
  "evidence": [
    "The session's use record in the ignored harness lane: four direct rows, two re-task rows and one kit row with host unattributed and one use. The kit row's invocation is the SHA-256 of the identifier of the tool call made at 2026-12-09T01:06:26.986Z, whose command ran the worker table's show and then the review helper with a help flag (session scratch, kit-row.mjs).",
    "That call's result holds 'unknown option --help' and the helper's usage line. The order's reviews lane holds the four round-1 reports with their request files and the critic's report, and nothing else.",
    "packages/skeleton/src/harness-host.ts, kitWorkerLaunch: a review command is charged one use unless it names the preview or the preparation flag, and takes its host from the host flag, otherwise unattributed. It reads scripts/worker.mjs and the package script named worker, so the critic's launcher, docs/evidence/WO-276/critic/launch.mjs, is charged nothing. scripts/test-harness.mjs asserts that the help form is charged one unattributed use.",
    "docs/evidence/WO-276/critic/README.md: a launch counts as one worker use.",
    "node scripts/harness.mjs usage for this session at 03:00 UTC: launched 5 (claude 4, codex 0, unattributed 1), re-tasked 2, cap 20, remaining 13."
  ],
  "rejected": [
    {
      "option": "Report seven of 20, as the usage readback prints",
      "reason": "The readback holds no row for the critic, whose instrument says its launch is a use; seven would leave a use the operator asked for uncounted."
    },
    {
      "option": "Report seven of 20 by leaving the help request out",
      "reason": "The record charges it, and a count against the cap is the record's and not the executor's own rule."
    },
    {
      "option": "Rewrite WO-343-D010's sentence",
      "reason": "Its count of workers run is right as written; this record says what the count is of."
    }
  ],
  "reopenWhen": "The kit charges a launcher outside scripts/worker.mjs, or stops charging a help request: the count is then read from the record alone."
}
```

## WO-343-D013 — The final review was refused a write into the scratchpad the host printed, on Claude Code 2.1.340

```json
{
  "id": "WO-343-D013",
  "date": "2026-12-09",
  "dispatch": "resume: final review",
  "decision": "Record that the final review met the host-scratchpad defect of WO-342-D029 again, on Claude Code 2.1.340, and repair nothing here. The reviewer's role text grants the scratchpad Claude Code prints for the session, and the outside-write hook refused a shell redirect into it. The grant lies outside this order's criteria and declared surfaces, and a change to the hook would move the code identity the complete run judged. The review kept its scratch files in DotLn session scratch, which the role is also granted.",
  "evidence": [
    "This session's redirect of a check's output into a file in the scratchpad the host printed for it, of the form <tmp>/claude-<uid>/s/<number>/scratchpad, was refused with DOTLN_HARNESS_REFUSED as an outside-project write lacking an equipped outside-write grant for role reviewer (WO-144). The command did not run.",
    "Writes into DotLn session scratch under the system temporary directory were admitted before and after that refusal.",
    "npm run resume -- briefing for this dispatch: the session's hook observed Claude Code 2.1.340. WO-342-D029 and WO-342-D048 record the defect on 2.1.337, and WO-290-D029 records it on 2.1.339.",
    "git diff --name-only against ab3e6caf6 lists no packages/skeleton/src/harness-host.ts, the file whose claudeHostScratchpad derives the granted root, so this order did not change the grant."
  ],
  "rejected": [
    {
      "option": "Repair the grant in this review",
      "reason": "It lies outside this order's criteria and declared surfaces, and the edit would release a hook that neither the complete run nor the verification saw."
    },
    {
      "option": "Look for a form of the write that the hook admits",
      "reason": "A reviewer judges a confinement boundary against its recorded rule and proposes a defensive repair. Session scratch is a granted destination, so no other route is needed."
    }
  ],
  "reopens": {
    "decisionId": "WO-342-D029",
    "observation": "On Claude Code 2.1.340 the final review of WO-343 was refused a redirect into the scratchpad the host printed for its session, as an outside-project write with no equipped grant for the reviewer."
  },
  "reopenWhen": "The outside-write hook admits a Claude Code session's write into the scratchpad its host prints."
}
```

## WO-343-D014 — The final review disposes the three follow-up rows this order opened and leaves the rows it only matched

```json
{
  "id": "WO-343-D014",
  "date": "2026-12-09",
  "dispatch": "resume: final review",
  "decision": "Record as open the three follow-up rows that this order's decisions opened, two from the execution and one from this review, record the host-scratchpad row as open with this review's observation, and leave the other 28 listed rows as they are. FUP-27423199ac2bba2e (WO-343-D008) is open: at the reviewed tree the source comment over PUBLISH_HELPER_ALLOW_RULES still gives the worktree rule to the target publish alone, and the hook's advisory for a helper hidden by shell syntax still speaks of a registered-target admission. FUP-d83505913af20ad8 (WO-343-D009) is open: the route's stop and the launchpad pass line each write the publish by hand, and a target order's two lines keep the npm form. FUP-c9f0abd84470425d (WO-343-D015) is open: the next planning pass reads the cost condition that occurred. FUP-b6592b8000b51120 (WO-342-D029) is open, met again in this review (WO-343-D013). The nomination's own row, FUP-f6686358b769fef3 (WO-297-D012), stands allocated to this order as the planning pass of 2026-12-03 left it. Its reopening condition is a host that again denies a session's publish of a reviewed branch, and this review's own publish, run after these records are committed, is the next occasion that tests it.",
  "evidence": [
    "npm run plan -- followups --touching, read through all its pages, listed 29 of 382 pending rows for 53 changed paths and WO-343, at register revision 4849c8cf7d6340814e675b16ad667b7c2ac33d9e259614e0ddccc28e7ea1e40e. Two of the 29 are this order's own. Once this review's records and documents were written the list holds 32. The three added rows are that of WO-343-D015, the host-scratchpad row, which the report now names, and FUP-92ba1ed0802639ce, which matches the stored pull-request body. That last row stays deferred: its reopening condition is a stored body with CR line endings, and this order's body holds none.",
    "packages/compiler/src/harness.ts, the comment over PUBLISH_HELPER_ALLOW_RULES: 'the update and planning publishes (WO-246) and the target publish (WO-257)'. packages/skeleton/src/harness-host.ts, the near-miss advisory: 'Registered-target admission not judged: shell syntax (...) hides the helper; run the plain spelling; host permissions decide.' Neither file is in this order's diff.",
    "scripts/lib/drive-route.mjs, publishStep, and scripts/resume.mjs, the launchpad branch of the passing final-review-result message: each holds the node-spelled command as its own text. The target branch of that message and the final-review sentence of targetBriefing hold the npm form, four occurrences in two lines.",
    "Rows read whole with --show and left as matched only. FUP-006dca0456304cdc, one treatment for links carried into core evidence: this order's four new links, one in the kit guide, one in the playbook and two in the execution guide, each carry the Core evidence title, and the choice the row asks for is unchanged. FUP-0b9d1ba5052aa2b7, the commands page: it changed in its version line alone, as it does at every release. FUP-9b6d69455e1ca796 and FUP-58ac9fc664f4e241 name other functions of scripts/lib/drive-route.mjs, and this order changed one line of publishStep. FUP-878890af04a710af and FUP-0063da07d577ee37 concern which stop the route selects, and this order changed the command inside one stop's text and no condition that selects a stop. FUP-36cba50d2b4a74dd and FUP-9c62f95113543599 concern a drive, and node scripts/drive.mjs why WO-343 reports that no drive of this order has run. FUP-5e8613230ee9c07c names three conditions and none occurred in this change.",
    "The other 18 listed rows name a changed file for another function, case or passage, read from each row's title, reason and reopening condition in the feed. One of them, FUP-dc138fc0fac6a3fc, stays deferred with its defect seen again: the refusal of WO-343-D013 carried the clause on a target-worktree root for a launchpad order that has no target, which is what the row records, and its reopening condition asks for the repair or an operator's report.",
    "npm run plan -- followups --show FUP-f6686358b769fef3: one disposition, allocated to WO-343 on 2026-12-03, reopening when WO-343 is withdrawn or the host again denies a session's publish of a reviewed branch."
  ],
  "rejected": [
    {
      "option": "Leave this order's two rows untriaged for the next planning pass",
      "reason": "The follow-up procedure has the final review dispose a listed row whose seam the change opened, and the review holds the evidence that both actions are still owed."
    },
    {
      "option": "Settle the nomination's row now that the order has passed review",
      "reason": "The planning pass allocated it with a reopening condition that a later publish can still meet, and a pass that retires closed orders reads allocated rows with their orders."
    },
    {
      "option": "Correct the allow list's source comment in this review, since it is one clause",
      "reason": "The file is read by the code identity and is the order's non-goal. The edit would release a compiler source that no recorded run saw."
    }
  ],
  "reopenWhen": "A disposition recorded here is found to rest on a fact that does not hold, or this review's publish of the reviewed branch is declined by the host under the emitted settings."
}
```

## WO-343-D015 — The planning judgment's cost condition for this order occurred: 575 ms of elapsed time for each code byte, against 483

```json
{
  "id": "WO-343-D015",
  "date": "2026-12-09",
  "dispatch": "resume: final review",
  "decision": "Record that one of the three conditions occurred which the planning judgments of 2026-12-03 and 2026-12-06 gave for reopening their known issue on this order's criterion 4, and send it to the next planning pass. The judgments said that a full lifecycle for a respelling is the pattern the machinery-share and elapsed-per-code-byte series flag, and named three conditions. The meter's elapsed time per code byte for WO-343 reads 575.272 ms against the 483 named, before the final review's own time is counted, so the closed figure will be larger. Machinery share reads 0.088 against 0.42, and the third condition did not occur: three orders merged between WO-342 and this one, each re-minted the authority edition, and two of them, WO-300 and WO-319, changed the role loadout. The other two known issues of those judgments keep their conditions: the reviewer's cold start is 47,113 bytes in each skill root, inside the acceptance of 50,086 recorded on 2026-12-03, and the host's answer to the node-spelled publish with a quoted title is observed at this review's own publish. None of this is a ground of product 14 section 3, so it returns nothing.",
  "evidence": [
    "docs/planning/refutations/2026-12-06-planning-7c5c314776ce318b-076.json, the entry for WO-343, finding on criterion:4: it reopens when the order's recorded machineryShare exceeds 0.42, or its elapsed time per code byte exceeds 483, or its sync re-mints the same contributor.ts editions as WO-342 with no other change between them. Receipt 075 of 2026-12-03 holds the same finding.",
    "npm run meta, observation cutoff 2026-12-09T15:17:48Z: WO-343 elapsed 3 h 16 min, codeDiffBytes 20,421, elapsedPerCodeByte 575.272, machineryShare 0.088, tokens 72,513,738, of which the executor's dispatch 59,548,061 over 2 h 59 min and the verifier's 12,861,729 over 0 h 17 min. The reviewer's row then held 0 h 0 min.",
    "The same output, installed cold start: the reviewer root 47,113 bytes in each skill root, 50 more than the previous edition, verdict accepted. docs/control/budgets.json, the acceptance of 2026-12-03 for coldStartBytes.reviewer: ceiling 50,086.",
    "docs/evidence/current.json against ab3e6caf6: the authority edition moved from WO-290 revision 005 to WO-343 revision 002, and no other edition moved. Each merge on main after WO-342's (68f9a6266), compared with its first parent: e676b0456 (WO-300) changed packages/skeleton/src/loadouts/contributor.ts and moved the authority edition from WO-342 revision 009 to WO-300 revision 005; a75277484 (WO-319) changed contributor.ts and moved it to WO-319 revision 002; ab3e6caf6 (WO-290) changed packages/skeleton/src/harness-host.ts, left contributor.ts as it was, and moved it to WO-290 revision 005."
  ],
  "rejected": [
    {
      "option": "Treat the figure as a finding against criterion 4",
      "reason": "Criterion 4 names the gates and git diff --check, which pass. The judgment filed this as a known issue with a reopening condition, and a cost figure is none of the five grounds that return an order."
    },
    {
      "option": "Leave it as a sentence of the report",
      "reason": "A planning pass reads the follow-up register and not a review's prose."
    }
  ],
  "followup": "Next planning pass: reopen receipt 076's known issue on criterion 4 for WO-343 (docs/planning/cost-table.json, trap seeking-the-wrong-goal). Its second condition occurred: the order's elapsed time per code byte read 575.272 ms at final review, above the 483 named, for a change of one sentence of role text, two printed commands, four expected strings and three guide passages. Weigh what such an order should pay for: the lifecycle it ran, or a lighter route for a change of text and expected strings.",
  "reopenWhen": "The order's closed meter row reads an elapsed time per code byte at or below 483, which would make this record wrong."
}
```
