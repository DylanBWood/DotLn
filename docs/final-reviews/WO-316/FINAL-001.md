# WO-316 final review FINAL-001

**Actor attestation:** {"harness":"claude-code","harnessVersion":"2.1.334","model":"claude-fable-5-2","effort":"max","source":"claude-session-readback"}

The reviewer ran in Claude Code 2.1.334, the version the session's hook
observed and the briefing printed. The model was `claude-fable-5-2`. The
effort was `max`, read from `CLAUDE_EFFORT`, which is the selected effort and
not the effective one. The order recommends `high` for the reviewer. The
operator selected `max` for this session, and the attestation records that
value.

**Process cost:** entry 244,603 tokens; handoff 45,249,461 tokens; source claude-transcript-message-usage

Both readings come from `node scripts/harness.mjs usage` in dispatch scope.
Entry was read at 2026-12-02T19:12:34.762Z and handoff at
2026-12-02T19:50:53.956Z, before the document gate and the publication.
44,436,339 of the handoff total is cached input read again on each turn,
625,434 is cache writes and 187,294 is output. Dollar cost was unavailable.
The session launched no worker and re-tasked none (0 of a cap of 20).
Dispatch standing at that reading was 0 h 39 min of 8 h 0 min, with no
complete run started.

**Verdict:** pass. All three criteria are met at code identity
`d37988cf64141c7f58baa3d04a898682ced7cc581f3bbb3807dbc5ca19134e96`.
Integration took in nothing, the release surfaces are prepared, and no
finding blocks. This review lists one finding of its own, which it boarded.

## Subject and integration

- Order:
  [WO-316](../../work-orders/WO-316-a-prepared-releases-decision-has-a-title-an-update-that-cannot-finish-names-what-is-in-its-way-and-the-follow-ups-command-says-what-a-request-holds.md),
  a patch for v1.9.1, in the `final-review` phase on branch `wo-316`.
- Verification sequence: [VER-001](../../verifications/WO-316/VER-001.md),
  pass. There was no repair.
- Both bases are one commit. VER-001 judged against
  `01da6a1ad51005a64e5fb4701fbccbac8a1d9be7`, and
  `npm run worktree -- integrate WO-316` fetched origin and reported that the
  worktree is not behind `main`: `origin/main`, `main` and `HEAD` are that
  commit. No path conflicted, so none was resolved.
- Carried forward: every claim of VER-001. No byte of the code it judged has
  changed. `gateCodeIdentity` on the working tree returned `d37988cf…5e96`
  after this review's edits, the identity of the complete review row recorded
  at 2026-12-02T17:15:21.507Z (43 suites, 118 tasks, 0 h 55 min). The review
  reuses that row and started no complete run.
- Tags: `v1.9.0` peels to the base locally and on origin. Neither holds
  `v1.9.1`, so the prepared target meets no collision.
- Checks on the integrated result: each criterion's cases alone, three
  probes, the export case that reads the guide's links, and the document gate
  after the last document edit. The commands and results are in
  [the review's runs and probes](../../evidence/WO-316/final-review-001/results.md).

The review changed no source and no test. It edited one standing document,
`docs/KIT.md`, and wrote records: four decisions, the probe files, this
report, the pull-request body and the release notes.

## Criteria

**Criterion 1:** met. The two new cases of
`scripts/test-release-preparation.mjs` ran alone with the three existing
cases beside them: 11 pass, 0 fail. Each new case runs
`npm run release -- prepare --local`, one in a root whose heading holds the
placeholder and one whose target collides, and checks that the heading names
the target, that no rejected option's reason holds another order's number,
and that a preparation whose target is current leaves the decisions file
byte for byte. The order's own first decision is a use of it: the executor's
preparation wrote `## WO-316-D001 — Assign application target v1.9.1`. The
review then ran the path VER-001 named as not run, a preparation without
`--local`, in two fixture roots with no local tag and a bare origin that
holds the baseline: 20 of 20 checks. Both headings are titled, no string
anywhere in either decision names another order, and a second preparation
left the file's bytes alone.

**Criterion 2:** met. The new case of `scripts/test-launchpad-update.mjs` ran
alone with the existing case of a clean fast-forward: 8 pass, 0 fail. A
tracked edit and an untracked file are each named with the remedy, the
command exits 1 with `main` at its commit, both names of a rename are listed,
and a clean checkout finishes. The review's probe called `finishUpdate` on
shapes VER-001 had not tried: 26 of 26 checks. A staged and unstaged edit of
one file, an unmerged path, an untracked directory, a file replaced by a
symlink, and names holding a line break or a quote each gave the opening
line, Git's own status bytes and the remedy, with `main` unmoved. The large
listing VER-001 named as not run was 20,000 untracked files: the refusal
listed every one in 880,130 bytes, and the command's error output carried it
whole through a pipe, with the remedy last.

**Criterion 3:** met. The two new cases of `scripts/test-process-debt.mjs`
ran alone: 7 pass, 0 fail. The usage names the seven fields, the six statuses
and the batch form; a seven-field request at the current revision applies;
an eighth field is refused and the register is unchanged. The command itself
printed the three usage lines and exited 1. The usage, the validator in
`scripts/lib/planning-followups.mjs` and the guide's paragraph name the same
fields and statuses. The review also used the form it describes: its four
dispositions below went in as one batch of seven-field requests under one
`expectedRevision`, and the command applied them.

None of the order's grounds for return applies. No scenario or required suite
fails at this identity, there is no earlier blocking finding to reproduce, no
counterexample on supported input was found in what the order adds, nothing
regresses against `main`, and the diff adds no suppression of a lint or type
check. The review saw no credential, secret, internal address or private
identifier in the diff or in its own records. Where a source came from is the
operator's to judge.

## What the verification named as unread

VER-001 listed what it had not run or read for this review.

- **Preparation from remote tags, and a large dirty listing.** Run, under
  criteria 1 and 2 above.
- **Windows and other Git versions.** Not run here either. The host is macOS
  27.0.1 with Git 2.55.0. The refusal's listing is Git's output, so its
  quoting of a name is that Git's.
- **The JSON companions of the round reports, and the traced-consumers tables
  of the two round 2 reports.** Read. Each of the six companions agrees with
  its report on the reviewed tree, the findings by severity and the rechecks:
  round 1 found the same export defect twice, as a blocking finding of the
  consistency and the combined reviewer, and one design note; round 2 held
  both fixes and found nothing. The two round 2 tables trace the
  generated commands page, the export's link rewrite, the fixture manifests,
  the decision writer, the refusal, the usage, the register row and the
  release records, and each row agrees with what this review ran or read.
- **WO-288's worktree.** Read, and nothing run in it. It holds earlier forms
  of the three messages, worded differently: the refusal there lists names on
  one line and the usage is one line. Both branches changed the same lines,
  so that order's integration will meet them, and the order's second known
  issue already says this order's cases decide. That a merge would conflict
  is an inference from the two texts; no merge was tried.
- **Other writers of a core order number into an instance.** Searched, with a
  stated boundary, and two found. This is finding F1 below.

## Release surfaces

- **Target.** v1.9.1, a patch above the observed v1.9.0. `npm run release --
  prepare` read origin's tags and reported the target current. The README's
  release claim and the order's heading carry it.
- **Release notes.** Written in this review:
  [RELEASE-NOTES.md](RELEASE-NOTES.md). Its Read before upgrading names the
  three messages, as the order's write-back duty asks, with the one thing an
  operator may notice in each: a longer refusal, a titled heading with its
  anchor, and a three-line usage.
- **Pull-request body.** [PR.md](PR.md), with the meter block release
  preparation wrote as its last block.
- **Kit guide.** The order's two write-backs are in place and read as the
  current state: the follow-up register's bullets with a paragraph on the
  seven fields under The commands a pass runs, and the bullet on a dirty
  checkout under Take a starter update. Each is a replacement of the passage
  it changes, with its decision linked, and neither adds a dated account. The
  step's marker sentence and the generated commands page still say that a
  refused finish names the fact, which remains true.
- **Other standing documents.** The README's release line, the order's
  heading and one entry of `docs/siblings/tag-observations.json` each changed
  by a replacement or an added data entry written by its command.
- **Generated pages.** `npm run sync` and `npm run publication:check` report
  every page current. The commands page differs from `main` in its version
  alone.
- **The previous release's records.** `docs/control/release-history.json`,
  the starter's refresh receipt and the siblings page record v1.9.0, which
  closed before this order was activated. They are bookkeeping this branch
  commits first, as the branch before it committed the record of v1.8.1.

The review made one edit to a standing document. In the guide's section on
taking upstream updates, three decision links of WO-282 stood in a paragraph
of their own after the last subsection. A follow-up from that order's review
asked the next order that wrote into the guide to move each onto the
Decisions line of its subsection, and this order wrote there. The review
moved them and labeled each by what it decided
([WO-316-D010](../../evidence/WO-316/decisions.md#wo-316-d010--move-three-decision-links-of-wo-282-to-their-subsections-in-the-kit-guide)).
The targets are unchanged, the export treats a link by its title and not its
place, and the export case that reads the guide's links passed after the
edit.

## Follow-up rows

The completion advisory matched twelve pending rows to this change, and the
listing matched thirteen once the review's evidence existed. The review
disposed four and left nine
([WO-316-D011](../../evidence/WO-316/decisions.md#wo-316-d011--dispose-four-follow-up-rows-this-change-met-and-leave-nine-it-only-matched)).

| Row | Source | Disposition | Why |
| --- | --- | --- | --- |
| FUP-006dca0456304cdc | WO-298-D016 | open | The seam was met again: the guide's two new decision links lacked the Core evidence title in round 1, and the executor titled them. |
| FUP-9f7e5bd9a023ab45 | WO-282-D023 | deferred | Its condition occurred. Its link move is done; the suite case it also asks for is not written. |
| FUP-3285bd4a53c4c3e9 | WO-277-D012 | deferred | Its condition occurred. The page's side was delivered by WO-277's repair; the preview's side is left. |
| FUP-0272bb45029d327c | WO-297-D005 | open | Its condition occurred on 2026-11-29, before this order, and nothing has taken it up. |

The nine left are matched by a file's name and their conditions have not
occurred. Two carry a reading the decision records: the commands page
changed in its version alone, which is not the change FUP-0b9d1ba5052aa2b7
waits for, and the sync suite's recovery case passed with a release record
that names v1.9.0, so FUP-2a3442fb0e568755 stays deferred.

## The verification's finding

VER-001 listed one finding, a follow-up: the usage and the request validator
each keep the lists of fields and statuses by hand. The executor had boarded
it at handoff as
[WO-316-D006](../../evidence/WO-316/decisions.md#wo-316-d006--keep-the-export-links-usable-and-record-the-usage-maintenance-note)
and FUP-7a051b4fad417bb5, deferred until either list changes or the two
disagree. Neither has happened, and the row stays as it is. It is the
verification's finding and is counted in its block, so this report does not
list it again.

## Actors and effort

The order declares executor `xhigh`, verifier `xhigh` and reviewer `high`.
The kit orders effort low, medium, high, xhigh, max
(`scripts/resume.mjs`), so `max` meets each minimum.

| Role | Source of the actor | Harness and version | Model | Effort | Epistemic source | Declared minimum | Meets it |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Executor | `ImplementationReady` event; there is no repair | codex-cli 0.173.0 | gpt-6.2-astra | max | codex-session-readback | xhigh | yes |
| Verifier | VER-001's header and the `VerificationCompleted` event, which agree | claude-code 2.1.334 | claude-opus-5-5 | max | claude-session-readback | xhigh | yes |
| Reviewer | this report's header, the intended completion actor | claude-code 2.1.334 | claude-fable-5-2 | max | claude-session-readback | high | yes |

`docs/control/current.md` reports `Effort drift: none` for the order.

## Terms screen

`node scripts/terms.mjs branch` screened the 33 changed files and listed 0
refuse lines and 0 context lines, so there were 0 lines to read.

## Process cost

The cost line above gives the counters. Three choices set most of the cost.

- The review ran the criteria's cases and its probes twice, once to judge
  and once so the record holds the exact commands and the kept files' own
  output. The second pass took under two minutes of bounded runs.
- It reused the complete review row instead of starting a run of about 0 h
  55 min, because it changed no source.
- It kept its three probes as files beside the results. They cost one
  directory in the order's evidence and let a reader run each check again.

The previous order's final review took 0 h 48 min by the control log. This
one stood at 0 h 39 min at the reading above, with the document gate, the
result and the publication still to run.

## Goal alignment

Four traps would have changed what the review did.

- Taking the verifier's pass and the standing rows as the verdict. The review
  ran each criterion's cases alone and probed the two paths nobody had run.
- Promoting a preference to a blocker. The two other writers of a core order
  number are outside the criteria and as on `main`, so they went to a
  follow-up, as the order's own grounds say.
- Fixing in review. The review changed no source. Its one edit of a standing
  document moves three links and changes no statement about the kit.
- Shaping the release text from the previous order's. The title, the body and
  the notes were written from the publication contract, the reader profiles
  and this change.

The NoOp for the link move was to defer the row again. Its condition had
already occurred twice with nothing moved, so the review made the move. The
outcome matched: the criteria are judged from the review's own evidence, one
finding is boarded and none blocks.

## Findings

One finding, a follow-up. It is `new-scope`: the two writers are no part of
the verified subject, which is the change to three messages, and the order
itself says no other module was read for them. Neither breaks a behavior
`main` had.

F1. The order's first known issue reopens when an instance's record holds
another order number of core's. Two texts the kit writes into an instance do.
The generated history page names `WO-190` on two lines of its Sources and
limits section: the review ran the index generator in an archive copy of the
exported starter and read the page it wrote. And a release lists an
instance's order that committed no reviewed notes under a label that says it
predates `WO-024`: the review read that in `scripts/release.mjs`, and WO-282's
final review recorded it from a run in a kit root. The search covered the
string literals of the 241 non-test scripts and read each such line in the
ten modules that write an instance's pages and records; it did not read
core's own evidence and probe scripts line by line. Boarded as
[WO-316-D012](../../evidence/WO-316/decisions.md#wo-316-d012--board-two-more-places-where-the-kit-writes-an-order-number-of-cores-into-an-instance)
and FUP-ba25b2c1ac234e91, untriaged for planning.

<!-- dotln-findings:start -->

```json
[
  {
    "id": "F1",
    "route": "follow-up",
    "class": "new-scope",
    "summary": "Two texts the kit writes into an instance still name an order of core's: the generated history page (WO-190, twice) and the release entry of an order with no reviewed notes (WO-024); boarded as WO-316-D012 and FUP-ba25b2c1ac234e91."
  }
]
```

<!-- dotln-findings:end -->

## Proposed title, body and readiness

Title:
`:speech_balloon: Name the paths that keep an update from finishing, title a prepared release's decision, and list a follow-up request's fields in the usage`

Body: [PR.md](PR.md). Release notes: [RELEASE-NOTES.md](RELEASE-NOTES.md).

Remaining deviations and open questions: none that the operator must decide.
Windows and other Git versions are untested, and the follow-ups above are
planning's.

The branch is ready for the operator's review. After this result is recorded
the review commits the reviewed state in three commits (the previous
release's records, the change with its tests and guide, and the order's
records) and opens the pull request. It does not merge.
