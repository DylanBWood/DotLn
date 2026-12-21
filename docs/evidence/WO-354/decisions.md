# WO-354 decisions

## WO-354-D001 — Run the controls on the activation base

```json
{
  "id": "WO-354-D001",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Use 42f959f73d2ee3493858c0de29edfa611393e65b for the executable controls and freeze the 26 paths at the order's judged base.",
  "because": "The controls must demonstrate the gaps after the preceding title change. Criterion 6 fixes its search population earlier.",
  "evidence": [
    "git rev-parse HEAD main returned 42f959f73d2ee3493858c0de29edfa611393e65b for both.",
    "git grep at b90d6a3e8 with the exclusions in criterion 6 produced style-paths.txt before any source edit."
  ],
  "rejected": [{"option": "Read the old lines alone", "reason": "A line number cannot show that completion or publication accepted the input."}],
  "reopenWhen": "A control no longer shows its stated failure at activation."
}
```

## WO-354-D002 — All 11 controls reproduce the gap

```json
{
  "id": "WO-354-D002",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Proceed with one form for each document. Bind the final review to its opening version and compare its rendered files before publication.",
  "because": "Shape alone let the edited word reach both fixture remotes. Old reviews still need their original completion path.",
  "evidence": [
    "1.1, no publication, exit 0, FinalReviewCompleted pass. In 1.2 to 1.7 each exited 1 with unknown field publication in a final-review record.",
    "3.4, no PR.md, exit 0, FinalReviewCompleted pass, evidence.documentGate.evidenceRef fixture-docs. The repeat included a runner so the document claim consumed its row.",
    "4.1 and 4.4, courses replaced by classes after pass and committed. Each exited 0. Both recorded bodies said **Now** The page shows classes.",
    "6.2, export fixture, 14-how-work-runs true, 15-what-each-document-says false.",
    "base-controls.txt retains the observations from bounded runs in isolated repositories at the activation base."
  ],
  "rejected": [{"option":"Keep the current shape check alone","reason":"It sees neither omitted facts nor changes to a reviewed claim."}],
  "reopenWhen":"The fixtures cease to exercise the completion, publish or export commands."
}
```

## WO-354-D003 — Assign application target v1.18.0

```json
{
  "id": "WO-354-D003",
  "date": "2026-12-19",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.18.0, the next minor above the observed release baseline v1.17.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.17.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-354-a-pull-request-and-its-release-notes-are-rendered-from-what-the-reviewer-recorded.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision.",
  "releaseTarget": "v1.18.0"
}
```

## WO-354-D004 — Render one publication from the final review

```json
{
  "id": "WO-354-D004",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Bind the version at review opening. Render one passing record before the gate and compare it before link conversion, ignoring only the meter.",
  "because": "The control accepted a word that the reviewer never filed. A final review already open on upgrade still owes its earlier contract.",
  "evidence": [
    "Product 15 sets the limits, the empty text, the order of sections and the target omissions.",
    "Bounded tests in test-phase-result, test-release-preparation and both publication fixtures exercised the commands and the recording forge.",
    "The release command assigns v1.18.0. Only skeleton source changed among the packages. Its minor 0.108.0 updates the console dependency and both lock entries."
  ],
  "rejected": [
    {"option":"Read the version from the submitted record","reason":"A writer could select the old contract."},
    {"option":"Compare the body sent to the forge","reason":"Publication has already rewritten links and added gate evidence there."}
  ],
  "reopenWhen":"The fifth release after this one compares the body lengths and a blind reader can still sort them by host."
}
```

## WO-354-D005 — Keep the old records readable and the new forms bounded

```json
{
  "id": "WO-354-D005",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Move the 19 examples and one profile file under the originating order. Carry the two forms and their tables together. Require one exact growth rule per increase.",
  "because": "The old decisions link those bytes. No prior release ships forms. A smaller paragraph cannot pay for a longer one elsewhere.",
  "evidence": [
    "All 20 moved files match their Git blobs at the activation base byte for byte. The map names each source. The score log remains in place, so the kernel protocol inventory now describes it as history.",
    "The page and file are new kit inputs in both export fixtures. A kit retains its own earlier reviews. Its committed publication uses the title and files from its new record.",
    "The first document check reported three missing anchors and two bold field patterns. The index supplied the complete heading fragment. The publication fixture now reads Now with markdownFields.",
    "The complete inputs include the page, the two table definitions, the pass document reader and the newest local release. The instance applies its docs-form stop. Core writes the tables on sync.",
    "The control at v0.1.0 in test-docs-check distinguishes individual increases, a cut, a new document, a new part and a lost list bound."
  ],
  "rejected": [
    {
      "option": "Delete the examples",
      "reason": "Historical links would break."
    },
    {
      "option": "Authorize a form by its section alone",
      "reason": "One message about a title would authorize a longer Before."
    }
  ],
  "reopenWhen": "A later publication requires a new form, or a message explicitly authorizes a new limit."
}
```

## WO-354-D006 — Exercise the controls in isolated copies

```json
{
  "id": "WO-354-D006",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Use the same command fixtures and change one behavior at a time in session scratch. Keep the observed failures here.",
  "because": "A passing example alone cannot show that a check can detect the regression. Each numbered observation below came from a nonzero test exit.",
  "evidence": [
    "1.8. Forcing version 2 on an old event produced “The input did not match the regular expression /phase-result-v1/”.",
    "2.1–3. Dropping empty parts gave Check before you merge in one heading list and Read before upgrading in the other. The notes lost Read before upgrading. The missing check had no body. The first scratch copy lacked outward-vocabulary.json. The repeated probe included it and compared the headings directly.",
    "2.4. Selecting only met criteria made the assertion for “| 2 | waived | waived |” return false.",
    "3.1. Preserving the old heading gave “# Earlier” instead of “# :sparkles: Courses”. 3.2. Omitting the empty section gave “missing required heading” for Read before upgrading.",
    "3.3. A timestamp changed from 1797708149154 to 1797708149273 on the second render and deep equality failed.",
    "3.5. Appending the row before consumption gave “Handoff document row missing or failed”. 3.6. Appending after consumption failed deep equality on PR.md.",
    "4.2 and 4.5. Comparing the composed outbound body to its stored source gave “PR.md differs from the record” and “TARGET-PR.md differs from the record”. Both refusals named npm run release -- render WO-999.",
    "4.3 and 4.6. Appending a part in the transport added “Another part” to each recorded heading list and failed both comparisons.",
    "5.1. Ignoring the page returned an empty string instead of a finding for 15-what-each-document-says.md and Pull request.",
    "5.2 and 5.3. Ignoring the last release returned an empty string for Pull request later and Pull request before. 5.4. Comparing totals returned an empty string for before after an offsetting cut.",
    "5.5. Ignoring the rules yielded “Pull request later grew since v0.1.0 without a recorded rule”. 5.6. Reading the section alone returned no finding for before.",
    "5.7 and 5.8. Rejecting every difference returned “forms differ” for both a cut and a new form.",
    "6.1. Restoring the base manifest gave “package.json still names a removed surface”. 6.3. Exporting only the page failed the manifest assertion for docs/control/document-forms.json."
  ],
  "rejected": [
    {
      "option": "Plant faults in the working tree",
      "reason": "An interrupted exercise could leave a fault in the candidate."
    }
  ],
  "reopenWhen": "A change to the form, lifecycle or export invalidates one of these observations."
}
```

## WO-354-D007 — Bind the product run to the forms it exercises

```json
{
  "id": "WO-354-D007",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Include the forms next to the outward vocabulary in the product identity, product read inventory and closeout selection. Carry the assigned version into the notes during release preparation.",
  "because": "The forms are executable inputs inside the documentation root. A stale test row could otherwise survive a limit change and a product test could be refused a read of its own input.",
  "evidence": [
    "The release, lifecycle and publishing fixtures read the form at the configured control root. The gate reader and product read guard now use the same two paths for the standard layout.",
    "The runner fixture changes the title limit between two code identity reads. The release fixture accepts a change in the meter and refuses a change outside it.",
    "The first export exercise passed the v0.81.0 upgrade and refused the records branch with no passing reviewer npm test row. Formatting the source changed eight files. The export now checks for changes in the scripts and packages immediately after it formats a records branch.",
    "Publication check reported both edition locks stale after the execution guide changed. Sync owns these locks.",
    "The preview in publication.json holds this executor’s publication fields, unread pair, pending criteria and observed facts. The pure renderer uses the order snapshot for the meter. No final-review event or judgment is implied."
  ],
  "rejected": [
    {
      "option": "Exclude all files below docs",
      "reason": "A form edit changes the inputs of ordinary product tests."
    },
    {
      "option": "Change the authority heading before writing ancillary outputs",
      "reason": "A failed write would consume a version collision before retry."
    }
  ],
  "reopenWhen": "The product runner derives its paths from the configured roots or stops consuming this data directly."
}
```

## WO-354-D008 — Judge the paired review before changing the code

```json
{
  "id": "WO-354-D008",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Fix the 14 supported failures in the 15 distinct findings. Preserve the historical bytes and publish the new paths below.",
  "because": "The 4 independent readers covered the same tree a3fbdc0f88382a2daf75e143ec6a82cd1d477b35. A generated link, an unchecked increase or an unstable output can mislead a reader. A valid record or an installed kit must also pass its checks.",
  "evidence": [
    "Round 1 reports in the local WO-354 reviews lane returned 7 criteria, 5 design, 6 consistency and 6 combined findings. The host accepted the 4 reports. Worker effective models and efforts were not in the spawn receipts.",
    "The export exercise passed after formatting, including both publications and the new assertion that the records branch changes no scripts or packages.",
    "meter (closed). The renderer read the clock on every metered invocation. It wrongly changes unchanged files. Read the recorded snapshot in the render command and exercise the metered CLI twice.",
    "literal (closed). A reviewer can quote a heading as a polish entry. The Markdown parser then refuses it. Escape literal Markdown in this list and test it.",
    "paths (open). A configured directory can have spaces, leaving an apparent link as plain text. Encode the relative destination segments and test a real path.",
    "target (open). An owner can enable a part on a target without changing the table or a limit. Project applicability and treat an added target part as growth.",
    "proof (open). A new pass with a mistyped message can authorize an increase on a delivery branch. Check its cited journal entry where the rule grants an increase. Add an unresolved and a resolved reference to the fixture.",
    "references (closed). An owner removing an example can leave the notes pointing to an absent part. Put reuse in the form and render only surviving fields.",
    "history (historical constraint). The archive move deliberately retires the former paths. The moves map resolves them for the kit and earlier reports are immutable. Give readers the new path in this decision.",
    "outward (closed). A target that requests reviewed notes gets a generated identifier that the outward screen refuses. Use descriptive link text in target notes, preserving the full screen.",
    "control-root (open). An owner can relocate the control folder under docs. The old key missed the forms there and the read guard refused them. Resolve the configured path in both views.",
    "headings (closed). A planned cut can leave a valid form the fixed notes parser refuses. Read the selected section order for version 2 through rendering and release assembly. Keep the five old headings for earlier reviews.",
    "corrected-report (open). A recorded report move can leave failed judgments linking to a missing file. Share the corrected path projection with the target reader.",
    "committed (closed). A working follow-up could invalidate a clean committed check. Bind the decision read to the requested revision as well.",
    "sync (closed). The new table generator made the stale diagnostic inventory incomplete. The focused sync test reported a missing form-tables entry. Include its real signal.",
    "kit (closed). A minimal kit in the paraphrase fixture reported a second advisory. Seed the carried page and forms there. The probe reproduced DOTLN_ADVISED_STOPS with the first stop off.",
    "guidance (open). The installed reviewer guidance omitted the new product input. Name both files in the source of the installed rule and regenerate it."
  ],
  "rejected": [
    {
      "option": "Change past decisions, reports or examples in place",
      "reason": "The order requires their original bytes and the move map. Earlier records resolve through the map."
    },
    {
      "option": "Exempt the full target notes body",
      "reason": "An authored launchpad identifier would reach a target."
    }
  ],
  "reopenWhen": "A repaired path still produces the recorded symptom, or an archival reader needs direct redirects outside the move-aware kit.",
  "roundFindings": [
    {
      "id": "meter",
      "finders": [
        "criteria",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "literal",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "paths",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "target",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "proof",
      "finders": [
        "criteria",
        "consistency",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "references",
      "finders": [
        "criteria",
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "history",
      "finders": [
        "criteria",
        "consistency",
        "combined"
      ],
      "class": "none",
      "disposition": "recorded"
    },
    {
      "id": "outward",
      "finders": [
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "control-root",
      "finders": [
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "headings",
      "finders": [
        "design",
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "corrected-report",
      "finders": [
        "design"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "committed",
      "finders": [
        "design"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "sync",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "kit",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "guidance",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    }
  ]
}
```

A repository viewer following an old relative link can open the archived
[comparison](../WO-191/style-profiles/examples/comparison.json) and
[settings](../WO-191/style-profiles/reader-profiles.json) here. The
[move map](../../control/document-moves.json) records all 20 paths.

## WO-354-D009 — Keep repeat rendering independent of the clock

```json
{
  "id": "WO-354-D009",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Use the recorded process snapshot for the render command. Preparation and closing can supply a later measurement. Use the reviewed revision for decisions and the corrected path for a moved judgment.",
  "because": "Two renders of the same input must produce identical bytes and a publish must judge the commit it will send.",
  "evidence": [
    "scripts/test-release-preparation.mjs checks two metered runs, a relocated failed report, spaces in the order directory and a working draft outside the commit.",
    "scripts/test-github-body.mjs removes one shared text and one notes section. The reduced form parses with the retained headings.",
    "The focused group passed all 13 tests including the target outward check, the instance fixtures and the growth rule. All 7 rendering and completion cases passed after adding the cuts and the moved report."
  ],
  "rejected": [
    {
      "option": "Read a live clock on each render",
      "reason": "A second invocation changed a stored file with no change to the order."
    }
  ],
  "reopenWhen": "An unchanged review renders different bytes or an accepted move leaves a broken link."
}
```

## WO-354-D010 — Keep the file, the page and the delivered sections together

```json
{
  "id": "WO-354-D010",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Honor cuts and require approval for a new shared field. Resolve committed inputs in the commit that supplies them. Keep the checks that establish the release evidence.",
  "because": "The growth and publish fixtures use the same form. Removing a part in the first must reach the second. An ordinary change of worktree or a later edit must preserve an earlier approval and a committed edition.",
  "evidence": [
    "Round 2 read 502c539374ecd5d8195a650c46e1c195f9a7865c. All 4 workers received the same revision and their own first report. These are the criteria and design judgments and the cross-check of the shared worktree case.",
    "Criteria 1 (open, criteria 4 and 5). Cutting the last target section in the growth fixture still sent Target checks in the recording forge. I reproduced true instead of false after moving the records. Select the additions by the form, keeping the evidence checks unconditional. Cost is a change to both transports and a test.",
    "Criteria 2 (open, criterion 5). A supported control relocation hides the old form when checked at today's path. Read the release's own configured paths and compare pass names relative to their planning directories. Add a relocation case.",
    "Criteria 3 and design 1 (open, criterion 5). A planner adding maintainer to the shared overview could increase the document by one text without a rule or a change to the table. Derive the table and compare added source fields separately. Cost is one comparison per reference and fixture cases.",
    "Consistency's planning case (closed, criterion 5). The planner saves a message in main's live journal. In a separate delivery worktree a bounded fixture reported no operator message for a rule main accepted. Read that live directory alongside the retained lanes and test both checkouts.",
    "First round literal recheck (closed, criterion 3). An author can start a polish item with 1. followed by a heading marker. Escape an ordered list delimiter as well as a leading heading. Cover both cases in the completion test.",
    "First round archive recheck. The old handoff still names the original relative path. The move and the preserved bytes are required. Keep the direct links in decision 8 and leave the historical handoff unchanged.",
    "Design 3 (closed, former behavior). A committed check can reject the stored meter if the working file of budgets has moved. Read the metering choice from the same revision as the text and exercise both choices in the commit fixture.",
    "Design 2 and 4 (closed for an earlier edition and open for machine evidence). Planning can change section names or cut a section between two merges. The old release loop kept notices and machine evidence even across multiple orders. Preserve that behavior by reading the filing revision's section names and attaching both machine additions by role. Cost is to carry the section mapping within release assembly."
  ],
  "rejected": [
    {
      "option": "Keep fallback headings for missing parts on new records",
      "reason": "In a fixture the approved cut left the delivered heading unchanged."
    },
    {
      "option": "Trust the reference to a message without the message",
      "reason": "The first review demonstrated a wrong pass when the source could not be checked."
    }
  ],
  "reopenWhen": "A supported cut leaves another heading behind, a second worktree loses a recorded rule, or a new form omits machine evidence."
}
```

## WO-354-D011 — Give the reviewer one record shape and command

```json
{
  "id": "WO-354-D011",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Correct the exact field list and the description of retractions in the two guides. In the order's worked example, distinguish the instruction for a new order from this order's own release command.",
  "because": "A reader following the old field list would submit a version 1 record while a new review requests version 2. A reader following a literal example in upgrade instructions could select the wrong order.",
  "evidence": [
    "Round 2 consistency 1 to 3 repeat the cases in decision 10. The isolated worktree and cut target delivery probes now pass, as do the 9 focused tests for growth, rendering and completion.",
    "Consistency 4 (closed, criterion 7). Product 07's PhaseResult list still supplied version 1 and single-line unread items. Product 08 still assigned the target's retractions by hand. These are short guide corrections.",
    "Consistency 5 (closed, upgrade instructions). The general upgrade instruction named this worktree. Use the documented order placeholder and regenerate both preview files from their input."
  ],
  "rejected": [
    {
      "option": "Rely on the briefing alone",
      "reason": "The carried guide promises an exact field list and an upgrade path."
    }
  ],
  "reopenWhen": "The briefing changes its record shape or the publication command changes."
}
```

## WO-354-D012 — Keep closed publications readable after a planning change

```json
{
  "id": "WO-354-D012",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "When release checks revisit a closed order, use the form filed with the reviewed notes. Keep the current form for an active review and for a publish from the order branch.",
  "because": "A legitimate cut can take place on a planning branch where status selects the latest closed order. Its accepted text still contains the former field.",
  "evidence": [
    "Combined round 2 review traced the fallback from selectWorkOrder through the document gate to release check-surfaces. The old record's example becomes an unknown field when the current form no longer has it (closed, criterion 5).",
    "Use the most recent filing of the order's notes in the selected first-parent history. Add a planning checkout to the existing completion test to exercise the same comparison with a removed field."
  ],
  "rejected": [
    {
      "option": "Skip the comparison for every closed order",
      "reason": "That would also skip a changed body on the branch about to publish."
    }
  ],
  "reopenWhen": "A planning cut invalidates an earlier edition or a publication no longer checks the reviewed text."
}
```

## WO-354-D013 — Separate the recorded rule from the reading of a message

```json
{
  "id": "WO-354-D013",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Retain the existing planning authority. Verify the event, source, class and digest, then compare the exact increase with the rule. State the human review boundary on the page.",
  "because": "The planner records the interpretation of the message. The journal verifies origin and identity. Its digest carries no meaning. Product 07 assigns review of the new rules to the operator.",
  "evidence": [
    "Round 2 reports had 3 criteria, 4 design, 5 consistency and 9 combined findings. They describe 13 distinct issues including the earlier archive conflict. Eleven were corrected and two are recorded. Decisions 10 to 12 cover the corrections.",
    "Combined 1 (open to a misleading interpretation). A pass author could cite a genuine direction on another subject. Product 07 specifies the provenance check and a separate reading of the rule. A new machine-readable authorization protocol would change that contract. No such receipt is written today.",
    "Combined 2 repeats the deliberate archive move in decision 8. Earlier reports and the moved examples retain their bytes. A viewer outside the kit needs the archive links in that decision.",
    "Combined 3 is decision 12. Before the fix the planning regression reported unknown field publication.example. Afterward the same case passed on both sides of the commit. Both changed-word tests passed as well.",
    "Combined 4 to 9 repeat the moved baseline, reused text, delivered sections, guide, nested list and journal cases. The focused group of 15 tests passed. Both the delivery-worktree and cut-section reproductions passed."
  ],
  "rejected": [
    {
      "option": "Ask for one extra command per rule",
      "reason": "The current planning pass owns the interpretation and the operator can state several changes in one message."
    }
  ],
  "reopenWhen": "A planning pass changes how authorization is captured or a reader needs a binding beyond the reviewed rule and its source."
}
```

## WO-354-D014 — Preserve exact permissions and the target's filed sections

```json
{
  "id": "WO-354-D014",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Bind the shared fields of a restored section to its increase. Select a target's section list at the same filing revision used for a historical comparison.",
  "because": "An approval to add one section was broad enough to add unrelated fields. The earlier handling of a planning cut also missed target close.",
  "evidence": [
    "The last combined review reads the delta from 502c539374ecd5d8195a650c46e1c195f9a7865c to bcfd432a917ccb519bf56ac50de0723d970e792c.",
    "Restored overview (open, criterion 5). After a planning cut a new overview with one text and one with three produced identical growth objects with an empty limit. The bounded comparison failed on equality. Include all reused fields in the added part and compare both objects in the fixture.",
    "Target close (closed, criterion 4). A later planning cut can make a filed section unknown to the release parser. Share the filing lookup and extend the reviewed target release fixture with a later cut."
  ],
  "rejected": [
    {
      "option": "Allow any shared texts once an overview is approved",
      "reason": "The rule would not identify how much the restored section can hold."
    }
  ],
  "reopenWhen": "Restoring a bounded part admits extra content, or a later planning pass rewrites how a closed record is read."
}
```

## WO-354-D015 — Refuse unused references and read one committed layout

```json
{
  "id": "WO-354-D015",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Accept shared texts only where the notes renderer reads them. Use the selected commit's configured paths to find its control event, forms, files and meter.",
  "because": "A form entry that never reaches its reader breaks the agreement of the table and renderer. Skipping the reviewed order would skip the comparison entirely.",
  "evidence": [
    "The last round returned two blocking findings and two notes. The two failing cases in decision 14 were reproduced and passed after the repairs. The target close originally refused Progressive polish as an extra heading.",
    "Third finding (open, criterion 5). A pass author can attach changed to substantive. The table then promises a list that this section cannot render. Reject that combination while reading the form and name the valid sections.",
    "Fourth finding (open, criterion 4). A working control-root change can make the committed reader select no order and return without comparing its files. Resolve the selected layout once for the publication and use it for the supporting reads. Test a changed checkout with a committed order."
  ],
  "rejected": [
    {
      "option": "Assume the current checkout has the layout used by the commit",
      "reason": "The same review command can read the working tree and a committed subject."
    }
  ],
  "reopenWhen": "The form gains another kind of repeated text or a committed comparison uses a different checkout's paths."
}
```

## WO-354-D016 — Use the configured roots in the self-publication fixture

```json
{
  "id": "WO-354-D016",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Take the launchpad layout from defaultRoots in the shared target test helper and retain the unchanged configuration guard.",
  "because": "The first complete review run failed configuration-root. The helper had introduced a second literal for the standard control folder, which the configuration check treats as drift.",
  "evidence": [
    "The complete run reported scripts/lib/target-worktree-fixture.mjs and the literal docs/control. The runner skipped the downstream suites after the prerequisite failed.",
    "A narrow name pattern selected the fixture file alone. The repeat selected the parent configuration root test and passed all 18 checks including the exact literal-root assertion. The recording-forge self-publication case passed with defaultRoots.",
    "The last review's second pair of probes initially accepted unused sharing and skipped a committed comparison when the checkout moved. Both fixes passed the 14 focused cases before the first complete run."
  ],
  "rejected": [
    {
      "option": "Exclude the fixture from the guard",
      "reason": "The configuration helper supplies the correct input. No exception is needed."
    }
  ],
  "reopenWhen": "The shared fixture needs an explicitly different layout for a new case."
}
```

## WO-354-D017 — Copy the publication reader's dependencies into the beacon test

```json
{
  "id": "WO-354-D017",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Include the two usage readers and the correction reader in the control-beacon CLI fixture.",
  "because": "The second complete run passed configuration and registrations. The declarations prerequisite then named three missing source files. The test copies the scripts tree and only the individual skeleton source files listed by its manifest.",
  "evidence": [
    "Both entry scripts now load review-publication.mjs, whose meta.mjs dependency imports usage-observation.mjs, the usage-reading.mjs re-export and correction-observation.mjs.",
    "scripts/test-beacon-fixture.fixture-inputs.json already carries these modules. packages/skeleton/test/control-beacon-cli.test.ts uses its separate manifest.",
    "The bounded declarations check returned exitCode 0 after the three entries were added."
  ],
  "rejected": [
    {
      "option": "Remove coverage for the command",
      "reason": "It is the fixture that needs its dependencies. The same declaration check should remain in force."
    }
  ],
  "reopenWhen": "Another command enters the fixture or its import closure changes."
}
```

## WO-354-D018 — Keep the release fixtures in step with the working tree

```json
{
  "id": "WO-354-D018",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Read list markers through the shared Markdown parser. Check the actual helper inventory, copy current files for the review fixture, and include the exported form in the two affected test roots.",
  "because": "The third full run reached all 45 groups. Seven failed. Three groups saw the same pattern-reader diagnostic and two read removed files still named by the index.",
  "evidence": [
    "38 groups passed. Target-worktree, launchpad-planning and launchpad export reported the list pattern in document-forms.mjs. A quoted numbered line now gets its marker from markdownListItems. The heading and list refusal in the notes parser is unchanged.",
    "Harness fixtures still expected the retired command in the generated role clause. The target lane table now names render for this order and its tests still refuse another order.",
    "Process debt read a removed module and the plan-refutation fixture tried to copy it. Both enumerate the index plus untracked additions. They now omit only absent entries and still fail on unreadable ones.",
    "Runner fixtures expected one advisory in a minimal installed root missing both forms. Supply a generated page and the actual forms. The export exclusion test now permits that one shipped control file and retains every planted-material check.",
    "All 6 focused cases for the lane, helper guard, render, worker checkout, isolated advisory and moved decisions passed.",
    "The preliminary declarations check then identified the new table import in the runner fixture. Record the form reader, table writer and their data as fixture inputs."
  ],
  "rejected": [
    {
      "option": "Stage deleted files to make the test see a different index",
      "reason": "The same checks need to work on an unstaged checkout. Project rules reserve committing for final review."
    }
  ],
  "reopenWhen": "A newly retired helper is copied into a review, the lane and its instructions disagree, or an exported kit needs instance records to read its own forms."
}
```

## WO-354-D019 — Keep unversioned reviews unchanged

```json
{
  "id": "WO-354-D019",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Keep the version field absent when the request predates it. Derive the v1 default where the review is read. Refresh the generated rule table from the built role.",
  "because": "The fourth complete review passed all 45 groups and 122 fresh tasks. The first document run then exposed an added key in the old state and a stale byte count for the artifact-shape rule.",
  "evidence": [
    "The WO-030 historical comparison found finalReviewVersion on old states. A new assertion on the unversioned request in scripts/test-phase-result.mjs reproduced that difference before the repair. Both WO-354 criterion 1 command cases then passed, including the explicit v2 assertion.",
    "The WO-276 table generator and its check counted 34 rules and six roles. The one resulting change in docs/evidence/WO-276/part-f/rule-table.md is 549 to 577 bytes. The roles and reasons are unchanged."
  ],
  "rejected": [
    {
      "option": "Update the historical capture",
      "reason": "That would hide an observable change to the output for the same historical requests."
    }
  ],
  "reopenWhen": "A new request has no explicit version but requires different reading, or a shared rule changes."
}
```

## WO-354-D020 — Require evidence that the shutdown test ignored the stop

```json
{
  "id": "WO-354-D020",
  "date": "2026-12-19",
  "dispatch": "resume: next",
  "decision": "Give the test child time to install its signal handler. Require that handler's output and the full configured wait before a kill. Leave the production timers and the test's upper bound untouched.",
  "because": "The second document gate passed all 27 groups. On the fifth complete run, 44 groups passed. Only the shutdown example in runner-fixtures failed. Its process ended after 315 ms against a minimum of 500 ms. That original process emitted no readiness information, so early delivery of the signal is an inference.",
  "evidence": [
    "A bounded probe with the same runner and a 300 ms stop grace took 531 ms with the handler ready. Delaying its installation by 350 ms reproduced the early exit at 331 ms without a handled signal. With 1200 ms for startup it printed the ignored signal and took 1527 ms.",
    "The focused ordinary-row case passed with the new output assertion, a minimum of timeout plus grace and the original 4000 ms upper bound.",
    "The repository-scoped harness prune --apply receipt after the failure recorded zero eligible roots, zero removals, 1816 retained items and zero blockers."
  ],
  "rejected": [
    {
      "option": "Repeat the run without a change",
      "reason": "That could pass on an idle host without proving that the child actually received the stop."
    }
  ],
  "reopenWhen": "The child fails to report the stop with its startup allowance or the runner no longer elapses the configured grace after the signal."
}
```

## WO-354-D021 — Show a recorded text with the characters it was recorded with

```json
{
  "id": "WO-354-D021",
  "date": "2026-12-19",
  "dispatch": "resume: verify",
  "decision": "A pull request shows every recorded text on GitHub with the characters it was recorded with, an address included.",
  "because": "The reviewer writes no Markdown, so no character of a recorded text is markup.",
  "evidence": [
    "GitHub's markdown endpoint shows the rendered text HEAD~1 with HEAD~2 with the part between its 2 tildes struck out.",
    "The same endpoint links https://example.com/docs/course_list/all_terms to course%5C_list/all%5C_terms, which is another address.",
    "The kit's own parser shows the recorded text &amp; as a bare ampersand.",
    "scripts/lib/document-forms.mjs:193 escapes backslashes, backquotes, asterisks, underscores and brackets, and no tilde or ampersand."
  ],
  "rejected": [
    {
      "option": "Ask the reviewer to escape such a text by hand",
      "reason": "The renderer escapes the reviewer's backslash as well, so no spelling of the text comes out right."
    }
  ],
  "followup": "Escape ~ and & in a recorded text, keep an address whole, and cover both in criterion 2's test.",
  "reopenWhen": "A pull request or a release note shows a recorded text with other characters."
}
```

## WO-354-D022 — List as open only the follow-ups that an order leaves

```json
{
  "id": "WO-354-D022",
  "date": "2026-12-19",
  "dispatch": "resume: verify",
  "decision": "Still open lists the follow-ups that an order leaves, as page 15 says, and none that the order itself settled.",
  "because": "A reader takes each item under Still open as work that is left.",
  "evidence": [
    "scripts/lib/review-publication.mjs:45 asks for every decision with a followup, whatever a later decision of the order says.",
    "WO-344 records 11 such decisions, and its pull request lists 5 as open. The change refuses that list and names the other 6.",
    "Criterion 1 row 5 of the order asks for each decision with a followup, so the program does what is written."
  ],
  "rejected": [
    {
      "option": "Remove the followup field of a settled decision",
      "reason": "A filed decision is not rewritten."
    }
  ],
  "followup": "Let a later decision of the order name the follow-up it settles, and ask the record for the rest.",
  "reopenWhen": "An order closes with a follow-up that it has already settled."
}
```

## WO-354-D023 — Keep every unread item in a review's record

```json
{
  "id": "WO-354-D023",
  "date": "2026-12-19",
  "dispatch": "resume: verify",
  "decision": "A review's record holds every item it left unread, and the limit of 5 applies to the pull request alone.",
  "because": "An item left out to fit the limit is a gap that no later reader sees.",
  "evidence": [
    "A failing version 2 record with 6 unread items is refused: unread exceeds 5 items. The same record with 5 is accepted.",
    "Page 15 gives a review's Unread part every item, and the pull request's Not checked part 5 items."
  ],
  "rejected": [
    {
      "option": "Join 2 items in one text",
      "reason": "A text holds 120 characters, so one item would hide the other."
    }
  ],
  "followup": "Accept any number of unread items, and render the 5 most consequential with a link to the rest.",
  "reopenWhen": "A review leaves more than 5 items unread."
}
```

## WO-354-D024 — Tell an instance's owner what the 2 carried files are

```json
{
  "id": "WO-354-D024",
  "date": "2026-12-19",
  "dispatch": "resume: verify",
  "decision": "The guide and the docs-form advice say what an instance's owner does with the page and the file of forms.",
  "because": "The order lets an owner change a limit in the file, and the page stays a kit file.",
  "evidence": [
    "With the title's limit set to 120, an instance prints: Pull request differs from docs/control/document-forms.json, run npm run sync.",
    "npm run sync leaves the page unchanged there, because scripts/lib/form-tables.mjs:234 writes it in core alone. The advice prints again.",
    "docs/KIT.md:3530-3537 lists the carried documents without these 2 files, and line 3555 calls all of docs/control/ the instance's own.",
    "docs/product/08-publication-compiler.md:298 cites the balanced prBody example, which the change moved to an archive."
  ],
  "rejected": [
    {
      "option": "Write the page in an instance too",
      "reason": "The next update would then refuse the page as locally modified."
    }
  ],
  "followup": "Word the advice for an instance, add both files to the guide's list, and drop the sentence on the old example.",
  "reopenWhen": "An owner changes a limit in an instance."
}
```

## WO-354-D025 — Keep the title's form until a planning pass changes it

```json
{
  "id": "WO-354-D025",
  "date": "2026-12-19",
  "dispatch": "resume: verify",
  "decision": "A title opens with a gitmoji, in a target's request too, until a planning pass decides otherwise.",
  "because": "The order's form says so, and a form changes only in a planning pass.",
  "evidence": [
    "On v1.17.0 a target's request goes out with the title feat: add courses. The change refuses that title at the pass.",
    "docs/product/07-execution-guide.md:5058 still admits a conventional title with no length limit.",
    "The form refuses the title 🧑‍💻 Print the command to run and takes :technologist:, its shortcode."
  ],
  "rejected": [
    {
      "option": "Admit a conventional title in the repair",
      "reason": "No recorded message changes the title's form."
    }
  ],
  "followup": "Read every catalogue gitmoji as one character, and ask in a planning pass whether a target may use its team's titles.",
  "reopenWhen": "A target's own check refuses a title that opens with a gitmoji."
}
```

## WO-354-D026 — Write this order's next handoff and decisions in their forms

```json
{
  "id": "WO-354-D026",
  "date": "2026-12-19",
  "dispatch": "resume: verify",
  "kind": "finding",
  "decision": "The repair's handoff has a page with the form's 8 parts, and its decisions keep the decision form's limits.",
  "because": "Page 15 says that both are written by hand until WO-356.",
  "evidence": [
    "docs/evidence/WO-354/ holds handoff-1.json and no handoff page.",
    "15 of D001 to D020 exceed a limit of the decision form. D006 holds 13 evidence items and D008 holds 17, against 5."
  ],
  "rejected": [
    {
      "option": "Return the order on it",
      "reason": "No ground of product 14 section 3 covers a record's form."
    }
  ],
  "reopens": {
    "decisionId": "WO-353-D017",
    "observation": "WO-354's first handoff has no page, and 15 of its 20 decisions exceed the decision form."
  },
  "reopenWhen": "WO-356 closes without rendering these documents."
}
```

## WO-354-D027 — Let an update reach an instance that moved its docs folder

```json
{
  "id": "WO-354-D027",
  "date": "2026-12-19",
  "dispatch": "resume: verify",
  "decision": "An owner who moves the docs folder, as product 07 allows, can still take an update.",
  "because": "Without it, an instance that follows the guide takes no later release.",
  "evidence": [
    "docs/product/07-execution-guide.md:1019-1027 names docs among the roots an owner may move, and says that a parent moves its children.",
    "With docs moved to records and committed, launchpad export --update exits 1: cannot read regular file, docs/KIT.md.",
    "v1.17.0 refuses its own update in the same instance with the same words, so this order did not cause it."
  ],
  "rejected": [
    {
      "option": "Return the order on it",
      "reason": "The fault is older than the change, and no criterion names it."
    }
  ],
  "followup": "Let the update find the kit's documents at the configured roots, or say in the guide which files stay in docs.",
  "reopenWhen": "An owner moves the docs folder and takes an update."
}
```

## WO-354-D028 — Screen target text before acceptance

```json
{
  "id": "WO-354-D028",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "A target pass checks the title, request and any selected reviewed release notes under the main checkout's outward rules.",
  "because": "An accepted record is immutable, so a refusal at publish time leaves no way to correct its text.",
  "evidence": [
    "VER-001 F1 and target-text-refused-after-pass.mjs first showed a pass followed by a refusal of VER-001 on the fixture forge.",
    "The same bounded probe now refuses the pass, accepts the correction and publishes to the local fixture.",
    "The target review test in scripts/test-target-worktree-publish.mjs refuses an identifier in a title or release text and a private match without disclosing it.",
    "The same test accepts a review word, leaving confirmation to the composed body."
  ],
  "rejected": [
    {
      "option": "Change an accepted record",
      "reason": "The event binds its bytes."
    },
    {
      "option": "Require confirmation on the review text",
      "reason": "The composed body can still acquire a change table and check results."
    }
  ],
  "reopenWhen": "A reviewer can still file text that a later outward check refuses under unchanged rules."
}
```

## WO-354-D029 — Follow the configured document roots on update

```json
{
  "id": "WO-354-D029",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "A kit update maps carried documents to the instance's configured roots and checks prior hashes at moved paths.",
  "because": "The lifecycle and the update must find the same file, including when the owner moves the document base.",
  "evidence": [
    "VER-001 F2 and F10 show that the previous destination always used the default layout.",
    "moved-control-root.mjs failed on records/state before the change and passes both layouts through review opening and the next update.",
    "The new scripts/test-launchpad-export.mjs test first put --update after the destination and got a usage error.",
    "With --update before the destination, 2 updates keep a local title limit of 120, report its path and list the moved guide, page and forms in the manifest."
  ],
  "rejected": [
    {
      "option": "Copy the forms twice",
      "reason": "Two files can hold different limits."
    },
    {
      "option": "Allow any manifest path ending in the file name",
      "reason": "The updater may write only the particular destinations the configuration names."
    }
  ],
  "reopenWhen": "A permitted layout loses a local edit, claims a file outside those destinations or reads a different form."
}
```

## WO-354-D030 — Keep the forms accepted at the pass

```json
{
  "id": "WO-354-D030",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "The passing event saves both publication forms, and later checks render the hash-bound record without judging its open items again.",
  "because": "The merge commit may already carry another form, and a later decision cannot change what the reviewer saw.",
  "evidence": [
    "VER-001 F3 and accepted-record-judged-again.mjs now pass the original check and the 3 checks after feedback or a form cut.",
    "scripts/test-release-preparation.mjs also cuts a notes section, changes a heading, renders again and refuses a change to the accepted record.",
    "The pass copies only the 2 publication forms, leaving other document forms outside the event."
  ],
  "rejected": [
    {
      "option": "Read the form on the first-parent commit that files the notes",
      "reason": "A shorter form can merge before the order."
    },
    {
      "option": "Read current decisions at publication",
      "reason": "The register may include later feedback."
    }
  ],
  "reopenWhen": "A later check changes accepted text or the cost of keeping the forms warrants a shared revision store."
}
```

## WO-354-D031 — Preserve punctuation and the full unread list

```json
{
  "id": "WO-354-D031",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "The renderer quotes text outside bare addresses and shows the form's limit of unread items while the record keeps every item.",
  "because": "GitHub can interpret a tilde as markup, and applying a display limit to the record hides risk.",
  "evidence": [
    "VER-001 F4 and F6, decisions D021 and D023, and product 15 distinguish plain text, addresses and display limits.",
    "The bounded parser comparison reads HEAD~1 with HEAD~2 and &amp; differently before escaping and literally afterward.",
    "Both bare and angle-delimited addresses preserve the tested destination, including underscores and a query.",
    "scripts/test-github-body.mjs checks 3 surfaces, 6 unread items on pass and fail, and the last item's risk."
  ],
  "rejected": [
    {
      "option": "Put angle brackets around each address",
      "reason": "The parser already keeps the bare address and its punctuation."
    },
    {
      "option": "Link from the target request to the launchpad",
      "reason": "The target request omits launchpad references, so it shows a count."
    }
  ],
  "reopenWhen": "A recorded address changes on GitHub or an unread item disappears from the review."
}
```

## WO-354-D032 — Use current settlements for Still open

```json
{
  "id": "WO-354-D032",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Only a settlement on the matching source revision removes a follow-up from the request.",
  "because": "The register already records which decision was settled and which later observation reopens it.",
  "evidence": [
    "VER-001 F5 and D022 describe a request that would say a resolved issue was still open.",
    "scripts/lib/planning-followups.mjs hashes the decision with its reopening observations for the register and the publication.",
    "scripts/test-phase-result.mjs requires the missing item, then tests settlement and reopening before and after a register refresh."
  ],
  "rejected": [
    {
      "option": "Infer settlement from prose",
      "reason": "The program would have to judge what the author meant."
    },
    {
      "option": "Add a second settlement field",
      "reason": "Two disposition histories could disagree."
    }
  ],
  "reopenWhen": "A register entry marked settled can hide a new observation or a still-open decision."
}
```

## WO-354-D033 — Keep the title rule and explain instance limits

```json
{
  "id": "WO-354-D033",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "The review accepts a joined gitmoji under the same prefix rule as outward lint, and the guide explains which files carry the limits.",
  "because": "The operator finding keeps conventional target titles for planning, while the current form already admits a gitmoji.",
  "evidence": [
    "VER-001 F7 to F9 and D024 to D026 require accurate kit advice, the current form and a human handoff.",
    "scripts/test-github-body.mjs admits a joined symbol with 90 characters, refuses 91 and refuses a conventional title.",
    "scripts/test-docs-check.mjs distinguishes instance advice from core's sync command.",
    "npm run publication:check flagged both source locks after the guide edits and passed at 29 and 45 sections with the --print-locks values.",
    "npm run release -- prepare --local kept v1.18.0 and refreshed the meter. The repair changes no package source."
  ],
  "rejected": [
    {
      "option": "Allow a conventional title now",
      "reason": "A planning pass owns the form change."
    },
    {
      "option": "Rewrite the carried page on sync",
      "reason": "A later update would classify it as locally modified."
    }
  ],
  "reopenWhen": "Planning changes the title form or a kit owner cannot reconcile a local override."
}
```

## WO-354-D034 — Keep a locally edited lint usable on update

```json
{
  "id": "WO-354-D034",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Load the forms independently of any new export from the outward lint.",
  "because": "An update keeps a locally edited file, so a new named import broke ordinary form loading on a retained module.",
  "evidence": [
    "An isolated copy with a synthetic edit to the v1.17.0 lint failed to import gitmojiPrefix, then loaded with the matcher separated.",
    "scripts/test-launchpad-export.mjs updated a fixture that kept the earlier lint interface and observed its local title rule and private check.",
    "Six focused cases passed, including the CLI copied with relocated documents."
  ],
  "rejected": [
    {
      "option": "Replace the local lint on update",
      "reason": "This would discard the owner's code."
    }
  ],
  "reopenWhen": "A supported instance update needs a new lint entry point."
}
```

## WO-354-D035 — Judge a tool by the work it helps or blocks

```json
{
  "id": "WO-354-D035",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Separate publication conventions from protection and carry the question of useful recourse into design and implementation.",
  "because": "A rule that suits one repository can stop ordinary work in another even when the publication is safe.",
  "evidence": [
    "Operator direction during repair, ignored capture SHA-256 3981390092fd679b63b12f442338b61f429d5f92536059a1ee3f91c62e81b05f.",
    "Product 07, Platform lens and the planning pass of 2026-11-16 distinguish local discipline from protecting the owner's work.",
    "The form rejects a conventional title, and the outward lint requires a particular subject, branch shape and length regardless of destination.",
    "WO-354-D033 left the title policy open pending a decision that the operator has now supplied."
  ],
  "rejected": [
    {
      "option": "Leave every check unaltered",
      "reason": "A team with incompatible conventions must fork the scripts to complete a review."
    },
    {
      "option": "Change only the emoji check",
      "reason": "That leaves the next naming rule able to defeat the same workflow."
    },
    {
      "option": "Turn off the whole screen",
      "reason": "Private material and identifiers could escape when the owner only wanted a different naming convention."
    }
  ],
  "reopenWhen": "Another preference blocks a supported workflow or an opt-out weakens protection.",
  "kind": "correction",
  "misread": "The title question was treated as an isolated prefix and upgrade issue.",
  "meant": "Test the burden of any tool on teams with different workflows, including their ability to decline it.",
  "changed": "Review the publication checks as a group and apply that test when designing or changing a tool."
}
```

## WO-354-D036 — Let the repository choose its naming checks

```json
{
  "id": "WO-354-D036",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Count the whole title and read it back from the heading. Use the outward vocabulary to choose or decline naming checks by destination.",
  "because": "A form needs one stable heading, while a team may keep its own lint. Existing files with types keep their checks, and a new word list alone selects none.",
  "evidence": [
    "WO-354-D035 supersedes the hold in D033. The order calls for a 90-character title and a validator that judges no wording.",
    "The heading now counts the prefix, removing the need for the form to recognize any of the lint's symbols. The new title case tests 90 and 91 across five spellings.",
    "The CLI matrix compares a typed file, a words-only file and repository choices. It checks the resolved conventions and keeps private terms, identifiers and control characters protected.",
    "A fixture with naming off accepts a ticket in a title and commit, refuses protected text, requests word confirmation and publishes to the local forge.",
    "The combined brief and the generated roles ask who loses work and how the team can adapt or decline the tool. No new gate runs."
  ],
  "rejected": [
    {
      "option": "Force one style in all repositories",
      "reason": "Two teams with incompatible rules cannot both publish."
    },
    {
      "option": "Silently remove configured checks on update",
      "reason": "Owners may rely on the conventional checks their earlier types select."
    },
    {
      "option": "Invoke an arbitrary external tool from the form",
      "reason": "Its inputs and execution authority are outside the form, and the registered check already runs team tools."
    }
  ],
  "reopenWhen": "An owner cannot choose its conventions without a fork, a permitted title changes when read back or an unrelated protection is lost."
}
```

## WO-354-D037 — Use the configured document paths for a revision preview

```json
{
  "id": "WO-354-D037",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Read the incoming revision with the same destination map as an export update and check duplicates after mapping.",
  "because": "An owner should see the planned changes to the files the updater will actually touch.",
  "evidence": [
    "Before the fix, a moved folder made preview --from HEAD list the forms at docs/control for addition and at records/control for removal.",
    "The moved-document fixture now sees the local limit at its configured path in the preview and reads it unchanged after two updates."
  ],
  "rejected": [
    {
      "option": "Show the starter's paths in a preview",
      "reason": "It would advise an owner to resolve a removal that the update never proposes."
    }
  ],
  "reopenWhen": "A revision preview and an update disagree about a selected destination."
}
```

## WO-354-D038 — Judge the four blockers from the combined repair review

```json
{
  "id": "WO-354-D038",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Fix all four cases from the review of caaf4ca5878f43fbab5baecd2cd99e50587fdc6f.",
  "because": "Each case has a supported writer, and a valid review or a normal update could fail or leave the reader with a broken reference.",
  "evidence": [
    "The planner can settle a reopening filed in another order. Current-order hashing can omit an open item or refuse a settled one. Compare against all observations for that decision.",
    "The updater can move the product folder alone. The installed guide and page 15 then link to absent files. Rebase links between carried documents.",
    "A second move refuses the updater's prior manifest. Keep the document identity across moves while allowing only the configured destinations.",
    "An author can write a heading that the launchpad's attribution check refuses after the pass. Catch it at acceptance while the reviewer can still edit.",
    "The report is the repair-6 combined review since e2458e726b4b, round 1. The worker traced all four in source and ran eight other cases."
  ],
  "rejected": [
    {
      "option": "Keep the existing fixtures alone",
      "reason": "The whole-folder move and same-order reopening cannot demonstrate these inputs."
    }
  ],
  "reopenWhen": "A settled reopening, a second move or a permitted title still stops an owner."
}
```

## WO-354-D039 — Judge the four publication and update findings

```json
{
  "id": "WO-354-D039",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Fix all four remaining findings from the same review before running the complete gate.",
  "because": "The default command, preview and links need to describe what a team can actually publish or open.",
  "evidence": [
    "An icon title can derive a disallowed branch type. Use an allowed type when the derived one cannot pass, keeping explicit and recorded names.",
    "The branch CLI can pass the registered base when naming is off. Read the registered base for its preview, preserving the same refusal as publication.",
    "A sixth unchecked item points to a log that holds a path and hash. Link an instance review directly and identify the lookup when records move.",
    "A deeper document base changes relative links. A revision preview must account for rewritten bytes instead of calling them unchanged."
  ],
  "rejected": [
    {
      "option": "Leave the explicit command as the only way through",
      "reason": "The command the kit prints should work with the team's declared types."
    },
    {
      "option": "Recalculate the accepted heading from current settings",
      "reason": "A change after acceptance would change the reviewed request."
    }
  ],
  "reopenWhen": "A default command, preview or review link disagrees with the selected repository."
}
```

## WO-354-D040 — Check the repaired publication and update paths

```json
{
  "id": "WO-354-D040",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Use the existing settlement register, branch checks and manifest paths for the eight fixes from the combined review.",
  "because": "Publication needs to accept the same text the destination accepts. An update should follow a document through more than one change of folder.",
  "evidence": [
    "test-phase-result covers a settled reopening in another order and the committed and live views.",
    "test-launchpad-export verified the preview and links through two moves, including a separate product root and a retained local edit.",
    "test-release-preparation refused attribution before accepting the corrected launchpad request.",
    "test-target-worktree-publish checked the base refusal, derived branch, review link and word confirmation against a local forge.",
    "I mistakenly started harness evidence while checking state. I stopped it after preparation. It recorded no pass. The selected complete run is npm test -- --review."
  ],
  "rejected": [
    {
      "option": "Copy the owner's lint into the publication form",
      "reason": "That would give an optional preference a second place to reject a valid title."
    }
  ],
  "reopenWhen": "A destination can still refuse accepted text for a check the reviewer could have made, or a moved guide points to a missing file."
}
```

## WO-354-D041 — Copy the lint used by branch selection into both fixtures

```json
{
  "id": "WO-354-D041",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Give the configured control plane and process-debt lifecycle fixtures the outward lint CLI that the worktree helper loads.",
  "because": "Branch selection now uses the same vocabulary as publication. Both fixtures copied the command and its libraries without the vocabulary reader.",
  "evidence": [
    "The first npm test -- --review stopped at declarations on tree 4ed8107628f7d8e683b8b3ece58372c87383794b. The suites after that preflight did not run.",
    "scripts/worktree.mjs imports scripts/outward-lint.mjs for a derived branch. Both fixture file arrays now include that script.",
    "The bounded declarations check returned exit code 0 after the edits."
  ],
  "rejected": [
    {
      "option": "Declare the script as supplied by a double",
      "reason": "Both fixtures copy actual commands, and neither supplies a replacement for this module."
    }
  ],
  "reopenWhen": "The worktree helper no longer reads outward choices, or another fixture misses the dependency."
}
```

## WO-354-D042 — Record Git's branch check at the supported floor

```json
{
  "id": "WO-354-D042",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Record check-ref-format --branch at the declared Git floor. Keep the prior confirmations outside this change.",
  "because": "Planning validates the literal branch before using it locally, including when naming checks are off. The second complete run stopped at the unrecorded option.",
  "evidence": [
    "https://raw.githubusercontent.com/git/git/v2.31.0/Documentation/git-check-ref-format.txt documents the option, leading dash restriction and previous checkout expansion.",
    "Context7 /git/git also shows that the command prints the resulting name. The helper compares that result to the supplied name.",
    "The git-surface recording command added one form and omitted eight older ones. scripts/lib/github-repository.mjs still builds force-with-lease and bundle arguments at runtime.",
    "The final diff adds only the new form. The bounded git-surface check passed. The scoped fsck entry under WO-260-D040's existing deferral is unchanged."
  ],
  "rejected": [
    {
      "option": "Accept the other deletions",
      "reason": "Static reading misses arguments assembled at runtime. This branch check changes none of those calls."
    },
    {
      "option": "Require a conventional branch for safety",
      "reason": "The team can choose its own names. Git can check their validity."
    }
  ],
  "reopenWhen": "The minimum Git version changes or a literal branch passes this check but expands to a different name."
}
```

## WO-354-D043 — Distinguish missing setup from refused text

```json
{
  "id": "WO-354-D043",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Keep the privacy check at acceptance. When the list is absent, name the configured location in the main checkout and let the reviewer retry the same text.",
  "because": "The complete run's workstream pilot had no list. Telling someone to rewrite the review cannot fix a missing file. The fixture should exercise a registered target.",
  "evidence": [
    "The third complete run passed 43 of 45 groups. The workstream pilot stopped at the target review. The writer fixture stopped at a missing attribution import before release could clean up.",
    "The pilot now installs a synthetic list. Both the single and cross-repository examples passed.",
    "The target test gets the path with the list absent, stays in final review, then passes the same text with the list back. The existing publish refusal case also passed.",
    "The harness fixture now declares release.mjs and copies its license and attribution inputs with it. Declarations and both completion and foreground dispatch cases passed."
  ],
  "rejected": [
    {
      "option": "Treat an absent list as empty",
      "reason": "A missing private screen could lock a review with text the target cannot publish."
    },
    {
      "option": "Copy only the module that failed",
      "reason": "Declaring release as a fixture entry also checks the dependencies its command names."
    }
  ],
  "reopenWhen": "The advice names a path the owner cannot use, the same text still fails after setup, or a fixture omits a release input."
}
```

## WO-354-D044 — Keep the setup guide on current instructions

```json
{
  "id": "WO-354-D044",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Place the layout decision in the update reference and the missing-list decision with the terms check. Separate naming choices and private screening in the execution guide.",
  "because": "The first document run rejected a record reached directly from First steps. That section should give the reader usable instructions and links to standing guidance.",
  "evidence": [
    "docs-check named kit-first-steps and docs/evidence/WO-354/decisions.md. The section held two links into that record.",
    "The same run flagged the outward lint paragraph in product 07. It mixed a former word ban with how to confirm current matches.",
    "scripts/outward-lint.mjs reads the configured file. committedRegistration in target-publish.mjs compares the registration and grant with their committed versions."
  ],
  "rejected": [
    {
      "option": "Delete the evidence links",
      "reason": "The update and screening references give readers the reasons without making them setup steps."
    }
  ],
  "reopenWhen": "A reader still has to consult a repair record to configure the instance or recover from a refusal."
}
```

## WO-354-D045 — Apply the ownership test in development and review

```json
{
  "id": "WO-354-D045",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "State the practical check for tools under Discipline and in the design review brief. Regenerate the shared role table from the built rules.",
  "because": "A change inside the goal standard would change the subject of the accepted planning judgment. The existing standard already gives owners control.",
  "evidence": [
    "The second document run passed 24 groups. Plan and plan-refutation-current rejected a changed goal standard. Skeleton-docs found a stale rule table.",
    "plan-subject.mjs reads the entire Goal-aligned decisions section. A bounded comparison with the verified subject shows that section is again identical.",
    "The shared own-decisions guidance and design brief remain in contributor.ts and the installed roles. The guide tells the implementer and reviewer how to test a team's recourse.",
    "The WO-276 part-f rule-table.mjs generator changed only the own-decisions count, 629 to 833 bytes. Its check passed for 34 rules and six roles."
  ],
  "rejected": [
    {
      "option": "Amend the accepted planning judgment",
      "reason": "The operational guidance applies its existing standard. It needs no change to the plan."
    },
    {
      "option": "Keep the new check only in this order's evidence",
      "reason": "Future implementers and design reviewers would miss it."
    }
  ],
  "reopenWhen": "The planning standard needs a new judgment or a role loses the check for a team's recourse."
}
```

## WO-354-D046 — Keep a role's reads working when an update moves the guides

```json
{
  "id": "WO-354-D046",
  "date": "2026-12-20",
  "dispatch": "resume: verify",
  "decision": "An update that moves a guide also changes the role texts that name it. Every file that a role is told to read is there, in every layout that the configuration accepts.",
  "because": "scripts/launchpad.mjs:319-321 says that harness-context --check resolves every installed read inside an export, and v1.17.0 holds to that for each guide it carries.",
  "evidence": [
    "docs/evidence/WO-354/moved-guides-unread.mjs exits 1 here and 0 in a built checkout of v1.17.0. In each of 2 moved layouts the verifier, the reviewer and the planner lose 4 reads of 07 and 08.",
    "With product at handbook, npm run test:docs advises harness-context after this update. With the stop gate-harness-context at refuse it exits 1, and after v1.17.0's own update it exits 0.",
    "contributor.ts:406, 434, 435, 446, 485, 486 and 489 and stops.mjs:79, under packages/skeleton/src, write the default paths of the guides, whatever roots the instance has.",
    "With product at handbook, npm run plan -- subject exits 1 on v1.17.0, which looks for the guide in handbook, and 0 here. The guides' new place is right for that reader.",
    "With docs at records, the same role texts already miss budgets.json and sequence.md on v1.17.0. The texts need the roots in any case."
  ],
  "rejected": [
    {
      "option": "Put the guides back in docs",
      "reason": "The planning subject reads the guide at the configured root and stops without it."
    },
    {
      "option": "Board it as a follow-up, because the stop advises in an instance",
      "reason": "v1.17.0 keeps these reads. At any level of the stop, a role is now told to read a file that is gone."
    }
  ],
  "followup": "Write each configured path into the role texts that the update installs, in prose and Read lines alike, and run harness-context --check in both moved layouts in the export's suite.",
  "reopenWhen": "harness-context --check names a file that the kit carries, in any layout that the configuration accepts."
}
```

## WO-354-D047 — Screen at the pass what the launchpad's own publish refuses

```json
{
  "id": "WO-354-D047",
  "date": "2026-12-20",
  "dispatch": "resume: verify",
  "decision": "The pass screens every line that the order's branch adds with the term screen of its publish, for a launchpad's own order and for the records of a target order.",
  "because": "An accepted record cannot change. A text that the publish alone refuses leaves the order a second cycle by activate.",
  "evidence": [
    "docs/evidence/WO-354/own-text-refused-after-pass.mjs exits 1 here in both its cases and 0 in a built checkout of v1.17.0, where the corrected PR.md publishes.",
    "scripts/lib/review-publication.mjs:293 screens private terms in a target's texts alone. scripts/worktree.mjs:1881 refuses them in every line the branch adds, the record and the notes included.",
    "The notes and the open items of a target order never reach the target. Its own request opens first, and the records request is refused after it.",
    "docs/KIT.md says to reword a refused line. The reworded record differs from the accepted one, and the legal actions are release-close, next and activate.",
    "VER-001 F1 named a target's texts, and the repair's review named AI attribution at the launchpad's publish. The pass screens both now, and no private term in the launchpad's own text."
  ],
  "rejected": [
    {
      "option": "Rely on the reviewer's own run of the term screen",
      "reason": "The role text asks for it in both versions. A missed run costs one edit on v1.17.0 and a second cycle here."
    },
    {
      "option": "Let an accepted record change",
      "reason": "The pass binds the record's bytes, and WO-354-D030 compares the files with them."
    }
  ],
  "followup": "Run the publish's term screen on the order's uncommitted lines before the pass is recorded, for every order, and keep both cases in the suites.",
  "reopenWhen": "A publish refuses a text that a passing final review accepted."
}
```

## WO-354-D048 — Keep an address whole inside other punctuation

```json
{
  "id": "WO-354-D048",
  "date": "2026-12-20",
  "dispatch": "resume: verify",
  "decision": "An address keeps its letters wherever it stands in a recorded text, also inside backquotes, angle brackets, square brackets or asterisks.",
  "because": "GitHub links the address there as well, and a backslash that the renderer adds becomes part of the link.",
  "evidence": [
    "GitHub's markdown endpoint links the recorded text `https://example.com/a_b`, backquotes included, to https://example.com/a%5C_b%5C%60.",
    "The endpoint shows %5C inside <>, [], *…* and a Markdown link too, and in an address that ends a quoted command. A bare address, www. and an email come out right.",
    "scripts/lib/document-forms.mjs:194-209 keeps an address only where the parser finds a bare link, and escapes the rest of the text with every address in it.",
    "WO-354-D031 records that an address in angle brackets keeps its destination. GitHub shows it with %5C."
  ],
  "rejected": [
    {
      "option": "Return the order for it",
      "reason": "Criterion 2 asks for equal headings, None. and a waived row, and all 4 rows hold. VER-001 F4 was a follow-up of the same kind."
    },
    {
      "option": "Tell reviewers to write bare addresses alone",
      "reason": "Page 15 asks for plain text, addresses included, and names no such limit."
    }
  ],
  "reopens": {
    "decisionId": "WO-354-D021",
    "observation": "A recorded address inside backquotes, brackets or asterisks reaches GitHub with %5C in its link."
  },
  "reopenWhen": "A recorded address changes on GitHub."
}
```

## WO-354-D049 — Read the notes of an order whose final review failed

```json
{
  "id": "WO-354-D049",
  "date": "2026-12-20",
  "dispatch": "resume: verify",
  "decision": "A reader of an order's notes uses the forms at that commit when the final review stored none.",
  "because": "Only a pass stores its forms. The reader takes them from the newest completed review, whatever its verdict.",
  "evidence": [
    "A fixture order was rendered for a pass, recorded as a fail and committed by hand. notePartsAt then throws: Cannot read properties of undefined (reading 'Release notes').",
    "scripts/lib/review-publication.mjs:102 reads final.publicationForms. scripts/release.mjs:1714 asks for them for every order whose notes changed in the release's range.",
    "None of the 238 changes of release notes on main follows a failed final review. An order withdrawn after one could be the first."
  ],
  "rejected": [
    {
      "option": "Return the order for it",
      "reason": "No documented step commits a failed review's files, so the judge arranged the state by hand."
    }
  ],
  "followup": "Fall back to the forms at the revision where the review stored none, and cover a failed review whose notes are committed.",
  "reopenWhen": "A release stops at an order whose final review failed."
}
```

## WO-354-D050 — Keep all five repairs under the filed order

```json
{
  "id": "WO-354-D050",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Keep all 8 criteria and all 5 blocking cases from the 2 reports. Exercise the installed instructions and the correction path through publication in this repair.",
  "because": "Both reports met the criteria but found regressions outside their examples. Repeating those examples alone would leave the regressions in place.",
  "evidence": [
    "VER-001 F1 to F3 and VER-002 F1 and F2 describe real orders or exported layouts that worked before the change.",
    "The repair-10 planner kept each case. The independent refuter admitted all 5. checkRecutHandoff accepted the pair with the filed order unchanged.",
    "moved-guides-unread.mjs and own-text-refused-after-pass.mjs both exited 1 before repair. The first lost required reads. The second left accepted text that publication refused."
  ],
  "rejected": [
    {
      "option": "Change the criteria or discard a previous case",
      "reason": "Each case uses a supported input. Both judgments and the old probes still apply."
    },
    {
      "option": "Add another update or publication check only to the handoff",
      "reason": "The failure belongs at the first instruction read or the last editable review, where the owner can act."
    }
  ],
  "reopenWhen": "A saved case fails on the repaired tree or the same regression appears at another consumer."
}
```

## WO-354-D051 — Install the guides where roles read them

```json
{
  "id": "WO-354-D051",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Use the configured roots in installed role text before hashing it. Preview, update, emit and check use the same paths. Decode each required path before resolving its section.",
  "because": "An update can move a guide and all its links while leaving a required read at a path that no longer exists.",
  "evidence": [
    "VER-002 F1 and WO-354-D046 name 4 required reads lost across 3 roles. Both new export cases failed before the change.",
    "scripts/test-launchpad-export.mjs exercises a product move and repeated moves of the base and control. It checks both hosts, a local form and another emit.",
    "moved-guides-unread.mjs reports 0 unresolved reads after the update in all 3 layouts. The earlier kit left 6 unresolved when the base moved."
  ],
  "rejected": [
    {
      "option": "Leave a second copy at the original path",
      "reason": "A copy hides a broken selector and can drift from the owner's guide."
    },
    {
      "option": "Rewrite files after installation",
      "reason": "The manifest and the next check would compare the installation with different bytes."
    }
  ],
  "reopenWhen": "A role loses a read or an update changes an owner's form after any root moves."
}
```

## WO-354-D052 — Screen both order branches before a pass

```json
{
  "id": "WO-354-D052",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Share the publisher's branch and title checks with the version 2 pass. Screen the working files for both kinds of order and repeat on committed bytes at publication.",
  "because": "A target's records reach the launchpad even when their text never appears on the target. A missing document criterion previously left this refusal until after the record was bound.",
  "evidence": [
    "Both cases of own-text-refused-after-pass.mjs went from exit 1 to 0. Each refused before acceptance, then accepted the correction and published to a recording fixture.",
    "scripts/lib/target-worktree-fixture.mjs covers a launchpad description, a target's notes and a separate staged file with no document criterion. Refusals precede forge calls.",
    "The same fixture compares a relative link to unread items with the absolute link sent to the forge. VER-002 found that the earlier comparison had no link."
  ],
  "rejected": [
    {
      "option": "Screen only the outward request",
      "reason": "The target's records request and notes would still be accepted and then refused."
    },
    {
      "option": "Make the document gate a criterion on every order",
      "reason": "The order's existing publication rule is sufficient and applies even when no criterion names that gate."
    }
  ],
  "reopenWhen": "An unchanged text gets past review and then fails an order's publication check."
}
```

## WO-354-D053 — Keep punctuation out of link destinations

```json
{
  "id": "WO-354-D053",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Use the Markdown parser to locate addresses in plain text. Quote the surrounding text and delimit the original address in every rendered document.",
  "because": "Escaping an address hidden by punctuation inserted backslashes into the destination.",
  "evidence": [
    "WO-354-D048 records the changed GitHub destination. scripts/test-github-body.mjs now compares both the visible text and destination on all 3 documents.",
    "An initial local matrix missed quoted www addresses and email in double underscores. The corrected renderer passed all 84 combinations with the local parser."
  ],
  "rejected": [
    {
      "option": "Escape punctuation in the address too",
      "reason": "The visible label can be right while the link points elsewhere."
    },
    {
      "option": "Ask authors to strip punctuation",
      "reason": "Plain text includes quoted commands and brackets. A writer should not have to know the Markdown parser."
    }
  ],
  "reopenWhen": "The displayed text or destination differs from a recorded address."
}
```

## WO-354-D054 — Read draft notes at their own commit

```json
{
  "id": "WO-354-D054",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Use the saved forms for a passing final review. For an open or failed review, read the forms at the revision that holds the draft.",
  "because": "A failed completion saves no forms. A release can still encounter notes committed with that failure.",
  "evidence": [
    "scripts/test-release-preparation.mjs records a failed final review after rendering, commits the files in a fixture and shortens the working form. notePartsAt threw a TypeError before repair.",
    "Both criterion 3 cases now pass, including a saved edition followed by a committed form change."
  ],
  "rejected": [
    {
      "option": "Use the current checkout's forms",
      "reason": "A later edit could change how the earlier commit is read."
    },
    {
      "option": "Fall back whenever forms are absent",
      "reason": "A pass must supply its accepted edition. A missing edition there is an error."
    }
  ],
  "reopenWhen": "A release cannot read draft notes at a failed review's commit or uses a later edition."
}
```

## WO-354-D055 — Quote folder names without treating a wildcard as a file

```json
{
  "id": "WO-354-D055",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Use the same encoded path in carried links and installed instructions. Only a valid percent escape extends a literal path. Check each decoded segment before opening a file.",
  "because": "An unmatched closing parenthesis shortened a guide link. Accepting every character left by the first encoder also made a wildcard in ordinary prose into a required read.",
  "evidence": [
    "scripts/test-launchpad-export.mjs failed to update a product folder ending in #2) before the shared encoder. Both update cases now pass with the correct link and role paths.",
    "scripts/test-harness.mjs rejects encoded traversal, separators, NUL and intake. The wildcard test first counted its own extra line. Replacing a line kept the comparison equal and the test passed."
  ],
  "rejected": [
    {
      "option": "Treat every unescaped punctuation mark as a legal selector character",
      "reason": "The wildcard in an instruction then made an otherwise valid procedure unreadable."
    }
  ],
  "reopenWhen": "A configured folder cannot be followed or a role reads a path the procedure did not require."
}
```

## WO-354-D056 — Check the line that saves the forms

```json
{
  "id": "WO-354-D056",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Screen the proposed final review log entry before checkpoint and append. A refused entry leaves the same review open and its log unchanged.",
  "because": "The pass itself copies the form descriptions into a new line. An unchanged description can contain a refused term absent from all rendered files.",
  "evidence": [
    "The combined reviewer reproduced the refusal after a pass with both a shipped and an edited form. Both order types also accepted the term before the new check in the local test.",
    "scripts/resume.mjs uses the control fold's proposed segment. scripts/lib/branch-terms.mjs checks only matches touching the added line.",
    "The self-order fixture refuses the new line, checks the unchanged log, corrects the form and publishes. All 4 targeted cases passed.",
    "The first target retry changed its forms and correctly needed a launchpad row. packages/skeleton/src/gate-evidence.mjs counts that file. The target case again publishes just the records."
  ],
  "rejected": [
    {
      "option": "Scan every old form before rendering",
      "reason": "The branch screen judges additions. The new log line shows exactly which text the pass will copy."
    },
    {
      "option": "Treat a form edit as a records-only change",
      "reason": "The form is a gate input. The self order can exercise its correction with a launchpad row and the target can still test the records-only path."
    }
  ],
  "reopenWhen": "The pass introduces text its own publish will refuse or a refusal appends a review."
}
```

## WO-354-D057 — Judge the three findings of the combined repair review

```json
{
  "id": "WO-354-D057",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Fix all 3 findings from the single combined review of the repair since VER-002. The 2 earlier worker reports judged the scope of the repair.",
  "because": "The kit writes the refused line and a reviewer can supply both forms of link text. Each can pass with an incorrect result.",
  "evidence": [
    "The combined report on 3e74a4441273e7c9cf8b54327840846d38f2c155 checked the change since ab8cb05b59be32bca7cd6c6bc10554ef1cf25851. Its 9 traces include generated pages, installed reads and fixtures.",
    "F1, open. The pass saves an inherited form the publisher refuses. D056 adds a screen of the proposed line and a retry case.",
    "F2, open. A writer's www query with a literal &amp; changed after rendering. Quoting the ampersand in the Markdown destination preserves the query through publication.",
    "F3, open. A reviewer can surround an address with curly quotes, guillemets or braces. The parser included the closing mark. Mask the delimiters at the same offsets before locating links.",
    "scripts/test-github-body.mjs failed on closing punctuation and now compares the destinations before and after link conversion. The extended local matrix passed 128 cases."
  ],
  "rejected": [
    {
      "option": "Leave the punctuation case for another order",
      "reason": "The input is ordinary reviewer text and the fix uses the same parser and tests as the changed destination."
    },
    {
      "option": "Compare only displayed text",
      "reason": "The query changed while the label stayed the same."
    }
  ],
  "reopenWhen": "The saved log or any generated link differs from what review and publication accept."
}
```

## WO-354-D058 — Keep the existing minor release and refresh both editions

```json
{
  "id": "WO-354-D058",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Keep the v1.18.0 target and the package versions already prepared. Refresh the source locks for the two editions from the changed guide sections.",
  "because": "This repair changes scripts, tests and guidance. It adds no package change to the reviewed delivery.",
  "evidence": [
    "npm run release -- prepare --local kept v1.18.0 and refreshed the order's process meter. main and HEAD both named 42f959f73d2ee3493858c0de29edfa611393e65b before the combined review.",
    "The guide edits made both locks stale. npm run sync used the printed locks, then npm run publication:check matched the 29 and 45 source sections.",
    "The 5 retained probes passed. The register settled D046, D047, D049 and the reopening of D021. npm run plan -- followups --touching WO-354 returned 0 pending matches."
  ],
  "rejected": [
    {
      "option": "Bump another component for the repair",
      "reason": "No package sources changed since the failed judgment."
    }
  ],
  "reopenWhen": "A package changes or the editions no longer match the standing guides."
}
```

## WO-354-D059 — Use the resulting layout on the first update

```json
{
  "id": "WO-354-D059",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Validate opted-in actions against the prior and incoming kit paths. If the roots change, predict role files from the resulting configuration before screening and hashing them.",
  "because": "An action that moved evidence produced role files for the previous layout. A second application rewrote 3 skills and 2 manifests.",
  "evidence": [
    "The first complete review run on 8477fa58c5873a2822812299255ad916efc7b2f6 failed at scripts/test-launchpad-update.mjs in the opt-in repeat comparison. Four tasks did not run.",
    "scripts/launchpad.mjs uses the validated roots from planInstanceActions when preparing the bundle. The test checks the first installed path and harness, then the entire repeated snapshot.",
    "Selecting the nested name alone ran no case. Selecting the export update parent under the bounded wrapper ran 19 tests, all passing, including the child-root and opt-in cases."
  ],
  "rejected": [
    {
      "option": "Ignore generated files in the repeated snapshot",
      "reason": "The second run exposed a real error in the first one."
    },
    {
      "option": "Regenerate after applying the update",
      "reason": "A later rewrite would differ from the manifest and the text the private list screened."
    }
  ],
  "reopenWhen": "An applied root move needs a second update, changes an owner's file or produces a manifest the harness cannot reproduce.",
  "kind": "correction",
  "misread": "The test was first described as comparing the files before and after a configuration change.",
  "meant": "It compares the whole result after the first application with the result after the second.",
  "changed": "Preserve the comparison, check the new path immediately and repair the first prediction."
}
```

## WO-354-D060 — Keep first steps linked to current instructions

```json
{
  "id": "WO-354-D060",
  "date": "2026-12-20",
  "dispatch": "resume: fix",
  "decision": "Keep the reinstallation command under Document roots. Put the update decisions beside the matching behavior in What an update replaces.",
  "because": "First steps sends a new reader to standing guidance. The update section already holds the source for how a moved file is handled.",
  "evidence": [
    "npm run test:docs refused the record link from kit-first-steps in docs/KIT.md. docs/control/documents.json declares First steps as an entry point.",
    "The complete run with --keep-going passed 46 groups and 123 fresh tasks after the D059 repair. This change touches only documents."
  ],
  "rejected": [
    {
      "option": "Remove the evidence links",
      "reason": "The update instructions can retain the decisions without sending first-time readers directly to a record."
    }
  ],
  "reopenWhen": "An entry point sends readers to a record or the update instructions lose their evidence."
}
```

## WO-354-D061 — Keep a character reference and a backslash inside a recorded address

```json
{
  "id": "WO-354-D061",
  "date": "2026-12-20",
  "dispatch": "resume: verify",
  "decision": "A recorded address keeps a character reference and a backslash as written, in each form the renderer writes.",
  "because": "GitHub decodes a character reference inside an autolink and drops a backslash before punctuation in a link destination, so the page shows and links another address.",
  "evidence": [
    "GitHub's markdown endpoint shows and links the rendered https://example.com/?x=A&amp;y=B exactly as it does the recorded https://example.com/?x=A&y=B.",
    "The same endpoint does so for &#38; too, and turns &lt; into a link ending in %3C. The www form keeps &amp; as written, since WO-354-D057 escapes & in its destination.",
    "The rendered www.example.com/a\\_b links to http://www.example.com/a_b, on GitHub and in the kit's own parser.",
    "scripts/lib/document-forms.mjs:214-215 escapes & in the www destination alone and writes an http, https or email address as <address>, with nothing escaped.",
    "The 11 inputs of the executor's matrix in scripts/test-github-body.mjs show and link as recorded on the same endpoint."
  ],
  "rejected": [
    {
      "option": "Return the order for it",
      "reason": "Criterion 2's 4 rows hold, main has no renderer, and VER-001 F4 and VER-002 F3 routed the same class as follow-ups."
    },
    {
      "option": "Judge the destination with the kit's parser alone",
      "reason": "It keeps &amp; inside <address>, where GitHub decodes it."
    }
  ],
  "reopens": {
    "decisionId": "WO-354-D021",
    "observation": "A recorded &amp;, &#38; or &lt; inside an http or https address shows and links as & or < on GitHub, and a backslash in a www address leaves its link."
  },
  "reopenWhen": "A recorded address shows or links on GitHub as other characters."
}
```

## WO-354-D062 — Consume the executor's rows and run no suite they hold again

```json
{
  "id": "WO-354-D062",
  "date": "2026-12-20",
  "dispatch": "resume: verify",
  "decision": "VER-003 stands on the executor's passing rows at code identity 42199cc7 and runs no suite again that those rows hold.",
  "because": "A passing row at the subject's code identity is that suite's run. A second run of it adds no evidence and spends the operator's time.",
  "evidence": [
    "The complete review row of 2026-12-21T01:56:45Z passed 123 fresh tasks at code identity 42199cc7, among them resume, github-body, release-preparation, worktree, target-worktree and launchpad.",
    "The verifier started those 6 suites again with npm test -- --only, one after another. github-body ran 9 fresh tasks and passed in 35 s, and the verifier stopped the rest when the operator objected.",
    "scripts/test-runner.mjs:3041-3048 refuses a repeat complete run at an identity that a passing complete row holds, unless a reason is given. A run with --only meets no such check and always runs fresh.",
    "Step 5 of .claude/skills/dotln-verifier/SKILL.md says to consume the rows and probe with npm test -- --only <suite> as needed, which is for reproducing a finding."
  ],
  "rejected": [
    {
      "option": "Finish the 5 suites that did not run",
      "reason": "The operator objected, and the executor's rows already hold their result at this code."
    }
  ],
  "followup": "Refuse npm test -- --only <suite> where a passing row at the code identity holds that suite, unless a reason is given, as a repeat complete run is refused.",
  "reopenWhen": "A verifier runs again a suite that a passing row holds at the same code identity, with no finding to reproduce.",
  "kind": "correction",
  "misread": "Verifier duty 1, to run each criterion's command at the subject, was read as owing fresh runs beside the executor's rows, and the runs one suite at a time went around the refusal of a repeat complete run.",
  "meant": "A passing row at the subject's code identity is that command's run, and the verifier consumes it.",
  "changed": "The reruns stopped after github-body. Criteria 1 to 5 and 8 stand on the executor's rows."
}
```

## WO-354-D063 — Keep a recorded mention, reference and commit id as plain words

```json
{
  "id": "WO-354-D063",
  "date": "2026-12-20",
  "dispatch": "resume: final review",
  "decision": "A recorded @name, #number, GH-number or commit id shows on GitHub as the words recorded, with no mention, link or shortening.",
  "because": "GitHub reads these 4 as its own markup in a request, so a recorded text mentions an account or shows other characters than the record holds.",
  "evidence": [
    "docs/evidence/WO-354/recorded-mention-reaches-github.mjs exits 1: all 4 texts reach PR.md as written, and its control, an asterisk, is escaped.",
    "GitHub's markdown endpoint, in gfm mode for octocat/Hello-World, returns @octocat as a user-mention link and @param as a mention shown as @PARAM.",
    "The same response links #1 and GH-1 to pull request 1, shows octocat/Hello-World#1 as #1 and shows the 40-character commit id as 7fd1a60.",
    "scripts/lib/document-forms.mjs:193 escapes 10 characters and neither @ nor #. scripts/lib/github-body.mjs:420-424 neutralizes both in a target's contract text."
  ],
  "rejected": [
    {
      "option": "Return the order for it",
      "reason": "Criterion 2's 4 rows hold, main has no renderer, and 3 verifications routed this class of D021 as a follow-up."
    },
    {
      "option": "Neutralize both characters in this review",
      "reason": "The edit moves the code identity that the complete run judged, and D021's repair reworks the same function."
    }
  ],
  "reopens": {
    "decisionId": "WO-354-D021",
    "observation": "A recorded @name, #number, GH-number or commit id reaches GitHub as a mention, a link or a shortened id."
  },
  "reopenWhen": "A recorded text mentions an account, links an issue or shows a shortened commit id on GitHub."
}
```

## WO-354-D064 — Say which request has no sentence quota

```json
{
  "id": "WO-354-D064",
  "date": "2026-12-20",
  "dispatch": "resume: final review",
  "decision": "Product 08 gives the rule of no sentence quota to a request written by hand, and says that a rendered request holds each text within its form's limit.",
  "because": "The section told the final reviewer that the form limits each text and that a summary has no sentence quota, and named no request for either.",
  "evidence": [
    "docs/product/08-publication-compiler.md:340-342 at the verified tree said that a summary may need several paragraphs and has no sentence quota.",
    "docs/product/15-what-each-document-says.md:56-58 gives Before, Now and For example 200 characters each, which is 1 sentence.",
    "The final review split that paragraph in 3: links in a stored body, the summary of a request written by hand, and the rule for both.",
    "git grep finds the paragraph's phrases in no script, test or fixture. npm run sync refreshed both source locks, and npm run publication:check passes."
  ],
  "rejected": [
    {
      "option": "Board it for a planning pass",
      "reason": "The order's write-back duty names this section, and every final reviewer reads it before writing a publication."
    },
    {
      "option": "Delete the rule",
      "reason": "A planning pass's request and a starter update's are still written by hand, and the rule is theirs."
    }
  ],
  "reopenWhen": "A reader of product 08 cannot tell which request a rule of that section governs."
}
```

## WO-354-D065 — The host-scratchpad grant refused a write of this final review

```json
{
  "id": "WO-354-D065",
  "date": "2026-12-20",
  "dispatch": "resume: final review",
  "decision": "The final review of WO-354 keeps its scratch files in DotLn session scratch and leaves the host-scratchpad grant of WO-342-D029 as it stands.",
  "because": "The grant is outside this order's change, and an edit to the hook moves the code identity that the complete run judged.",
  "evidence": [
    "The review's first write, a script into the scratchpad that Claude Code 2.1.353 printed for the session, was refused with DOTLN_HARNESS_REFUSED.",
    "The refusal names an outside-project write that lacks an equipped outside-write grant for role reviewer. The role text lists host-scratchpad among its grants.",
    "The same script and every later scratch file were written under the DotLn session scratch that the dispatch printed.",
    "WO-353-D016 records the same refusal on the same host version in the final review before this one."
  ],
  "rejected": [
    {
      "option": "Repair the grant in this review",
      "reason": "No criterion of this order names the grant, and its register row belongs to WO-342-D029."
    }
  ],
  "reopens": {
    "decisionId": "WO-342-D029",
    "observation": "On Claude Code 2.1.353 the final review of WO-354 was refused a write into the scratchpad that the host printed for its session."
  },
  "reopenWhen": "A Claude Code session's write into the scratchpad that its host prints passes the outside-write hook."
}
```

## WO-354-D066 — Say whose run the notes' evidence line names

```json
{
  "id": "WO-354-D066",
  "date": "2026-12-21",
  "dispatch": "resume: final review",
  "decision": "The notes' evidence line names the gate row that the verification used and its time, and says that verification ran a gate only where its own session ran it.",
  "because": "A verification consumes a passing row at the subject's code identity, whichever role recorded it, so the line can name a run that the verifier never made.",
  "evidence": [
    "docs/final-reviews/WO-354/RELEASE-NOTES.md, rendered for FINAL-001, says: Verification ran npm test at 2026-12-21T01:56:45.999Z.",
    "VER-003's gate table gives that row to the executor, and WO-354-D062 records that the verifier consumed it and ran no suite it holds again.",
    "scripts/lib/review-publication.mjs:183 writes Verification ran, the check and recordedAt from the gate that the last VerificationCompleted event carries.",
    "That event's productGate holds the row's check, code identity, duration and time, and no role or session."
  ],
  "rejected": [
    {
      "option": "Change the line in this review",
      "reason": "The edit moves the code identity that the complete run judged, for 1 sentence that no criterion names."
    },
    {
      "option": "Leave it as a report sentence",
      "reason": "Every release's notes carry the line, and a reader takes it for a second run."
    }
  ],
  "followup": "Word the notes' evidence line as the gate row that the verification used, and record with the row which role's session ran it.",
  "reopenWhen": "A release's notes say that a role ran a gate that its session did not run."
}
```

## WO-354-D067 — Board product 08's sentence on the commit body

```json
{
  "id": "WO-354-D067",
  "date": "2026-12-21",
  "dispatch": "resume: final review",
  "decision": "Core's commits keep the subject and no body that page 15 gives them, and product 08's sentence that sends explanatory context to the commit body stays for a planning pass to reword.",
  "because": "The difference shows at the commit step, after the pass, where an edit to a standing document lies outside what the document gate and the review judged.",
  "evidence": [
    "docs/product/08-publication-compiler.md lines 357 to 359 say: Subjects describe the change in plain, concise language; explanatory context belongs in the commit body.",
    "docs/product/15-what-each-document-says.md lines 258 to 260 say that in core a commit has no body unless it carries a required trailer.",
    "Both sentences stand on main at 42f959f73 (product 08 lines 398 to 400, page 15 lines 236 to 238); this change scopes page 15's to core and leaves product 08's.",
    "main's 12 newest commits carry no body: git log -12 --format=%b main prints 12 empty bodies.",
    "This record follows FINAL-001's pass, so neither FINAL-001 nor the request's Still open names it; docs/planning/followups.json carries it."
  ],
  "rejected": [
    {
      "option": "Reword product 08 after the pass",
      "reason": "The document gate's row and the review's judgment name the tree before such an edit."
    },
    {
      "option": "Give this order's commits a body",
      "reason": "Page 15 is the form of a core commit, and main's 12 newest commits carry no body."
    }
  ],
  "followup": "Reword product 08's commit paragraph so that it sends explanatory context to a commit's body only where the repository's conventions give a commit one.",
  "reopenWhen": "A core commit carries a body without a required trailer, or a reviewer cites product 08 for one."
}
```

## WO-354-D068 — Board the request's meter that stops at the last release prepare

```json
{
  "id": "WO-354-D068",
  "date": "2026-12-21",
  "dispatch": "resume: final review",
  "decision": "The request of WO-354 keeps the meter that this review's release prepare saves at 04:51 UTC, and a planning pass decides how a rendered request gets the meter of its review's end.",
  "because": "release render reads the saved snapshot and the reviewer's steps place release prepare before the record, so the request shows the reviewer's row 0 h 21 min into a review of 0 h 40 min.",
  "evidence": [
    "Pull request 324 shows WO-354/reviewer at 0 h 0 min and 264,256 tokens with the cutoff 2026-12-21T04:51:12.218Z; the session's hook observes 34,109,318 tokens at 05:06:17Z.",
    "scripts/lib/review-publication.mjs lines 350 to 362 render the meter from docs/evidence/WO-354/meta.json unless release prepare or release close passes its live collection.",
    "That snapshot holds 1 order, so renderMetaTable finds no closed predecessor and writes no comparison sentence; the request of WO-353 on main compares itself with WO-344.",
    "The reviewer's step 4 prepares the release surfaces and step 6 files the record and renders; scripts/lib/release-preparation.mjs line 132 refuses release prepare once the order is closed.",
    "On main release prepare alone writes the meter into a hand-written PR.md, so it runs after the body exists: WO-353's cutoff of 15:32 UTC precedes its pass of 15:39 UTC."
  ],
  "rejected": [
    {
      "option": "Run release prepare again after the pass",
      "reason": "It refuses a closed order, and the publish has opened the request by then."
    },
    {
      "option": "Edit the meter block by hand",
      "reason": "The block is generated from the collector's observations, and a typed figure has no source."
    }
  ],
  "followup": "Give a rendered request the meter of its review's end, with the comparison sentence: place release prepare after the record in the reviewer's steps, or refresh the block at the pass.",
  "reopenWhen": "A published request shows its reviewer's row from before the review's work, or lacks the comparison that product 07 names while its collector holds a closed predecessor."
}
```
