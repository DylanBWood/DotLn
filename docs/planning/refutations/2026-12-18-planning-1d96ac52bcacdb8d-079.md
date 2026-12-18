# Plan refutation — 2026-12-18-planning-1d96ac52bcacdb8d-079

Subject: `sha256:688e43eda158492c86d087b3d0e8929dbeefe233439a34996e4b76bed44ae88d` at committed revision `5767982fd93c1a9453c2487e9eb2a1494ed6eec7`.

Pass: `planning-1d96ac52bcacdb8d` (planning). Verdict: **misaligned**.

Transport: `codex-cli-exec`; harness version: `0.179.0`; model: `gpt-6.3-astra`; effort: `max`. Selection source: host-launch; effective model and effort: unknown.

Dispatched: 2026-12-18T17:19:26.790Z. Completed: 2026-12-18T17:26:56.889Z. Local-terms list: **present**.

The subject was compiled from committed vision sections, the roles table, capability rows, and order title/objective/criteria/non-goals. Planner narrative, ledger, earlier verdicts, and model tools were excluded. The host created an empty scratch working directory for this one-shot episode.

This verdict evaluates a planning horizon; it does not verify implementation or confer operator decision authority.

## Validated result

```json
{
  "schemaVersion": "plan-goal-review-v1",
  "orders": [
    {
      "workOrderId": "WO-344",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Supports C2 and operator control of R. WO-301-D023 records a message held across 23 tool calls and a forced send. The compiled cost table has null metrics for all 30 proposed orders. None of the five historical trap series flags reopening.",
      "systemTraps": "Native-delivery checks limit policy resistance and escalation through duplicate replies. Conditional transcript reads conserve shared context. Timing and origin controls check drift. The owner can remove the reply rule, limiting incumbency. The operator's burden falls when resends cease. Counting injected messages alone invites rule beating and rewards the wrong goal if the session ignores a stop.",
      "removalBalance": "No larger code removal. The estimate adds 90–130 lines and deletes none. Avoiding forced sends has a recorded benefit, with its recurring value unmeasured.",
      "failureBehavior": "An absent transcript preserves the old hook result without error. Existing diagnostics and CLI binding survive. The handover also runs after a failed tool call and introduces no tool refusal.",
      "findings": [
        {
          "criterionId": "criterion:1",
          "kind": "known-issue",
          "reason": "The control describes row 10 as holding at a base that performs no handover. That row positively requires both held messages in order. An empty result cannot establish that behavior.",
          "evidence": null,
          "reopenWhen": "The recorded base run of the two-message fixture produces no ordered handover, contrary to the stated control."
        },
        {
          "criterionId": "criterion:2",
          "kind": "known-issue",
          "reason": "The fixtures establish the wording delivered to the session. Once-only handling also depends on what happens when the native queue subsequently delivers the same message.",
          "evidence": null,
          "reopenWhen": "A session trace associates one handed-over message with a second answer or repeated action after native delivery, or shows the session continuing after receiving its stop instruction."
        }
      ]
    },
    {
      "workOrderId": "WO-353",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Supports H publication, including the S update route and B planning publication. NoOp preserves fourteen incomplete instructions, five spellings, near-miss handling and the reviewer instruction to end a turn.",
      "systemTraps": "One record-derived command reduces policy resistance and escalation through retries. Reusing it across callers conserves shared attention and removes transcription burden. Branch-history fixtures check drift. Keeping explicit forms available limits incumbency. Admission checks resist rule beating. The showrunner needs the authorized publication and its evidence, so command acceptance alone would be the wrong goal.",
      "removalBalance": "The Cost line identifies substantial repeated procedure removed against 180–240 added lines. It gives no comparable measurement establishing a larger removal.",
      "failureBehavior": "Unsupported alterations receive no replacement command. Failed review, wrong order, changed working directory and a correction retain admission checks. Missing bodies and unresolved terms can still refuse publication with a recovery instruction.",
      "findings": [
        {
          "criterionId": "criterion:4",
          "kind": "known-issue",
          "reason": "Admission of the bare publish establishes permission to publish. It does not establish that a redirected command would have started or that its requested output file was dispensable. Announcing the dropped redirect exposes the difference without preserving its effect.",
          "evidence": null,
          "reopenWhen": "A recorded rewrite publishes despite an original redirect that could not be opened, or leaves a required publication evidence file absent."
        }
      ]
    },
    {
      "workOrderId": "WO-354",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Supports H and the final-review evidence consumed at publication. NoOp retains style scoring, two hand-authored documents per final review and acceptance of manually changed bodies that retain the expected shape.",
      "systemTraps": "Replacing scoring reduces policy resistance and escalation, although field limits introduce fresh stops. Shared renderer use saves authoring context and reviewer burden. Versioning and deterministic output check drift. An editable forms file limits incumbency. Waiver visibility and byte comparisons resist rule beating. Consistent headings alone would be the wrong goal for a showrunner deciding whether to merge.",
      "removalBalance": "Yes on estimated production lines. Removing 904 against adding 320–420 saves 484–584, alongside 885 test lines, two gate rows and one stop. The 18,211 words moved into records remain a storage and reading cost.",
      "failureBehavior": "Older open reviews retain their first-version route. New records with invalid fields, missing renders or altered publication bodies refuse with field names or a render command. This is a new mandatory form boundary with recovery, not automatic degradation.",
      "findings": [
        {
          "criterionId": "criterion:4",
          "kind": "known-issue",
          "reason": "Publish-time comparisons cover PR.md and TARGET-PR.md. The listed release-note checks establish structure and repeatable rendering, leaving the semantic identity of the upgrade text distributed by WO-351 less well evidenced.",
          "evidence": null,
          "reopenWhen": "A published release's upgrade item differs from the bound reviewer's rendered item while the publication checks pass."
        }
      ]
    },
    {
      "workOrderId": "WO-355",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "B and E maintenance support. The graph shows no delivery gate blocked by comment style. NoOp retains a writer-dependent convention and a reader that throws on the recorded single-channel failure cases.",
      "systemTraps": "Owner-selected levels temper policy resistance and escalation from style refusals. Changed-line scope protects shared gate time. A bounded restart limits recovery burden. Base-relative checks prevent drift into judging unrelated code. Owner choice limits incumbency. Short compliant messages can still be useless, creating rule beating and the wrong goal if uniformity displaces intelligibility.",
      "removalBalance": "No larger removal is established. One rule and unspecified comments are removed against 190–250 production lines plus cases. The historical guard-refusal series cannot price this new check.",
      "failureBehavior": "Advise and off preserve progress. Refuse can stop a changed line, and strengthening the level invalidates an earlier row before completion. Closed publication retains its recording. One EBADF is retried, persistent failure and EIO still throw.",
      "findings": [
        {
          "criterionId": "criterion:2",
          "kind": "known-issue",
          "reason": "Word and punctuation limits can reward a refusal that omits the failing path, relevant value or recovery command. The tester's observable is a lexical property, while the maintainer needs actionable information.",
          "evidence": null,
          "reopenWhen": "A compliant replacement loses a previously available recovery detail and a session or operator has to rediscover it."
        }
      ]
    },
    {
      "workOrderId": "WO-356",
      "verdict": "aligned",
      "criticalPathAndNoOp": "Supports B evidence integrity and E handoff, verification and review. NoOp requires a report repeating each phase record and separate prose around each decision.",
      "systemTraps": "Dispatch-version compatibility reduces policy resistance. One record conserves shared context and removes duplicate authoring burden. Re-rendering provides recovery without escalating to another judgment. Historical records remain readable, limiting incumbency. Explicit unfinished duties check drift. Digest checks resist rule beating, and a blocking finding still determines failure, keeping report completion from becoming the wrong goal.",
      "removalBalance": "The recurring removal is credible across every phase. The 200–270 added lines and revised record format have no measured comparison with the displaced writing time.",
      "failureBehavior": "Older dispatches retain their version. Unanswered duties and malformed fields refuse, while a declared unfinished duty with its reason remains visible. Edited reports fail comparison or digest checks and identify the regeneration command.",
      "findings": []
    },
    {
      "workOrderId": "WO-357",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Supports B planning and the product lead's durable account of intent. NoOp retains eleven empty headings, manual layout, and a stale-cost-table diagnosis that reaches the refuter before the planner.",
      "systemTraps": "Existing-reader compatibility reduces policy resistance and migration escalation. Rendering saves shared authoring attention but adds anchor maintenance. Journal coverage removes operator reminder burden. Header and criterion comparisons check drift. Preserving current readers limits lock-in to one authoring format. A resolvable citation can still enable rule beating. Evidence relevance and answered intent are the goal.",
      "removalBalance": "The skeleton, template and repeated layout work are named removals. No evidence establishes that they exceed 220–300 new lines, two commands and an anchor check.",
      "failureBehavior": "Invalid new records refuse with localized diagnostics. Previously filed orders remain readable. Missing answers and a stale cost table are surfaced to planning. No fallback to hand-layout is specified for a failed new renderer.",
      "findings": [
        {
          "criterionId": "criterion:1",
          "kind": "known-issue",
          "reason": "The anchor check establishes that a line exists at the base. It cannot establish that the line supports the claim or that the stated control discriminates between working and broken behavior.",
          "evidence": null,
          "reopenWhen": "A rendered order passes the check with a citation that its verifier demonstrates is unrelated to the claim, or a control that cannot fail under its stated fault."
        }
      ]
    },
    {
      "workOrderId": "WO-358",
      "verdict": "aligned",
      "criticalPathAndNoOp": "Supports C2 actor provenance and B/E phase completion. NoOp keeps five flags, a repeated verdict and a second actor transcription at each completion.",
      "systemTraps": "Explicit flags limit policy resistance and host incumbency when readback is unavailable. One event reduces shared context and transcription burden. Conflict diagnostics prevent escalation through ambiguous retries. Cross-host fixtures check drift. Rejecting conflicting values without appending an event resists rule beating. Accurate attribution remains the goal even when a longer command is necessary.",
      "removalBalance": "A concrete recurring removal against 90–130 added lines. Its lifetime saving is unmeasured, and the command inventory adds upkeep.",
      "failureBehavior": "Missing readback identifies the missing value and the full-flag route still works. Conflicting verdicts or actors refuse without recording an event. This preserves the old manual route while protecting attribution.",
      "findings": []
    },
    {
      "workOrderId": "WO-345",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Supports R dispatch continuity within A authority. NoOp retains two false stops in five days, involving 5 h 17 min and 16 h 11 min of misclassified waiting. The second caused a refused phrase, 6 min 33 s of diagnosis and a forced message.",
      "systemTraps": "Post-stop operator provenance limits policy resistance and unauthorized escalation. Cross-session accounting protects shared capacity. An explicit extension avoids operator diagnosis burden. Open-call controls check drift. The retained capture route limits incumbency. Excluding driven phrases resists rule beating. Accurate worked time is the goal, and silence is an imperfect proxy.",
      "removalBalance": "The incident record makes a strong recurring case for removing the idle test and adding 60–90 lines. The misclassified waiting time is not recovered labor. A larger net saving remains unmeasured.",
      "failureBehavior": "Without a qualifying post-stop phrase the bound continues to refuse. The capture-file route remains available. Drive launches cannot accept an overrun, and no phrase releases the third-failed-judgment hold.",
      "findings": [
        {
          "criterionId": "criterion:1",
          "kind": "known-issue",
          "reason": "The meter distinguishes open tools from sufficiently long gaps between journal entries. Those observations can diverge from actual work during a silent computation or a tool blocked on input.",
          "evidence": null,
          "reopenWhen": "A timestamped activity record shows sustained work deducted as idle, or a blocked open call charged as work sufficiently long to cause another false stop."
        }
      ]
    },
    {
      "workOrderId": "WO-346",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Supports B evidence execution and E review throughput. NoOp retains a serial resume preflight that grew from 2.8–3.8 minutes to 13.5–14.0 minutes in the cited runs, paid at handoff, verification and final review.",
      "systemTraps": "Preserving suite selection limits policy resistance and workaround escalation. Parallel tasks consume shared memory and CPU. Isolated environments reduce operator diagnosis burden. Exactly-once selection checks drift and rule beating. Separate timings permit comparison with the incumbent schedule. Shorter preflight alone would be the wrong goal if total completion time worsens.",
      "removalBalance": "Four shell lines and one import are smaller than 20–40 added lines. Removing roughly ten minutes of serialized execution is a credible operational benefit. End-to-end savings depend on contention.",
      "failureBehavior": "The lifecycle preflight remains. The separated files still run under complete and named selections, with ordinary test failures retained. No automatic return to serial chaining is specified.",
      "findings": [
        {
          "criterionId": "criterion:1",
          "kind": "known-issue",
          "reason": "Task expansion establishes coverage and placement. WO-317 records discovery checks that exceed five seconds under gate load while taking about two seconds alone. Additional concurrency can transfer waiting into retries.",
          "evidence": null,
          "reopenWhen": "Complete-run records show the newly concurrent tasks coinciding with renewed discovery timeouts, memory stops or longer overall gate completion."
        }
      ]
    },
    {
      "workOrderId": "WO-359",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "No named critical-path gate depends on converting existing comments. This extends B maintenance consistency. NoOp retains mixed conventions across the existing tree, with no recorded delivery delay attributable to them.",
      "systemTraps": "A repository-wide rewrite can provoke policy resistance and merge escalation. Review of thousands of edits consumes shared attention. Token comparison limits executable drift but cannot recover lost explanations. A single approved style favors the incumbent convention. Readers may inherit rediscovery burden. Comment counts invite rule beating and make uniformity the wrong goal when rationale disappears.",
      "removalBalance": "Yes in comment volume, with about 6,300 removed and 3,400 rewritten and no production code added. The Cost line does not establish a larger maintenance benefit than the review and information-loss costs.",
      "failureBehavior": "A nonconforming selected file fails the check and a changed non-comment token is reported. Shell files retain their narrower rules. There is no automatic restoration of explanatory material.",
      "findings": [
        {
          "criterionId": "criterion:2",
          "kind": "known-issue",
          "reason": "Equal non-comment tokens do not establish preservation of operational rationale or comment directives. WO-317 relies on an existing comment to explain the prompt hook's four child bounds, replay allowance and remaining 90 seconds.",
          "evidence": null,
          "reopenWhen": "The rewrite removes the only accessible derivation of a live constraint or changes a tool directive while the token comparison passes."
        }
      ]
    },
    {
      "workOrderId": "WO-307",
      "verdict": "aligned",
      "criticalPathAndNoOp": "Directly supports B evidence reading, U status and E verification. The base probes record a waiter exiting 2 after a passing run, following unrelated markers and printing another run's passing row after the selected run failed.",
      "systemTraps": "Separating reads from producers resolves policy resistance and prevents reservation escalation. Cold reads conserve shared resources and remove manual run correlation. Scope and tree identity check drift. Explicit producer forms preserve alternatives. Unique writer attribution resists rule beating. Reporting the selected run's actual outcome keeps the tester's goal distinct from obtaining a green row.",
      "removalBalance": "No larger code deletion. Approximately 18 lines are removed against 90–110 added. Avoided runtime preparation and transient reservations are concrete benefits whose aggregate cost awaits measurement.",
      "failureBehavior": "Corruption yields unavailable, ambiguity and timeout exit 2, and an absent result provides a producer hint. Observation starts nothing. Existing producer checks and the stop route remain intact.",
      "findings": []
    },
    {
      "workOrderId": "WO-348",
      "verdict": "aligned",
      "criticalPathAndNoOp": "Supports C2, B and E by making the instructions match the admitted operations. NoOp retains the scratchpad finding seen in six of seven final reviews, three refused review returns, three malformed dispatch fields and fifteen entries attributed to core by two instances.",
      "systemTraps": "Correct command examples reduce policy resistance and retry escalation. Replacing existing sentences bounds shared context growth. Explicit host and root differences limit incumbency. Matching generated text to the actual behavior checks drift and reduces correction burden. Literal assertions can be gamed if implementations change independently. The relevant goal is successful authorized use.",
      "removalBalance": "The estimate adds fewer than 900 bytes across fourteen roots and fewer than 40 lines elsewhere. The historical recurrence makes the procedural removal credible, although a larger measured net saving is unavailable.",
      "failureBehavior": "Commands, grants and guards retain their present behavior. Missing or stale guidance leaves the prior operational boundary in place. New fixture failures expose stale instructions during verification.",
      "findings": []
    },
    {
      "workOrderId": "WO-347",
      "verdict": "aligned",
      "criticalPathAndNoOp": "Supports B gate capacity and R host operation. NoOp leaves an instance restoring capacity with a scratch script importing the host lock and writer, with no clear indication when the setting has been derived again.",
      "systemTraps": "The existing lock prevents policy resistance between a running lane and a settings change. Visible provenance reduces escalation and owner rescue. Capacity directly governs shared compute. Derived and unstated labels resist drift and rule beating. Owner selection avoids entrenching one machine's capacity. Reliable operation is the goal, independent of maximum lane utilization.",
      "removalBalance": "Removes a repeated manual restoration procedure for 60–100 added lines. Neither its frequency nor elapsed cost is supplied, so a larger removal is unproven.",
      "failureBehavior": "Loss of the record returns to derivation and announces that source. Old records show unstated. Invalid settings and changes while a lane is held refuse, preserving the existing value.",
      "findings": []
    },
    {
      "workOrderId": "WO-349",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Connects E final-review evidence to H publication and the P target route. NoOp retains publication refusals and corrections in three recorded order shapes, each requiring a gate run omitted from the briefing.",
      "systemTraps": "Consistent selection reduces policy resistance and escalation through corrective reruns. Reusing the matching row saves shared compute and reviewer burden. Phase-specific fixtures constrain drift. Both checkout indexes remain usable, limiting incumbency. Identity checks resist rule beating. The goal is a publishable reviewed result, beyond agreement among briefing strings.",
      "removalBalance": "The 40–70 added lines address an observed class of repeated gate work. No comparable duration or frequency establishes a larger removal.",
      "failureBehavior": "Missing evidence remains visible and an incorrect-identity correction refuses. Publication requirements stay intact. An incomplete pass can still require correction before publication.",
      "findings": [
        {
          "criterionId": "criterion:3",
          "kind": "known-issue",
          "reason": "The publication observable excludes one refusal message. Another refusal for the same missing gate could satisfy that assertion while the showrunner's route remains blocked.",
          "evidence": null,
          "reopenWhen": "A review follows only its briefing, binds the matching row, and publication still demands that gate under a different diagnostic."
        }
      ]
    },
    {
      "workOrderId": "WO-350",
      "verdict": "aligned",
      "criticalPathAndNoOp": "Supports S export and the P instance reader. NoOp retains 478 broken guide links and a title convention that eight orders identify as manual write-back work.",
      "systemTraps": "Destination-based rewriting removes policy resistance between valid core links and export contents. One transformation reduces shared editing effort, escalation and author burden. Carried-file, seed and index cases check drift. Both titled and untitled links work, avoiding incumbent convention lock-in. Pointer inventory checks resist rule beating. A reader finding the source is the goal.",
      "removalBalance": "Strong operational removal against 30–60 production lines and four cases. The 478 repaired links and retired author convention are concrete, although no elapsed-time comparison is supplied.",
      "failureBehavior": "External links, local fragments, carried files, seeds and index pages keep their ordinary behavior. Uncarried files resolve to a local upstream pointer. A pointer identifies the source without claiming that the original evidence is available offline.",
      "findings": []
    },
    {
      "workOrderId": "WO-351",
      "verdict": "aligned",
      "criticalPathAndNoOp": "Supports S starter updates and H release communication. NoOp leaves a starter-only owner instructed to read an upgrade note that the starter does not contain.",
      "systemTraps": "The local tag avoids policy resistance from inaccessible core records and removes escalation to a maintainer. Reusing release text conserves shared authoring effort and owner attention. Repeat refreshes check drift. Git access preserves an alternative to the hosted Release. Derived notices and explicit empty sections resist rule beating. An informed upgrade decision is the goal.",
      "removalBalance": "A small addition of 20–40 lines replaces an inaccessible read with a usable local one. The accessibility benefit is clear, with no measured larger cost removal.",
      "failureBehavior": "Existing published tags and accepted legacy Release bodies remain unchanged. The change is prospective. It does not recover notes from old releases, and no fallback for a missing new source section is specified.",
      "findings": []
    },
    {
      "workOrderId": "WO-352",
      "verdict": "aligned",
      "criticalPathAndNoOp": "Supports B planning evidence. Both of the last two standard passes encountered the summary-size refusal and had to use the export at entry.",
      "systemTraps": "Graceful omission reduces policy resistance and escalation into full exports. The page budget conserves shared context and removes a repeated planner intervention. Unchanged fitting pages check drift. The existing export preserves an alternative. Whole counts and named omissions resist rule beating. Finding the failure remains the goal even when summary space is exhausted.",
      "removalBalance": "The Cost line names a recurring refusal removed for 20–40 lines and three cases. The recorded two occurrences justify the small change without establishing a measured net saving.",
      "failureBehavior": "An oversized summary degrades to labeled omissions with sizes and the export command. A fitting page stays identical. An individually oversized failure row still refuses and identifies the order and report.",
      "findings": []
    },
    {
      "workOrderId": "WO-317",
      "verdict": "aligned",
      "criticalPathAndNoOp": "Supports C2 host registrations, R launches and B gate reliability. The record names repeated complete runs on November 30 and December 7 after discovery checks exceeded five seconds under load, despite taking about two seconds alone.",
      "systemTraps": "Deriving the enclosing hook time from its children prevents competing limits from defeating one another. Owner settings reduce escalation and diagnosis burden. Longer timeouts can occupy shared capacity. Visible defaults and enforcement controls constrain drift and incumbent-machine bias. Child termination tests resist rule beating. Reliable completion and actionable diagnosis are the goal.",
      "removalBalance": "Forty-five fixed sites become forty-five existing-table entries plus a helper and cases. That is a transfer of configuration, with repeated gate work as the potential larger removal. Its realized saving is unknown.",
      "failureBehavior": "An absent file retains existing figures. Disabled enforcement leaves the tested children unbounded by these limits. Enforced expirations still terminate children and identify the key and file. The prompt registration accommodates raised child allowances.",
      "findings": []
    },
    {
      "workOrderId": "WO-315",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "B maintenance support. No order is reported to use the old part-selection form. NoOp retains its parser, checks, review instructions, 479 executor-root bytes and 6,176 product-guide bytes.",
      "systemTraps": "Removing unused branches reduces policy resistance, escalation and shared reading cost. Simpler guidance reduces operator clarification burden. Retained whole-order and paired routes limit incumbent bias. Historical preservation checks drift. Searching for the option resists partial removal, although string absence alone could be gamed. The goal is eliminating unused procedure.",
      "removalBalance": "Yes. The enumerated production checks, old cases and instruction text removed substantially exceed the two added cases.",
      "failureBehavior": "Whole-order review and the paired form remain. An old --part invocation now receives a usage refusal. This is a deliberate compatibility break for an allegedly unused route.",
      "findings": [
        {
          "criterionId": "criterion:2",
          "kind": "known-issue",
          "reason": "WO-288 criterion 31 still requires emitted role instructions for an order divided into parts. Its single review ladder can coexist with removing --part, but the two orders describe different boundaries for the remaining role text.",
          "evidence": null,
          "reopenWhen": "The generated roots needed by WO-288 fail WO-315's absence check, or a live queue-form review requires the removed selector."
        }
      ]
    },
    {
      "workOrderId": "WO-288",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Supports B tooling and C2/R host reliability. NoOp retains copied critic launches, manual timing, two mis-launched paired rounds, a lost review record, an ambiguous discovery failure and expensive planning checks. No single critical-path gate is shown to require the full bundle.",
      "systemTraps": "Cadence suppression during gates limits policy resistance. Approximately 62 worker uses and 15–20 minutes per critic expose substantial shared cost and escalation risk. Configurable kinds and an off-by-default instance cadence limit incumbency. Manual launch burden falls only if additional review pays for itself. Cause records check drift. Counting accepted findings separately resists rule beating. Launch volume and inventory coverage would be the wrong goal.",
      "removalBalance": "One lifecycle in place of three and the estimated 2 GiB and half-minute planning-check reduction are meaningful potential savings. The extensive additions, worker use and overlap with WO-317 prevent a defensible larger-removal claim. A negative experiment remains a negative result.",
      "failureBehavior": "Malformed worker configuration advises and uses the kit default. Missing standing evidence becomes unavailable and several checks only advise. Privacy screening withholds a launch, malformed reports can refuse, and the comprehensive timeout inventory can fail the gate. The ordinary instance cadence stays off.",
      "findings": [
        {
          "criterionId": "criterion:25",
          "kind": "known-issue",
          "reason": "WO-317 identifies this inventory as the criterion on which WO-288 returned and extracts 45 owner-visible limits without carrying it. The broader inventory still requires classification of shipped tests and exceptions. Its marginal benefit and overlap are unresolved.",
          "evidence": null,
          "reopenWhen": "A gate record shows the inventory blocking an unchanged test input, missing a shipped live limit, or requiring repeated classification work after the narrower limit controls are in use."
        },
        {
          "criterionId": "criterion:31",
          "kind": "known-issue",
          "reason": "The combined order demands a parts-specific role contract while WO-315 removes the unused form. The compiled subject does not establish whether the remaining queue rules can be expressed without reintroducing the retired machinery.",
          "evidence": null,
          "reopenWhen": "An emitted bundle or paired round demonstrates that satisfying the queue rules requires the removed option or restores the retired per-part procedure."
        }
      ]
    },
    {
      "workOrderId": "WO-295",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Supports B planning quality. NoOp retains a separate criteria review reported at 11 minutes and 18.0 million tokens in one pass. The record names five waivers, five defect records and one earlier prose waiver, with four detected by a filing-time screen.",
      "systemTraps": "Combining reviews can reduce policy resistance and shared model cost. A new hold class can escalate repair cycles and move judgment back to the operator. Keeping the helper optional limits incumbency. Historical receipt compatibility checks drift. Requiring a class restricts rule beating only partially. The goal is fewer unusable criteria, and the four first-verification failures among eight recent orders do not establish their cause.",
      "removalBalance": "The separate review is a large named removal if it actually ceases. The fifth answer, validation and possible repair work are unmeasured. The current planner profile is 35,968 bytes against an accepted 39,444, so the older twelve-byte headroom estimate is stale.",
      "failureBehavior": "Earlier v1 receipts remain valid. New omissions and unclassified defects refuse filing, and classified defects introduce a hold. There is no automatic fallback for a new incomplete answer. This proposed authority does not apply to the present judgment.",
      "findings": [
        {
          "criterionId": "criterion:3",
          "kind": "known-issue",
          "reason": "The proposed result requires a classification for each judged criterion. WO-014 contains explicitly out-of-scope numbered criteria. The supplied result table does not explain how an excluded criterion avoids becoming a spurious defect or an omitted answer.",
          "evidence": null,
          "reopenWhen": "A receipt fixture or actual pass declines an otherwise complete result, or creates a hold, solely because an explicitly excluded criterion has no settlement command."
        }
      ]
    },
    {
      "workOrderId": "WO-083",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Directly closes P, the operator-witnessed fork run following the V starter proof and the workstream prerequisites. NoOp leaves the personal instance's existing Angular work without the specified pre-activation baseline and independent four-measure comparison. The other horizon orders are not thereby prerequisites.",
      "systemTraps": "Using the instance's actual gate limits policy resistance. One bounded run contains shared cost and escalation. Recording both supported dispatch routes avoids incumbent bias. Counting interventions exposes operator burden. A pinned baseline constrains drift. Independent counts, explicit unknowns and target evidence resist rule beating. The goal is demonstrable operator assistance, with outcome quality outside the four measured comparisons.",
      "removalBalance": "Explicitly removes nothing currently running. The new receipt and witnessed exercise buy missing product evidence. Their elapsed, token and context costs remain unknown.",
      "failureBehavior": "Missing runs and unavailable screening leave criteria unmet. Unreproducible measures stay unverified, and a failed or waived run cannot promote the capability above level zero. Existing independent criteria remain judgeable.",
      "findings": [
        {
          "criterionId": "criterion:2",
          "kind": "known-issue",
          "reason": "Strict improvement on every attested measure is impossible for a nonnegative count whose attested baseline is already zero. This could classify preserved zero-intervention behavior as a failure.",
          "evidence": null,
          "reopenWhen": "The pre-activation baseline attests zero for a counted measure and the verifier reproduces zero in the run."
        }
      ]
    },
    {
      "workOrderId": "WO-207",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Supports S update control, G source integration and continued P ownership. NoOp leaves Git archaeology as the recovery route, a prose-only source port, coupled build and machinery updates, and no declared instance-suite selection.",
      "systemTraps": "Compatibility checks contain policy resistance between pinned definitions and machinery. Retention consumes shared storage, while selective suites limit compute. Verified rollback reduces rescue and escalation. SourceAdapter and channel choice resist incumbent lock-in. Semantic hashes check drift. Suite coverage and skip disclosure constrain rule beating. The goal is a recoverable working instance, beyond a green kit verification.",
      "removalBalance": "Two merged lifecycle cycles and four steps are claimed savings. The order grows to about 72 KB from 59,550 bytes and introduces persistent copies, logs and several interfaces. Already-retired manual updates and full kit-suite reruns earn no additional credit. Net benefit is unmeasured.",
      "failureBehavior": "Absent sections preserve the current channel and consumer defaults. Unsafe pairings, unwritable retention and unverifiable rollback refuse before mutation. Unexpected instance-action states are disclosed. Missing comparison history skips declared suites visibly, and the session-run update route remains available.",
      "findings": [
        {
          "criterionId": "criterion:18",
          "kind": "known-issue",
          "reason": "An update changing only kit machinery can change the behavior of an instance adapter without touching its declared source paths. The consumer gate can consequently omit the one suite exercising that interaction.",
          "evidence": null,
          "reopenWhen": "An upgrade passes the default consumer gate while an explicitly run declared adapter suite fails at the same revision because of the changed machinery."
        }
      ]
    },
    {
      "workOrderId": "WO-193",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Supports G intake and S delivery back to instances. NoOp requires the operator to ferry a dated requests-to-core prompt into a core planning dispatch and leaves no automatic answer correlation on update.",
      "systemTraps": "Manual and disabled routes reduce policy resistance and forge incumbency. Deduplicated intake conserves shared planning attention. Answer tracking limits escalation and operator follow-up. Bundle hashes check drift. Screen results and explicit readiness resist rule beating. The goal is delivery of an approved generic capability request while keeping private instance material local.",
      "removalBalance": "The manual relay is a real removal. Four request operations, planning intake, a suite, templates and a live issue are substantial additions. The Cost line correctly withdraws the old merger saving. A larger net removal is unknown.",
      "failureBehavior": "Unavailable screening, absent approval, disabled routing and missing direct destinations refuse external filing. Manual mode performs no network call. These are appropriate privacy boundaries, with a local route retained.",
      "findings": [
        {
          "criterionId": "criterion:3",
          "kind": "known-issue",
          "reason": "A nonempty approval word and a passing screen establish two necessary conditions. The listed checks do not establish that readiness remains bound to the exact title and body subsequently sent.",
          "evidence": null,
          "reopenWhen": "A draft edited after readiness retains approval and a recording forge receives text different from the operator-approved version."
        }
      ]
    },
    {
      "workOrderId": "WO-183",
      "verdict": "misaligned",
      "criticalPathAndNoOp": "Extends V through R admission, G interpretation and U receipt parity. NoOp leaves the bounded-intent route without a demonstrated newcomer journey to a verifiable result. The existing uncovered-intent draft path remains valuable.",
      "systemTraps": "Draft fallback reduces policy resistance and escalation. One receipt conserves newcomer attention and reduces supervision burden. CLI and console parity limit incumbent-interface bias. A real non-author witness constrains drift. Separating substitute runs resists rule beating. Assigning the outcome to the wrong roadmap rung defeats the showrunner's release judgment.",
      "removalBalance": "Removes dependence on hand-authored orders for the covered route and supplies missing end-user evidence. The extension, fixtures and witness cost are unmeasured, so a larger removal cannot be established.",
      "failureBehavior": "An uncovered intent degrades to a human-review draft. An unregistered target refuses without an event. A substitute witness leaves the exit open. These boundaries preserve authority and evidence, but the specified exit identifier conflicts with the vision.",
      "findings": [
        {
          "criterionId": "criterion:5",
          "kind": "vision-contradiction",
          "reason": "Criterion 5 directs product 06 to identify v1.0.0 as Teammate-ready and assign the witness result to that exit. The supplied vision explicitly assigns Teammate-ready to v2.0.0. Even a successful witnessed run would be attributed to the wrong release rung.",
          "evidence": "what-dotln-is-not:7",
          "reopenWhen": null
        },
        {
          "criterionId": "criterion:4",
          "kind": "known-issue",
          "reason": "A witnessed reading of the initial receipt is weaker evidence than a newcomer receiving and recognizing a verifiable result. The objective includes both ends of that journey.",
          "evidence": null,
          "reopenWhen": "A witnessed run record establishes receipt comprehension but contains no identifiable completed result and verification evidence available to that person."
        },
        {
          "criterionId": "criterion:5",
          "kind": "known-issue",
          "reason": "The required roadmap write-back assigns Teammate-ready to v1.0.0. The supplied vision explicitly assigns it to v2.0.0 in what-dotln-is-not:7. This contradicts the release identity even if the witnessed run succeeds.",
          "evidence": null,
          "reopenWhen": "A recorded run demonstrates the issue described in this finding."
        }
      ]
    },
    {
      "workOrderId": "WO-088",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "The supplied graph places this documentation work in the deferred group. It supports B planning integrity. NoOp leaves 29 dated capability sections, inconsistent inventory readings and 3,481 of 9,636 ledger lines devoted to planning passes. The phrase-copy discrepancy was not reproduced.",
      "systemTraps": "Cutoffs and bound-order advisories reduce policy resistance. Moving pass sections reduces shared ledger reading but adds migration work. Stable identities prevent recovery escalation and operator reconstruction. Scoped levels check drift. Conditional phrase generation avoids entrenching an unnecessary emitter. Fold maps resist rule beating. Accurate capability and intent retrieval is the goal.",
      "removalBalance": "Two combined lifecycle cycles and less ledger reading are plausible savings. The order increases steps from 25 to 27 and context from 46,568 to about 59,000 bytes. Moving text retains it, and the capability fold yields its reading benefit only after installation.",
      "failureBehavior": "Bound orders receive advisories and historical bytes remain protected. New unbound contract violations, duplicate markers and stale copies can refuse. An unchanged phrase set leaves the emitter unbuilt and its criterion unmet. The live capability table remains unchanged during preparation.",
      "findings": [
        {
          "criterionId": "criterion:4",
          "kind": "known-issue",
          "reason": "The recorded inventories repeatedly found the same seven phrases. The specified NoOp branch correctly avoids building an emitter but still records the associated criterion unmet, potentially converting successful restraint into adjudication work.",
          "evidence": null,
          "reopenWhen": "The activation comparison again finds identical phrase sets and the resulting unmet entry alone requires a waiver, repair or operator intervention."
        },
        {
          "criterionId": "criterion:11",
          "kind": "known-issue",
          "reason": "This write-back names the work-order template that WO-357 proposes to remove. The surviving generated contract and the older template obligation may diverge.",
          "evidence": null,
          "reopenWhen": "The activation tree lacks the named template or a generated order that satisfies WO-357 fails the new index contract."
        }
      ]
    },
    {
      "workOrderId": "WO-091",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "Deferred workshop work in the supplied graph. It advances Horizon 2 for the UIFA engineer and tester. NoOp retains the single-active compiler refusal, missing set semantics and a Seiri-only scenario and render. No Horizon 1 gate requires the full set.",
      "systemTraps": "Per-active rules and explicit pipelines limit policy resistance. One release reduces shared verification cost, although the re-mint cascade remains. An advisory link budget avoids escalation. Existing emissions and optional sets prevent one pattern gaining kernel privilege. Frozen hashes and replay check drift. Boundary fixtures resist rule beating. Executable behavior is the goal, with no claim of live deletion authority.",
      "removalBalance": "Four combined lifecycle cycles, eight fewer steps, smaller total order context and fewer releases are named savings. Most functional removals are missing capabilities or compiler restrictions. The overall engineering and re-mint balance remains unmeasured.",
      "failureBehavior": "Existing single-active programs keep their bytes and hashes. Excess links within the container budget produce a signal. Invalid graphs, unresolved conflicts and unsafe destructive behavior still refuse. The cadence remains a deterministic scenario.",
      "findings": [
        {
          "criterionId": "criterion:2",
          "kind": "known-issue",
          "reason": "The objective preserves each active's seed, envelope and claims. The multi-active fixtures emphasize emissions and link counts. Equal replay results could reproduce an incorrect attribution of authority across actives.",
          "evidence": null,
          "reopenWhen": "A group with distinct active envelopes yields an emission, claim or permitted action for one active that is authorized only by another's envelope."
        }
      ]
    },
    {
      "workOrderId": "WO-096",
      "verdict": "aligned",
      "criticalPathAndNoOp": "Deferred migration work supporting C2 and subsequent runtime loadouts. NoOp retains a ten-handler ceiling, four prose mechanisms and six hook-lowered units carried as prose on Codex. This directly concerns the vision's recurring-context problem.",
      "systemTraps": "Profile-specific governance avoids policy resistance from assuming unavailable hooks. Per-role load limits protect shared context. Reverse mapping and restatement repair prevent escalation into duplicated rules and operator rescue. Handler extensions limit incumbency. Non-increasing directed load checks drift. Removal faults resist rule beating. Effective targeted behavior is the goal, beyond counting compiled units.",
      "removalBalance": "Twelve pinned sentence retirements, two lifecycle cycles, one live episode and two re-mint rounds are substantive removals. Generated lines and compiler changes remain additions. Criterion 7 supplies a directional test of the context balance, which has yet to run.",
      "failureBehavior": "Unavailable local screening is explicit and does not fail an unrelated machine's gate. Actual screening remains unmet without evidence or a recorded waiver. Malformed lists and invalid units refuse. Remaining prose is classified honestly, and the five existing refusals remain unchanged.",
      "findings": []
    },
    {
      "workOrderId": "WO-244",
      "verdict": "aligned-with-findings",
      "criticalPathAndNoOp": "B planning independence and synthesis support. NoOp leaves blindness dependent on instructions, pairing unrecorded and branch comparison manual, as in the cited October 30 synthesis. No critical-path proof requires paired planning.",
      "systemTraps": "Dispatch-scoped blindness reduces policy resistance outside paired work. Three reviewers and more always-read planner text consume shared resources and risk escalating review. Synthesis assistance removes comparison burden. Standard passes preserve an alternative to the incumbent hosts. Attestation and branch checks constrain drift. Report counts invite rule beating. Integrated judgments and traceable closure are the showrunner's goal.",
      "removalBalance": "Manual comparison, unrecorded pairing and reliance on promises are addressed. The commands, role text, paired refusals and three-worker reviewed route have no demonstrated larger offset. The current planner already carries 35,968 cold-start bytes plus 102,145 fixed-read bytes.",
      "failureBehavior": "Standard and synthesis routes admit the listed reads. Paired passes deliberately refuse unblinding operations with an override route. Missing branches and dirty reviewed subjects refuse. A worker without a report is surfaced. There is no automatic downgrade of a paired pass.",
      "findings": [
        {
          "criterionId": "criterion:2",
          "kind": "known-issue",
          "reason": "An emitted instruction to stop on the wrong host establishes role guidance. It does not by itself establish that the dispatch cannot start there. This matters to the independence claim.",
          "evidence": null,
          "reopenWhen": "A labelled paired dispatch reaches plan start on a host whose attestation disagrees with the label despite a passing emitted-root check."
        },
        {
          "criterionId": "criterion:5",
          "kind": "known-issue",
          "reason": "The synthesis receipt names both branches, while the stated outcome also includes closing the losing pull request with a pointer to the synthesis. Receipt validity alone cannot establish that closure.",
          "evidence": null,
          "reopenWhen": "A synthesis receipt validates while the losing pull request remains open or its closing comment fails to identify where its ideas were dispositioned."
        }
      ]
    },
    {
      "workOrderId": "WO-014",
      "verdict": "aligned",
      "criticalPathAndNoOp": "Supports C2 observed host truth and A authority documentation. NoOp leaves dated posture and superseding ADR relationships unclear across three qualified harnesses. Approval burden remains unmeasured because no observing channel is recorded.",
      "systemTraps": "Leaving settings unchanged avoids policy resistance and permission escalation. Limiting work to readback and existing gates conserves shared resources. Explicit unknowns reduce pressure for operator reconstruction. Dated observations and a drift rule prevent stale assumptions. Three hosts limit incumbent bias. Separating settings from encountered prompts resists rule beating and keeps configuration compliance from becoming the wrong goal.",
      "removalBalance": "The Cost line explicitly removes nothing. Phase 1 purchases a more trustworthy baseline. The later remediation and interruption measurement are outside the present cost and benefit claim.",
      "failureBehavior": "Unavailable or unauthorized readback records unknown. Missing witness evidence leaves the affected criteria unmet, with the remaining criteria independently judgeable. Existing sandbox and approval boundaries remain unchanged. Later phases reopen only when approval requests become observable.",
      "findings": []
    }
  ],
  "planVerdict": "misaligned",
  "holdReasons": [
    {
      "workOrderId": "WO-183",
      "criterionId": "criterion:5",
      "reason": "Criterion 5 directs product 06 to identify v1.0.0 as Teammate-ready and assign the witness result to that exit. The supplied vision explicitly assigns Teammate-ready to v2.0.0. Even a successful witnessed run would be attributed to the wrong release rung."
    }
  ]
}
```

## Addressed holds

```json
[
  {
    "id": "hold-4994abe281637b1cc632de27",
    "workOrderId": "WO-183",
    "criterionId": "criterion:5",
    "reason": "Criterion 5 directs product 06 to identify v1.0.0 as Teammate-ready and assign the witness result to that exit. The supplied vision explicitly assigns Teammate-ready to v2.0.0. Even a successful witnessed run would be attributed to the wrong release rung."
  }
]
```

## Dispositions carried from earlier receipts

```json
[]
```

Only evidence-backed misalignment holds. Criterion-text-bound dispositions in the planning control log settle findings without another judgment; known issues name reopening observations. This receipt and all historical receipts remain immutable.

Receipt hash: `sha256:01f245319d33a7e6b171966d6c253207c6076961924be8bb68ae79654bfca779`.
