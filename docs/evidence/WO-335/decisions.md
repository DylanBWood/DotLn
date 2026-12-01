# WO-335 decisions

## WO-335-D001

```json
{
  "id": "WO-335-D001",
  "date": "2026-12-01",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.8.1, the next patch above the observed release baseline v1.8.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.8.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "patch classification declared in docs/work-orders/WO-335-a-prompt-reports-that-its-session-had-recorded-no-end-to-the-turn-before-it.md"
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

## WO-335-D002

```json
{
  "id": "WO-335-D002",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Keep twelve separately selectable hook cases. Each reached its intended assertion at the base or in a compiled copy carrying the specified fault.",
  "evidence": [
    "The base was 9a61d7b08. Each case invoked the emitted session hook. The setup obtained prompt and Stop rows from the kit’s own hooks. The table below gives the line-count assertion output for every prescribed control.",
    "The first fault-copy setup used a symlink for its lockfile. The emitter reported that it required a regular lockfile before any case reached its assertion. After copying the ordinary lockfile and installed dependencies, each fault passed positive row 1 and each prescribed rejection reached ERR_ASSERTION. The one-form variant also passed row 3."
  ],
  "rejected": [
    {
      "option": "Count any nonzero process exit as a detected fault",
      "reason": "A fixture setup error says nothing about which prompt context the hook returned."
    }
  ],
  "reopenWhen": "A host or fixture change produces a different journal or transcript shape, or a named fault survives its case."
}
```

Each run selected one top-level case with `node scripts/harness.mjs bounded -- node --test --test-name-pattern='^preceding prompt NN ' scripts/test-harness.mjs`. For the fault runs the last argument named the identical test file in a session-scratch copy. The planted expressions ran inside that copy’s emitted hook. The base product source stayed at its original revision while the four runtime copies exercised the same new assertions. An inequality is the assertion’s actual and expected line count. “Passed” means one selected test exited successfully.

| Row | Condition | Base | Planted fault and failing output |
| --- | --- | --- | --- |
| 1 | Open preceding prompt | `0 !== 1` | Positive control passed on all four fault copies |
| 2 | Current hook clock | `0 !== 1` | The base supplied no timestamp to compare |
| 3 | User interrupt | Passed | Unconditional line, `1 !== 0` |
| 4 | Tool-use interrupt | Passed | Unconditional line and first interrupt form only, each `1 !== 0` |
| 5 | Recorded Stop | Passed | Unconditional line, `1 !== 0` |
| 6 | First prompt | Passed | Unconditional line, `1 !== 0` |
| 7 | Current host notification | Passed | Unconditional line, `1 !== 0` |
| 8 | Missing journal | Passed | Unconditional line, `1 !== 0` |
| 9 | Malformed journal tail | Passed | Unconditional line and tolerant row reading, each `1 !== 0` |
| 10 | Missing transcript | Passed | Unconditional line, `1 !== 0` |
| 11 | Malformed transcript tail | Passed | Unconditional line and tolerant row reading, each `1 !== 0` |
| 12 | Host notification follows the Stop | `0 !== 1` | Looking only at operator predecessors, `0 !== 1` |

## WO-335-D003

```json
{
  "id": "WO-335-D003",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Read the last submitted prompt and any later Stop from the session journal in file order. Use the same observation clock for the prompt line and its accompanying facts. Keep each source’s existing reader and let it identify unreadable lines for this interval check.",
  "evidence": [
    "The work order’s November 23 timeline shows that an operator prompt can reach the hook before its native queue row. The current hook can classify a host envelope then. An enqueue with unknown authorship cannot identify an operator.",
    "A Stop names no prompt. Row 12 makes the later notification the predecessor. File order distinguishes a Stop written in the same clock millisecond as a prompt. Old damage in either file leaves a subsequent readable interval usable.",
    "When the transcript has a gap or an interrupt, the hook uses the preceding prompt’s digest and occurrence to find its submission. A queued-command attachment can repeat the text after delivery. A clean transcript establishes the absence of an interrupt even if the host has yet to append the prompt row.",
    "The twelve criterion cases and five additional cases passed in individual bounded runs. The additional cases exercised older damage with repeated text, a native task-notification mode, a worker hand-back, queued redelivery after an interrupt and an omitted transcript path.",
    "The initial build rejected findLast and findLastIndex under the package’s TypeScript library target. Ordered loops compiled with the existing target.",
    "The optional context changes the skeleton component. Its patch version is 0.98.1. The console workspace and lockfile pin this dependency. The existing hook protocol and runtime version check admit the same hook inputs."
  ],
  "rejected": [
    {
      "option": "Require an observed enqueue before adding the line",
      "reason": "This would withhold the journal fact from the pre-flush operator prompts that prompted the order."
    },
    {
      "option": "Decide from parsed rows alone",
      "reason": "The tolerant readers pass over malformed records. A skipped Stop or interrupt would invalidate the inference."
    },
    {
      "option": "Leave the prompt context as it was",
      "reason": "At the base the three positive controls received no observation, leaving the timing assumption that prompted the order unresolved."
    }
  ],
  "reopenWhen": "A recorded starter session places the hook observation after delivery in a way that makes the line misleading, or a host transcript representation defeats the interval check. The order also names continuation after a recorded Stop as a later reopening condition."
}
```

## WO-335-D004

```json
{
  "id": "WO-335-D004",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "kind": "correction",
  "misread": "The first implementation counted an enqueue and a native user row with the same text as two submissions.",
  "meant": "The live starter recorded its first input twice in the transcript, as an enqueue followed by a user row. Its journal observed one prompt. The second input had an enqueue and a queued-command attachment.",
  "changed": "Consume a matching delivery against a pending enqueue when locating a repeated prompt across an older interruption or unreadable record. Count a direct user or queued-command row when it has no matching enqueue.",
  "decision": "Use the host’s observed submission and delivery shapes in the repeated-text fixture. Keep a replay after an interrupt from obscuring it.",
  "evidence": [
    "The starter updated to checkpoint 1f30ae2b9 ran Claude Code 2.1.333. The recorder submitted the second input while the first input’s foreground read was open. The second hook context held the journal observation and its transcript attachment carried the same line. The timed journal and hook output are in episode.md.",
    "In bounded case 18, the earlier enqueue and user delivery caused the original occurrence count to select the wrong row. The line-count assertion failed with 0 !== 1. After the correction, cases 13, 16 and 18 each passed separately.",
    "One initial recorder launch submitted no first input. It was stopped with an empty journal and supplies no episode evidence."
  ],
  "rejected": [
    {
      "option": "Use the last transcript row with matching bytes",
      "reason": "Case 16 delivers the old queued text after the interrupt. Using the delivery as a new submission would clear the interrupt."
    }
  ],
  "reopenWhen": "A host’s recorded input uses another representation of submission or redelivery that changes the boundary."
}
```

## WO-335-D005

```json
{
  "id": "WO-335-D005",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Judge fourteen distinct findings from the paired first round. Repair the supported transcript, session boundary and source-consistency cases. Clarify the episode and release notes and retain the independent fixture oracle.",
  "evidence": [
    "All four default Claude review workers read tree 7a1987d2c against 9a61d7b08. Criteria returned four observations, design ten, consistency three and combined seven. Their reports live in the worktree review lane.",
    "The native starter transcript has paired enqueue and delivery records. The format reader skips rows above 1 MiB for ordinary consumers, and its current callback treats them as malformed. The host CLI’s resume option preserves session identity unless a new one is requested."
  ],
  "rejected": [
    {
      "option": "Use a fixed size threshold or a matching text digest as the sole evidence of an unreadable interval",
      "reason": "A valid large tool result and a mixed-content prior prompt are supported inputs. Either shortcut can hide a readable interval."
    }
  ],
  "reopenWhen": "A new supported host shape or a kept reproduction contradicts the interval judgment.",
  "roundFindings": [
    {
      "id": "large-json",
      "finders": [
        "criteria",
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "prompt-boundary",
      "finders": [
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "partial-tail",
      "finders": [
        "criteria"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "episode-timing",
      "finders": [
        "criteria",
        "design"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "session-resume",
      "finders": [
        "criteria",
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "callback-units",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "one-observation",
      "finders": [
        "design",
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "unknown-enqueue",
      "finders": [
        "design",
        "combined"
      ],
      "class": "none",
      "disposition": "recorded"
    },
    {
      "id": "future-exception",
      "finders": [
        "design"
      ],
      "class": "none",
      "disposition": "recorded"
    },
    {
      "id": "fixture-structure",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "notification-copy",
      "finders": [
        "design",
        "consistency",
        "combined"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "stop-writer",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "case-estimate",
      "finders": [
        "consistency"
      ],
      "class": "none",
      "disposition": "recorded"
    },
    {
      "id": "handoff-sequence",
      "finders": [
        "consistency"
      ],
      "class": "none",
      "disposition": "recorded"
    }
  ]
}
```

- Criteria F1, design F2, combined F1. A host image or tool result can be valid JSON above the ordinary row-retention limit. Withholding the line from a readable interval is closed. Validate the large record when the interval needs it and retain only its observation.
- Design F1, combined F2. Native mixed content or transformed prompt text can differ from the hook input. Guessing an occurrence can both withhold a valid line and clear an interrupt incorrectly. Keep a byte position on the private prompt row and support earlier journals.
- Criteria F2. A host write can stop before its terminating newline. Test valid and malformed tails and an oversized malformed row.
- Criteria F3 and design F10. The recorder, native queue and hook are separate clocks. Record the host queue removal and context attachment alongside the hook observation. These show the order of the recorded boundaries.
- Criteria F4, design F7, combined F4. The host can resume the same session ID. A fresh start or explicit resume opens a new turn even if the prior process missed Stop. Distinguish a fresh start from compaction using the session hook’s start source.
- Design F3. Name the parsed-journal row count and the transcript byte position at their callback boundaries. The implementation already compares each in its own units.
- Design F4, combined F7. The native host can append between the context and journaling reads. Different observations could give one message inconsistent source and context. Both should use the same prompt snapshot.
- Design F5, combined F5. The native record without a command mode establishes enqueueing but leaves authorship unattributed under the existing route contract. The order requires an operator message. Missing authorship on this explicit enqueue warrants silence. A plain pre-flush host prompt uses its ordinary prompt-hook source.
- Design F6. No present writer or reproduced exception was named. Keep optional transcript failures local to the observation.
- Design F8. Put exceptional setup beside the named case to make the expanded matrix readable. Keep the assertion’s protocol wording independent so a producer edit cannot change its own oracle.
- Design F9, consistency F1, combined F6. The release draft could suggest a change to notification handling. State directly that the line is for an operator follow-up.
- Combined F3. The kit can record a mid-turn prune with an event labeled Stop. Treat a finish, an actual hook outcome, or a recorded stopped dispatch as an observed Stop. Exclude the standalone prune row.
- Consistency F2. The cost was an estimate. The order itself names twelve required controls. The handoff accounts for the additional reproduced boundaries.
- Consistency F3. The complete and document rows and handoff belong after the ladder. Include them at the designated lifecycle point.

## WO-335-D006

```json
{
  "id": "WO-335-D006",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Retain the preceding hook’s byte position and file identity on its private prompt row. Read the transcript once for the current hook’s source, the interval and its ordinary context. Inspect large JSON records in the interval individually and pass only the bounded ordinary rows to existing context readers.",
  "evidence": [
    "Thirty emitted-hook cases each passed under node scripts/harness.mjs bounded with its own ^preceding prompt NN selector. Cases 01–12 retain the acceptance controls. Cases 13–18 cover repeated input, native enqueue and delivery, host authorship and an omitted path.",
    "Cases 19–23 distinguish a large valid tool result, large invalid JSON, a large user interrupt, a torn final row and complete JSON at EOF. Cases 24–26 distinguish a native mixed or transformed submission from later interruption and exercise installed journals without a cursor. Cases 27–30 exercise native resume and compact, the kit’s actual completion-prune writer and a nonregular transcript.",
    "On a pre-flush prompt the hook records the observed file extent. Where the native submission is already present, it records that submission’s byte position. Earlier journals can identify a preceding submission by its recorded digest and order across a damaged interval. When that identification fails, the context omits the line.",
    "The native session start source distinguishes startup, resume and clear from compaction. A completed-phase prune wrote its own Stop-labeled metadata without running the host Stop hook. The tests exercised both paths.",
    "The release draft now identifies an operator follow-up directly. The starter record includes the native timestamps for queue entry, queued attachment, hook context and queue removal."
  ],
  "rejected": [
    {
      "option": "Treat every record above the ordinary retention limit as an unreadable interval",
      "reason": "A real tool result or media attachment can be valid JSON above that limit. Reading its exact extent a record at a time distinguishes it from damage without retaining its body in the message array."
    },
    {
      "option": "Persist the submitted words or an attachment in the journal",
      "reason": "The file identity and byte position mark the hook boundary while the established digest supports earlier installed journals. The receipt needs no message, attachment or transcript path."
    }
  ],
  "reopenWhen": "A native recorded interval or a supported earlier journal produces a different context under these cases, or native evidence establishes delivery before a queued follow-up’s hook row."
}
```

## WO-335-D007

```json
{
  "id": "WO-335-D007",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Repair the repeated-text counterexample from the recheck and add an oracle that consumes a cursor from a prewritten native queue. Record the remaining six distinct considerations at handoff.",
  "evidence": [
    "The four round-two reports independently rechecked their own round-one report and read the whole change from 9a61d7b08 to b6670bf18269962616299af9cc03f21bd3a9d9b6. Criteria returned three findings, design four, consistency one and combined four. Eight issues were distinct. The recorded round-one scope decisions for missing authorship and a hypothetical exception stand.",
    "Criteria F1 and combined F2. A torn earlier prompt receipt can make an ordinal derived from the journal select stale text. Emitted cases 31 and 32 reproduced the closed failure on that reviewed tree, each with 0 !== 1. The control with an interrupt between an enqueue and its delivery, case 33, passed there. A closed failure on the kit’s own append and a native repeated prompt fails criterion 1.",
    "Criteria F2 and combined F1. The second prompt in the live episode had a queued-command attachment. A subsequent fixture prompt now consumes a cursor established from a prewritten queue. This adds the oracle the counterexample needs.",
    "The receipt now selects the latest unmatched native submission. Where the host has yet to corroborate it, the receipt also remembers the observed extent. A distinct later submission can resolve a stale match across the earlier interruption. When the incoming words also repeat, one possible submission is reserved for them. An intact older journal still supplies the occurrence number. Earlier torn rows and a different incoming digest can identify the later repetition. Seven additional cases cover both journal versions and a pending native enqueue. All 37 cases passed individually on the repair.",
    "Criteria F3. No writer or captured host turn established the proposed end on an API failure without Stop, a session start or a transcript interrupt. The context states the journal observation. Reopen on an actual host boundary with its transcript and journal.",
    "Design F1 and combined F4. The optional prompt receipt crosses the hook evaluator. Early exits use ordinary journaling and the earlier-journal path. The reviewers found no incorrect context from the shape of that interface.",
    "Design F2. Reading a session without a usable cursor can inspect large earlier records. Cases 19–26 show the difference between a valid record, an interrupt and damage, including the older journal. No measured performance regression or admission failure was supplied.",
    "Design F3. The recorded-end predicate recognizes the kit’s finish, hook outcome and stopped-dispatch writers. Changing its name or adding a comment would have no effect on the observed inputs. Case 29 distinguishes the standalone completion prune.",
    "Design F4 and consistency F1. The release draft names the line and its clock as required. The execution guide includes the fresh-start case. The optional cursor fields and the clear source have no separate release-note sentence or clear-specific fixture.",
    "Combined F3. A stopped Codex lifecycle command also writes dispatchStopped. The installed Codex continuation adapter has its own UserPromptSubmit handler and does not call the Claude session hook that supplies this observation. Reopen if an installed prompt path feeds a Codex command stop into this interval check."
  ],
  "rejected": [
    {
      "option": "Always use the file extent for an already-visible current submission",
      "reason": "The host can enqueue a message, record an interrupt and then deliver the same queued bytes. Case 33 requires the interruption inside that interval to remain visible."
    },
    {
      "option": "Trust the ordinal of repeated text in a damaged journal",
      "reason": "Cases 31 and 32 reproduce the wrong boundary with an actual emitted-hook prompt row cut short. Their later operator message qualifies for the observation."
    }
  ],
  "reopenWhen": "A recorded native input or a fixture for a kit writer demonstrates a remaining false observation, or a host establishes one of the currently unobserved boundaries above."
}
```

## WO-335-D008

```json
{
  "id": "WO-335-D008",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Set the boundary once at the preceding hook. Use the native submission’s delivery state and the kit’s companion prompt-hook outcomes to recognize when an old receipt could account for the matching text. Remove the later adjustment of that stored boundary.",
  "evidence": [
    "The final combined worker examined the delta from b6670bf18269962616299af9cc03f21bd3a9d9b6 to ce55c69f04aed8a66e8d61b3bcd91d0e6a63d44e with the criteria and combined recheck reports. It returned three findings. The executor judged the remaining delta after this last round.",
    "F2. On the reviewed tree, case 38 failed with 0 !== 1. A torn earlier receipt, a second submission of the same words and a third identical pre-flush prompt are all supported inputs. Reserving one native match for the incoming words incorrectly retained an older interruption. The kit’s own session-hook outcome survives the torn typed row, and a fully delivered old submission can account for that missing receipt.",
    "F1. Case 39 failed with 1 !== 0. This diagnostic compound input delivers one enqueue through both an attachment and a user row. The live starter established each delivery form separately. No captured host episode establishes this compound form. Retaining the preceding hook’s boundary also prevents the synthetic double delivery from moving it past an interrupt.",
    "F3. The review identified the later boundary adjustment and the older-journal ordinal choice as a maintenance cost. The repair removes the later adjustment. The remaining older-journal fallback preserves compatibility. No separate failure on the named input was demonstrated for the sentinel or the naming.",
    "Case 40 distinguishes a demonstrably new direct submission from a stale one when the journal is damaged and another interrupt follows. Cases 01–40 each passed separately on the final emitted hook. Cases 38 and 39 also passed after their observed failures on the last reviewed tree."
  ],
  "rejected": [
    {
      "option": "Move a saved boundary forward when a later matching delivery appears",
      "reason": "A later hook can see the preceding input again or another input with the same words. Cases 38 and 39 show the resulting errors in both directions."
    },
    {
      "option": "Treat any closed, previously delivered match as the current prompt after an interruption",
      "reason": "The surviving kit outcome witnesses an earlier prompt even when its typed row was cut short. A genuinely additional submission still preserves the interrupt that follows it, as case 40 demonstrates."
    }
  ],
  "reopenWhen": "A native capture or a faithful kit-writer fixture contradicts the fixed boundary, or a captured host delivers one enqueue through both forms under a different ordering."
}
```

## WO-335-D009

```json
{
  "id": "WO-335-D009",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Keep the measured integration-case limit and run the complete review selection again with keep-going after the same fixture passed alone.",
  "evidence": [
    "The complete review run at code identity 8e6a716bfc38e4ef1f0edfc7b3903af5c6315b184799024a5eeac8f4ad4f31d8 recorded exit 1 at 2026-12-01T17:26:50.753Z. Harness fixtures passed. The worktree-integration suite executed 51 cases. Fifty passed and the WO-086 regular-file collision continuation case failed its after-hook wall-clock assertion. The functional assertions had returned.",
    "The emitted gate row lists no concurrent task at the suite start and no excluded read. The retained failure names the timing bound. The runner then skipped remaining tasks. A separate bounded invocation of the exact test name passed the unchanged assertion. No changed integration source or functional discrepancy was identified."
  ],
  "measurements": {
    "caseBaselineMs": 5900,
    "caseCeilingMs": 11800,
    "gateCaseMs": 13556.4445,
    "standaloneCaseBodyMs": 9721.350083,
    "standaloneBoundedCommandMs": 10440
  },
  "rejected": [
    {
      "option": "Relax the fixture’s timing limit after one overrun",
      "reason": "The existing fixture met the same limit in its named reproduction. The retry must establish the complete repository outcome at the same product identity."
    }
  ],
  "reopenWhen": "The fresh complete run reproduces the timing failure or identifies another failing suite."
}
```

## WO-335-D010

```json
{
  "id": "WO-335-D010",
  "date": "2026-12-01",
  "dispatch": "resume: verify",
  "decision": "Record a follow-up without failing VER-001 for one input: a queued message removed after an interrupt, with the same words then sent again. The cursor saved for the resent prompt points at the stale enqueue before the interrupt, so the next follow-up in that prompt's turn gets no line. The implementation is left unchanged.",
  "evidence": [
    "docs/evidence/WO-335/verification-001-probes.md, case V8: an enqueue, an interrupt, a queue-operation remove of that entry and the same words submitted again. The resent message correctly gets no line. The follow-up then also gets none (0 !== 1), because precedingPromptObservation counts the earlier enqueue as a native submission still awaiting delivery. It reads no remove row, and it stores that enqueue's position as the resent prompt's cursor.",
    "The same probe record: in this project's 28 Claude Code transcripts with an interrupt marker, each of the seven interrupts preceded by queue entries had every entry dequeued or removed before the interrupt. No transcript shows a message still queued when its turn was interrupted, so V8's sequence is constructed and not observed.",
    "The failure is silence, which the Design keeps for whatever the reader cannot place. It never adds the line."
  ],
  "rejected": [
    {
      "option": "Fail VER-001 on criterion 1 row 1",
      "reason": "A blocking finding needs the supported input that reproduces it. V8's host rows are the verifier's construction, so product 07 §Verification review and attack routes it as a follow-up."
    },
    {
      "option": "Treat every remove row as the end of a submission",
      "reason": "Claude Code 2.1.333 writes the remove for an ordinary queued delivery right after the prompt hook, before the queued-command attachment (the verifier session's own task notification). A rule keyed on remove has to separate that delivery from a cancelled entry, and no recorded host transcript shows a cancelled one."
    }
  ],
  "followup": "When a recorded host transcript shows a queued message cancelled before delivery, use its rows as the input of case V8 in docs/evidence/WO-335/verification-001-probes.md. Make WO-335's prompt hook leave an enqueue that the host closed without delivering out of the current prompt's native submissions, so the resent prompt's cursor is the hook's file extent. Keep V8 as the regression case, with cases 33 and 34 passing unchanged.",
  "reopenWhen": "A recorded Claude Code session shows a message still queued when its turn is interrupted, or a follow-up observed without the line while the preceding prompt's turn had recorded no Stop and no interrupt after its own submission."
}
```

## WO-335-D011

```json
{
  "id": "WO-335-D011",
  "date": "2026-12-01",
  "dispatch": "resume: verify",
  "decision": "Record a design follow-up. Where the preceding prompt's interval starts now rests on layered heuristics: the journal's occurrence count of a prompt's words, a count of possibly missing receipts, first-in-first-out pairing of enqueues with deliveries, and an ordinal fallback for journals written before the cursor. A simpler rule holds criterion 1. The implementation is left unchanged.",
  "evidence": [
    "docs/evidence/WO-335/verification-001-probes.md, the extent-only rule: always save the hook's file extent as the cursor, and give no line when the preceding prompt has no saved cursor. Under that rule all twelve criterion rows pass, and so do V1 to V9, including V8, and 22 of the executor's 28 further cases (13 to 40). Cases 25 and 36 fail, expecting the line from a legacy journal. Cases 33, 34, 39 and 40 fail, expecting no line after a queued message delivered across an interrupt.",
    "Those six cases encode two choices criterion 1 does not make. One is whether a journal row written before the cursor existed gives the line. The other is whether an interrupt that falls between a queued message's enqueue and its hook ends that message's interval.",
    "The round-3 combined review's F3 recorded the same maintenance cost. WO-335-D008 removed the later adjustment of a saved boundary and kept the ordinal fallback for compatibility."
  ],
  "rejected": [
    {
      "option": "Return the order to repair for a simpler rule",
      "reason": "Maintainability alone is a follow-up (product 07 §Verification review and attack), and the current rule meets criterion 1 on every supported input the verifier could reproduce."
    }
  ],
  "followup": "A planning pass decides two things for WO-335's prompt line: whether a journal row written before the transcript cursor existed gives the line, and whether an interrupt between a queued message's enqueue and its hook ends that message's interval. The prompt hook then anchors each interval at one recorded boundary, the hook's file extent or the submission it observed, and treats a preceding prompt without that boundary as an interval it cannot read. Remove the occurrence and ordinal heuristics, and keep the cases that hold the decided choices.",
  "reopenWhen": "A repair touches the cursor or the interval logic in precedingPromptObservation, or a planning pass takes up either choice."
}
```

## WO-335-D012

```json
{
  "id": "WO-335-D012",
  "date": "2026-12-01",
  "dispatch": "resume: final review",
  "decision": "Pass the final review at code identity 8e6a716bfc38e4ef1f0edfc7b3903af5c6315b184799024a5eeac8f4ad4f31d8 on base 9a61d7b08186, which is the base VER-001 judged and the integrated one: integration took in nothing. Repair two documents in review, as edits that leave the code identity as it was. The execution guide's new passage names the journal and the transcript where it said the interval, and its decision link takes the Core evidence title. The release notes are rewritten. VER-001's two follow-ups stay boarded as filed.",
  "evidence": [
    "npm run worktree -- integrate WO-335 fetched origin/main and printed that integration took in nothing. main, origin/main and the branch's merge base are 9a61d7b081860182fe9ff71fbbb17e03fdfe577b.",
    "The passing complete review row is npm test under the review selection at that code identity: 45 required suites, none unrun or stale, recorded 2026-12-01T18:02:56.847Z. The briefing printed after this review's last document edit says the row stands at the current code identity.",
    "docs/evidence/WO-335/final-review-001-probes.md: the twelve criterion cases passed on the integrated tree. R3 gives the line where the hook journaled the removed queue entry, and R4, the verifier's V8, still fails with 0 !== 1. The journal of the session the 2026-11-23 pass read holds one prompt row for its queued message and no Stop row before that message's delivery.",
    "docs/product/07-execution-guide.md, Discipline: the passage's decision link carried no title, while the eleven links into core evidence that the guide gained from WO-294 to this order's base all carry Core evidence. scripts/launchpad.mjs, kitDocumentBytes, sends a carried guide's link to the export's upstream pointers only where it has that title, and KIT_FILES.documents lists the execution guide among the carried guides. Elsewhere the export carries the link as written, to a decisions file an instance does not hold.",
    "The executor's release notes said a session can see whether its journal lacked a Stop, and that existing session journals supply the required metadata. The hook gives the line under one condition and is silent in every other case, so its absence says nothing. A prompt row written before the update holds no transcript position: precedingPromptObservation then places the preceding prompt by the row's digest, and gives no line where it cannot."
  ],
  "rejected": [
    {
      "option": "Return the order to repair for V8 or for the interval heuristics",
      "reason": "V8's host rows are constructed, and R3 shows the same words give the line where the hook journaled the queued message when it was sent, as the journal of 2026-11-23 shows that host doing. The heuristics hold criterion 1 on every supported input reproduced, and maintainability alone is a follow-up (product 07 §Verification review and attack)."
    },
    {
      "option": "Leave the untitled link and note it on the register row for carried links",
      "reason": "The passage is this order's own write-back, the title is the treatment its neighbours carry, and a document edit owes the document gate alone."
    },
    {
      "option": "Record R1 and R2 of the probes as findings",
      "reason": "They show the Design's own rule, that a Stop names no prompt. No host record read for this review shows either sequence, and the 2026-11-23 journal shows a queued message delivered with no Stop before it."
    }
  ],
  "reopenWhen": "The code identity changes before the merge, the document gate refuses the candidate tree, or the host declines this review's publish."
}
```
