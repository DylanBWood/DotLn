# WO-345 decisions

## WO-345-D001 — Run the controls at the activation base

```json
{
  "id": "WO-345-D001",
  "date": "2026-12-21",
  "dispatch": "resume: next",
  "decision": "Build on activation base 8bcfe62c37d6a1798d53acbd7ae8453e5e453654, where every control of the order's first step shows the failure the order names.",
  "because": "Rows 1 and 2 of criterion 1 read 0 min idle there, and the lifecycle phrase sent after a recorded stop is refused with no acceptance in the log.",
  "evidence": [
    "git rev-parse HEAD main and git merge-base main HEAD printed 8bcfe62c37d6a1798d53acbd7ae8453e5e453654 three times before the first source edit.",
    "base-controls.txt: criterion 1's rows 1 and 2 are unmet at the base and rows 3 to 8 hold.",
    "base-controls.txt: criterion 2's row 1 exits 1 at the base, both through the installed prompt hook and as typed.",
    "base-controls.txt: the hook journals the phrase 7 ms after the stop that its own run of the command recorded."
  ],
  "rejected": [
    {
      "option": "Compose the phrase's journal row by hand for criterion 2's control",
      "reason": "A composed row would have hidden the order in which the hook writes, which the continuation depends on."
    }
  ],
  "reopenWhen": "A control no longer shows its stated result at this commit."
}
```

## WO-345-D002 — A gap is idle whatever row begins it

```json
{
  "id": "WO-345-D002",
  "date": "2026-12-21",
  "dispatch": "resume: next",
  "decision": "idleTime reads a gap as idle when it is longer than the interval, no tool call is open across it and its session shows a call. WO-345-D009 to D011 say when a call with no end row is open.",
  "because": "The row that begins a wait says nothing of work, and the two shapes of waiting the order names begin at a helper's end and at a call's end.",
  "evidence": [
    "real-journals.txt: on the two dispatches the order names, worked time falls from 10 h 37 min to 3 h 37 min and from 20 h 42 min to 4 h 31 min.",
    "real-journals.txt: every gap that moved in WO-299's session begins at a SubagentStop row after a turn's end. None is a gap between two calls.",
    "scripts/test-dispatch-bound.mjs: criterion 1's 8 rows, 23 cases of a call with no end row and one of a wait that no row ends yet.",
    "Of 70,906 calls kept on this machine 48 have no end row and no recorded refusal. 45 of those stood in a turn that went on to later calls.",
    "planted-faults.txt: rows 1 and 2 fail on the base's code, and rows 3 to 8 each fail under the fault the order names."
  ],
  "rejected": [
    {
      "option": "Read every call without an end row as open until its turn ends",
      "reason": "A turn can run for hours after a call the host refused, and a pause at a usage limit inside that turn would read as worked again."
    },
    {
      "option": "Read a call without an end row as never open, or as open only while nothing follows its start",
      "reason": "Main reads a running call as worked. The second form was built first and failed in round 1, once a helper's or worker's row fell inside the call (WO-345-D008)."
    }
  ],
  "reopenWhen": "A dispatch is recorded running past its bound unnoticed because a model request of more than ten minutes was read as idle."
}
```

## WO-345-D003 — The hook journals the phrase before the command it asks for

```json
{
  "id": "WO-345-D003",
  "date": "2026-12-21",
  "dispatch": "resume: next",
  "decision": "Claude's prompt hook journals the lifecycle phrase before it runs the phrase's command, and gives it the session's id. Codex's hook names the phrase on the marker of a thread with no order yet.",
  "because": "The command looks for the phrase in the journal, and the base's hook wrote it after the command had run: the operator's phrase was refused, and the session's own second run would have gone through.",
  "evidence": [
    "base-controls.txt: at the base the phrase's row is 7 ms later than the stop that its own refusal recorded.",
    "This session's own dispatch: the hook's briefing carried no effort line, so the variables a session's shell has are not all in a hook's environment.",
    "Of 138 Codex journals with a prompt marker here, 129 hold the phrase only after the command, about 30 s later. A Codex phase starts in a fresh thread, where only the marker is in time.",
    "recordDispatch in packages/skeleton/src/harness-host.ts: the row holds the phrase, its source and the message's digest. The message's own row follows the command and names that moment.",
    "scripts/test-dispatch-bound.mjs drives the installed hooks of both hosts. planted-faults.txt: each of 4 faults in the order of the rows, the session's id and the marker fails its case."
  ],
  "rejected": [
    {
      "option": "Move the message's own row ahead of the command",
      "reason": "Its order, role and phase come from the dispatch's result, and the counts of the operator's messages read them."
    },
    {
      "option": "Hand the phrase to the command in its environment",
      "reason": "The order asks for a row in the journal, and an acceptance has to name evidence that can be read later."
    },
    {
      "option": "Count the row a Codex dispatch command writes for itself, before the bound is judged",
      "reason": "The session's own second run would write one too, so every refused session could continue itself."
    }
  ],
  "reopenWhen": "A Codex session whose project hook does not run is recorded stopped at the bound and sent its phrase: it is refused, and records the operator's words with accept-overrun."
}
```

## WO-345-D004 — Each phase's own command continues it, and status offers that command while the stop waits

```json
{
  "id": "WO-345-D004",
  "date": "2026-12-21",
  "dispatch": "resume: next",
  "decision": "The phrase continues a repair, a verification and a review as it does an implementation. While a stop waits, status lists the phase's command, which records the acceptance and gives the briefing.",
  "because": "A repair under way is in phase repairing, where the base refuses resume fix and its hook only repeats the briefing. The next gate would stop at the bound a second time.",
  "evidence": [
    "Criterion 2's row 7 asks for a repairing phase, and the kit's own commands reach no state where a repair's session is on record and the control phase is still needs-fix.",
    "The stop prints the same words in every phase of an order, so the phrase has to work in each. A planning dispatch has no such command and is offered only the conversation.",
    "scripts/test-dispatch-bound.mjs, criterion 2 row 7: three cases, for fix as typed and for verify and final review through the installed hook.",
    "The command appends no second request, and outside a waiting stop it is refused in the words it had."
  ],
  "rejected": [
    {
      "option": "next and fix alone, with the phrase left out of the stop's words in a verification and a review",
      "reason": "It leaves those two roles to be refused, to diagnose and to choose a ceiling, which the order's objective ends."
    },
    {
      "option": "Record the acceptance in resume briefing",
      "reason": "That command is promised read-only to every session and to the live gate's guards."
    }
  ],
  "reopenWhen": "The operator limits the phrase to an implementation and a repair."
}
```

## WO-345-D005 — The stop's words, and the expectations that moved with them

```json
{
  "id": "WO-345-D005",
  "date": "2026-12-21",
  "dispatch": "resume: next",
  "decision": "Every refusal at the bound opens with the two ways to continue and puts analysis: last, as a pause to ask for. The drive's line and the instruction block's sentence follow it.",
  "because": "A session acts on the first thing a refusal tells it. The old text opened with diagnosis, and WO-301's session diagnosed.",
  "evidence": [
    "scripts/test-dispatch-bound.mjs and scripts/test-drive.mjs, criterion 3: the 6 rows. planted-faults.txt: they fail on the base's text, and row 3 fails with the command dropped.",
    "scripts/test-harness.mjs: the pinned digest of the whole refusal is that of the new text, read in full before it was changed. Four patterns in three suites now expect accept-overrun before analysis:.",
    "scripts/test-dispatch-bound.mjs: two older cases used a silent half-hour turn as work. The order defines that as idle, so one case now expects it and the others work through the half hour with calls."
  ],
  "rejected": [
    {
      "option": "Keep the old order and add the phrase at the end",
      "reason": "Criterion 3 asks that no analysis: stands before the phrase, and the recorded failure was a session that stopped reading there."
    }
  ],
  "reopenWhen": "A session entering on a lifecycle phrase after a recorded stop is again recorded diagnosing before it works."
}
```

## WO-345-D006 — Assign application target v1.19.0

```json
{
  "id": "WO-345-D006",
  "date": "2026-12-22",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.19.0, the next minor above the observed release baseline v1.18.1, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.18.1 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-345-the-dispatch-bound-counts-worked-time-and-the-operators-phrase-continues-a-dispatch-it-stopped.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision.",
  "releaseTarget": "v1.19.0"
}
```

## WO-345-D007 — Recorded Claude Code and Codex sessions go on from the phrase; Copilot is not recorded

```json
{
  "id": "WO-345-D007",
  "date": "2026-12-22",
  "dispatch": "resume: next",
  "decision": "The recordings stand as the evidence of what sessions do with the new text. On the second phrase Claude Code and Codex both went to the order's work, with no call spent on the bound.",
  "because": "The order asks for one recorded session of each host, and a fixture that calls the hooks itself cannot show whether a host runs them or what a session makes of the words.",
  "evidence": [
    "recorded-sessions.txt: Claude Code's hook recorded the phrase and the session's 2 calls were both steps of the order. WO-301's session made 45 calls before it recorded an acceptance.",
    "recorded-sessions.txt: Codex ran the dispatch command 7 s into the second turn and it exited 0, with the event naming the phrase its prompt hook journaled.",
    "recorded-sessions.txt: with the project's hooks not trusted, Codex was refused twice and then recorded the operator's words itself.",
    "copilot -p exited 1 on both launches with \"Access denied by policy settings\".",
    "recorded-sessions.txt: recorded again at 09:01 UTC on the final code. Both hosts went on from the second phrase, Claude Code with 3 calls, all the order's, and Codex with its command exiting 0."
  ],
  "rejected": [
    {
      "option": "Trust the fixture for Codex in the operator's own configuration",
      "reason": "It would change the operator's settings. The run took the trust as an argument of its own."
    },
    {
      "option": "Change the Copilot policy setting",
      "reason": "It is the account's setting and the operator's to change."
    }
  ],
  "followup": "Record one Copilot CLI session stopped at a fixture bound and sent its phrase again, once the account's policy admits the CLI. Its hook is Claude's registration, proven for this by reading alone.",
  "reopenWhen": "A session entering on a lifecycle phrase after a recorded stop is again recorded diagnosing before it works."
}
```

## WO-345-D008 — Round 1 judged: seven findings fixed and four recorded

```json
{
  "id": "WO-345-D008",
  "date": "2026-12-22",
  "dispatch": "resume: next; round 1 of the paired ladder",
  "decision": "Fix the running call, the console's recorded policy, the guide's first-phrase row, the planning offer, the undeclared input, the missing Codex case and the copied table. Record the other four.",
  "because": "Three readers found on their own that a call still running read as a pause once any row fell inside it. Main reads it as worked, and a bound read during the call would let a gate start too late.",
  "evidence": [
    "running-call: open, written by the hooks at every call. A row inside an open call gave 28 to 29 min idle of a 30 min call, and 0 at the base.",
    "console-maturity: 2 of 35 cases of packages/console/dist/test/board.test.js failed. The compiler's version is in the policy hash its recorded input names, and no command refreshes that input.",
    "guide-first-phrase and planning-offer: each told a reader of a refusal or an offer that does not come, and each cost one sentence.",
    "later-stop-voids-phrase: closed. A session must be refused between the phrase and its command, and by the order's rule a phrase recorded before the stop continues nothing.",
    "Recorded with no code: status-offers-command carries the phrase through the hook's own checks, error-prefix holds as at the base, and the order weighed role-text and declined it."
  ],
  "roundFindings": [
    {
      "id": "running-call",
      "finders": [
        "criteria",
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "console-maturity",
      "finders": [
        "consistency",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "guide-first-phrase",
      "finders": [
        "design"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "planning-offer",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "undeclared-control",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "bound-codex-thread",
      "finders": [
        "criteria"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "copied-tables",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "status-offers-command",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "later-stop-voids-phrase",
      "finders": [
        "combined"
      ],
      "class": "none",
      "disposition": "recorded"
    },
    {
      "id": "error-prefix",
      "finders": [
        "criteria"
      ],
      "class": "none",
      "disposition": "recorded"
    },
    {
      "id": "role-text",
      "finders": [
        "consistency"
      ],
      "class": "none",
      "disposition": "recorded"
    }
  ],
  "rejected": [
    {
      "option": "Judge a phrase against each stop before it, so that a later refusal leaves it standing",
      "reason": "A phrase that went on within the bound records nothing, so an old one could then answer a stop the operator has not been told of."
    }
  ],
  "reopenWhen": "A session is recorded refused at a probe between the operator's phrase and the dispatch command."
}
```

## WO-345-D009 — Round 2 judged: a running call ends only by its own session's rows

```json
{
  "id": "WO-345-D009",
  "date": "2026-12-22",
  "dispatch": "resume: next; round 2 of the paired ladder",
  "decision": "No other session's start ends a call. A call with no end row is over by its refusal, its own session starting anew and, in the session's own thread, its turn's end or its next step.",
  "because": "Three readers found that a compaction writes the start row too, that a second session can start while a call runs, and that the rule reached back to earlier gaps. Main reads all three as worked.",
  "evidence": [
    "Round 1's fixes held for all four readers.",
    "Kept journals hold 74 rows of a real session start and 456 without that mark, 211 of them in the middle of a session.",
    "The meter now matches main on the three shapes: scripts/test-dispatch-bound.mjs holds a case for each, and planted-faults.txt shows each failing under its fault.",
    "real-journals.txt was read again with this rule. The two dispatches read as they did.",
    "Recorded, as on main: a call that died with its session or worker keeps later waits worked (32 of 377 sessions end at a call's start row), and a call running at a turn's end counts once it ends."
  ],
  "rejected": [
    {
      "option": "Let another session's real start end a call whose session has been silent since",
      "reason": "No row tells a killed session from one that works beside the other. Main reads both as worked, and the order lists two sessions of one phase."
    },
    {
      "option": "End a worker's call at the turn's end or at the next helper's end",
      "reason": "A worker outlives the turn that launched it, and no row says which worker ended. One of 1,121 worker calls on record has neither an end row nor a refusal."
    }
  ],
  "followup": "Let runningCalls in scripts/lib/dispatch-bound.mjs close a call that died with its session or with a worker cancelled in it: journal the host's session end and a worker's cancellation.",
  "reopenWhen": "A phase is recorded stopped at its bound for a wait that followed a killed session or a stopped worker."
}
```

## WO-345-D010 — Round 3 judged: a call with no end row counts until a row shows that it is over

```json
{
  "id": "WO-345-D010",
  "date": "2026-12-22",
  "dispatch": "resume: next; round 3 of the paired ladder, its last",
  "decision": "A call with no end row counts from its start to the first row that shows it is over. Until now such a row took the whole call out of the reading. A refused call still counts for nothing.",
  "because": "The reader showed a call that the operator interrupts. The host writes no end row for it, so 41 min of its run read as idle once the turn went on. Main reads them as worked, as criterion 1 asks.",
  "evidence": [
    "F1, blocking, and F2, the guide's sentence, are fixed. The prompt and tool hooks write F1's rows, and the failure is an open one: a dispatch past its bound goes on.",
    "F3 and F4 are recorded with no code: no source shows a host that keeps a worker alive across its session's new start, and the last row that names no call is of 2026-12-06.",
    "real-journals.txt, 569 journals: main reads 145 h 5 min idle, round 2's rule 279 h 16 min, this rule 278 h 40 min. The two rules differ in one Codex session, whose 36 min command read as idle.",
    "real-journals.txt, 48,000 generated histories: no gap with a call running reads idle unless it does on main. Round 2's rule misread 1,886 of 51,018 gaps.",
    "planted-faults.txt: round 2's rule, planted again, fails 6 cases of a call with no end row in scripts/test-dispatch-bound.mjs, and letting a message end a call fails 1."
  ],
  "rejected": [
    {
      "option": "Count the call to the next row of its thread, as the reader proposed",
      "reason": "Several hooks each write a start row for one call, up to 13 on record, and a parallel call's rows follow at once, so the run would end within a second."
    },
    {
      "option": "Count it to the thread's last row before the one that shows it over",
      "reason": "A pause right after a cancelled parallel call would read as idle, but so would an interrupted call whose message left no row. All 569 journals read alike."
    }
  ],
  "reopenWhen": "A host writes a row when a call is interrupted or cancelled, or a phase is recorded stopped at its bound for a wait that directly followed such a call."
}
```

## WO-345-D011 — A worker's rows name the worker, so its call ends by its own next step or end

```json
{
  "id": "WO-345-D011",
  "date": "2026-12-22",
  "dispatch": "resume: next; after the complete run recorded at 07:37 UTC",
  "decision": "Every journal row of a worker names it by a digest. A worker's call with no end row is over at that worker's next step or end, as the session's own is at its next step or turn's end.",
  "because": "This dispatch read no idle time after an hour's wait. A reviewer's call had no end row, so by D009 it stayed open and each later wait of the phase read as worked, which this order is there to end.",
  "evidence": [
    "This session: a 59 min wait from a SubagentStop row at 06:38 UTC read as worked, with only a reviewer's call of 05:18 open. The next, 64 min with the workers named, reads as idle.",
    "D009 weighed 1 call in 1,121. By sessions it is 1 of the 8 that mark workers' calls, and 1 of the 2 that ran a full review ladder, with about 450 such calls each.",
    "D009's other limit stays. Of 351 phases 41 were taken up by a second session, 2 held a call left open by the first, and no reading changed for it.",
    "real-journals.txt, 48,000 generated histories: no running call reads idle that main reads as worked. In one seed 1,400 of 14,775 waits read as worked, 4,080 without the names and 12,090 on main.",
    "scripts/test-dispatch-bound.mjs holds 3 cases, scripts/test-harness.mjs drives the hooks, and each of 5 planted faults fails its case. A live worker's 4 calls and its stop carried one name."
  ],
  "rejected": [
    {
      "option": "Leave it to the follow-up, since main reads the same",
      "reason": "Every executor phase runs a review ladder, so the waits this order is for would go on being counted in many of them."
    },
    {
      "option": "End a worker's call when any worker ends, with the rows as they are",
      "reason": "Another worker may still be at work, and its running call would read as idle."
    }
  ],
  "reopens": {
    "decisionId": "WO-345-D009",
    "observation": "The call that D009 recorded as rare stood open in the phase that recorded it."
  },
  "reopenWhen": "A phase is recorded stopped at its bound for a wait in which only a worker's call stood open."
}
```

## WO-345-D012 — Correct the evidence for the open call in criterion 1

```json
{
  "id": "WO-345-D012",
  "date": "2026-12-22",
  "dispatch": "resume: verify",
  "kind": "correction",
  "decision": "Use the independent control for row 3 and retain the original output with its actual result.",
  "misread": "D002 and handoff-1 say the planted fault failed row 3, but the named block shows row 3 passing and row 6 failing.",
  "meant": "Each planted fault must fail its own row after the unmodified code passes it.",
  "changed": "A scratch copy disabled both checks for a call spanning the gap and reproduced the missing failure.",
  "because": "The check for running calls still protects row 3 when the check for paired spans is disabled alone.",
  "evidence": [
    "planted-faults.txt lines 34–42 show the mismatch.",
    "VER-001-reproduction.txt records all 8 readings on the candidate, its activation base and both planted faults.",
    "Row 3 reads 0 h 0 min idle on the candidate and 0 h 40 min under the full fault."
  ],
  "rejected": [
    {
      "option": "Count the group exit as evidence for row 3",
      "reason": "Row 6 accounts for that exit by itself."
    }
  ],
  "reopenWhen": "A change to the open-call checks leaves row 3 passing when both checks are removed."
}
```

## WO-345-D013 — Return criterion 2 for the Codex prompt that names a worker

```json
{
  "id": "WO-345-D013",
  "date": "2026-12-22",
  "dispatch": "resume: verify",
  "decision": "Return F1 to this order’s repair because the Codex hook drops the lifecycle phrase when the prompt names a known worker.",
  "because": "The documented line dispatches its phrase, so an operator who sends it after a recorded stop is entitled to one continuation.",
  "evidence": [
    "Product 07 lines 6945–6949 give the example and identify the names that end a dispatch line.",
    "VER-001-reproduction.txt records the installed hook, the stop, 2 named refusals and 1 acceptance with the name removed.",
    "The emitted Codex hook uses operatorMessageClass in packages/compiler/src/harness.ts, which misses the names that harnessPromptIntent accepts."
  ],
  "rejected": [
    {
      "option": "Pass on the 15 listed rows alone",
      "reason": "The CLI and hook wrote the records on supported input, so the lost phrase meets the return rule in product 14 section 3."
    },
    {
      "option": "Treat any words after a lifecycle prefix as a continuation",
      "reason": "That would let ordinary prose continue a stopped dispatch."
    }
  ],
  "followup": "In the WO-345 repair, use the instance’s dispatch grammar for fresh and bound Codex prompts and verify the full message digest and single acceptance in VER-001 F1.",
  "reopenWhen": "The installed hook records each supported phrase before its command, the command accepts it once and unknown trailing words still count as prose."
}
```

## WO-345-D014 — One reader names the phrase for the dispatch and for every journal

```json
{
  "id": "WO-345-D014",
  "date": "2026-12-22",
  "dispatch": "resume: fix",
  "decision": "`operatorMessageClass` takes a lifecycle phrase from `harnessPromptIntent`, the dispatch's own reader, and every prompt hook gives it the instance's worker and model names.",
  "because": "The journal had a pattern of its own for the phrase. It knew no worker name, so Codex lost the line VER-001 sent, and Claude lost it while `analysis:` was on.",
  "evidence": [
    "repair-1.txt: on the code VER-001 judged, a phrase that names workers is refused in a fresh Codex thread, the thread that stopped, a verification under way and a paused session of each host.",
    "scripts/test-dispatch-bound.mjs, 5 cases: each refuses a line that goes on in other words, then continues once by the phrase, and the event holds the digest of the whole message.",
    "repair-1.txt: 9 planted faults each fail the cases that aim at them, and the clean copy passes all 9 cases.",
    "repair-1.txt: Codex CLI 0.179.0 ran the installed hook on 8 prompts. The 3 named phrases after a stop recorded 1 acceptance each, and both lines of prose were refused.",
    "packages/compiler/test/harness.test.ts and scripts/test-harness.mjs: Codex's emitted hook holds an instance's own names, and a program with none emits none."
  ],
  "rejected": [
    {
      "option": "Add the names to the journal's own pattern",
      "reason": "Two patterns for one line let this fault in, and the next change to one would miss the other."
    },
    {
      "option": "Count any line that opens with the phrase",
      "reason": "The dispatch reads `resume: next astra later` as prose, and ordinary words would then continue a stopped dispatch."
    }
  ],
  "reopenWhen": "A hook journals a line without the phrase that the dispatch takes from it, or names a phrase on a line that dispatches none."
}
```

## WO-345-D015 — Codex's hook journals a prompt typed under a recovery control

```json
{
  "id": "WO-345-D015",
  "date": "2026-12-22",
  "dispatch": "resume: fix",
  "decision": "While `analysis:` or `operator override:` is open, Codex's prompt hook journals the message, as Claude's does, and gives the control's answer. It keeps no text and reserves no writer.",
  "because": "The stop offers `analysis:` as a pause. A phrase sent during it left no row in Codex, so the command refused it, where Claude went on from the bare phrase.",
  "evidence": [
    "repair-1.txt: after a stop and `analysis:`, the code VER-001 judged continued Claude on `resume: next` alone. It refused Codex on every phrase, with nothing journaled.",
    "repair-1.txt: in one paused thread Codex CLI 0.179.0 journaled `analysis:`, a line of prose and a named phrase, and the command accepted the phrase alone.",
    "scripts/test-codex-continuation.mjs: under a control the hook writes the row, keeps no text, reserves no writer and still answers where the directory does not exist.",
    "WO-344-D044 holds the same for Claude: under a control the hooks journal and judge nothing."
  ],
  "rejected": [
    {
      "option": "Tell the operator to send `analysis: off` first",
      "reason": "One host would refuse the phrase that the other accepts, and the operator would spend a message on it."
    },
    {
      "option": "Keep the message's text for a compaction too",
      "reason": "A restored `operator override:` would read as a standing instruction after the operator had closed it."
    }
  ],
  "followup": "Journal a lifecycle phrase in a session started inside a target's worktree, whose prompt hook records only the recovery controls. Until then that session records the operator's words.",
  "reopenWhen": "A control's answer is lost or late because the hook journals first."
}
```

## WO-345-D016 — The repair's review judged: one sentence corrected and one note recorded

```json
{
  "id": "WO-345-D016",
  "date": "2026-12-22",
  "dispatch": "resume: fix; the repair's one combined review",
  "decision": "The review's two notes end the repair's review. Product 07 now names the sessions whose phrase a hook journals under a control, and the names the embedded reader relies on stay as they are.",
  "because": "Neither note names an unmet criterion or a behavior `main` had. The first was a sentence of this repair that said more than the hooks do.",
  "evidence": [
    "F1, open: a reader in a session started inside a target's worktree would have expected its phrase to be journaled. One sentence cost less than the note.",
    "F2, closed, and no writer produces it: the emitted Codex hook declares its two readers by the names the classifier calls, and keeps a second list of the five phrases.",
    "repair-1.txt: with F2's reader undeclared 4 cases of the installed hook fail, and with one phrase missing from the second list 3 cases fail.",
    "The reviewer ran 2 probes of its own, under `operator override:` and on a fenced line in capitals. Both continued once, with the digest of the whole message."
  ],
  "roundFindings": [
    {
      "id": "control-sentence",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "implicit-names",
      "finders": [
        "combined"
      ],
      "class": "improvement",
      "disposition": "recorded"
    }
  ],
  "rejected": [
    {
      "option": "Pass both readers to the classifier as arguments again",
      "reason": "The stale-main recovery already embeds the same reader by name, and a second way to embed it is one more thing to keep alike."
    }
  ],
  "reopenWhen": "The emitted Codex hook fails to find one of its readers, or the two lists of phrases differ."
}
```

## WO-345-D017 — FINAL-001 passes, and the actor of a phrase's acceptance is a follow-up

```json
{
  "id": "WO-345-D017",
  "date": "2026-12-22",
  "dispatch": "resume: final review",
  "decision": "FINAL-001 passes the order, and a phrase's acceptance that attests a Claude readback for a Codex thread whose environment holds CLAUDE_EFFORT is boarded as a follow-up.",
  "because": "No criterion names the acceptance's actor, main recorded no such event and the environment is the reviewer's composition, so product 14 section 3 makes it a follow-up.",
  "evidence": [
    "FINAL-001-probes.txt, part 5: a Codex thread's acceptance holds effort unknown and source unobserved, and effort high with source claude-session-readback once CLAUDE_EFFORT=high is set.",
    "completionActor in scripts/resume.mjs refuses claude-session-readback for any harness but claude-code, and recordContinuation there reads CLAUDE_EFFORT without asking which host runs it.",
    "workerEnvironment in scripts/lib/drive-session.mjs removes CLAUDE_EFFORT from a session the kit starts, so no kit command was seen to produce the pairing.",
    "FINAL-001-probes.txt, parts 2 and 3: the reviewer's own runs pass 32 cases of the bound's suite, 1 of the drive's and the kept case of VER-001 F1.",
    "npm run worktree -- integrate WO-345 took in nothing: origin/main is the activation base 8bcfe62c3, and no v1.19.0 tag exists on origin."
  ],
  "rejected": [
    {
      "option": "Fix the actor in this review, with one case",
      "reason": "It changes the code identity after two verifications and costs a complete run of 1 h 6 min, and no verifier would read the fix."
    },
    {
      "option": "Leave it as a sentence of the report",
      "reason": "A defect met and not fixed is recorded with a named follow-up, so that a planning pass weighs it."
    }
  ],
  "followup": "In recordContinuation, take effort and the source claude-session-readback from CLAUDE_EFFORT only where sessionHarness is claude-code, with a case for a Codex thread that holds the variable.",
  "reopenWhen": "An order's log holds a DispatchBoundAccepted whose actor pairs a harness other than claude-code with the source claude-session-readback."
}
```

## WO-345-D018 — The scratchpad this Claude Code session printed is outside the kit's grant

```json
{
  "id": "WO-345-D018",
  "date": "2026-12-22",
  "dispatch": "resume: final review",
  "decision": "The review keeps its scratch files in the kit's session scratch, and the refusal of the host's scratchpad, which the reviewer's role is granted, is boarded as a follow-up.",
  "because": "Claude Code 2.1.355 printed its scratchpad at <tmp>/claude-<uid>/s/<id>/scratchpad, and claudeHostScratchpad derives /tmp/claude-<uid>/<project key>/<session id>/scratchpad instead.",
  "evidence": [
    "FINAL-001-probes.txt, part 7: the first write to the printed scratchpad was refused with DOTLN_HARNESS_REFUSED, naming no equipped outside-write grant for role reviewer.",
    "claudeHostScratchpad in packages/skeleton/src/harness-host.ts builds the granted path from the user's id, the transcript's project segment and the session's id.",
    "git diff 8bcfe62c3 -- packages/skeleton/src/harness-host.ts holds no line of that function, so the order did not change it.",
    "The same script ran from the kit's session scratch with no refusal."
  ],
  "rejected": [
    {
      "option": "Set the stop outside-write to advise for this session",
      "reason": "A stop's level is its owner's to change, and the session scratch served the same purpose."
    }
  ],
  "followup": "Let the host-scratchpad grant cover the scratchpad that Claude Code prints for a session in its current layout, read from a record of the host's and not from one observed path.",
  "reopenWhen": "A second role session is recorded refused at the scratchpad its host printed."
}
```
