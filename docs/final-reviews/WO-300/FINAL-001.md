# FINAL-001 — WO-300 final review

**Verdict:** pass. All six criteria are met at the integrated code identity. No ground on the order's list of what returns it was reproduced. The review lists eight follow-ups and no blocking finding.

**Subject:** the `wo-300` working tree and index on base `68f9a62666c5749b94bc6bd0cddf9cacdbe0d974`, which is `main` and the local `origin/main`, after `main` was integrated over the order's base `af7ecf073496839f9328a0997e7ba2a5f4053ed2`. The tree before the integration is kept at `refs/dotln/checkpoint/WO-300/7`. The complete review run judged tree `7ca53f908208fad67e657de0a36bb639b0e1daac` at gate code identity `c2c7b63dc5a1d65e4286d7c21b05197303ec6a16136b94230fb4c27edf113e00`. The branch holds no commit of its own. The dispatch is lifecycle event 5, recorded 2026-12-03T00:38:23.168Z, with the bound acceptance of event 6.

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.337","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

**Process cost:** entry 115,663 tokens; handoff 101,720,919 tokens; source claude-transcript-message-usage

## Read before merging

- **This release changes a command that sessions call.** [The release notes](RELEASE-NOTES.md) open their upgrade section with it. The earlier `record --kind` call is turned away with its replacement named. A return the recorder turns away is no longer kept. An in-session record files `unknown` for what the session does not attest. In an instance an incomplete review now prints an advisory and exits 0. Each follows from a criterion of the order or was boarded by the verification, and each is now stated where a session reads it.
- **One judgment is the owner's to overrule (finding F3).** A round that already has a request takes only that request again, on the tree it pinned. A call for the same round with another host, model or effort is turned away, and the message names no remedy. On `main` a round whose launch returned nothing left no trace, so the next launch could name anything and a session worker could complete the round. I judged this a follow-up, because the order binds a request before launch, the recovery `main`'s guide names, a retry, still works, and the round stays reachable under a fresh ladder or a later round. The project's journals show no failed launch repeated with other options, and four rounds completed from a session through the call that criterion 6 retires. If the owner reads the lost routes as a regression, the order returns on it.
- **The session worked past its dispatch bound.** It entered at 93 h 29 min of an 8 h bound, because an earlier session had held the dispatch since 3 December and ended without a report. I read the request to resume the review as authority to continue and recorded a bound of 101 h 33 min ([D012](../../evidence/WO-300/decisions.md#wo-300-d012--read-the-request-to-resume-the-review-as-authority-to-work-past-its-lapsed-bound)).
- **Four files remain in the host's scratchpad.** The review worker redirected four check outputs there against its brief, and the outside-write stop refused its removal of them. I did not remove them another way. They are four small files of check output, the host clears that directory, and [D014](../../evidence/WO-300/decisions.md#wo-300-d014--run-one-live-in-session-review-on-the-integrated-tree-and-board-what-it-met) records the slip.

## Integration

`npm run worktree -- integrate WO-300` merged `main` at `68f9a6266` over the order's base `af7ecf073`. `main` had gained 22 commits in four merges: two planning passes and two releases, v1.9.2 (WO-341) and v1.10.0 (WO-342). It had changed 192 paths, 39 of them among the order's 106. [D011](../../evidence/WO-300/decisions.md#wo-300-d011) was the helper's draft, and this review completed it in place.

- **One authored conflict.** `docs/evidence/current.json` named different editions on each side. It now points to this order's authority and feedback editions (`WO-300/005`) and to `main`'s artifact-identity and verification editions (`WO-342/001`). The feedback edition carries the live audit of the order's fourth edition with the compiler and skeleton pins moved.
- **A version collision.** `main` had published v1.10.0 and skeleton 0.100.0, the versions the order staged. The release is retimed to v1.11.0 and the skeleton to 0.101.0, each under the order's minor classification. The console package follows the pin, and the lockfile differs from `main` in four lines, all of them that version.
- **Shared sources.** Both sides had edited `packages/skeleton/src/harness-host.ts`, the role text in `packages/skeleton/src/loadouts/contributor.ts` and `scripts/lib/machinery-sources.mjs`. I read each merged hunk against both parents. The merge kept both sides' text and needed no new behavioral code.
- **A new code identity.** The identity moved from `899aa01d9858`, which the verification judged, to `c2c7b63dc5a1`. No complete row existed there, so the review ran one: recorded 2026-12-06T23:22:54.800Z, 46 required suites, 123 fresh tasks, none reused, exit 0, 1 h 1 min. `npm run release -- check-surfaces --local`, `npm run format` and `node scripts/harness.mjs check` (37 generated surfaces) also exited 0 at that tree.
- **What the review edited.** Documents only: the two guides, the release surfaces, this order's decisions and the follow-up register. `node scripts/harness.mjs evidence` read the complete row as passing at the same identity after those edits. The document gate ran after the last edit and is the row the completion consumes.
- **Two records `main` lacked.** The release history gains the v1.10.0 tag. The refresh record of the starter at v1.9.1, written on 2 December, was never committed on `main` and travels with this order, as the record for v1.9.2 travelled with WO-342. The generated sibling index lists it.

## What could return the order

The order carries its own list of what returns it. Each ground was checked at the integrated tree.

| Ground | What the review found |
| --- | --- |
| A scenario or a required suite failing at the identity | None. The complete run is green. Its `plan-refutation` suite runs the order's record tests, which hold all 61 row IDs of the six criteria. |
| A kept reproduction of an earlier blocking finding | The verification raised no blocking finding, and none is kept. |
| A counterexample to a criterion's invariant, a wrong result accepted, or a record lost or misfiled, on supported input | None found. In the live review a damaged copy of a real result was turned away with nothing filed, and the unchanged result was filed under its request and its pinned tree. The copy of a refused return that the verification boarded concerns a return the contract refuses, which is not supported input. |
| A regression against `main` on supported input | Three things `main` did are gone by the order's own criteria: the earlier record call (criterion 6), a nonzero exit for an incomplete review in an instance (criterion 5, row W52) and a launch that reads the working tree as it stands (the binding paragraph, rows W05 and W08a). The release notes now state each. One consequence is named by no criterion, the second request for a round, and it is finding F3. |
| A breach of the clean-room floor or of an authority or credential boundary | None seen in the diff, the merge or the worker's result. The worker's two slips stayed out of its result (below). |

On the regression row, the evidence for F3 as a follow-up is in [D014](../../evidence/WO-300/decisions.md#wo-300-d014--run-one-live-in-session-review-on-the-integrated-tree-and-board-what-it-met). The main checkout's retained journals hold 248 launched reviews. Of the 21 that ended without a filed report, 10 were launched again with the same host, model and effort, none with different ones, and 11 were not launched again. Four of those 11, the rounds of one planning pass on 4 November, were completed from session workers through the earlier record call, which criterion 6 retires. A suite case at the integrated identity shows the same-options retry: the second batch of a split round returns nothing, the round ends incomplete with its first batch accepted, and the same command then files the round.

## Criteria

Each criterion's named evidence is its scenario rows through `npm test -- --only plan-refutation`. That suite passed inside the complete run at the integrated identity. The gate keeps a digest of each suite's output and no case lines, so the rows rest on the suite's pass and on the test source, where each row asserts its observation and that its control differs. What I observed myself is named beside each.

**Criterion 1:** met. Rows W01 to W08b pass in the suite. Live, `review --prepare` printed one request, its return slot and its brief, and the session's launch count stayed at 0 until the worker itself was launched (row W07's observable). The accepted record names that request, and its report names the tree the request pinned.

**Criterion 2:** met. Rows W09 to W15 pass in the suite. Live, the worker's real result followed by one closing sentence was turned away with `one whole JSON result required` at exit 2, the slot was empty afterwards and the lane held only the request directory. The unchanged result was then accepted on the same request.

**Criterion 3:** met. Rows W16 to W23 pass in the suite. Live, the filed consistency record holds eight traced consumers, the assigned `generated-pages` and `fixture-manifests` among them, each with its contract, command and observation.

**Criterion 4:** met. Rows W24 to W29 pass in the suite, and the parent fixture's split-round case files a round whose finding IDs are qualified by batch after its missing batch is retried. The live review had one batch, so it adds nothing here.

**Criterion 5:** met. Rows W30 to W43 pass in the suite through the prepared recorder, with planner and refuter assignments the fixture supplies. No command prepares a re-cut request, as the criterion intends: the assignment reaches the review command as a program option and WO-319 adds the flags.

**Criterion 6:** met. Rows W44 to W57 pass in the suite. At the integrated tree I ran the retired call of row W55, `record --kind criteria --round 1 --from <file> --format prose`, under the bounded probe. At the core root it returned a refusal that names `review --kind criteria --round 1 --prepare`, which the command exits 2 on. At a root that carries only a kit manifest it returned the same text as an advisory. The controls of rows W55 to W57 are the executor's, run before the order's change, and I did not run them again.

The write-backs the order names are present: the kit guide, product 07, the review worker's brief and the executor's and planner's role text give the launch and the prepare-and-record commands in place of the earlier call and its tables. The release notes state the compatibility boundary and that the offer made for WO-288 ends with this release.

## What the verification named as unread

- **A live model.** The verification called none. The launched route's live evidence is still the executor's nine Codex reviews, filed by the candidate recorder at its earlier trees. This review ran the session route live once on the integrated tree (next section). No launched review ran live on the integrated tree, and a launched Claude review has run only against the kit's stand-in transport.
- **The judged base and the activation revision.** Not run here either. For three behaviors of the earlier kit I read its source at `af7ecf073`: the kept copies of a refused report, the exit rule of the command and the attribution of an unattested record.
- **Target orders and part selections.** The suite holds a case for a registered target's order and one for a launch that names a part. Both passed in the complete run. I probed neither by hand.
- **The complete product gate.** Run fresh at the integrated identity (above).
- **Files not read in full.** The twelve regenerated hook files differ from `main` only in snapshot paths and pin hashes, by a diff with the hexadecimal values masked. The lockfile differs in the four version lines. The feedback edition's check passes inside the complete run, and I read the fourth and fifth editions' pins.

The verification's three follow-ups are judged in [D013](../../evidence/WO-300/decisions.md#wo-300-d013--judge-the-verifications-follow-ups-and-state-two-as-built-rules-where-a-session-reads-them). The kit guide and product 07 now state both as-built rules. Whether to restore a kept copy of a refused return stays deferred until a real round loses findings. The unattested values are settled as built. The test title the third names is left, because a test file is part of the code identity the complete run judged. They are the verification's findings and are not listed again in this report's block.

## The live review

The verification named the session route as never run with a live model, so the review ran it once on the integrated tree ([D014](../../evidence/WO-300/decisions.md#wo-300-d014--run-one-live-in-session-review-on-the-integrated-tree-and-board-what-it-met)).

- **Preparation.** `npm run worker -- review --kind consistency --since 68f9a62666c5749b94bc6bd0cddf9cacdbe0d974 --prepare` exited 0 with one batch, a brief of 48,968 characters, the reviewed tree `7ca53f908208` and a lane of its own, `since-36325796cc02`. It launched nothing.
- **The worker.** The instance's default worker, launched with the Agent tool as `dotln-worker`. The host's transcript records `claude-opus-5-5` at `xhigh` on each of its messages. It ran 0 h 14 min, made 127 tool calls, used 240,136 tokens, read the pinned input directory and wrote one JSON value to session scratch. It is the one worker use of this session, of a cap of 20.
- **The record.** A copy of the result with one closing sentence was turned away, and the unchanged result was accepted on the same request: `review: consistency round 1 found 4 (0 blocking); recorded from the Agent route`. The filed report gives the model and effort as the recorder attests them.
- **Its traces.** The worker found every generated page current, the console's fixtures matching and all 61 row IDs registered. Comparing the manifest's pins by hand, it matched 42 of 42 pins of compiled files and 90 of 94 pins of installed files. It read the other four as pins of managed blocks in the two root instruction files, which this diff does not change. `node scripts/harness.mjs check` passes on them in the session's checkout.
- **Its four findings, none blocking.** One should-fix and three notes. No record covered the skeleton's retimed version (finding F1 here). The release notes did not name the whole retired call (F2). The entry comment of `scripts/worker.mjs` is stale (F4). The pinned input has no harness snapshot, so two checks cannot run there (F5).
- **What I met while recording.** The message for a round's second request (F3) and the record's derived start time (F6).
- **Its two slips.** The worker redirected four check outputs into the scratchpad the host prints, and it printed a tag's header in its own transcript. Its result holds no address and no header line.

## Changed standing documents

- **`docs/KIT.md`.** The order's five hunks all lie in the three review sections. They replace the earlier record call and its table rules with the request, the slot and the result's fields, which is a replacement. This review added five statements in the paragraphs they belong to, with links to the two decisions that record them: the pinned copy's missing snapshot, the one request a round takes, what an in-session record files, what each level of `record-input` does to the exit status, and that a return the recorder turns away is not kept. I read the three sections whole after the edits.
- **`docs/product/07-execution-guide.md`.** The order's four hunks replace the `Items` and `Traced consumers` table rules with the typed fields, in the planning screen, the consistency reviewer's brief and the review helper's section. This review added three of those rules to the helper section's last paragraphs, the return that is not kept, the unattested values and the one request a round takes, and linked the order's two design decisions there. Its marked command blocks are untouched. The guide is a linked source of the engineer edition, so that edition's source lock was set to the value the publication check computed.
- **`docs/product/14-how-work-runs.md`.** One paragraph says that WO-300 implements the section's boundary for change reviews and that the offer made for WO-288 ends with this release. The owner's table in the same document already says the second. It states the current state and names no date.
- **Generated pages.** The README's version line, the operator's command page, the features table with the new stop's row, the control summary, the decisions index, the follow-up register, the work-order index and history, and the sibling index are each regenerated by their own commands. `node scripts/harness.mjs check` and `npm run publication:check` pass.

## Release surfaces

- **Release notes.** The handed-off notes named the three retired input forms and the replacement, as criterion 6 asks. They did not name the whole retired call with its options or five other upgrade facts, and they placed retry, conflict and recovery under Progressive polish, where the release-note contract admits nothing that affects recovery. They are rewritten for v1.11.0 with the executor's facts kept (finding F2).
- **Pull request.** [The body](PR.md) opens with what changes and why, gives the owner the upgrade facts first and ends with the generated meter block. The title leads with the result and carries no version list.
- **Versions.** The kit goes from v1.10.0 to v1.11.0 and the skeleton package from 0.100.0 to 0.101.0. The console package keeps 0.7.0 and the compiler 0.46.0. Nothing was published.
- **Size.** The order estimated a net deletion of 115 production lines. The handoff measures 2,468 added and 1,777 removed, a net 691 added, and accounts for the difference. The body gives the owner both figures.

## Follow-up rows

`npm run plan -- followups --touching` listed 26 rows. The review recorded a disposition for five and left 21 as they were: 20 deferred rows that match a changed path only, and the open row on link titles in carried guides, which the review's new links satisfy.

- **`FUP-a4fdd0a0780bb430`, from D014.** Open for planning: the four recorder items of findings F3 to F6. WO-319 edits the same module next and does not cover them.
- **`FUP-292f54c72ae69855`, from D009.** Deferred until a real round loses a refused return's findings, or an order next edits the recorder's refusal path or the parent fixture.
- **`FUP-638590d601fc0198`, from D010.** Settled by D013.
- **`FUP-d2e5affb45e417fd`, from D006.** Deferred until an order changes the v2 aggregate's grammar or field ordering.
- **`FUP-b6592b8000b51120`, from WO-342's D029.** Open, with this review's observation added by D015.

One row outside that list is reopened. `FUP-9ada0dd67e9fd3e4`, from WO-117's D013, was settled when the planning sequence was folded under its budget. [D016](../../evidence/WO-300/decisions.md#wo-300-d016--nominate-the-planning-sequences-size-to-the-next-planning-pass) reopens it, and it is open for the next planning pass.

## Findings

<!-- dotln-findings:start -->

[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "integration",
    "summary": "At integration main had published v1.10.0 and skeleton 0.100.0, the versions the order staged, and no WO-300 record covered the skeleton's move to 0.101.0 with the console pin and two lockfile entries (the review worker's first finding). D011 as completed and the release notes' versions line now record it."
  },
  {
    "id": "F2",
    "route": "follow-up",
    "class": "integration",
    "summary": "The handed-off release notes did not name the whole retired record call with its --tree, --batch and --brief-sha256 options, the end of the kept copy of a refused return, the one request a round takes, what an unattested in-session record files or the exit status at advise, and they placed retry, conflict and recovery under Progressive polish. Rewritten in this review for v1.11.0."
  },
  {
    "id": "F3",
    "route": "follow-up",
    "class": "escape",
    "summary": "A round that already has a request turns away a call with another host, model, effort or route with 'this round already has a different prepared request', which names no remedy, and a retry reviews the tree the round pinned; on main a round whose launch returned nothing could be launched again with any options. Stated with its routes in the kit guide, product 07 and the release notes; D014 item 1 (FUP-a4fdd0a0780bb430, open)."
  },
  {
    "id": "F4",
    "route": "follow-up",
    "class": "escape",
    "summary": "Two comments in scripts/worker.mjs describe the earlier recorder: the entry comment says record files a worker's returned text, and the exit rule's comment says a worker that returned no report exits nonzero, which holds only where record-input refuses. Left unchanged, since the file is read by the code identity the complete run judged; D014 item 2 (FUP-a4fdd0a0780bb430)."
  },
  {
    "id": "F5",
    "route": "follow-up",
    "class": "escape",
    "summary": "A self-review's pinned input carries the compiled packages and no harness snapshot, so node scripts/harness.mjs check and the authority evidence check report a missing snapshot there and the review worker compared the pins by hand. The kit guide and the release notes now state the limit; D014 item 3 (FUP-a4fdd0a0780bb430)."
  },
  {
    "id": "F6",
    "route": "follow-up",
    "class": "escape",
    "summary": "An in-session record's start and end are the time of recording and that time less the attested duration: the filed report reads 23:27 to 23:41 for a worker that ran from 23:24 to 23:38. D014 item 4 (FUP-a4fdd0a0780bb430)."
  },
  {
    "id": "F7",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "On Claude Code 2.1.337 the outside-write hook refused the session's own file write into the scratchpad the host printed, admitted a spawned worker's redirects into the same directory and refused that worker's removal of them, so the host-scratchpad grant again gives one destination two answers. D015 reopens WO-342-D029 (FUP-b6592b8000b51120, open)."
  },
  {
    "id": "F8",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "docs/planning/sequence.md measures 18,330 bytes on main, 302 past the acceptance of 18,028 recorded on 2026-11-16, and the meter reports it as a budget breach in this checkout; the file is main's and the acceptance is a planning dispatch's. D016 reopens WO-117-D013 (FUP-9ada0dd67e9fd3e4, open)."
  }
]

<!-- dotln-findings:end -->

The classes rest on these readings. F1 arose from integrating `main`. F2 arose in preparing the release: the order gives the release surfaces to the final review, and the notes met criterion 6's own sentence at the verification. F3 to F6 were in the verified subject, and the first verification attacks the whole change, so each is an `escape`. F7 lies in the outside-write hook and F8 in a planning file on `main`, and this order touches neither. None is blocking. F1 and F2 are fixed here and stay listed once. F4 to F8 lie outside the criteria and break no behavior `main` had. F3 changes something `main` allowed, and the table above says why it is a follow-up all the same: the order's contract binds a request before launch, no criterion states the lost route, the recovery `main`'s guide names still works, no failed launch on record was repeated with other options, and the four session completions on record used the call that criterion 6 retires.

## Instruments and limits

- **Probes.** Each ran alone, and no test-runner gate ran beside the complete run and the document gate. The retired call's two levels ran under `node scripts/harness.mjs bounded`. The two refusals of a round's second request were the public command's own, on the recorded round: other options at exit 2, and the first options at exit 1 once the report existed. Scripts of mine in session scratch counted the journals' launches and compared the order's row IDs with the suite's. They printed counts and no journal text.
- **Checks.** `node scripts/harness.mjs check`, `npm run format`, `npm run publication:check`, `npm run plan -- check` and `npm run release -- check-surfaces --local` exited 0 after the last edit. The surface check includes the project's own test that each package refuses publication, by a dry run that each package refused. `npm run meta` reports one budget breach, the planning sequence document at 18,330 bytes against an acceptance of 18,028. Planning passes on `main` wrote it, this order does not touch the file, and D016 gives it to the next planning pass (finding F8).
- **Not run.** The judged-base controls, the verification's twelve probes at the integrated tree, a live launched review at the integrated tree, and the scenario rows printed case by case. A failed launch followed by other options was not reproduced: I read its path and observed the refusal on a recorded round.
- **The instruments are the candidate's.** The hooks that recorded this session, its writer reservation and its worker count were regenerated by this order and the integration. The recorder that filed the live review is the candidate's. `npm run test:docs`, which judges this report, runs the order's changes to the document check.
- **The dispatch bound.** Standing at this report's cutoff was 95 h 48 min of 101 h 33 min, with one complete run of three.
- **A refused write.** The session's write of a notes file into the scratchpad the host printed was refused as an outside-project write. The notes went to session scratch instead ([D015](../../evidence/WO-300/decisions.md#wo-300-d015--the-host-scratchpad-grant-again-gave-one-directory-two-answers)).

## Terms screen

`node scripts/terms.mjs branch` screened 112 changed files, this report, the pull request's body, the release notes and the new decisions included. It found 0 refuse-mode and 0 context-mode lines, so I read 0 lines in context mode.

## Process cost

The session's usage at entry was 115,663 tokens and at this report's cutoff, 2026-12-07T00:26:31Z, 101,720,919 tokens, from the host transcript's message usage, for this dispatch alone. Dollars are unknown. The meter's block in the pull request's body, taken eleven minutes earlier, gives the reviewer 1 h 45 min of wall clock against 2 h 57 min for the executor and 0 h 46 min for the verifier. The session ran at `max`, which the operator selected, where the order recommends `high` for this role.

The largest costs were the complete run, 1 h 1 min of waiting that a new code identity owes, and the live review, one worker use of 240,136 tokens and 0 h 14 min. Relying on the fixtures and the nine launched reviews would have cost neither tokens nor time and left the session route unobserved on the release's own tree. The live review returned four findings and led me to two more, and four of the six changed what the release notes say. A second complete run to correct two comments and a test title would have cost about an hour for no behavior, so those are boarded.

## Goal alignment

Four traps could have changed what I did. The first was to take the green run and the verification's pass as the review. The NoOp there is a pass recorded straight after the integration. I judged the release surfaces against the code instead and ran the route the verification named as unread. The second was to return the order on what its own criteria remove, or on the message for a round's second request. I classed each by the order's rules, stated each where a session and an upgrader read it, and put the one open judgment first in this report for the owner. The third was to correct source myself and certify it. I changed documents only. The fourth was to work around a refused write. I did not, and I left the worker's four files where the stop kept them.

The outcome matched: a pass on six criteria at a freshly judged identity, release notes that state what an upgrade changes, and eight follow-ups with their records.
