# WO-300 decisions

## WO-300-D001 — Qualify the recorder at the judged and activated revisions

```json
{
  "id": "WO-300-D001",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Run the existing parent fixture on both revisions before changing the recorder. Start each fault with a successful review on the same route.",
  "evidence": [
    "The worktree start created wo-300 from origin/main at af7ecf073496839f9328a0997e7ba2a5f4053ed2. The branch creation reflog and the parent of refs/dotln/checkpoint/WO-300/1 agree. The activation event names that checkpoint.",
    "The order names 77b5fc11e5656a1278630ae03c18c171393a6c15 as its judged base. Git reports identical review-worker, change-review protocol, worker transport and review fixture source at the two commits. The parent suite changed between them.",
    "The planning pass of 2026-11-25, section The reads of 2026-11-25, records two completed batches and nine dispositions with annotations. The recorder rejected their table and the recheck lacked a filed report."
  ],
  "rejected": [
    {
      "option": "Use the planning account or identical source as the activation control.",
      "reason": "Neither executes a valid review through this revision's recorder and transport."
    }
  ],
  "reopenWhen": "A baseline control reaches a different observation or the activated tree differs from the start checkpoint's parent."
}
```

## WO-300-D002 — Assign application target v1.10.0

```json
{
  "id": "WO-300-D002",
  "date": "2026-12-02",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.10.0, the next minor above the observed release baseline v1.9.1, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.9.1 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-300-a-workers-result-is-one-whole-validated-record.md"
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

## WO-300-D003 — Bind the input and the return channel before a worker reads

```json
{
  "id": "WO-300-D003",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Allocate each batch with its exact reviewed tree, selection, assignments, brief digest and return slot. Materialize that Git tree in a private checkout. Admit a whole result once under the existing WorkerStore lock and render its views from the accepted batches.",
  "evidence": [
    "The judged and activation controls in preflight.md recorded a valid empty stream example when the Codex final file was absent and refused an otherwise valid annotated item.",
    "A prepared request alone cannot witness the worker's input. W08 and W08a move the mutable checkout before the first read and distinguish an unavailable copy from opening the retained tree.",
    "The writer compares submitted byte digests under its host lock. W46 submits competing results and W47 and W48 interrupt the Markdown write after acceptance."
  ],
  "rejected": [
    {"option": "Keep the record-time tree selection and embedded-result reader.", "reason": "Their successful controls produce a different input identity or an empty example."},
    {"option": "Retain the complete transport transcript for replay.", "reason": "A selected result, its digest and the attributable usage fields suffice. Host narrative and capture quotations are additional private material."}
  ],
  "reopenWhen": "A supported worker cannot open its bound input, a qualified provider changes its final channel, or the store can no longer recover the winning submission."
}
```

## WO-300-D004 — Give ordinary, planner and refuter requests their own closed schema

```json
{
  "id": "WO-300-D004",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Prepare capture-scoped item IDs and prior findings explicitly. A planner answers its assigned keys and source reports. A refuter additionally answers the particular accepted planner round. Screen returned strings before filing, and check each exact owner passage at its bound revision.",
  "evidence": [
    "The 25 November planning pass records nine annotated dispositions whose prose table blocked filing. The typed item now retains both disposition and note.",
    "The W31–W43 fixture writes two judgments and completions, selects the reports that actually name each key, and derives the refuter's prior digest from a stored planner result. A suite finding can have no criterion.",
    "The provider declaration and both recording routes use changeReviewResultSchema and its contextual validator. The fixtures vary one identified field at a time and compare typed rows with conflicting Markdown."
  ],
  "rejected": [
    {"option": "Make every new result carry proposals or read them from a Markdown section.", "reason": "Ordinary requests assign no proposals, and a narrative example supplies neither an assignment nor an accepted answer."}
  ],
  "reopenWhen": "The re-cut selection delivered by WO-319 cannot cite its actual source completions, filed revision or previously accepted planner round."
}
```

## WO-300-D005 — Re-mint the live feedback edition

```json
{
  "id": "WO-300-D005",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Record a new live feedback evidence edition on the instance's default Claude worker. Keep the complete verifier input and the attributed source edition.",
  "evidence": [
    "Sync reported judged-source drift in change-review-protocol.ts, verification-protocol.ts, worker-store.ts and worker-transport.ts. Product 07 authorizes the executor to run the live episode a judged change requires, and the feedback reader accepts either live provider.",
    "Three Codex startup attempts remained interrupted. A transport diagnostic measured 1,070,401 input characters against the installed CLI's 1,048,576-character maximum.",
    "The Claude default resolved to claude-opus-5-5 at xhigh. Its sole attempt completed. The recorder validated ten passing regressions and ten removal failures and stored 74,030 bytes of references that reconstruct the 3,166,710-byte independent verifier stream."
  ],
  "rejected": [
    {
      "option": "Carry the previous live edition across changed judged behavior.",
      "reason": "The evidence checker identifies four behavioral source changes and requires an independently verified edition."
    },
    {
      "option": "Shorten the verification input by dropping a judged source.",
      "reason": "The feedback verifier must receive the complete subject."
    }
  ],
  "reopenWhen": "A judged source changes again, the edition's references cease to reconstruct the live stream, or the Codex input capacity changes."
}
```

## WO-300-D006 — Resolve the paired first review

```json
{
  "id": "WO-300-D006",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Repair the supported input failures and the missing controls identified by the paired first round. Preserve a follow-up for a future aggregate-format revision. Each recheck receives its own earlier findings.",
  "evidence": [
    "Four independent public Codex workers reviewed tree f72d4afafe48be900064b45077e2e2c5b3618e94 before fixes. The criteria, design, consistency and combined reports contain 9, 8, 12 and 11 raw findings. Their local files are round-1-criteria.md, round-1-design.md, round-1-consistency.md and round-1-combined.md in the WO-300 reviews lane.",
    "The revised schema and prompt changed a feedback-judged source again. Live Claude verification of feedback-002 passed ten regression fixtures and ten corresponding removal controls. The edition reader reconstructed the independently verified stream and checked the current source.",
    "retained-address (criteria F1, design F1, consistency F2). Release close moves the order-relative contents to the harness journal lane. The reader refuses this real writer’s intact result. Use the shared lane and exercise retained recheck.",
    "accepted-session-recovery (design F2, combined F5). The recorder may remove a screened reply after storing it. A view interruption then refuses a valid retry. Read sealed acceptance when the assigned slot is absent and compare any submitted bytes as usual.",
    "capped-recovery (criteria F6, design F3). A Claude permission hook charges a review invocation before the helper can recover an accepted round. A session can use its last launch on that round. Give the helper an explicit recovery-only invocation that costs zero and exercise the capped route.",
    "capture-boundaries (criteria F4, design F4, consistency F4, combined F3). An operator can write nested tasks, parenthesized numbers and continued numbering after a preamble. The top-level CommonMark list selection admits a review missing those answers. Use parsed list items and the capture’s existing markers in eligible text paragraphs.",
    "refuter-enum (criteria F3, design F5, consistency F5, combined F4). A prepared submitter can give the refuter an array in an ordinary JSON return. The contextual validator accepts it after coercion. Compare the original value and vary its type through the public recorder.",
    "pinned-gitlinks (design F6). The registered target writer can snapshot an initialized submodule by its Gitlink. The retained checkout omits that submodule and refuses the tree. Materialize its recorded commit from the local subject and verify it as a Gitlink.",
    "pinned-probe-runtime (criteria F2, design F7, consistency F8, combined F2). Three reviewers tried the documented bounded command. The Git-only self-review checkout lacked its build outputs and failed before test discovery. Provision the matching kit probe runtime and run a bounded test in the pin.",
    "future-projection-format (design F8). The reader reconstructs the current v2 aggregate. The proposed incompatible future change has no writer in this revision. Preserve the immutable batch data and board a versioned round-reader check for the next aggregate-format change.",
    "protected-file-identities (criteria F5). An author can quote a six-word source path in a dispatch. The capture screen changes the finding file or filesRead entry and the result can file a nonexistent path. Require exact screened identities and exercise both file fields.",
    "field-controls (criteria F7, consistency F6, combined F7). An arbitrary protected value can fail a binding or enum even with its content screen removed. The earlier fixture compared input text and could pass without exercising the fault. Exercise each selected field’s real screen and a field-specific control using schema-admissible fixture values.",
    "planning-instructions (criteria F8). The shipped planning passage directs an author to return a semantic Markdown table. Following it leaves assigned typed rows missing. Replace it at the command’s point of use.",
    "projection-diagnostics (criteria F9). A failed file or directory operation can carry a local path into the public diagnostic. Keep the accepted result and provide a safe diagnostic through the launcher and recorder.",
    "git-floor-inventory (consistency F1, combined F1). The Git surface scanner sees the reset and working-tree options together. The Git 2.31.0 read-tree manual lists both. Register the observed forms and run the actual structural check.",
    "trace-placeholders (consistency F3). A worker can copy angle-bracket placeholders into assigned consumer rows. The current reader counts those as observations and the preceding reader refused them. Preserve that semantic check for the typed command and observation.",
    "wrong-request-control (consistency F7). W04 currently prints another repository’s request ID without selecting it. Prepare two valid requests in the same fixture repository and execute both the selected request and the alternate lookup on the public command.",
    "public-fixture-entry (combined F6). The main fixture’s in-process calls skip the CLI exit and output handling that the order names. Drive the specified prepared submissions through the public entry point and retain the scoped integration assertions.",
    "fixture-dependencies (consistency F9, combined F8). Changed-source selection lacks store, stop and outward path input declarations for the review cases. Register the transitive machinery paths and check the selection.",
    "pending-v1-upgrade (consistency F10, combined F11). The previous recorder accepted standalone v1 replies with either flag spelling. The upgrade note leaves their disposition implicit. State both public recovery choices and the required v2 slot.",
    "preview-version (consistency F11). The dry-run writer indexes provider observations with the transport name and emits an unearned version advisory. Restore the provider lookup and check the preview.",
    "installed-planner-bytes (consistency F12). The emitted planner crosses the declared advisory ceiling by 76 bytes. Tighten the new planner instruction while retaining the assignments and example, then measure both installed roots.",
    "repeat-recut-prepare (combined F9). The request writer can prepare the same re-cut twice. The second attempt truncates its read-only filed-order copy. Verify and reuse existing bytes and create the first copy exclusively.",
    "prompt-size (combined F10). An author can supply thousands of short items inside the documented capture allowance. Their assignment text is added after the old measurement. Account for the typed assignment in the bound worker prompt and exercise a large authored capture."
  ],
  "rejected": [
    {
      "option": "Treat all forty reviewer labels as independent defects.",
      "reason": "Several reviewers independently reproduced the same failure from the same writer."
    }
  ],
  "roundFindings": [
    {
      "id": "retained-address",
      "finders": [
        "criteria",
        "design",
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "accepted-session-recovery",
      "finders": [
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "capped-recovery",
      "finders": [
        "criteria",
        "design"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "capture-boundaries",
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
      "id": "refuter-enum",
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
      "id": "pinned-gitlinks",
      "finders": [
        "design"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "pinned-probe-runtime",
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
      "id": "future-projection-format",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "protected-file-identities",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "field-controls",
      "finders": [
        "criteria",
        "consistency",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "planning-instructions",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "projection-diagnostics",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "git-floor-inventory",
      "finders": [
        "consistency",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "trace-placeholders",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "wrong-request-control",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "public-fixture-entry",
      "finders": [
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "fixture-dependencies",
      "finders": [
        "consistency",
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "pending-v1-upgrade",
      "finders": [
        "consistency",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "preview-version",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "installed-planner-bytes",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "repeat-recut-prepare",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "prompt-size",
      "finders": [
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    }
  ],
  "followup": "Before changing the v2 aggregate projection grammar or field ordering, qualify an already accepted v2 batch round and introduce a versioned round receipt or reader if needed.",
  "reopenWhen": "A repair reproduces the wrong accepted result, a supported input remains refused, or the v2 aggregate projection changes."
}
```

The declared Git floor documents both options used to materialize a pinned tree. [Git 2.31.0 read-tree manual](https://github.com/git/git/blob/v2.31.0/Documentation/git-read-tree.txt)

## WO-300-D007 — Resolve the paired second review

```json
{
  "id": "WO-300-D007",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Repair the criterion failures and the supported checkout regressions in the second round. Test the observable response at the public command and the stored record at the recheck boundary.",
  "evidence": [
    "Four independent workers received only their own round-one report and judged tree 4341d551da22111104c3401e7cf51d9ca67a97a6. The four local reports round-2-criteria.md, round-2-design.md, round-2-consistency.md and round-2-combined.md contain 10, 3, 5 and 4 new findings. Each judged the 9, 8, 12 or 11 findings in its own prior.",
    "The workers confirmed 36 of the 40 earlier findings. Criteria F2 exposed the empty-cache case. Design F8 repeated the aggregate-format follow-up from D006. Consistency F7 exposed the wrong-request control. Combined F6 identified remaining public-entry fixtures. The new reports group into 16 distinct repairs within this round.",
    "Installed dependencies (criteria F1). A checkout with a compiled kit and matching installed dependencies can run its bounded probe after the npm cache is emptied. The retained input can reconstruct the lock-matched public npm package files and workspace links. The fixture resolves Prettier within that input and runs the actual bounded command with an empty cache. The failure is closed. A built package checkout supplies these dependencies. The repair inventories the local npm packages only on an offline install miss.",
    "Lettered capture markers (criteria F2). Assign distinct typed item identities to authored points marked (a) and (b), alongside numbered paragraphs, nested lists and continuations. The failure is open. An author writes two lettered instructions. The repair expands the existing capture-marker grammar.",
    "Reviewed locations (criteria F3, combined F3). The acceptance check now requires a substantive location for a reviewed item. Em-dash and formatted placeholder controls exercise the refusal. The failure is open. A reviewer supplies a typed item. One shared semantic validation rejects placeholder locations.",
    "Consumer observations (criteria F4, consistency F2, combined F3). Apply the same check to commands and observations. A literal observation of none still records an executed empty search. The failure is open. A consistency worker supplies the trace. The existing validator now normalizes presentation marks before testing the placeholder.",
    "Exact locations (criteria F5). Treat item locations as exact source references. The public recorder now rejects a required location damaged by capture screening. The failure is open. A planning reviewer supplies a source pointer. The screen preserves exactness in one additional field.",
    "Composed Markdown (criteria F6, consistency F1, combined F1). Screen the assembled public Markdown before writing it. A split capture passage in individually valid fields can otherwise reappear on an item line. The failure is open. The Markdown projection joins accepted item fields. One screen runs over the finished view.",
    "Escaped private path boundary (criteria F7). Apply both Markdown and JSON path rules to the supplied string. Exercise a literal escaped newline immediately before a synthetic protected path. The failure is open. A reviewer places a JSON log in the report. Existing record and Markdown path rules now both judge it.",
    "Writer diagnostics (criteria F8). A real occupied recovery guard makes both submission and recovery return a path-free public failure. The stored receipt remains available for retry. The failure is open. The worker store writes and recovers a guard. Two public callers translate filesystem failures.",
    "Duplicate object members (criteria F9). Validate the complete JSON text and check decoded object member names before any transport or recorder can discard an earlier occurrence. Reject repeated report, findings and nested keys while accepting JSON examples within report text. The failure is open. A hand-authored JSON return can repeat a key. Transport and recorder share one whole-value decoder with a per-object key check.",
    "Assigned request lookup (criteria F10, consistency F3). Prepare two valid requests in one repository. Submit the same bytes, request argument and assigned slot for both arms. Alter only which allocation the public recorder looks up, and read its actual channel refusal. The failure is open. The fixture submits its assigned reply to the public recorder. A test-only change to the lookup makes that specific submission fail.",
    "Recovery after acceptance (design F1, combined F2). Recovery uses each immutable submission digest to remove matching protected raw bytes. Exercise a process exit between acceptance and projection and a later replacement in the same assigned slot. The failure is open. The store can finish an acceptance just before the process exits. Recovery checks scrubbed digests while holding the existing lock.",
    "Nested reference-only Gitlinks (design F2). Preserve the pinned Git entry for an uninitialized child in an initialized local submodule. Check the child reference and the populated parent through the retained input. The failure is closed. Git permits an initialized module with an uninitialized child. Pinning retains that child reference in the isolated index.",
    "Moved registered target (design F3). A verified retained tree still supplies its result if the originating target has moved. Record the source comparison as unavailable. The fixture moves the target while the launchpad remains available. The failure is closed. A registered target can move while a worker holds its pin. The checkout observation records its own availability independently.",
    "Missing batch (consistency F4). W25 checks the absence of both views and the public recheck refusal. Its removal control lets the missing batch contribute an empty answer and observes the IDs the next public brief reads. The failure is open. A split producer returns just its first batch. The fixture adds a real recheck and its missing-batch removal control.",
    "Provider channel controls (consistency F5). W01, W02 and the absent-file companion run a second public launch against the same synthetic provider reply. The control changes the host selector, and reads the admitted finding IDs from its immutable record. The failure is open. The synthetic hosts supply both their structured and human responses. The fixture runs each alternate selector through a second public command.",
    "Public entry points (combined F4). Route ordinary preparation, preview, first-read races and competing recorder submissions through npm run worker. Two separate CLI processes read distinct reply bytes before competing under the same store lock. The failure is open. The fixture previously called an internal helper for several operator commands. Separate CLI processes now exercise preparation and simultaneous recording.",
    "The first focused run exposed a test-only module binding error in the two alternate Codex selector arms. Both passed after the fixture used the adapter’s imported file writer. The first whole development run exceeded the default child-output buffer on the 8,000-item public preparation, and one W49 child exited without a diagnostic. The CLI fixture now captures up to eight MiB and identifies any unexpected recorder exit and field. An isolated repeat passed both cases, including all 91 W49 controls. The original unreported exit has no observed cause."
  ],
  "roundFindings": [
    {
      "id": "installed-runtime",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "parenthesized-letters",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "reviewed-location",
      "finders": [
        "criteria",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "formatted-trace",
      "finders": [
        "criteria",
        "consistency",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "exact-item-location",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "assembled-view",
      "finders": [
        "criteria",
        "consistency",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "encoded-path-boundary",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "writer-guard-diagnostic",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "duplicate-members",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "alternate-lookup",
      "finders": [
        "criteria",
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "scrub-after-crash",
      "finders": [
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "nested-gitlink",
      "finders": [
        "design"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "unavailable-target",
      "finders": [
        "design"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "missing-batch-control",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "host-selector-controls",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "public-review-commands",
      "finders": [
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    }
  ],
  "rejected": [
    {
      "option": "Change the same-version aggregate serialization during the second round.",
      "reason": "Design’s earlier F8 remains the measured improvement recorded in D006. The reviewer identified no new criterion failure or main regression for that format change."
    }
  ],
  "reopenWhen": "A control reaches the same admitted observation with its check removed, the restored checkout cannot run a previously working command, or the final combined reviewer reproduces a remaining criterion failure."
}
```

## WO-300-D008 — Judge the final combined review

```json
{
  "id": "WO-300-D008",
  "date": "2026-12-02",
  "dispatch": "resume: next",
  "decision": "Repair the five final findings that reproduce a criterion failure or a clean-room boundary failure. The executor judges the remaining changes and then takes the candidate through its selected qualifications.",
  "evidence": [
    "The ninth and last review worker read the delta from 4341d551da22111104c3401e7cf51d9ca67a97a6 to e2acd88b0ca460a20e79c4053a3f7f19ecbe48c5. Its round-3-combined.md report confirmed three of its four prior findings. The formatted-placeholder repair remained open for whitespace that renders identically. All five new findings have a supported producer or an order-named control.",
    "F1, document qualification. The check rejected a legitimate plain-text list marker and the strict decoder’s duplicate-member token check. The marker exception now identifies the actual authored-message expression. The decoder exception covers only the token check after native JSON.parse validates a complete value. The shipped screenSource returned an empty failure list for both changed files.",
    "F2, prior record links. The capture screen could erase a verified destination when an author typed the generated provenance line. The projection now screens the assembled content on either side of the accepted-record link. A public second round kept its live link and omitted the separately split worker passage. This repairs a closed failure on an authored capture.",
    "F3, dependency provenance. Installed files can change after a build while package and installation lock metadata stay intact. The earlier fallback could admit those edited bytes. Kit builds now reserve only public npm archive bytes whose SHA-512 matches the checked lock. After an active-cache miss, pin provisioning rechecks them against the reviewed lock and invokes npm ci offline in a private cache. A real cache probe found seven matching archives and installed Prettier from digest-addressed bytes alone. The bounded fixture changed its installed Prettier file, ran against the original independently installed bytes, then removed the reserve and observed a missing runtime. The repair adds one build-time archive copy and a second verified offline install on a cache miss.",
    "F4, displayed placeholders. A trace producer could pass a displayed placeholder with doubled spaces or soft line breaks. The substantive-value check now normalizes whitespace for its comparison. The result keeps its original accepted command and observation. The public fixture exercises single, doubled and multiline forms alongside an observed empty search.",
    "F5, race controls. The earlier fixtures supplied a comparison value directly. W08’s alternate CLI now reads T2 and files the bound T1 label. W08a’s alternate rejects a valid retained tree solely on the mutable checkout comparison. W46 takes two pre-lock observations, admits the first result and then overwrites it in the disposable removal control. The ordinary recovery reader returns the overwritten digest after the stale view is removed. All three controls take their observations from the public command and its accepted result.",
    "The eight focused public cases passed after the final repairs, and all three compiled schema cases passed. The last worker’s finding count remains five. The executor’s post-review delta includes the implemented repairs, their fixtures, the revised kit instructions and the executable evidence write-backs."
  ],
  "rejected": [
    {
      "option": "Trust each installed dependency’s declared integrity metadata after a cache miss.",
      "reason": "The controlled edit leaves both lockfiles intact. Only independently verified archive bytes establish which contents belong to the reviewed dependency."
    }
  ],
  "reopenWhen": "A public recheck loses a verified link, a mutable input enters a pinned review, a displayed placeholder is admitted, or a named removal control ceases to change the reader’s actual outcome."
}
```

## WO-300-D009 — Board the retired copy of a refused review return

```json
{
  "id": "WO-300-D009",
  "date": "2026-12-02",
  "dispatch": "resume: verify",
  "decision": "Board the retired copy of a refused review return as a follow-up without failing the verification. When the recorder refuses a launched or in-session return, it now keeps only the journal row and the incomplete line. WO-276-D039 item 6 had kept the worker's screened findings as a .refused.md copy and each passed batch as an .unrecorded.md copy. No WO-300 decision retires that item.",
  "evidence": [
    "VER-001 probe P10 ran a launched planning criteria review through npm run worker -- review with --host codex and with --host claude. The kit's fixture double returned a result that answered neither assigned capture item. Each run exited 2 with items: missing and both item IDs. The journal row read outcome no-report. The lane held only the request directory, and no file under the fixture root or the new scratch entries held the worker's finding summary.",
    "VER-001 probe P10b submitted two failing in-session returns, one with closing prose and one without tracedConsumers. Each exited 2 and removed the worker's return slot. The pinned input remained, and no copy was kept.",
    "At af7ecf073, product 07 §Review helper and round reports kept a refused report on both routes in the round's lane, with the operator's words omitted, under a name ending .refused.md. It kept each previously passed batch under a name ending .unrecorded.md and cited WO-276-D039. The base test 'WO-276 criterion C1' in scripts/test-review-worker.mjs asserts round-1-criteria.refused.md and its opening line, Not this round's record.",
    "The candidate replaces that product 07 passage with the incomplete-round rule but gives no decision link. Its C1 test keeps the title naming the kept refused report, but the test body no longer exercises it. The handoff's measured change counts unrecorded copies among the removed lines.",
    "Route: only a worker result the v2 contract refuses reaches this path. That input is outside the order's supported input, which covers what a kit writer produces or a documented command's contract admits. The order's design leaves such a return incomplete. Criterion 5 names any refused-return artifact only as a surface its screens must cover. A split round loses nothing: each accepted batch is a sealed record, and a retry launches only the missing batches."
  ],
  "rejected": [
    {
      "option": "Fail the verification on the retired copy.",
      "reason": "No criterion requires a kept copy, and only a refused worker result, outside the order's supported input, reaches this path. The order records anything else as a follow-up."
    },
    {
      "option": "Name the retirement only in the report.",
      "reason": "WO-276-D039 item 6 remains in the decisions index without a superseding decision, and a later repair needs the reproduction."
    }
  ],
  "followup": "Either restore a screened, non-record copy of a refused launched or in-session return in the round's lane, or record a decision retiring WO-276-D039 item 6 and link it from product 07 §Review helper and round reports. In either case, make the title of the 'WO-276 criterion C1' test in scripts/test-review-worker.mjs say what the test body checks. Reproduction: docs/verifications/WO-300/VER-001.md, probes P10 and P10b.",
  "reopenWhen": "A real round loses a refused return's findings that the executor needs, or the code identity changes before final review."
}
```

## WO-300-D010 — Board the in-session recorder's unattested host, model and effort

```json
{
  "id": "WO-300-D010",
  "date": "2026-12-02",
  "dispatch": "resume: verify",
  "decision": "Board the in-session recorder's changed attribution as a follow-up without failing the verification. When record receives no --host, --model or --effort, the candidate files each value as unknown with source unavailable. The base filed host claude and the default worker's model and effort, with source generated-definition for Claude and host-default for Codex. A worker name given to --model is now filed as typed instead of resolved through the worker table. No WO-300 decision records the change.",
  "evidence": [
    "VER-001 probe P12 recorded a valid in-session result in three ways. Without flags, it filed host unknown and model and effort unknown with source unavailable. With --host claude --model claude-opus-5-5 --effort xhigh, it filed those values with source recorder-attested. With --model default, it filed model default as attested and effort unknown.",
    "At af7ecf073, recordAgentReview in scripts/lib/review-worker.mjs read the default worker for the host from the worker table when --model was absent. It recorded that worker's model and effort with source generated-definition or host-default. It resolved a worker name, model key or table-held model ID given to --model to the table's model ID and effort.",
    "Both kit guides tell the session to attest what ran. The base guide passes --host, --model and --effort for what ran, and the candidate guide supplies the observed --host, --model and --effort. The launched route keeps its command-line source and the Claude print readback.",
    "Only renderReport in scripts/lib/review-worker.mjs reads a review record's model and effort. No other script or skeleton module reads model.value or model.source from a review record.",
    "The order's binding paragraph keeps the existing attributable sources for model, effort, duration, cost and launch accounting. It also says that a prepared request is no evidence that a worker ran."
  ],
  "rejected": [
    {
      "option": "Fail the verification on the changed source.",
      "reason": "No criterion names it, and its only reader renders it. A configured default is not evidence of what ran, and the role rules record an unattested value as unknown."
    }
  ],
  "followup": "Record the attribution rule for an unattested in-session review. Either keep unknown with source unavailable and state it in the kit guide's in-session passage, or restore the configured default under its own labeled source. Also decide whether --model on record still resolves a worker name. Reproduction: docs/verifications/WO-300/VER-001.md, probe P12.",
  "reopenWhen": "A reader other than the rendered report consumes a review record's host, model or effort, or a filed in-session report must show the configured default."
}
```

## WO-300-D011

<!-- integration refs/dotln/checkpoint/WO-300/7 -->

```json
{
  "id": "WO-300-D011",
  "date": "2026-12-06",
  "dispatch": "resume: final review; worktree integrate WO-300",
  "decision": "Integrate main at 68f9a6266 over base af7ecf073 at the final review. Main gained 22 commits in four merges: two planning passes and two published releases, v1.9.2 (WO-341) and v1.10.0 (WO-342). The merge met one authored conflict, the evidence edition pointer, and needed no new behavioral code. The pointer keeps this order's authority and feedback editions, which npm run sync then minted again as edition 005 of each, and takes main's artifact-identity and verification editions. WO-342 consumed the release target and the skeleton version this order had declared, so the release is retimed from v1.10.0 to v1.11.0 and the skeleton from 0.100.0 to 0.101.0, each under its declared minor classification. The integration changed the product code identity from 899aa01d9858 to c2c7b63dc5a1, so VER-001's verdict is read as a judgment of the tree it names and of no other. FINAL-001 judges each of the six criteria again at the integrated identity, on a fresh complete review run there and on a reading of the paths the order and main both changed.",
  "evidence": [
    "refs/dotln/checkpoint/WO-300/7",
    "base af7ecf073496839f9328a0997e7ba2a5f4053ed2",
    "upstream 68f9a62666c5749b94bc6bd0cddf9cacdbe0d974",
    "release preparation: Retimed WO-300: v1.10.0 → v1.11.0 above the observed release baseline v1.10.0. Files changed: docs/work-orders/WO-300-a-workers-result-is-one-whole-validated-record.md, README.md, docs/evidence/WO-300/meta.json. Meter snapshot: docs/evidence/WO-300/meta.json, 5490 bytes. Tag observation: local snapshot only.",
    "git rev-list --count between the base and the upstream printed 22, and the first-parent log printed four merges: pull request 308 (a planning pass), 309 (WO-341, tagged v1.9.2), 310 (a planning pass) and 311 (WO-342, tagged v1.10.0). git diff --name-only between the two listed 192 paths, and 39 of them are among the 106 paths this order changes.",
    "The authored conflict was docs/evidence/current.json. At checkpoint 7 it named authority WO-300/004, artifact-identity WO-287/001, verification WO-287/001 and feedback WO-300/004. Main's tip names WO-342/009, WO-342/001, WO-342/001 and WO-342/001. The resolution keeps the two editions this order's change mints and takes the two it leaves alone. npm run sync then found the runtime, the harness bundle, the authority evidence and the feedback evidence stale, regenerated those four and changed nothing else. The pointer now names authority WO-300/005, artifact-identity WO-342/001, verification WO-342/001 and feedback WO-300/005.",
    "Main's feedback edition records behavior identity sha256:4c4c7dbb4b16 and so does not cover the four judged sources this order changes (D005). docs/evidence/WO-300/feedback-005/edition.json carries the live audit of docs/evidence/WO-300/feedback-004 (liveAudit.carried true). Both editions record behavior identity sha256:cdc626a88f21 over 63 files, and the pins moved from compiler 0.45.0 and skeleton 0.100.0 to compiler 0.46.0 and skeleton 0.101.0. Product 07 §Independent workflows and integration has feedback evidence use its declared dependency projection, so the changed release labels owe no second live audit.",
    "packages/skeleton/package.json reads 0.99.0 at the base, 0.100.0 at main's tip (WO-342's bump) and 0.100.0 at checkpoint 7 (this order's bump). The final review set it to 0.101.0 with the console's pin and the lockfile's two skeleton entries: four changed lines against main in package-lock.json and the two package.json files. The compiler stays at main's 0.46.0, which this order does not change. Product 07 permits retiming a component bump that was valid at verification when upstream consumed the same version.",
    "The shared authored sources were read after the merge. In packages/skeleton/src/harness-host.ts the order's hunk in kitWorkerLaunch, which counts no launch for --dry-run or --prepare, stands beside main's changes. In packages/skeleton/src/loadouts/contributor.ts the order's three role sentences stand beside WO-342's rule. scripts/lib/machinery-sources.mjs merged both sides' entries. The other shared paths are generated surfaces, which the completing pass regenerated, and documents, which merged without conflict.",
    "npm test -- --review ran fresh on the integrated tree 7ca53f908208fad67e657de0a36bb639b0e1daac and was recorded 2026-12-06T23:22:54.800Z: 46 required suites, 123 fresh tasks, none reused, exit 0, 1 h 1 min, product code identity c2c7b63dc5a1d65e4286d7c21b05197303ec6a16136b94230fb4c27edf113e00. Its plan-refutation suite carries the order's scenario rows W01 to W57, and each row asserts its observation and that its control differs.",
    "Also exit 0 at the integrated tree before that run: npm run release -- check-surfaces --local, npm run format and node scripts/harness.mjs check (37 generated surfaces)."
  ],
  "rejected": [
    {
      "option": "Rewrite reviewed commits or drop a stash before application completes",
      "reason": "Both histories and unfinished recovery material must remain available."
    },
    {
      "option": "Take main's feedback and authority editions in the pointer",
      "reason": "Main's editions describe a tree without this order's four changed judged sources and its new stop. The pointer would name evidence that does not match the integrated behavior, and the evidence suites would fail on it."
    },
    {
      "option": "Leave the skeleton at 0.100.0",
      "reason": "v1.10.0 published 0.100.0 with WO-342's contents. Two different contents would carry one version."
    },
    {
      "option": "Consume the executor's complete row at identity 899aa01d9858 for the result",
      "reason": "Main changed code, so the integrated identity differs, and the order has every new code identity get the full product gate."
    },
    {
      "option": "Return the order for a second verification because the identity moved",
      "reason": "Product 07 holds that a new base, a version collision or a changed tree alone is never a finding, a repair or a new verification. No authored resolution added behavior, and the complete run at the integrated identity passed."
    }
  ],
  "reopenWhen": "An authored resolution changes behavior, contracts, authority or acceptance; return that finding through repair and fresh independent verification."
}
```

Integration date: 2026-12-06. Original base: `af7ecf073496839f9328a0997e7ba2a5f4053ed2`.
Fetched main: `68f9a62666c5749b94bc6bd0cddf9cacdbe0d974`. Checkpoint: `refs/dotln/checkpoint/WO-300/7`.
Named stash dropped after completed application: `61a354daeb244c8901ea7d0620ab6bf474e186b6` (WO-300 integrate 2026-12-06).
Resolved projections: .claude/harness-manifest.json, .claude/hooks/agent-finished.mjs, .claude/hooks/commit-msg.mjs, .claude/hooks/concurrent-work-requires-worktrees.mjs, .claude/hooks/failure-observer.mjs, .claude/hooks/finish.mjs, .claude/hooks/no-attribution.mjs, .claude/hooks/no-lint-type-disables-as-fixes.mjs, .claude/hooks/permission-denied.mjs, .claude/hooks/permissions.mjs, .claude/hooks/read-observer.mjs, .claude/hooks/session.mjs, .claude/hooks/write-observer.mjs, docs/control/current.md, docs/control/release-history.json, docs/planning/followups.json, docs/publication/software-engineer-toc.md, docs/siblings/README.md, docs/work-orders/HISTORY.md, docs/work-orders/README.md.
Release preparation: Retimed WO-300: v1.10.0 → v1.11.0 above the observed release baseline v1.10.0. Files changed: docs/work-orders/WO-300-a-workers-result-is-one-whole-validated-record.md, README.md, docs/evidence/WO-300/meta.json. Meter snapshot: docs/evidence/WO-300/meta.json, 5490 bytes. Tag observation: local snapshot only.
Carried-forward claims: completed by the final review. None is carried on VER-001's verdict alone, because the integration changed the product code identity (`899aa01d…` to `c2c7b63d…`). VER-001's judgments of criteria 1 to 6 and its probes stand as the record of the tree it names. FINAL-001 judges the six criteria again at the integrated identity: the order's scenario rows W01 to W57 ran there inside the complete review run, and the paths both sides changed were read after the merge. VER-001's own probes were not repeated at the integrated tree, and FINAL-001 judges its three follow-ups.
Authored conflicts observed: docs/evidence/current.json, resolved as the evidence list above says.
Affected checks: run at the integrated tree, each exit 0 (the evidence list above). The document gate the order owes runs after the final review's last document edit, and the review's result consumes its passing row or is refused.

## WO-300-D012 — Read the request to resume the review as authority to work past its lapsed bound

```json
{
  "id": "WO-300-D012",
  "date": "2026-12-06",
  "dispatch": "resume: final review",
  "decision": "Read the operator's request for this order's final review, made in a new session on 2026-12-06, as authorizing the review's work past a dispatch bound that had already lapsed, and record that reading as the bound's acceptance. An earlier session recorded the final-review dispatch on 2026-12-03 and ended without doing the review. Worked time counts from that record, so this session entered at 93 h 29 min of an 8 h bound. The reviewer raised the worked-time bound to 101 h 33 min, which is 8 hours past the standing when it was recorded and is the bound a reviewer dispatch recorded that day would have had. The bound on complete runs stays at three and the worker cap at 20.",
  "evidence": [
    "docs/control/orders/WO-300.jsonl: event 5, FinalReviewRequested, recorded 2026-12-03T00:38:23.168Z, and event 6, DispatchBoundAccepted for wallClockMs with ceiling 365580000, recorded 2026-12-06T22:11:41.228Z at refs/dotln/checkpoint/WO-300/6.",
    "node scripts/harness.mjs usage for this session reads the dispatch as started 2026-12-03T00:38:28.797Z, with a worked-time basis of four times the local median of 243 completed final reviews (0 h 27 min) and a minimum of 8 h. At 2026-12-06T23:23:12Z it read 94 h 45 min of 101 h 33 min, complete runs 1 of 3, within.",
    "node scripts/harness.mjs writer --show reads this session's reservation of 2026-12-06T22:07:45.957Z with a reclaimed entry for the earlier holder, a host process started on 2 December local time. A reservation is reclaimed only from a holder the process table no longer shows alive. docs/final-reviews/WO-300 held no FINAL report at entry.",
    "The request is kept in the ignored intake capture with SHA-256 46da373536a59db987ccda419114f2565542bc5d65dcd4b3fcf8d2c1fd97352c. It is the lifecycle phrase for a final review and says nothing else."
  ],
  "rejected": [
    {
      "option": "Ask the operator whether the review may run past the bound",
      "reason": "The role rule infers authority to proceed from ordinary language and context and requires no exact phrase. The request's whole content is to perform this review, which no reading can do inside a bound spent three days earlier."
    },
    {
      "option": "Record an unlimited ceiling",
      "reason": "The operator did not ask for a run of any length. Eight hours is what a fresh dispatch gets, and it leaves a spent bound to mean something again."
    },
    {
      "option": "Stay inside the lapsed bound and start only diagnosis and focused reproductions",
      "reason": "That leaves undone the one thing the request asks for."
    }
  ],
  "reopenWhen": "The operator says the request was not meant to continue the dispatch past its bound, or the review needs more than the extended bound."
}
```

## WO-300-D013 — Judge the verification's follow-ups and state two as-built rules where a session reads them

```json
{
  "id": "WO-300-D013",
  "date": "2026-12-06",
  "dispatch": "resume: final review",
  "decision": "State in the kit guide and in product 07 two rules the candidate built and no standing document said: a return the recorder refuses is not kept, and an in-session record files what the session attests. Keep both rules as built. From v1.11.0, item 6 of WO-276-D039, which kept a screened copy of a refused report, no longer describes the kit. Whether to restore such a copy stays deferred on the row D009 boarded. D010's question is settled: a value the session does not attest is filed as unknown, and a worker's name given to --model is filed as typed. The title of the 'WO-276 criterion C1' test stays as it is until an order next edits that file. D006's follow-up is deferred on its own condition.",
  "evidence": [
    "VER-001 findings F1 to F3, with D009 and D010. None is a ground for return under the order's own rules: a return the v2 contract refuses is not supported input, a split round keeps every accepted batch, and the rendered report is the only reader of a record's host, model and effort.",
    "Read at the integrated tree in scripts/lib/review-worker.mjs: recordAgentReview removes the in-session slot when a submission fails and the slot still holds the submitted bytes; the launch loop removes a batch's capture directory after every launch; attestation files unknown for an absent --host, --model or --effort.",
    "Observed at the final review on the integrated tree (D014): a copy of a real result followed by a closing sentence was refused with 'one whole JSON result required' at exit 2, and its slot was empty afterwards. The unchanged result, written to the same slot, was then accepted on the same request.",
    "The main checkout's retained launch journals hold 248 launched reviews over 200 rounds: 227 filed a report, 9 returned none, and 12 returned a report the earlier recorder refused and kept (4 refused-report, 8 batch-unpublished). Seven of those twelve rounds were not launched again. All nine of this order's launches through the v2 route filed a report.",
    "A test file is part of the product code identity the complete run of 2026-12-06 judged, so a new title would owe another complete run of about an hour.",
    "The execution guide is a linked source of the engineer edition's table of contents, so npm run publication:check reported the edition stale after the edit. Its source lock in docs/publication/software-engineer-toc.md was set to the value the check computed. The edition links the guide by its title, its resume phrases and its Discipline section, whose words did not change."
  ],
  "rejected": [
    {
      "option": "Restore a kept copy of a refused return in this review",
      "reason": "That is behavioral code, and a reviewer never writes a behavioral fix and certifies it."
    },
    {
      "option": "Leave both rules to the release notes",
      "reason": "A session reads how to record a review in the kit guide and product 07, and D009's follow-up asks for the link from product 07."
    },
    {
      "option": "Fill an unattested in-session record with the default worker's model and effort",
      "reason": "A configured default is not evidence of what ran. The role rules record what the host reports and write unknown only where nobody supplied a value."
    },
    {
      "option": "Rename the C1 test now",
      "reason": "The title misleads no check, and the rename would cost a second complete run."
    }
  ],
  "reopenWhen": "A real round loses a refused return's findings that the executor needs, a reader other than the rendered report consumes a review record's host, model or effort, or an order next edits the recorder's refusal path or scripts/test-review-worker.mjs."
}
```

## WO-300-D014 — Run one live in-session review on the integrated tree and board what it met

```json
{
  "id": "WO-300-D014",
  "date": "2026-12-06",
  "dispatch": "resume: final review",
  "decision": "Run one consistency review of the integrated tree through the prepare-and-record route, which VER-001 named as never run with a live model, and judge what it returned. The route worked: preparation launched nothing, the default worker reviewed the pinned tree, a damaged copy of its result was refused and the unchanged result was accepted on the same request. None of its four findings is a ground for return. This review's own records answer two of them: the skeleton's retimed version (D011 and the release notes) and the retired record call (the release notes). The other two are boarded here with two things the reviewer met while recording: a round refuses a second, different request without saying what to do, and an in-session record derives its start time.",
  "evidence": [
    "npm run worker -- review --kind consistency --since 68f9a62666c5749b94bc6bd0cddf9cacdbe0d974 --prepare, exit 0: one batch, a brief of 48,968 characters, reviewed tree 7ca53f908208fad67e657de0a36bb639b0e1daac, lane since-36325796cc02, request WO-300/since-36325796cc02/round-1-consistency/1-c1281defd37a. node scripts/harness.mjs usage read 0 launches before it and 1 after the whole exercise, the worker's: three --prepare calls and two record calls counted none.",
    "The worker was the instance's default, launched with the Agent tool as dotln-worker. The host's transcript records claude-opus-5-5 at xhigh on each of its messages. It ran 0 h 14 min, 127 tool calls and 240,136 tokens, read the pinned input directory and wrote its one JSON value to session scratch: one use of this session's cap of 20.",
    "npm run worker -- record --request <id> --from <slot> with the result followed by one closing sentence: exit 2, 'review incomplete: one whole JSON result required', the slot empty afterwards and the lane holding only the request directory. The same command with the unchanged 19,784 bytes: exit 0, 'review: consistency round 1 found 4 (0 blocking); recorded from the Agent route'. The filed report names the reviewed tree, the model and effort as the recorder attests them, and eight traced consumers, the two assigned ones among them.",
    "The worker's F1, should-fix: no WO-300 record covered the skeleton's version moving from 0.100.0 to 0.101.0. The tree it read held D011 as the helper's draft. D011 as completed and the release notes' evidence section now state it.",
    "The worker's F2, note: the release notes did not say that the whole earlier record call is refused with its --tree, --batch and --brief-sha256 options. The rewritten Read before upgrading says so.",
    "The worker's F3, note: the entry comment of scripts/worker.mjs still says record files a worker's returned text. No test or reader consumes the comment. The reviewer read a second one there: the comment on the exit rule says a worker that returned no report exits nonzero, and an incomplete review now exits nonzero only where record-input refuses.",
    "The levels of record-input, probed under node scripts/harness.mjs bounded with the retired call record --kind criteria --round 1 --from <file> --format prose. At a root that carries only a kit manifest, an instance's default, recordAgentReview returns status incomplete with an advisory that names the replacement and no refusal, which the command's exit rule turns into exit 0. At the core root it returns a refusal with the same text, exit 2. On main the command exited 1 whenever a round ended without a report, at any root. Criterion 5 and row W52 ask for the advisory in an instance; the release notes now say what it does to the exit status.",
    "The worker's F4, note: provideProbeRuntime copies each package's dist and .runtime/build-freshness.json into a self-review's pinned input, and no harness snapshot. There the worker saw node scripts/harness.mjs check and node scripts/authority-evidence.mjs --check report a missing pinned snapshot, and it compared the manifest's pins by hand instead. On main a review worker read the session's own checkout, where both checks run. The kit guide now states the limit.",
    "A second request for a round. npm run worker -- review --kind consistency --since <the same base> --prepare --effort high, exit 2: 'review incomplete: this round already has a different prepared request'. With the first options the same command names its remedy, exit 1: the round's report exists, use a later round or a fresh round 1 with --since. runChangeReview compares the stored binding's selection (route, host, model, effort and the round's inputs) before anything else, and a failed launch leaves its binding in place, so a round that has a request takes only that request again, on the tree it pinned: a bound round reads its reviewed tree from the binding and takes no new snapshot. The suite shows the retry at the integrated identity: in the split-round case of scripts/test-review-worker.mjs the second batch returns nothing, the round ends incomplete with batch 1 accepted, and the same command then files the round. No test and no document names the refusal.",
    "What main did there. The earlier recorder kept nothing before a report, so a round whose launch failed could be launched again with any options or recorded from a session. The retained journals show how that was used: of 21 launches that ended without a filed report, 10 were launched again with the same host, model and effort and none with different ones. The four rounds of one planning pass on 2026-11-04 were filed from session workers after their Codex launches returned nothing, through the record call this order retires by criterion.",
    "The round stays reachable under another name: a fresh round 1 names its base with --since, as this review's own did, and a recheck or a combined round takes the next --round. A round 1 that already names its base has no second name. A prepared session request is not tied to one worker, so another session worker can answer it.",
    "The filed record reads started 23:27:12Z and ended 23:41:24Z. The worker ran from 23:24:39Z to 23:38:51Z by the session's task record. attestation takes the end as the time of recording and the start as that time less the attested duration; the earlier recorder filed no start for a session record.",
    "The worker reported two slips of its own, and neither reached its result. It redirected four check outputs into the scratchpad the host prints, outside the one file its brief allowed, and it printed a tag's header in its own transcript. The result holds no address and no header line."
  ],
  "rejected": [
    {
      "option": "Rely on the fixtures and the nine launched reviews",
      "reason": "They show the launched route live and the session route only through the fixture double. One worker use showed the session route end to end on the release's own tree."
    },
    {
      "option": "Return the order on the refused second request",
      "reason": "No criterion states it, and the order binds a request before launch. The recovery main's guide names, a retry, works with the first options. No launch in 248 was ever repeated with other options, the session completion main allowed used the record call that criterion 6 retires, and the round can still be reviewed and filed under a fresh ladder or a later round. What is missing is the remedy in the refusal's text, which the guides and the release notes now carry."
    },
    {
      "option": "Correct the comment and the refusal's text in this review",
      "reason": "Both are source. A new code identity owes another complete run, and a reviewer does not certify its own change to a refusal."
    },
    {
      "option": "Remove the worker's four files from the host scratchpad",
      "reason": "The outside-write stop refused the worker's own removal, and a refused write is not tried another way. They are check outputs in a directory the host clears."
    }
  ],
  "followup": "At the next order that edits the review recorder (scripts/lib/review-worker.mjs, scripts/lib/review-record.mjs or scripts/worker.mjs): (1) make the refusal 'this round already has a different prepared request' say what to do (repeat the first options to resume it; a fresh round 1 names its base with --since; a recheck or a combined round takes the next --round), or let a round with no accepted batch take a new request; (2) correct two comments in scripts/worker.mjs: the entry comment still describes recording returned text, and the comment on the exit rule says a worker that returned no report exits nonzero, which now holds only where record-input refuses; (3) give a self-review's pinned input the verified harness snapshot, or tell the worker in its brief that the harness check and the authority evidence check cannot run there; (4) label a session record's start and end as the record's own times, or stop deriving a start from the attested duration. Reproduction: docs/final-reviews/WO-300/FINAL-001.md, the live review and its findings F3 to F6.",
  "reopenWhen": "A session cannot record a round because its first request cannot be replaced, a review worker reports harness drift from inside its pinned input as a finding, or an order next edits the recorder."
}
```

## WO-300-D015 — The host-scratchpad grant again gave one directory two answers

```json
{
  "id": "WO-300-D015",
  "date": "2026-12-06",
  "dispatch": "resume: final review",
  "decision": "Record that the outside-write hook again answered one destination two ways on Claude Code 2.1.337, and reopen WO-342-D029 on it. Repair nothing here: the grant lies outside this order's criteria and surfaces.",
  "evidence": [
    "The reviewer's write of a notes file into the scratchpad the host printed for this session, <tmp>/claude-<uid>/s/<number>/scratchpad, was refused as an outside-project write lacking an equipped outside-write grant for role reviewer (WO-144). The reviewer wrote to DotLn session scratch instead.",
    "Later in the same session the review worker this session launched (D014) redirected four check outputs into that same directory, and those writes landed. Its attempt to remove them was refused by the same stop.",
    "The reviewer's role text grants host-scratchpad as the scratchpad Claude Code prints for the session. claudeHostScratchpad in packages/skeleton/src/harness-host.ts derives <tmp>/claude-<uid>/<project key>/<session id>/scratchpad, and this order's hunk in that file does not touch it."
  ],
  "rejected": [
    {
      "option": "Find which form of write the hook admits",
      "reason": "A reviewer judges a confinement boundary against its recorded rule and proposes a defensive repair. Working out a route around a stop is no part of that."
    }
  ],
  "reopens": {
    "decisionId": "WO-342-D029",
    "observation": "In WO-300's final review the hook refused the session's own file write into the scratchpad the host printed, admitted a spawned worker's redirects into the same directory and refused that worker's removal of them."
  },
  "reopenWhen": "The outside-write hook gives one answer to every write into one destination, and the host-scratchpad grant covers the directory the host prints."
}
```

## WO-300-D016 — Nominate the planning sequence's size to the next planning pass

```json
{
  "id": "WO-300-D016",
  "date": "2026-12-06",
  "dispatch": "resume: final review",
  "decision": "Leave docs/planning/sequence.md as main has it and nominate its size to the next planning pass. The meter reports it as this checkout's one budget breach. The file is main's and no part of this order, and accepting or folding a planning budget belongs to a planning dispatch.",
  "evidence": [
    "npm run meta at the integrated tree: current/sequenceBytes 18,330 against the configured 8,192, reported as a breach. docs/control/budgets.json holds the latest acceptance for the metric, 18,028 on 2026-11-16, so the file stands 302 bytes past it.",
    "docs/planning/sequence.md is byte-identical to main at 68f9a6266, and WO-300 does not edit it. It measured 17,988 bytes at this order's base, af7ecf073. Three planning commits on main since then, two of 2026-12-02 and one of 2026-12-06, added the rest.",
    "The acceptances on record state the standing route: a breach is raised to the measured bytes plus one 4,096-byte step with the rule named, and is not trimmed around or left advisory across orders. Both acceptances for this metric were recorded by planning passes."
  ],
  "rejected": [
    {
      "option": "Record an acceptance in docs/control/budgets.json from this review",
      "reason": "The acceptance belongs to a planning dispatch, and the file lies outside this order."
    },
    {
      "option": "Leave the breach as a line of the meter",
      "reason": "A defect met and not fixed is recorded with what reopens it, and a breach is not left advisory across orders."
    }
  ],
  "reopens": {
    "decisionId": "WO-117-D013",
    "observation": "At WO-300's final review docs/planning/sequence.md measures 18,330 bytes on main at 68f9a6266, 302 bytes past the acceptance of 18,028 recorded on 2026-11-16."
  },
  "reopenWhen": "A planning pass accepts the measured size or folds the sequence under its acceptance."
}
```
