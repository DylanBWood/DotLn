# WO-301 final review: FINAL-001

**Verdict: pass.** [WO-301](../../work-orders/WO-301-a-handoff-and-a-judgment-are-records-the-command-validates-phaseresult-v1.md) is accepted for v1.14.0. Each of its eight criteria is met on this review's own evidence, at the code identity the second verification judged. The record of this judgment is [FINAL-001.json](FINAL-001.json), beside this report. The record is what the completion command validates; this report is for people.

- **Dispatched:** 2026-12-12 at 23:08 UTC.
- **Subject:** tree `c63f88828a6705a8c750edc2fdbfdc1fe485c17d`, code identity `79a2c3c98dc97f22176e7f272dba1185d082246059d26cc545800f8a39e57262`, over `ef8665384` (`main`, `origin/main` and the tag v1.13.2). The tree leaves out the order's own evidence, verification and final-review directories.
- **Actor:** Claude Code 2.1.346, model `claude-fable-5-2`, effort `max`. The effort is the one the host selected for the session, read from `CLAUDE_EFFORT`, and is not a reading of effective effort. The order recommends `high` for its reviewer, and the operator set `max` for this session.
- **Workers:** none launched, 0 of 20.

## What is being released

An executor's handoff, a verification and a final review each end with one JSON record, `PhaseResult` v1, which the completion command validates whole and binds into its event by path and SHA-256. The Markdown report stays for people, and no command reads a line of it. The readers of the old line forms are deleted. One stop is new, `finding-ground`. At the operator's request during the repair, the kit's `astra` model now names `gpt-6.3-astra`. [PR.md](PR.md) and [RELEASE-NOTES.md](RELEASE-NOTES.md) say this for their readers.

## Integration

`npm run worktree -- integrate WO-301` printed that the integration took in nothing, because the worktree is not behind `main`. `HEAD`, `main` and `origin/main` are all `ef8665384`, the commit the order started from. The branch held no commit of its own before this review. The code this review judged is therefore the code [VER-002](../../verifications/WO-301/VER-002.md) judged, and the passing complete run recorded on 2026-12-12 at 21:41 UTC, which took 1 h 16 min, stands at this code identity. This review started no complete run.

## Criterion judgments

Every row below was run by this review at the reviewed code identity, before its own edits to documents. `node docs/evidence/WO-301/controls-probe.mjs controls --candidate` ran each of the 52 acceptance rows alone under the bounded wrapper between 23:15 and 23:17 UTC, and all 52 passed. `node docs/evidence/WO-301/controls-probe.mjs faults docs/evidence/WO-301/faults-candidate.json` then planted seven faults, one at a time, in a disposable copy: the 18 rows the faults aim at pass without the fault and fail with it. The rows of criterion 8 that read the emitted roots ran against the skeleton's build of 2026-12-12, which no skeleton source postdates.

1. **A verification is judged on its record and not on its report: met.** Its 8 rows pass. Three faults break their rows: a returned field written without its report (row 4), a retry that appends again (row 6) and returned findings that carry no id (row 8). The verifier's kept probe P5c shows the retry rule from outside the suite: a repeat with a changed report is adopted and appends nothing, and a repeat whose record differs by whitespace is refused, naming the accepted digest.
2. **Each fault of a record is refused by name: met.** Its 11 rows pass, and a validator that admits every record fails all 11. This is the criterion the first verification failed. The kept reproduction, `docs/evidence/WO-301/VER-001-cost.zsh`, passes its four cases: a missing cause, a two-code array and a one-element array are each refused, naming `cost`, with no event appended, and the string `no-session` records. Rows 8 and 8b pass alone. Probes P1 to P3 refuse an array cause at the two handoff completions and at a final review's result. P4 refuses seven more causes at a verification's result, four that are not strings and three strings that are not a listed code, none with a stack trace.
3. **A blocking finding without its ground refuses in core and advises in an instance: met.** Its 4 rows pass, and a stop that refuses at every level fails row 4. `npm run features -- list` prints the row `finding-ground`, class `record`, at `refuse`, owned by the kit.
4. **A dispatch allocated before the update asks for its record: met.** Its row passes: the completion is refused, naming `VER-001.json`. Probes P5a and P5b show the two refusals for a record that cannot be parsed and for one that is not an object.
5. **Each handoff has its own record, and an earlier one survives a repair: met.** Its 8 rows pass, and one path for every handoff fails rows 3 and 6. This order's own two handoffs show the same thing: `handoff-1.json` and `handoff-2.json` both stand in the evidence directory, and each still hashes to the `resultHash` of its event.
6. **A final review counts its findings from its record: met.** Its 2 rows pass. This review's own record is a live case: the completion command validates `FINAL-001.json`, with its one finding, before it records the pass.
7. **The drive, `meta --check` and target filing read the record: met.** Its 7 rows pass, and a route that reads the record without checking its digest fails row 3. I read the three readers: `scripts/lib/drive-route.mjs` takes the operator's findings from the accepted record and stops for a failure that bound a report and no record, `scripts/meta.mjs` no longer calls the cost-line check, and `scripts/lib/target-records.mjs` files a record byte for byte and refuses a missing or differing digest.
8. **The briefings and the roots name the record: met.** Its 11 rows pass. The briefing this dispatch received is a live case: it printed the record's path and every field this review then wrote. The executor's, verifier's and reviewer's roots under `.claude/skills` and `.agents/skills` are byte-identical in pairs.

The order's closeout names the complete run and the document gate. The first stands on the row described under Integration, which covers the five suites the order lists as its preflight. The second is the one check the briefing printed as owed, and the completion consumes its row.

## The change as read

I read the whole diff of the commands and their libraries, and the new validator. The record's key set is closed, each field has one judge, and each refusal names its field. The four completions read the record at the allocated path, compare the actor with the completion flags, and write `resultPath` and `resultHash` into the event. An accepted record is immutable: a repeat is adopted only on the same digest. Four modules that read report lines are trimmed and none is deleted whole: 24 exports leave them, with 813 lines out and 82 in.

Three things in the release go beyond the order's text, and I accept each ([decision](../../evidence/WO-301/decisions.md#wo-301-d043--the-final-review-accepts-the-change-for-v1140-at-the-verified-code-identity)).

- **The handoff's number also counts a reopened handoff**, where the order's formula counts the activation and the repair requests. It keeps an accepted record from being overwritten, which is what criterion 5 is for ([decision](../../evidence/WO-301/decisions.md#wo-301-d007--a-handoffs-number-a-retried-completion-and-what-a-failure-returns)).
- **The drive stops on a failure recorded before the update.** That failure bound a report and no record, and the order keeps no reader for the old form. The stop names the report and its remedy. A repeat of a result command for a completion recorded before the update is likewise answered by the phase. Both differ from `main` only for an order that is open across the update, both fail closed, and neither loses a record. I judge them the order's design and no ground for return, and the release notes state both.
- **The Astra worker runs `gpt-6.3-astra`**, which the operator asked for during the repair. The ignored capture hashes to `677e3f5862939e427cafc772c2f6c6e29693655cd78e6d9091fc11a9792d26e8`. `npm run worker -- list` resolves the `astra` model and the Codex `advanced` worker to it at max effort, and the default worker is unchanged. The first verification and the repair ran on that model by their hosts' readback. This review launched no worker on it ([decision](../../evidence/WO-301/decisions.md#wo-301-d037--run-astra-workers-on-gpt-63-astra-at-max-effort)).

The change is larger than the order estimated. `zsh docs/evidence/WO-301/source-lines.sh ef8665384` counts 1,126 source lines added and 1,078 removed, a net of 48 more where the estimate was about 270 fewer. The validator is 603 lines against an estimated 250. Tests and fixtures add 3,320 lines and remove 1,838. The verifier's root is 711 bytes shorter and the reviewer's 1,166, where the estimate was more than 1,000 each. No criterion rests on an estimate, and the executor disclosed the size at handoff.

### Standing documents

I judged each changed standing document's diff. The execution guide, the kit guide, the playbook and the harness security notes each replace a sentence about a report's line with one about the record's field. None adds a dated account under a standing heading, and each changed passage reads through. The links this order adds into its own decisions carry the `Core evidence` title. `README.md`, `docs/OPERATOR.md`, `docs/control/FEATURES.md`, the work-order index and history, the sibling index and the software engineer edition's lock changed only through their generators.

One passage did not say what it had said. The repair's rewrite of the execution guide's process-cost passage dropped the rule that an unavailable measurement never blocks a handoff, which VER-002 recorded as its follow-up F1. I restored it in this review as one sentence with its link, after confirming that it is true of the command: the probes above record all four completions with the unknown form and the cause `no-session`. The edit changes no code, so the code identity is unchanged. `npm run publication:check` then reported the software engineer edition stale, `npm run sync` regenerated its lock alone, and the check passed ([decision](../../evidence/WO-301/decisions.md#wo-301-d040--product-07-again-says-an-unavailable-measurement-never-blocks-a-handoff)).

## What the verifications left to this review

VER-001 and VER-002 named what they had not read. This review read it, except the last item.

- **The earlier review rounds and the critic's reports.** I read the findings of the ten round reports and the four critic reports in the ignored reviews lane. They agree with what the decisions record of them: 27 findings found over three rounds, 13 fixed and 14 recorded, and the critic's points answered by four correction decisions.
- **The decisions before D030.** I read the decisions file whole, D001 to D039, before adding D040 to D043.
- **Authority edition 003 and the regenerated hooks.** The edition's bundle diff lists 40 surfaces. Three are byte-identical to the working tree, and the rest differ by the equipped supports, the pattern WO-299's edition shows at its own commit. The order's three editions differ only in the emitted hooks, manifest and role roots. The twelve regenerated hooks differ from `main`'s only in the runtime snapshot's name and the pin of `gate-evidence.mjs`.
- **A complete run and the planted faults.** The complete run is the row described under Integration. I ran the seven faults myself, as above.
- **The drive, meta and target filing beyond criterion 7's cases.** Read, as criterion 7 says.
- **The review helper's request payloads.** Still unread. I checked only that they are present.

The four accepted records of the order each hash to their event's `resultHash`: `handoff-1.json`, `VER-001.json`, `handoff-2.json` and `VER-002.json`.

## Release surfaces

`npm run release -- prepare`, reading origin's tags, printed that the target v1.14.0 remains current, and wrote the meter snapshot and the meter block of `PR.md`. `npm run release -- check-surfaces --local` printed 57 passing rows: the release block at v1.14.0 over the latest tag v1.13.2, `@dotln/skeleton` at 0.104.0 over 0.103.2 with its source changed, the other five components unchanged, and six exact workspace pins. `RELEASE-NOTES.md` holds the five sections. Its Read before upgrading carries the three statements the order's write-back duty requires and the control log's changed events, which an instance's own tool may read.

The pull request's title is `:building_construction: End each handoff, verification and final review with a JSON record its command validates, so no completion depends on a report's wording`.

The worktree also holds, uncommitted, the record of v1.13.2's release tag and the starter sibling's refresh to it, which the release close of the order before this one left for the next branch. It is committed on its own.

## Follow-ups

`npm run plan -- followups --touching` listed 63 pending rows for this change. I read each and disposed eleven, and a twelfth that this review reopened ([decision](../../evidence/WO-301/decisions.md#wo-301-d042--the-final-review-disposes-eleven-follow-up-rows-the-change-answered-and-leaves-the-fifty-two-it-only-matched)).

- **Settled, four of the order's own follow-ups that the order has since carried out:** the repair's three, on the type of the cost's cause, on the guide's account of retries and refusals, and on three stale sentences; and VER-002's, which this review's restored sentence answers.
- **Settled, five decisions of this order that a later correction reopened and answered.** Each keeps its own reopening condition.
- **Deferred with one item retired, two rows of earlier orders.** WO-187's item on the endings of a finding's class label and WO-277's item on the self-review line's length both concerned readers this change deleted. Their other items stand.
- **Left for planning, 52 rows:** eleven nominations of this order, and 41 rows of earlier orders that name a changed file while their seam is untouched.

Once this review's own files existed, the same command matched one more row, WO-227's on the line endings the meter block's helper keeps, through `PR.md`. This change edits neither that helper nor release preparation, so the row stays deferred.

## Findings

One finding, and it is not against the change.

- **F1, follow-up, class new-scope.** The outside-write guard refused this review's write into the scratchpad the host printed for its session, on Claude Code 2.1.346, although the reviewer's role grants that destination. The review wrote to DotLn session scratch instead, which is also granted, and changed nothing in the guard. This is the open defect of WO-342, met in three earlier final reviews, and its row stays open with this recurrence ([decision](../../evidence/WO-301/decisions.md#wo-301-d041--the-final-review-was-refused-a-write-into-the-scratchpad-the-host-printed-on-claude-code-21346)). Its class is new-scope because the guard is outside this order's change and no verification of this order could have met it.

VER-002's F1 is the verifier's finding and is not listed again here. It was fixed in this review, as the section on standing documents says.

## Limits

- I started no complete run and built nothing. The claim that the whole suite passes rests on the recorded row at this code identity.
- I launched no model worker, so no launch of the Astra worker was observed by this review.
- Of the converted suites, I read the cases I cite and ran the rows, the faults and the kept probes. I did not read every changed test line; the complete run executed them.
- The review helper's request payloads stay unread.
- The terms screen, `node scripts/terms.mjs branch`, screened 146 changed files and listed no line, so I read none in context.
- The document gate, `npm run test:docs`, runs after this report's last edit. The completion records the pass only on that gate's passing row for this exact tree.

## Process cost and goal alignment

The session's usage, from `node scripts/harness.mjs usage`, source `claude-transcript-message-usage`, scope the dispatch: 302,061 tokens at entry, read at 23:09 UTC, and 48,924,217 at handoff, read at 23:59 UTC, before the document gate and the completion. Dispatch standing at that reading was 0 h 51 min of the 8 h 0 min bound, with no complete run of three used. The session's context was summarized more than once during the review.

The costly choice was what to run. Reusing the complete row cost nothing and was correct, because the code identity had not moved. Running every acceptance row alone and the seven faults took about three minutes, and gave this review its own evidence for each criterion, where a second complete run would have taken over an hour and shown nothing the row does not.

Two choices were material. The first was whether to restore the dropped sentence here or leave the row to planning, which was the choice to do nothing. The trap was an edit to a standing document that asserts more than the command does, or that moves the reviewed identity. I checked the statement against the command first and the identity after, and the outcome matched: one sentence, the identity unchanged, one generated lock regenerated. The second was whether the two differences from `main` across the update are regressions. The trap was to pass a lost record as a design choice. Neither loses a record, both name their remedy, and the order's text chooses them, so they are stated in the release notes and are no ground for return.
