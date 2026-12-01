# WO-291 execution decisions

## WO-291-D001 — Controls at activation

```json
{
  "id": "WO-291-D001",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — Execute the selected work order WO-291. Ignored dispatch capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Run the controls on the implementation that this order started from. Preserve the existing pinned start, board and withdrawal behavior and the start of a target whose filed heading has no version.",
  "evidence": [
    "HEAD and the first activation checkpoint's parent both resolved to 46c2914452be3e126b6c3371117edadf58c2e4dc. The bounded baseline probes ran the new cases against that revision's production code.",
    "In scripts/test-target-worktree-start.mjs, the explicit-pin case passed with the remote two commits ahead and a version-free heading. All five unpinned starts failed at the old repository parser. The direct activation refusal named only the old pinned syntax.",
    "The work-order fixture passed the pinned draft and active board rows. Both unpinned rows failed, as did the id-only parser and the two-form diagnostic. The resume fixture passed the pinned withdrawal and stopped at the malformed id-only declaration on the next withdrawal.",
    "The derived-order case observed the unwanted version placeholder. The release-preparation case observed a clean tree and the old output. The planning command returned the generic changed-bytes refusal. Each new assertion failed on the behavior it named."
  ],
  "rejected": [
    "Using the earlier planning revision as the execution subject would omit the intervening releases.",
    "Leaving the reader unchanged would keep each new order pinned to the state seen at filing."
  ],
  "reopenWhen": "A control produces a different observation on the recorded activation revision."
}
```

## WO-291-D002 — Resolve the base once

```json
{
  "id": "WO-291-D002",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — Execute the selected work order WO-291. Ignored dispatch capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Fetch an unpinned order's base through the host read lane after refreshing the launchpad authority. Save the returned commit in the pending start, register it in the order checkout before activation, and register the prepared pair in main. Retry from the pending commit.",
  "evidence": [
    "The six start scenarios passed on the host's local Git transport. The clone's local branch, cached remote branch and remote tip were different. Each case checked target HEAD, both registrations, the activation event, the expected advisory count and the marker files. The failed, timed-out and no-origin cases checked the commit's full id and ISO committer date.",
    "The retry case interrupted preparation, advanced the remote, then completed with the original commit and a single activation. A direct activation without the order's registration, including a launch from the primary checkout, refused before adding an event.",
    "The time-limit row uses the existing host fetch helper's kit default of 0 h 10 min. Its fixture set the row to one millisecond in the registered launchpad's configured control root.",
    "A separate bounded start probe supplied two commits absent from the target clone, a local bare remote and a second checkout. Git Trace2 start and exit records measured only the target ls-remote and fetch subprocesses. Wall time covers the complete worktree start. These are single host samples."
  ],
  "measurements": {
    "source": "Git Trace2 exit t_abs and performance.now around the start command",
    "before": { "revision": "46c2914452be3e126b6c3371117edadf58c2e4dc", "form": "pinned", "targetRemoteCommands": 0, "targetRemoteReadMs": 0, "targetFetchMs": 0, "wholeStartMs": 1449 },
    "after": { "form": "unpinned", "targetRemoteCommands": 2, "targetRemoteReadMs": 12.938, "targetFetchMs": 67.471, "wholeStartMs": 1667 }
  },
  "rejected": [
    "A fetch in the target clone would consult its transport settings and could move its tracking ref. The host lane imports only the needed objects.",
    "Resolving the tip again during activation or recovery could assign two bases to the same start. Writing the commit into the order would also change its judged bytes.",
    "Refusing a missed fetch would block work even when the registered clone holds a usable base."
  ],
  "reopenWhen": "An instance lacks a usable cached ref during a failed fetch, a verification finds a named subject absent from the resolved base, or a ten-order sample records fewer than two stale-pin amendments."
}
```

| Reader or writer | What it uses |
| --- | --- |
| `work-order-repository.mjs` | The header parser returns the id and an optional full commit. Its malformed-line diagnostic gives both supported declarations. |
| `target-worktrees.mjs` | The start plan validates paths and pins, takes a fetched commit, or resolves the appropriate fully qualified local ref. |
| `worktree.mjs` | A fresh unpinned start obtains the commit through `fetchIntoCheckout`. A retry verifies the preserved authority and recorded commit. |
| `resume.mjs` activation | An explicit pin supplies its own base. An unpinned activation takes the base from the registered target bound to this launchpad, repository and branch. |
| `resume.mjs` withdrawal and `control.mjs` | A never-started target can be withdrawn with its id alone. Activated targets still need the id and full commit together. Status projects what was recorded. |
| `work-orders.mjs` | The index compares the repository id and any explicit pin. Cards show the recorded commit, the pin or the registered branch. |
| `work-order-workstream.mjs` and `packages/console/src/text-sources.ts` | The generated board and console display the branch before activation. The observation writer stores target facts directly, including an unknown base when no commit is known. |
| `closeout-scope.mjs` and `plan-receipts.mjs` | Closeout selection and path advisories use the declaration to identify target work. Both forms go through the same header parser. |
| `derived-contract.mjs` | A compiled target order keeps the supplied pin. Only the self order's generated title gets the release placeholder. |
| `target-gate.mjs`, `target-publish.mjs`, `target-commit-lint.mjs`, `target-worktree-close.mjs`, `target-repair.mjs`, `drive-route.mjs`, `review-worker.mjs`, `github-body.mjs` and `release.mjs` | These later steps consume the activation or registered subject. Every successfully activated target supplies the full commit those readers already use. |

## WO-291-D003 — Board, planning and release compatibility

```json
{
  "id": "WO-291-D003",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — Execute the selected work order WO-291. Ignored dispatch capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Keep the observation record commit-only and admit a registered branch in the board's projected base column. Preserve the planning verdict and add the file, first changed line and amendment routes to its byte-comparison diagnostic. Prepare a minor application release.",
  "evidence": [
    "The four index cases passed for pinned and unpinned draft and active orders. Each regenerated the pages, read the JSON projection, inspected the stored base and reran index --check. The console's old decoder rejected a projected delivery/next branch; its new board case renders that branch with integration and staleness unknown.",
    "The existing withdrawal fixture held a pinned file to its commit. An id-only withdrawal event is now well formed, so that file's mismatch is diagnosed by the index. The fold still refuses id-only activation, a commit without a repository and a malformed commit.",
    "The planning command named the order path and first differing line for a changed title and a changed body line. Target release preparation preserved a clean checkout with its legacy heading and reported that the heading stays as filed.",
    "The skeleton gains a configurable time-limit key and moves from 0.96.0 to 0.97.0. The console gains the target branch as a supported board value and moves from 0.6.0 to 0.7.0. Its exact skeleton dependency and the two lockfile workspace records follow those versions. The feedback source projection excludes workspace version-only changes."
  ],
  "rejected": [
    "Persisting a branch name as an observed commit would make the stored workstream facts unreadable. Inferring a commit from the spelling of the branch would also misclassify a branch named with hexadecimal digits.",
    "Requiring a fresh planning pass for a hand-edited heading would hide the existing authorized amendment route.",
    "Editing old target headings would alter judged orders without a release to assign."
  ],
  "reopenWhen": "A supported board consumer cannot read the projection, or the planned structured order fields replace the Markdown repository declaration."
}
```

## WO-291-D004

```json
{
  "id": "WO-291-D004",
  "date": "2026-11-30",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.7.0, the next minor above the observed release baseline v1.6.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.6.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-291-a-target-order-starts-from-its-base-branchs-tip-and-its-heading-claims-no-version.md"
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

## WO-291-D005 — Publication and generated consumers

```json
{
  "id": "WO-291-D005",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — Execute the selected work order WO-291. Ignored dispatch capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Update the software-engineer edition's workflow summary and its source lock for the changed execution guide. Preserve the release notes' paragraph boundaries in the form the GitHub publication surface reads.",
  "evidence": [
    "The publication check identified the engineer edition's outdated source lock. Its linked workflow section now describes the optional pin and the recorded activation commit. The lock came from check-publication.mjs --print-locks. The check then passed all 265 indexed product headings and all 45 source sections for that edition.",
    "Release preparation assigned v1.7.0 above the observed local tag v1.6.0. The first release-surface check refused soft-wrapped release-note paragraphs. Joining the physical lines within each paragraph made that check pass, including both changed workspace package versions and the release-block and GitHub prose checks.",
    "The generated time-limit template comes from the skeleton's table. The consumption test now covers the worktree start's fetch and passed with the configured timeout, along with the template and limit-list checks.",
    "Four start fault controls produced the expected failures for a bypassed pin, an unconditional advisory, a clone-owned fetch and a required placeholder. The first shell control selector matched the target fixture's hyphenated roots and missed the shell fixtures' dot-separated roots. Repoint the scratch selector to those observed fixture paths before counting their results."
  ],
  "rejected": [
    "Refreshing the lock alone would leave the engineer edition's summary ambiguous about when a base becomes fixed.",
    "Treating a zero exit from an uninjected fixture as a planted-fault result would give no evidence that the test catches the fault."
  ],
  "reopenWhen": "A later change to the guide changes one of the edition's linked claims, or a fixture path change prevents a control from reaching the command under test."
}
```

## WO-291-D006 — First paired review

```json
{
  "id": "WO-291-D006",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — Execute WO-291 and judge its independent reviews. Ignored capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Apply eight fixes from nine distinct findings on the first paired review. Record the remaining design improvement and its reopening condition.",
  "roundFindings": [
    {
      "id": "restore-line",
      "finders": [
        "criteria",
        "design",
        "consistency",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "sha256-origin",
      "finders": [
        "criteria",
        "consistency",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "partial-clone",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "cached-board-base",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "start-preflight",
      "finders": [
        "design"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "git-surface",
      "finders": [
        "consistency",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "product-12",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "console-phase-list",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "dispatch-prefix",
      "finders": [
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    }
  ],
  "evidence": [
    "All four reports judge tree 87de3e17f3eb216317a026b223f376ecb0cf4c51 against 46c2914452be3e126b6c3371117edadf58c2e4dc. The criteria worker reported four findings, design three, consistency four and combined four. The reports are filed in the order's local round-1 review lane.",
    "The corrected shell control selector reached both pinned board cases. Each failed on a branch replacing its commit. The pinned early-withdrawal case failed on the absent baseCommit field. The regular fixture files passed."
  ],
  "rejected": [
    "Leaving a demonstrable failure for verification would give the next role a subject already known to fail an order requirement."
  ],
  "reopenWhen": "A new order phase or another consumer needs a typed distinction between a branch and a commit in the board projection."
}
```

- `restore-line`. Release preparation and authorized amendments can precede an ordinary body edit. The refusal points at legal bookkeeping. Derive the first rejected line from the compared bytes and report its position in the current file. This requires tracking admitted line-count changes only when explaining a refusal.
- `sha256-origin`. A Git-created SHA-256 clone and an ordinary advanced origin start from stale cache because the temporary host repository uses SHA-1. Initialize the start's host read lane in the checkout's storage format. Keep a full start regression and the SHA-1 cases.
- `partial-clone`. A standard partial clone can fetch missing objects through its own transport while a normal object-presence check walks its history. Import a complete bundle from the host lane for a partial clone and cover the target start with an ordinary filtered-clone fixture. Full clones retain the existing incremental import.
- `cached-board-base`. An operator can amend a pinned draft to use the registered branch. A read before the next index refresh combines the new base with integration and staleness from the old pin and the console rejects the row. Publish those comparisons only when the observed base matches the order's known commit. The observation stays untouched until refresh.
- `start-preflight`. An installed literal host-rule file or a host write refusal can stop a fresh start after its clone has already imported objects. Finish the launchpad write check, host-rule validation and origin binding before fetching. Preserve recovery against its recorded commit.
- `git-surface`. The peer fixture issues an unlisted clone spelling. The structural gate refused it. Use the admitted clone -q form with a separate -b option and rerun the inventory.
- `product-12`. The registered-target section tells planners to file a pin for every order. Bring that standing paragraph into agreement with the template, execution guide and the two supported starts. Check its publication projections.
- `console-phase-list`. The console uses lifecycle phases to distinguish a projected draft branch from an activated order's commit. All current writer phases are covered. A typed base field would change the board contract and its consumers. Reopen when a new phase or a second independent board reader needs that distinction.
- `dispatch-prefix`. The document checker refused four new decisions because their dispatch fields began with prose. Use the recorded control prefix and keep the dispatch paraphrase and capture digest within the field's limit.

## WO-291-D007 — Start and projection rechecks

```json
{
  "id": "WO-291-D007",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — Execute the selected target-start work order. Ignored capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Take the first configured fetch URL, use the target's object format and import a whole branch for partial clones. Keep full clones on the incremental host fetch. Resolve the base after write admission, literal host settings and the origin binding have passed.",
  "evidence": [
    "The first review's SHA-256 and partial-clone starts now reach the advanced tip and record it. The partial-clone trace showed no nested fetch, and the worktree contained the newer remote file. Refusing malformed literal settings left the advanced commit absent from the target clone.",
    "Git's remote.<name>.url manual specifies the first address for fetching when more than one is configured. The executor's additional checkout case used two fetch addresses and a separate push address. Git selected the first. The start previously used the stale cached commit because it demanded exactly one address. After selecting the first, the worktree and event held the advanced tip and the start emitted no fallback advisory.",
    "An admitted version update followed by an objective edit pointed to the objective line. Three authorized amendment title variants with a refused appendix pointed to its actual heading. The four board cases passed, including id-only drafts read after their pins changed and before refresh.",
    "The Git command inventory and fixture declarations passed. The full-clone measurement repeated the D002 fixture and Git Trace2 procedure on the revised start. The default bound is 0 hours 10 minutes, and available pinned checks made no target fetch."
  ],
  "measurements": {
    "source": "same local two-commit fixture and Git Trace2 exit records as D002",
    "before": {"form": "pinned", "targetRemoteCommands": 0, "targetRemoteReadMs": 0, "targetFetchMs": 0, "wholeStartMs": 1449},
    "after": {"form": "unpinned", "targetRemoteCommands": 2, "targetRemoteReadMs": 14.698, "targetFetchMs": 75.539, "wholeStartMs": 1784}
  },
  "rejected": [
    "Using a partial clone's object walk to decide which objects to import can start another transport from that clone.",
    "Treating multiple configured fetch addresses as an unavailable remote disregards Git's documented first-address selection."
  ],
  "reopenWhen": "Git changes its documented fetch address selection, or a supported clone format needs a different host import."
}
```

## WO-291-D008 — Second review and physical input boundaries

```json
{
  "id": "WO-291-D008",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — Recheck the executor's changes against the filed order. Ignored capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Preserve the configured origin's exact path bytes and map a refused appendix across the separate removal of a Workstream header and trailing whitespace. Judge the partial-clone cache case separately because its commit can be present while a required file is missing.",
  "evidence": [
    "Round 2 used tree dbbb3b877ef33d9de213dbeddaa25988c34b9897 and the original merge base. The SHA-256, healthy partial clone, preflight, stale board, command inventory, decision dispatch, Product 12 and release-plus-objective controls held.",
    "The criteria and combined workers reproduced a healthy local origin whose directory ends in a space. Git's configured address retained it while the start's text reader trimmed it. One fixture supplied a different repository at the trimmed path. This is an open wrong-base failure on a normal Git remote writer's output. A NUL-delimited read preserves all filename whitespace with no new lookup.",
    "The criteria, design and combined workers found an invalid appendix after an admitted amendment that also added a Workstream line. The current file had a final newline. The diagnostic combined field removal with end trimming and reported the preceding line. Mapping the two normalization steps separately keeps the approved prefix and recovers the physical heading line.",
    "The consistency worker reproduced a timed-out start on a filtered clone where the remote-tracking commit and tree existed but a file needed to check it out was promised by the remote. The command preserved the selected commit in its pending record and could not create the worktree with local data alone. The ordinary full-clone timeout case passed."
  ],
  "rejected": [
    "Trimming a configured path can select a distinct existing repository and silently admit the wrong base.",
    "Restoring the preceding line after an authorized grouping change would leave the refused heading in the order."
  ],
  "reopenWhen": "An order amendment combines a different line-changing normalization with a refused edit, or an origin written by Git reaches a different repository through the host lane."
}
```

## WO-291-D009 — Recovering a partial clone

```json
{
  "id": "WO-291-D009",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — Diagnose target-start behavior on supported Git clones. Ignored capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Keep the chosen commit in the pending record when a partial clone cannot materialize the working tree from local Git objects. Name the missing object and the recovery command. A separate remote transfer after the operator's fetch bound expires needs an explicit scope decision.",
  "evidence": [
    "An ordinary filtered clone held refs/remotes/origin/delivery and the tree of its commit while a delivery-only file was absent from its object store. A synthetic one-millisecond limit prevented its tip fetch. Its working tree could not be materialized locally. Repeating the experiment with an unreachable origin produced the same missing blob.",
    "The offline checkout now names the preserved commit and missing object. The committed case restores the fixture remote and materializes the missing blob in the registered clone. The retry then starts at the original commit and reads the expected file from the target working tree.",
    "The full-clone timeout and failed-fetch scenarios succeed with their cached files. A healthy partial-clone fetch imports the full branch in the host lane and preserves the shared transport boundary."
  ],
  "rejected": [
    "Creating an empty worktree with the desired HEAD omits files the executor needs. Marking them absent with sparse checkout would silently change the worktree's contents.",
    "Silently making a second remote request under a larger limit would exceed the configured start fetch allowance. If the origin is offline, increasing that allowance cannot recover missing content."
  ],
  "reopenWhen": "The operator authorizes a separately bounded, host-owned transfer of the recorded commit's missing objects, or qualifies the fallback requirement for a clone whose local cache is incomplete."
}
```

## WO-291-D010 — Final delta review and verifier routing

```json
{
  "id": "WO-291-D010",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — Finish the executor's three-round review of WO-291. Ignored capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Hand the two unconditional cached-start criteria to the verifier as unmet on a partial clone with missing checkout objects. The executor suggests the absent-input class. Retain the configured fetch limit, the commit and the recovery route.",
  "evidence": [
    "The final combined worker reviewed only the change from dbbb3b877ef33d9de213dbeddaa25988c34b9897 to 5c53bf6483f97e51a1c7e1ffc136ac3723d79c15. Bounded checks passed for exact origin bytes, the physical line after authorized grouping and the recovery at a preserved commit. Generated pages, fixture inputs, the command inventory and release-note profile checked out.",
    "A separate round-three fixture had a reachable local origin and the declared one-millisecond bound. The start emitted one advisory with the chosen commit and date, retained that commit and exited 1. Its missing file became available only after Git obtained the promised blob. With the restored object, retry created the complete worktree and activated at the same commit.",
    "Round 1 raised nine distinct findings, with eight fixes and one deferred design improvement. Round 2 raised three distinct cases, with two fixes and one missing-input case. Round 3 reproduced the missing-input case again and added no new one. Across rounds ten fixes and two recorded items account for twelve distinct findings. Nine direct worker launches or rechecks were used.",
    "Product 07's criterion-defect procedure gives the executor an unmet ledger line with a suggested class and reserves the defect judgment for verification or final review. A complete product or document gate supplies its own evidence and cannot change this observed exit."
  ],
  "followup": "Qualify the failed-fetch fallback for a registered partial clone that lacks objects needed to check out its cached commit, or specify a separately bounded host transfer of those objects. Reopen from the WO-291-D009 fixture when the operator selects the contract.",
  "rejected": [
    "Calling a missing-file checkout successful would contradict the observed exit and the absent worktrees.",
    "Weakening the transfer bound, recording a waiver or declaring a verifier defect in the executor phase would claim authority the dispatch does not supply."
  ],
  "reopenWhen": "The operator elects a fallback contract for unavailable checkout objects or the verifier identifies a way to produce a complete worktree within the existing limit."
}
```

## WO-291-D011 — First complete run and fixture repair

```json
{
  "id": "WO-291-D011",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — Repair findings from the selected complete run of WO-291. Ignored capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Give the console product case an in-memory index member and run its board projection directly. Use the shared Git subprocess helper in the target fixture. Take both repairs into a fresh complete review run with keep-going.",
  "evidence": [
    "The complete row for code identity 08570a6bad2509254f27f5df752b7ceb916a3a53788bf1567b3db92625de2e8f exited 1 after 0 hours 23 minutes. Console and process-debt were the two executed failures. Thirty-six scheduled tasks had not started when the first failure stopped new launches.",
    "The console product-read guard counted three excluded reads in the new open-target board case. The product case now creates the same supported record shape in memory through the neighboring fixture's index-record builder. The existing document cases keep checking the generated workstream fixture.",
    "The helper-reuse check named the raw Git subprocess in the target fixture's object-presence assertion. The shared spawnGit helper preserves the cwd, environment and exit-status check there. The code changes after round 3 are confined to these two test files."
  ],
  "rejected": [
    "Admitting an excluded source into a product case would weaken the guard. Classifying this projection-only case as document-only would leave it out of a normal product run.",
    "Combining focused passing suites from different runs would give no complete result on the repaired identity."
  ],
  "reopenWhen": "A fresh complete row still records an excluded fixture read, an unshared Git subprocess or another failing suite."
}
```

## WO-291-D012 — Discovery timing in the second complete run

```json
{
  "id": "WO-291-D012",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — Validate the selected complete gate for WO-291. Ignored capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Run the entire review selection again with keep-going and serial suite scheduling. Preserve the discovery command, its fixture and its configured behavior.",
  "evidence": [
    "The complete keep-going run at eb73f5983074583da825ae828dcb4992cadbe49fe8c8a52fc1bf96338f424416 finished in 0 hours 56 minutes. All 45 selected suites ran. Console and process-debt passed. Skeleton alone failed.",
    "The discovery defaults test stopped while running the temporary package's npm script under discovery's fixed five-second command bound. Seven other scheduled tasks were active when skeleton started. The row did not establish why the subprocess missed that deadline.",
    "The same test file and test name passed under the bounded wrapper on the same compiled code. Discovery, its sandbox, test and fixture had no changes against this order's base. The isolated result is diagnostic evidence. The next complete run must judge every selected suite."
  ],
  "rejected": [
    "Changing the production command deadline on one transient observation would give discovery a new contract outside this order.",
    "Combining the isolated pass with the failed complete run would lose the complete selection's evidence."
  ],
  "reopenWhen": "The complete serial run reproduces the discovery timeout or reports another failing suite."
}
```

## WO-291-D013 — When a cached commit lacks checkout content

```json
{
  "id": "WO-291-D013",
  "date": "2026-11-30",
  "kind": "decision",
  "dispatch": "resume: next — The operator delegated the partial-clone fallback decision and requested a Claude Fable consultation. Ignored capture SHA-256 0c3c2ec2c039ee98d04aa70a58239e0c2f44cb987054517d88dd7b05ea223098.",
  "decision": "Keep one deadline for the host fetch. Select and save the cached commit on fallback. If its checkout content is incomplete, name a missing object and stop before creating a branch or worktree. Restore the required objects in the registered clone and retry at the saved commit. This settles the fallback choice in FUP-9b95d5d37e18ccad.",
  "evidence": [
    "The Claude host reported claude-fable-5-2 for the decision research. The selected effort was xhigh. One local launch was refused before inference because safe mode disables named custom agents. The successful consultation received the worker instructions and the same scoped brief through the kit's print transport process. Neither launch was a code review.",
    "Fable recommended a local completeness check and a pinned retry. A second transfer could help some reachable origins but cannot recover offline content. Its additional wait would also need a separately specified bound. Fable judged the fallback promise and the retry invariant separately. In the filed order the former spans criteria 1 and 3, while criterion 2 covers the state and retry.",
    "The strengthened fixtures exposed two distinct effects of the previous code. With an unavailable parent-only blob, the date query tried to fetch and suppressed the advisory. After changing the date query, a failed worktree add left an order branch in the clone. Both failures reproduced offline and with the reachable origin's one-millisecond deadline.",
    "The metadata-only log reads the selected commit's date. The object check scans that commit's tree with Git's missing-object reporting and skips parent commits. The two incomplete-cache cases now print one advisory with the full id and date, identify the missing object, preserve all refs and the pending commit, and create neither worktree nor any activation. Trace2 and the clone's canaries recorded no worktree-add command, lazy fetch, redirected address, upload program or hook.",
    "After restoring the one required file and advancing the origin, both fixtures checked out that file and activated at the saved commit. The missing historical file was unnecessary. Four companion controls passed for a fresh tip, a successful partial-clone fetch, a complete-cache timeout and a clone without origin.",
    "Git 2.31.0's rev-list-options and diff-options manuals cover the four added inventory forms. Its rev-list implementation disables on-demand fetching when missing objects are requested in its output. The inventory regeneration added exactly those forms. The software-engineer source lock was regenerated for the execution guide's recovery paragraph."
  ],
  "rejected": [
    "Extending the elapsed network wait or enabling the clone's own transport after the deadline would exceed the selected contract. A successful worktree needs the actual file contents.",
    "Rewriting the judged order to obtain passing criteria would conceal its unconditional start promise. The operating contract and its examples are recorded here and in the guide. The verifier receives criteria 1 and 3 as unmet on missing input."
  ],
  "reopenWhen": "Operational evidence shows repeated incomplete-cache stops with reachable origins and an instance needs a separately budgeted host transfer of the saved commit's objects."
}
```

| Local state after the host fetch fails or times out | Start result |
| --- | --- |
| The clone has the chosen commit and every object its checkout needs. | Print the fallback advisory, create both worktrees and activate at the chosen commit. |
| The clone has the commit and lacks checkout content. | Print the fallback advisory, identify a missing object and exit nonzero. Keep the commit pending. |
| The missing checkout content has been restored. | Retry at the pending commit, materialize its files and record that commit in the registries and activation. |

The Git floor's manuals describe the revision and diff options. Its source supplies the lazy-fetch behavior. [Revision options](https://github.com/git/git/blob/v2.31.0/Documentation/rev-list-options.txt) · [Diff options](https://github.com/git/git/blob/v2.31.0/Documentation/diff-options.txt) · [Git's revision walker](https://github.com/git/git/blob/v2.31.0/builtin/rev-list.c)

## WO-291-D014 — Route the KIT reader through standing guidance

```json
{
  "id": "WO-291-D014",
  "date": "2026-12-01",
  "kind": "decision",
  "dispatch": "resume: next — Repair the document check on the executor handoff for WO-291. Ignored capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Link the KIT recovery paragraph to the standing execution guide. The guide explains recovery and cites its decision. Give the workstream board's Base, Integration and self-order descriptions separate paragraphs.",
  "evidence": [
    "The first document run on tree 3c34a6abd6ad7a80dbd0fad54968e50dd3b1be40 had one executed failure. The document checker found a direct link from the KIT First steps entry point to the execution record. Twelve suites passed before that failure and sixteen were left unrun.",
    "The execution guide's existing section on control-plane documents already explains how an unpinned target starts, how to recover missing objects and where the underlying decision was filed.",
    "The checker also identified a 132-word workstream paragraph. Reading it showed three distinct reader questions about the displayed base, the integration and staleness fields, and the observation of a self order."
  ],
  "rejected": [
    "Removing the recovery instructions would leave KIT readers without the command's remedy.",
    "Changing the entry-point rule or reclassifying the decision record would weaken the distinction the document checker enforces."
  ],
  "reopenWhen": "The document gate still reports a record in the KIT entry point or a linked standing section ceases to explain the recovery."
}
```

## WO-291-D015 — Verification reads criteria 1 and 3 as written

```json
{
  "id": "WO-291-D015",
  "date": "2026-12-01",
  "kind": "decision",
  "dispatch": "resume: verify",
  "decision": "The verifier judges criteria 1 and 3 met and records no defect. Each listed scenario holds at code identity 66ce74fff4bbbc0ede1441c5ab6a914d66cdf2d5079a7719bcc186708f25cdd1. The stop on a partial clone whose cached commit lacks checkout content is a refusal that names its remedy on a clone the pinned form cannot start either. Under product 14 section 3 it returns nothing and stays the follow-up WO-291-D010 named and WO-291-D013 settled.",
  "evidence": [
    "docs/verifications/WO-291/VER-001.md holds the criterion judgments. docs/evidence/WO-291/verification-001-probes.md holds the probes.",
    "The eleven start scenarios passed alone, the six rows of criterion 1 and the three of criterion 3 among them. Three planted faults in a scratch copy failed rows 5 and 6 of criterion 1 and row 3 of criterion 3 as their controls say.",
    "On a blobless clone with an unreachable origin, the unpinned start exited 1 after one advisory. It named the missing object, the saved commit and the retry command, kept the commit pending and left no worktree and no branch. An order pinned to the same commit exited 1 on the same clone with Git's own message and left the order branch behind.",
    "The committed incomplete-cache cases passed alone: after the object is restored, the retry starts at the saved commit although the origin has advanced.",
    "docs/product/14-how-work-runs.md section 3 lists what returns an order and says a refusal that names its remedy returns nothing where the contract permits it. docs/product/07-execution-guide.md, Where the control plane finds its documents, states this stop and its recovery."
  ],
  "rejected": [
    {
      "option": "Carry the executor's two unmet lines and fail",
      "reason": "No listed scenario fails and no ground of product 14 section 3 applies. A repair has nothing to change: an unreachable origin cannot supply the files, and the two ways to finish on a reachable one, the clone's own transport or a second transfer past the limit, each break a row the criterion does state."
    },
    {
      "option": "Record the criteria defective as absent-input",
      "reason": "That class is for data a criterion reads that does not exist at the base and that no step creates. The rows read fixture state the suite builds, and the candidate meets every one, so a record saying no candidate can meet them would be false."
    },
    {
      "option": "Record them defective as a contradiction",
      "reason": "The rows as written hold together. The tension appears only when rows 2 and 3 are read over clones the table does not name."
    }
  ],
  "reopenWhen": "The final review finds a listed row failing at the reviewed identity, or the owner records that a missed fetch must end in a started worktree on every registered clone."
}
```

## WO-291-D016 — The board reads a fresh unpinned start as stale

```json
{
  "id": "WO-291-D016",
  "date": "2026-12-01",
  "kind": "decision",
  "dispatch": "resume: verify",
  "decision": "Board the reading as a follow-up and return nothing on it. An unpinned order that started at a fetched tip shows integration diverged and stale yes while the clone's local base branch is behind that tip, which is the state the start leaves.",
  "evidence": [
    "docs/evidence/WO-291/verification-001-probes.md, Board probes, first row: an order activated one commit ahead of the clone's local base branch reads diverged and stale yes, and index --check passes.",
    "readTargetFacts in scripts/work-orders.mjs compares the recorded base with refs/heads/<baseBranch> of the clone. The start imports the fetched commit and moves no ref, as the scenarios of criterion 1 assert for the local branch and the remote-tracking ref.",
    "docs/workstreams/README.md defines diverged as every relation other than equal or ancestor, so the reading follows the written definition. Criterion 4 names the Base column alone, and each of its rows holds."
  ],
  "followup": "Give the workstream board a truthful integration reading for an order whose recorded base is ahead of the observed base-branch tip: observe a tip at least as new as the start's base, or report the relation without marking the member stale. Reproduce with the first board probe in docs/evidence/WO-291/verification-001-probes.md.",
  "rejected": [
    "Failing on it would return the order for a reading no criterion states and the written definition permits.",
    "Leaving it as a report sentence would lose it, and the unpinned form is now the default a planner writes."
  ],
  "reopenWhen": "An instance's board shows a freshly started unpinned order as stale, or the observation gains a relation for a base ahead of the branch."
}
```

## WO-291-D017 — An unpinned start imports a partial clone's whole branch

```json
{
  "id": "WO-291-D017",
  "date": "2026-12-01",
  "kind": "decision",
  "dispatch": "resume: verify",
  "decision": "Board the cost as a follow-up. On a partial clone the start fetches the base branch without the clone's objects to borrow and imports all of it, history and every file included, even when the clone already holds the tip.",
  "evidence": [
    "docs/evidence/WO-291/verification-001-probes.md, What an unpinned start imports into a partial clone: a blobless clone already at its origin's tip went from 9 packed objects in 2 packs to 19 in 3, and a file only an older commit holds became present.",
    "fetchTargetStartCommit in scripts/worktree.mjs passes alternates false for a partial clone. fetchRemoteBranch in scripts/lib/github-repository.mjs then reads no remote tip first, fetches the branch whole and always bundles it.",
    "WO-291-D007 chose the whole-branch import so that no walk of the clone starts its own transport. It records no cost. The transfer shares the one limit of the table, and past it the start falls back to the cache that WO-291-D013 covers."
  ],
  "followup": "Bound what an unpinned start imports into a partial clone by what the chosen commit's checkout needs, and skip the transfer when the clone already holds that. Keep the clone's own transport unused. Reproduce with the partial-clone probe in docs/evidence/WO-291/verification-001-probes.md.",
  "rejected": [
    "Calling it a regression: main has no unpinned start, and a pinned order on a partial clone behaves as before."
  ],
  "reopenWhen": "An instance registers a partial clone of a large repository, or a start on one reaches the fetch limit."
}
```

## WO-291-D018 — A target worktree is created with the clone's hooks off

```json
{
  "id": "WO-291-D018",
  "date": "2026-12-01",
  "kind": "decision",
  "dispatch": "resume: verify",
  "decision": "Board the unrecorded rule as a follow-up. The start now creates every target worktree with the host's safe Git options, so the clone's post-checkout hook no longer runs for a pinned order, where main ran it.",
  "evidence": [
    "docs/evidence/WO-291/verification-001-probes.md, Start probes, row A pinned: the start exits 0 at the pin and the hook leaves no marker. Plain Git on the same host runs the hook for worktree add and not with core.hooksPath=/dev/null.",
    "The base's scripts/worktree.mjs creates the target worktree with a plain worktree add at lines 1016 and 1019. The candidate passes HOST_GIT_READ to that call for both forms of the line.",
    "Row 6 of criterion 1 needs the hook silent on an unpinned start. The order's design says a pinned order starts as today. No decision or product passage states the rule for a pinned start.",
    "docs/product/07-execution-guide.md already describes the publish lane and the review diff as running with the target's hooks off, so the change follows the kit's standing practice for host Git."
  ],
  "followup": "State in product 07 and the kit guide that the host creates a target worktree with the clone's hooks off for both forms of the Repository line, or confine that to the unpinned start. Reproduce with probe A in docs/evidence/WO-291/verification-001-probes.md.",
  "rejected": [
    "Blocking on it as a regression: no document or case promised that a target's hook runs in the host's start, the change matches how the host already publishes and reviews, and every later Git command in the worktree still runs the target's hooks."
  ],
  "reopenWhen": "An instance reports a target repository whose post-checkout hook prepared its worktrees."
}
```

## WO-291-D019 — The fallback advisory does not say why the fetch missed

```json
{
  "id": "WO-291-D019",
  "date": "2026-12-01",
  "kind": "decision",
  "dispatch": "resume: verify",
  "decision": "Board the missing cause as a follow-up. The advisory names the commit and its date as criterion 3 asks, and gives the same words for an address the start will not use, a branch the origin lacks, a refused transfer and a passed limit.",
  "evidence": [
    "docs/evidence/WO-291/verification-001-probes.md, Start probes, rows C and I: an origin without the base branch and an ext:: address each print the one advisory form.",
    "fetchTargetStartCommit in scripts/worktree.mjs returns nothing for an unsupported address and catches every refusal of the host lane without keeping its message, which for a passed limit carries the bound.",
    "The first review round met this: a SHA-256 clone fell back with this advisory while the host lane's own refusal named the mismatch."
  ],
  "followup": "Carry the host lane's one-line cause in the fallback advisory: the limit it passed, the refusal Git printed, or the address form the start does not use. Keep it one line. Reproduce with probes C and I in docs/evidence/WO-291/verification-001-probes.md.",
  "rejected": [
    "Judging criterion 3 unmet on it: each of its rows holds, and the criterion asks for the commit and the date."
  ],
  "reopenWhen": "A session cannot tell from a start's output why its fetch missed, or a defect of the host lane hides behind the advisory again."
}
```

## WO-291-D020 — The start runs none of the clone's hooks, for either form of the line

```json
{
  "id": "WO-291-D020",
  "date": "2026-12-01",
  "kind": "decision",
  "dispatch": "resume: final review",
  "decision": "State the rule as built in product 07, the kit guide and the release's Read before upgrading: the host creates a target worktree with the clone's hooks off for both forms of the Repository line. This takes the documentation half of the follow-up WO-291-D018 named and changes no code.",
  "evidence": [
    "scripts/worktree.mjs, startTargetWorktree: the clone's ensureWorktree call is given HOST_GIT_READ whatever the line holds, and HOST_GIT_READ in scripts/lib/github-repository.mjs sets core.hooksPath=/dev/null.",
    "Criterion 1's sixth row needs a post-checkout hook silent on an unpinned start, and its case passed alone in this review. docs/evidence/WO-291/verification-001-probes.md, Start probes, row A pinned, shows the same for a pinned start, where main ran the hook.",
    "docs/product/07-execution-guide.md already says the publish lane runs with the target's hooks off. Before this decision no standing passage said so of the start, and the staged release notes did not tell an instance that a pinned start changed.",
    "The edit is to documents alone. The code identity stays 66ce74fff4bbbc0ede1441c5ab6a914d66cdf2d5079a7719bcc186708f25cdd1, whose complete review row stands."
  ],
  "rejected": [
    {
      "option": "Confine the hooks-off options to the unpinned start",
      "reason": "It is a source change at a new code identity, for a rule that would then differ by the form of one line. It also puts a target's hook back into the host's own process, which the publish lane and the review diff keep out."
    },
    {
      "option": "Leave the statement to a later planning pass",
      "reason": "The release would then change what a pinned start runs without saying so in the passage an instance reads before upgrading."
    },
    {
      "option": "Return the order on it as a regression",
      "reason": "No document or case promised that a target's hook runs in the host's start, row 6 of criterion 1 requires the opposite for the unpinned form, and every Git command a session runs in the worktree afterwards still uses the target's hooks."
    }
  ],
  "reopenWhen": "An instance reports a target repository whose post-checkout hook prepared its worktrees and that has no step to run after the start."
}
```

## WO-291-D021 — Final review: criteria 1 and 3 stand as verified, and the matched follow-up rows are read

```json
{
  "id": "WO-291-D021",
  "date": "2026-12-01",
  "kind": "decision",
  "dispatch": "resume: final review",
  "decision": "The final review judges criteria 1 and 3 met, as VER-001 did, and records no defect. Integration took in nothing. The other four findings of VER-001 stay on the board as filed. Of the 32 pending follow-up rows that match this change, the hooks statement is settled by WO-291-D020 and no other row's condition occurred.",
  "evidence": [
    "node scripts/harness.mjs bounded -- node --test --test-name-pattern over scripts/test-target-worktree-start.mjs: the eleven start scenarios, the two incomplete-cache cases, the direct activation, the start plan and the interrupted retry passed, 16 of 16, at code identity 66ce74fff4bbbc0ede1441c5ab6a914d66cdf2d5079a7719bcc186708f25cdd1.",
    "The ignored capture with SHA-256 0c3c2ec2c039ee98d04aa70a58239e0c2f44cb987054517d88dd7b05ea223098 is in this worktree's intake under that digest. It shows the operator handing the incomplete-cache choice to the executor with a consultation, as WO-291-D013 says. Product 07 states the stop and its recovery, and an order pinned to the same commit cannot start on that clone either.",
    "scripts/lib/target-base.mjs keeps the activation base when it is no ancestor of the merge base with the clone's tracking ref, so the commit lint and the publish range hold the order's own commits when the recorded base is ahead of that ref, the state an unpinned start leaves. changeInBase in scripts/lib/drive-route.mjs asks only whether the order's head reached the tracking ref.",
    "npm run worktree -- integrate WO-291 printed that the worktree is not behind main. origin/main is 46c2914452be3e126b6c3371117edadf58c2e4dc, the merge base.",
    "npm run plan -- followups --touching listed 32 pending rows. Twenty-eight name a changed file and a condition this change did not meet; FUP-f6686358b769fef3 is among them, and this review publishes in the spelling it records as allowed. The other four are VER-001's own, and WO-291-D020 settles one of them."
  ],
  "rejected": [
    {
      "option": "Record criteria 1 and 3 defective",
      "reason": "Each listed row holds at the reviewed identity, so a record saying no candidate can meet them would be false."
    },
    {
      "option": "Fail on the executor's two unmet lines",
      "reason": "The input behind them is not a listed row, the start refuses it with a named remedy the standing guide states, and a repair has nothing to change while the origin cannot be reached."
    },
    {
      "option": "Repair the board's integration reading or the partial-clone import here",
      "reason": "Each is a source change outside the criteria that breaks no behavior main had. Both are boarded with their reproductions by WO-291-D016 and WO-291-D017."
    }
  ],
  "reopenWhen": "A listed row of criterion 1 or 3 fails at a later identity, or the owner records that a missed fetch must end in a started worktree on every registered clone."
}
```
