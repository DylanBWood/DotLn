# WO-316 decisions

## WO-316-D001 — Assign application target v1.9.1

```json
{
  "id": "WO-316-D001",
  "date": "2026-12-02",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.9.1, the next patch above the observed release baseline v1.9.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.9.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "patch classification declared in docs/work-orders/WO-316-a-prepared-releases-decision-has-a-title-an-update-that-cannot-finish-names-what-is-in-its-way-and-the-follow-ups-command-says-what-a-request-holds.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision."
}
```

## WO-316-D002 — Show Git's status lines in the update refusal

```json
{
  "id": "WO-316-D002",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Include the untrimmed output of the existing porcelain status check in the dirty-checkout refusal. Keep Git's path quoting, rename notation and status columns, followed by the recovery instruction.",
  "evidence": [
    "scripts/launchpad.mjs finishUpdate checks the checkout before reading origin and again before importing the fetched commit. Both checks use the same readiness function.",
    "A bounded two-arm comparison used a rename to a path containing a space, a Unicode filename and a filename containing a line break. The line-oriented status displayed the rename on one line and escaped the line break. NUL-delimited status returned the two rename paths separately and the literal line break inside the filename.",
    "The update finish fixture starts behind its local origin. It observes the refusal's exit status and main commit, lists a tracked file, an untracked file and a rename, then finishes cleanly."
  ],
  "rejected": [
    {
      "option": "Print only the existing dirty-tree sentence",
      "reason": "The operator would still have to run git status to find the work to clear."
    },
    {
      "option": "Decode NUL-delimited entries and join their raw names",
      "reason": "A joined raw name containing a line break occupies two display lines. Git already renders each status entry for a human reader."
    }
  ],
  "reopenWhen": "An input listed by Git is missing or ambiguous in the refusal, or the update changes a dirty checkout."
}
```

At base `01da6a1ad`, the entire diagnostic for the modified `README.md` and for the untracked `local draft.txt` was:

```text
error: update --finish requires a clean tree; checkout is dirty
```

The amended command produced these bytes in a local fixture with both paths:

```text
error: update --finish requires a clean tree; checkout is dirty
 M README.md
?? "local draft.txt"
Commit, move or remove the listed paths, then run the same command again.
```

The isolated case `update finish names dirty paths` in `scripts/test-launchpad-update.mjs` produced the following controls. Each used `node scripts/harness.mjs bounded -- node --test --test-name-pattern` against one case.

| Input or fault | Observed result |
| --- | --- |
| Base, tracked modification alone, then untracked file alone | Each name assertion failed with the diagnostic above. Both commands exited 1 with `main` still at its original commit. |
| Base, staged rename beside an untracked file | The path assertion failed with the same diagnostic. |
| Base, clean checkout behind origin | The finish succeeded and `main` reached the incoming commit. |
| Fault, turn the dirty-tree exception into an advisory | The preservation assertions failed with `dirty finish moved main`. |
| Fault, refuse the clean checkout as dirty | The success assertion failed with `finish clean main: error: update --finish requires a clean tree; checkout is dirty`. |

The candidate passed all six subcases, including the rename and the clean retry.

## WO-316-D003 — Show the request form in follow-up usage

```json
{
  "id": "WO-316-D003",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Keep the forms a usage error already lists. Add the seven request fields, the six disposition statuses and the array form for a batch. Document where the two revision values come from and how status determines reopenWhen and targets in the kit guide.",
  "evidence": [
    "scripts/refute-plan.mjs routes an array to disposeFollowups and an object to disposeFollowup. scripts/lib/planning-followups.mjs checks the exact request keys, the register and source revisions, the status and the status-dependent fields.",
    "The process-debt fixture calls the command entry point with an invalid flag combination, a request file written from the current listing and a request with an eighth field."
  ],
  "rejected": [
    {
      "option": "Refer the operator to the validator source",
      "reason": "The usage is where the operator learns how to correct the call."
    },
    {
      "option": "Change which fields the validator accepts",
      "reason": "The request issued by the current listing already applies, and the documented request shape admits exactly seven fields."
    }
  ],
  "reopenWhen": "The request validator or the batch contract changes, or a field or status in the usage disagrees with an accepted request."
}
```

At the base, `npm run plan -- followups --touching --all` printed the first line below. The candidate printed all three.

```text
usage: plan followups [--all] [--cursor <cursor>] | --sync | --show <FUP-id> | --apply <request.json or batch.json> | --touching [<path or WO-NNN>…] [--cursor <cursor>] | --touching --work-order <WO-NNN> [--cursor <cursor>] | --export <file> [--all]
Each --apply request has exactly seven fields — expectedRevision (the register revision), id, sourceRevision (the row's source revision), status (open, deferred, allocated, declined, duplicate or settled), reason, reopenWhen and targets.
A batch is a nonempty JSON array of requests with the same expectedRevision.
```

The `followups usage describes request` and `followups apply accepts the seven` cases of `scripts/test-process-debt.mjs` ran one at a time under the bounded Node test wrapper.

| Input or fault | Observed result |
| --- | --- |
| Base usage | The three assertions failed on the missing word `expectedRevision`, the missing status `open` and the missing description of an array or list of requests at a common revision. |
| Base request files | The seven-field request at the current revision applied. The request with `at` as its eighth field was refused and the register retained its revision. |
| Fault, require `at` as an eighth request key and leave the usage alone | Applying the seven-field request failed with `stale register revision or request shape`. The eight-field refusal assertion failed with `Missing expected rejection.` The stored disposition already gets its timestamp from the command. |

Both candidate cases passed.

## WO-316-D004 — Name both kinds of prepared release decision

```json
{
  "id": "WO-316-D004",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Give the assignment and collision decisions titles derived from the versions in the preparation plan. Explain the purpose of each record in its own release context. Prepare the patch locally because the changed commands ship as kit scripts.",
  "evidence": [
    "The local release command in two WO-099 fixture roots read an annotated v0.13.2 baseline. The placeholder and the colliding v0.13.2 target each produced v0.13.3 and exactly the heading and reason exercised by the focused cases.",
    "Production preparation of WO-316 assigned v1.9.1 above the ancestral local v1.9.0 release. The generated assignment is D001.",
    "At step 1, evidenceSources(process.cwd()) had zero matches for scripts/lib/release-preparation.mjs, scripts/launchpad.mjs and scripts/refute-plan.mjs in authority, artifact-identity, verification, feedback and harness. The implementation changes no workspace package."
  ],
  "rejected": [
    {
      "option": "Rename historical decisions",
      "reason": "An assignment or collision supplies the title when it appends a new decision. A preparation at an already-current target preserves the existing file."
    },
    {
      "option": "Correct the title and reason in only one branch",
      "reason": "The independent assignment and collision controls each caught the omitted branch."
    }
  ],
  "reopenWhen": "Another preparation branch writes a decision, or a replacement decision writer changes the heading contract."
}
```

The two fixtures ran `npm run release -- prepare --local` through the mapped release command. The table quotes the heading and the rejection reason written in each case.

| Case | At base `01da6a1ad` | After the change |
| --- | --- | --- |
| Assignment heading | `## WO-099-D001` | `## WO-099-D001 — Assign application target v0.13.3` |
| Assignment reason | `The tag is the record and the roadmap's release history is generated from tags (WO-086); this decision keeps the base and the classification.` | `The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target.` |
| Collision heading | `## WO-099-D001` | `## WO-099-D001 — Retime application target v0.13.2 to v0.13.3` |
| Collision reason | `A version collision is recorded once, as this decision (WO-086); product documents and the README carry only the version claim.` | `This decision records the collision. The order heading and any README release claim carry the new target.` |

The two `local preparation writes a titled` cases in `scripts/test-release-preparation.mjs` ran separately under the bounded Node test wrapper. The control faults used copies under session scratch.

| Input or fault | Observed result |
| --- | --- |
| Base, placeholder or collision | Each heading assertion reported actual `'## WO-099-D001'`, expected `/^## WO-099-D001 — \S/u`. Each reason assertion reported actual `[ 'WO-086' ]`, expected `[]`. |
| Give only the collision a title and remove its core reference | The collision case passed. The assignment failed with the same bare heading and `[ 'WO-086' ]`. |
| Give only the assignment a title and remove its core reference | The assignment case passed. The collision failed with the same bare heading and `[ 'WO-086' ]`. |
| Base, prepare again after either decision | Both comparisons of the decision file's bytes passed. |
| Fault, skip the current-target return and always append | The repeated preparation failed with `preparing the current target changed the decisions file`. |

The candidate passed both title and reason checks and both repeat preparations.

## WO-316-D005 — Carry the generated operator page for the patch

```json
{
  "id": "WO-316-D005",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Carry the generated operator page for the prepared patch. Place the three upgrade notes in the handoff for the final reviewer's release edition.",
  "evidence": [
    "npm run sync regenerated operator-commands. The diff of docs/OPERATOR.md changes the version from v1.9.0 to v1.9.1. scripts/lib/operator-commands.mjs owns that page.",
    "The same sync reported the authority, artifact-identity, verification, feedback and harness evidence current. npm run publication:check passed.",
    "docs/final-reviews/README.md assigns the five-section release edition to the final reviewer. The Read before upgrading passage in handoff.md supplies the three changes for that section."
  ],
  "rejected": [
    {
      "option": "Edit the operator page directly or remint evidence by hand",
      "reason": "The version input to its generator changed. The edition checks found their registered inputs current."
    }
  ],
  "reopenWhen": "Integration retimes the patch or changes what an instance sees when it adopts the release."
}
```

## WO-316-D006 — Keep the export links usable and record the usage maintenance note

```json
{
  "id": "WO-316-D006",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Mark both new kit guide decision links for the existing upstream-pointer rewrite, and extend the export fixture to verify both. Keep the request and status wording under the named controls for this patch.",
  "evidence": [
    "Round 1 judged tree 1b46a77deaa555647c60af9d60aab2d575a6ff55 against 01da6a1ad51005a64e5fb4701fbccbac8a1d9be7. The criteria report found zero. Design found one maintenance note. Consistency and combined independently found the same broken-link defect.",
    "The export writes docs/KIT.md without core order evidence. kitDocumentBytes in scripts/launchpad.mjs redirects a link titled Core evidence to the instance's UPSTREAM.md. The two new links lacked that title and exposed missing relative files in an ordinary exported guide.",
    "The usage and validator currently agree on all seven fields and six statuses. No writer produces a mismatch in this candidate. The guard cases check a valid request and reject an extra field."
  ],
  "rejected": [
    {
      "option": "Ship the unmarked links",
      "reason": "Export would admit a guide with two broken links. The fix costs two link titles, two assertions in the existing export table and synthetic source headings."
    },
    {
      "option": "Refactor the validator's inventory in this patch",
      "reason": "It would change another module for a possible future wording regression. The current request and usage checks pass."
    }
  ],
  "reopenWhen": "An export loses either link's upstream destination or a later change alters the follow-up request shape.",
  "followup": "When the follow-up validator next changes its accepted request fields or status values, assess sharing those names with the usage formatter so the help cannot fall behind. Reopen on a changed list or an observed mismatch.",
  "roundFindings": [
    {
      "id": "exported-guide-links",
      "finders": [
        "consistency",
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "usage-validator-drift",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "recorded"
    }
  ]
}
```

## WO-316-D007 — Supply the result schema to direct reviewers

```json
{
  "id": "WO-316-D007",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "kind": "correction",
  "misread": "I treated the prompt rendered by the worker dry run as the complete return schema for direct workers.",
  "meant": "The prompt describes the findings and report. validateChangeReviewResult in packages/skeleton/src/change-review-protocol.ts also requires a top-level schemaVersion of 1.",
  "changed": "The criteria, design and consistency workers added the missing field to their existing responses. The combined worker received the field requirement before returning. All four original judgments recorded against the same tree.",
  "decision": "Supply the versioned result shape with the direct recheck briefs.",
  "evidence": [
    "worker record initially returned invalid-result: change review result shape for the three unversioned objects.",
    "The three restatements retained the workers' findings. worker record accepted zero criteria findings, one design note, one consistency finding and one combined finding with the corrected envelope."
  ],
  "rejected": [
    {
      "option": "Record the results as unstructured prose",
      "reason": "The structured records preserve the finding identifiers for recheck."
    }
  ],
  "reopenWhen": "The worker result schema changes or the direct route supplies it automatically."
}
```

## WO-316-D008 — Close the review ladder after both export rechecks

```json
{
  "id": "WO-316-D008",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Close the review ladder after the consistency and combined rechecks. The two reports confirmed their fixes on the same tree and returned zero new findings.",
  "evidence": [
    "Round 2 reviewed 2e7844f3229dc1d618f2b037c46fc34876eb3f38. The round-2-consistency and round-2-combined reports each marked its earlier F1 held.",
    "With synthetic source headings in scripts/lib/launchpad-fixture.mjs, the existing pinned export case failed on the unmarked guide with 'docs/KIT.md links the fields of a follow-up request to its upstream pointer'. With the two link titles, that case passed, including the source pointer and both destination labels.",
    "The follow-up register recorded FUP-7a051b4fad417bb5 as deferred. All seven decision fragments on the rechecked tree resolved, and the new row pointed to D006 with its source revision."
  ],
  "rejected": [
    {
      "option": "Launch a third round",
      "reason": "Round 2 required no further implementation or test edit."
    }
  ],
  "reopenWhen": "An acceptance scenario or a required gate produces a new failing result at this code identity."
}
```

## WO-316-D009 — Pass the final review at the verified code identity

```json
{
  "id": "WO-316-D009",
  "date": "2026-12-02",
  "dispatch": "resume: final review",
  "decision": "All three criteria are met and the review passes. Integration took in nothing, since origin's main is still the branch's base. The review changed documents only, so the complete review row at code identity d37988cf64141c7f58baa3d04a898682ced7cc581f3bbb3807dbc5ca19134e96 stands and no complete run is owed. The verdict rests on the review's own runs: each criterion's cases alone, and probes of the two paths VER-001 named as not run.",
  "evidence": [
    "npm run worktree -- integrate WO-316 reported that the worktree is not behind main. origin/main, main and HEAD are 01da6a1ad51005a64e5fb4701fbccbac8a1d9be7, the base VER-001 judged against. v1.9.0 peels to that commit locally and on origin. Neither holds v1.9.1, so the prepared target meets no collision.",
    "Criterion 1: 11 cases of scripts/test-release-preparation.mjs passed alone. final-review-001/prepare-remote-tags.mjs then ran the preparation without --local against a bare origin's tags: 20 of 20 checks, with both headings titled, no string of either decision naming another order, and a second preparation leaving the decisions file's bytes unchanged.",
    "Criterion 2: 8 cases of scripts/test-launchpad-update.mjs passed alone. final-review-001/finish-dirty-shapes.mjs tried six further dirty shapes: 26 of 26 checks. Each refusal was the opening line, Git's own status bytes and the remedy, with main unmoved. A listing of 20,000 untracked files came to 880,130 bytes and reached the command's error output whole.",
    "Criterion 3: 7 cases of scripts/test-process-debt.mjs passed alone. npm run plan -- followups --bogus printed the three usage lines and exited 1. The usage, the validator in scripts/lib/planning-followups.mjs and the guide's paragraph name the same seven fields and six statuses.",
    "gateCodeIdentity on the working tree returned d37988cf64141c7f58baa3d04a898682ced7cc581f3bbb3807dbc5ca19134e96 after the review's edits. git diff --check was clean, and the diff adds no lint or type suppression.",
    "final-review-001/results.md holds each command and its result. It names what was not run: Windows, and any Git version but 2.55.0."
  ],
  "rejected": [
    {
      "option": "Start a fresh complete run for the review",
      "reason": "A complete row is keyed by code identity, which holds no path under docs/. The review edited documents only, and the identity is the one the row judged."
    },
    {
      "option": "Rest the verdict on VER-001's pass and the standing rows",
      "reason": "The order gives the final review the integration, the release surfaces and what the verification left unread. Two of those were paths nobody had run: preparation from origin's tags and a large dirty listing."
    }
  ],
  "reopenWhen": "A case of the three criteria or a required suite fails at this code identity, or an instance meets a prepared decision without a title, a refusal that omits a dirty path, or a usage the validator contradicts."
}
```

## WO-316-D010 — Move three decision links of WO-282 to their subsections in the kit guide

```json
{
  "id": "WO-316-D010",
  "date": "2026-12-02",
  "dispatch": "resume: final review",
  "decision": "In the kit guide's section on taking upstream updates, move WO-282's three decision links out of the paragraph they shared and onto the Decisions line of the subsection each one's passage is in, and label each by what it decided. The paragraph that held them is removed. No sentence about the kit's behavior changes, and no source or test changes.",
  "evidence": [
    "FUP-9f7e5bd9a023ab45, from WO-282-D023, asks the order that next writes into the guide to make this move. WO-316 rewrote that section's bullet on a dirty checkout and added a Decisions link there, and the three links still stood in a paragraph of their own after the last subsection. Commits e544feaee and 0db856a4f had also changed lines of the section, on 2026-11-17 and 2026-11-18, without the move.",
    "Each passage is in the subsection the row names: the line on which side of the harness manifest to keep is under What the preview shows, the grafts bullet under A file both sides changed, and the comparison of the prior, incoming and pending kits' runtime files under Core's own update of the starter.",
    "The three link targets are unchanged. The export rewrites a guide link by its Core evidence title and never by its place (kitDocumentBytes in scripts/launchpad.mjs), and none of the three carries that title before or after the move.",
    "The export case of scripts/test-launchpad-export.mjs that reads the guide's links passed after the edit: 4 of 4 cases selected by 'WO-074 criterion 1'. docs/KIT.md is outside the code identity.",
    "No program or test names the three old labels. A search of the repository's .mjs, .ts, .json and .md files found them in docs/KIT.md alone."
  ],
  "rejected": [
    {
      "option": "Leave the paragraph and defer the row again",
      "reason": "The row's condition had occurred on two earlier edits of the section and nothing moved. The move is three links in a file this order names for its write-back."
    },
    {
      "option": "Give the three links the Core evidence title while moving them",
      "reason": "That changes how an export carries them. One treatment for every carried link is FUP-006dca0456304cdc's to choose."
    }
  ],
  "reopenWhen": "A passage of that section moves to another subsection, or the treatment chosen for carried links changes how these three are written."
}
```

## WO-316-D011 — Dispose four follow-up rows this change met and leave nine it only matched

```json
{
  "id": "WO-316-D011",
  "date": "2026-12-02",
  "dispatch": "resume: final review",
  "decision": "Of the thirteen pending rows the follow-ups listing matches to this change, dispose four and leave nine. FUP-006dca0456304cdc stays open, with this order added to the times its seam was met. FUP-9f7e5bd9a023ab45 is deferred for the half of it that remains, a suite case, now that its links are moved (WO-316-D010). FUP-3285bd4a53c4c3e9 is deferred again under a condition that names what is left of it. FUP-0272bb45029d327c is opened for planning, because its condition occurred before this order began.",
  "evidence": [
    "npm run plan -- followups --touching listed twelve rows at handoff and thirteen once the review's evidence was written, at register revision 2a6b3b8979c93e77b8eb78797781c843e93b21b1ba44a38ca155181c4cbe9b40. The thirteenth, FUP-36cba50d2b4a74dd, matches the base name of the review's own results file and nothing else. WO-316-D012 then boarded FUP-ba25b2c1ac234e91, this review's own, which stays untriaged for planning. The four dispositions went in as one batch, in the seven-field form the usage gives, and the register's revision after it is 3841b992dd63957138e553eddb78e8d73183e97ba89f75081e729d5243dd1bc4.",
    "FUP-006dca0456304cdc (WO-298-D016): in round 1 the guide's two new decision links lacked the Core evidence title, and an export would have carried them broken. The consistency and combined reviewers found it. The executor titled both and extended the export case (WO-316-D006). WO-294, WO-335 and WO-292 met the same seam before this order.",
    "FUP-9f7e5bd9a023ab45 (WO-282-D023): its condition names an order that writes into the guide's section on taking upstream updates, and this order did. WO-316-D010 does its second half. Its first half asks for a suite case over what a release reads of an instance's notes. No file of this change is the release's note reader, and no such case exists.",
    "FUP-3285bd4a53c4c3e9 (WO-277-D012): its condition names the next change to the update guidance in the guide, and this order rewrote the bullet on a dirty checkout. WO-277's own repair delivered the page's side of the row (WO-277-D015): the take-release step says to run git rm where the checkout finds no file. The preview's side is left: it prints 'both changed: <path>' for an edited file and a deleted file alike (scripts/launchpad.mjs).",
    "FUP-0272bb45029d327c (WO-297-D005): its first condition is a release close that refreshes the starter at v1.4.1. docs/siblings/README.md lists that receipt at 2026-11-29T18:36:07.343Z, after the row was deferred at 07:05Z that day. WO-297-D005 is named only in WO-297's own evidence, final review and pull-request body, the decisions index and the register, so nothing records the episode it asks for. This order did not open its seam.",
    "Left, each matched by a file name alone and with a condition that has not occurred: FUP-197d2df229999795, FUP-2d104bb644bc094c and FUP-5e8613230ee9c07c (WO-276), FUP-ed709688ea483bd1 (WO-277-D017, the update's reading of both-changed files, which this order does not change), and the untriaged FUP-f6686358b769fef3 (WO-297-D012) and FUP-36cba50d2b4a74dd (WO-298-D017), which are planning's to triage.",
    "Left with a reading recorded. FUP-0b9d1ba5052aa2b7 (WO-277-D004) reopens with the order that next changes the commands page. The page's one difference from main is the version its generator takes from the README's release claim, which every release preparation moves. No step, sentence or link of the page changed, and none of the row's three facts. FUP-2a3442fb0e568755 (WO-277-D005) reopens if the sync suite's recovery case fails on a tree whose release record names a tag the roadmap's table lacks. This tree's record names v1.9.0 and the complete run passed. FUP-7a051b4fad417bb5 is this order's own, deferred at handoff and judged by VER-001 as its finding F1: the validator's lists and the usage's have not changed since."
  ],
  "rejected": [
    {
      "option": "Settle FUP-9f7e5bd9a023ab45",
      "reason": "Half of it is done. The suite case it asks for is not written."
    },
    {
      "option": "Leave FUP-0272bb45029d327c deferred because this order did not cause its condition",
      "reason": "A deferred row whose condition has occurred is out of planning's queue with nothing left to bring it back. The completion advisory gives the final review a listed row whose condition occurred."
    },
    {
      "option": "Dispose the nine matched rows as well",
      "reason": "A match on a touched file's name is a pointer and no evidence about the row. Their conditions have not occurred and this change did not open their seams."
    }
  ],
  "reopenWhen": "A disposed row's reason is shown wrong by its own source, or a row left here is found to name something this change altered."
}
```

## WO-316-D012 — Board two more places where the kit writes an order number of core's into an instance

```json
{
  "id": "WO-316-D012",
  "date": "2026-12-02",
  "dispatch": "resume: final review",
  "decision": "Record that the order's first known issue has its answer, and board it. The order removed core's order number from the decisions a release preparation writes and left other writers unread, to reopen when an instance's record holds another. Two do: the generated history page of every instance, and the release entry of an instance's order that closes without reviewed notes. Neither is in this order's criteria and both behave as on main, so the review changes no source and files a follow-up.",
  "evidence": [
    "final-review-001/instance-history-page.mjs ran the index generator in an archive copy of the exported starter's HEAD, whose generator has this worktree's bytes. It exited 0 and wrote a 40-line docs/work-orders/HISTORY.md. WO-190 is the only order number on the page, on two lines of its Sources and limits section. The source is renderSources in scripts/work-orders.mjs, which historyPage calls for every root.",
    "scripts/release.mjs: legacyReleaseNotes lists an order under 'Fallback: no reviewed notes for <order> (predates WO-024)'. activatesNotesContract switches the release-note contract on for core's root alone, so an instance's order whose merge changes no RELEASE-NOTES.md takes that label. This review read the source and did not run it. WO-282's final review ran the release's reader in a kit root on 2026-11-16 and recorded that label for an order without notes (docs/evidence/WO-282/final-review-001/release-note-entries.json).",
    "The search's boundary: of the 241 non-test scripts under scripts/ and scripts/lib/, 33 hold 155 lines with a core order number in a string. The lines of the ten modules that write an instance's own pages and records were each read. The evidence, probe and qualification scripts core runs for its own orders, and the planning migrations in scripts/lib/plan-continuation.mjs, were classed by file name and not read line by line. final-review-001/results.md lists what each read line does."
  ],
  "rejected": [
    {
      "option": "Change the two writers in this review",
      "reason": "They are source outside the order's three messages. A reviewer's source change would also owe a fresh complete run and a verification of the reviewer's own fix."
    },
    {
      "option": "Return the order to repair for them",
      "reason": "Criterion 1 covers the decisions a local preparation writes, and they hold. Neither writer changed from main, and the order's own text sends anything outside its grounds to a follow-up."
    }
  ],
  "reopenWhen": "An instance reports an order number of core's in a file the kit wrote for it, other than these two.",
  "followup": "Planning, priority low: take core's order numbers out of two things the kit writes into an instance. (1) The generated history page's Sources and limits section names WO-190 on two lines in every instance (renderSources in scripts/work-orders.mjs). (2) A release lists an instance's order that committed no reviewed notes under 'Fallback: no reviewed notes for <order> (predates WO-024)', and labels historical notes 'predates WO-024's release-note edition' (scripts/release.mjs). Say what each line means without the number, or write the number in core's root alone. Check: the history page an exported instance generates, and the entries its release reads for an order with no notes, hold no order number but the instance's own. Reproduction of the first: docs/evidence/WO-316/final-review-001/instance-history-page.mjs."
}
```
