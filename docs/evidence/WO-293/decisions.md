# WO-293 execution decisions

## WO-293-D001 — Run the controls at the worktree’s creation commit

```json
{
  "id": "WO-293-D001",
  "date": "2026-11-30",
  "dispatch": "resume: next — The operator selected execution of WO-293. Ignored dispatch capture SHA-256 ad43d92358d60a5c77927f2c8af9f563dfff37100bad118de63075e1c0d46623.",
  "decision": "Use e0a7049f86238bd730d1eb85765274628966e899 as the activation baseline for all controls.",
  "evidence": [
    "The start command created wo-293 from origin/main. Its Git creation record, read with git reflog show wo-293 --format='%H %gs', gives e0a7049f86238bd730d1eb85765274628966e899 and branch: Created from origin/main. The activation checkpoint's parent and the checkout HEAD independently give the same commit.",
    "scripts/worktree.mjs reads rev-parse HEAD in the new checkout and supplies that value to completeSelfStart. Its successful self-start message prints the checkout, branch and activation. The originating terminal's output was unavailable in this session.",
    "At this commit the verification and final-review result branches read the selected order before appendTransition. That helper reads control again, validates the new event, takes a checkpoint and appends the line. No lock spans the result command's read and append. The dispatch writer reservation is session-level."
  ],
  "rejected": [
    "Using the planning base 77b5fc11e would judge a different checkout.",
    "Treating the checkpoint commit as the base would include the start command's carried records."
  ],
  "reopenWhen": "The start command's preserved output or a creation record shows a different commit."
}
```

## WO-293-D002 — Return the advisory control to planning

```json
{
  "id": "WO-293-D002",
  "date": "2026-11-30",
  "dispatch": "resume: next — WO-293 execution under the dispatch captured in WO-293-D001.",
  "decision": "End step 1 at criterion 2 row 7. Its specified output check passes on the activation base. The work order sends a control with that result back to planning.",
  "evidence": [
    "node docs/evidence/WO-293/baseline-probe.mjs ran 15 rows individually under the bounded wrapper. Criterion 1 rows 1 through 8 and criterion 2 rows 1 through 6 matched their specified controls. baseline-output.txt preserves the assertion output, exit codes and the result command's diagnostic.",
    "The fixture configured judgment-bound at advise and used the real result commands. VER-001 failed, VER-002 passed after repair, FINAL-001 failed, and VER-003 failed after repair. The third failed result printed the stop name in the configuration warning: Advisory: stops.judgment-bound in dotln.config.json names no stop and sets nothing; npm run features -- list prints the stops. Criterion 2 row 7 therefore exited 0. The baseline probe exited 1 to identify the unexpected pass.",
    "On that sequence the result had no judgment.level (criterion 2 row 5), and status gave needs-fix (row 6). readStopsSection in packages/skeleton/src/stops.mjs supplies the unknown-stop warning. scripts/lib/config.mjs sends it to stderr through adviseOnce. scripts/resume.mjs also sends a judgment's own advisories to stderr through recordAdvisories, which saves those advisories in the completion's evidence."
  ],
  "rejected": [
    "Matching only stdout would discard the stream used for result advisories.",
    "Tightening the row during execution would bypass the work order's instruction to return an unexpectedly passing control to planning."
  ],
  "followup": "Re-cut WO-293 criterion 2 row 7 so the unchanged activation base fails for the missing judgment advisory. A candidate check reads the single judgment-bound advisory on VER-003's completion, verifies that it names count 3, ceiling 3 and the stop setting, then finds that same advisory once in the command's output. Retain the mixed sequence and the existing needs-fix check. Re-run this row alone on the activation base.",
  "reopenWhen": "Planning amends the control and its bounded baseline run fails for the missing judgment advisory."
}
```

The activation-base outcomes through the planning stop are recorded in the [probe output](baseline-output.txt). The [probe](baseline-probe.mjs) runs one named case per child process and checks that Node judged exactly one case.

## WO-293-D003 — Critical execution error, premature stop on a false-positive control

```json
{
  "id": "WO-293-D003",
  "kind": "correction",
  "severity": "critical",
  "date": "2026-11-30",
  "dispatch": "resume: next — The operator directed the executor to do the assigned work and file the premature stop as a critical error. Ignored correction capture SHA-256 b2e6d950f22e0f6b3baa54810be49a2154cde5fa8fc1f618a0fdaa0c5ef0cbbf.",
  "misread": "The executor accepted the stop name anywhere in command output as evidence of the third judgment's advisory. A configuration reader had printed the same name while reporting an unknown setting. The executor then filed a planning follow-up and ended the turn before implementing the assigned order.",
  "meant": "The order's design specifies the advisory produced by the third failed judgment, including its count and ceiling. It is printed and saved on the same completion. A baseline control must exercise that behavior.",
  "changed": "The executor corrected the case to read the advisory on the third completion and compare it with the emitted line. Execution resumes in the original activation.",
  "decision": "Supersede the planning return in D002. The false positive was an executor test error. The work order already gives the behavior needed to judge the result.",
  "evidence": [
    "The preserved baseline-output.txt shows the accepted VER-003 result and the unknown-stop configuration warning. The neighboring baseline row found no judgment level on the completion.",
    "scripts/resume.mjs recordAdvisories prints each result advisory and adds the same string to evidence.advisories. scripts/lib/config.mjs adviseOnce emits configuration warnings separately.",
    "scripts/test-judgments.mjs criterion 2 row 7 now checks the persisted bound advisory, count, ceiling and its one occurrence in the result output."
  ],
  "rejected": ["Waiting for a planning amendment would leave an executor-authored test error in the operator's queue."],
  "reopenWhen": "An actual completion satisfies this corrected advisory test on the unmodified lifecycle."
}
```

## WO-293-D004 — One completion owns the count, the returned items and any hold

```json
{
  "id": "WO-293-D004",
  "date": "2026-11-30",
  "dispatch": "resume: next — Execute WO-293 under the dispatch recorded in D001 and the correction recorded in D003.",
  "decision": "Count both kinds of failed judgment across one activation. Record the current stop level, effective ceiling and the returns from the existing report judgment in the same completion. Reconstruct a hold from that completion and release it only against the judgment it names.",
  "evidence": [
    "baseline-corrected.txt records 56 individually executed controls at the creation baseline in D001. Forty-six failed and ten passed as specified. Criterion 2 row 7 now ties the observed advisory to the completion that produced it.",
    "fault-probe.mjs applied ten isolated mutations to a disposable candidate before the production changes were installed in the worktree. fault-output.txt contains 22 passing controls and the 22 failures induced by their paired mutations. Each original file was restored before the next mutation.",
    "The fold counts older failed completions and preserves their phase on replay. New completions carry the report ID, the plainly unmet criteria and the blocking finding IDs and bases returned by judgeReport. A matching acceptance changes the absolute ceiling for that activation. A stale acceptance stays in history.",
    "A kernel-released checkout lock serializes lifecycle result selection, read, validation and append across processes. The accepted dispatch ID, actor, verdict and report digest distinguish an identical retry from a conflict. Projections can be reconstructed after interruption.",
    "The drive matches its current root's level only before a pending repair. It carries prior failures from both report kinds and preserves a recorded hold until its owner authorizes a release. The new stop is settable, class bound; its empty census describes a row introduced after the original stop census.",
    "harness emit regenerated both installed router roots. Each was 11788 bytes on the activation base and is 11754 bytes with the new stop clause, a 34-byte reduction. The drive expectations and both generated-root tests now assert the order's combined stop. The prompt test expects the hook's literal 'none' for a phase with no legal actions."
  ],
  "rejected": [
    "A second hold event could leave the count and phase at different points after an interruption.",
    "Reading the current configuration during log replay would let a later edit change an accepted judgment. The drive is the consumer that needs the owner's current setting.",
    "Using the transient writer reservation for result idempotence would admit concurrent result commands from the same dispatch. Testing only a mocked append would miss the actual command's retry and projection boundaries."
  ],
  "reopenWhen": "A supported result retry records a second completion, log-only replay loses a hold, or a drive with a pending repair disregards the effective activation ceiling or its owner's current stop setting."
}
```

## WO-293-D005

```json
{
  "id": "WO-293-D005",
  "date": "2026-11-30",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.6.0, the next minor above the observed release baseline v1.5.1, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.5.1 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-293-a-verification-ends-a-repairs-verification-reads-the-repair-and-a-criterion-returned-twice-names-its-ways-out.md"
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

## WO-293-D006 — Candidate cases and release surfaces

```json
{
  "id": "WO-293-D006",
  "date": "2026-11-30",
  "dispatch": "resume: next — Implementation write-backs for the WO-293 execution recorded in D001.",
  "decision": "Ship the additive skeleton stop and router guidance in @dotln/skeleton 0.96.0. Update the console's exact dependency and npm's matching workspace entries. Keep the previously qualified feedback behavior edition.",
  "evidence": [
    "candidate-output.txt records all 56 acceptance rows passing individually against the implemented source. The separate 'simultaneous results' case ran two real processes against one dispatch and observed one completion, one hold and one owner-authorized release. The 'final-review retries' case exercised an identical final review and conflicting actor, digest and verdict.",
    "D005 records the locally prepared minor application target v1.6.0 from v1.5.1. The package baseline was 0.95.1. The console consumes the changed skeleton package and its own source did not change.",
    "The work order forecast no edits in FEEDBACK_SOURCE_PATHS. Its mandated component release changes version metadata in two files in that list. node scripts/feedback-evidence.mjs --check recognized component labels only and verified the retained live audit, ten passing regressions and ten removal failures.",
    "The first sync detected the unassigned release heading and an outdated local harness snapshot. release prepare assigned the heading. Emitting after the package version edits installed the matching snapshot and node scripts/harness.mjs check passed on its 37 generated surfaces."
  ],
  "rejected": [
    "Leaving the console's old exact pin would install a different component from the one this order qualified.",
    "A new live feedback episode would judge the same behavior projection. The existing checker explicitly qualified the retained audit."
  ],
  "reopenWhen": "The surface check identifies a changed component missing its version bump, or the feedback validator finds a change beyond component release labels."
}
```

The final source replay of the ten planted faults reproduced fault-output.txt byte for byte. Sync selected WO-293/authority-001 from the changed contributor guidance. It regenerated the operator-command guide and the publication source lock. Its artifact identity, verification, feedback and harness checks were current.

## WO-293-D007 — Paired implementation review, round 1

```json
{
  "id": "WO-293-D007",
  "date": "2026-11-30",
  "dispatch": "resume: next — WO-293 paired round 1 under the execution dispatch in D001.",
  "decision": "Judge the four independent reviews of Git tree a78f0409fbad7b83fde28529ece177edcdb36242 before editing it. Fix the ten distinct defects and coverage gaps below. Record the lock tradeoff and two observations without a supported failing input.",
  "roundFindings": [
    {
      "id": "R1-01",
      "finders": [
        "criteria",
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "R1-02",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "R1-03",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "R1-04",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-05",
      "finders": [
        "design"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-06",
      "finders": [
        "design",
        "combined"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "R1-07",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-08",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-09",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-10",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-11",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-12",
      "finders": [
        "combined"
      ],
      "class": "none",
      "disposition": "recorded"
    },
    {
      "id": "R1-13",
      "finders": [
        "combined"
      ],
      "class": "none",
      "disposition": "recorded"
    }
  ],
  "evidence": [
    "R1-01. Criteria F1, design F1, combined F5. Real waiver/retraction commands before or after a judgment leave its dispatch intact. The retry scanner wrongly refused a valid result. Bind retries to the completion the folded phase and failure source identify. Two real-command regression cases cover the observed sequences.",
    "R1-02. Criteria F2. A native worker records held before a subsequent tool denial. The drive accepted a wrong stop reason, retained an incomplete count and gave an unavailable repair route. Preserve the denial on its attempt, honor the recorded hold, clear the completed attempt's counter and show the release in the account.",
    "R1-03. Consistency F1. Status now writes a new public field. The retained exact-output oracle refuses that supported object and version-1 readers can accept an unannounced new shape. Advance the status schema and revise the three existing oracle forms.",
    "R1-04. Consistency F2. The release draft omitted the status and event changes from Read before upgrading. The release writer puts those notes in the instance owner's update. Disclose both shapes in that section.",
    "R1-05. Design F2. A drive started from main or a registered target gave a command whose working directory could select the wrong package or order. Use the launchpad selected by the drive for a runnable release instruction.",
    "R1-06. Design F3 and combined F3. The checkout lock also covers a writer's projections and potentially slow reads. Leaving those shared results outside it would allow competing transitions to overwrite each other's projections. The kit lists the C compiler as a prerequisite. Neither worker observed a deadlock or an incorrect result on a supported host. Retain the serialization and reopen on measured same-checkout starvation or a supported host lacking the prerequisite.",
    "R1-07. Combined F1. The exported operator reference still described separate verification and final-review limits. The export writer would ship incorrect repair guidance. Update the reference's stop list.",
    "R1-08. Combined F2. A drive could lose the current setting between routeFacts and routeOrder without failing the injected-facts tests. Exercise a real worktree route while changing its owner setting at the advisory ceiling.",
    "R1-09. Combined F4. The execution guide's phase lists omit held for waiver and its activation-wide acceptance. Qualify the phase-only metrics and complete the waiver list.",
    "R1-10. Combined F6. The meta writer counts an activation's failedJudgments acceptance as an executor dispatch-budget intervention in needs-fix. Exclude this metric from the per-dispatch activity measure and retain the canonical order history.",
    "R1-11. Combined F7. The prompt hook refuses an attended fix in held and reports the empty next-action list without a way to locate the owner release command. Keep its legal-actions line and add the status remedy.",
    "R1-12. Combined F8. A hand-written acceptance naming a nonexistent report would stay in history and have no effect. The accepted command always takes its source from the current folded judgment. No supported writer creates the input. The specified stale-acceptance control preserves the current hold.",
    "R1-13. Combined F9. The combined reviewer could not run the feedback and snapshot checks in its read-only host. The executor ran both and sync reported all editions current. The component-label observation and its provenance are recorded in D006."
  ],
  "rejected": [
    "Counting each report's duplicate retry or lock finding as a separate defect would overstate the measured review yield.",
    "Narrowing the lock to the two result commands would allow concurrent mutations from a different lifecycle writer during judgment."
  ],
  "reopenWhen": "A recheck reproduces a supported failure after these fixes, or observed contention shows the cost of the lock warrants a narrower transaction."
}
```

The amended source passed six isolated cases for result adoption, routing, recovery and dispatch accounting. The existing all-phase hook test passed with the added held remedy. The original fault replay again matched its retained output byte for byte. The status fixture now expects version 2, zero failures at activation and two at closure, the one failed verification and one failed final review its own commands produced. Sync selected a fresh authority edition, WO-293/authority-002, for the changed harness guidance.

## WO-293-D008 — Execute the displayed release from main and keep the tracked projection portable

```json
{
  "id": "WO-293-D008",
  "date": "2026-11-30",
  "dispatch": "resume: next — WO-293 independent round 2, rechecking the paired implementation reviews in D007.",
  "decision": "Repair the remaining drive recovery defect and the newly found tracked-path regression. A live drive command must both select the order's launchpad and run with its working directory. The committed status uses a relative command and tells its reader which checkout to use.",
  "evidence": [
    "The four workers rechecked tree de905abfbbbaf67c08adf3945227564ae79218dc. The criteria and design rechecks reproduced the repaired retraction cases. The criteria recheck reproduced the repaired post-hold denial and its account. The consistency worker verified status version 2, all 29 fields for the retained fixture, the active and closed judgments, both compatibility notes and authority edition 002.",
    "Criteria and combined workers independently ran the printed hold-release command from a linked main checkout with a configured target. The launchpad script received the right order and valid capture but inherited main as its working directory. It printed no order selected, exited zero and left the order held. Both observed the same authorization release the order from its launchpad. Design independently identified the same guard. This is a supported criterion 5 failure and leaves R1-05 open until the printed command itself succeeds.",
    "The design recheck traced a second regression. For a held target renderOrder qualified the release with the checkout's absolute path. Projection refresh writes that Markdown to docs/control/current.md, and checkpointing could preserve the path. A tracked projection must be portable. A local path is appropriate in the drive's live command only.",
    "The combined worker ran eleven scoped checks and confirmed all other dispositions. The lock scope remains a recorded tradeoff. The second round admits both defects because the first refuses a supported release and the second puts machine-local data into a tracked output."
  ],
  "rejected": [
    "A substring check of the launchpad script path cannot establish the effect of a command run from main.",
    "Removing the foreign-worktree guard would admit misdirected commands. Carry the correct launchpad working directory in the displayed instruction.",
    "Retaining an absolute path in current.md would let identical control history produce different committed bytes in another checkout."
  ],
  "reopenWhen": "A printed command from a linked main selects a different order or leaves its matching held order unreleased, or a held target emits a checkout-specific path in its tracked status."
}
```

Both new isolated cases passed. The linked-main case ran the drive's emitted command with real actor and capture arguments and checked the accepted event and the resulting needs-fix phase. The target case refreshed the tracked projection and checked its relative command and the absence of the checkout path. The live instruction uses npm's package prefix to select the order's working directory.

## WO-293-D009 — Complete the review ladder

```json
{
  "id": "WO-293-D009",
  "date": "2026-11-30",
  "dispatch": "resume: next — The last implementation review before the selected checks for WO-293.",
  "decision": "Close the ladder at round 3. The final combined reviewer judged the changes since round 2 and found no further defect.",
  "evidence": [
    "Round 1's four independent reports judged a78f0409fbad7b83fde28529ece177edcdb36242. D007 records 13 distinct findings. Round 2's four reports judged de905abfbbbaf67c08adf3945227564ae79218dc. One earlier remedy needed a further fix and one additional tracked-projection regression was found. D008 records both repairs.",
    "The round-3 combined report judged only the delta from de905abfbbbaf67c08adf3945227564ae79218dc to b9ad4b65a4f9d1af6477d36a469497827b2aa54b. Its reviewer repeated the two isolated cases, confirmed the accepted command's actor and capture paths, and returned zero findings.",
    "The nine judgment reports are in docs/control/local/reviews/WO-293. Including one re-task solely to correct the consistency report's two outcome labels, the review used ten of twenty worker uses. The re-task preserved the findings. Across the ladder, eleven distinct findings were fixed and three recorded."
  ],
  "rejected": ["Starting a further review would repeat the completed ladder. The selected product and document runs now judge the candidate."],
  "reopenWhen": "A selected gate fails on this candidate or an independent verification reproduces an acceptance failure."
}
```

## WO-293-D010 — Read concurrent child output through its callback

```json
{
  "id": "WO-293-D010",
  "date": "2026-11-30",
  "dispatch": "resume: next — Repair the lifecycle preflight failure from the complete implementation gate.",
  "decision": "Use execFile's callback to collect stdout from both concurrent result processes. The test continues to require one adopted reply, one completion, a real held phase and an owner-authorized release.",
  "evidence": [
    "Complete run 80e745c3-ee82-413e-b2a6-c47403d34a77 at code identity 5d93676411c094df948ca7c924e6d2b16506ade5d885d966222561c30e9e3479 stopped in resume preflight. Its judgments test file had 40 passing cases and one failure. The simultaneous-result case tried to read .includes from an undefined stdout field.",
    "scripts/lib/product-read-guard.mjs replaces execFile with an observing callback wrapper and synchronizes the built-in ESM exports. Node's specialized promisifier on the original function was unavailable on the wrapper. The promisified wrapper gave the test a string. The observer's own first-run log recorded zero excluded reads.",
    "The named concurrent result case passed against the same callback wrapper in a bounded focused execution. Applying the gate's read inventory outside its full temporary-root setup also observed one read of the host budget by standalone fixture setup. The complete gate supplies that environment and judges its own read observations."
  ],
  "rejected": [
    "Removing the output assertion would stop testing which caller adopted the accepted result.",
    "Changing the gate's process observer would change a separate contract. The ordinary execFile callback works with either function."
  ],
  "reopenWhen": "The fresh complete product gate reproduces the concurrency failure or a read-boundary violation in the lifecycle preflight."
}
```

## WO-293-D011 — Keep the retained waiver refusal oracle current

```json
{
  "id": "WO-293-D011",
  "date": "2026-11-30",
  "dispatch": "resume: next — Repair the remaining synthetic lifecycle preflight from the second complete implementation run.",
  "decision": "Add held to the existing independent off-ramp phase matrix and to the exact waiver-refusal message it expects. Preserve the original active-phase refusal and its legal-action remedy.",
  "evidence": [
    "Complete run 5704baf2-6f74-42cc-99ee-4321d637fde4 passed the concurrent completion test. scripts/test-off-ramps.mjs then refused its fixture's output because the waiver's valid-phase list now includes held between needs-fix and repairing. The active-phase behavior and remedy agreed with the fixture.",
    "The work order makes held a legal phase for waive. The independent fixture's legal list now states its five permitted off-ramps. Its exact active-phase refusal checks the new waiver list and still checks the legal commands in active.",
    "npm test -- --only resume passed after the correction. That focused run reproduced the suite named by the preceding complete run and exercised the commands, their retained oracles and the product-read observer in the runner's normal environment."
  ],
  "rejected": ["Dropping the phase list or matching only the word waive would weaken the retained test of actionable refusals."],
  "reopenWhen": "A complete gate disagrees with the retained phase matrix or the command gives a remedy inconsistent with the current phase."
}
```

## WO-293-D012 — Bind the decision records to their execution dispatch

```json
{
  "id": "WO-293-D012",
  "date": "2026-11-30",
  "dispatch": "resume: next — Correct the dispatch fields that the document gate refused.",
  "decision": "Prefix D001 through D004 and D006 through D011 with the original resume: next dispatch. Preserve their recorded descriptions, evidence, capture references and judgments.",
  "evidence": [
    "Document gate 02dac58b-60d8-4c8a-a333-16d51bb4c459 reported ten failures in docs-decision-form. Each dispatch field held a description of the work and lacked a recognized control prefix. D005 already named resume: next.",
    "scripts/docs-check.mjs validDispatch accepts the original resume prefix and a one-line description of up to 240 characters. Each corrected field meets that shape. The fields continue to describe the same activation, including the premature stop in D002 and the critical correction in D003."
  ],
  "rejected": ["Adding a second lifecycle dispatch would misrepresent an implementation that stayed in its original activation."],
  "reopenWhen": "The document gate still refuses one of these decision records or the decision index misidentifies its dispatch."
}
```

## WO-293-D013 — Check the new judgment fields against the historical events

```json
{
  "id": "WO-293-D013",
  "date": "2026-11-30",
  "dispatch": "resume: next — Repair the historical comparison that the document gate named.",
  "decision": "Keep the immutable v0.6.0 snapshot and the hash check on its event input. Validate the three added judgment values independently from the historic events, then compare every field the snapshot recorded.",
  "evidence": [
    "Document run e0e89666-17d9-4931-aa28-3d1faaf7205c passed 28 of 29 suites. Its resume-docs comparison found the newly derived failedJudgments, judgmentCeiling and lastFailedJudgmentId on the replayed states. The v0.6.0 snapshot predates those fields.",
    "The original 153-event prefix contains 22 activations of 22 orders and six failed verifications. No final review failed. The test checks the number of failed completions and the last failed report for each activation against that prefix. It also checks the default ceiling of three. Exact comparison still covers the earlier fields and rejects any retrospectively imposed hold.",
    "The bounded documents-only resume reproduction passed all seven tests, including the original prefix hash, per-order and current folds, and recorded-time comparisons. The historical snapshot and control log kept their original bytes. With the repaired test, the checkout's code identity is dc57334f48367a24f0798e35d687fb2db8ca01a8291be56968d0d678808f9009."
  ],
  "rejected": [
    "Regenerating the old capture would replace its independent historical evidence.",
    "Dropping the new state fields without checking them would let wrong counts or report identities pass replay."
  ],
  "reopenWhen": "A historical replay changes an originally captured state field, imposes a hold absent from the events, or derives the wrong count, ceiling or last failed report."
}
```

## WO-293-D014 — Carry the verified judgments forward and check the exported default

```json
{
  "id": "WO-293-D014",
  "date": "2026-11-30",
  "dispatch": "resume: final review — The operator requested the final judgment of WO-293. Ignored dispatch capture SHA-256 2af21484f659f78c837e549ca18c9e76cb7940bc231e3205f16ec8935d1c4911.",
  "decision": "Carry forward the complete review row and the seven verified criteria. Check core recovery and the exported instance's default with their own lifecycle commands. Retain v1.6.0 and the skeleton component version 0.96.0.",
  "evidence": [
    "The integration command fetched main and took in no changes. The activation base, reviewed base and v1.5.1 commit are e0a7049f86238bd730d1eb85765274628966e899. The working tree and the final-review dispatch checkpoint have the same gateCodeIdentity, dc57334f48367a24f0798e35d687fb2db8ca01a8291be56968d0d678808f9009. The passing complete review row covered all 46 required suites on that identity.",
    "Running verification-001/s2-final-hold.mjs under the bounded wrapper gave held at 3 of 3, adopted the identical FINAL-003 retry and refused the conflicting verdict. The acceptance for FINAL-003 released to needs-fix at ceiling 4. VER-004 held the order again. Two concurrent releases recorded exactly one acceptance for VER-004.",
    "A clean, disposable checkout of refs/dotln/checkpoint/WO-293/6 ran launchpad export with the pinned toolchain. Its own harness emitted and checked 27 surfaces. Launchpad verify verified 1,115 manifest files. In that export, the verifier fixture's legacyHistory(2) supplied two previous failures. The exported resume ran fix, repair-complete, verify and verification-result fail. Status gave version 2, failed 3, ceiling 3, level advise and held false. The result returned criterion 1 under VER-003 and recorded one bound advisory. Attended fix stayed legal, the drive stopped at judgment-bound, and a captured acceptance at 4 restored the drive's fix action.",
    "The active authority edition is 002. The authority checker passed 40 bundle comparisons. Both editions reference the same historical transcript blob, which git hash-object confirmed. Comparison with the activation base showed that the 12 changed hook wrappers and the harness manifest differ only in digests and snapshot paths."
  ],
  "rejected": [
    "Running the same complete suite again would repeat the same code judgment and would not establish the shipped instance default.",
    "Assuming a core fixture set to advise exercises the export would leave the exported stop setting, carried runtime and installed guidance unchecked."
  ],
  "reopenWhen": "Integration changes the code identity, a clean export gives a different third-judgment result, or a retry or release creates a second completion or reopens the wrong hold."
}
```
