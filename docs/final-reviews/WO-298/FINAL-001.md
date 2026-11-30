# WO-298 final review 001

**Verdict:** pass

**Subject:** The `wo-298` worktree at code identity `a6ac76a3aac25108835882048ed9d7cc4ffe2aecc388cf0c63e392ec1bc68e94`, against base `main` at `c7f130ba9cd7`. This is the identity VER-001 judged: integration took in nothing, and this review changed no source. It edited two passages of the kit guide, regenerated the operator commands page from them, and wrote records.

**Actor:** Claude Code 2.1.332, the version canonical status reports for this session. Model `claude-fable-5-2`, as the session's environment names it. Effort xhigh, read from `CLAUDE_EFFORT`, which is the host's selected effort and not its effective effort. The order recommends high for the reviewer. This review launched no worker.

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.332","model":"claude-fable-5-2","effort":"xhigh","source":"claude-session-readback"}

**Process cost:** entry 101776 tokens; handoff 17609195 tokens; source claude-transcript-message-usage

## Criterion judgments

**Criterion 1:** met. The eight cases named `reviewed publication:` in `scripts/test-drive.mjs` passed when I ran them alone under the bounded runner (8 of 8), and so did the existing merged-base case that holds row five (1 of 1). Rows one, two, three, four and six are the cases `launchpad branch absent`, `target log absent`, `target opened`, `main has no origin` and `target in base`. The two publishing rows printed the branch's name, `no record in this clone` and the Design's command with the order's id, and the case asserts that neither account holds `merge`. The fixture's log is written by `WorkerStore` with an event `appendEvent` builds, and its ref by a push to the fixture's origin. I read `routeFacts` and `routeOrder` whole: a branch enters the unpublished list only on a successful read that shows absence, and every read that fails leaves the route at `awaiting-merge`. VER-001 reproduced both controls against the base's module and under the two planted faults; I carry those and did not repeat them. [The cases' output](../../evidence/WO-298/final-001/results.md)

**Criterion 2:** met. The two cases of `scripts/test-harness.mjs` named `reviewed publication: emitted` passed alone (2 of 2). On disk each host's `dotln-reviewer` root holds the whole sentence once, each `dotln-router` root holds `awaiting-publish` once, and the two reviewer copies are the same bytes. `node scripts/harness.mjs check` reads 37 generated surfaces with no drift. The base's roots hold neither phrase, as the diff of the four files shows.

**Criterion 3:** met. `bash scripts/test-worktree.sh all-signoff` ran the four rows in the fixture with no `gh` on the path, and each printed that it passed: `refuse`, `advise` with a declared operator author, `advise` with no declared author, and `off`. The script fails a row whose publish exits zero, whose output misses the row's text, or that leaves the branch in the fixture's origin. I read `checkPublicationSignoff` in `scripts/lib/contributions.mjs`. `off` returns before any output. `advise` in a root with no declared author prints the one line and judges no commit. Otherwise each commit's line is printed, and a failure throws the table's refusal at `refuse` or prints the table's advisory once. The publish calls it before `ensureGh` and before the push. The base's publish returned non-zero whenever a commit failed and named no stop, which the removed lines of `scripts/worktree.mjs` show; WO-298-D003 records the four failing runs at the base, and I did not run the base.

**Criterion 4:** met. The two cases of `scripts/test-configuration-root.mjs` named `reviewed publication:` passed alone (2 of 2): the features list holds the row at `refuse` in core's root and at `advise` in an exported instance's. `npm run features -- list` in this root prints the row, of class `record`, at `refuse` with the line that lowers it. The base's table has no such row.

**Criterion 5:** met. The complete review row recorded at 2026-11-29T22:49:50.939Z took 1 h 6 min and passed all 45 suites. It stands at code identity `a6ac76a3…`, which I computed with `gateCodeIdentity` for this tree before and after my document edits, and which the integrate helper reports as the row's. Its review selection covers `npm test` and the six Preflight suites. `npm run test:docs` runs once after this report's last edit, and the completion consumes only a passing row for that exact tree.

## Integration and release surfaces

`npm run worktree -- integrate WO-298` reported that the worktree is not behind `main`, so both bases are `c7f130ba9cd7`, no path was resolved, and every claim is carried on the evidence above. `npm run release -- prepare`, observing origin's tags, reported that v1.5.0 remains current. Origin holds `v1.4.1` and no tag of v1.5. The command rewrote the order's meter snapshot and wrote the meter block into `PR.md`.

The release surfaces agree. The order's heading, the README release block and the operator commands page say v1.5.0. `@dotln/skeleton` moves from 0.94.1 to 0.95.0, and the console's exact pin and the two lockfile entries follow it. A minor classification fits a release that adds a stop, a row of the table of stops and a default that is less strict in an instance. The installed hook wrappers differ in their snapshot references, as the one wrapper I read shows, and the harness check passes over all of them. `npm run publication:check` passes with both editions current.

Five files carry what the v1.4.1 release close left: the release history, the starter's refresh receipt of 18:36 UTC, the siblings page, the tag observations and WO-297's release line in the history page. That reading is an inference from their content and from the receipt's time, a minute before this order's activation. They are generated pages and records and support no claim of this order.

## Why the drive stopped before verification

The operator asked for this note during the review ([WO-298-D017](../../evidence/WO-298/decisions.md#wo-298-d017)).

The drive of this order ran one phase. Its executor attempt started at 18:37 UTC on 2026-11-29, ran 4 h 26 min, exited 0 and recorded its completion, and the order stood at `ready-to-verify`. The driver then stopped as `dispatch-refused` with the line `harness drift: .agents/skills/dotln-reviewer/SKILL.md` and launched no verifier.

The emitted roots were not drifted. Before every launch the driver imports the harness module from the order's worktree and checks the worktree's emitted files against the compiled role loadout that module carries. A process that imports one module twice gets the first copy again. The one driver process had loaded the loadout when it launched the executor. The executor then changed the reviewer's and the router's rules, which is this order's work, and emitted the roots. The driver's check before the verifier's launch compared those new roots with the loadout from before the change, and the first emitted file that differs is the one it named.

Three observations support this. The roots were last written at 19:01 UTC, the executor's document gate passed on them at 23:01, and the drive refused them after 23:03. A fresh process's harness check passes on the same bytes. And a probe shows the base's harness module reading this worktree's emitted files as drift on that same file, while the worktree's own module reads none ([probe and output](../../evidence/WO-298/final-001/results.md)). The driver process itself was not observed at its check, so the cause is an inference from its record, the source, the file times and the probe.

`main` holds this defect and this order did not make it: the diff does not touch the function. Any driven order whose phase changes an emitted role rule or hook meets it at its next launch. It is boarded as FUP-36cba50d2b4a74dd with the reproduction. The verification and this review were run attended in the order's worktree, so nothing of the order's evidence depends on the drive.

## Implementation review

I read the whole subject diff of 57 tracked files and the order's untracked records, with the nineteen decisions and the handoff.

The route is larger than the Design's two reads, as VER-001 says. It adds a history read for a partial clone of a target, an explicit unread result for a comparison that could not finish, the retirement of a completed review's kept refusal once its pass is committed on the branch, a route line in plain status, and a check that a target reviewed at its activation base has no change to publish. Each is recorded in WO-298-D007 to D013 and held by a case, and each answers `awaiting-merge` when it cannot decide. The target reads run with transport disabled, so status stays a local read in a partial clone. VER-001's note that `awaitingPublication` is computed some sixty lines before its one use stands as a proposal for whoever next edits `routeOrder`; it is no defect.

The publish's push now passes a fetch mapping for the one branch on the command line, so a single-branch clone records the tracking ref the route reads, and the saved mapping is untouched. The worktree suite asserts both, and that arm stands on the complete row.

The export rewrites a carried guide's inline link titled `Core evidence` to the upstream pointers in `UPSTREAM.md`. VER-001's F2 stands with its follow-up: the guides' untitled links into core evidence are carried as `main` carried them.

One state still tells an operator to merge what is not there. A pass recorded while nothing is committed leaves the branch's tip at `origin/main`'s, which the Design counts as published, and the route stops as `awaiting-merge`. VER-001 named it in a sentence. I reproduced it on this order's own worktree and boarded it ([WO-298-D019](../../evidence/WO-298/decisions.md#wo-298-d019)). No row of criterion 1 states it and the base reads the same.

The reviewer's root now carries a sentence that stands against the correction the order before this one recorded. WO-297-D012 says a session whose publish the host denies reads the project's allow rules for the approved spelling before it reports a block, and it asks planning to give the publish one spelling before this order's activation. This order was activated with that follow-up, FUP-f6686358b769fef3, not disposed. It installs the sentence its criterion 2 fixes byte for byte, under which a denied publish is handed to the operator in every case, and it leaves the root naming `npm run worktree -- publish` while the emitted allow list admits `node scripts/worktree.mjs publish`. That is outside the criteria and breaks no behavior `main` had, so it does not block. It is the next thing a driven final review will meet, and the pull-request body and the release notes say so. This review publishes in the allowed spelling ([WO-298-D018](../../evidence/WO-298/decisions.md#wo-298-d018)).

## Standing documents

I judged each changed standing passage as a whole.

In `docs/KIT.md`, the bullet on the `contribution-signoff` stop, the paragraph on what the drive reads at `awaiting-publish`, and the two passages on `contributions.authors` are replacements or additions of current state, each with its decision linked. Two passages needed repair, and I made both as document edits:

- "When a routed run stops" had lost its opening statement of what a run stops for and opened on `awaiting-publish` alone, and the step sentence that generates `docs/OPERATOR.md` no longer said that a drive stops for the operator's merge, which is how a drive normally ends. A reader could follow both. Each had traded the common case for the rare one. The section opens again with the base's sentence, and the step sentence names the merge first and `awaiting-publish` as the exception.
- The sentence on what the kit holds said that core evidence links in carried guides open the upstream pointers in an export. The export rewrites only a link titled `Core evidence`. The sentence now says that.

In `docs/product/07-execution-guide.md`, the passage on a drive's stops is a replacement that names the new stop first and keeps the others. In `docs/product/operator-reference.md`, the list of stops gains publication and a short paragraph says what to type. Neither adds a dated account under a standing heading.

## What the verification named as unread

- **The declared Git floor.** Not run here either: this host has Git 2.55.0. WO-298-D010 cites the Git 2.31 manuals for the forms the route uses. At the floor the route is untested.
- **A publish to a forge.** This review's own publish is the first. Its result is reported at the handoff, since this report is filed before it.
- **A live driven session.** The drive of this order is the one live observation, and it stopped before verification for the cause above.
- **The single-branch push arm** of `scripts/test-worktree.sh` stands on the complete row. My run of that script stopped after the sign-off cases, as the verifier's did.
- **A pruned tracking ref beside an unfetched `origin/main`.** Not probed. It follows from the Design's two reads, and a drive fetches the base before it reads a closed order.
- **Criterion 3's control at the base.** Read from the removed lines and from WO-298-D003's recorded runs, and not run.

The handoff left 124 lines unreviewed by its workers: the last round's two repairs and the plain status line. VER-001 read and probed them, and I read them in the diff. The latest planning judgment's items stand as VER-001 leaves them: the reviewer's root is 121 bytes over its ceiling and boarded as FUP-8e6b297706605609, nothing observes a reviewer declining to retry, and an unreadable log stops as `awaiting-merge`. The order's evidence directory holds no ideation receipt.

## Findings

F1 is the kit guide's two passages, repaired in this review as the section above says; it was in the verified subject, and VER-001 saw the first passage and judged it followable, so its class is escape. F2 is the driver's stale loadout: `main` holds it and no criterion names it, so its class is new-scope. F3 is the uncommitted pass, which was in the verified subject and inside the verification's read, so its class is escape. F4 is the declined-publish sentence beside WO-297-D012: the order fixes the sentence and the reconciliation is planning's, so its class is new-scope. None fails a criterion or breaks behavior `main` had. VER-001's two findings stand as it boarded them.

<!-- dotln-findings:start -->
[{"id":"F1","route":"follow-up","class":"escape","summary":"The kit guide's section on a routed run's stops and its step sentence dropped that a drive stops for the operator's merge; repaired in this review (WO-298-D018)."},{"id":"F2","route":"follow-up","class":"new-scope","summary":"A drive whose phase changes an emitted role rule refuses its next launch with a false harness drift, as this order's drive did; WO-298-D017 boards it."},{"id":"F3","route":"follow-up","class":"escape","summary":"A pass recorded while nothing is committed still reads awaiting-merge; WO-298-D019 boards it."},{"id":"F4","route":"follow-up","class":"new-scope","summary":"The installed declined-publish sentence and the npm spelling stand against WO-297-D012, whose follow-up for planning is not disposed."}]
<!-- dotln-findings:end -->

## Process

The branch terms screen listed zero refuse lines and zero context lines over 79 changed files, so I read zero lines. Usage is dispatch-scoped, from the transcript's message usage, read at 23:53 UTC on 2026-11-29 and again before this report's last edit; dollar cost was unavailable. The handoff figure does not include the document gate, the result, the commits or the publish. The dispatch stood at 0 h 21 min of its 8 h 0 min bound at the second reading, taken at 00:14 UTC on 2026-11-30, with no complete run started. The sign-off probe took 0 h 4 min, and each other probe under a minute.

Three disclosures. The candidate's own `scripts/resume.mjs` and `scripts/lib/drive-route.mjs` route and record this review, and its emitted hooks observed this session, so the instrument under judgment also carried the work. The operator's message asking for the note on the drive is kept in ignored intake and cited by its hash in WO-298-D017. And two probe scripts of this review are kept beside their output in the order's evidence directory; they read the worktree and write nothing to it.
