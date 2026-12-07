# WO-319 executor decisions

## WO-319-D001 — Return the fix briefing's baseline prediction to planning

The worktree started at `e676b0456bad63ae0785939bd9c7b345720ab122`.
The branch creation reflog names that commit, and the parent of
`refs/dotln/checkpoint/WO-319/1` is the same commit. The terminal output of
the original start was unavailable to this dispatch. At that revision the
WO-293 and WO-300 logs each contain a passing final review.

The fixture ran two failed verifications using the lifecycle commands, with a
completed repair between them. Before the second `fix`, it checked the
counts and report paths on both completion events. Each row then read the
same fix briefing. [Executable case](../../../scripts/test-judgments.mjs)

| Criterion 2 row | Observable in the briefing | Filed prediction at the base | Observed |
| --- | --- | --- | --- |
| 1 | `docs/verifications/WO-999/VER-001.md` | Absent | Absent |
| 2 | `docs/verifications/WO-999/VER-002.md` | Absent | Present |
| 3 | `--recut` | Absent | Absent |
| 4 | `--recheck` | Absent | Absent |

The bounded run on 2026-12-07 UTC exited 1. Its assertion output included
the following lines.

```text
AssertionError [ERR_ASSERTION]: Missing from fix briefing: docs/verifications/WO-999/VER-001.md
AssertionError [ERR_ASSERTION]: Missing from fix briefing: --recut
AssertionError [ERR_ASSERTION]: Missing from fix briefing: --recheck
```

Run all four rows with the first command. The second command selects row 2
from that case. It independently exited 0 and reported
`✔ row 2 names the second failed report`.

```sh
node scripts/harness.mjs bounded -- node --test --test-name-pattern 'WO-319 criterion 2' scripts/test-judgments.mjs
node scripts/harness.mjs bounded -- node --test --test-name-pattern 'WO-319 criterion 2' --test-skip-pattern 'row [134] names' scripts/test-judgments.mjs
```

**Proposed amendment to criterion 2's control.** Rows 1, 3 and 4 fail at the
activation base. Row 2 passes because the repair names its triggering report.
Keep row 2 as a regression check. Its negative control should omit the
second report's path from the fixture briefing and show that row 2 fails.

Step 1 returns a passing case with a predicted failure to planning. Execution
stopped at that control. [Work order](../../work-orders/WO-319-at-the-second-failed-judgment-a-fresh-planner-and-a-fresh-refuter-re-cut-what-came-back-and-a-judge-says-what-returns-an-order-and-reads-the-repair.md)
and [the rule for start controls](../../product/14-how-work-runs.md#2-what-a-criterion-is).

```json
{
  "id": "WO-319-D001",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Return criterion 2's control to planning. The activation base already names the second failed report.",
  "evidence": [
    "The creation reflog and first checkpoint parent identify e676b0456bad63ae0785939bd9c7b345720ab122 as the start commit.",
    "The real fix briefing passed row 2 in the four-row run and in isolation. Rows 1, 3 and 4 each reported their missing observation."
  ],
  "rejected": [
    "Treat the four-row run's exit 1 as confirmation of every prediction. Row 2 passed.",
    "Proceed to the briefing implementation or edit the filed prediction in this dispatch. Step 1 returns this result to planning before implementation."
  ],
  "followup": "Correct WO-319 criterion 2's control. Rows 1, 3 and 4 are absent at the base. Row 2 protects the existing second-report path and needs a planted omission as its negative control.",
  "reopenWhen": "The filed control has an authorized amendment that accounts for the observed second-report path."
}
```

## WO-319-D002 — Judge the complete briefing case at the baseline

Criterion 2 names one check of the same briefing for both report paths and
both worker commands. That command reached all four observations and exited
1. The isolated run which selected the latest report excluded the three
missing observations. Its passing result identifies behavior to preserve.
The actual WO-319 log still has only its activation. The two failures in the
test belong to the temporary WO-999 fixture.

```json
{
  "id": "WO-319-D002",
  "date": "2026-12-07",
  "kind": "correction",
  "dispatch": "resume: next",
  "misread": "Applied the unexpectedly passing case rule to a run that excluded three of criterion 2's four observations.",
  "meant": "The case named by the order checks the whole second-failure briefing. Its baseline fails when a required report or command is missing.",
  "changed": "Resume execution on the same worktree, preserve the second-report path as a regression check, and settle the referral to planning.",
  "decision": "Proceed with all four briefing observations. Record the incorrect prediction for the existing second-report path without changing the filed criterion.",
  "evidence": [
    "The named command exited 1 on rows 1, 3 and 4. Only the extra run excluding those rows exited 0.",
    "WO-319 step 1 names the case to run. Product 14 section 2 stops on a criterion the base already meets or a control that cannot reach its observation. The complete briefing case reached each observation and showed three missing behaviors."
  ],
  "rejected": [
    "Require a new planning pass for the latest report link. The work order itself describes the existing repair message as naming one report."
  ],
  "reopens": {
    "decisionId": "WO-319-D001",
    "observation": "The criterion's declared baseline command reached every row and exited 1. The successful isolated run excluded three required observations."
  },
  "reopenWhen": "The complete case passes at the activation base or its setup fails to reach the actual fix briefing."
}
```

The first document check rejected the dispatch fields in D001 and D002.
Both now record the command that opened this execution, `resume: next`.
The next check found the follow-up register stale. The field correction
created a new source revision of the same referral. D002's baseline
evidence and its condition for reopening still apply to that revision.

## WO-319-D003 — Establish the baseline for the six criteria

Each named case ran alone at the activation base with the fixture and its
assertions in place. All six exited 1. The real lifecycle commands in
the temporary WO-999 checkout wrote the reports and completion events.

| Case | Observations from the baseline command |
| --- | --- |
| 1 | Missing rounds, a returned key, an unbound replacement, early rounds and another order's rounds each produced `command admitted the input`. The instance recorded with no `judgment-bound` advisory. All stand, first failure, current waiver and latest pair recorded. |
| 2 | The four briefing observations are recorded in D001 and corrected in D002. |
| 3 | Both reports and a finding, a newly returned criterion and a legacy report reached `unknown option --recut`. Preparing the refuter over an accepted planner round returned no prior planner digest. |
| 4 | All eleven fixtures, including the good replacement and its two digests, reached `execution amendment decision must belong to the order`. Each rejected-input test required its own diagnostic. |
| 5 | The public bind reached the same missing decision. A separate persisted amendment exercised status directly. Status printed the repairing order and two failed judgments without the withdrawal command. |
| 6 | The dispatched verification briefing omitted the re-verification paragraph. The emitted verifier and reviewer failed all nine checks. Both omitted the grounds, both kept superseded review instructions, and the reviewer still directed substantive fixes during review. |

The first amendment probe imported another test entry point while setting
up its planning receipt. Extracting the shared fixture setup and rerunning
the named cases removed those unrelated cases. The judged horizon and the
real amendment refusal were present in both runs.

```json
{
  "id": "WO-319-D003",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "kind": "decision",
  "decision": "Use the named lifecycle, worker, amendment and role-emission cases as regression controls. Run faults in the new checks once those checks exist.",
  "evidence": [
    "The six baseline cases exited 1. The four initially passing repair-handoff rows still distinguish an overbroad refusal from the required check.",
    "The amendment fixtures reached the existing decision-id validation after filing a real planning receipt. The persisted-status control independently reached the actual status renderer."
  ],
  "rejected": ["Import another test entry point to create a planning receipt. Doing so registered tests outside the selected case."],
  "reopenWhen": "A fixture stops reaching the public command or an assertion accepts an unrelated error."
}
```

## WO-319-D004 — Bind workers to the judgments and compare the admitted order bytes

The repair briefing and the command-line requests passed their four
observations. The amendment passed all eleven scenarios. The first
implementation refused an exact replacement because the existing numbered
list reader selects starts strictly after its lower bound. Comparing a
standalone proposal from before offset zero restored its first marker.
The second run accepted the original proposal and named the line of an
additional change. The handoff's ten scenarios, the status and withdrawal
cases and the verify briefing also passed.

Two fresh Codex workers read the WO-999 fixture. The planner was given one
controlled change to the observable. The refuter received the ordinary
recheck instructions. It returned the criterion because nonempty stdout
could hold the wrong value, and admitted the separate repair that reruns
the prior-result preservation check. The record binds the refuter to the
planner result read in that episode. [Worker requests and results](worker-episode.json)

```json
{
  "id": "WO-319-D004",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Build assignments from the first two failed completion records of the activation. Give each fresh worker the immutable source reports and filed order. Give the refuter the accepted planner result. Bind only the exact replacements the refuter admits using the existing numbered criterion spans.",
  "evidence": [
    "The named planner-request case passed for shared, newly returned and legacy items. The refuter request contained the accepted planner result digest.",
    "Twelve test nodes passed in the amendment case, including the good bind and its idempotent retry, a one-byte difference, another edited span, the source assignments and the two rounds' identities and timing.",
    "The real refuter returned the deliberately weaker observable and independently judged the separate criterion-free blocker. This records one worker outcome."
  ],
  "rejected": [
    {"option": "Infer unanswered items from report prose in lifecycle code.", "reason": "The events carry the source items. Workers can read an older report and judge its list when the event has no returned field."},
    {"option": "Accept a refuter report by its path alone.", "reason": "The wrong source, stale round, changed digest and additional edit fixtures each require a different refusal."}
  ],
  "reopenWhen": "A supported completion, older report, request binding or numbered span fails to preserve its source or permits an unadmitted edit."
}
```

## WO-319-D005 — Assign application target v1.12.0

```json
{
  "id": "WO-319-D005",
  "date": "2026-12-07",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.12.0, the next minor above the observed release baseline v1.11.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.11.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-319-at-the-second-failed-judgment-a-fresh-planner-and-a-fresh-refuter-re-cut-what-came-back-and-a-judge-says-what-returns-an-order-and-reads-the-repair.md"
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

## WO-319-D006 — Stage the component release and measure the installed roots

The minor application target is v1.12.0 (D005). The changed skeleton
component stages 0.102.0 above 0.101.0. The console's exact dependency and
the two matching lock entries moved with it. Two files listed as feedback
inputs therefore have release-bookkeeping edits. The feedback check
recognized the component release labels and verified the carried live
edition, ten passing regressions and ten removal failures.

The canonical context measurement produced the same values in the Claude
and Codex skill directories. The cold-start total includes the common
instructions and fixed reads. The bare numeric budget and its latest
dated acceptance are shown separately.

| Role | Root bytes before | Root bytes after | Cold start before | Cold start after | Base budget | Latest accepted ceiling | Bytes below accepted ceiling |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Verifier | 34,847 | 34,867 | 42,790 | 42,810 | 29,831 | 42,811 | 1 |
| Final reviewer | 38,398 | 39,099 | 46,341 | 47,042 | 28,884 | 50,086 | 3,044 |

The initial build attached the existing stop table's array type annotation
to the newly inserted grounds string. Returning the annotation to the
table restored the build. The shared build-free guidance supplies the
verifier briefing and both generated roots. The existing WO-296 umbrella
already names WO-319 as its whole successor. [The two fixture rounds and
their bound amendment](fixture-recut.json)

```json
{
  "id": "WO-319-D006",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Stage skeleton 0.102.0 and its exact consumer pin. Reuse the existing worker protocol and feedback audit. Share the judgment text between the build-free lifecycle and the contributor roots.",
  "evidence": [
    "The release check requires a changed component version and exact workspace dependency pins. The feedback check accepted the release-label changes and verified the ten regressions and ten removal failures.",
    "After the corrected build and emit, each verifier root grew by 20 bytes and each reviewer root by 701. The cold starts measured 42,810 and 47,042 bytes against the effective ceilings of 42,811 and 50,086.",
    "A separate fixture filed two accepted rounds, bound the proof-preserving replacement with PlanExecutionAmended and recorded both result digests and the retired evidence."
  ],
  "rejected": [
    {"option": "Leave the console's dependency at the previous component version.", "reason": "The release contract requires every consumer to pin the installed workspace component."},
    {"option": "Rerun the live feedback audit for release-only package labels.", "reason": "The behavior comparison and the canonical feedback check accept the existing edition."}
  ],
  "reopenWhen": "The component surface check fails, feedback behavior changes, or the installed roots exceed their recorded ceilings."
}
```

## WO-319-D007 — Run the planted faults against the named observations

Each fault ran alone in a disposable checkout of the candidate source and
tests. Each bounded command exited 1 and its selected observations failed.
The table quotes the failing subtest names from the Node test output.

| Fault in the disposable checkout | Case | Failing output |
| --- | --- | --- |
| blanket-refusal | 1 | `✖ all stand`, `✖ waived returned key` |
| each-failure | 1 | `✖ first failure` |
| any-two-rounds | 1 | `✖ returned key`, `✖ unbound replacement`, `✖ early rounds`, `✖ another order` |
| first-pair | 1 | `✖ latest pair` |
| last-failure-only | 3 | `✖ both reports and a finding`, `✖ a new criterion` |
| criteria-only | 3 | `✖ both reports and a finding` |
| no-accepted-planner-digest | 3 | `✖ refuter request binds the accepted planner digest` |
| refuter-exists-alone | 4 | `✖ another span`, `✖ one changed replacement byte`, `✖ different filed revision`, `✖ omitted finding`, `✖ unreturned criterion`, `✖ refuter returns the observable`, `✖ absent owner's passage`, `✖ different planner digest`, `✖ rounds too early`, `✖ another order` |
| ignore-owner-passage | 4 | `✖ absent owner's passage` |
| ignore-time-and-order | 4 | `✖ rounds too early`, `✖ another order` |

The last-failure-only request still assigned the newly returned criterion 3
to VER-002. Its full assignment lost criterion 1 from VER-001. The test
compared the complete requested set. The missing-passage fixture changed
the accepted result, its filed view and the refuter’s bound digest together.
Disabling only the passage comparison admitted the unsupported cut. The
foreign-order control used identical authority bytes at the same revision,
so changing the order and timing checks exposed both decisions.

```json
{
  "id": "WO-319-D007",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Keep the full source-set assertions, exact byte comparisons and independent outcome checks. Each named planted fault changes the behavior its selected row observes.",
  "evidence": [
    "Ten isolated faults exited 1 and failed every selected observation, including all ten rejected amendment inputs when the mutant checked only for a refuter record.",
    "The blanket refusal failed the admitted and waived outcomes. Accepting any two rounds admitted returned, unbound, early and foreign pairs. Selecting the earliest pair rejected the later valid repair."
  ],
  "rejected": [
    {
      "option": "Treat an unknown flag or a refusal for any reason as proof of a protected amendment.",
      "reason": "The permissive mutants reached the actual binding and handoff commands. Each negative control required its own observed diagnostic or open key."
    }
  ],
  "reopenWhen": "An implementation edit survives a fault named by a control, or an unrelated failure prevents a control from reaching the public command."
}
```

The complete planning gate also accepted the bound fixture. Its first replay
stopped at the fixture's simulated transport, before it could judge the
amendment. The fixture now reuses the planning suite's explicitly synthetic
direct-session receipt. The public `plan -- check` command passed with that
receipt, the exact replacement, and both bound worker digests.

## WO-319-D008 — Judge the first independent reviews

All four workers read the same tree, `0d1f042ae41cfdea4ea0b462bba870711c6c92a6`. Their 19 findings describe 15 distinct outcomes. The reports are the four `round-1-*.json` records in this order’s local reviews.

- The release writer stages a version in the heading. The byte check refused every admitted cut on that ordinary input. Recognize only the recorded release label and keep the rest byte-exact.
- The correction command relocates an immutable report. Reading its original path closed preparation and printed a dead link. Resolve the location by ordinal while retaining the original event and digest.
- The worker protocol accepts ordinary Markdown. A heading inside an admitted answer opened a binding that hid subsequent criteria. Check the parsed field extent and numbered positions before appending.
- The withdrawal writer invalidates an amendment. Replaying its identical workers could open a new binding. Check withdrawals under the existing planning write lock.
- The lifecycle can record an activation when recovery checkpoint creation fails. Requiring only its parent closed worker preparation and omitted the remedy. Preserve exact authority identity independently and let valid waivers settle their own keys.
- Reactivation accepts a revised order in the worktree. Binding only its previous HEAD opened a stale promise. Select a revision verified against the bytes actually activated, including earlier records with a retained checkpoint.
- The two role emitters also directed a whole-order reread or restricted a blocking defect to two grounds. Align the short steps and the design-defect sentence with the same role's procedure.
- The actor smoke test records two failed judgments and expects two later handoffs. Under its default refusal the second handoff closed. Elect off only for those handoffs, preserving the actor and phase assertions.
- The registered planning suite imports its extracted fixture. The structural declaration check refused that source. Declare the fixture and the new re-cut dependencies in its machinery inputs.
- The exporter installs the judging roles and guide without the document they instruct a judge to read locally. Existing upstream pointers cover historical links. Carry the grounds at the cited local path and test the installed section.
- The public help writer and the two command guides omit the new option. Unify the two plan usage strings and document both worker commands.
- The lifecycle writer produces unmet handoffs. Its advice treats every amendment as owner-authorized. Distinguish that route from the second-failure worker route and assert the command and authority in the fixture.
- D006 attributed fixed reads to the cold-start total. The meter counts floor plus root and reports fixed reads separately. Correct the account here and record final measurements after the emit.
- Preparing a worker pins the reports and prior answer. Successful direct recording or recovery left these copies in scratch. Remove the registered inputs alongside the filed order after all batches are recoverable.
- No writer in the review produced a damaged unrelated accepted review. Retain the existing integrity check. Reopen on a supported writer or recovery that blocks a valid later pair.

```json
{
  "id": "WO-319-D008",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Repair the fourteen findings on inputs produced by the kit, its workers and the evidence author. Record the unproduced damaged-review input.",
  "evidence": [
    "All four independent reports were filed before any repair. The criteria, design and combined workers independently located the release-title refusal. Two workers observed the corrected-path and criterion-extent failures.",
    "The consistency worker ran the structural declarations check and observed the missing planning fixture. Its two-host context measurement confirms that fixed reads are separate from floor plus root."
  ],
  "rejected": [
    {
      "option": "Treat each duplicate report as a separate defect.",
      "reason": "The same public writer and same observed outcome admit one repair with independently traceable finders."
    }
  ],
  "roundFindings": [
    {
      "id": "release-title",
      "finders": [
        "criteria",
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "report-relocation",
      "finders": [
        "criteria",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "criterion-extent",
      "finders": [
        "criteria",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "withdrawal-retry",
      "finders": [
        "design"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "activation-without-checkpoint",
      "finders": [
        "design"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "reactivation-authority",
      "finders": [
        "design"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "judging-instructions",
      "finders": [
        "design"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "resume-smoke",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "suite-input",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "installed-grounds",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "command-inventories",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "unmet-briefing",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "cold-start-accounting",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "session-pins",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "unrelated-damaged-review",
      "finders": [
        "combined"
      ],
      "class": "none",
      "disposition": "recorded"
    }
  ],
  "reopenWhen": "A repeat of a retained reproduction reaches the previous wrong outcome, or a supported writer makes the recorded damaged-review input."
}
```

## WO-319-D009 — Correct the cold-start account and remeasure the roles

The cold-start meter adds the common 7,943-byte instruction file to each
installed skill. It itemizes the documents the role reads separately. The
Claude and Codex installs returned the same measurements after the review
repairs.

| Role | Root at activation | Current root | Current cold start | Fixed reads | Latest accepted ceiling |
| --- | ---: | ---: | ---: | ---: | ---: |
| Verifier | 34,847 | 34,739 | 42,682 | 28,137 | 42,811 |
| Final reviewer | 38,398 | 39,120 | 47,063 | 38,250 | 50,086 |

The repair now validates filed authority across reactivation and an unavailable
recovery commit. A recorded release assignment or the title retained at the
failed judgment accounts only for the release label. Every authored byte
still compares against the workers' replacements. Regression tests exercised
the actual release and report-correction writers, both reactivation paths,
a stale retry after withdrawal, an escaping heading and removal of the
worker's temporary inputs.

```json
{
  "id": "WO-319-D009",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "kind": "correction",
  "misread": "D006 included the fixed-read subtotal in its description of the cold-start total.",
  "meant": "The meter adds the instruction file and role root. The fixed-read documents have their own subtotal.",
  "changed": "Record the separate values and remeasure the installed roles after the judging-scope repairs.",
  "decision": "Use the measured floor-plus-root value for the ceiling comparison and report fixed reads separately.",
  "evidence": [
    "The two harness profiles each measured 42,682 verifier bytes and 47,063 final-reviewer bytes. The profile fixedReadBytes fields were 28,137 and 38,250.",
    "The new bounded regression selection passed all eight tests. The second selection on the formatted candidate passed thirteen tests, including both packages' role and briefing assertions. Structural declarations passed."
  ],
  "rejected": [
    {"option": "Increase a cold-start ceiling to accommodate these changes.", "reason": "Both measured values fit their existing accepted ceilings."}
  ],
  "reopenWhen": "The meter changes its formula, the emitted role crosses the accepted ceiling, or a supported repair input loses its authority or report identity."
}
```

## WO-319-D010 — Preserve worker amendments across publication, integration and withdrawal

All four second-round workers judged tree
`7c53626746c41564c99221b4a6e00a051e080635`. They confirmed all fourteen
repairs. The combined review retained its earlier note about an unrelated
damaged report. Seven new findings described four reproducible outcomes.

| Writer and observed outcome | Judgment and repair |
| --- | --- |
| A branch-only clone received a reactivation amendment but lacked its local activation checkpoint. Three reviewers observed the same planning refusal. | Criterion 4. Preserve the exact filed bytes in the amendment when its revision lies outside the published branch history. Verify the digest on replay. |
| Worktree integration during repair assigned a new target but recorded it only in its human account. Two reviewers saw the binder refuse the genuine retime. | Criterion 4. Record the release writer's target in the integration decision. |
| An authored version in the second failure's checkpoint contradicted the version release preparation had recorded. The binder admitted it. | Criterion 4. Give the release record precedence. A legacy label needs separate evidence of release preparation. |
| A second refuter recorded against a withdrawn planner was able to authorize the same amendment. | Criterion 5. Invalidate the withdrawn planner and refuter individually so the replacement needs two fresh workers. |

```json
{
  "id": "WO-319-D010",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Repair the four outcomes reproduced by the second independent review and give the final combined worker their delta.",
  "evidence": [
    "The criteria, design and consistency workers observed a successful bind, handoff and local plan check followed by the same planning refusal in a branch-only clone.",
    "The release writer recorded v1.1.0. An actual integration retimed it to v1.2.0 and was refused. In a separate fixture, an ordinary edit to v9.9.9 was admitted after the second failed judgment retained it.",
    "The withdrawal command invalidated the original pair, but a public third-round refuter over its original planner could bind again."
  ],
  "rejected": [
    {"option": "Publish every local checkpoint to make the planning replay work.", "reason": "The reviewed branch is the publication unit. Portable validation should consume the record the branch carries."}
  ],
  "reopenWhen": "A normal clone cannot replay a valid binding, an undocumented version passes, a genuine integration label fails, or either withdrawn worker can revive its cut."
}
```

The branch-only clone now accepts the bound amendment with its local
checkpoint genuinely absent. The stale planner with a new refuter and
the unrelated title retained by a failed judgment both refuse. The
complete integration reproduction retimed v1.1.0 to v1.2.0, recorded
the target, bound the cut, passed the planning check and completed the
repair. Its first replay reached the handoff and found intentional trailing
spaces in an unrelated negative-test file copied into the temporary
repository. Removing that unused fixture input let the ordinary handoff
check the integration's own changes.

## WO-319-D011 — Require a release edit and retain corrected checkpoint provenance

The final combined worker read the delta from the second round at tree
`0f1042217e396479c1180c664debb2786e8e81d2`. Its seven assigned rechecks
held. It reproduced two further criterion 4 failures on public commands.
An integration that left an authored v9.9.9 heading untouched recorded
that label as if the release writer had assigned it. A second correction
to the activation checkpoint then lost the previous valid correction from
the provenance check of an already bound amendment.

```json
{
  "id": "WO-319-D011",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Compare the release heading across the release writer's own operation and retain every recorded checkpoint correction of the activation for archive replay.",
  "evidence": [
    "The integration writer left the heading byte-identical and its release outcome said the target remained current. The amendment accepted the unrelated title.",
    "The public correction command pointed at each of two recovery objects holding identical authority. Between the corrections the amendment bound and the handoff passed. The second correction caused the planning check to refuse that same valid row."
  ],
  "rejected": [
    {"option": "Treat any integration observation as a release assignment or only the last corrected reference as historical provenance.", "reason": "Neither is true of the underlying writers. A no-op produces no title edit and every accepted correction stays in the append-only lifecycle log."}
  ],
  "reopenWhen": "An unchanged integration heading gains authority, or correcting a checkpoint invalidates an amendment backed by the same filed bytes."
}
```

The final bounded replays passed. The real integration that assigned v1.2.0
still completed the repair. The no-change integration over an authored v9.9.9
could not bind it. A reactivation amendment survived two public checkpoint
corrections and replayed from a branch-only clone after both local objects
were left behind.

## WO-319-D012 — Classify the shared planning fixture with the test helpers

The first complete review run stopped at its configuration prerequisite.
The names printed for later tasks represented the failed prerequisite. The
actual case listed nine fixed fixture path or root expressions in the new
planning helper. Only the planning and judgment tests import that module.

```json
{
  "id": "WO-319-D012",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Name the test-only helper test-plan-order-fixture.mjs and update its two importing tests and machinery declaration. Preserve the production configuration check.",
  "evidence": [
    "The first full product run passed formatting and failed configuration-root. The failing case enumerated only scripts/plan-order.fixture.mjs.",
    "The configuration check distinguishes test helpers by the established test- prefix. The public command implementations do not import the fixture module."
  ],
  "rejected": [
    {"option": "Exclude another individual path in the configuration guard.", "reason": "The conventional test filename already classifies this helper accurately without weakening the production check."}
  ],
  "reopenWhen": "A production command starts importing the fixture helper or the configuration check still identifies it as control-plane code."
}
```

## WO-319-D013 — Use the checkpoint returned by the fixture command

The second complete run passed configuration, registration, declarations and
generated outputs. Its Git compatibility check found one new option in the
branch-only clone test. That test sorted all recovery refs to rediscover the
checkpoint the command had just printed.

```json
{
  "id": "WO-319-D013",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Use the ref and object ID returned by the public checkpoint command for each correction in the branch-only clone fixture.",
  "evidence": [
    "The git-surface check identified for-each-ref --count in the fixture. The checkpoint command had already returned both values.",
    "The Git compatibility check passed after the change. The bounded branch-only clone case passed with both actual checkpoints, both corrections and replay of the bound amendment."
  ],
  "rejected": [
    {"option": "Add a new Git form to the project's compatibility inventory for this test.", "reason": "The fixture can use the return value of the operation it is testing."}
  ],
  "reopenWhen": "The public checkpoint reply changes or the branch-only test can pass without consuming both distinct checkpoints."
}
```

## WO-319-D014 — Keep the lifecycle fixtures independent of live documents

In the third complete run, all 87 judgment tests and the off-ramp fixtures
passed. The WO-187 fixture then failed at its second repair handoff. It had
twice failed final review and expected to reach the self-review advisory
check with open findings. The product read guard also reported 17 reads of
the live execution guide while the WO-319 tests created their planning
repositories.

```json
{
  "id": "WO-319-D014",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Give the planning fixture its own platform-standard passage. Elect the advisory stop for the WO-187 fixture's second handoff and check both the judgment advisory and its original self-review expectation.",
  "evidence": [
    "The product guard attributed all 17 excluded reads to the planning repository helper. Its consumers exercise the planning protocol with a synthetic horizon.",
    "The WO-187 repair command named the three open findings from FINAL-001 and criterion 1 from FINAL-002. The updated fixture reached its final planning-count checks.",
    "The actual suite runner executed the 18 selected WO-319 tests with the product guard enabled. It reported 18 passes and zero excluded reads."
  ],
  "rejected": [
    {"option": "Move the amendment cases into the document suite.", "reason": "They exercise product commands against fixture data and require no live guide."}
  ],
  "reopenWhen": "A product fixture reads the live guide or the WO-187 case loses its advisory or self-review assertion."
}
```

The first diagnostic wrapper ran all 18 tests successfully, then exceeded
its memory limit while rendering an assertion over the full child-command
log. It also omitted the runner's retention environment. Replaying the
same cases through the suite runner gave the product-read result above.

## WO-319-D015 — Preserve the planning digest and exercise both amendment routes

The fourth complete run executed 122 fresh tasks. Forty-two of 45 suites
passed, including lifecycle, skeleton, worktree integration and launchpad
planning. The suite runner recorded zero excluded product reads. Three
fixture assertions failed.

```json
{
  "id": "WO-319-D015",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Preserve WO-156's pinned planning bytes inside the fixture, exercise the checkpoint fixture's second repair at the advisory level, and run the newly printed amendment command from the registered target worktree.",
  "evidence": [
    "The WO-156 subject hash includes its synthetic repository revision. Restoring the original platform passage verbatim inside the fixture restored the established hash. The original case passed with zero statSync calls.",
    "The WO-097 fixture had failed a verification and then a final review. Its second repair now asserts the judgment advisory. All 16 recovery references resolved to the expected working-tree bytes.",
    "The registered target test found an unfilled refuter-report placeholder. Its replay now executes both qualified amend-order commands from the target. The owner form reports its missing arguments and the worker form reports the fixture's missing planning receipt."
  ],
  "rejected": [
    {"option": "Replace the pinned digest with the one produced by a reworded fixture.", "reason": "The projection and its historical contract did not change."},
    {"option": "Skip the second checkpoint handoff or discard the new command when parsing the target briefing.", "reason": "Both existing fixtures can exercise the full public behavior they claim."}
  ],
  "reopenWhen": "The fixture requires a live document to reproduce the old planning hash, a recovery reference loses its bytes, or the target cannot reach either printed amendment command."
}
```

## WO-319-D016 — Recheck the timing failures with the original limits

The fifth complete run passed all three fixtures repaired in D015. Forty-three
of 45 suites passed. The integration case completed its behavior assertions
and exceeded its per-case limit in the timing hook. Two skeleton discovery
cases reported that an npm check did not finish within its bound.

```json
{
  "id": "WO-319-D016",
  "date": "2026-12-07",
  "dispatch": "resume: next",
  "decision": "Run the complete review gate with its supported serial scheduler after reproducing all three timing cases individually at their original limits.",
  "evidence": [
    "The integration case passed in the fourth complete run. In the fifth it finished its assertions at 108% of its time allowance. Two independent cold replays then passed the timing hook. The largest observed operation in the second replay was the actual worktree command, followed by Git staging and cloning.",
    "The skeleton suite began alongside four other scheduled tasks. Both discovery cases passed in an isolated replay that executed the actual sandboxed checks.",
    "The runner's serial option changes task concurrency to one. Its review selection, timing checks, source identity and requirement for fresh suite results still apply."
  ],
  "rejected": [
    {"option": "Increase the integration threshold or the discovery subprocess deadline.", "reason": "The existing checks passed on the same source when repeated. A specific cause of the complete-run timings has not been established."}
  ],
  "reopenWhen": "The complete serial run repeats a timing failure or a behavioral assertion fails in its isolated replay."
}
```

## WO-319-D017 — Board product 07's older blocking rule beside the cited grounds

VER-001 read product 07 §Verification review and attack, which the
verifier's and the reviewer's roots tell a judge to read
(`.claude/skills/dotln-verifier/SKILL.md:69`,
`.claude/skills/dotln-reviewer/SKILL.md:72`). The same roots now return an
order only on the five grounds of
[How work runs §3](../../product/14-how-work-runs.md#3-what-ends-an-order),
and the section's re-verification paragraph cites them
(`docs/product/07-execution-guide.md:4174-4177`). Three passages of that
section still state the narrower rule this order removed from the roots:

- `docs/product/07-execution-guide.md:4072-4076` routes a finding
  `blocking` only for an unmet criterion or a broken behavior of `main`,
  and `follow-up` for every other defect.
- `docs/product/07-execution-guide.md:4163-4165` makes a design defect
  blocking only when a criterion is unmet or a regression is reproduced.
- `docs/product/07-execution-guide.md:4339-4341` makes a finding outside the
  criteria that breaks no behavior `main` had a follow-up by rule.

§3 also returns an order on a kept reproduction of an earlier blocking
finding and, on supported input in what the change adds or alters, on a
counterexample to a stated invariant, a wrong result accepted or a record
lost or misfiled. A judge who reads both can apply either rule.

```json
{
  "id": "WO-319-D017",
  "date": "2026-12-07",
  "dispatch": "resume: verify",
  "kind": "finding",
  "decision": "Board the remaining statements of the narrower blocking rule in product 07 §Verification review and attack as a follow-up. They return nothing under the five grounds the roots now cite.",
  "evidence": [
    "The emitted verifier and reviewer roots both cite How work runs §3 and both direct a judge to read product 07 §Verification review and attack.",
    "Product 07 lines 4072-4076, 4163-4165 and 4339-4341 still limit blocking to an unmet criterion or a regression against main. Lines 4174-4177 and How work runs §3 name five grounds.",
    "The order's write-back duty for product 07 named the re-cut, its two workers, the re-verification sentence and the first duty's clause. Each of those is present."
  ],
  "rejected": [
    {
      "option": "Return the order on the contradiction.",
      "reason": "No listed scenario or required suite fails, no supported input reaches a wrong result, nothing regresses against main and no boundary is breached. Under §3 it is a follow-up."
    },
    {
      "option": "Edit product 07 in this verification.",
      "reason": "The verifier writes evidence and its report, never the subject it judges."
    }
  ],
  "followup": "Reconcile product 07 §Verification review and attack's finding routes, its design-defect sentence and its final-review follow-up rule with the five grounds of How work runs §3 so that the section the verifier and reviewer roots cite states one rule.",
  "reopenWhen": "A judge passes or returns an order on product 07's narrower rule where How work runs §3 decides otherwise, or a later order rewrites those three passages."
}
```

## WO-319-D018 — Board the target missing from a target order's re-cut commands

VER-001 named a registered target's order as an area it did not read. The
final review ran that case on the kit's target-worktree fixture
(`scripts/lib/target-worktree-fixture.mjs`) with the real commands: a failed
final review, its repair, a failed verification, then `fix`.

The second-failure briefing named both failed reports and printed the two
worker commands in the form a target worktree runs:
`DOTLN_LAUNCHPAD='<launchpad>' node '<launchpad>/scripts/worker.mjs' review --kind criteria --host claude --order WO-999 --recut`,
and the same with `--recheck <planner-report>`. Neither names the target.
The review helper binds a target's worktree only from `--target`
(`scripts/lib/review-worker.mjs:285-287`), and `recutCommands` takes the order
alone (`scripts/lib/recut.mjs:2-12`).

Each command was then prepared, which launches no worker:

| Command | Assigned keys | Pinned checkout | Brief |
| --- | --- | --- | --- |
| As printed | `FINAL-001:F1`, `VER-002:F1` | The launchpad order worktree: `dotln.config.json`, `packages`, `records`, `scripts` | Names no target |
| With `--target target` added | `FINAL-001:F1`, `VER-002:F1` | The target branch: `source.txt` | Says the checkout holds the target branch `wo-999` |

Each pair of commands was then run through the kit's stand-in worker
transport, the planner answering `stands` for both findings and the refuter
admitting both, and the repair was handed in:

| Commands | Planner and refuter rounds as filed | `repair-complete` |
| --- | --- | --- |
| As printed | Both recorded. Each names the launchpad order worktree's tree and no target | Recorded. The order moved to `ready-to-verify` |
| With `--target target` added | Both recorded. Each names repository `target`, its base commit and the target branch's tree | Recorded. The order moved to `ready-to-verify` |

Either form therefore passes the handoff. The amendment command was not run
for a target order: the fixture's order declares no numbered criterion, so
no replacement could be proposed for one.

`repair-complete` without rounds refused under `judgment-bound`, as
criterion 1 has it for a launchpad order. Its message printed the commands
as `npm run worker -- review …`: the handoff's refusal
(`scripts/resume.mjs:2593-2602`) does not pass through the translation the
briefing uses for a target worktree.

```json
{
  "id": "WO-319-D018",
  "date": "2026-12-07",
  "dispatch": "resume: final review",
  "kind": "finding",
  "decision": "Board the absent target on a target order's re-cut commands as a follow-up. As printed, the planner and the refuter of a registered target's order are given the launchpad's records and not the change they judge.",
  "evidence": [
    "On the target-worktree fixture, the briefing of `fix` at the second failed judgment printed both worker commands without `--target`, and the prepared planner request pinned the launchpad order worktree's tree.",
    "The same command with `--target target` assigned the same two returned findings and pinned the target branch's tree, so the flag composes with `--recut`.",
    "Through the kit's stand-in worker transport, a planner round and a refuter round over it recorded with the commands as printed and again with `--target target`. `repair-complete` recorded after each pair. The rounds filed with the flag name the target and its branch's tree; those filed as printed name the launchpad order worktree's tree.",
    "The order's Design gives the two commands with only the order filled in, and no criterion or scenario names a target's order. The request as printed still binds the filed order, both reports and every returned key.",
    "The handoff's refusal names the commands in the launchpad's `npm run` form in a target worktree, where the briefing prints the translated form."
  ],
  "rejected": [
    {
      "option": "Return the order on it.",
      "reason": "No listed scenario or required suite fails and nothing regresses against main. A round recorded as printed states the tree it read, the handoff accepts the pair on the same checks of keys and digests as for a launchpad order, and no wrong result was observed. Under How work runs §3 it is a follow-up."
    },
    {
      "option": "Change the commands in this review.",
      "reason": "It is no adjacent low-risk cleanup. Which checkout two workers judge for every target order is a choice the order's design did not make, and a source edit made at final review would rest on no independent review."
    }
  ],
  "followup": "Print `--target <repository-id>` on the planner and refuter commands of a registered target's order in the second-failure briefing and in the handoff's refusal, translate the refusal's commands as the briefing's are, and keep a target-fixture case that reads the prepared request's checkout.",
  "reopenWhen": "A registered target's order reaches its second failed judgment and its re-cut rounds are recorded without the target, or a later order changes how a target order's re-cut workers are launched."
}
```

## WO-319-D019 — Board the release-label paths of the binding that no kept case reads

VER-001 named one sequence as run by no kept test: an integration re-times
the order's release label, and a re-cut is bound afterwards. The final review
ran it on the judgment suite's own fixture, in a scratch copy of the suite
with five cases added. In each, the real `release prepare --local` first
staged v1.1.0.

| Case | Observed |
| --- | --- |
| The heading moves to v1.2.0 and an integration decision, written in the integration writer's form, records that target | `amend-order --recut` bound with a row of schema version 5, `plan -- check` passed and `repair-complete` recorded |
| An integration decision records a null target and the heading is an authored v9.9.9 | Refused with `unadmitted order change at line 1`. Bound once the heading was v1.1.0 again |
| After the re-time to v1.2.0 the heading returns to the superseded v1.1.0 | Refused with `unadmitted order change at line 1` |
| The release decision loses its `releaseTarget` field before either failure, as a kit before this release wrote it | Bound, `plan -- check` passed and `repair-complete` recorded |
| That older decision and an authored v9.9.9 heading | Refused with `unadmitted order change at line 1`. Bound once the heading was v1.1.0 again |

The behavior holds on all five. What the suites keep is narrower than what
ran. The integration suite keeps the writer's side: an integration that
re-times records its target, and an unchanged release records null
(`scripts/test-worktree-integration.mjs:1457`, `:2661-2665`). The judgment
suite keeps one label case, a label that release preparation assigned with
its target recorded (`scripts/test-judgments.mjs:1712`). No kept case reaches
the binding's reading of an integration decision
(`scripts/lib/plan-receipts.mjs:1672-1681`) or of a decision without the
field (`scripts/lib/plan-receipts.mjs:1682-1713`). Two rounds of independent
review found defects in that reading during execution (WO-319-D010,
WO-319-D011). Each was fixed and shown by a run that was not kept.

Two limits stand. The integration decisions above were written by hand in
the writer's form, and `worktree integrate` was not run inside the
composition. An older integration decision, which lacks the field and names
its preservation checkpoint, was not run.

```json
{
  "id": "WO-319-D019",
  "date": "2026-12-07",
  "dispatch": "resume: final review",
  "kind": "finding",
  "decision": "Board the missing kept cases for the binding's reading of a release label as a follow-up. The reading held on the five inputs the final review ran, and a kept case protects one of its three sources.",
  "evidence": [
    "On the judgment suite's fixture, a re-cut bound after an integration decision recorded the re-timed target v1.2.0, and the planning check and the repair handoff passed.",
    "An authored v9.9.9 heading was refused at line 1 where the integration recorded a null target, and so was the superseded v1.1.0 after a re-time.",
    "With the release decision's target field removed before either failed judgment, the staged label still bound and an authored one was still refused at line 1.",
    "No test under `scripts/` that names `--recut` names an integration, and the judgment suite's one label case uses a release decision that carries the field."
  ],
  "rejected": [
    {
      "option": "Add the cases in this review.",
      "reason": "A test file is part of the code identity, so the edit would owe a fresh complete run for no change in behavior, and a fix in review is for a blocking defect."
    },
    {
      "option": "Return the order on it.",
      "reason": "Every listed scenario passes and the reading held on each input run. A missing kept case meets no ground of How work runs §3."
    }
  ],
  "followup": "Keep cases in the judgment suite that bind a re-cut after an integration re-times the release label, refuse a label that an unchanged integration left authored, and bind and refuse on a release decision without the target field. Run the integrate command itself in the first, and add an older integration decision that names its preservation checkpoint.",
  "reopenWhen": "A binding accepts a release label that no release writer assigned or refuses one that an integration assigned, or a later order changes how the binding reads a release label."
}
```
