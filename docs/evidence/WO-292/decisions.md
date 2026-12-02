# WO-292 decisions

## WO-292-D001

The 17 controls below ran before any production edit at base `a1e599bef`.
Each invocation selected one case in `scripts/test-target-worktree-start.mjs`
through `node scripts/harness.mjs bounded -- node --test --test-name-pattern`.
The fixture ran its own launchpad CLI and installed target hook. Temporary
faults applied only inside disposable fixture processes. The table retains
the failing output that distinguishes each control, with temporary checkout
paths omitted.

| Case | Base | Failing control and output |
| --- | --- | --- |
| 1.01, legacy levels | Failed | The installed hook returned `DOTLN_TARGET_REFUSED: compiled authority does not permit transport.ssh`. |
| 1.02, legacy written line | Failed | The only line was `harness emit: 27 generated surfaces; local-terms list: unavailable`. The target line count was 0. |
| 1.03, differing levels | Failed | The hook returned `compiled authority does not permit transport.ssh` after the launchpad emit. |
| 1.04, current guards | Passed | Emitting every target produced `a current guard was rewritten`. The bytes matched, but the deliberately old modification time changed. |
| 1.05, gone directory | Passed | An unconditional target emit propagated `ENOENT: no such file or directory, lstat` and exited 1. |
| 1.06, gone directory named | Failed | The only line was the launchpad's 27-surface summary. The skipped path count was 0. |
| 1.07, occupied guards | Passed | Writing through the target's live writer produced `occupied guard bytes changed`. |
| 1.08, occupied worktree named | Failed | The expression `/\boccupied\b/` did not match the line `still answers at the levels of its last emit`. |
| 1.09, session wins | Passed | Writing without acquiring the writer produced `the winning session's guard bytes changed`. Its hook had acquired the reservation. |
| 1.10, emit wins | Failed | The hook still returned `compiled authority does not permit transport.ssh`. The base emit never entered writer contention. |
| 1.11, writer released | Failed | A second emit after release left the hook answering `compiled authority does not permit transport.ssh`. |
| 1.12, emitter releases | Passed | An emitter that acquired the real target writer and omitted release produced `emit retained the writer`. |
| 2.01, tracked launchpad file | Failed | The installed Read hook returned `DOTLN_TARGET_REFUSED: compiled authority does not permit settings.user`. |
| 2.02, link outside both roots | Passed | Admitting a Read by its spelled launchpad prefix produced `expected settings.user refusal, got {}`. |
| 2.03, launchpad harness state | Passed | The same prefix fault produced `expected settings.user refusal, got {}`. |
| 2.04, target credential | Passed | An unconditional Read admission produced `expected credentials.access refusal, got {}`. |
| 2.05, outside file | Passed | An unconditional Read admission produced `expected settings.user refusal, got {}`. |

The pre-existing target-level test also failed when changed to exercise
the launchpad emit. It expected a current target and observed
`['ssh', 'target-cwd']` still behind. The file-time check distinguishes
a redundant rewrite even on a coarse filesystem. For contention the fixture
delivers a second process's real edit hook on either side of the writer's
atomic rename, or at the first guard write if an emitter skips admission.
The base touched neither, so the fixture delivered the call before exit.

```json
{
  "id": "WO-292-D001",
  "date": "2026-12-01",
  "dispatch": "resume: next. Execute the selected target guard order.",
  "decision": "Proceed with the guard refresh and launchpad Read rule after all 17 controls distinguished the specified behavior.",
  "evidence": ["The row-by-row base and fault outputs above.", "scripts/test-target-worktree-start.mjs exercises the emitter CLI, target permission hook and target writer hook."],
  "rejected": [{"option": "Use a drift message or an installed file hash as proof that a target was refreshed", "reason": "The base printed drift and still refused the call. Rewriting identical bytes also preserved their hash."}],
  "reopenWhen": "A listed fault stops failing its case or a supported target installation produces a different control outcome."
}
```

## WO-292-D002

The installation receipt and writer reservation serve different readers.
With a moved control root, the fixture stores the receipt under
`records/state/local/harness/targets`. The target hook keeps its writer
under the main checkout's `docs/control/local/harness/targets`. The emit
uses the hook's reservation, checks the levels again after acquisition
and preserves the installed profile. If an installation write fails, it
restores the owned files, receipt and shared Git exclude records while the
exclude lock is held. An occupied or unavailable worktree can be retried
by running the launchpad emit.

A target Read follows links from the host's working directory and uses
the main checkout's file classifier when the resolved destination is
there. The named and resolved paths both retain credential and harness
state checks. A target with matching recorded levels keeps its existing
bundle and pinned runtime. The Read behavior reaches it when that bundle
is installed again.

The timing experiment ran on this host. The core checkout had no target
registrations. A separate fixture started one or three pinned orders,
emitted its own current bundle, changed one stop level, then timed the
next CLI invocation. Fixture creation and teardown were outside the
measurement. The base reported every stale target. The candidate wrote
each one. These are single observations.

```json
{
  "id": "WO-292-D002",
  "date": "2026-12-01",
  "dispatch": "resume: next. Execute the selected target guard order.",
  "decision": "Refresh stale or pre-level target bundles while holding the target writer. Classify a target Read of the main checkout using the resolved file and its protected names.",
  "evidence": ["scripts/lib/harness.mjs validates installation ownership and the exclude registry before writing.", "packages/skeleton/src/harness-host.ts supplies the same writer lane and atomic admission to hooks and commands.", "The timing observations below count complete launchpad emit invocations."],
  "rejected": [
    {"option": "Leave the owner to run a target emit for every changed level", "reason": "The base controls and the planning pass show a driven target still enforces its old levels."},
    {"option": "Inspect a writer before emitting", "reason": "A session can acquire the writer between that inspection and the first write."},
    {"option": "Reinstall every current target for the new Read rule", "reason": "Criterion 1 requires a current target's guard files to stay untouched."},
    {"option": "Admit a Read by its spelled prefix", "reason": "That fault admitted both the link outside the checkout and the harness-state path."}
  ],
  "emitDurationMs": [
    {"host": "core", "registeredTargets": 0, "base": 330, "candidate": 340, "candidateFirstSnapshot": 430},
    {"host": "instance fixture", "registeredTargets": 1, "base": 244, "candidate": 689},
    {"host": "instance fixture", "registeredTargets": 3, "base": 274, "candidate": 1565}
  ],
  "reopenWhen": "An emit writes through a live target session, a failed refresh cannot be retried after the cause clears, or a target Read admits a protected launchpad file."
}
```

## WO-292-D003

```json
{
  "id": "WO-292-D003",
  "date": "2026-12-01",
  "dispatch": "resume: next. Correct the fixture for the omitted-release control.",
  "kind": "correction",
  "misread": "The synthetic emitter's first attempt used native phase entry with the target as its lifecycle control root.",
  "meant": "The control needs the reservation a first guarded write acquires in the target, with a successful emit and release deliberately omitted.",
  "changed": "The fault now acquires through a real target edit hook. The repeated single-case probe failed at the retained writer assertion.",
  "decision": "Use the repeated omitted-release control as evidence for row 1.12.",
  "evidence": ["The initial probe reported Canonical lifecycle observation unavailable before it reached the assertion.", "The corrected probe reported emit retained the writer."],
  "rejected": [{"option": "Count the setup failure", "reason": "It provides no evidence about reservation release."}],
  "reopenWhen": "The setup can no longer demonstrate successful writer admission before the fixture performs the refresh."
}
```

## WO-292-D004

```json
{
  "id": "WO-292-D004",
  "date": "2026-12-01",
  "dispatch": "resume: next. Check relative Reads and select component versions.",
  "kind": "correction",
  "misread": "Checking the original relative Read spelling as an absolute main-checkout name retained the target directory prefix.",
  "meant": "The file classifier needs the normalized name for its lexical check and the separately resolved destination for its physical check.",
  "changed": "The relative Read of the fixture's tracked launchpad configuration now passes. The same probe preserves the protected credential alias, moved installation receipt, link followed by a parent component, and the Write tool's boundary.",
  "decision": "Accept relative and absolute Read paths under the same classification. Bump the skeleton package from 0.98.1 to 0.99.0 for the additive behavior and update the console's dependency pin and workspace lock.",
  "evidence": ["The supplemental single-case probe initially returned settings.user for the relative tracked path. The same probe passed after the normalized-name fix.", "Only the skeleton package has a changed src tree."],
  "rejected": [{"option": "Limit the new rule to absolute host paths", "reason": "Both spellings can identify the same file."}],
  "reopenWhen": "Two supported spellings of an ordinary file produce different Read effects, or an integrating release consumes this component version."
}
```

## WO-292-D005

```json
{
  "id": "WO-292-D005",
  "date": "2026-12-01",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.9.0, the next minor above the observed release baseline v1.8.1, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.8.1 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-292-a-driven-target-phase-can-run-its-orders-checks-and-a-drive-a-guard-stopped-says-so.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The tag is the record and the roadmap's release history is generated from tags (WO-086); this decision keeps the base and the classification."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision."
}
```

## WO-292-D006

Four independent reviewers judged tree `49c5433beccfbfa59444e84b98710a88260bebd2`. The reports agreed on the exported guide link and the two version-pin edits. The following judgments set the disposition of each distinct finding before the repairs.

| Finding | Producer and consequence | Disposition and cost |
| --- | --- | --- |
| F1 | The export carries the kit guide and omits the core decision file. Its link writer left a dead relative link in the installed guide. | Add the established Core evidence title and cover the exported link in the existing fixture. |
| F2 | Local release preparation advanced the application version. The generated operator commands page still named the preceding version and failed its check. | Run the page writer again after release preparation. |
| F3 | The version bump edited two paths in the feedback judgment's inventory, contrary to the plan's estimate. Both judged projections match the base. | Record the actual package and lockfile changes here and in the handoff. The planning estimate is historical. |
| F4 | An author can use a symlink to a valid configuration file. The canonical loader accepts it, but the target hook refused an ordinary tracked Read. | Resolve the installation's state layout at emit and cover the symlinked configuration. |
| F5 | During an author edit, an unreadable configuration could discard known protected effects and leave a call admitted under an advising bundle stop. | Keep protected Read effects independent of configuration availability. Exercise the resulting judgment using the installed hook. |
| F6 | A configuration spelling with different case can name the same installation state on this host. Its real receipt was admitted. | Compare canonical physical roots and keep protection for named paths. |
| F7 | The fixed-lane Read case used a legacy writer filename. The current writer creates an event file that provides a stronger test of the required boundary. | Acquire the fixture writer and use its actual event file. |
| F8 | A registered current target's real Edit hook held a live writer. The emit skipped output as well as writes. | Observe the holder on the current path, report occupation, and preserve its bytes. |
| F9 | A release close with a relocated control root can miss the fixed-lane command writer after registration, before the refresh has finished. | Retain the shared registration lease across the synchronous installation. Check the exclusive close lock during the write. |
| F10 | A supported explicit profile emit can finish before a root emit acquires the installation lock. The root emit could reinstall the superseded profile. | Check ownership, drift and the installed profile inside the same mutation lock. Exercise both commands in this ordering. |
| F11 | The target installer wrote the receipt in place. A reader running during that write could reject a valid installation on partial JSON. | Publish the completed receipt by a single rename under the installation lock. |
| F12 | A scoped target emit can install a standalone worktree. Its guard and scoped check sent the owner to a registry-only command which could never update it. | Restore the scoped emit in those remedies. The root check can name ordinary emit for its registered worktrees. |

```json
{
  "id": "WO-292-D006",
  "date": "2026-12-01",
  "dispatch": "resume: next. Judge the paired first review.",
  "decision": "Apply eleven fixes and record the difference between the forecast and the changed feedback-source pins.",
  "evidence": ["The four round 1 reports name their readers, commands and reproductions.", "The combined worker reproduced the current holder, case-alias Read and concurrent profile outcomes on the installed fixture.", "Both version pin edits leave judgedBehavior unchanged."],
  "roundFindings": [
    {"id":"F1","finders":["design","consistency","combined"],"class":"criterion","disposition":"fixed"},
    {"id":"F2","finders":["consistency"],"class":"criterion","disposition":"fixed"},
    {"id":"F3","finders":["consistency","combined"],"class":"improvement","disposition":"recorded"},
    {"id":"F4","finders":["criteria"],"class":"criterion","disposition":"fixed"},
    {"id":"F5","finders":["design"],"class":"criterion","disposition":"fixed"},
    {"id":"F6","finders":["combined"],"class":"criterion","disposition":"fixed"},
    {"id":"F7","finders":["criteria"],"class":"improvement","disposition":"fixed"},
    {"id":"F8","finders":["combined"],"class":"criterion","disposition":"fixed"},
    {"id":"F9","finders":["criteria"],"class":"lesser","disposition":"fixed"},
    {"id":"F10","finders":["combined"],"class":"criterion","disposition":"fixed"},
    {"id":"F11","finders":["design"],"class":"lesser","disposition":"fixed"},
    {"id":"F12","finders":["design"],"class":"criterion","disposition":"fixed"}
  ],
  "rejected": [{"option":"Change the judged work order to match the source inventory after release preparation","reason":"The plan records its estimate. The executor can account for the observed costs and outcomes in its own evidence."}],
  "reopenWhen": "A recheck reproduces one of these failures or shows a new criterion failure or regression on a supported input."
}
```

## WO-292-D007

The real target Edit hook held the worktree in both versions of the occupied
case. Plain emit named it once when current and once when behind. The profile
test ran a second scoped emit at the first command's installation lock. Both
commands completed and the resulting installation was the explicitly selected
Codex profile. At receipt publication the old and new receipts each decoded.
A teardown attempt at that point was refused by the outstanding registration.

The Read fixture exercised a symlinked configuration, an edit leaving
incomplete JSON, a relocated state root and its prior installation root,
and a state entry pointing back to an ordinary target file. This host also
resolved two case spellings to the same receipt inode. The hook preserved
the state refusal across those spellings. The fixed-lane case now uses the
current writer's real event file.

The export test wrote a synthetic upstream decision at its fixture commit
and verified that the installed guide pointed to it through UPSTREAM.md.
The operator commands renderer passed its byte check after the release
version was projected. The two feedback inventory edits recorded in D006
were the skeleton package version and the workspace lock.

```json
{
  "id": "WO-292-D007",
  "date": "2026-12-01",
  "dispatch": "resume: next. Check the first-round fixes and repeat emit timing.",
  "decision": "Submit the repaired guards, emitter and write-backs to recheck.",
  "evidence": ["Ten individually bounded cases covered release and profile contention, current occupation, state and configuration reads, scoped remedies, both writer winners and the exported guide link.", "The two named Read cases passed again after extending spelling protection to a state entry pointing into the target.", "The final measurements used D002's fixture setup and timed only the warm launchpad emit."],
  "emitDurationMs": [
    {"host":"core","registeredTargets":0,"base":330,"candidate":335},
    {"host":"instance fixture","registeredTargets":1,"base":244,"candidate":676},
    {"host":"instance fixture","registeredTargets":3,"base":274,"candidate":1525}
  ],
  "rejected": [{"option":"Use the earlier unlocked receipt to choose the profile after a concurrent emit","reason":"The competing command completed a valid profile change while that earlier choice was waiting for the installation lock."}],
  "reopenWhen": "A recheck or the complete review run finds a supported input that violates either criterion."
}
```

## WO-292-D008

The four rechecks judged `2c6b08e71f318b4710afe43510eea977224ca318`.
The consistency reviewer confirmed the forecast discrepancy remained
documented and the other first-round fixes passed their rechecks. Two
new reproductions qualified for repair.

An author's directory link followed by a parent component reached a tracked
file in the launchpad. The kernel opened that file. Looking up the
lexically normalized spelling again reached a different directory entry and
made the guard refuse. The second ordinary lookup has no place in the
decision. The named credential and state checks still apply.

Extending the short writer-registration lease across a whole command
changed how a same-root integration recovered from interruption. After
the command exited, ordinary stale-writer release succeeded at both the
base and the candidate. Teardown admission succeeded only at the base.
The target close already owns the exclusive transition lock when it
examines writers. Reading the installed hook's actual writer lane there
keeps a refresh protected through its last write and lets integration
retain its established release procedure.

The design reviewer also noted that the release paragraph could distinguish
the host that has a Read hook from the Codex profile named for a manual
reinstall. The Codex flag preserves that profile. The hooked Read behavior
was exercised in the Claude target profile. This wording suggestion is
recorded for the next edit of the upgrade guidance.

```json
{
  "id": "WO-292-D008",
  "date": "2026-12-01",
  "dispatch": "resume: next. Judge the four second-round reviews.",
  "kind": "correction",
  "misread": "A second ordinary file lookup on the normalized spelling and a command-wide registration lease were assumed to preserve existing behavior.",
  "meant": "The kernel-resolved file determines an ordinary Read. Existing integration commands must still recover after interruption, while target close must see the writer that protects a refresh.",
  "changed": "Select the physical file for ordinary classification. Use the existing registration lifetime and inspect the actual target writer during teardown under its exclusive transition lock.",
  "decision": "Repair the two reproduced regressions and carry the host-guidance note into handoff.",
  "evidence": ["The criteria worker's linked-directory fixture opened the tracked file and the installed hook refused it.", "The consistency worker compared the base and candidate runtimes in disposable linked worktrees after interrupting their command and releasing its dead writer.", "The other rechecks confirmed the atomic receipt, concurrent profile, occupancy, protected state and exported guide."],
  "roundFindings": [
    {"id":"R2-F1","finders":["criteria"],"class":"criterion","disposition":"fixed"},
    {"id":"R2-F2","finders":["consistency"],"class":"criterion","disposition":"fixed"},
    {"id":"R2-F3","finders":["design"],"class":"improvement","disposition":"recorded"}
  ],
  "followup": "When editing the target upgrade guidance again, distinguish the Claude target profile's installed Read hook from the flag that preserves a Codex installation.",
  "rejected": [{"option":"Keep a long registration lease and add a recovery protocol for it","reason":"The release-close transition lock already prevents a new writer from registering while close judges the existing owner."}],
  "reopenWhen": "The target close reaches its cleanup while a target writer is held, or ordinary stale-writer release no longer restores teardown admission."
}
```

## WO-292-D009

The repaired Read case opens the tracked file through the directory link
and its parent component. The installed hook now admits that spelling
and still refuses the earlier path that leaves both checkouts. At receipt
publication, a concurrent dry-run target close reached its exclusive
transition lock and stopped on the refresh's real writer with the moved
control layout. A separate linked-worktree command exited during its
operation. Ordinary stale-writer release succeeded and the next teardown
obtained the lock. Each case ran individually under the bounded wrapper.

```json
{
  "id": "WO-292-D009",
  "date": "2026-12-01",
  "dispatch": "resume: next. Confirm the second-round repairs.",
  "decision": "Submit the delta since the second reviewed tree to the final combined review.",
  "evidence": ["The real target-close dry run reported a held target writer at the receipt rename. Both receipt generations decoded.", "The interrupted same-root command, tracked file reached through a parent component, and configuration/state probes each passed.", "The timing experiment repeated D002's warm emit with the final writer and Read implementation."],
  "emitDurationMs": [
    {"host":"core","registeredTargets":0,"base":330,"candidate":338},
    {"host":"instance fixture","registeredTargets":1,"base":244,"candidate":671},
    {"host":"instance fixture","registeredTargets":3,"base":274,"candidate":1533}
  ],
  "rejected": [{"option":"Judge teardown safety by observing a lease directory","reason":"The dry-run close itself now demonstrates that the operation which can remove the target sees its holder."}],
  "reopenWhen": "The combined delta review or the complete run finds a criterion failure or regression."
}
```

## WO-292-D010

The combined reviewer judged the delta to tree
`432f8ae33fa240e733b5c1d272374fc8165450a5`. The real close contention,
stale same-root writer recovery, tracked Read path, fixture dependencies,
export pointer and authority edition passed their rechecks.

A separate probe deliberately exited the target emitter immediately after
the receipt rename. Its installed levels were current and its writer's
process was dead. Ordinary emit left that current installation alone.
The unqualified writer release in either checkout did not reach the target
hook's fixed lane, and release close retained the worktree. This recovery
case is recorded separately from the successful emit and caught-write
failure cases, both of which released the writer.

```json
{
  "id": "WO-292-D010",
  "date": "2026-12-01",
  "dispatch": "resume: next. Judge the final combined delta review.",
  "decision": "Complete the review ladder and retain the interrupted-target recovery observation for follow-up.",
  "evidence": ["The final reviewer ran the two repaired behaviors and the normal-exit row individually, checked the emitted runtime, and independently reproduced the interrupted target case.", "The target close kept the worktree while it could still see a reservation."],
  "roundFindings": [{"id":"R3-F1","finders":["combined"],"class":"improvement","disposition":"recorded"}],
  "followup": "Provide or document recovery of a dead target command writer after interruption between publishing a current receipt and releasing its fixed-lane reservation. Reopen if an interrupted target refresh leaves a real release close held after the owner has exited.",
  "rejected": [{"option":"Declare interrupted target recovery qualified by the normal-exit row","reason":"The forced-exit fixture produced a current receipt and a stranded writer. The normal-exit row exercised the successful command's cleanup."}],
  "reopenWhen": "An instance encounters the forced-exit fixture's retained target writer, or a phase changes the target writer's state lane or its recovery command."
}
```

## WO-292-D011

The first document run reported nine decisions with a dispatch description
that lacked the control prefix. The release-preparation record already
had the prefix. The nine affected fields now identify the execution
dispatch that authorized the work. Their decisions and evidence retain
their original judgments.

```json
{
  "id": "WO-292-D011",
  "date": "2026-12-01",
  "dispatch": "resume: next. Repair the decision provenance fields named by the document check.",
  "kind": "correction",
  "misread": "A one-line description of executor work was treated as sufficient dispatch provenance.",
  "meant": "The document checker requires a recognized control prefix as well as a one-line paraphrase.",
  "changed": "Nine dispatch fields now identify the execution control. The generated decision index includes this correction.",
  "decision": "Correct the record format and repeat the document gate.",
  "evidence": ["The first npm run test:docs named D001 through D004 and D006 through D010.", "scripts/docs-check.mjs validDispatch tests the prefix, line shape and bounded paraphrase."],
  "rejected": [{"option":"Baseline the nine new fields as historical exceptions","reason":"They were written in this active order and the document contract applies to them."}],
  "reopenWhen": "A new WO-292 decision fails the dispatch provenance check."
}
```

## WO-292-D012

The verifier ran the launchpad's emit in the launchpad's linked worktree of
a target order. `worktree start` writes that order's target registration
into the linked worktree's own local registry as well as the main
checkout's. The new loop then looks for the target's installation receipt
under the linked worktree, finds none and prints that it skipped the
target because the receipt is missing. At the base the same emit printed
nothing for the target, because the drift reader returned no entry for a
missing receipt. Neither version wrote a target file, and both exited 0.
`worktree integrate` and `npm run sync` run this emit in an order worktree.
The line names a cause that does not apply: the main checkout's
installation owns the target's guards, and the main checkout's emit
refreshes them.

```json
{
  "id": "WO-292-D012",
  "date": "2026-12-01",
  "dispatch": "resume: verify. Attack the launchpad emit from a linked launchpad worktree that holds a target order's registration.",
  "decision": "Record the misleading skip line as a follow-up. It fails no row of criterion 1 and changes no file.",
  "evidence": [
    "Probe V1.f ran the emit in the fixture's linked order worktree after a stop level changed. It exited 0, left the target's guard bytes unchanged and printed one line naming the target as skipped because its installation receipt is missing.",
    "Probe V1.h showed that worktree start had written the linked worktree's local target registry, naming the same target.",
    "scripts/harness.mjs enters the loop when the emit's output root equals findLaunchpad(), which resolves the checkout of the running script."
  ],
  "rejected": [
    {"option": "Fail criterion 1 on the line", "reason": "Criterion 1's rows run the emit in the launchpad's main checkout, where the line does not occur. In the linked worktree the emit writes no target file and keeps its exit status."}
  ],
  "followup": "Refresh and report only registrations whose installation receipt lives under the emitting checkout, or run the loop only in the main checkout, so that an emit in a linked launchpad worktree reports no target it does not own.",
  "reopenWhen": "An operator acts on a skip line printed by an emit in a linked launchpad worktree, or a kit command that runs that emit treats the line as a failure."
}
```

## WO-292-D013

Planning receipt 2026-11-29-planning-d8d392a395a083be-074 left one question
open: may a target session use the Read tool on ignored launchpad paths
outside `docs/control/local/harness/`? It reopens the question when such
a Read is admitted. The verifier's probes admitted four such Reads in
an undriven target session and one in a driven verifier session. The
undriven session read records under `docs/control/local/process/`, the
configured control root's `local/drives/`, and that root's
`local/terms.txt`. The driven session read a drive context under
`docs/control/local/drives/`. In the launchpad's own session, the
launchpad's own permission hook admitted the same paths it was
asked about. The order's design rule therefore holds: a target Read
of a launchpad file is judged as the launchpad's own guard judges it.
Credential names and both harness state lanes stayed refused. The order's
own reopening case, a target admission that the launchpad's own guard
refuses, did not occur in these probes.

```json
{
  "id": "WO-292-D013",
  "date": "2026-12-01",
  "dispatch": "resume: verify. Probe the planning receipt's open question on ignored launchpad paths read from a target worktree.",
  "decision": "Return the receipt's reopened question to planning as a follow-up. Criterion 2 and the order's design rule hold.",
  "evidence": [
    "Probe V2 compared the installed target permission hook with the launchpad's own hook over thirteen launchpad paths. The target admitted no path that the launchpad's own hook refused.",
    "Probe V2.c ran a driven verifier session. It admitted tracked launchpad files and a drive context, and refused the launchpad's .env, its harness state and a file outside both checkouts.",
    "packages/skeleton/src/stops.mjs enforces the private-terms stop at the gate's terms row and on publication, not on a Read."
  ],
  "rejected": [
    {"option": "Fail criterion 2 as an authority breach", "reason": "No recorded guard refuses these Reads in the launchpad's own session. Credential and harness-state Reads stay refused in the target."}
  ],
  "followup": "Decide whether a target session's Read of ignored launchpad paths outside docs/control/local/harness/, such as drive records, local process records, the private terms list and intake captures, keeps the launchpad's own judgment or is refused in target sessions.",
  "reopenWhen": "Planning decides that boundary, or content that a target session read from an ignored launchpad record reaches a target commit or publication."
}
```

## WO-292-D014

The final review judged what the order assigns it: the integration, the
release surfaces and what the verification named as unread.

`npm run worktree -- integrate WO-292` took in nothing. The branch's base
is `a1e599bef`, where `origin/main` and the tag v1.8.1 stand, and
`origin/main` was read again there before the documents were written. The
working tree's code identity is the one the complete review row and
VER-001 judged, so that row stands and no further complete run is owed.
Of the two orders the work order names as integration, WO-294 is already
under the base and WO-307 has not merged.

The review ran the seventeen row cases and seven others again, and five
probes of its own ([the probe record](final-review-001-probes.md)). The
three items VER-001 left unprobed came out as follows.

- **The interrupted emit (P2).** It behaved as D010 records: the guards
  were current and the ended process's reservation stayed. The probe adds
  two observations. The next session's first write in that worktree
  reclaims the reservation, and the close's check is clear once that
  session releases. The launchpad's `writer --show` and `writer --release`
  read the launchpad's own reservation and never the target's. D010's
  follow-up stands as written.
- **Case spellings of the fixed lane (P1).** On this host, whose file
  system folds case, the installed hook refused the fixed lane under two
  further spellings, each as `settings.user`.
- **The emit's time (P3).** 244 to 257 ms with the worktree current and
  679 ms with one refresh, in agreement with D009.

VER-001's finding F1 (D012) reproduced (P4) and stays a follow-up. The
emit in a linked launchpad worktree writes no target file and exits 0. The
two kit commands that run it there, `worktree integrate` and
`npm run sync`, do not print its output, so the line is seen only when the
emit is run there by hand. The review concurs with the route of F2 (D013):
the target admitted no Read that the launchpad's own guard refuses, and
which ignored launchpad records a target session may read is planning's
question.

One behavior was judged and is no finding. A registered worktree that a
live session holds is named as `skipped: occupied` at every emit, whether
or not its levels were behind. Row 8 of criterion 1 asks for that line of
any worktree a live session holds, the kit guide sends the reader to
`check`, and `check` names only a worktree that is behind.

The executor's draft of the release notes told the owner of a Codex-profile
installation which flag to add in the sentence that offers the new Read
behavior. That profile installs no Read hook, as D008 records. The notes
were rewritten: the Read rule is stated as the Claude target profile's,
the flag as what keeps a Codex installation's profile, and the known
limits and the verification result are added. This discharges D008's
follow-up.

`followups --touching` listed 29 pending rows for the branch and the
order. Three were disposed, each because the change reached its seam: the
row for links into core evidence (the seam was met again and fixed in
round 1), the row for the ten target-guard items (this order delivers the
seventh), and D008's row (settled by the rewritten notes). The rows of
D010, D012, D013 and D015 are new and wait for planning. Two deferred rows
give as their reason that this order has the usage reader find a session
in a target lane, or stops a drive on a guard's refusal. The order was cut
before execution and does neither, as its own list of rejected options
says. Neither row's condition has occurred and the change did not reach
its seam, so both are left as they are for the pass that retires this
order.

```json
{
  "id": "WO-292-D014",
  "date": "2026-12-02",
  "dispatch": "resume: final review. Judge the integration, the release surfaces and what the verification named as unread.",
  "decision": "Pass both criteria at the integrated identity. Keep the follow-ups of D010, D012 and D013 boarded, rewrite the release notes' upgrade guidance, and dispose the three follow-up rows the change reached.",
  "evidence": [
    "origin/main, the branch's base and the tag v1.8.1 are all a1e599bef, and gateCodeIdentity returns 2ac57ef15af84180114fabdd76f0f17c249009e69b9bcf3b9592399ab98130eb, the identity of the complete review row recorded 2026-12-02T00:27:27.035Z with exit 0.",
    "One bounded process ran 24 cases of scripts/test-target-worktree-start.mjs, the seventeen row cases among them, and all passed in 1 min 22 s.",
    "Probes P1 to P4 in docs/evidence/WO-292/final-review-001-probes.md give the outputs for the fixed lane's spellings, the interrupted emit, the emit's time and the linked worktree's skip line.",
    "scripts/lib/worktree-integration.mjs captures the output of the emit it runs, and scripts/sync.mjs prints only its artifact table.",
    "packages/skeleton/src/loadouts/contributor.ts gives the Codex target profile no PreToolUse event, and scripts/lib/harness.mjs selects the Claude target profile where a scoped emit names none."
  ],
  "rejected": [
    {"option": "Repair the linked worktree's skip line in this review", "reason": "It fails no row and changes no file. A repair chooses between the two rules D012 names and gives the release a code identity that neither the review ladder nor the verification judged, for a line no kit command prints."},
    {"option": "Write a recovery procedure for the interrupted emit into the kit guide", "reason": "The probe shows that a later session's write reclaims the reservation. How an owner clears it with no such session is not designed, and D010's follow-up asks for exactly that."},
    {"option": "Dispose the two deferred rows whose reasons describe the order before its cut", "reason": "The final review disposes a row whose seam the change opened or whose condition occurred. Neither holds for these two; the pass that retires this order reads them."}
  ],
  "reopenWhen": "main moves before the merge and its integration changes the code identity, or a case or probe named here fails at a later identity."
}
```

## WO-292-D015

The emit decides whether to write a registered worktree by its recorded
stop levels alone. A worktree's installation also pins the runtime
snapshot its guards run, and that pin is not compared. When an instance
takes a release, its launchpad's runtime changes. A registered worktree
whose levels match is then left unwritten, with no line, and its guards
go on running the runtime of the release that installed it.

Probe P5 shows it ([the probe record](final-review-001-probes.md)). After
the launchpad's runtime bytes changed, the plain emit printed no line for
the worktree and left its pinned snapshot unchanged. The launchpad's
`check` and `check --target` named nothing. `emit --target` moved the
worktree to the current runtime.

The executor recorded the behavior in D002 and in the draft of the release
notes, and the order's design asks for exactly this: the emit writes no
worktree that is current. So no criterion fails. The consequence reaches
this release itself. The Read rule is a change to what the guard judges,
with no level of its own, so a target worktree started before the update
whose levels match does not have it until its owner runs the scoped emit.
The order's cost line says the release deletes the target emit an owner
must remember after each update. That holds for a change of levels and for
an installation that recorded none. It does not hold for a release that
changes what a target guard does. The release notes state the scoped emit
as a step of this upgrade, and the kit guide's passage on the refresh now
says that a worktree at matching levels is not written and how its owner
installs the current guards there.

```json
{
  "id": "WO-292-D015",
  "date": "2026-12-02",
  "dispatch": "resume: final review. Probe the plain emit on a registered worktree at matching levels after the launchpad's runtime changes.",
  "decision": "Record as a follow-up that the launchpad's emit refreshes a registered worktree by its stop levels alone, and state the scoped emit in the release notes' upgrade steps and in the kit guide's passage on the refresh.",
  "evidence": [
    "Probe P5 in docs/evidence/WO-292/final-review-001-probes.md: after the fixture launchpad's runtime bytes changed, the plain emit printed no line for the worktree and its receipt pinned the same snapshot, check and check --target named nothing, and emit --target changed the pin.",
    "targetLevelsBehind in scripts/lib/harness.mjs compares the receipt's stop levels with the root's and reads no runtime field, and refreshTargetLevels writes only where that list is not empty.",
    "Row 4 of criterion 1 requires that a worktree whose guards are current keeps the bytes of its guard files, and the order's design says the emit writes none that is current."
  ],
  "rejected": [
    {"option": "Refresh a worktree whose pinned runtime differs, in this order", "reason": "It is behavior the order's criteria do not ask for. It would also need check to name such a worktree and a rule for one a live session holds, which is a design the planning room did not make."},
    {"option": "Fail criterion 2 because an earlier worktree lacks the Read rule", "reason": "Criterion 2 judges the guard this release installs. An installation an earlier release wrote runs that release's guard until it is written again, as on main."}
  ],
  "followup": "Decide whether the launchpad's emit also refreshes a registered target worktree whose pinned runtime is not the launchpad's current one, and whether check names such a worktree. Today a guard change that a release carries reaches a worktree at matching levels only through emit --target.",
  "reopenWhen": "An instance reports a target session without a released guard behavior after an update whose emit printed no line for its worktree, or a later release changes what a target guard judges."
}
```
