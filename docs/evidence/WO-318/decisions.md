# WO-318 decisions

## WO-318-D001

### Establish the planning limit on the original checkout

```json
{
  "id": "WO-318-D001",
  "date": "2026-12-13",
  "dispatch": "resume: next (WO-318 base controls before activation)",
  "decision": "Use cc3c6fe417fcaf1f10fef0db5cd26adb95a0e1a9 as the activation base for both independent admission controls. Run them before any source edit, including the repair needed to read the filed header.",
  "evidence": [
    "The worktree registry, HEAD and the branch creation reflog agree on cc3c6fe41. Its tag is v1.14.0. The filed order matches HEAD, SHA-256 474729f2a5b34e7a22f64d722308dbdb088909a4c7d0c04cb653a8093bd302aa.",
    "Initial status found no activation. The preserved-start helper refused the comma-separated effort field before recording anything. Bootstrap built the base runtime. The inherited changes are the starter receipt and its two projections.",
    "The order requires the native hook and the Codex helper on separate copies with a synthetic ceiling of 23 and a counter at 20."
  ],
  "rejected": [
    {"option": "Run on the earlier planning revision","reason": "That revision does not include the intervening changes to the hook and the helper."},
    {"option": "Change the reviewed effort line","reason": "It is bound to the planning receipt. Both WO-318 and WO-307 express three distinct roles and levels unambiguously."}
  ],
  "reopenWhen": "The activation checkpoint names a different parent, or either control fails to reach the specified refusal."
}
```

## WO-318-D002 — Assign application target v1.15.0

```json
{
  "id": "WO-318-D002",
  "date": "2026-12-14",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.15.0, the next minor above the observed release baseline v1.14.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.14.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-318-a-planning-dispatch-keeps-an-accepted-worker-cap.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision.",
  "releaseTarget": "v1.15.0"
}
```

## WO-318-D003

### Activate the filed order without changing its authority

```json
{
  "id": "WO-318-D003",
  "date": "2026-12-14",
  "dispatch": "resume: next (WO-318 activation and adjacent-0001)",
  "decision": "Read the three effort assignments with either consistent separator already in use. Preserve the declared roles, level vocabulary and source text. Finish the existing worktree start and keep the inherited sibling receipt.",
  "evidence": [
    "The activation refusal named the malformed Effort field. The filed header in WO-318 assigns xhigh, xhigh and high with commas. WO-307 uses the same punctuation. The reader allowed only semicolons.",
    "The activation checkpoint has parent cc3c6fe417fcaf1f10fef0db5cd26adb95a0e1a9. The original header reached the executor briefing. scripts/test-resume.sh exercises both accepted forms, a missing role, an unknown level and mixed separators.",
    "Before that parser edit, two independently bootstrapped fixtures both refused use 21 at count 20 and cap 20. The native permission response denied the request. The worker command exited 2 with no launch. See native.json and helper.json."
  ],
  "rejected": [
    {"option": "Edit the signed-off order or start a replacement worktree", "reason": "The order and worktree were already present. Changing either would lose the correspondence with the judged source or the pending receipt."},
    {"option": "Split the field on arbitrary punctuation", "reason": "That would accept damaged headers and hide missing or misplaced roles."}
  ],
  "reopenWhen": "The header contract changes, or a filed assignment passes validation and the briefing reads a different role or effort."
}
```

To replay the two base controls, bootstrap the activation base and copy
`base-controls.mjs` to the session scratch directory. From that checkout
run the following commands separately. Each test constructs and removes
its own temporary checkout. The seed is synthetic. It exercises the base
admission path without assuming that the base command could issue a grant.

```sh
scratch=$(node scripts/harness.mjs scratch)
node scripts/harness.mjs bounded -- node --test --test-name-pattern '^WO-318 planning cap base native$' "$scratch/base-controls.mjs"
node scripts/harness.mjs bounded -- node --test --test-name-pattern '^WO-318 planning cap base helper$' "$scratch/base-controls.mjs"
```

The first fixture draft lacked the compiler and Beacons runtime inputs.
The retained driver supplies both. Setup failures count as no observation.

## WO-318-D004

### Keep the original journal, counter and owner evidence together

```json
{
  "id": "WO-318-D004",
  "date": "2026-12-14",
  "dispatch": "resume: next (WO-318 implementation)",
  "decision": "Bind plan start to its branch and a unique boundary in the planner's local dispatch journal. Re-entry attaches the current planner to that open pass. Read its counter and ceiling together. Accept only a higher worker total or unlimited, backed by an attributed prompt for that boundary and matching intake bytes. End the grant on cutoff, cancellation or the successful result of the existing publication command.",
  "evidence": [
    "Product 14 sections 3 and 5 and the November 25 pass identify the scope and owner. Product 07 and the kit describe the two host routes. The base controls show what the order-only fold missed.",
    "The tests in scripts/test-dispatch-bound.mjs exercise the command, the generated permission and Codex hooks, the real review helper with a counted fixture transport, and a local publication fixture. No external worker or forge receives the fixture.",
    "A reset on attachment yields zero observed uses instead of 20. The retained counter preserves 19 launches and one re-task. An independent ID per observation charges two uses. Sharing an existing invocation ID charges one.",
    "The planning session has no order to restore. The Codex prompt hook keeps attribution metadata and a digest. The capture remains in ignored intake. The recorder supplies its own attestation.",
    "The estimated line count covered the fold. The implementation also handles the two prompt writers, attaches the current session, orders publication and cancellation against the original journal, and checks scope through the command path. It introduces no second counter or standing budget."
  ],
  "rejected": [
    {"option": "Copy the counter into the new session", "reason": "A second writable copy can diverge on a re-task, repeated observation or subsequent return to the original session."},
    {"option": "Infer consent from the actor flags or a matching digest alone", "reason": "A worker can repeat identical words. The message source, attachment, worker total and planning scope are independently required."},
    {"option": "Join observations by command text or elapsed time", "reason": "Two deliberate invocations can be identical. The CLI assigns an independent ID when the host supplied none."},
    {"option": "Infer completion from a push, branch name or attempted publication", "reason": "The fixture can push and still fail to open a pull request. The grant must survive that failure."}
  ],
  "reopenWhen": "A host exposes another trusted invocation or owner identity, a supported planning grant cannot be expressed or attributed, or a planning stop on a different metric justifies extending this scope."
}
```

The native hook observes Agent and Task, re-tasks such as a known resume
or SendMessage, and literal worker commands. The Codex helper charges its
own launch. A direct Codex spawn or re-task has no native spawn hook.
Its session tracks the use explicitly. An unattributed remainder stays
unknown. The configured refusal or advisory still applies to observed uses.

The new message check admits an affirmative grant naming workers or a
worker cap, a whole number or unlimited, and this planning pass or its
exact branch. The attachment must be current. Repeating the same
authorization is idempotent. The scope excludes other metrics. A fresh
planner session can attach to the original branch without redoing startup.
If there is no usable host binding, ordinary limits remain in force.

## WO-318-D005

### Qualify the two admission paths and refresh the evidence they consume

```json
{
  "id": "WO-318-D005",
  "date": "2026-12-14",
  "dispatch": "resume: next (WO-318 checks before independent review)",
  "decision": "Keep the base controls, the six passing command cases and the twelve single-fault results. Release the additive compiler and skeleton behavior as 0.47.0 and 0.105.0. Update exact dependency pins and regenerate only the affected evidence and examples.",
  "evidence": [
    "checks.json contains the two admissions at use 21, the recovered usage, one scoped acceptance per copy, matching budget digests and the helper refusal with zero calls at use 24. The command cases passed separately before each series of faults.",
    "The second series checks the observed launcher calls and recorded events even when the command wrongly exits successfully. It writes the higher ceiling into the fixture budget for the standing-file control and strips the attribution predicate for the provenance control.",
    "roots.json measures CLAUDE.md at 7943 bytes. Each installed planner skill uses 28025 bytes. Each total grew from 35632 to 35968, within the existing acceptance of 39444. The two installations report no breach. No budget was edited.",
    "The generated Codex hook now carries the planning boundary. Skeleton records and reads the same boundary, counts uses and supplies planner guidance. The hook protocol and console source remain compatible. The lockfile, package pins and compiler artifact constant identify their respective builds.",
    "Sync selected authority, artifact identity, verification and feedback edition 001 under WO-318. Feedback carries the WO-300 feedback-004 live audit under its existing comparison of normalized inputs. It is not a new live observation.",
    "The first sync regenerated a board with 130 maturity mismatch lines. The fixed input and the new report are identical by value except for subject and policyHash. The compiler moved the latter from fnv1a64:71684ceec2b981bf to fnv1a64:08d2ab91593f8218. The manifest now pins a fixed copy of feedback-001/feedback.json at SHA-256 7b4803ec5829c96ac723969691eb5f9539cb8f4c2e975c92389bcea9ee3a8c2b. The console writer and checker agree on all six cases with zero mismatch lines.",
    "The publication check named a stale software-engineer edition after the product edits. The operator commands check identified the missing guide marker. The planning recording command belongs to the agent, so its block is marked aside. The operator page follows the release version."
  ],
  "rejected": [
    {"option": "Regenerate snapshots while keeping the mismatched report", "reason": "That would present ten measured fixture mechanisms as unavailable."},
    {"option": "Point the fixture to a moving edition or bump the console package", "reason": "The recorded board needs a fixed input and the console implementation did not change."},
    {"option": "Raise the installed-root ceilings", "reason": "The existing accepted ceilings cover the measurements."}
  ],
  "reopenWhen": "The compiled policy, a host boundary, the fixed report or one of the installed roots changes enough to alter an observation."
}
```

The retained tests use synthetic identities and the fixture transport.
The copy contained the built packages, workspace links, scripts and
root manifests. Run the command in [checks.json](checks.json) once per
case. Each fault replaces the first indicated span in one isolated file
and restores the clean copy before the next run. The two admission paths
use different checkouts. The permission hook's empty object allows the
tool, and the increase from 20 to 21 establishes a charged admission.
All twelve failures occurred at their corresponding assertions. The
launcher count changed from zero to one and the worker return wrote one
unauthorized event in their respective controls.

[Installed roots](roots.json) uses the same `measureColdStarts` reader
as the process budget. Each row includes the common instruction floor,
the installed skill, its total against v1.14.0 and the applicable budget
verdict. The counter observations cover only what the host exposes.

## WO-318-D006

### Paired review of the implementation

```json
{
  "id": "WO-318-D006",
  "date": "2026-12-14",
  "dispatch": "resume: next (WO-318 review round 1)",
  "decision": "Repair the ten defects below as one change before recheck. Record the limit of the shared-ID observation. All four workers read the same tree independently.",
  "evidence": [
    "The four default Codex workers reviewed 0e014726570ff3d0acd752501de6a2050e5b6017 against cc3c6fe417fcaf1f10fef0db5cd26adb95a0e1a9. The change review helper recorded the criteria, design, consistency and combined reports. Their effective model and effort readback was unavailable.",
    "The isolated stale-reads probe read the same pending acceptance twice before issuing either append. Both calls returned true and the journal held two grants. The writer probe held the original planner's live reservation and another Codex thread still resumed with cap 23.",
    "The consistency worker ran the native case at the pinned tree and checked edition and generated fixture bytes. The remaining findings are source traces of the kit's writers."
  ],
  "rejected": [
    {"option": "Rely on one session issuing its commands in sequence", "reason": "An actual same-session recording can overlap another. A distinct session can meet an existing live writer."},
    {"option": "Use the current role as an index of all earlier dispatches", "reason": "A host can legitimately change a session's role before a different planner closes the original pass."}
  ],
  "reopenWhen": "A review recheck or a gate demonstrates that a supported writer still loses, duplicates or misattributes a grant, or a host exposes a shared launch identity.",
  "roundFindings": [
    {"id":"R1-01","finders":["criteria","design","combined"],"class":"criterion","disposition":"fixed"},
    {"id":"R1-02","finders":["design","combined"],"class":"criterion","disposition":"fixed"},
    {"id":"R1-03","finders":["combined"],"class":"criterion","disposition":"fixed"},
    {"id":"R1-04","finders":["design"],"class":"lesser","disposition":"fixed"},
    {"id":"R1-05","finders":["criteria","design"],"class":"criterion","disposition":"fixed"},
    {"id":"R1-06","finders":["combined"],"class":"criterion","disposition":"fixed"},
    {"id":"R1-07","finders":["consistency"],"class":"criterion","disposition":"fixed"},
    {"id":"R1-08","finders":["combined","consistency"],"class":"lesser","disposition":"fixed"},
    {"id":"R1-09","finders":["consistency"],"class":"lesser","disposition":"fixed"},
    {"id":"R1-10","finders":["consistency"],"class":"lesser","disposition":"fixed"},
    {"id":"R1-11","finders":["combined"],"class":"none","disposition":"recorded"}
  ]
}
```

| Finding | Writer and judgment before repair | Cost of the disposition |
| --- | --- | --- |
| R1-01 | Two concurrent recordings can append the same acceptance. Open. | Serialize a fresh read through append with the kit's existing evidence lock. |
| R1-02 | A Codex thread can take over from the current writer. Open. | Use the existing command writer reservation around planning changes. |
| R1-03 | The native host changes a session's role. A resumed pass then loses its original binding. Closed. | Discover the opening in the retained journal and check the original boundary. |
| R1-04 | An interrupted start can leave a branch and draft without the dispatch record. Closed. | Record the opening before switching branches, cancel failed starts and recover an interrupted attachment from the opening. |
| R1-05 | An attributed owner grant followed by a review direction is refused. Closed. | Recognize a separate task direction while retaining the digest of the entire message. |
| R1-06 | The owner can put the scope before the ceiling. Closed. | Parse both scope positions and require the same affirmative worker grant. |
| R1-07 | A planner that ended its earlier pass cannot open a new one from clean main. Closed. | Check the earlier boundary's end on reuse and keep the existing session accounting. |
| R1-08 | A template or fixture module change can skip a consumer. Open. | Pin the criterion's 20 uses and include the direct and imported setup inputs in suite selection. |
| R1-09 | The kit's recovery paragraph points to a spelling outside the installed publish rule. Closed. | Link the admitted publication command and exercise that entry in the local fixture. |
| R1-10 | Missing planning flags produce an order-only remedy. Closed. | Give both argument and actor parsing the selected usage. |
| R1-11 | No writer was found that transfers a shell invocation ID to a separate CLI process. The two adapters can be given one stable ID by a host fixture. | Keep the scope explicit. The adapter comparison demonstrates the fold only. The actual Codex CLI has no shell ID to propagate. |

The [recheck observations](recheck.json) retain nine clean cases and a
second complete set of twelve detected faults at the repaired sources.
The three added cases cover overlapping commands, the live reservation,
and reopening from the retained journal after the original writer's role
changes. They include the missing-flag remedy and both message forms.
The publication fixture initially tried to link over the test repository's
existing introduction marker. It now places the command source at that
tracked path before the fixture commit and invokes the node entry.

The process meter reports a pre-existing sequence size over its budget.
The working copy and activation base both measured 18330 bytes before
integration. The sequence and budget files were unchanged by this work.
This observation is separate from the measured planner roots.

## WO-318-D007

### Recheck the grant and recover after an interrupted switch

```json
{
  "id": "WO-318-D007",
  "date": "2026-12-14",
  "dispatch": "resume: next (WO-318 review round 2)",
  "decision": "Use the kit's existing process-owned host lock around planning transitions. Recognize a separate review task by its full form, including numbered criteria, and reject unrelated or conflicting instructions in a grant. Send those repairs to a final combined review.",
  "evidence": [
    "All four workers rechecked their own findings and the whole change at cb465f52dcc92c5de2467422fef71e1f11dce12b. The design reviewer found that the interrupted-start repair covered the journal but left the evidence lock behind. The combined worker independently found the same failure.",
    "The opening command in a bounded fixture exited 17 immediately after the switch. The replacement session could not resume because the old directory still marked an active evidence writer. This closed failure violates criterion 1.",
    "All four reports name the same open criterion 2 defect in the follow-up filter. A host-attributed message can grant a total and then condition it, withdraw it or lower it in words. The isolated conditional-grant case failed because the command recorded the grant. The combined and consistency reports also found a closed failure for numbered review directions.",
    "The existing command writer protects a different session's reservation. A separate per-checkout lock serializes even calls of the same session. The host lock helper releases its kernel lock on pipe close."
  ],
  "rejected": [
    {"option": "Remove an existing evidence lock on re-entry", "reason": "The directory alone cannot tell an active writer from an exited one."},
    {"option": "Add more veto words", "reason": "An omitted synonym can admit a contradictory grant and numbers can identify review criteria. A complete task direction is a narrower, testable exception."}
  ],
  "reopenWhen": "An interrupted writer still strands the original pass or a qualified message changes the worker allowance."
}
```

The repaired [admission results](admission.json) show eleven passing
cases and all twelve controls failing at their intended assertions.
The abrupt-exit case ends the child inside the switch callback, then
attaches a replacement planner and records a grant. The qualification
case rejects a condition, a withdrawal and two written lower bounds
before accepting a review task that names criteria by number. Both
concurrent recordings complete and the journal contains one grant.

## WO-318-D008

### Final review of the repair delta

```json
{
  "id": "WO-318-D008",
  "date": "2026-12-14",
  "dispatch": "resume: next (WO-318 review round 3)",
  "decision": "Recognize the subject of a short review instruction separately from its verb, including a revised plan and numbered criteria. Retain the refusal for anything outside a clear grant and supported task directions. End the independent ladder here.",
  "evidence": [
    "The final default worker read the delta from cb465f52dcc92c5de2467422fef71e1f11dce12b to 1951d495eaaf49984ea8011fe11a689f9db6c7e9. It identified one criterion 2 defect. The writer is an owner using the documented form, with a request to review the revised plan in the following sentence.",
    "A separate bounded command fixture confirmed the closed failure at the host-attributed grant check. The cost is the subject matcher, a command-level case alongside the conflicting directions and an explicit guide example.",
    "The three rounds used nine worker calls including four re-tasks. The review helper recorded every report. The host exposed the requested worker selection and no effective worker model or effort readback."
  ],
  "rejected": [
    {"option": "Accept any sentence beginning with a review verb", "reason": "The previous round's contrary and conditional directions show that a verb alone cannot establish scope."}
  ],
  "reopenWhen": "A supported task direction prevents a grant, or a disputed total reaches admission."
}
```

The first subject matcher read the word criteria as a modifier even
before a number. The bounded directions case caught that refusal.
Restricting the modifier to criteria reviews preserved numbered tasks.
The rerun passed the revised-plan and numbered directions as well as the
four zero-event controls.

## WO-318-D009

<!-- integration refs/dotln/checkpoint/WO-318/2 -->

```json
{
  "id": "WO-318-D009",
  "date": "2026-12-14",
  "releaseTarget": null,
  "dispatch": "resume: next; worktree integrate WO-318",
  "decision": "Draft integration record: preserve both bases and recovery material; reviewer must assess carried-forward claims and complete this record.",
  "evidence": [
    "refs/dotln/checkpoint/WO-318/2",
    "base cc3c6fe417fcaf1f10fef0db5cd26adb95a0e1a9",
    "upstream 75aaa41fb4805891ccfe6d611e1b8dc26bd1810a",
    "release preparation: WO-318 target v1.15.0 remains current. Files changed: docs/evidence/WO-318/meta.json. Meter snapshot: docs/evidence/WO-318/meta.json, 3872 bytes. Tag observation: local snapshot only."
  ],
  "rejected": [
    {
      "option": "Rewrite reviewed commits or drop a stash before application completes",
      "reason": "Both histories and unfinished recovery material must remain available."
    }
  ],
  "reopenWhen": "An authored resolution changes behavior, contracts, authority or acceptance; return that finding through repair and fresh independent verification."
}
```

Integration date: 2026-12-14. Original base: `cc3c6fe417fcaf1f10fef0db5cd26adb95a0e1a9`.
Fetched main: `75aaa41fb4805891ccfe6d611e1b8dc26bd1810a`. Checkpoint: `refs/dotln/checkpoint/WO-318/2`.
Named stash dropped after completed application: `c83c7bb807234bbb0e3735759acf75f40f26d15f` (WO-318 integrate 2026-12-14).
Resolved projections: docs/publication/software-engineer-toc.md, docs/work-orders/README.md.
Release preparation: WO-318 target v1.15.0 remains current. Files changed: docs/evidence/WO-318/meta.json. Meter snapshot: docs/evidence/WO-318/meta.json, 3872 bytes. Tag observation: local snapshot only.
Carried-forward claims: completed by the final review (FINAL-001). None rests on the earlier base. Main's movement from `cc3c6fe41` to `75aaa41fb` changed 28 documents and no file under `scripts`, `packages` or the installed hooks. The integration ran before either verification: checkpoints 3 to 10 all have `75aaa41fb` as their parent, so VER-001 and VER-002 judged integrated trees, and VER-001 replayed the two base controls against `75aaa41fb`. FINAL-001's own integration took in nothing, and the code identity it read, `b6be5b09…`, is the one VER-002 judged. FINAL-001 returns the order on a finding the integration did not cause ([WO-318-D017](#wo-318-d017)).
Authored conflicts observed: none.
The command prints what main's merge touched apart from the checks this order owes; results remain untested until executed.

## WO-318-D010

### Keep the exact refusal for callers outside planning

```json
{
  "id": "WO-318-D010",
  "date": "2026-12-14",
  "dispatch": "resume: next (WO-318 first complete selection)",
  "decision": "Pass the open planning state beside the resolved cap and counter. Insert the planning flag in the command only for that dispatch. Preserve the original full refusal digest and give the planning case its own assertion. Repeat the complete review selection with keep-going.",
  "evidence": [
    "npm test -- --review ran for 0 h 23 min at code identity 716fb3bf1fa972d1ab2bd77bcb9fba94e382b28de491b5e913af6c2be2cc4493. The first failing task was harness-fixtures shard 3. The runner reported 28 passing suites and 18 incomplete or failing suites. The task log contains one FAIL line and stopped scheduling after that task.",
    "The refusal case in scripts/test-harness.mjs opens an executor session. I had appended a planning instruction there too. The complete refusal hashed to e72f586297be01e567d4c86847e565bf4022ae67bb63ec4c0594edaae56c1138 instead of the baseline fdbc287a6584cb8ab56e92a2c46d31e0791daea15e77e4c03ed60b24642bc9d2. A bounded single-case reproduction failed with the same values.",
    "After the repair the same refuse case passed all four tests including the digest. The native planning case checks that its actual refusal names the planning form of the command. The installed bundle is generated by the harness writer from the rebuilt skeleton.",
    "The last independent reviewer judged tree 1951d495eaaf49984ea8011fe11a689f9db6c7e9. The review-direction repair changed 24 code and test lines by additions plus removals and eight guide lines. This gate repair changed twelve code and test lines. The running gate owns its repair and no further reviewer runs."
  ],
  "rejected": [
    {"option": "Replace the pinned refusal hash or narrow the old test", "reason": "The baseline protects the complete remedy for ordinary sessions. Those callers have no planning binding."}
  ],
  "reopenWhen": "An ordinary session's refusal changes or a live planning refusal omits its recording route."
}
```

The integrated tree before the gate repair is represented by
[integrated.json](integrated.json). The repaired [command and control
results](qualified.json) report eleven passes and twelve faults detected
at the intended assertions. The separate advisory case passed seven tests.
Sync generated a new authority edition from the revised worker refusal
and retained the earlier edition. All other evidence selections remained
current on this sync.

## WO-318-D011

### Qualify the repaired admission paths together

```json
{
  "id": "WO-318-D011",
  "date": "2026-12-14",
  "dispatch": "resume: next (WO-318 complete review rerun)",
  "decision": "Use the integrated complete run for both the planning changes and the startup reader. Keep the existing limits and report only the usage each host can attribute.",
  "evidence": [
    "npm test -- --review --keep-going passed all 46 required suites at 0d786809df4f9f56aa260b14d8f6b2d4ed8c6024d904b1bc77e50a433ca1bb01 in 1 h 16 min. The host recorded 123 fresh tasks, none unrun, and an unchanged code identity. The same row closed adjacent-0001.",
    "The four source and runtime digests in qualified.json still match. Each admission fixture recovered nineteen launches and one re-task at a ceiling of 23. Each retained the original budget digest. The helper made one call at use 21 and zero at use 24.",
    "The integrated planning sequence is 18022 bytes in both main and the worktree. Its 8192-byte baseline has an existing 18028-byte acceptance in docs/control/budgets.json. The earlier 18330-byte observation predates integration.",
    "The diff against integrated main across compiler and skeleton sources, scripts/lib and both command entry points is 637 additions and 139 removals. The original estimate missed the owner-message checks, durable dispatch attachment and recovery, and command wiring. D004 records why both hosts need those changes."
  ],
  "rejected": [
    {"option": "Treat the fixture's shared invocation ID as proof of cross-process coverage", "reason": "The ordinary Codex command has no ambient shell invocation ID. The fixture proves deduplication when the same stable ID is present."}
  ],
  "reopenWhen": "A host supplies a shared identity that the adapters fail to preserve, the recorded source digests change, or a supported grant or re-entry contradicts the observed result."
}
```

## WO-318-D012

### Identify the dispatch in each draft decision

```json
{
  "id": "WO-318-D012",
  "date": "2026-12-14",
  "dispatch": "resume: next (WO-318 document qualification)",
  "decision": "Label each new decision with its lifecycle dispatch and retain the local step in parentheses. Regenerate the decisions index and repeat the document selection.",
  "evidence": [
    "The first npm run test:docs stopped at docs-check after 0 h 3 min. All nine failures identified missing control prefixes in the dispatch fields of D001, D003 through D008, D010 and D011. I had used the step descriptions alone.",
    "The validDispatch check in scripts/docs-check.mjs requires a recognized prefix and a one-line description. The prefix and length case in scripts/test-docs-check.mjs distinguishes new rows from historical exceptions. The two generated decisions already identified the dispatch."
  ],
  "rejected": [
    {"option": "Exempt the new decisions as historical", "reason": "They belong to this open implementation and can be corrected before filing."}
  ],
  "reopenWhen": "The document check identifies a draft with missing or incorrect dispatch provenance."
}
```

## WO-318-D013

### Return the order: plan start refuses a session with an earlier role

```json
{
  "id": "WO-318-D013",
  "date": "2026-12-14",
  "dispatch": "resume: verify (WO-318 VER-001 findings)",
  "decision": "Fail VER-001 on one regression against main and board four follow-ups in the order's declared surfaces. Criteria 1 and 2 are met. Every row, the twelve recorded plants and both base controls reproduced. plan start <slug> on clean main now refuses a Claude Code session whose harness role came from an earlier documented phrase, where main opened the pass.",
  "evidence": [
    "ver-001/probe-role.mjs F1: a session typed resume: status or resume: release close, then planning: next pass. The installed prompt hook kept the role executor or release-close and told the session it resolved role planner. plan start then refused with 'plan start requires a planner session' and left main selected. A copy of main 75aaa41fb opened planning/<date>-next for the same inputs.",
    "scripts/lib/dispatch-bound.mjs planner() throws for a session state whose role is not planner. startPlanning opens without a binding only when the session has no state file. The prompt hook keeps an earlier role when an auxiliary phrase follows (packages/skeleton/src/harness-host.ts, the role assignment after prompt role resolution).",
    "Product 07 Operator-opened planning pass names only clean main and a fresh register as plan start's preconditions, and the kit's first pass names clean main. Only re-entry asks for a planner session in the documents this change wrote. The operator guide says resume: status tells where an order stands at any time; product 07's phrase table makes it read-only and runs resume: release close in a main-checkout session. The order's Design keeps the ordinary cap when the binding is absent, and its non-goal limits the scope to subagentCap.",
    "ver-001/probe-planning.mjs F2 to F4 and ver-001/scan-time.mjs F5 reproduce the follow-ups VER-001 lists, and ver-001/results.json records every observation."
  ],
  "rejected": [
    {
      "option": "Judge F1 a refusal that names its remedy",
      "reason": "The contract for opening a pass states no planner-session precondition. The hook told the same session that it was the planner, and main opened the pass."
    },
    {
      "option": "Return the order on F2, the unreadable journal row",
      "reason": "The row comes from an interrupted append, not from a writer's ordinary output. Its regression is boarded for the repair to take within the Boy Scout bound."
    }
  ],
  "followup": "Repair F1: plan start <slug> on clean main opens the pass in every session main admitted. A session whose recorded role is not planner either takes the planning binding without erasing its observations, or opens without a binding under the ordinary cap. Take these within the Boy Scout bound or board them: F2, publication must not depend on reading unrelated journal rows; F3, an opening stopped before its branch switch must not strand its slug; F4, the planning accept-overrun and plan cancel refusals name their own route; F5, an attached planner's admission should not reread every session journal in the checkout.",
  "reopenWhen": "A repair changes plan start's session handling, the opening or publication route, or the planning journal read, or the host gives a session one role for each dispatch phrase."
}
```

## WO-318-D014

### Open a branch without taking over a session

```json
{
  "id": "WO-318-D014",
  "date": "2026-12-14",
  "dispatch": "resume: fix (WO-318 VER-001)",
  "decision": "Keep branch creation available on clean main when the session retains another role or an open pass. Preserve its observations, keep the configured cap on the new branch and create no second binding. Require a planner for re-entry and the attached planner to grant or cancel. Make a stopped opening retryable and keep a damaged observation from blocking publication.",
  "evidence": [
    "VER-001 and the two bounded reproductions in ver-001/probe-role.mjs show the prompt hook directing an executor or release-close session to planning. Both openings originally failed on main. Both now open the requested branch, as does the planning-first control.",
    "The startup after another role case in scripts/test-dispatch-bound.mjs failed with a prior verifier. It now preserves the session bytes and its earlier use. An order allowance of 30 on main yields 20 on the unbound branch. Another planner cannot resume that branch.",
    "The three bounded reproductions in ver-001/probe-planning.mjs first failed on a torn journal row, an abandoned opening and two refusals naming startup. The local forge now returns success, the same slug opens again and the refusals name their own command and the attached planner session.",
    "The original journal keeps the opening before the switch. A retry under the checkout lock retires only a lone opening in an intact journal when Git reports the branch absent. The existing interrupted switch case still recovers a branch that was created.",
    "The torn append case leaves a partial line with no terminator. The cap falls back to 20. The publication result starts a separate line, and re-entry reports the dispatch ended.",
    "VER-001 measured 330 journals read for each attached use. In the bounded comparison the previous scan met the fixture's unrelated nonregular journal and returned cap 20. Looking up the bound origin alone recovered 23 and charged use 21. Opening and re-entry still search all origins. No additional index is needed."
  ],
  "rejected": [
    {"option": "Keep refusing startup after an earlier phrase", "reason": "This would retain the regression against main in the two documented sessions."},
    {"option": "Replace the earlier role or copy its allowance", "reason": "The host still owns its observations. The previous order or pass cannot authorize more workers on a new branch."},
    {"option": "Ignore damaged rows when granting a ceiling", "reason": "A missing row might have ended the grant. Publication can record its own success while higher admission remains unavailable."},
    {"option": "Write the opening after the switch", "reason": "A stop after the switch would leave an existing branch with no dispatch to resume."}
  ],
  "reopenWhen": "The host changes the role retained after an auxiliary phrase, more than one writer can open the same branch outside the checkout lock, or an interruption leaves a valid opening impossible to resume or retry."
}
```

The [verification](../../verifications/WO-318/VER-001.md) and its
[decision](#wo-318-d013) supply the repair boundary. The two instruction
sets describe when to use a fresh session and how to recover on either
side of branch creation. The higher cap still requires a message that
the host attributes to the owner. The worker limit and the configured
stop stay in effect when that proof is unavailable.

[Repair checks](repair-checks.json) records 18 isolated planning cases,
seven saved probes, five clean controls and the assertions that caught
all twelve planted faults. The scratch copy for the controls used the
file list from [the verification copy script](ver-001/main-copy.zsh).
The first attempt stopped because zsh treated its variable `modules`
as read-only. Renaming that variable to `dependencies` in scratch let
the unchanged [fault driver](ver-001/run-plants.mjs) run. The four
source digests match the checkout. Both installed planner roots still
measure 35,968 bytes with the common floor.

Local release preparation kept v1.15.0. The repair changed the launchpad
scripts and their tests. The package changes in [D005](#wo-318-d005)
stand. Editing the opening instructions changed one source lock.
`npm run sync` refreshed the software engineer edition, and
`npm run publication:check` matched all 45 linked sections in that
edition and all 29 in the other.

## WO-318-D015

### Separate the publication record even after a readable last row

```json
{
  "id": "WO-318-D015",
  "date": "2026-12-14",
  "dispatch": "resume: fix (WO-318 combined repair review)",
  "kind": "correction",
  "misread": "I took a readable final JSON object as proof that the line had its terminator.",
  "meant": "The journal reader accepts a final object without a newline. The next record must still start on a separate line.",
  "changed": "Check the last byte of a nonempty regular file on every planning append. Add the separator if needed. Cover a terminal publication after removing just the last newline.",
  "decision": "Fix the publication loss found in the combined review. Keep the historical verification helper intact and supply the tested zsh replay here. One combined read compared 2ca4241a9f3143a09f4604e28deedbc3fb6cda0c with the exact VER-001 subject c8d9c83abcbf9b883d72ac13b2cfd22519133493.",
  "evidence": [
    "Review F1 was an open failure. An interrupted append can leave the complete object while losing its final line feed. The local terminal publisher returned success, but the new test failed at successful publication has a scoped result row. The working case read the prior grant of 23, recorded the branch and commit, refused re-entry and returned to cap 20.",
    "The change costs one last-byte read per nonempty planning append. The existing closed-journal writer in scripts/lib/worktree-removal.mjs uses the same check. Admission has no extra read.",
    "Review F2 was a closed failure in the saved copy helper. Its zsh assignment prevented the scratch copy. The command below changes the variable name only in session scratch. It ran the unmodified verifier's driver on a fresh copy twice, once for each repair tree.",
    "repair-recheck.json records 19 planning cases and seven retained verification probes passing. All five clean controls passed before all twelve planted faults failed at their intended assertions. The four copied inputs matched the working files byte for byte.",
    "The local repair-2/round-3-combined.md report has two findings. One was fixed and one recorded with the replay command. The single repair review ended there. The executor checked the 45 added and removed source and test lines since its pinned tree."
  ],
  "rejected": [
    {"option": "Add a newline only after a parse error", "reason": "The reader accepts the unterminated final object, and publication then loses the completion."},
    {"option": "Rewrite the filed verification helper", "reason": "The verification records the original run. The scratch substitution reproduces its file selection without changing the filed evidence."}
  ],
  "reopenWhen": "A supported planning writer loses a scoped record or the retained control procedure no longer reproduces all twelve assertions."
}
```

The phase subject omits this order's own evidence, verification and
final-review directories. A temporary Git index with those paths omitted
from checkpoint 5 produced the exact VER-001 tree for the review. The
worktree index and recovery refs were left in place.

To repeat the [control run](repair-recheck.json) in zsh from the built
order worktree, use an empty destination in session scratch. The
[driver](ver-001/run-plants.mjs) runs one bounded case at a time.

```sh
scratch=$(node scripts/harness.mjs scratch)
copy=$(mktemp -d "$scratch/replay.XXXXXX")
sed -e 's/ modules=\$2/ dependencies=$2/' -e 's/"\$modules"/"$dependencies"/g' docs/evidence/WO-318/ver-001/main-copy.zsh > "$copy/copy.zsh"
zsh "$copy/copy.zsh" "$PWD" "$PWD" "$copy/candidate"
node docs/evidence/WO-318/ver-001/run-plants.mjs "$copy/candidate" "$PWD"
```

## WO-318-D016

### Pass VER-002: the repair retires the regression; board the unbound pass's remedy

```json
{
  "id": "WO-318-D016",
  "date": "2026-12-14",
  "dispatch": "resume: verify (WO-318 VER-002 findings)",
  "decision": "Pass VER-002. The kept reproduction of VER-001 F1 now passes, both criteria are met at code identity b6be5b09b4d7, and the repair's new paths hold on the inputs tried. Board one follow-up in the declared surfaces: on a planning branch that has no planning dispatch, the planning accept-overrun and plan cancel refusals name re-entry, which cannot apply there.",
  "evidence": [
    "ver-001/probe-role.mjs, the kept F1 reproduction: after resume: status (role executor) and after resume: release close (role release-close), planning: next pass then plan start next exited 0 and selected planning/2026-12-14-next. The planning-first control and V1, a grant through the installed Claude prompt hook and re-entry from a second Claude session, passed.",
    "All 19 WO-318 planning cap cases in scripts/test-dispatch-bound.mjs passed alone. ver-001/run-plants.mjs, on a fresh scratch copy whose four judged files match repair-recheck.json, passed its five clean controls, and each of the twelve plants failed at its intended assertion. ver-001/probe-planning.mjs F2 to F4 passed.",
    "ver-002/probe-repair.mjs R2: a session holding role executor opened planning/2026-12-14-next and wrote no PlanningDispatchStarted row. accept-overrun subagentCap --planning and plan cancel each refused with 'Resume the open pass on its original branch with plan start <slug> --resume.' A fresh planner session's plan start next --resume then refused with 'no planning dispatch for this branch'.",
    "ver-002/probe-repair.mjs R3: with a damaged line written in the planner's journal before the opening, the grant, re-entry and plan cancel each refused with 'incomplete planning journal, use the configured worker cap', and publication succeeded and ended the pass. For plan cancel that remedy does not address the command.",
    "The kit guide and product 07 say that a pass opened from a session with another role, or by a planner bound to another open pass, uses the configured cap and has no dispatch to resume or extend. The refusal is one the contract permits; its named remedy does not apply to that branch."
  ],
  "rejected": [
    {"option": "Return the order on the remedy text", "reason": "The refusal is permitted and keeps the configured cap. A remedy that cannot apply breaks no criterion, so under product 14 section 3 it is a follow-up."},
    {"option": "Return the order because a damaged line anywhere in the origin's journal withholds the grant for the whole pass", "reason": "The kit guide states it, the cap fails closed, VER-001's repair rule for F2 lets an unreadable journal withhold the grant, and publication still ends the pass (R3)."}
  ],
  "followup": "Name a remedy that applies to each planning refusal: on a planning branch with no planning dispatch, the planning accept-overrun and plan cancel refusals say the branch has no dispatch to extend or cancel, that the configured cap applies, and that a higher cap needs a pass opened from a fresh planner session; keep plan start <slug> --resume as the remedy where an open dispatch is attached to another session, and give plan cancel under an incomplete journal a remedy for cancelling. Reproduction: docs/evidence/WO-318/ver-002/probe-repair.mjs R2 and R3.",
  "reopenWhen": "A planning refusal's named remedy leads to another refusal in use, or a repair changes changePlan, requireOpen or the opening of an unbound pass."
}
```

[VER-002](../../verifications/WO-318/VER-002.md) reproduced each claim
above. Its [results](ver-002/results.json) record every case, probe and
plant, and [probe-repair.mjs](ver-002/probe-repair.mjs) holds the three
variations of the repair's new paths.

## WO-318-D017

### Return the order: a grant typed in a live Claude Code session is refused

```json
{
  "id": "WO-318-D017",
  "date": "2026-12-14",
  "dispatch": "resume: final review (WO-318 FINAL-001 findings)",
  "decision": "Fail FINAL-001 on one blocking finding and return the order. Criterion 1 is met. Criterion 2 is unmet: Claude Code runs the prompt hook before it writes a typed message to its transcript, so the installed hook journals the owner's grant message as unattributed, and accept-overrun subagentCap --planning then refuses it although the host's transcript holds his row when the command runs. No acceptance is recorded and the cap stays 20, so in a live Claude Code planner session the owner's accepted cap cannot reach the native hook.",
  "evidence": [
    "final-001/probe-live-order.mjs holds two cases that differ only in when the host's transcript row for the typed message is written. Control, row then hook: the installed prompt hook journaled attribution operator by route source transcript-user, the acceptance exited 0, one DispatchBoundAccepted was recorded and usage read cap 23. Reproduction, hook then row: the hook journaled attribution unattributed by route source host-route-unavailable, the acceptance exited 1 with 'planning cap requires a host-attributed owner message accepting this worker ceiling for this planning dispatch', the transcript held the typed row, no acceptance was recorded and usage read cap 20.",
    "scripts/lib/dispatch-bound.mjs recordWorkerGrant admits only a journal row whose attribution is operator. packages/skeleton/src/harness-host.ts promptRoute gives that attribution only where the transcript's last retained row, when the hook runs, is the typed user row or a queued command; every other typed prompt is journaled unattributed. The order left promptRoute as it was and made the grant depend on it.",
    "The live order, on Claude Code 2.1.346: for this review's own typed dispatch phrase the hook recorded a transcript extent of 3,548 bytes, the host wrote the typed row at byte 3,889, and the hook journaled the phrase unattributed. final-001/live-attribution-census.mjs counts the main checkout's journals: 968 Claude prompt-hook rows from 2026-10-01 to 2026-12-14, one of them by route source transcript-user, 15 attributed to the operator and all of those between 2026-10-11 and 2026-10-22. Since 2026-11-01 there are 450 rows and none is attributed to the operator, the 346 planner rows of 14 sessions among them. This worktree's journals hold 3 rows, none attributed to the operator.",
    "The order's own cases and VER-001's V1 write the transcript row before the prompt recorder runs (scripts/test-dispatch-bound.mjs prompt(), ver-001/probe-role.mjs). VER-002 named live Claude Code and Codex planner sessions as unread, and product 14 section 3 gives that read to the final review.",
    "The kit guide's section on a planning pass that needs more workers tells the owner to state the grant in the session and the planner to record it, on the condition that the host attributed the message. final-001/results.json records every observation."
  ],
  "rejected": [
    {
      "option": "Pass and board the live route as a follow-up",
      "reason": "The reproduction runs on supported input, the row the kit's own prompt hook writes for a typed message, and it contradicts what criterion 2 states: an acceptance given in a message the host's transcript attributes to the owner is not recorded. The refusal names no remedy the owner can apply. Product 14 section 3 returns an order on that ground, and the release would document a route that no live Claude Code session can complete."
    },
    {
      "option": "Record criterion 2 as defective by host behavior",
      "reason": "A candidate can meet it. The host's row for the typed message is on disk when the acceptance command runs, as the reproduction shows, so the criterion is judgeable."
    },
    {
      "option": "Repair it in the review",
      "reason": "What the grant accepts as evidence of its owner is the boundary that criterion 2's worker-return row guards. That is a behavioral change, larger than one bounded edit, and a reviewer does not certify a fix it wrote."
    }
  ],
  "followup": "Repair F1: an owner's grant message typed in a live Claude Code planner session is recorded once. The reproduction case of docs/evidence/WO-318/final-001/probe-live-order.mjs passes beside its control, and criterion 2's rows, the worker-return row among them, still hold with their plants. State what the grant does for a message queued while the planner worked, where the hook finds an enqueue row without a command mode, using a fixture faithful to the host's rows; this review could not build one. Bring the grant passages of the kit guide and product 07 into line with the repaired route.",
  "reopenWhen": "The host writes a typed row before its prompt hook runs, or names a command mode on an enqueue again, or a repair changes what recordWorkerGrant accepts as evidence of the owner or how promptRoute attributes a prompt."
}
```

[FINAL-001](../../final-reviews/WO-318/FINAL-001.md) reproduced the claims
above. Its [results](final-001/results.json) record both cases, the live
observation and the counts. [probe-live-order.mjs](final-001/probe-live-order.mjs)
is the kept reproduction, and [live-attribution-census.mjs](final-001/live-attribution-census.mjs)
recounts the journals.

## WO-318-D018

### Confirm a planning grant when the host delivers the message

```json
{
  "id": "WO-318-D018",
  "date": "2026-12-14",
  "dispatch": "resume: fix (WO-318 FINAL-001)",
  "kind": "correction",
  "misread": "The original grant check treated the prompt hook's first observation as the last evidence available to the command. The first repair draft checked explicit host and worker marks only for later delivery.",
  "meant": "Criterion 2 requires host evidence of the owner for the particular submission in the attached dispatch. Claude Code can write that evidence after the prompt hook. A user-role row can also carry a system notice.",
  "changed": "Preserve the hook observation. For an unattributed Claude planning prompt, check the first subsequent delivery in the same file when the planner records the grant. Apply the same owner exclusions to deliveries already visible to the hook. Record how a later delivery was confirmed on the scoped acceptance.",
  "decision": "Bind a delayed grant to the attached planner's top-level prompt, the original dispatch boundary, the transcript file and the byte extent the hook saw. Require an exact user delivery or queued command in prompt mode. Keep the ordinary limit when proof is missing or ambiguous. Leave general prompt accounting unchanged.",
  "evidence": [
    "The two isolated cases in final-001/probe-live-order.mjs differed only in delivery order. Before this repair the row-first control recorded one grant at 23 while the hook-first case recorded none and read 20. Both now record one at 23. The hook-first observation still says unattributed.",
    "The typed and queued cases in scripts/test-dispatch-bound.mjs first failed at the recording command after delivery. A separate early system-notification case exposed a wrong acceptance on the first draft. Checking the source in both orders refused that copy.",
    "The cursor used for interruption accounting can point to an earlier matching submission. The new typed case includes identical older text and requires a refusal until the actual delivery. The other negative cases exercise a different user message, a replacement transcript, a different session, host marks and a worker hook with identical text and hash.",
    "WO-301-D023 records the enqueue, dequeue and user-row sequence. scripts/operator-turn-episode.mjs reads queued user messages and queued_command attachments. WO-259-D008 records an enveloped hand-back in prompt mode. WO-235-D050 and the retained prompt tests distinguish a system notice from a user submission.",
    "Local release preparation kept v1.15.0. The skeleton change completes the pending minor version in D005. No dependency or budget changed. The common floor is 7943 bytes and each installed planner skill is 28025 bytes, totaling 35968 against the accepted 39444."
  ],
  "rejected": [
    {"option": "Keep only the hook-time check", "reason": "The kept reproduction leaves the documented grant unusable on the observed host."},
    {"option": "Trust a matching digest or any occurrence anywhere in the transcript", "reason": "Worker output, an earlier pass and a later independent submission can repeat the same words."},
    {"option": "Change the stored attribution or use a delay in every prompt hook", "reason": "The observation was accurate when taken. The host can wait for the hook to return before writing the message."},
    {"option": "Treat a mode-less enqueue as owner evidence", "reason": "The host also queues its own notifications. A later delivery can identify the sender."}
  ],
  "reopenWhen": "The host changes its delivery format or transcript lifecycle, or a supported occurrence is misattributed or cannot be confirmed after delivery."
}
```

[FINAL-001](../../final-reviews/WO-318/FINAL-001.md) and
[its host observations](final-001/results.json) identify the ordering.
The [earlier opening rule](#wo-318-d014) still applies. The
[kit instructions](../../KIT.md#a-planning-pass-that-needs-more-workers)
give the retry when a delivery cannot be confirmed.

The host keeps one private lookup file per transcript in session scratch.
It contains the host-supplied location. Only a digest and file coordinates
enter the journal. The command checks the location digest and the device
and inode before trusting new rows. Losing the lookup withholds delayed
confirmation. The cost is a transcript read for a pending grant. Worker
admission continues to use the recorded grant without reading the transcript.

The planner retained the two promises. The first refuter result failed
the report reference check for VER-001. A fresh launch against the same
request admitted both answers. Both judgments used the pinned pre-repair
tree `a589d4021`. Their common finding was the closed failure in
FINAL-001 produced by the installed prompt hook. The repair adds the
private lookup and one read at recording time. Neither judgment called
for an amendment. The repair review base is the exact FINAL-001 subject
`29ce285baadd560bbe7333d7c2cfa02dec040a00`, recovered from checkpoint
11 by excluding this order's own three record directories in a temporary
Git index.

The [delivery checks](delivery-checks.json) cover 24 planning cases and
nine retained probes. The five clean controls passed. Each of the twelve
faults in [the original qualification](qualified.json) failed its intended
assertion. Disabling delayed confirmation in the scratch copy preserved
the row-first result but brought back the hook-first failure at cap 20.
The controls use synthetic sessions. The queued rows follow the delivery
forms in [the host recorder](../../../scripts/operator-turn-episode.mjs)
and the [recorded queue sequence](../WO-301/decisions.md#wo-301-d023--correction-the-session-set-out-to-diagnose-the-operators-dispatch-phrase-instead-of-acting-on-it-and-the-host-held-the-operators-next-message-through-23-tool-calls-marked-for-planning-on-the-operators-direction).
The publication check first found the software engineer edition stale.
Sync refreshed the source lock, selected authority edition 003 and
regenerated the hooks. The 37 generated surfaces and both publication
editions then passed their checks.

## WO-318-D019

### Match a grant to its own delivery

```json
{
  "id": "WO-318-D019",
  "date": "2026-12-14",
  "dispatch": "resume: fix (WO-318 combined repair review)",
  "kind": "correction",
  "misread": "I checked only the latest matching hook, assumed the first message after it delivered that prompt and used a text-only reader for the final comparison.",
  "meant": "The owner can repeat a grant, queue it behind a direction or send it beside an attachment. Each occurrence has its own evidence. All of the owner's typed words must match.",
  "changed": "Check eligible occurrences independently. For an enqueued prompt, allow earlier deliveries in the queue to precede the matching message. Read the typed parts of a user message consistently in either delivery order. Inspect complete rows in the relevant interval of the original file.",
  "decision": "Keep the general hook observation intact. For a pending grant, inspect from the hook's file size or the start of its own already visible delivery. An unrelated direct submission, an unreadable row before delivery or a non-owner delivery of the words blocks that occurrence. Stop at the first delivery of those words. Use a scoped acceptance for subsequent admission.",
  "evidence": [
    "The combined reviewer compared 16eac1861d74cfd08afd4ceb28a411eac52eaac6 with FINAL-001. All three findings are closed failures of criterion 2 on inputs the installed Claude hook and the host's transcript writer produce. I reproduced each refusal before changing the implementation. The worker's own bounded probe stopped at the temporary-directory lookup.",
    "F1. The host can hold a repeated prompt while the planner records an earlier grant. WO-301-D023 records continuing tool calls during a queue. The repeat fixture now records the first prompt's time and the second delivery cannot add a grant. The cost is checking an older matching receipt if the newest is pending.",
    "F2. WO-301-D023 records multiple hooks ahead of delivery. The batch fixture submits a direction and then a grant. The direction alone leaves the cap at 20 and delivery of the second message permits 23. The interval reader can examine additional queued rows without retaining history.",
    "F3. The mixed-content rows in scripts/test-harness.mjs include images. The first draft rejected a valid image after the hook. Extending the case showed that it also rejected a document already visible at the hook. Both orders now pass, and a further text block adding a condition still prevents the grant. The reader processes large records individually.",
    "The intact-interval case adds an enqueue after the hook and a delivery larger than the retained-message limit. Neither a damaged interval nor the partial row confirms a grant. The complete later submission does. The host and worker exclusions and the check for a replaced file still apply."
  ],
  "rejected": [
    {"option": "Leave the first repair unchanged", "reason": "Each supported sequence refused a valid owner's grant."},
    {"option": "Search the whole transcript for any matching text", "reason": "An older copy or a later independent submission could authorize the wrong prompt."},
    {"option": "Compare only the first text part", "reason": "That would discard a condition the owner added beside an attachment."}
  ],
  "reopenWhen": "A host writer provides a different, demonstrable delivery sequence, identifies prompt occurrences directly or permits a wrong sender to satisfy this check."
}
```

This refines [the first repair](#wo-318-d018). The
[planning cases](../../../scripts/test-dispatch-bound.mjs) use the installed
hook. The shared [transcript reader](../../../packages/skeleton/src/observed-facts.ts)
can inspect just the appended bytes. Existing callers still read their
usual history. No change to the standing budget, count or release class
was needed.

The [recheck](delivery-recheck.json) passed 28 planning cases and nine
retained probes. All five clean controls passed. The 12 changes in
[the fault list](qualified.json) failed at their intended assertions.
A separate scratch change disabled delayed confirmation alone. The
row-first control still recorded a single grant at 23. The hook-first
reproduction again recorded none and reported 20. The unmodified
candidate recorded one at 23 in each order.

## WO-318-D020

### Pass VER-003: a grant typed in the live order is recorded; board the scan-start case

```json
{
  "id": "WO-318-D020",
  "date": "2026-12-14",
  "dispatch": "resume: verify (WO-318 VER-003 findings)",
  "decision": "Pass VER-003. FINAL-001's kept reproduction now passes beside its control, the row order this session observed on the live Claude Code host reaches the repaired check, and both criteria are met at code identity be36b780fac7. Board one follow-up in the declared test surface: the suite's case for an older copy of the grant refuses it only while no row follows the hook, so no case shows where the delivery scan starts.",
  "evidence": [
    "final-001/probe-live-order.mjs, alone under the bounded wrapper: the reproduction (hook, then the typed row) exited 0 with one DispatchBoundAccepted and cap 23 while the hook observation stayed unattributed by host-route-unavailable; the control (row, then hook) exited 0 with one acceptance and cap 23.",
    "The live order, read from this verifier session's own journal row and transcript on Claude Code 2.1.347 (row types, offsets and source fields, no message text): the hook journaled the typed phrase unattributed at a transcript extent of 3,547 bytes; the host then wrote a file-history-snapshot row, a tools-used row and, at byte 3,888, the typed user row with promptSource typed, origin kind human, turnOrigin human and a session id whose digest is the session key. It is the only row after the extent that the repaired scan judges; tool results, attachments, request blobs and bookkeeping rows carry no submitted text.",
    "ver-003/probe-delivery.mjs replays that order through the installed hooks. V3-1: launch 21 was refused at count 20 and cap 20, the typed grant was recorded once by transcript-user delivery, the repeat recorded nothing, the native PreToolUse hook admitted launches 21 to 23 and refused 24 at count 23 and cap 23, and the journal held neither the words nor the path. V3-2: a grant queued during a turn was refused before delivery and recorded after three tool calls with reminders and request rows. V3-3: a direct message delivered before the held grant made the command refuse with the guide's remedy, and the owner typing the grant again recorded it once at cap 23. V3-4: re-entry from a second session recovered count 19 and cap 23, a grant typed in the detached first session was refused, and a grant of 25 typed in the re-entered session was recorded, ending at count 22 and cap 25.",
    "All 28 WO-318 planning cap cases in scripts/test-dispatch-bound.mjs passed, each alone. Six faults planted in the built runtime of a scratch copy (ver-003/delivery-plants.json): skipping the owner check, letting a different delivery pass, skipping the file identity check, skipping the session id check and keeping the planning tag on a host row visible at the hook each failed their case at the intended refusal assertion. Starting the scan at byte 0 (P4) passed every WO-318 case; V3-5, an older copy typed before the pass followed by the hook and host rows with no delivery, is refused by the candidate and accepted at cap 23 under P4.",
    "ver-002/probe-repair.mjs R2 and R3 pass as written: the planning accept-overrun and plan cancel refusals on an unbound planning branch still name plan start <slug> --resume, which still finds no dispatch. The repair changed changePlan only to pass the runtime to the grant, which meets D016's reopening condition without changing its refusals, so D016's follow-up stays open.",
    "The structural row and the complete npm test -- --review row passed at this code identity on 2026-12-14 at 21:29 UTC (46 required suites, 123 fresh tasks). npm run format:check, git diff --check, the harness check of 37 generated surfaces and npm run publication:check passed."
  ],
  "rejected": [
    {"option": "Return the order on the scan-start gap", "reason": "The candidate holds the rule that text from before the submission supplies no authority: V3-5 is refused once the host has written rows after the hook. Only the suite's case is weaker than its comment, which is coverage, a follow-up under product 14 section 3."},
    {"option": "Return the order because a direct message delivered before a held grant refuses it", "reason": "The kit guide and product 07 name that refusal and its remedy, and V3-3 shows the remedy records the grant once. A refusal that names its remedy returns nothing where the contract permits it."},
    {"option": "Require the owner's marks (origin kind human, prompt source typed or queued) in place of excluding known non-owner marks", "reason": "No supported input shows a non-owner user row that passes the exclusions: a row that carries a prompt source must already say typed or queued, and the live typed row carries the owner's marks. VER-003 names the host shapes it could not read."}
  ],
  "followup": "Make a case show where the delivery scan starts: in scripts/test-dispatch-bound.mjs, after the hook in the 'WO-318 planning cap typed grant after the hook' case or a new case, let the host write a row that submits nothing, such as a file-history-snapshot, before asserting the refusal of the older copy, so the case fails when the scan starts before the hook's extent. Reproduction: docs/evidence/WO-318/ver-003/probe-delivery.mjs V3-5 run against a copy carrying plant P4 of docs/evidence/WO-318/ver-003/delivery-plants.json, which every WO-318 planning cap case passes.",
  "reopenWhen": "A change moves where planningPromptDelivery starts its scan or how the prompt hook records its transcript extent, or the case gains a row after the hook."
}
```

[VER-003](../../verifications/WO-318/VER-003.md) reproduced each claim
above. Its [results](ver-003/results.json) record the live row order,
every case, probe and plant, and [probe-delivery.mjs](ver-003/probe-delivery.mjs)
holds the five live-shaped variations. [candidate-copy.zsh](ver-003/candidate-copy.zsh)
builds the scratch copy the plants use; the earlier copy script stops in
zsh at its first assignment because `modules` is a read-only name there.

## WO-318-D021

### Pass FINAL-002: the repaired grant holds on recorded sessions; board the owner mark

```json
{
  "id": "WO-318-D021",
  "date": "2026-12-14",
  "dispatch": "resume: final review (WO-318 FINAL-002 findings)",
  "decision": "Pass FINAL-002. Both criteria are met at code identity be36b780fac7. Integration took in nothing, because main is still 75aaa41fb. The kept reproductions of both earlier blocking findings pass. The repaired delivery check, asked about every prompt nine recorded Claude Code sessions' hooks journaled, at the extents they journaled, confirms each prompt the owner typed or queued and no task notification. Board one follow-up: the owner check reads no origin on a queued command, so it also confirms another session's delivery, which two other guards keep from becoming a grant. D016 and D020 stay boarded, and the register now holds them open.",
  "evidence": [
    "npm run worktree -- integrate WO-318 took in nothing: after a fetch, origin/main and HEAD are both 75aaa41fb, and the status held 57 lines before and after. D009's carried-forward claims stand as FINAL-001 completed them.",
    "The kept reproductions, each alone under the bounded wrapper. final-001/probe-live-order.mjs, the F1 reproduction (hook, then the typed row): exit 0, one DispatchBoundAccepted, cap 23, the hook observation still unattributed by host-route-unavailable. ver-001/probe-role.mjs, the two F1 reproductions (after resume: status and after resume: release close): exit 0, branch planning/2026-12-14-next opened, the session's earlier role kept.",
    "final-002/replay-delivery.mjs asks the candidate's planningPromptDelivery about each prompt a session's hook journaled with a transcript extent, with that extent, file identity and route. Main checkout, four sessions from 2026-12-03 to 2026-12-14, delivery rows written by Claude Code 2.1.335, 2.1.337 and 2.1.346: 62 of 62 plain prompts confirmed, 61 of them in planner sessions (7 typed rows, 44 user rows with prompt source queued, 11 queued commands in prompt mode). The hooks had journaled all 62 unattributed by host-route-unavailable, and every delivery row carries origin kind human. 40 of 40 task notifications refused, 9 of them journaled unattributed. This worktree, five verifier and reviewer sessions on 2.1.346 and 2.1.347 under the candidate's hooks: 5 of 5 typed prompts confirmed and 18 of 18 task notifications refused. Every extent lies on a record boundary.",
    "final-002/census-delivery-rows.mjs counts the submission rows of the main checkout's 15 transcripts, 2026-11-14 to 2026-12-14, Claude Code 2.1.325 to 2.1.346. None of 473 enqueue rows names a command mode. The owner's queued messages are delivered as 145 queued commands in prompt mode with origin kind human and as 61 user rows with prompt source queued; 30 typed rows carry prompt source typed and origin kind human. Task notifications are 121 queued commands in task-notification mode and 60 user rows with prompt source system. Messages from other sessions are 52 queued commands in prompt mode with origin kind peer, each inside the host's agent-message envelope, as are all 82 of their enqueue rows. No row carries any other origin kind, so the census cannot tell a remote client's row apart, if it holds one.",
    "The other session's rows. planningOwnerRow reads row.origin, and a queued command carries its origin in attachment.origin, so the check does not tell a peer's queued command from the owner's: final-002/probe-owner-mark.mjs O2 is confirmed beside O1 (the owner's) while O3 (a task notification) is refused. In the replay the hooks journaled all 18 hand-backs from other sessions with attribution host by the hand-back envelope, so grantMessage asks the check about none of them; asked alone, the check would confirm 15. grantsWorkers (scripts/lib/dispatch-bound.mjs) requires the first sentence to be the grant or its scope, which the envelope's text is not, on one line or several.",
    "The live chain in this reviewer session on Claude Code 2.1.347: the installed hooks import the pinned runtime .runtime/harness/1e6b57c8d7212f5c, whose harness-host.js, subagent-budget.js and observed-facts.js are byte-identical to the current build; the scratch directory the hook made for this session lies under the TMPDIR the Bash tool reads; and CLAUDE_CODE_SESSION_ID in the Bash tool hashes to the session key. No planner session ran under the candidate's hooks, so no grant was typed end to end.",
    "Release surfaces: node scripts/harness.mjs check under the bounded wrapper exited 0 with 37 generated surfaces; npm run sync found all 18 artifacts current and changed nothing; npm run publication:check, npm run release -- check-surfaces --local (57 PASS lines), npm run format:check and git diff --check passed. Each changed standing document replaces the text it changes. origin holds v1.14.0 at cc3c6fe41 and no later tag, so v1.15.0 is free.",
    "The complete npm test -- --review row passed at this code identity on 2026-12-14 at 21:29 UTC (46 required suites, 123 fresh tasks). This review changed no source or test byte.",
    "The register: npm run plan -- followups --touching listed 33 pending rows. Four are disposed. WO-300-D014's condition occurred, because this order edited scripts/lib/review-worker.mjs, and its four points are unchanged. WO-318-D017 is settled by the repair. WO-318-D016 and WO-318-D020 are open for the next planning pass, with this decision's own follow-up. The other 29 only matched a path."
  ],
  "rejected": [
    {
      "option": "Return the order on the other session's rows",
      "reason": "No input the host writes brings another session's row to the check: the hook attributes the hand-back envelope to the host, and the grant grammar refuses the envelope's text. No acceptance can be recorded from it, so criterion 2's rows hold. Product 14 section 3 returns an order on a counterexample on supported input. One guard of three that does not hold alone is a follow-up."
    },
    {
      "option": "Repair D016, D020 or the owner mark in this review",
      "reason": "Each is a source or test edit. It would make a new code identity, owe a complete run of about 1 h 11 min and leave the release holding code its reviewer wrote and nobody verified. None breaks a criterion or a behavior main had. The activation stands at two failed judgments of three, and a complete run that failed for an unrelated cause would record the third and hold the order."
    },
    {
      "option": "Open a live planner session and type a grant end to end",
      "reason": "A planner session opens a planning branch from clean main in the main checkout. This dispatch authorizes no planning pass, and the grant must be the owner's own message. The replay puts the candidate's check on the rows live planner sessions wrote, and this session shows the chain's other links one by one."
    }
  ],
  "followup": "Require the host's owner mark where the host writes one: planningOwnerRow (packages/skeleton/src/harness-host.ts) reads attachment.origin on a queued command and admits a row that carries an origin only when its kind is human, keeping today's exclusions for a row that carries none; scripts/test-dispatch-bound.mjs gains a case in which another session's queued command in prompt mode, with the grant's words, follows the hook and records nothing. Reproduction: docs/evidence/WO-318/final-002/probe-owner-mark.mjs O2, which passes today and fails once the check reads the origin.",
  "reopenWhen": "The host delivers another session's message outside its agent-message envelope, or the prompt hook journals one unattributed, or a change touches planningOwnerRow or what promptRoute attributes to the host."
}
```

[FINAL-002](../../final-reviews/WO-318/FINAL-002.md) reproduced each claim
above. Its [results](final-002/results.json) hold the counts of the replay
and the census and the probe's three cases.
[replay-delivery.mjs](final-002/replay-delivery.mjs) and
[census-delivery-rows.mjs](final-002/census-delivery-rows.mjs) read recorded
sessions and print counts, journal fields and row marks only.
[probe-owner-mark.mjs](final-002/probe-owner-mark.mjs) is the follow-up's
reproduction. This answers the question
[VER-003's decision](#wo-318-d020) left with the host shapes it could not
read, and meets the condition [D019](#wo-318-d019) names for a sender the
check cannot tell from the owner.
