# WO-351 decisions

## WO-351-D001 — Run the controls at the activation base

```json
{
  "id": "WO-351-D001",
  "date": "2026-12-21",
  "dispatch": "resume: next",
  "decision": "Build on activation base 68bba9d7f7f27d3803320b9978daea21d26d23fb, where every control of criteria 1 and 2 shows the result the order names.",
  "because": "Row 1 fails there as predicted: the starter's tag message is its name and core's commit alone, and its Release body is one sentence.",
  "evidence": [
    "git rev-parse HEAD main origin/main printed 68bba9d7f7f27d3803320b9978daea21d26d23fb three times before the first source edit.",
    "base-controls.txt: rows 1, 2, 4, 5, 6 and 7 fail at the base; rows 3 and 8 to 11 hold.",
    "base-controls.txt: docs/KIT.md at the base holds none of criterion 2's three fragments.",
    "git diff --name-only ba2a2e7af..HEAD -- scripts printed nothing, so the code is the order's judged base."
  ],
  "rejected": [
    {
      "option": "Run row 1 alone, as the first step asks",
      "reason": "The other rows' predictions would have rested on a reading of the code; one more run of 29 seconds showed them."
    }
  ],
  "reopenWhen": "A control no longer shows its stated result at this commit."
}
```

## WO-351-D002 — Assign application target v1.18.1

```json
{
  "id": "WO-351-D002",
  "date": "2026-12-21",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.18.1, the next patch above the observed release baseline v1.18.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.18.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "patch classification declared in docs/work-orders/WO-351-a-starters-tag-and-release-carry-the-upgrade-note-of-the-release-they-refresh-to.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision.",
  "releaseTarget": "v1.18.1"
}
```

## WO-351-D003 — A starter's tag and Release carry the release's upgrade note

```json
{
  "id": "WO-351-D003",
  "date": "2026-12-21",
  "dispatch": "resume: next",
  "decision": "Release close hands the refresh the upgrade items and the derived notices its notes print. The starter's tag message and Release body end with them under Read before upgrading.",
  "because": "An instance clones the starter and never core, so a note that core's Release alone holds is out of its owner's reach.",
  "evidence": [
    "releaseEdition in scripts/release.mjs returns the notes and the upgrade text from one rendering, so the two cannot differ.",
    "ensureSiblingRelease in scripts/lib/starter-refresh.mjs keeps the opening and the Core commit line that isStarterTag reads, and admits the earlier one-sentence body.",
    "A new starter's first release takes the same route: the first refresh of the launchpad case is a first export, and its tag and Release carry the note of the release it exports.",
    "Release cases starter_refresh and stale_compiler compare the starter's tag and Release with core's Release on both routes of a close.",
    "gh repo view printed PUBLIC for core and for the starter, so the note reaches no wider audience."
  ],
  "rejected": [
    {
      "option": "Cut the section out of the rendered notes by its heading",
      "reason": "A form can rename the heading, and the document gate refuses a new reader of Markdown by pattern."
    },
    {
      "option": "Read the heading of the newest form alone",
      "reason": "A release of two orders filed under two forms would drop one order's items unseen; a planted fault in starter_refresh shows it."
    }
  ],
  "reopenWhen": "An owner takes a release without its note although the starter's tag carries it."
}
```

## WO-351-D004 — The guide prints the note from refs the update's publish also reads

```json
{
  "id": "WO-351-D004",
  "date": "2026-12-21",
  "dispatch": "resume: next",
  "decision": "The guide fetches every starter tag under refs/upstream-releases/ and prints the newest message. The operator's page shows that block first.",
  "because": "The clone and its fetches carry no tags, so the note is out of reach until a fetch names it, and a ref outside refs/tags mixes with no tag of the instance.",
  "evidence": [
    "On a clone of the published starter the first line took 587 ms, left 71 refs and no tag, and the second printed v1.18.0's message.",
    "judgeUpdateMerge reads those refs. On an update from v1.16.0 to v1.18.0 its verdict was the same, in 2,748 ms with the 71 refs and 187 ms without.",
    "The named preview's example moves from v0.85.0 to v1.18.1, the first release whose tag has a note to print."
  ],
  "rejected": [
    {
      "option": "Drop the refs main already holds from the publish's reading",
      "reason": "It saves under 3 seconds once a release, and that reading decides which merge a publish judges."
    }
  ],
  "reopenWhen": "The publish's judgment of an update passes 10 seconds, at about 270 starter tags by this measurement."
}
```

## WO-351-D005 — The new cases share the refresh test's own starter

```json
{
  "id": "WO-351-D005",
  "date": "2026-12-21",
  "dispatch": "resume: next",
  "decision": "The setup of the starter refresh test is a function that both tests call. The new cases make three real refreshes and run the lines read from the starter's own guide.",
  "because": "A second copy of the setup would be about 200 lines, and lines copied into a test would pass while the guide's own lines were wrong.",
  "evidence": [
    "scripts/test-launchpad-update.mjs: starterRefreshFixture holds the moved setup; the earlier test's steps and assertions are unchanged.",
    "The forge double takes gh release edit, so a refresh that rewrote a published body would show it.",
    "planted-faults.txt: each of the 7 faults criterion 1 names, and 4 faults in the wiring from release close, fails the case it aims at.",
    "fixture-starter-tag.txt holds the message and the body that a fixture close left on its starter."
  ],
  "rejected": [
    {
      "option": "Assert the rows inside the earlier refresh test",
      "reason": "A failure there would hide every later row, and no row could run alone."
    }
  ],
  "reopenWhen": "The launchpad row needs the 25 seconds the three refreshes take."
}
```

## WO-351-D006 — Round 1 judged: seven findings fixed and three recorded

```json
{
  "id": "WO-351-D006",
  "date": "2026-12-21",
  "dispatch": "resume: next",
  "decision": "Round 1 found 10 distinct faults in tree 07b4077f9463e450122146dfd9e0824b92a93a68. Seven are fixed and three are recorded.",
  "because": "One broke a planning case on the guide's new block. The other six fixes cost about 10 production lines and make a permanent tag harder to get wrong.",
  "evidence": [
    "preview-block, closed, the guide's author: the v0.81.0 update case ran the section's first sh block, now the note's. It takes the block after Preview the revision and passes.",
    "missing-note, open, no writer: both routes of a close pass the note. A published tag is permanent, so the refresh refuses a missing note before it reads or writes.",
    "notices-between and other-role, open, two orders under two forms: the starter's note now takes each order's own upgrade section, then the notices.",
    "bare-none, base-tag and note-comment: the None. case hands over a reviewer's None. beside a notice, a tag with the base's message stays as it is, and the comment stands over its function.",
    "Recorded: old-body, since the order asks for current; example-version, since an example older than this release prints no note; release-sentence, since the final reviewer writes it."
  ],
  "rejected": [
    {
      "option": "Report a Release that lacks the note",
      "reason": "The order asks the refresh to call it current, and core's Release of that name holds the note."
    },
    {
      "option": "Retime the guide's example with the release",
      "reason": "One more retimed surface, for an example that stays true for every later release."
    }
  ],
  "reopenWhen": "A starter's note differs from the one core's Release prints, or integration moves this order past v1.18.1.",
  "roundFindings": [
    {
      "id": "preview-block",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "missing-note",
      "finders": [
        "criteria",
        "design",
        "consistency",
        "combined"
      ],
      "class": "none",
      "disposition": "fixed"
    },
    {
      "id": "notices-between",
      "finders": [
        "criteria",
        "design",
        "consistency",
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "other-role",
      "finders": [
        "design"
      ],
      "class": "none",
      "disposition": "fixed"
    },
    {
      "id": "bare-none",
      "finders": [
        "criteria",
        "consistency",
        "combined"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "base-tag",
      "finders": [
        "criteria"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "note-comment",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "old-body",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "example-version",
      "finders": [
        "consistency"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "release-sentence",
      "finders": [
        "consistency",
        "combined"
      ],
      "class": "improvement",
      "disposition": "recorded"
    }
  ]
}
```

## WO-351-D007 — Round 2 confirms the fixes

```json
{
  "id": "WO-351-D007",
  "date": "2026-12-21",
  "dispatch": "resume: next",
  "decision": "Round 2 found every round 1 judgment to hold in tree c2749f02db6942c92c02dbd9cccaa77bfff2e292 and added one note, which is recorded.",
  "because": "The note breaks no criterion and no behavior main had, and a recheck records such a finding instead of fixing it.",
  "evidence": [
    "Four rechecks returned held for 18 of 18 round 1 entries, with 0 blocking or should-fix findings.",
    "The reviewers ran the criterion 1 and 2 cases, the v0.81.0 update case, starter_refresh and stale_compiler on that tree, and all passed.",
    "Recorded note: the refusal case calls refreshStarters in the test's own process, so with the guard removed it would reach the host's own git and gh."
  ],
  "rejected": [
    {
      "option": "Drive the refusal case through the fixture's environment now",
      "reason": "The case stops at the guard before any command, so the change would alter no result."
    }
  ],
  "reopenWhen": "The guard in refreshStarters is moved or removed."
}
```

## WO-351-D008 — A resumed worker counts as running and keeps its input

```json
{
  "id": "WO-351-D008",
  "date": "2026-12-22",
  "dispatch": "resume: next",
  "decision": "Fix the harness fault round 2 met. A worker resumed by message counts as running until that turn ends, and a prepared review belongs to the session, so a turn's end removes neither.",
  "because": "The operator refused to leave it as a follow-up (ignored capture SHA-256 b165cd5d808fc4e533cbe07bc5b8cc4a66709757f3aefb47500d6875cb61f04a).",
  "evidence": [
    "The session journal: Stop with tasksRunning 0 at 2026-12-21T23:53:24Z while four resumed reviewers ran, then sessionPrune removed 8 at 23:53:29Z.",
    "worker -- record then refused the four replies for want of their input. The requests, prepared again, kept their ids, and each worker's own bytes were filed.",
    "observed-facts.ts wrote no row for a resume and dropped a second ending as a repeat. Both are fixed, and a repeat of an earlier ending still ends nothing.",
    "review-worker.mjs gave a prepared review to its own command, which had ended. It now belongs to the session's host, as the session's scratch does.",
    "resumed-worker.txt: 4 results failed before the fix and all 5 pass after it. Skeleton takes a patch, 0.108.1."
  ],
  "rejected": [
    {
      "option": "Board it for a later order",
      "reason": "The operator asked for the fix now, and one read of the journal had found the cause."
    },
    {
      "option": "Let a turn's end remove nothing",
      "reason": "Captures of finished commands would then stay until a prune, which the retention rules exist to prevent."
    }
  ],
  "reopenWhen": "A Stop row shows tasksRunning 0 while a resumed worker runs, or a prepared input is gone before its result is recorded."
}
```

## WO-351-D009 — An ending belongs to the message it answers

```json
{
  "id": "WO-351-D009",
  "date": "2026-12-22",
  "dispatch": "resume: next",
  "decision": "Round 3 found that a later read could reopen a resumed worker that had ended. An ending is now placed by the message it answers. Two other notes are recorded, and the ladder is over.",
  "because": "main fixes a finished task's state against later reads, and the first version of the fix in WO-351-D008 lost that for a resumed worker.",
  "evidence": [
    "One fresh combined reader on tree 7bb413f88f98f1103a0a9e1ce46fbfe35025867e returned 4 findings, 1 blocking: after a TaskStop error the ended worker read as unknown.",
    "currentTurn in observed-facts.ts keeps the rows of the worker's latest turn, and the rule that the earliest ending stands then holds within that turn.",
    "The same change ends a turn that finished before the hook journaled its message, the reader's second note. Both cases fail on the first version and pass now.",
    "Recorded: where the host exports no CLAUDE_PID, a prepared review still belongs to npm's short process, as on main. Copilot's environment is unknown.",
    "Recorded: the host also answers with revivedAgentId. In this session's 7 resumes it equalled resumedAgentId, and all 7 notices named the message's own call."
  ],
  "rejected": [
    {
      "option": "Keep the mark of a reusable agent and skip reads without a state",
      "reason": "That mark serves Codex agents, whose next turn is known only from such a read."
    }
  ],
  "reopenWhen": "A host's notice for a resumed turn names another call than the message that began it."
}
```

## WO-351-D010 — A resumed worker can show a negative elapsed time

```json
{
  "id": "WO-351-D010",
  "date": "2026-12-22",
  "dispatch": "resume: verify",
  "decision": "VER-001 records F1 as a follow-up for the elapsed time shown when a worker finishes before the hook records its resume.",
  "because": "The fixture supplies both timestamps by hand, the worker stays completed and no scenario in WO-351 judges that duration.",
  "evidence": [
    "scripts/test-observed-facts.mjs:854-860 sets the end at 14:06:03Z and records the resume at 14:06:04Z on 2026-09-17.",
    "To reproduce in scratch, read f.task().elapsedMs beside the last state assertion in that case after the second f.run(rows).",
    "The bounded replay returned {\"state\":\"completed\",\"elapsedMs\":-1000} and renderObservedFacts printed the negative value.",
    "packages/skeleton/src/observed-facts.ts:286-289 subtracts the later dispatch time from the earlier end.",
    "Product 14 §3 keeps a composed input outside the listed scenarios as a follow-up."
  ],
  "rejected": [
    {
      "option": "Return the starter change for repair",
      "reason": "The worker cases pass and the live example in resumed-worker.txt shows the resume before the end."
    },
    {
      "option": "Ignore the duration because the task ends correctly",
      "reason": "The session report prints an impossible duration."
    }
  ],
  "reopenWhen": "A host recording shows an end before the recorded resume, or the task timing calculation changes.",
  "followup": "Keep the completed state and show elapsed time as unknown when the end predates the recorded resume. Check both the task and its rendered duration in the early completion case."
}
```

## WO-351-D011 — FINAL-001 passes at the verified code, and v1.18.1 stands

```json
{
  "id": "WO-351-D011",
  "date": "2026-12-22",
  "dispatch": "resume: final review",
  "decision": "FINAL-001 passes WO-351 at the code VER-001 judged: integration takes in nothing, v1.18.1 stands, and two live readings answer what VER-001 named as unread.",
  "because": "Every row of criteria 1 and 2 passes in the reviewer's own runs, and the complete review row stands at code identity cdc90c284e79.",
  "evidence": [
    "worktree integrate took in nothing: HEAD, main and origin/main are 68bba9d7f, the base VER-001 judged, and origin holds no v1.18.1 tag.",
    "final-review-probes.txt, 2: the forge returned core's 108-line v1.18.0 Release body and the starter's one sentence byte for byte as the kit expects.",
    "final-review-probes.txt, 5: on Claude Code 2.1.354 a worker resumed by message read as running and ended on its own notice after 6,255 ms.",
    "final-review-probes.txt, 4 and 6: main's build and the candidate's agree on 20 recorded tasks, and the criterion and wiring cases pass alone.",
    "The heading, README and operator page name v1.18.1, and skeleton is 0.108.1 in its package, console's dependency and the lock."
  ],
  "rejected": [
    {
      "option": "Run the complete review again",
      "reason": "The review changed no code, so the passing row of 2026-12-22T01:52:31Z still names this identity."
    },
    {
      "option": "Prepare a review in a live session",
      "reason": "It would file a request in this order's review lane after its ladder ended, and the suite's case and WO-351-D008's reading show the owner."
    }
  ],
  "reopenWhen": "Main moves before the merge, origin gains a v1.18.1 tag, or a retry refuses a published starter Release for its body."
}
```

## WO-351-D012 — The harness fix rides in this order on the operator's message

```json
{
  "id": "WO-351-D012",
  "date": "2026-12-22",
  "dispatch": "resume: final review",
  "decision": "The review judges the harness fix of WO-351-D008 and D009 as part of this order, by what main did, and names it for the operator's reading at the merge.",
  "because": "The operator objected to boarding the fault, in the capture WO-351-D008 cites, and then dispatched the verification and this review with the fix in the change.",
  "evidence": [
    "The ignored capture's SHA-256 is b165cd5d808fc4e533cbe07bc5b8cc4a66709757f3aefb47500d6875cb61f04a, as WO-351-D008 states.",
    "The message carries no scope prefix and objects to a follow-up that would leave the fault in place.",
    "No criterion of the order names the fix, whose 85 production lines are in observed-facts.ts, harness-host.ts and review-worker.mjs.",
    "final-review-probes.txt, 4 and 5: no recorded task reads differently from main, and a live resume counts as running."
  ],
  "rejected": [
    {
      "option": "Fail the review on scope",
      "reason": "Product 14 §3 returns an order on a failing case, a regression or a breached boundary, and none is shown."
    },
    {
      "option": "Take the fix out and board it",
      "reason": "The operator objected to that route, and removing it changes the code identity the complete run judged."
    }
  ],
  "reopenWhen": "The operator says at the pull request that the message asked for no fix in this order."
}
```

## WO-351-D013 — Three follow-up rows whose condition occurred are deferred again

```json
{
  "id": "WO-351-D013",
  "date": "2026-12-22",
  "dispatch": "resume: final review",
  "decision": "Of the 35 pending follow-up rows this change touches, 3 whose condition occurred are deferred again with what was observed, and 32 are left as they are.",
  "because": "Each of the 3 reopens when an order next edits a file this order edits, and the edit changes nothing the row asks for.",
  "evidence": [
    "npm run plan -- followups --touching listed 35 of 448 pending rows over 5 pages.",
    "WO-300-D014: review-worker.mjs changed in who owns a prepared review, and the refusal of a second request still names no remedy.",
    "WO-277-D004: the commands page's step 5 gained a block, and neither first paragraph nor the terms block of step 1 changed.",
    "WO-300-D009: test-review-worker.mjs gained one case, and round 2's 4 refused returns were filed from their workers' own bytes, so no finding was lost.",
    "Read and left: WO-282-D023, whose reader of an instance's notes is unchanged, and WO-277-D012, whose recovery sentences are unchanged."
  ],
  "rejected": [
    {
      "option": "Fix the three rows in this review",
      "reason": "Each needs a source or test edit, which would change the code identity the complete run judged."
    }
  ],
  "reopenWhen": "A row left as matched names a behavior this order changed."
}
```

## WO-351-D014 — The scratchpad Claude Code 2.1.354 prints is still refused

```json
{
  "id": "WO-351-D014",
  "date": "2026-12-22",
  "dispatch": "resume: final review",
  "decision": "The reviewer's first write into the scratchpad Claude Code 2.1.354 printed was refused, as WO-342-D029 records; nothing is repaired here, and the scratch files went to DotLn session scratch.",
  "because": "The grant is no part of this order's change, and WO-348, still queued, is to repair it.",
  "evidence": [
    "final-review-probes.txt, 7: the redirect was refused as an outside-project write with no equipped grant for the reviewer (WO-144).",
    "git diff HEAD -- packages/skeleton/src/harness-host.ts changes sessionHostIdentity and its caller, and no line of the scratchpad grant.",
    "docs/planning/followups.json: FUP-b6592b8000b51120, the row of WO-342-D029, is allocated to WO-348."
  ],
  "rejected": [
    {
      "option": "Repair the grant in this review",
      "reason": "An edit to the hook would move the code identity the complete run judged, for a fault another order holds."
    }
  ],
  "reopens": {
    "decisionId": "WO-342-D029",
    "observation": "On Claude Code 2.1.354 the final review of WO-351 was refused a write into the scratchpad the host printed for its session."
  },
  "reopenWhen": "The outside-write hook admits a Claude Code session's write into the scratchpad its host prints."
}
```
