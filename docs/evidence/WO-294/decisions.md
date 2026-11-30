# WO-294 decisions

## WO-294-D001

```json
{
  "id": "WO-294-D001",
  "date": "2026-11-30",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.5.1, the next patch above the observed release baseline v1.5.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.5.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "patch classification declared in docs/work-orders/WO-294-main-works-on-an-orders-worktree-whatever-its-configuration-holds-and-a-drive-starts-from-a-checkout-off-main.md"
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

## WO-294-D002

```json
{
  "id": "WO-294-D002",
  "date": "2026-11-30",
  "dispatch": "resume: next for WO-294",
  "decision": "When a drive saves a thrown failure, return the masked stop line and the account built from the record it just saved. Preserve the command's nonzero exit and the original error as its cause.",
  "evidence": [
    "The bounded case 'a thrown phase setup failure' ran the CLI with an order whose installed harness was missing. Before the change its error omitted all four account lines. After the change the output matched a separate drive why read and both called it a stopped drive with zero launches.",
    "scripts/lib/drive-session.mjs runDriveUnlocked completes the record before formatting the error. scripts/lib/drive-account.mjs accountForRecord serves the retained failure and the later why read. This addresses the first item of FUP-9c62f95113543599."
  ],
  "rejected": [
    {"option":"Read the most recent drive record after releasing its lock","reason":"A new invocation could have replaced that record before the failing caller reports it."}
  ],
  "reopenWhen": "A drive that persisted a thrown failure prints a different stop or account than its saved attempt."
}
```

## WO-294-D003

```json
{
  "id": "WO-294-D003",
  "date": "2026-11-30",
  "dispatch": "resume: next for WO-294",
  "decision": "Use an order checkout's layout for its files and the control plane's configuration for settings the drive or integration applies. Prefer the checkout on main and use the primary checkout when no worktree holds main. An order's own kit still validates its configuration.",
  "evidence": [
    "Against the implementation at b2449a332, all five command cases ran individually with node scripts/harness.mjs bounded -- node --test --test-name-pattern. The newer-kit status, drive and integration cases failed on fixtureSection. The other two failed because no checkout held main. The own-harness control passed and named fixtureSection.",
    "The later-kit fixture extends both the section names and the feature registry in the order checkout. It checks the order's kit admits the feature. The drive fixture moves the order log and gives the two checkouts different sandbox elections. The integration fixture runs main's own worktree.mjs in the subject and checks Git ancestry and retention of the local configuration.",
    "The primary-checkout fixture uses a registered target. Its stand-in host records the launch directory and phrase independently of the drive record. Each of the five scenarios passed in a bounded run after the corresponding change."
  ],
  "rejected": [
    {"option":"Accept unfamiliar sections in loadConfig everywhere","reason":"The own-harness control would lose its unknown-key diagnosis and a command could apply a configuration its kit cannot interpret."},
    {"option":"Use the control plane's layout for both checkouts","reason":"The order can relocate its log independently. Status, limits and release-close retraction checks need the order's events."},
    {"option":"Always use the primary checkout or require the operator to switch it to main","reason":"Git identifies the checkout holding main and the primary checkout separately. The fallback is needed only when no checkout holds main."}
  ],
  "reopenWhen": "An order changes the meaning of a document root, a drive reads its records from the wrong checkout, or a local command accepts an unsupported configuration."
}
```

### Sites exercised

Each case below ran individually under `node scripts/harness.mjs bounded -- node --test --test-name-pattern` against its named test file. Files under `scripts/lib/` are listed relative to that directory.

| Command or case | Sites and responsibility |
| --- | --- |
| Document-root cases in `scripts/test-configuration-root.mjs` | `config.mjs` shares the JSON, version, root and regular-file checks. `checkoutRoots`, `checkoutDocRelative` and `checkoutDocPath` resolve another checkout's layout. Local `loadConfig`, `docRelative` and `docPath` continue to apply the whole schema. |
| `drive.mjs status` and `drive.mjs WO-999` in `scripts/test-drive.mjs` | `target-worktrees.mjs` locates the target registry, clone map and pending starts under the inspected checkout's control root. `order-worktrees.mjs` selects the control plane in `resolveOrderWorktrees`. Status, routing, account, worker entry, order grants and the release-close lookup share this selection. |
| Drive with a later configuration | `drive-session.mjs` uses the control plane for sandbox, worker selection and both driven-budget stop-level reads. `runDriveUnlocked` and `launchAttempt` pass the order's roots to the budget, dispatch-event and activation reads in `process-budget.mjs`, `dispatch-bound.mjs`, `control.mjs` and `control-store.mjs`. `drive-prompts.mjs` places the native tools cache under the phase launchpad's control root. |
| Drive with the primary checkout off main | `resolveOrderWorktrees` also serves the order's canonical route. The fixture reads `local/drives/WO-999.json` under the primary checkout's configured control root after the host receives the phase in the target. |
| Main's `worktree.mjs integrate WO-998` in `scripts/test-worktree-integration.mjs` | `worktree-integration.mjs` locates its receipt, intake, projections, publication editions, decision stub and stash-drop proof in the subject. `planning-followups.mjs` uses the subject's planning path and validates both source histories against that layout during a union. Using the strict reader there produced an authored register conflict on the compatible fixture histories. |
| Integration control and closeout | `scripts/resume.mjs` refreshes the projection using the same roots as the control readers. `closeout-scope.mjs` locates the receipt, order, activation and document paths under the subject roots, and uses the control plane for repository registration. `paths.mjs` keeps authority-file containment checks when given the resolved roots. |
| Shared lookup followed by release close | Source trace from `scripts/release.mjs` `worktreeRetraction` to `readControl` shows that retractions live in the order's segment even if its target is gone. That read takes the order's roots. Release close retains its own main-branch and publication prerequisites. |

## WO-294-D004

```json
{
  "id": "WO-294-D004",
  "date": "2026-11-30",
  "dispatch": "resume: next for WO-294",
  "kind": "correction",
  "misread": "The first probe batch treated a started shell session as a finished case. Its output established no baseline. The drive fixture also lacked a source module imported by the copied CLI.",
  "meant": "Each control must run alone to a terminal result and fail on the named behavior. The fake host must leave independent evidence of one launch.",
  "changed": "The fixture manifest carries drive.mjs and the compiler's operator-control module. Each case was rerun sequentially with its exit status. An explicit host denial ends the fake phase after one launch. A plain nonzero fake-host exit exercised the driver's permitted retry.",
  "decision": "Use the five individual failing command runs and the passing strict-local control as the baseline. The root-reader checks also locate all three registry files under a relocated control root and leave a malformed worker-models file unread.",
  "evidence": [
    "The completed baseline cases and their two refusal messages are recorded in WO-294-D003. The focused off-main drive recorded two launches with a bare nonzero exit and one with the host denial.",
    "In an isolated copy of the current scripts, the local harness control passed. Replacing the strict validator inside loadConfig with defaults plus checkoutRoots made the same test fail because the command advanced to loading the harness floor and ceased to diagnose the unknown key."
  ],
  "rejected": [
    {"option":"Accept a nonzero exit as sufficient control evidence","reason":"A missing fixture dependency and a downstream harness error both exit nonzero without demonstrating the required diagnosis."}
  ],
  "reopenWhen": "A fixture starts failing on its setup or a future strictness change escapes the unknown-key control."
}
```

## WO-294-D005

```json
{
  "id": "WO-294-D005",
  "date": "2026-11-30",
  "dispatch": "resume: next, paired review round 1",
  "decision": "Fix ten distinct findings from the four independent reviews. Record the local integration counterexample as refuted by the executable comparison.",
  "evidence": [
    "The four reports judge tree 40b5c41c5b0e68cb5da40b011d0344b7782ed7cb against b2449a332dda34a9cab96b72d81b660936d24ba9. Criteria reported three findings, design five, consistency six and combined five, totaling nineteen before consolidation.",
    "The criteria reviewer reproduced the older-order and lost-grant failures with ordinary Git fixtures. The executor's single-case account test reproduced the missing prior account after git worktree add. The executor reran the up-to-date own-integration comparison, which passed both unknown-key assertions."
  ],
  "roundFindings": [
    {
      "id": "older-order-route",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "router-instructions",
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
      "id": "operator-commands",
      "finders": [
        "design",
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "drive-account-location",
      "finders": [
        "design"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "early-drive-errors",
      "finders": [
        "design"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "unavailable-main",
      "finders": [
        "criteria",
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "export-evidence-links",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "harness-journal-injection",
      "finders": [
        "consistency",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "console-control-injection",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "manifest-consumers",
      "finders": [
        "consistency",
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "own-integrate-strictness",
      "finders": [
        "consistency",
        "combined"
      ],
      "class": "none",
      "disposition": "recorded"
    }
  ],
  "rejected": [
    {
      "option": "Treat every review label as an observed regression",
      "reason": "A direct comparison exercised the exact own-integration scenario and both kits refused the unsupported key."
    }
  ],
  "reopenWhen": "An existing order loses its launch, account or grant, an installed entry point still requires the wrong checkout, or the owned integration accepts an unknown section."
}
```

- **older-order-route**. An order started before this release supplies the older main-only route. The drive refuses a valid launch on the planning primary. Compute the route with the driving kit and the order's own state, and exercise the older route in the fake-host cases.
- **router-instructions**. The contributor loadout writes both router skills and the operator's phrase selects them. Main-only instructions refuse the supported starting directory. Correct the loadout, its component pin, emitted skills and the carried operator reference.
- **operator-commands**. The run-order marker writes the operator commands page. It directs users away from a valid starting checkout. Correct the marker and regenerate that page.
- **drive-account-location**. Git can attach main in a linked checkout after an off-main drive. The bounded transition reproduced the previous account becoming unreadable. Starting with no record would also admit a second host or driver. Preserve the existing record and counter location and bind the order's lock to the repository.
- **early-drive-errors**. A completed drive writes a host selection and an ordinary re-entry can throw before creating a new attempt. The CLI omits the previous account on that path. Handle drive exceptions at the public command, keep the masked diagnosis and cover host re-entry.
- **unavailable-main**. Git retains a registered linked checkout while its volume is absent. The bounded locked-worktree probe returned the order's grant on the base and refused it on the candidate. Restore the physical fallback and keep the case.
- **export-evidence-links**. The kit exporter carries both guides and omits order evidence. Three missing Core evidence link titles admit broken links. Give them the export title, add a synthetic pinned decision to the export fixture and check the rewritten destinations.
- **harness-journal-injection**. The foreground hook fixture copies control-store.mjs and refuses the changed function signature before it can inject a read failure. Wrap the named export in the fixture and retain the observed failure assertions.
- **console-control-injection**. The console fixture copies the same source and silently admits a pass without injecting aggregate-control failure. Wrap that named export and observe execution of the fault in a file in the fixture.
- **manifest-consumers**. The fixture manifest writer can change its copy set alone. Two suite declarations omit this input and can skip its consumers. Add its exact path to both.
- **own-integrate-strictness**. The reported open failure does not reproduce. The order's own integrate on an up-to-date active order exits 1 and names fixtureUnknown on both base and candidate. worktree.mjs imports resume.mjs, whose module initializes controlPaths and docPath strictly for the executing launchpad. No additional validation is needed.

## WO-294-D006

```json
{
  "id": "WO-294-D006",
  "date": "2026-11-30",
  "dispatch": "resume: next, paired review fixes",
  "decision": "Keep the ordinary status projection when the primary checkout holds main. On a fallback or a linked main, the driver uses its own checkout observations with the order's lifecycle state, event count and plan approval. The drive lock follows the primary checkout, and a drive begun there retains its record when a linked checkout takes main.",
  "evidence": [
    "scripts/lib/drive-session.mjs driveStatus, scripts/lib/drive-route.mjs routeFacts and driveRecordRoot, and scripts/lib/order-worktrees.mjs resolveOrderWorktrees implement this selection. The order's canonical status still supplies its phase. A change of phase or event count between the two reads preserves the original observation.",
    "scripts/drive.mjs now prints the masked diagnosis followed by the last recorded account for drive errors, including refusal of a different host before a new attempt. A thrown phase failure is still saved by runDriveUnlocked. The account and cancellation readers use the same record as the driver.",
    "The installed instructions come from packages/skeleton/src/loadouts/contributor.ts. The wording correction requires a skeleton patch to 0.95.1, its exact console dependency, both workspace lock entries, and a refreshed authority edition. npm run sync regenerated the runtime, harness, operator commands, authority edition WO-294 revision 001 and publication lock. Its artifact-identity, verification and feedback checks remained current. The local release-surfaces check passed.",
    "The first revised mixed-version case compared the launched action with the deliberately obsolete route's null action. It now compares it with the driving kit's status after independently checking the order's phase. The promoted linked fixture also needed its normal bootstrap to run the copied CLI. Before bootstrap it failed on a missing compiled module."
  ],
  "rejected": [
    {
      "option": "Change the old order's scripts or reset its record when main returns elsewhere",
      "reason": "An in-flight order keeps its kit and attempt history. The new driver can observe the selected worktree and the saved account itself."
    },
    {
      "option": "Rewrite the component versions or the evidence editions as application release labels",
      "reason": "The release-surface and evidence checks select their own version axes. Only the skeleton behavior and the authority edition needed updates."
    }
  ],
  "reopenWhen": "The driving kit and the order disagree about an unchanged phase's next action, or a change of control plane loses a stored account, limit or live lock."
}
```

## WO-294-D007

```json
{
  "id": "WO-294-D007",
  "date": "2026-11-30",
  "dispatch": "resume: next, paired review round 2",
  "decision": "Repair four distinct regressions on the second reviewed tree. Keep the foreign integration subject distinct from the driving process's launchpad override, preserve the configuration filename in refusals, preserve the released linked-main account when two old records exist, and retain a linked account across a subsequent branch switch.",
  "evidence": [
    "The criteria, design, consistency and combined reports rechecked their earlier findings on 18a19eb546fb2a211adc53f4d7a7daaa5a4e4b35. Their new finding counts were two, two, zero and one. The configuration diagnosis was common to criteria and design. The own-integrate strictness finding was refuted by the executable comparison in D005.",
    "The criteria probes used the previous driver to create records on two checkouts and compared its why output with the candidate. The malformed-root comparison showed that the previous drive and the current status named dotln.config.json, while the current drive hid it.",
    "The executor applied the normal phase launchpad environment to the kept main integration test. It failed on fixtureSection before Git integration. A separate bounded case started a drive on a linked main and switched its branch, then the account incorrectly said the drive had never run."
  ],
  "rejected": [
    {
      "option": "Scan unrelated order worktrees to guess which record is newest",
      "reason": "An unrelated worktree does not own the order's drive history. The selected control plane and the primary checkout supply the existing locations and can retain the owner for a new drive."
    },
    {
      "option": "Relax the local configuration validator or clear the environment for the whole integration",
      "reason": "The invoking kit must validate its own file and the processes that regenerate the subject still need their own launchpad."
    }
  ],
  "reopenWhen": "A phase's inherited environment makes the main helper load the subject's non-root configuration, a diagnostic hides the configuration filename, or a drive reads another checkout's outdated attempt."
}
```

The configuration author produces the malformed root. The masked message hid the file needed for a valid correction. Prior and current drivers produce the account records. Picking a stale record can admit a different host or lose an attempt limit. Recover the existing selected checkout's record for old layouts and remember the linked owner under the primary's control root for newly written history. The phase launcher produces the environment that made valid integration fail. Delay local CLI layout reads until their owner needs them and pass the integration settings root explicitly.

The last account for a drive that fails while holding its lock belongs to that attempt. Capture it before the lock is released. A future event format an older driver cannot fold is outside the unchanged control-event contract tested here.

## WO-294-D008

```json
{
  "id": "WO-294-D008",
  "date": "2026-11-30",
  "dispatch": "resume: next, second-round handoff observation",
  "decision": "Track native phase entry for orders that predate the primary-checkout fallback. The current acceptance evidence exercises a fake host receiving its phase in the order worktree.",
  "evidence": [
    "The combined reviewer traced nativeProfile's Codex entry command to the order kit's drive worker-entry. A kit predating the new checkout resolver retains the older rule at that subsequent entry. This observation concerns the worker after the driver launched it.",
    "The bounded mixed-version fake-host cases independently check the actual first launch, its location and its lifecycle phrase. No operator account or live host was used."
  ],
  "followup": "Qualify the older order's Codex worker-entry and writer reservation after a drive starts off main. Reopen when the normal native entry from such a launched phase refuses solely because no checkout holds main.",
  "rejected": [
    {
      "option": "Qualify a live native worker by sending an additional operator dispatch",
      "reason": "This execution has the driver fixture and its acceptance commands. A live phase would be a separate actor and action."
    }
  ],
  "reopenWhen": "An older Codex phase starter refuses the planning-primary fallback after the launcher has delivered its lifecycle phrase."
}
```

## WO-294-D009

```json
{
  "id": "WO-294-D009",
  "date": "2026-11-30",
  "dispatch": "resume: next, second-round repairs",
  "decision": "Preserve the strict validator at the executing CLI boundary. Integration reads and regenerates the order's control projection with its document layout, while the checkout holding main supplies settings. The drive stores the owner of an account created in a linked checkout in a small ignored file under the primary's control root.",
  "evidence": [
    "scripts/resume.mjs now resolves its local CLI storage, projection and discovery paths when those paths are used. refreshControlProjection, renderOrder and legalActions accept the settings root needed by the foreign integration reader. scripts/lib/worktree-integration.mjs supplies it in regenerate. scripts/worktree.mjs validates the integrating script owner's configuration, and scripts/release.mjs retains strict validation of its command root.",
    "A bounded integration initially reproduced the inherited launchpad failure. After moving the eager local paths, it identified a second read in legalActions during projection. The completed correction passed the real main integration with DOTLN_LAUNCHPAD set to the later-kit subject, including the ancestry, retained configuration and receipt assertions.",
    "scripts/lib/drive-route.mjs driveRecordRoot uses a contained owner file for a linked account and checks its Git registration before using it. Without an owner file the linked main's existing legacy history takes precedence. scripts/lib/drive-session.mjs writes the owner under the repository-stable drive lock and captures error accounts before release. scripts/drive.mjs preserves the conventional filename on an error identified by the configuration reader.",
    "The kept account, reverse checkout transition, old-driver two-record comparison, and malformed-root refusal cases passed independently under the bounded wrapper."
  ],
  "rejected": [
    {
      "option": "Make a phase clear its launchpad environment or transplant its records into main",
      "reason": "The environment identifies the phase's real launchpad. A new pointer to a registered checkout preserves the original drive history, its counters and the expected destination."
    }
  ],
  "reopenWhen": "An inherited worker environment sends an integration read to the wrong configuration or a branch switch misattributes the owner of a saved account."
}
```

## WO-294-D010

```json
{
  "id": "WO-294-D010",
  "date": "2026-11-30",
  "dispatch": "resume: next, final combined review",
  "decision": "Fix the active plan-first target regression found in the last round. Compute the feature election and the repository's storage policy from the settings checkout, and resolve the target binding, plan documents and Git state in the order's checkout.",
  "evidence": [
    "The final combined report judged fd1f398dfefc1c3c9486332c93518b8c4419eeb5 against 18a19eb546fb2a211adc53f4d7a7daaa5a4e4b35. Its five second-round finding rechecks held.",
    "The new bounded case used the plan-first target fixture and recordTargetWorktree, the same writer the start command uses. Passing main to the whole view refused a target registered to the order checkout. The projection with the order root succeeded. The integration generator records a projection exception as pending."
  ],
  "rejected": [
    {
      "option": "Render the target's plan entirely from main",
      "reason": "The registered target, its HEAD and the proposal's files belong to the order. Feature and storage-policy elections alone belong to main for this foreign read."
    }
  ],
  "reopenWhen": "The plan-first projection reads a different target, revision or document from the subject, or a local plan-first command ceases to validate its own configuration."
}
```

The final correction changes `planFirstContext`, `planFirstView` and `planFirstDirectory` to resolve the subject's paths independently of main's feature and repository settings. The projection computes the plan once for its display and legal actions. The kept target case, the reviewer's original reproduction and the main integration with the later configuration and driven environment all passed as individual bounded cases.

## WO-294-D011

```json
{
  "id": "WO-294-D011",
  "date": "2026-11-30",
  "dispatch": "resume: next, complete-run recovery",
  "decision": "Use the checkout that supplies the integration script for the target registration and plan settings. An order running its own integration reads its own settings. A qualified invocation of main's script reads main's settings and the order's document layout.",
  "evidence": [
    "The first complete review row at 2026-11-30T03:02:10.753Z ran for 0 h 44 min at code identity de84f80cb4c3ff99a46b9cde7cf5ab84bc731ce033e19a0fb8ca0e78222fdc4e. The target-worktree start case failed. Seven later tasks were undispatched when the run stopped.",
    "The existing case 'closeout checks follow the repositories a target order changed' reproduced the failure by itself. The order's own worktree.mjs ran from the registered target directory. Its briefing saw the changed order registration with no gate, while integration used the separate main checkout's unchanged registration. The selected checks matched and the stated reason differed.",
    "The integration library now passes TOOL_ROOT to both closeout selections and the projection regeneration. The Git main checkout continues to supply its integration tip and gate-holder location."
  ],
  "rejected": [
    {
      "option": "Change the test to ignore the reason when both selections owe the same checks",
      "reason": "The operator reads that reason to determine what caused the broader gate. Its source must agree with the executing checkout's briefing."
    }
  ],
  "reopenWhen": "A target order's own integration differs from its briefing, or a qualified integration tries to validate an order's non-root configuration."
}
```

## WO-294-D012

```json
{
  "id": "WO-294-D012",
  "date": "2026-11-30",
  "dispatch": "resume: next, complete-run recovery",
  "decision": "Repeat the complete review at the same code identity, concurrency and time limits after two discovery subprocesses timed out. Both original cases passed individually, and the previous complete run's skeleton suite passed.",
  "evidence": [
    "The second complete row at 2026-11-30T04:13:33.549Z executed all 123 tasks and 45 of 46 suites passed. Its code identity was 6efc114a66e546fa6fb6d7c9db1d5a0129a517c5a22150dbcc41c8f42ee56f01. target-worktree and all the previously undispatched suites passed.",
    "In packages/skeleton/dist/test/discovery.test.js the repository defaults case and the real npm lifecycle case timed out at the existing five-second discovery subprocess limit. They took 5.013 and 5.008 seconds. Individually under the bounded wrapper they passed in 1.657 and 2.265 seconds. Discovery's implementation and tests have no changes from the merge base.",
    "Both complete runs started the skeleton task with the same five companion suites and load factor 16. The first run passed skeleton. The recorded concurrency distinguishes the gate from the individual probes, but it does not establish the cause of either timeout. WO-276-D150 and D151 record the earlier intermittent lifecycle timeout and its follow-up."
  ],
  "rejected": [
    {
      "option": "Raise the production discovery deadline, replace the npm lifecycle check or claim the individual successes as the complete run",
      "reason": "The observations establish two timeouts, not a cause for a production change. The complete selection is still owed."
    }
  ],
  "reopenWhen": "A fresh complete run again times out in the discovery cases, or an isolated or matched-load reproduction identifies a cause."
}
```

## WO-294-D013

```json
{
  "id": "WO-294-D013",
  "date": "2026-11-30",
  "dispatch": "resume: next, document-gate recovery",
  "decision": "Send a First steps reader to the execution guide for checkout selection. Keep the decision citation in the kit guide's standing section about the merge and release close, where a reader needs to distinguish the checkout holding main from the checkout holding an existing drive account.",
  "evidence": [
    "The document gate at 2026-11-30T04:30:03.693Z named one docs-check failure. The First steps entry point in docs/KIT.md linked directly to the order's decisions. docs/control/documents.json declares that whole section an entry point.",
    "The entry point now links to the execution guide's Operator resume phrases section, which describes the fallback and cites the decision. The kit's merge section carries the marked Checkout selection link. The export's carried-guide test in scripts/test-launchpad-export.mjs reads the parsed links in both documents and expects the marked link to resolve to UPSTREAM.md in an export."
  ],
  "rejected": [
    {
      "option": "Drop the evidence citation from the exported kit guide",
      "reason": "The standing merge section can carry the same navigable citation to the source of the checkout rule without placing a record in First steps."
    }
  ],
  "reopenWhen": "The document gate again finds a direct record in the entry point, or a carried guide's checkout citation no longer resolves in an export."
}
```

## WO-294-D014

```json
{
  "id": "WO-294-D014",
  "date": "2026-11-30",
  "dispatch": "resume: verify",
  "decision": "The verifier judges the seven criteria met at code identity 6efc114a66e546fa6fb6d7c9db1d5a0129a517c5a22150dbcc41c8f42ee56f01 and fails VER-001 on one regression against main in what the change adds. After Git removes a linked checkout that held main and in which a drive began, drive status, drive why and the drive refuse from the control plane, and the refusal names no checkout to restore. The implementation is left unchanged.",
  "evidence": [
    "docs/verifications/WO-294/VER-001.md: the criterion judgments, the finding and its repair rule, and the limits.",
    "docs/evidence/WO-294/verification-001-probes.md, F1: the sequence run with the kit's own fixture and stand-in host on the candidate and on the base's product code. On the base the three commands exit 0 and the drive launches again. On the candidate each exits 1 with the line Restore the registered checkout holding the drive account for WO-999, and the order's own status reads dispatch-refused.",
    "scripts/lib/drive-session.mjs, runDriveUnlocked: a drive that keeps its record outside the primary checkout writes the owner record there. scripts/lib/drive-route.mjs, driveRecordRoot: every reader of the record throws when the owner record names a checkout Git's registry no longer lists. driveStatus, readDriveAccount, routeFacts and requestDriveStop all read through it.",
    "The order's release classification says no refusal is added, and neither write-back describes this one. The three review rounds judged the owner record across a branch switch and never across a removal."
  ],
  "rejected": [
    {
      "option": "Board the refusal as a follow-up and pass",
      "reason": "The order returns to repair on a regression against main on supported input. The drive writes the owner record itself, a linked checkout on main is a place the changed guides tell the operator to start a drive, and removing it is an ordinary way for the primary to return to main, which Git refuses while another checkout holds the branch."
    },
    {
      "option": "Judge a criterion unmet on it",
      "reason": "No criterion's scenario holds a linked checkout on main. Each named scenario passes alone on the candidate and fails on the base as its control says."
    },
    {
      "option": "Count the refusal as one that names its remedy",
      "reason": "It names an action and not its object. No command prints the path the owner record holds, and drive why, which the same output sends the reader to, stops on the same line."
    }
  ],
  "reopenWhen": "A repair changes how a drive finds its record, or the operator records that a drive begun in a linked checkout on main is outside what the kit supports."
}
```

The repair rule: an owner record that names a checkout Git no longer registers does not stop the control plane. Status and why answer and a drive can start, as on `main`. Where a refusal stays for a checkout that is registered and unavailable, it names that checkout's path. A kept case in `scripts/test-drive.mjs` removes the linked checkout after a drive began there.

## WO-294-D015

```json
{
  "id": "WO-294-D015",
  "date": "2026-11-30",
  "dispatch": "resume: fix, VER-001",
  "decision": "Use a linked owner's account while Git registers the checkout and it holds the record. If Git removes the checkout, use the ordinary lookup in the current control plane and then the primary checkout. Keep status and why read-only. A drive that writes its replacement account in the primary clears the obsolete owner file under the drive lock. A registered checkout that goes offline retains its account and the refusal identifies its path relative to the primary.",
  "evidence": [
    "VER-001 F1 used the drive's own writer and git worktree remove. The new removal case in scripts/test-drive.mjs reproduced its exit 1 on the first status read before the repair. With the repair, status returns active and next, why reports the missing account, and the stand-in host records one delivery of resume: next in the order worktree on each side of removal. A fresh checkout at the former path leaves the replacement account readable.",
    "The offline-owner case initially reproduced the refusal with no path. With the repair, status, why and the drive identify the locked checkout. Remounting it restores the original account. The existing two-account case also ran alone. With both records present the linked account reports Codex and the primary account reports Claude. Removing the linked checkout exposes the surviving primary account.",
    "In a bounded comparison, the order worktree ran the drive-route.mjs reader from the failed verification checkpoint and the primary ran the repaired driver. The order's status recorded dispatch-refused after removal. At the same phase and event count the control plane returned next. driveStatus rereads routing facts when the primary holds an owner file.",
    "driveRecordRoot in scripts/lib/drive-route.mjs serves routeFacts, readDriveAccount, the drive writer, its cancellation watcher and requestDriveStop. Each uses the selected checkout's document roots. scripts/lib/drive-session.mjs keeps the existing repository-wide lock and changes the owner file only in the writer.",
    "Product 07 and the kit guide describe both outcomes. scripts/lib/launchpad-fixture.mjs supplies the synthetic source decision heading for the new guide link. scripts/test-launchpad-export.mjs checks that the carried guide links to its pinned upstream source."
  ],
  "rejected": [
    {
      "option": "Keep the original refusal or bypass the owner only for status",
      "reason": "The failed verification reproduced the refusal in status, why and a real drive invocation. All three depend on the same account selection."
    },
    {
      "option": "Move every account to the primary checkout",
      "reason": "The two-account fixture shows that a primary-only read can select an older host. Preserving the selected history during a move would also require migrating its counters, retained streams and stop file. Using the existing locations preserves those inputs for a registered owner."
    }
  ],
  "reopenWhen": "A checkout removal, remount or reuse of a checkout path makes a surviving drive account unreachable, routes the order from stale facts, or assigns an attempt to the wrong account."
}
```

## WO-294-D016

```json
{
  "id": "WO-294-D016",
  "date": "2026-11-30",
  "dispatch": "resume: fix, combined repair review",
  "decision": "Bind a linked drive owner to its Git worktree registration. The writer places one empty marker for the order in that registration and records its name in the primary checkout. Git keeps the marker across branch switches, moves and temporary loss of the volume. Git removes it with the registration. A typed error carries the relative path of an offline owner through the drive CLI.",
  "evidence": [
    "The default combined reviewer judged tree ec143e4f6460a8b91efac788bfd991742c13e06f against the VER-001 tree. Both findings were closed failures on ordinary inputs from the drive writer and Git. Both were fixed. The report is under docs/control/local/reviews/WO-294/repair-3/since-b32b9a810827/round-1-combined.md.",
    "First finding: after Git removed the account owner, the reader initially returned next. Git then registered a new checkout at the same path. Taking that empty checkout offline made the reviewed reader refuse again before a replacement drive had run. The retained removal case now recreates the locked offline checkout at that point. The stand-in records the second phase launch and restoring the empty checkout leaves the primary's account intact.",
    "The new marker costs one empty file per linked registration and order. The writer verifies the Git administrative directory against the primary's common directory. The reader follows Git's gitdir back-pointer for a marked registration and checks the returned path against the worktree list. A removed registration supplies no owner. The two-account fixture also moves the genuine owner, reuses its old path and removes the moved owner. Its account follows the move and the older primary account returns after removal.",
    "Second finding: the generic absolute-path mask shortened the valid relative path ../drive-/worktrees/main in the drive's error. The fixture now uses a nested path with punctuation and a space. Status, why and the drive all identify the same relative location. Only the internally constructed unavailable-checkout error uses that text directly.",
    "The two independent failure probes passed when replayed after correction. The reviewer's replacement probe uses a fixture without an installed phase harness and reaches its setup error after saving the primary account. The retained test installs the harness and proves delivery to the stand-in. The mixed-version probe also passed with the earlier reader in the order checkout."
  ],
  "rejected": [
    {
      "option": "Use the checkout path or the administrative directory name alone",
      "reason": "Git can reuse both names. The independent reproduction distinguishes a new registration from the offline registration that actually held the account."
    },
    {
      "option": "Make the generic error masker less strict for all paths",
      "reason": "Only the checkout diagnostic constructs its path relative to a known root. Other exceptions can contain arbitrary absolute paths."
    }
  ],
  "reopenWhen": "A registered owner loses its account across a move or remount, a replacement checkout inherits ownership, or any of the three drive commands obscures the relative recovery path."
}
```

The earlier path-only owner format remains readable. Until a drive next writes in that linked checkout, its saved path is the available evidence of ownership. If the path is registered but offline, restoring it lets the reader inspect the account. The previous [repair decision](#wo-294-d015) records ordinary fallback and the mixed-version route comparison.

## WO-294-D017

```json
{
  "id": "WO-294-D017",
  "date": "2026-11-30",
  "dispatch": "resume: verify",
  "decision": "The verifier passes VER-002. The seven criteria are met at code identity 770fb909ea23999a8ad6a730a7dff4973f0c7a88a222f8bac9e5d83c853e12cf. VER-001's F1 no longer reproduces: after Git removes the linked main checkout a drive began in, drive status, drive why and the drive answer from the control plane as on main. No new finding blocks, and none is boarded.",
  "evidence": [
    "docs/verifications/WO-294/VER-002.md: the criterion judgments, the earlier finding and the limits.",
    "docs/evidence/WO-294/verification-002-probes.md: each criterion's case and the repair's kept cases passing alone, VER-001's kept F1 probe run unchanged against the subject, and four variations on the repair with their sources (a checkout deleted by hand and pruned, removal while the primary stays off main, a new linked main elsewhere, and a linked main created with relative paths).",
    "The complete npm test -- --review row of 2026-11-30T07:57:52.712Z passed 46 suites at the subject's code identity, read through scripts/lib/gate-reuse.mjs coveringGateCheck with the review selection that npm test -- --review --list --selected prints.",
    "scripts/lib/drive-route.mjs driveRecordRoot, recordedCheckout, linkedDriveOwner and DriveCheckoutUnavailable; scripts/lib/drive-session.mjs driveStatus and runDriveUnlocked; and scripts/drive.mjs were read whole in the repair's diff from VER-001's tree. Their readers are routeFacts, readDriveAccount, the drive writer, the cancellation watcher and requestDriveStop, which only a fixture calls."
  ],
  "rejected": [
    {
      "option": "Return the repair because a path-only owner record keeps the path-reuse refusal that D016 removed for new records",
      "reason": "No release writes an owner record: scripts/lib/drive-route.mjs at v1.4.0, v1.4.1 and v1.5.0 has no driveOwnerPath. Only this order's candidate before the repair wrote the path-only form, so this is no regression against main. D016 records its behavior, and product 07 describes it."
    },
    {
      "option": "Board the repair review's two design notes: write the owner file after the first account save, and pass one record root to both the drive and its watcher",
      "reason": "Neither was reproduced, and neither breaks a criterion or behavior main had. Reading the code, an owner file whose registered checkout holds no account is passed over by driveRecordRoot, which falls back to the control plane and then the primary. Both lookups run under the same drive lock."
    }
  ],
  "reopenWhen": "From the control plane, a drive command stops on an owner record after Git removed its checkout. Or a registered owner's account is not found after a branch switch, a move or a remount, or a probe in verification-002-probes.md fails at a later code identity."
}
```

## WO-294-D018

```json
{
  "id": "WO-294-D018",
  "date": "2026-11-30",
  "dispatch": "resume: final review",
  "decision": "Fix three passages of the changed guides in the review. The kit guide's section on a routed run's stops gets back its opening sentence, which says what a routed run stops for. That section now says which checkout is the drive's control plane before it uses the words, and First steps names the two checkouts plainly. Product 07 says the primary checkout records a linked owner's path and Git registration, and no longer describes an older record that names a path alone.",
  "evidence": [
    "The diff of docs/KIT.md from b2449a332 at the verified tree: the write-back to When a routed run stops replaced the section's first sentence, and that section and First steps both said control-plane checkout. The kit guide at the base does not hold those words, and the verified text defined them nowhere.",
    "git grep driveOwnerPath v1.5.0 -- scripts/lib/drive-route.mjs scripts/lib/drive-session.mjs finds nothing, so no release wrote an owner record. The form that names a path alone exists only in this order's checkpoints before its repair, as WO-294-D017 found for v1.4.0, v1.4.1 and v1.5.0.",
    "After the edits npm run sync reported the publication lock stale and regenerated it, and reported its other seventeen rows current. npm run publication:check then reported both editions current with 265 of 265 headings indexed.",
    "The export case that reads both guides' links, 'WO-074 criterion 1: the scripts are byte-identical to UPSTREAM.md's commit, the manifest hashes verify, and the manifest lists every kit file and no seed' in scripts/test-launchpad-export.mjs, passed alone under the bounded wrapper after the edits. No link or label changed."
  ],
  "rejected": [
    {
      "option": "Return the order to repair for the wording",
      "reason": "Each passage is inside a write-back the order declares and each fix is a sentence. A repair and a third verification would spend hours to reach the same text."
    },
    {
      "option": "Pass with the passages as verified",
      "reason": "The kit guide is carried into every instance. Its reader would meet a term nobody defined and miss the sentence that says what a drive stops for. Product 07 would tell a maintainer of a record form no released kit wrote."
    }
  ],
  "reopenWhen": "A reader of the kit guide's section on a routed run's stops, or of product 07's paragraph on a drive's control plane, cannot tell where to start a drive or where its account is kept."
}
```

## WO-294-D019

```json
{
  "id": "WO-294-D019",
  "date": "2026-11-30",
  "dispatch": "resume: final review",
  "decision": "Board the reader of an owner record that names a path and no Git registration. recordedCheckout in scripts/lib/drive-route.mjs still accepts that form, and one case in scripts/test-drive.mjs writes it by hand. No released kit wrote it. For that form alone the lookup keeps the refusal after a checkout's path is reused, which WO-294-D016 removed for a record that names its registration. It fails no criterion and breaks nothing main had, so it does not block.",
  "evidence": [
    "scripts/lib/drive-route.mjs, recordedCheckout: a record without a registration returns its path, and driveRecordRoot then refuses when that path is registered and its checkout is unavailable.",
    "scripts/test-drive.mjs, 'a drive started on the primary keeps its account when a linked checkout takes main': the case writes an owner record holding only a worktree path before its second drive.",
    "git grep driveOwnerPath v1.5.0 -- scripts/lib/drive-route.mjs scripts/lib/drive-session.mjs finds nothing. linkedDriveOwner, the one writer at the reviewed tree, always records the registration.",
    "WO-294-D017 judged the same branch as no regression against main. This review agrees and records the cleanup."
  ],
  "followup": "Remove the branch of recordedCheckout in scripts/lib/drive-route.mjs that accepts an owner record without a Git registration, and the hand-written record of that form in the case 'a drive started on the primary keeps its account when a linked checkout takes main' in scripts/test-drive.mjs, so every owner record the drive reads names its registration.",
  "rejected": [
    {
      "option": "Remove the branch in this review",
      "reason": "It is a source change in the lookup every drive command reads. It would owe a new complete run of about 0 h 50 min for code no supported input reaches."
    }
  ],
  "reopenWhen": "A released kit is found to have written an owner record without a registration, or an order that edits driveRecordRoot or recordedCheckout activates."
}
```

## WO-294-D020

```json
{
  "id": "WO-294-D020",
  "date": "2026-11-30",
  "dispatch": "resume: final review",
  "decision": "The final review passes FINAL-001 at code identity 770fb909ea23999a8ad6a730a7dff4973f0c7a88a222f8bac9e5d83c853e12cf. Integration took in nothing, since the worktree is not behind main at b2449a332. The seven criteria are met, VER-001's F1 does not reproduce, and the release surfaces agree on v1.5.1 with @dotln/skeleton 0.95.1. Three follow-up findings are listed: two fixed in the review (WO-294-D018) and one boarded (WO-294-D019). Four pending follow-up rows this change met are disposed, and the other matched rows are left as they are.",
  "evidence": [
    "docs/final-reviews/WO-294/FINAL-001.md: the criterion judgments, the findings and the limits.",
    "npm run worktree -- integrate WO-294 printed that the worktree is not behind main. gateCodeIdentity on the tree after the review's document edits returns the identity of the complete review row recorded at 2026-11-30T07:57:52.712Z, which passed 46 required suites with none unrun.",
    "Each criterion's named case, the repair's three kept cases and the boy-scout case passed alone under the bounded wrapper. VER-001's kept F1 probe, extracted unchanged (SHA-256 ee0eb5531127d34735c59f0dd27fdbd5f9e77d01ee7494c54a17cb985e2ea11f), exits 0 at each of its steps against this tree.",
    "On this repository the released kit in the main checkout refuses drive status WO-288 on the key kinds. This tree's drive.mjs status WO-288, run with the main checkout as its launchpad, exits 0 and prints repairing.",
    "git ls-remote --tags origin lists v1.5.0 as the newest v1.5 tag. npm run release -- check-surfaces --local and node scripts/harness.mjs check pass.",
    "npm run plan -- followups --touching listed 37 rows. The batch applied to the register keeps FUP-9c62f95113543599, FUP-5041854090e212ca and FUP-0b9d1ba5052aa2b7 deferred, each with what this order did, and sets FUP-006dca0456304cdc to open."
  ],
  "rejected": [
    {
      "option": "Fail the review on the three passages of the guides",
      "reason": "No criterion is unmet and nothing main had is broken. A finding outside the criteria is a follow-up by rule, and the passages were corrected in place."
    },
    {
      "option": "Run the complete gate again before passing",
      "reason": "The review changed documents only. The code identity is the one the passing complete row judged, so the document gate alone is owed."
    }
  ],
  "reopenWhen": "After the merge, status or a drive run from main against a worktree whose configuration holds a key main does not know still fails, or a drive does not start while no worktree holds main."
}
```
