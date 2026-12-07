# WO-300 implementation handoff

**Actor attestation:** {"harness":"codex-cli","harnessVersion":"0.173.0","model":"gpt-6.2-astra","effort":"max","source":"codex-session-readback"}

WO-300 stages application v1.10.0 and implements the version-two change-review contract on both routes. The launcher reads its provider’s assigned output. An in-session worker receives a prepared request and files one complete JSON value in its assigned slot. Typed findings, prior judgments, capture dispositions and consumer traces reach the next review from the immutable accepted record. The compatibility notes cover previously filed v1 results, outstanding old returns, and the expiry of the WO-288 offer at publication. [Read before upgrading](../../final-reviews/WO-300/RELEASE-NOTES.md)

The judged revision was `77b5fc11e5656a1278630ae03c18c171393a6c15`. The start checkpoint identified activation revision `af7ecf073496839f9328a0997e7ba2a5f4053ed2`. Before editing production, the registered parent ran the valid launched, in-session, batched and recheck routes at both revisions. The annotated-disposition and missing Codex final-file controls reproduced the two prior behaviors. [Preflight evidence](preflight.md)

## Acceptance

**Criterion 1:** met. W01–W08b exercise the public launch, preview, preparation and recording commands. The Claude structured value and the Codex assigned file each supplied F1 while the conflicting human reply supplied no finding. The absent Codex file made the request incomplete. The original reviewed tree survived a source move, and a missing pin prevented a worker launch.

**Criterion 2:** met. W09–W15 submit one complete JSON value with permitted surrounding whitespace. Closing prose, a second value, an unknown member and a v1 submission each fail admission. A quoted example inside a valid report remains prose. Additional cases check repeated object members, including escaped-equivalent keys, before a parser can discard either occurrence.

**Criterion 3:** met. W16–W23 carry authored items, their dispositions and their notes in the result, and require the assigned consumer traces. Missing, duplicate and extra item identities, reviewed-location placeholders and formatted trace placeholders fail. Continued numbering, lettered instructions and nested lists preserve distinct assignments.

**Criterion 4:** met. W24–W29 read the combined result through the next public review brief. Identical batch-local finding IDs become distinct, stable prior IDs. A missing batch cannot supply that brief. A legacy v1 result remains readable by its recorded identity. The release-close archive fixture supplies the next recheck even after the active copy has moved.

**Criterion 5:** met. W30–W45 use the public recorder for ordinary reviews and for planner and refuter assignments supplied by the synthetic request writer. The fixture checks the assigned criterion, source report identities, exact replacement, prior proposal digest, role and allowed judgment. It files each accepted response and reads its recheck. The typed schema qualification also covers the ordinary and role-specific result shapes.

**Criterion 6:** met. W46–W57 exercise competing submissions, identical retries, conflicting bytes, interrupted projection, unavailable receipts, screen coverage and the elected stop levels. W49 probes 91 retained string fields in six valid result variants. The production probe retains zero sentinels and the corresponding bypasses expose all 91. Explicit recovery removes a protected raw slot only when its bytes still match the accepted digest. A later reply in the same slot survives recovery.

## Qualification

The complete product gate `npm test -- --review` passed all 46 required suites. Its 123 tasks ran fresh, with zero reused tasks. The receipt records 2,980,556 ms on tree `3c2749f858b281686419b68555590652295a0104` and product code identity `899aa01d9858a9a87ed23a7bb9b0adce82cb4fd668cfcde05eed1d1223997bd6`, with stable code and build outputs. The skeleton qualification passed in 556,804 ms, and the registered planning-refutation parent passed in 543,656 ms within that run.

The separately required command `npm test -- --only plan-refutation` then passed all nine fresh tasks in 451,685 ms on the same tree. The detailed fixture run at that identity passed 100 tests and emitted 61 distinct scenario witnesses. Each witness includes the executed case, selected observation, control output and tree. The compiled schema qualification also passed three dedicated cases. [Scenario results](scenarios.md)

The controlled archive test started the bounded runtime with the active npm cache empty. After a local installed file changed, the retained archive restored the original bytes verified by the probe. Removing the reserve made the command report an incomplete review.

The branch vocabulary check screened 105 changed files. It reported 0 refuse lines and 0 context lines. The executor read 0 context lines against the local entries. The subsequent `npm run test:docs` receipt binds the document candidate used for implementation handoff.

## Independent reviews and process cost

self-review: found 43; fixed 42; recorded 1; rounds 3; unreviewed 2764 lines (five final-review repairs, their fixtures, generated evidence and executor handoff)

The count groups duplicate reports within each round. A finding that exposed a further case in a later round counts in that round. Nine independent workers ran across the paired ladder. The local report names below are relative to `docs/control/local/reviews/WO-300/`. [Decisions and finding judgments](decisions.md)

| Round | Reviewed tree | Reports | Raw findings | Distinct | Fixed | Recorded |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| 1 | `f72d4afafe48be900064b45077e2e2c5b3618e94` | `round-1-criteria.md`, `round-1-design.md`, `round-1-consistency.md`, `round-1-combined.md` | 40 | 22 | 21 | 1 |
| 2 | `4341d551da22111104c3401e7cf51d9ca67a97a6` | `round-2-criteria.md`, `round-2-design.md`, `round-2-consistency.md`, `round-2-combined.md` | 22 | 16 | 16 | 0 |
| 3 | `e2acd88b0ca460a20e79c4053a3f7f19ecbe48c5` | `round-3-combined.md` | 5 | 5 | 5 | 0 |

The recorded design improvement concerns the aggregate projection format. The four round-two reviewers confirmed 36 of their 40 earlier findings. The last worker confirmed three of its four prior findings and reproduced a displayed-placeholder variation. The executor judged the delta after round three. Changes to source and tests in that delta total 424 added and 208 removed lines. The complete product receipt covers those changes. The edition and handoff lines are included in the overall unreviewed count.

The order assigned executor effort `xhigh`. The session readback identifies `gpt-6.2-astra` at `max`. The nine reviewers used Codex CLI 0.173.0 with `gpt-6.2-sol` and `max` selected on the command line. Their effective effort was unavailable. The session’s observed review-worker count was 9 of 20. Preparation and receipt recovery launched zero workers. The public fixtures used synthetic providers. Cost in dollars was unavailable from the Codex envelopes. Primary token usage was observed in the ignored dispatch receipt with source `codex-transcript-counter`. The response gives its latest available cutoff.

Four protocol revisions each received a live Claude feedback audit. The full verifier input for the first edition exceeded the observed Codex CLI limit. Three Codex starts failed before that audit completed through Claude CLI print. The four successful audits used `claude-opus-5-5` at requested effort `xhigh`. The active feedback edition is WO-300/004, with ten passing regressions and ten corresponding removal failures. The active authority edition is WO-300/004. [Feedback edition](feedback-004/edition.json)

## Measured change

The comparison uses the activation revision and includes new files. Production includes the two admission paths, protocol, accepted-record store, pin provisioning, the stop and source registries. Fixtures and authored or generated instructions are counted separately.

| Surface | Added lines | Removed lines | Net |
| --- | ---: | ---: | ---: |
| Production | 2,468 | 1,777 | +691 |
| Fixtures | 2,979 | 2,056 | +923 |
| Role source | 3 | 3 | 0 |
| Product, kit and release guides | 100 | 150 | −50 |
| Installed host instructions | 6 | 6 | 0 |

The order estimated 250 production additions and 365 deletions, or a net deletion of 115 lines. It also allowed approximately 145 fixture additions and 12 instruction additions. The larger implementation binds the reader’s actual input tree and channel, qualifies whole-value admission and historical rechecks, preserves locked offline runtime inputs and recovers screened results through the worker store. The fixtures run the public commands and observe removal controls across individual string fields and concurrent recorders.

Of the nominated base implementation, 394 removed lines belonged directly to result extraction, filing-time tree selection, item or trace tables, numbered-prose coverage, batch alignment and the corresponding author instructions. Another 53 removed lines were related prose projections and unrecorded copies. Those counts are subsets of the measured removals.

For both Codex and Claude, the installed root plus executor role grew from 51,032 to 51,081 bytes. The root plus planner role fell from 34,869 to 34,802 bytes, 74 bytes below its advisory ceiling. The shared root was 7,943 bytes. The staged skeleton version is 0.100.0, up from 0.99.0, with the console dependency and lockfile updated accordingly.
