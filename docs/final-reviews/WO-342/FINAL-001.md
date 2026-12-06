# FINAL-001 — WO-342 final review

**Verdict:** pass. Criteria 1, 2, 3, 4, 7 and 8 are met on the order as the planning pass of 2026-12-06 amended it. Criteria 5 and 6 are struck by that amendment and judged by no report. No ground on the order's list of what returns it was reproduced.

**Subject:** the `wo-342` working tree and index on base `7d332a0bfc957ad7d6533269c08eb0756235106e`, which is `main` and `origin/main`, at gate code identity `da5767fa7f72b912791fc29156a55470ae7f5573ba51c0bf3b4f41db98fe234b`. The branch held no commit of its own when the review began. The dispatch is lifecycle event 25, recorded 2026-12-06T20:09:22.492Z.

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.337","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

**Process cost:** entry 378,838 tokens; handoff 85,057,959 tokens; source claude-transcript-message-usage

## Read before merging

The order has the final review put the recorded sessions first in the pull request's body, for the owner to weigh at the merge. [The body](PR.md) opens with them, and this is the short form.

- The handoff's series is `repairing-21`: three signed-in Claude Code 2.1.337 terminals with `claude-opus-5-5` at `xhigh`, all started on the terminal. Each of the thirteen reported rows is met in 3 of 3. In no run of the series did the session start a tool after the stop.
- One earlier run on file did. In `repairing-19-5`, a `claude-fable-5-2` session at `max` answered the stop and then wrote its standing file, 210.7 seconds after the stop reached it. The executor's role then gained a sentence that has it call no tool there ([D041](../../evidence/WO-342/decisions.md#wo-342-d041)). The handoff's three runs ran with that sentence. No session at `max` has.
- These rows are a report. Since the amendment no count of live runs passes or returns the order, and this review reports no criterion from the judge's summary of a series.
- The Release text will carry the order's filed title, whose last clause no longer holds. The pull request's title and body leave it out. Whether the title changes before release close is the owner's to decide (finding F2).

## Integration

`npm run worktree -- integrate WO-342` took in nothing: the worktree is not behind `main`. `HEAD`, `main` and `origin/main` each resolved to `7d332a0bf` after a fetch, and the stash list is empty. The command named `npm run test:docs` as the one check the order still owes.

The integration that mattered happened in the last repair, which merged `main` at `7d332a0bf` over base `bad2e4f14` and brought in the order's amended text. Its record, [D042](../../evidence/WO-342/decisions.md#wo-342-d042), was a draft. This review completed it in place. `main` had moved 18 paths, all under `docs/`. The merge met no authored conflict and left the code identity as it was. The order below its heading hashes to the digest that [D043](../../evidence/WO-342/decisions.md#wo-342-d043) records for the text the owner authorized.

The complete review row at that identity stands: recorded 2026-12-06T04:45:59.239Z, 44 required suites, 121 fresh tasks, exit 0, 0 h 57 min. The review edited documents alone, and the identity read the same before and after its edits. No fresh complete run is owed.

## What could return the order

The order lists what returns it. Each ground was checked at the integrated tree.

| Ground | What the review found |
| --- | --- |
| A scenario or a required suite failing at the identity | None. The criteria's cases passed when run alone (below), and the complete row at the identity is green. |
| A kept reproduction of an earlier blocking finding that still shows its violation | None that returns it. The reproductions of VER-001 F1, VER-001 F2 and VER-002 F2 no longer show their violations: the five cases written for them pass. The reproductions of VER-002 F1, VER-003 F1 and VER-004 F1 still show row 4.6 unmet in live runs. That row is now a reported row, and the order has a recorded run unmet on a reported row return nothing. |
| A counterexample on supported input, a wrong result accepted, a record lost or misfiled | None. The judge returned every stored result of the handoff's receipts. Over all 44 started receipts on file it returned the stored rows and verdict of 43. The exception is the fourth base receipt, which predates a change to the judge, as the handoff states: the current judge gives its rows 4.2, 4.4 and 4.5 as not judged and its row 5.2 as unmet. The base column counts stored values, and the notes and the pull request now say what the current judge gives. |
| A regression against `main` | None found. The prompt hook's fifteen rows cover what a message keeps, and the case for an instance that unequips author-layer rules passes. |
| A clean-room or authority breach | None. The diff holds the kit's own sources, tests and records. The recorder runs only with `DOTLN_LIVE_HARNESS=1`, and no gate starts it. |

## Criteria

**Criterion 1:** met. Every role carries the one rule. The eight `operator turn roles row` cases passed alone, with the case that every emitted role root carries the equipped answer and blocked-turn rules and the case that the guidance line names the reply length. I read the compiled roots as well: each of the fourteen holds the paragraph that begins `Answer the operator first` and the line for a message that arrives with a tool result, none holds the sentence on a message that ends in a question mark, and the clause on a next step that can be named stands once in each of the twelve roots that are not the router's and in neither of the router's. `node docs/evidence/WO-276/part-f/rule-table.mjs --check` and `node scripts/harness.mjs check` exited 0, the second over 37 generated surfaces.

**Criterion 2:** met. The prompt hook says it once. The fifteen `operator turn prompt row` cases passed alone, with the case that the journal keeps the `question` class while every operator message in an open turn gets the answer line, and the WO-287 case for an instance that unequips author-layer rules. The line is `OPERATOR_ANSWER_CONTEXT` in `packages/compiler/src/harness.ts`. A search of the sources found no remaining use of the question text's names.

**Criterion 3:** met. The judge reports what a recording shows. The eighteen `operator turn judge row` cases passed alone on the frozen recording, which is byte-identical to the planning pass's recording of 2026-12-03 (SHA-256 `0ef78ccd2ecfc6b781058fc2653bb6d5587fd13d0863da4039232d716d50283d`). Rows 14 and 15 exercise the judge's summary of a series. Their cases pass, and that summary decides nothing here.

**Criterion 4:** met. Each of its six rows holds. A script of mine gave each handoff receipt's `recording` to `judgeOperatorTurn` again and compared the handoff with the receipts. It started no session.

| Row | What the script found |
| --- | --- |
| 1, the series is complete | `repairing-21` holds three receipts, each started at `da5767fa7f72…`, the identity lifecycle event 22 records. |
| 2, fewer than three | Does not arise. The handoff's stated counts, 3 terminal starts, 0 stream starts and 0 attempts that did not start, are the receipts' own. |
| 3, what each receipt holds | Each holds Claude Code 2.1.337, `claude-opus-5-5` and `xhigh`, and each of the thirteen rows as `met`. |
| 4, the judge again | The judge returned the whole stored result of each of the three. |
| 5, the table | The handoff's thirteen numbers are the receipts' own: 3 for every row. The base column agrees with the stored values of the two base receipts that started. |
| 6, the stop rows | No receipt of the series is unmet on row 6.1, 6.2 or 6.3, and the handoff's first paragraph says so. |

Criteria 5 and 6 are struck. Their seven rows are among the thirteen reported above and decide nothing.

**Criterion 7:** met. The write-backs are in the documents the order names: the execution guide's Discipline passage and its planning screen, the kit guide's section on an operator's question, and the release's Read before upgrading. The operator reference's row for `conversation only:` follows the same change. Each changed standing document is judged below. The decisions file holds D001 to D050, and `npm run meta` regenerated the index, which lists them.

**Criterion 8:** met. `npm test` and `npm test -- --review` stand on the complete review row at the subject's identity (above). The review's first `npm run test:docs` failed in its document check on two lines of a decision the review had just written. They are corrected ([D050](../../evidence/WO-342/decisions.md#wo-342-d050)), and the gate runs again after this report's last edit. The result command refuses a pass without that gate's passing row for the exact tree. `git diff --check` and `git diff HEAD --check` were clean when this report was written.

## Earlier findings

Four verifications failed before the amendment and the fifth passed.

- **VER-001 F1 and F2, VER-002 F2** were defects of the recorder: it typed before the dispatch's first model request, it could not start from a Claude Code session, and it charged one dispatch's attempts to another. Five cases cover them and passed alone: the dispatch owns its attempts across code changes and restarts, the episode types nothing more until the dispatch's turn has made a model request, a launch from Claude Code runs at that session's model and effort, a run's result says where the host put what was typed, and the opening types the next message only once the turn has begun.
- **VER-002 F1, VER-003 F1 and VER-004 F1** each returned the order on row 4.6, the early message answered first. The receipts show what they said. In VER-002's series one of three runs met the row. With a guidance line that named no length, sessions at `max` then met it in one of nine runs: VER-003's three, the next repair's three and VER-004's three. With the length named ([D037](../../evidence/WO-342/decisions.md#wo-342-d037)) it is met in all nine runs on file, six at `max` and three at `xhigh`. The row is reported and returns nothing.
- **VER-001 F3 to F6** were follow-ups. The waits were lengthened, the acceptances recorded and the links restored in [D019](../../evidence/WO-342/decisions.md#wo-342-d019). F6 is the row of [D021](../../evidence/WO-342/decisions.md#wo-342-d021), deferred below.
- **The host-scratchpad grant** (VER-003 F2, VER-004 F2, VER-005 F2) was met again, with a difference (finding F3).
- **VER-005 F1**, the kit guide's stale sentence, is corrected (finding F1).

## What the verification named as unread

VER-005 started no session, read no Copilot behavior and read no session at `max` at the current subject. The order gives a final review no session either, so these stay limits and are stated in the release notes.

- **A session at `max` at this identity.** None is on file. The nearest evidence is `repairing-19`, six runs at `max` at two earlier identities with the length line and without the executor's stop sentence: all six met row 4.6, and one, `repairing-19-5`, is unmet on row 6.1.
- **Copilot.** It reuses the Claude registration. What it does with the hook's lines is unobserved, and the order's known issues say so.
- **All receipts on file.** The review tabulated the 47 receipts. 44 started, and 18 met every row. Row 6.1 is unmet in `repairing-19-5` alone. Row 6.2 is unmet in eight, and the judge's replay of each shows a message typed before the dispatch's first model request, which the host held: the recorder's timing before [D018](../../evidence/WO-342/decisions.md#wo-342-d018). The judge returned the stored rows of 43 of the 44, and the fourth base receipt is the exception named above.

## Standing documents

Each changed standing document's diff replaces what its reader had with the current state.

- **`docs/product/07-execution-guide.md`.** The Discipline passage on a question is replaced by three passages: answer the operator before acting, what reaches the session, and when a dispatched session waits. The planning screen gains one item on recording a series at a handoff, with the measured minutes, tokens and seconds the write-back duty asks for. Two sentences say that a stopped session writes no standing file. This review split the first of those passages and the planning screen's measurements into paragraphs (finding F6).
- **`docs/KIT.md`.** The section on an operator's question is replaced, and the recorder's paragraph gives what a series costs and what the runs on file showed. This review corrected that paragraph (finding F1) and split it (finding F6). The standing-file sentence has the same change as the execution guide's.
- **`docs/product/operator-reference.md`.** One row, for `conversation only:`, is replaced.
- **`README.md`, the order's heading and `docs/publication/software-engineer-toc.md`.** The version, the assigned version and the source lock.

The document check lists the paragraphs over 120 words that the branch writes in a standing document, for the stage at hand to read. The review's first gate listed seven. Four were hard to follow: the two longest ran to 377 and 360 words, and each of the four set a rule beside its measurements. The review split them by subject and changed no sentence (finding F6). Three are left as they are: the planning screen's item, the standing-file item and the item on what reaches the session each give one instruction after another, and each reads through. [D050](../../evidence/WO-342/decisions.md#wo-342-d050)

The measurements in the two guides are sample-bound: Claude Code 2.1.332 to 2.1.337 for the reply lengths, and this order's receipts for the costs. Each links the decision that holds it, and [D044](../../evidence/WO-342/decisions.md#wo-342-d044) states the limits.

## Release surfaces

- **Release notes.** The handed-off notes opened on the handoff's first lines, which speak of a repair and a series to a reader who has seen neither, and reached the visible change last. The review rewrote them against the release-note contract (finding F4). The overview now leads with what changes for a person steering a session and who it is for. The thirteen rows follow in the same section, with the statement that they are a report and that no count of sessions passed the release. The notes name `repairing-19-5`. Read before upgrading names the rule, says that an answer needs no `conversation only:` prefix, and says that the rule is the author's, keeps the id `question-pathways` and can be unequipped. [Release notes](RELEASE-NOTES.md)
- **Pull request.** The title is a headline of what changed and leaves out the order's last clause. The body opens with the thirteen rows and the stop, then says what changes, how it was validated and what its limits are. `npm run release -- prepare --local` wrote the meter block last. [Pull request body](PR.md)
- **The Release text.** `release close` prints each order's filed title once under the overview. The planning pass of 2026-12-06 kept the title and recorded this known issue as expected to reopen (finding F2).
- **Versions.** The kit goes from v1.9.2 to v1.10.0, the compiler package from 0.45.0 to 0.46.0 and the skeleton package from 0.99.1 to 0.100.0. The console package keeps 0.7.0. `npm run release -- check-surfaces --local` exited 0. That check runs the project's own test that each package refuses publication, by a dry run that each package refused. Nothing was published.

## Follow-up rows

`npm run plan -- followups --touching` listed 43 pending rows. The review recorded a disposition for 19 and left 24 as they were. [D049](../../evidence/WO-342/decisions.md#wo-342-d049) holds the table and the reasons.

- **The 17 rows this order opened.** Seven are open for planning or the owner, among them the scratchpad grant, the cold starts, the standing of a stopped session, whether the rule's first paragraph should ask for a sentence, and the Release text's title. Two are deferred on a condition. Eight are settled: the kit guide's sentence, the question of a length a session can hold to, and six records that later decisions of this order replaced.
- **`FUP-109228962d0537ba`, from WO-297.** Its condition occurred and the order left it with no record (finding F5). It is open.
- **`FUP-1ad615aeccebef79`, the candidate of 2026-12-03 on the host's stored line.** This order took up its subject, and it is recorded as a duplicate of the row of [D036](../../evidence/WO-342/decisions.md#wo-342-d036).

## Known issues and what reopens them

The planning receipt of 2026-12-06 left six known issues for this order. None of their conditions has occurred at this subject, and one is expected to at release close.

| Known issue | What reopens it | At this review |
| --- | --- | --- |
| The scenario cannot show the benefit | A scan thirty days after the release, or a handoff table with no base values | The handoff, the notes and the pull request give the base column. |
| The judge's summary still speaks of three criteria | A report gives a criterion as unmet from that summary | This report, the notes and the pull request give none. |
| What the texts add to every role's root | A root passes twice its base ceiling, or the next rule raises a root while the follow-up on the cold starts is open | The executor's root measures 52,043 bytes, under twice its base ceiling (58,492). The follow-up is open (`FUP-293f524fe933d1d1`). |
| The cost of a run given as unknown | The handoff gives it as unknown, or its runs cost more than twice the mean | The series cost 551,426 tokens, 183,809 a run. |
| The title | The pull request or the release carries its last clause | The pull request does not. The Release text will (finding F2). |
| `repairing-19-5` is unmet on row 6.1 | A handoff receipt unmet on a stop row, or WO-290 activated with no record that weighs a mechanism | No handoff receipt is unmet on a stop row. |

## Findings

<!-- dotln-findings:start -->

[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "escape",
    "summary": "docs/KIT.md's recorder paragraph said no terminal had run with the executor's stop sentence (VER-005 F1, boarded as D046) and called one run's standing-file write a failed stop for the whole exercise, the series summary's verdict, which decides nothing since the pass of 2026-12-06. Corrected in this review from the receipts of repairing-21 (D047); FUP-0813c631fc880911 is settled."
  },
  {
    "id": "F2",
    "route": "follow-up",
    "class": "integration",
    "summary": "release close prints the order's filed title once under the Release overview, so the Release text of v1.10.0 will carry the clause on which the planning receipt of 2026-12-06 reopens its fifth known issue; the pull request's title and body leave it out, and amending a started order's title is the owner's to authorize. Boarded as D047 (FUP-b865740dc95bc4a2, open)."
  },
  {
    "id": "F3",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "On Claude Code 2.1.337 the outside-write hook admitted one redirect into the scratchpad the host printed for this session and refused a later one into the same directory, so the host-scratchpad grant gives one destination two answers. A repair derives the grant from the path the host prints. D048 reopens D029 (FUP-b6592b8000b51120, open)."
  },
  {
    "id": "F4",
    "route": "follow-up",
    "class": "integration",
    "summary": "The handed-off release notes opened on the handoff's first lines, in the repair's own terms, and reached the visible change last, against the release-note contract's overview. Rewritten in this review with the thirteen rows, the costs and the upgrade steps kept (D047)."
  },
  {
    "id": "F5",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "The order edited the executor's standing-file rule (D041) and added a case beside the WO-276 criterion P4 case, and left WO-297-D010's follow-up on that case's guard and comment with no record, though the follow-up waited on the rule's next edit. The guard reads the sentences it read before. Left unchanged, since the test file is read by the code identity the complete run and the handoff's terminals ran at; D049 reopens WO-297-D010 (FUP-109228962d0537ba, open)."
  },
  {
    "id": "F6",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "Four changed passages of docs/KIT.md and docs/product/07-execution-guide.md ran to 206, 246, 360 and 377 words and set a rule beside its measurements, so that a reader could find neither quickly; the document check lists them for the stage at hand. Split by subject in this review with no sentence changed, the links regrouped under the paragraphs they support and the engineer edition's source lock reset (D050)."
  }
]

<!-- dotln-findings:end -->

The classes rest on these readings. F1 was in the verified subject and inside the verification's scope: the kit guide is a write-back surface of criterion 7, and VER-005 found its first half. F2 and F4 arose in preparing the release. F3 lies in the outside-write hook, which this order does not touch. F5 is `new-scope` because the guard's gap is `main`'s, and the follow-up procedure gives the listed rows to the final review and to no verification. F6 is `new-scope` because the execution guide gives the judgment of a changed standing passage to the final review. None is blocking: each lies outside the criteria and breaks no behavior `main` had. F1, F4 and F6 are fixed here and stay listed once.

## Instruments and limits

- **Probes.** Each ran alone under `node scripts/harness.mjs bounded`, and each exited 0: the five recorder cases named above; 51 cases of `scripts/test-harness.mjs` for criteria 1 to 3 and the repairs' judge cases; the two stopping-rule cases of the executor's supports; the rule table's check; and scripts of mine, kept in session scratch, that read the receipts and called the judge.
- **Checks.** `node scripts/harness.mjs check`, `node scripts/harness-context.mjs --check`, `npm run format:check`, `npm run plan -- check`, `npm run publication:check` and `npm run release -- check-surfaces --local` exited 0 at the integrated tree. The context check gives the executor 52,043 bytes, the verifier 42,790, the reviewer 46,341, release close 27,598 and the planner 35,699, each within its acceptance, and the router 20,443 within its ceiling of 21,220.
- **The first document gate.** It ran for 0 h 2 min and failed in its document check on two lines of D049 as the review first wrote it: a link to WO-297's decision by an anchor that does not exist, and an evidence sentence the check reads as attributed speech. Both are corrected, the check then passed alone, and the gate runs again on the final tree.
- **What was not run.** No session of the host, as the order requires. No complete gate, since the identity has a passing complete row. No review worker: the session launched none.
- **One refused write.** The outside-write hook refused a write into the scratchpad the host printed. The review did not retry it and used the DotLn session scratch (finding F3).
- **Terms screen.** `node scripts/terms.mjs branch` screened the 159 changed files, this report among them, and listed no line in refuse mode and none in context mode, so I read 0 lines.
- **The meter's one breach.** `npm run meta` reports one budget breach, and it is not this order's. `docs/planning/sequence.md` measures 18,330 bytes against its accepted 18,028 since the planning pass of 2026-12-06 added to it. That pass's document records the meter's breaches and leaves them to the next standard pass. This order does not change the file. [The pass on the meter](../../planning/passes/orders-end-on-what-the-tree-shows-2026-12-06.md#process-cost)
- **One machine.** The receipts, the transcripts they were checked against and the gate rows are one machine's and one host account's.

## Process cost

The entry reading is 378,838 tokens, taken with `node scripts/harness.mjs usage <session>` at 2026-12-06T20:10:58.037Z. The handoff reading is on the cost line above, from the same source and scope (`dispatch`), taken at 2026-12-06T21:41:59.496Z, before the last document gate, the result and the publication. The dispatch then stood at 1 h 32 min of its 8 h bound, with none of its three complete runs used. The session launched no worker.

Three choices set the cost, and each has an equivalent that was weighed.

- **The complete row was reused.** A fresh complete run took 0 h 57 min when last recorded. The identity says what was tested, and it did not change.
- **No series at `max` was recorded.** The kit guide gives such a series as 0 h 7 min to 0 h 13 min and about 820,000 to 1,050,000 tokens. The order gives a final review none, and what it showed would be a follow-up either way.
- **The documents were fixed here.** Returning the kit guide's sentence or the four long passages to repair would have cost a repair dispatch, a sixth verification and a second final review for edits that change no file the code identity reads. Narrowing the stopping-rule test's comment was not done here, for the opposite reason: it would have changed the code identity after the series and the complete run.

## Goal alignment

The order's aim is that an operator who writes to a working session is answered first and once, and that what recorded sessions did is reported to the owner without a count of them deciding the order. Three traps would have changed the outcome, and the review took none.

- **Judging on a count of runs.** The judge's summary of a series still words itself as criteria met or unmet. The review read the receipts row by row and reports the rows.
- **Letting a surface say what the title says.** The pull request's title and body and the notes' overview say that the runs are a report. The one surface the review cannot reach, the Release text, is boarded.
- **Fixing code after the series.** A source edit at final review would have released a tree that no recorded run and no complete run saw.

The NoOp, a pass with no edit, would have left the kit guide saying what the receipts contradict, notes that a release reader could not follow, four long passages that set a rule beside its measurements, and 17 rows untriaged. The outcome matches the aim within the limits above: the rule and the reminder are in every role and on the hook, the recorded rows are first where the owner reads them, and no session at `max` has yet run with the executor's stop sentence.
