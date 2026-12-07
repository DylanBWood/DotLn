# WO-319 final review FINAL-001

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.337","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

The reviewer is Claude Code 2.1.337 running `claude-fable-5-2`. The session reads its selected effort from `CLAUDE_EFFORT` as `max`, which is selected effort, not effective effort. The order recommends `high` for the reviewer. The operator selected `max` for this session, and this report records that selection.

**Process cost:** entry 120376 tokens; handoff 66929219 tokens; source claude-transcript-message-usage

Both readings come from `node scripts/harness.mjs usage` for this session, with scope `dispatch`. The entry reading has cutoff 2026-12-07T14:08:29.656Z. The handoff reading was observed at 2026-12-07T15:07:04.371Z, before the last document gate and the result, so the final total is larger. Most of it is cached input. Cost in dollars is unavailable. No worker was launched, so 0 of the 20 allowed uses were spent. At that reading the dispatch stood at 0 h 59 min of its 8 h 0 min bound.

## Verdict

**Pass.** All six criteria are met at the integrated tree, each by my own run of its named cases. Integrating `main` took in nothing. The release surfaces agree with the staged v1.12.0. Each of the four areas the verification named as unread was read, or its limit is stated below. No finding meets a ground of [How work runs §3](../../product/14-how-work-runs.md#3-what-ends-an-order). Two follow-ups are new and boarded. For a registered target's order the two printed worker commands omit the target (F1 below). Two of the three ways the binding reads a release label are run by no kept case (F2 below). The verification's follow-up stands as it was boarded.

## Subject and the evidence consumed

- **Checkout.** The order's worktree on branch `wo-319`. Its `HEAD` is the base `e676b0456bad63ae0785939bd9c7b345720ab122` with no commit beyond it.
- **Integration.** `npm run worktree -- integrate WO-319` took in nothing, because the base is `main` and origin's `main`. It took in no commit and recorded no decision. I read origin's `main` again before the document gate, and it had not moved.
- **Code identity.** `1cf0d8ee833d3b6818d11e054110a17208b9832ceb36abe08bc72c1599ad0780`, computed with the subject's own `gateCodeIdentity` at entry and again after the last edit of this review. It is the identity VER-001 judged. This review edited documents and records only.
- **Complete review row.** Consumed and not rerun. The passing row recorded 2026-12-07T06:01:35Z at this identity covers all 45 required suites and took 0 h 19 min. The closeout selection for this dispatch names `npm run test:docs` alone.
- **Formatting.** `npm run format:check` under the bounded wrapper reported that all matched files use Prettier style. `npm run format` changed no file, and `git diff --check HEAD` exited 0.
- **Release surfaces.** `node scripts/release.mjs check-surfaces --local` reported PASS for every check. `npm run release -- prepare`, which observes origin's tags, reported that the target v1.12.0 remains current.
- **Document row.** My own `npm run test:docs`, run once after the last document edit.

## Criteria

Each criterion's named cases ran alone under `node scripts/harness.mjs bounded -- node --test --test-name-pattern "WO-319 criterion N" scripts/test-judgments.mjs`. Criterion 6's root rows ran under the same wrapper against `packages/skeleton/dist/test/executor-supports.test.js`. Every run exited 0, 41 subtests and cases in all. The fixture probes and planted faults cited here are described under the unread areas.

**Criterion 1:** met. All ten subtests passed, one for each row: `missing rounds`, `advisory`, `all stand`, `first failure`, `returned key`, `unbound replacement`, `waived returned key`, `early rounds`, `another order` and `latest pair`. Three faults planted in the handoff's check each failed rows of this criterion. On the target fixture a real `repair-complete` after a real second failure exited 1 with no rounds on file, naming the open items `FINAL-001:F1` and `VER-002:F1` and the planner's command. It recorded once a planner round and an admitting refuter round were on file.

**Criterion 2:** met. All four rows passed: the first failed report, the second failed report, the planner's flag and the refuter's flag. On the target fixture the first failure was a final review and the second a verification, and the real `fix` briefing named `records/final-reviews/WO-999/FINAL-001.md`, `records/verifications/WO-999/VER-002.md`, `--recut` and `--recheck <planner-report>`.

**Criterion 3:** met. All four subtests passed: `both reports and a finding`, `a new criterion`, `legacy first report` and `refuter request binds the accepted planner digest`. On the target fixture the real `--recut` request assigned one key to each report's blocking finding, and the real `--recheck` request named the planner round's request and accepted digest as its prior round.

**Criterion 4:** met. All eleven subtests passed: `admitted replacement` and the ten refusals `another span`, `one changed replacement byte`, `different filed revision`, `omitted finding`, `unreturned criterion`, `refuter returns the observable`, `absent owner's passage`, `different planner digest`, `rounds too early` and `another order`. With the byte comparison disabled in a scratch copy, `another span` and `one changed replacement byte` failed. In my own compositions a release label re-timed by an integration decision bound, a label staged under a release decision of the older form bound, and an authored label and a superseded one were each refused at line 1.

**Criterion 5:** met. Both cases passed: the status line that names the refuter round, the retired evidence and the withdrawal command, and the control over a persisted amendment. With the handoff's open-item check emptied in a scratch copy, the first case failed where it expects the handoff to refuse after a withdrawal.

**Criterion 6:** met. The nine root rows passed against the built test file, and the briefing row passed in `scripts/test-judgments.mjs`. `cmp` shows the two hosts' roots are byte-identical. The verifier's root is 34,739 bytes (34,847 at the base) and the reviewer's is 39,120 (38,398). With the 7,943-byte `CLAUDE.md` their cold starts are 42,682 and 47,063 bytes, under the latest accepted ceilings of 42,811 and 50,086 in `docs/control/budgets.json`. The order's carried-in reopen condition for the reviewer's root therefore does not apply. This review ran under the reviewer's new instructions.

## Integration and release surfaces

**Integration.** There was nothing to reconcile. Origin holds no v1.12 tag, so no version collision arose and the staged label did not move.

**Versions.** The README and the operator guide claim v1.12.0 and the order's heading carries it ([WO-319-D005](../../evidence/WO-319/decisions.md#wo-319-d005--assign-application-target-v1120)). The skeleton package goes from 0.101.0 to 0.102.0 because its source changed. The console package keeps 0.7.0 with its source unchanged, its pin follows the skeleton, and the lockfile agrees ([WO-319-D006](../../evidence/WO-319/decisions.md#wo-319-d006--stage-the-component-release-and-measure-the-installed-roots)). The release history gains v1.11.0 with object `548f8ff5723fca2f430e425c5625bfce4d9a2cfb`, which is the annotated tag whose commit is this branch's base.

**Emitted surfaces.** The hooks and the harness manifest differ from the base only in the runtime snapshot they name and its hashes. The four installed role roots are the emit of `packages/skeleton/src/loadouts/contributor.ts`.

**Carried records.** Two sibling receipts, for core commits `68f9a62666c5` and `e676b0456bad`, and the registry lines that name them came in with `worktree start` from `main`'s pending lane, as product 07 describes for a published sibling. They belong to this change by design.

**Standing documents.** I judged the diff of each changed standing document. Each is a replacement in place, none adds a dated account under a standing heading, and I could follow each changed passage. The README and `docs/OPERATOR.md` change the version claim. `docs/KIT.md` gains the `--recut` row, the carried How work runs page and one section on reconsidering the evidence after two failed judgments. The stops table in `docs/control/FEATURES.md` rewords the `judgment-bound` row. `docs/work-orders/TEMPLATE.md` points at §3 where it asked each design to carry the grounds as a block. Product 07 replaces the interim sentence in its screens before filing, adds the second-failure passage, the first duty's clause and the re-verification sentence, and extends the worker command's synopsis. How work runs replaces its interim paragraph with the mechanism as built. The decisions index, the follow-up register, the order index and history, the control projection, the publication source lock and the sibling registry are generated and changed through their commands.

**Write-backs.** Each item of the order's write-back duty is present: the four product 07 changes, the kit guide's account, the template's pointer, WO-296 recorded as superseded by this order in the history, and the three statements the release's Read before upgrading owes.

**Size.** The order forecast about 135 net lines. The 18 changed implementation files gain 1,332 lines and lose 103, and 1,089 of the added lines are in `scripts/lib/recut-rounds.mjs`, `scripts/lib/recut.mjs`, `scripts/lib/plan-receipts.mjs`, `scripts/lib/review-worker.mjs` and `scripts/lib/plan-subject.mjs`. The handoff attributes part of the difference to what three rounds of independent review asked for on inputs the kit's own writers produce ([WO-319-D008](../../evidence/WO-319/decisions.md#wo-319-d008--judge-the-first-independent-reviews), [WO-319-D010](../../evidence/WO-319/decisions.md#wo-319-d010--preserve-worker-amendments-across-publication-integration-and-withdrawal), [WO-319-D011](../../evidence/WO-319/decisions.md#wo-319-d011--require-a-release-edit-and-retain-corrected-checkpoint-provenance)). A forecast is no criterion and its overrun is no ground of §3. The pull-request body states the figures.

**Process health.** `npm run meta` reports one budget breach: `docs/planning/sequence.md` is 18,330 bytes against a limit of 8,192. The file is byte-identical to the base, and its reconciliation is already boarded for planning ([WO-117-D013](../../evidence/WO-117/decisions.md#wo-117-d013)). This order neither causes it nor changes it.

## What the verification named as unread

### A registered target's order

I ran the kit's target-worktree fixture (`scripts/lib/target-worktree-fixture.mjs`) with the real commands: a failed final review, its repair, a failed verification, then `fix`. Status counted two failed judgments against a ceiling of three at level `refuse`.

The briefing named both reports and printed the two worker commands in the form a target worktree runs. Neither names the target. Prepared as printed, the planner's request pinned the launchpad order worktree's tree and its brief named no target. With `--target target` added it pinned the target branch and its brief said so. Both assigned the same two keys.

I then recorded a planner round and a refuter round through the kit's stand-in worker transport, once with the commands as printed and once with the flag added, and handed the repair in. Both pairs recorded. The rounds filed as printed name the launchpad order worktree's tree and no target, and those filed with the flag name the target, its base commit and its branch's tree. `repair-complete` recorded after each pair and the order moved to `ready-to-verify`.

No ground of §3 is met. No listed scenario names a target's order, and every listed scenario passes. Nothing regresses: `main` asked nothing at this handoff. On this supported input no stated invariant has a counterexample, no wrong result was accepted and no record was lost or misfiled: the order's Design gives the two commands with only the order filled in, the request binds the filed order, both reports and every returned key, and each round states the tree it read. What the workers lack as printed is the target's change, which bears on how well they can judge and not on what the program accepts. It is finding F1, a follow-up, recorded with the observed commands in [WO-319-D018](../../evidence/WO-319/decisions.md#wo-319-d018--board-the-target-missing-from-a-target-orders-re-cut-commands).

I did not change the commands in this review. The change would touch the briefing, the handoff's refusal and a new fixture case. That is more than one bounded edit, and it would put unreviewed source into a release whose complete run stands at the present identity.

### An integration that re-times the release label, then a binding

On the judgment suite's own fixture I staged v1.1.0 with the real `release prepare --local`, moved the heading to v1.2.0 and recorded an integration decision in the integration writer's form with that release target. `amend-order --recut` bound with a row of schema version 5, `plan -- check` passed and `repair-complete` recorded. With an integration decision whose release target is null and an authored heading of v9.9.9, the command refused with an unadmitted order change at line 1, and bound once the heading was restored. After the re-time, the superseded v1.1.0 label was refused at line 1 as well.

A release decision recorded before this release has no target field, and the binding then reads the label from the order's retained checkpoints. I removed the field from the real release decision before either failure. The staged v1.1.0 still bound, the planning check and the handoff passed, and an authored v9.9.9 was still refused at line 1.

The limit is that I wrote the integration decisions by hand in the writer's form and did not run `worktree integrate` inside this composition, and that I did not run an older integration decision, which lacks the field and names its preservation checkpoint. The writer's own recording of the target is kept in `scripts/test-worktree-integration.mjs` (a re-timed integration records its target, and an unchanged release records null), and the executor's real integration run is recorded in WO-319-D010 and WO-319-D011.

The reading held on all five inputs. What the suites keep is narrower: one label case in the judgment suite, with a release decision that carries the field. The binding's reading of an integration decision and of a decision without the field is run by no kept case, although two review rounds found defects there during execution. That is finding F2, a follow-up, recorded with the five cases in [WO-319-D019](../../evidence/WO-319/decisions.md#wo-319-d019--board-the-release-label-paths-of-the-binding-that-no-kept-case-reads). I did not add the cases here: a test file is part of the code identity, so the edit would owe a fresh complete run for no change in behavior.

### The recorded episodes

I read the live two-worker episode's record ([worker-episode.json](../../evidence/WO-319/worker-episode.json)) and did not repeat it. It is evidence and no criterion, and a repeat would spend two worker uses to observe one model's answer once more.

I did repeat the sensitivity of the kept cases at this tree, with five faults of my own in a scratch copy of the scripts. The unchanged copy passed every selected case, 26 tests for criteria 1, 4 and 5 with the staged-title case and the legacy-list case run alone, and each fault failed the cases that observe it:

| Fault planted in the scratch copy | Failing output |
| --- | --- |
| The handoff treats no returned item as open | `✖ returned key`, `✖ unbound replacement`, and the criterion 5 status case |
| The amendment compares no replacement bytes | `✖ another span`, `✖ one changed replacement byte`, `✖ WO-319 staged release title still binds only admitted bytes` |
| Every planner answer counts as admitted | `✖ returned key`, `✖ refuter returns the observable` |
| A round counts whenever it was recorded | `✖ early rounds`, `✖ rounds too early` |
| An answer counts although the refuter did not admit its report's legacy list | `✖ WO-319 the refuter judges a legacy list and a later public pair can replace it` |

These are not the executor's ten faults ([WO-319-D007](../../evidence/WO-319/decisions.md#wo-319-d007--run-the-planted-faults-against-the-named-observations)), which I did not rerun.

### The complete gate

Not rerun. The passing complete review row stands at the code identity this review ends on, and an edit to documents alone owes the document gate and no complete run.

## Findings

F1 is new. For a registered target's order the second-failure briefing and the handoff's refusal print the planner's and the refuter's commands without `--target`. Its class is `escape`: the defect is present in the verified subject, whose code identity has not changed, and a first verification's instructed scope is the whole change. VER-001 named the area as unread, which is how this review came to read it. Its route is follow-up for the reasons given above, and its follow-up is `FUP-a21e36d2a7cb3284` in the register. That row holds two revisions, because the decision gained the recorded rounds after the register's first sync in this review.

F2 is new. No kept case runs the binding's reading of a release label from an integration decision or from a release decision without the target field. Its class is `escape` on the same basis: the gap is in the verified subject's kept cases, inside the whole-change scope, and VER-001 named the sequence as run by no kept test. Its route is follow-up, because the reading held on every input I ran and a missing kept case meets no ground. Its follow-up is `FUP-8a11e83cb76ddb10` in the register.

VER-001's F1 stands as boarded and is not counted again here. Product 07 §Verification review and attack still states the older two-ground blocking rule in three passages beside the five grounds ([WO-319-D017](../../evidence/WO-319/decisions.md#wo-319-d017--board-product-07s-older-blocking-rule-beside-the-cited-grounds), `FUP-30afddfac1ca6acb`). I read the three passages and confirm it. I did not reconcile them here, because the same rule is also in the role source and in the form of a blocking finding's basis, so it is no adjacent cleanup. Under either rule this review's outcome is the same.

<!-- dotln-findings:start -->
[
  {"id": "F1", "route": "follow-up", "class": "escape", "summary": "For a registered target's order the second-failure briefing and the handoff's refusal print the planner and refuter commands without --target, so the workers are given the launchpad's records and not the target's change (WO-319-D018)."},
  {"id": "F2", "route": "follow-up", "class": "escape", "summary": "No kept case runs the binding's reading of a release label from an integration decision or from a release decision without the target field; the reading held on the five inputs the review ran (WO-319-D019)."}
]
<!-- dotln-findings:end -->

## Not read and not repeated

- The live two-worker episode, as above. No worker was launched in this review.
- `worktree integrate` inside the re-time composition, and an older integration decision without the target field, as above.
- The amendment command on a target order. The target fixture's order declares no numbered criterion, so no replacement could be proposed for one. The handoff was run for a target order, with pairs recorded both ways.
- A live worker on either host for a target order. The rounds were answered by the kit's stand-in transport.
- The verification's own probes and the executor's ten planted faults. My probes read other inputs.
- The complete review run, as above.

## Cost and goal

The review reused the complete row instead of spending another 0 h 19 min on a tree whose code had not changed. Its own runs were the criterion cases, the fixture probes on a target order and on the release label, and the planted-fault runs. The planted-fault runs took about 0 h 10 min in the background, and each of the others finished within a few minutes. Launching two live workers would have added an observation of one model's answer at the price of two worker uses, and I judged the recorded episode enough.

The aim was to judge the integration, the release surfaces and the unread areas against the original order, and the outcome matches it. Two pulls ran against that aim. One was to mend the target commands here and present a clean report, which would have traded an honest follow-up for unreviewed source. The other was to return the order on a finding that meets no ground, which is the outcome this order exists to stop. The review did neither.

The branch vocabulary screen, `node scripts/terms.mjs branch`, screened 86 changed files and listed 0 lines to refuse and 0 context lines, so there was no line to read.
