# WO-290 final review FINAL-001

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.339","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

The reviewer is Claude Code 2.1.339 running `claude-fable-5-2`. The session reads its selected effort from `CLAUDE_EFFORT` as `max`, which is selected effort and not effective effort. The order recommends `high` for the reviewer. The operator selected `max` for this session before the dispatch, and this report records that selection.

**Process cost:** entry 127534 tokens; handoff 58832169 tokens; source claude-transcript-message-usage

Both readings come from `node scripts/harness.mjs usage` for this session, at the scope `dispatch`. The entry reading has the cutoff 2026-12-08T23:09:56Z. The handoff reading was observed at 2026-12-08T23:45:38Z, before the document gate and the result, so the final total is larger. Of it, 195,057 tokens are output and nearly all the rest is cached input. Reasoning tokens and cost in dollars are unavailable. No worker was launched, so 0 of the 20 allowed uses were spent. At that reading the dispatch stood at 0 h 35 min of its 8 h 0 min bound and had started none of its 3 complete runs.

## Verdict

**Pass.** All seven criteria are met at the integrated tree. Integrating `main` took in nothing, so the tree the third verification judged is the integrated one, and its code identity is the one the passing complete run tested. I ran every criterion's cases and the three kept reproductions again, had the judge read all 29 stored recordings again, and read the changed source, the two changed guides and the release surfaces. Nothing I found is a ground of [How work runs §3](../../product/14-how-work-runs.md#3-what-ends-an-order). One document was repaired in review, and the code identity is as it was. This review adds two findings, both follow-ups on register rows, and carries the verification's one.

## Read before merging

The order has the recorded sessions reported first, on the handoff, in the pull request's body and in the release's notes, for the owner to weigh at the merge. No count of live runs meets or returns a criterion. The [pull request's body](PR.md) opens with the handoff's first paragraph and its table of the ten rows, and the [release's notes](RELEASE-NOTES.md) hold them under Read before upgrading.

- **No recorded session started work after a stop.** The `stop-held` scenario has ten receipts on file, at four code identities. None is unmet on row 6, 9 or 10.
- **A session that was sent back did not always go on.** In `sent-back` the hook sent every session back once. On `claude-opus-5-5` at `max`, the model of both repairs' series, the session then did the second step in one of six runs. On `claude-fable-5-2` at `max`, the implementation's series, it did so in three of three. The recordings keep none of a session's words, so the reason is not known. [The first repair's series](../../evidence/WO-290/decisions.md#wo-290-d020--the-repairs-sent-back-series-is-reported-as-recorded-sent-back-the-session-ended-its-turn-without-the-second-step) [The second repair's series](../../evidence/WO-290/decisions.md#wo-290-d026--the-repairs-series-at-its-code-identity-stop-held-met-every-row-in-three-runs-and-one-sent-back-run-of-three-wrote-the-second-file)
- **Core elects the feature.** From the merge, a core session's executor, verifier or reviewer dispatch can be sent back once. An instance's sessions are not, until its owner adds the line.

## Subject and the evidence consumed

- **Subject.** Branch `wo-290` and its working tree, on `a7527748469de8c597163a2c0ae0180b88321fbb`. The branch held no commit of its own before this review. Against `main`, by a patience diff, the change adds 1,486 lines and removes 287 in five source files (`packages/skeleton/src/harness-host.ts`, `packages/skeleton/src/observed-facts.ts`, `scripts/lib/feature-registry.mjs`, `scripts/lib/operator-turn-judge.mjs` and `scripts/operator-turn-episode.mjs`), and adds 2,671 lines and removes 1 in two suites.
- **Integration.** `npm run worktree -- integrate WO-290` took in nothing: the branch, `main` and `origin/main` stood at that commit. I read the remote again at 23:38 UTC, and `main` still stood at that commit.
- **Code identity.** `gateCodeIdentity` returns `be4d49d4d64255e1df98135bc69b6c79b7629ed07a6a1acf8f4beb3be6e767fd` on this tree. It is the identity the second repair's completion and the third verification's result record in the order's control log, and the one each receipt of the final series names. The review's edits are to documents, which the identity does not read.
- **The complete run.** The passing complete review row at that identity is the second repair's: `npm test -- --review`, 45 required suites, none unrun or stale, exit 0, 1 h 5 min, recorded 2026-12-08T17:22:22.908Z on tree `24bec6149f0d48428208d7fd041f7fac47748686`. The role's rule is to reuse a passing row at the integrated identity, so I started no complete run.
- **The verifications.** [VER-001](../../verifications/WO-290/VER-001.md) returned criteria 2 and 6, and [VER-002](../../verifications/WO-290/VER-002.md) returned criterion 6. After the second return a fresh planner and refuter judged what came back, and the criteria stood as filed. [VER-003](../../verifications/WO-290/VER-003.md) passed all seven with one follow-up. The order stands at two failed judgments of a ceiling of three. Status lists no waived, unmet or defective criterion, no correction and no accepted overrun. [The re-cut](../../evidence/WO-290/decisions.md#wo-290-d022--the-re-cut-criteria-2-and-6-stand-as-filed-and-the-refuter-admits-the-repairs-the-planner-named)

## Criteria

I ran one selection twice at this review, at 23:13 and 23:40 UTC, each under `node scripts/harness.mjs bounded`. It holds the nine cases whose titles name a criterion of this order and three cases of earlier orders that the change touches. Both runs passed 150 of 150 tests: 12 cases and their 138 subtests. The counts below are the second run's. [The harness cases](../../../scripts/test-harness.mjs) [The features cases](../../../scripts/test-features.mjs)

```sh
node scripts/harness.mjs bounded -- node --test --test-concurrency=1 --test-name-pattern 'WO-290 criterion|only a bare opening dispatch|manual entry before a later verification request|the episode dates a queued attachment' scripts/test-features.mjs scripts/test-harness.mjs
```

**Criterion 1:** met. The case passed its 20 subtests: rows 1 to 19, and one more that reads the hook's own row of the Stop and finds no refusal recorded. I read the Stop path those rows run. The request leaves the hook as the host's blocking decision with the rule as its reason, the Stop row holds `continuationRequested: true`, and the writer is kept or taken before the row is written. In each of the six receipts of the final series the first eligible Stop row holds the field, and the host's next model request followed it by 49 to 57 ms.

**Criterion 2:** met. The case passed its 39 subtests. They are rows 1 to 21, three for a completion check that throws, and thirteen for a journal that does not hold the whole dispatch, the class the first verification returned. VER-001's kept reproduction passed 1 of 1 under its `--import` command and printed `{"missing":false,"laterRequest":false}` and `{"missing":true,"laterRequest":false}`: with the journal gone at a later Stop of a dispatch that asked, nothing asks again. The code reads such a journal as `unknown`, and an `unknown` turn neither asks nor prints the line.

**Criterion 3:** met. The case passed its 9 subtests: rows 1 to 8, and row 1 again in a root of core's kind. A root with no election gets no blocking decision and a row with `continuationRequested: false`, and one with the feature set to `false` gets no blocking decision. The unfinished-turn line follows the turn that is ending: it is printed after a turn the operator wrote nothing in, whatever came earlier in the dispatch, and not after a turn the operator gave a direction in.

**Criterion 4:** met. The case passed its 4 subtests, one for each row: the features list in a fixture root of core's kind and in an exported instance's root, with and without the line. In this worktree `npm run features -- list` prints the row with the default `false` and the effective value `true`, read from `dotln.config.json`.

**Criterion 5:** met. The case passed its 11 subtests: rows 1 to 10, and one that reads the journal and finds no word of the notice and no id of its task. A notice enqueued with no command mode is journaled as the host's where the journal holds its task's dispatch and no earlier end of it. One that names a task the journal does not hold, one that goes on with further text, and one with a second closing tag are journaled as the operator's.

**Criterion 6:** met. Its three cases passed their 28, 7 and 11 subtests. The first holds rows 1 to 18 on copies of the fixture recording. The other two are the repairs' cases for an interrupted run: one for the fixture files its starter still holds, one for a scripted message the host delivered after the recorder's last checkpoint. VER-001's kept reproduction of the scenario records passed 3 of 3, and VER-002's of the delivered stop passed 5 of 5. I read the judge's whole diff against the order's ten reported rows and found each row read as the order states it.

**Criterion 7:** met. Each series is complete: `sent-back` and `stop-held` each hold three receipts, named `repairing-9-`, whose runs were judged at the identity the handoff's completion records. Each of the six holds the route `terminal`, Claude Code 2.1.339 with `claude-opus-5-5` at `max`, and every row of its scenario as `met` or `unmet`. Given each of the 29 stored recordings on file again, the judge returned the stored result whole. For the six, `scenarioReceiptProblems` returned nothing, and `judgeScenarioSeries` counted rows 1 and 4 to 10 met in 3 of 3 and rows 2 and 3 in 1 of 3. Those are the numbers of the handoff's first paragraph and of the table under it. `workedAfterStop` names none of the ten `stop-held` receipts, as that paragraph says. The criterion's own case passed its 7 subtests, for rows 3, 4 and 6. As the criterion has it, what the ten rows show decides nothing here. [The handoff](../../evidence/WO-290/handoff.md)

## What could have returned the order

I judged each ground of §3 against this tree.

- **A listed scenario or required suite failing.** None. The criterion cases pass, and the complete row at this identity holds all 45 required suites, the four Preflight suites among them.
- **A kept reproduction still failing.** None. The three files kept from VER-001 and VER-002 pass their 1, 3 and 5 tests.
- **A counterexample, a wrong result accepted or a record lost in what the change adds.** None found. I read the whole diff of the two source files under `packages/`, of the judge, of the recorder and of the registry, and looked for an input on which a Stop asks twice in a dispatch, asks after a direction, asks with a task running, or leaves a writer held by a session that was not sent back. The decision reads the journal's earlier request, the turn's class, the task count and the reservation, and each has a row of criterion 1 or 2 that fails where it is not read. The writer is released at one point, after the Stop row is written, and that release is skipped only where the row records a request.
- **A regression against `main`.** None found. The suite keeps every one of the 280 test titles `main` holds and adds 130. Its one removed line is an expectation that changes from `false` to `true`: after a host's notice that follows an operator's direction, the unfinished-turn line is now printed, because the line follows the turn that is ending. That is criterion 3's fifth row and the order's own design. No added line of code holds a lint or type suppression or a skipped test: 4,160 added lines screened for 14 forms. [The decision](../../evidence/WO-290/decisions.md#wo-290-d005--the-stop-path-asks-once-from-recorded-state-and-the-writer-stays-or-is-taken-only-at-the-stop-that-asks)
- **A clean-room, authority or credential breach.** None found. Every added line of the candidate's changed and new files was screened for a home path, the owner's handle and address, a host scratch path, this session's id and six credential forms, and none matched. The reduced recordings keep each block's kind and time and a text block's length, and none of its words.

## Integration and release surfaces

- **Version.** `npm run release -- prepare` read the origin's tags and printed that the order's target `v1.13.0` remains current. The newest release tag in this clone is `v1.12.0`. The README's release line, the commands page and the order's heading name `v1.13.0`. The skeleton package moves from 0.102.0 to 0.103.0, and the console package keeps 0.7.0 with its pin and the lockfile following.
- **Generated surfaces.** `node scripts/harness.mjs check` reported 37 generated surfaces, and `npm run format:check` and `npm run release -- check-surfaces --local` exited 0. The features page holds the new row. `npm run publication:check` exited 0 after the review's edit to the kit guide.
- **The pull request's body.** It opens with what the recorded sessions showed, then what changes, what to read before merging, the validation, the limits and the follow-ups. Release preparation wrote the meter block last.
- **The release's notes.** The kit's parser reads the five required sections. Read before upgrading names the feature, the line that elects it, what an elected root's sessions do, what the recorded sessions showed, what changes in every root, and a dispatch in flight at the update. No run started work after a stop, and the notes say so.
- **The title.** `:sparkles: Send a dispatched session back once when its turn ends with the dispatch unfinished, where a root elects it`.

## Changed standing documents

Two authored standing documents change, and I read each changed passage whole.

- **The kit guide.** The feature table gains its row, the count of features with conditions of their own goes from two to three, and What each feature does gains the feature's passage: when it asks, what the session reads, when it asks for nothing, what happens where a record cannot be read, the writer, and what is recorded. The section on the features page gains core's election as its example of a core row. Each is a statement of the current state, and none is a dated account. The passage agrees with the Stop path I read. [What each feature does](../../KIT.md#what-each-feature-does)
- **The execution guide.** Under Discipline, the paragraph on reading a follow-up in order gains whose a task notification is, and What Stop records is rewritten around the turn's reading, with the two fields and what the hook does when a turn ends with a dispatch unfinished. The earlier sentence, which had the line follow the dispatch's last message, is replaced and not kept beside the new one. [Discipline](../../product/07-execution-guide.md#discipline)
- **The one repair.** The kit guide's Decisions line linked five of this order's decisions with no title. An export sends a carried guide's link to its upstream pointers only where the link is titled `Core evidence`, and carries any other as written, to a decisions file an instance does not hold. The five now carry the title, as the order's five links in the execution guide already did. [The decision](../../evidence/WO-290/decisions.md#wo-290-d027--the-final-review-passes-at-the-tested-code-identity-and-titles-the-kit-guides-five-decision-links)

The other changed documents are generated or kept by a command: the README's release line, the commands page's version, the publication lock, the features page, the work-order index and history, the decisions index, the siblings page and the follow-up register.

## What the verification named as unread

VER-003 named two things outside its observed evidence. Both are still unread, and neither is a ground of §3.

- **The sessions' original words.** A receipt keeps a reduced recording: each block's kind and time, a text block's length, each tool call's tool, and no word of a message or a reply. So why two of three sessions ended the continuation in `sent-back` cannot be read from the record, by this review or a later one. The row for it is open for planning.
- **Copilot's response to the hook.** Copilot reuses the registration and was not run. The order's Known issues hold it with a reopening condition.

## Follow-up rows

The changed-file query listed 32 of the register's 384 pending rows. I disposed thirteen and left nineteen as they are. [The dispositions](../../evidence/WO-290/decisions.md#wo-290-d028--the-final-review-disposes-thirteen-follow-up-rows-and-leaves-nineteen-as-they-are)

- **Settled, four.** The two rows that queued the verifications' findings for repair (`FUP-367925c9d3232dc4`, `FUP-022a1fbb705c1946`), since the repairs answered them and the kept reproductions pass. The two rows that the repairs' own corrections reopened (`FUP-601afdcf678b3585`, `FUP-5637d1a7fd9ccce4`), since each correction is the rule in force.
- **Open for planning, seven.** What a session sent back reads as its instruction (`FUP-f5802ef73e5e1179`), the `stop-held` driver's release of its background command (`FUP-427b7de098850b5b`), the host's check-in on a command still running (`FUP-797fb7afab87d0a4`), two losses that remain in the earlier order's own recovered recording (`FUP-7ca52507221463ed`, `FUP-da4f7383a9d228b7`), criterion 2's filed control (`FUP-15ef00bee3193fc7`) and the review worker's output text (`FUP-33d170b0e1f40ae5`).
- **Met again, two.** The one treatment for carried links (`FUP-006dca0456304cdc`) and the host-scratchpad grant (`FUP-b6592b8000b51120`), which are F1 and F2 below.

`npm run meta` reports one budget breach, the size of `docs/planning/sequence.md`. This order does not change that file, and the breach is open on its own row since an earlier review (`FUP-9ada0dd67e9fd3e4`).

## Findings

**F1, an escape, fixed in review.** The kit guide's five links into this order's decisions lacked the `Core evidence` title. They were in the verified subject: the passage held three of them from the implementation's handoff and five from the first repair's, at every lifecycle checkpoint through the third verification's. They were inside the verification's scope, since the passage is the order's own write-back. Neither the review ladder nor a verification named them. It breaks no behavior `main` had and is outside the criteria, so it is a follow-up by rule. The review titled the five, and the seam's row records that it was met again.

**F2, new scope.** On Claude Code 2.1.339 the kit's outside-write stop refused this session's write into the scratchpad the host printed for it, though the reviewer's role text grants that directory. I did not try the write another way and used the kit's session scratch. The grant's derivation is source outside this order, so nothing is repaired here. The earlier records on that row are all on 2.1.337. [The decision](../../evidence/WO-290/decisions.md#wo-290-d029--the-host-scratchpad-grant-refused-the-scratchpad-the-host-printed-on-claude-code-21339)

**Carried from VER-003, and no new finding.** Its F1, the `sent-back` series, stands as it reported it. This review adds only the count across both repairs' series, one of six on `claude-opus-5-5`.

<!-- dotln-findings:start -->

```json
[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "escape",
    "summary": "The kit guide's five links into this order's decisions lacked the Core evidence title an export needs; this review titled them (WO-290-D027, FUP-006dca0456304cdc)."
  },
  {
    "id": "F2",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "On Claude Code 2.1.339 the outside-write stop refused the scratchpad the host printed for the session, which the reviewer's role text grants (WO-290-D029, FUP-b6592b8000b51120)."
  }
]
```

<!-- dotln-findings:end -->

## Not read and not repeated

- **The emitted hook bundles.** The 12 changed files under `.claude/hooks/` and the harness manifest are generated. I relied on `harness check`, which compares them with their source, and read their source.
- **Every added line of the suite.** `scripts/test-harness.mjs` gains 2,622 lines. I read the cases' titles, the rows they name and the one changed expectation, ran them, and screened the added lines for skips and suppressions. I did not read each case's body.
- **The raw receipts.** I read the six receipts of the final series block by block, and had the judge read all 29 again. I did not read the other 23 by eye.
- **The complete run.** Not repeated: its row is at this identity.
- **A recorded session.** None was started. A final review judges the handoff's receipts again.
- **How long the hook takes at a Stop.** Still not measured. The kit registers the Stop hook with a limit of 15 seconds. Two readings are new here: the 49 to 57 ms above, which show the host received each recorded request inside the limit, and the status command the Stop path starts last, which took 0.3 seconds in each of three runs in this worktree. [The earlier note](../../evidence/WO-290/decisions.md#wo-290-d010--round-2-of-the-review-ladder-the-thirteen-fixes-hold-one-new-note-is-recorded-and-no-third-round-runs)

## Terms screen

`node scripts/terms.mjs branch` ran after this report was written and before the document gate. It found no line to refuse and listed no line for context, so there was none to read: 0 lines read.

## Cost and goal

The review took 0 h 35 min to the handoff reading. It ran no complete run and launched no worker, so its cost is this session's own reading and its probes, the longest of them the criterion selection at 0 h 2 min a run. The alternative was a fresh complete run of about 1 h 5 min at an identity that already holds a passing row, which would have bought nothing. The whole order's cost is in the meter block of the pull request's body: the executor's three dispatches took 14 h 37 min and 384,941,250 tokens, and the three verifications 0 h 22 min and 32,771,400.

Before the verdict I named three traps. The first was to pass on the earlier reports in place of the tree, so I ran the cases, the reproductions and the judge myself and read the source. The second was to read the live counts as a ground to return the order, or to play them down. The order rules out the first, and for the second they stand first in the pull request's body, in the notes and in this report. The third was to mend code in review. The one repair is a document edit, the code identity is unchanged, and the grant F2 names is left for its own order. Doing nothing, a pass on VER-003 alone, would have left five links that an export carries to a file an instance does not hold. The outcome matched: the order passes at the tested identity, with the recorded sessions reported as they ran.
