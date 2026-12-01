# WO-289 decisions

## WO-289-D001

```json
{
  "id": "WO-289-D001",
  "date": "2026-12-01",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.8.0, the next minor above the observed release baseline v1.7.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.7.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-289-a-session-is-told-to-go-on-and-ends-its-turn-only-for-what-the-operator-must-do.md"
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

## WO-289-D002

```json
{
  "id": "WO-289-D002",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Use the default build, an overlay that removes one rule, the real prompt and permission hooks, and the journal from a sequence of host-shaped inputs as the oracles. Run each named case separately against bc428fac4 before changing product source. Change one behavior at a time in a disposable runtime for expectations the base already satisfies. Both host skill directories and all three refusal bodies are covered.",
  "evidence": [
    "The control table below gives the failed assertions and the values or message fragments in their diagnostics. The refusals were measured on the worktree base. The live-gate run and process identifiers are replaced by fixture placeholders. The repeated elapsed clock in the bound message is compared at its measured baseline of 0 h 0 min. All other bytes enter the digest.",
    "Each case was run through node scripts/harness.mjs bounded -- node --test --test-name-pattern. The process-debt cases dispatch through the generated session hook. The skeleton case reads the output of lowerToHarness for both hosts. The harness fixtures emit the hooks into disposable roots and submit native inputs.",
    "The first overlay fixture called emitHarness without its selected overlay. Reading the emit signature showed why the old rule survived. Passing readBuildOverlay(root) produced the required passing control at the base. The fixed case fails under the unconditional support fault."
  ],
  "rejected": [
    {
      "option": "Infer the controls from a source search",
      "reason": "This would miss the ordering of the dispatch phrase and later host messages, and would supply no observed failure for the cases that already pass."
    }
  ],
  "reopenWhen": "A change to a sender, envelope, emission path, or supported dispatch changes what these fixtures witness."
}
```

### Controls before implementation

Rows refer to the acceptance tables in the work order. Each assertion below failed in a separate named case or in a separately reported subtest of that case. A failing parent with failed subtests contributes no extra counterexample.

| Criterion and rows | Subject or injected fault | Failing output |
| --- | --- | --- |
| 1.1–1.3 | Base, Claude and Codex | Exact-line counts were `[0, 0, 0, 0, 0, 0]` instead of six ones. All six role names appeared in the list expected to be empty for the old ending. |
| 1.4–1.5 | Rewrite the shared constant and leave the router using it | Both router roots had old-line count `0 !== 1` and new-opening presence `true !== false`. Both assertions passed at the base. |
| 1.6 | Put the old rule into an executor support independently of the overlay | Both overlay roots failed on `executor`, with `true !== false` for the presence of either rule. The corrected overlay fixture passed at the base. |
| 2.1–2.3 | Base, Claude and Codex | Check-in exact-line count `0 !== 1`. Intent ending `false` where the case required true. Old steering or boundary wording `true !== false`. |
| 2.4–2.5 | Base, real lifecycle and prompt hook | The briefing line failed `then go on in the same turn`. The delivered context ended `before any tool call.` and failed the new ending. The two existing repair-context cases also failed on their updated ending. |
| 3.1 | Remove the advisory's continued-work sentence | The dispatch-bound advisory no longer contained `Stop dispatch-bound advises in this root and the work goes on`. The identical assertion passed at the base. |
| 3.2–3.4 | Base | The three negative match assertions printed advisories that contained `Use analysis:` and `can authorize`, `evidence --stop` and `wait for it to finish`, and `can state a larger cap`, respectively. |
| 3.5 | Shorten the dispatch-bound body for both levels | Full-fixture refusal digest `d921de68d7f62c6b68c78b398c075323915db821cbae35f00d1e0a674b40a49b` differed from the base's `8bf1cc3000680bc9ac70dd8f4355ed1fd79f7be53d0e6072e98f650c8ec5ad23`. The base matched the pin. |
| 3.6 | Shorten the live-gate body for both levels | Full-fixture refusal digest `22f9ff9de92074039f67c8463969423a1c07bf58eb59515be37ace7d5a01c07a` differed from the base's `fc02d3b243d0b8103b0fbdee42681671afc0f8e8a896836ac72c1a37a031bc75`. The base matched the pin. |
| 3.7 | Shorten the worker-cap body for both levels | Full-fixture refusal digest `cd1c5d5e8ca1404c6dd9fab65a479969bf92cefdb574fa2d10b927b12af539eb` differed from the base's `fdbc287a6584cb8ab56e92a2c46d31e0791daea15e77e4c03ed60b24642bc9d2`. The base matched the pin. |
| 4.1–4.3 | Base, Claude and Codex | All six role names appeared in each list expected to be empty. Each lacked the new bound ending and held the former instruction. |
| 5.1, 5.3, 5.5, 5.7–5.9, 5.11 | Base | The finished row returned `undefined` for each asserted field. Expected values included `true` for pending, `false` after completion, `1` for a live task, `null` for host-only messages, `question` for the operator's question and `unclassified` for ordinary direction, including after a host notification. |
| 5.2, 5.6 | Base | The expected message line occurred `0 !== 1` times after the opening dispatch and after a host notification alone. |
| 5.5–5.7 | Take the last message regardless of its source | The host notification and hand-back each produced `'unclassified' !== null`. The notification's required line occurred `0 !== 1` times. The fixture submitted both envelopes through the prompt hook. |
| 5.8 | Clear the class whenever the last message is the host's | After ordinary operator direction followed by a notification the row returned `null` instead of `'unclassified'`, and the suppressed line appeared. |
| 5.4, 5.10 | Print the line whenever the dispatch is unfinished | Ordinary direction and a witnessed running task each printed the line `1 !== 0` times. At the base each correctly omitted it. |
| 5.11 | Always mark the dispatch unfinished | After the order log acquired its expected event the field was `true !== false`. |
| 5.12 | Return a blocking decision from Stop | Each of the eight Stop inputs had allowed status `false !== true`. All eight passed at the base. |

The scratch comparison with the three fields and the conditional line passed all 41 tests of the Stop case, including its parent, before each Stop fault was applied. Every named fault broke its assigned assertion. The product implementation passed all nine individually run cases, including the two existing process-debt cases and the existing router and rule-table consumers.

## WO-289-D003

```json
{
  "id": "WO-289-D003",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Keep blocked-turn in the author layer and give the router the sentence its own procedure used. Intent to Act announces the queued action and the executor proceeds after reading available steering. The dispatch-bounds rule follows the level of the stop. This delivers the action allocated to FUP-64e6bd4cfc576948. Assign the additive runtime surface to @dotln/skeleton 0.98.0 and update the console dependency and lockfile pins.",
  "evidence": [
    "The before-and-after texts and the bytes below come from the source and installed roots on bc428fac4 and this execution. CLAUDE.md supplies the floor and AGENTS.md resolves to that file.",
    "scripts/test-harness.mjs exercises the overlay and both installed host directories. packages/skeleton/test/executor-supports.test.ts also held a list of shared-rule texts in the router procedure. Its blocked-turn entry had to leave that list when the router took its own constant. scripts/test-process-debt.mjs checks both fresh and repeated dispatch delivery.",
    "npm run release -- prepare --local assigned v1.8.0 over v1.7.0. In the first sync the release-surfaces check reported that the work-order heading lacked a strict version. Preparation supplied the heading, and the next sync passed. The authority source edition was re-minted as WO-289/001. The other evidence editions stood."
  ],
  "rejected": [
    {
      "option": "Change the author rule into a platform requirement",
      "reason": "That would remove the build owner’s existing choice."
    },
    {
      "option": "Weaken the tests to match whatever sentence the producer emits",
      "reason": "The order prescribes specific public wording and requires the pre-existing router sentence."
    }
  ],
  "reopenWhen": "A supported build loses either its chosen rule or the router procedure, or an observed session ends at an announcement."
}
```

**Author rule**

Before

```text
When only the operator can clear what blocks this session, say so once: state the block and the one line that clears it in a single message, then end your turn, because the host holds a `!` command the operator types until the turn ends.
```

After

```text
Take the route you recommend in the same turn; your question is no block. End a turn to wait only on the operator's pause or stop, a block only the operator can clear, stated once with its clearing line, or your own task with no step left.
```

The router now takes its text from `routerBlockedTurn`. Its instruction is the full Before line above in both editions. The generated origin fingerprint changes with the loadout.

**Operator Check-In**

Before

```text
Operator Check-In: Before starting the next queued item, reach a safe tool boundary, offer a reasonable opportunity for steering through available asynchronous input or a turn boundary, process available operator messages, and reread the queue. Record the observation as actor-attested; never invent an inbox readback. Do not cancel an in-flight command to poll or wait indefinitely for approval. A changed queue invalidates the previous check-in.
```

After

```text
Operator Check-In: Before starting the next queued item, reach a safe tool boundary, process available operator messages, and reread the queue. Record the observation as actor-attested; never invent an inbox readback. Do not cancel an in-flight command to poll or wait indefinitely for approval. A changed queue invalidates the previous check-in.
```

**Intent to Act**

Before

```text
Intent to Act: On entry, tell the operator in chat 'I intend to' followed by the concrete initial action and scope. Before each next queued action, announce its scope and order and record the actual announcement against the item's current revision. Proceed within existing authority after current work and a reasonable steering opportunity unless the operator vetoes or redirects; this is not a routine permission request.
```

After

```text
Intent to Act: On entry, tell the operator in chat 'I intend to' followed by the concrete initial action and scope. Before each next queued action, announce its scope and order and record the actual announcement against the item's current revision. Then go on in the same turn within existing authority unless the operator vetoes or redirects; this is not a routine permission request.
```

**Dispatch briefing**

Before

```text
Intent to Act is equipped: tell the operator 'I intend to' and the concrete initial action before implementation; announce each next queued action before starting it. This briefing is not chat-delivery evidence.
```

After

```text
Intent to Act is equipped: tell the operator 'I intend to' and the concrete initial action before implementation; announce each next queued action before starting it, then go on in the same turn. This briefing is not chat-delivery evidence.
```

**Prompt-hook dispatch context**

Before

```text
Open the reply with one line that begins 'I intend to' and names the concrete initial action, before any tool call.
```

After

```text
Open the reply with one line that begins 'I intend to' and names the concrete initial action, before any tool call, then go on in the same turn.
```

**Last sentence of dispatch-bounds**

Before

```text
Without authorization, admit diagnosis and focused reproductions but start no further complete gate, bounded probe or worker past an exhausted bound.
```

After

```text
Where a spent bound refuses, start only diagnosis and focused reproductions unless authorized; where it advises, go on and state the overrun at handoff.
```

### Installed bytes including the floor

The floor is 7,943 bytes. Each row was measured in both directories.

| Role | Claude before | Claude after | Codex before | Codex after | Change per host |
| --- | ---: | ---: | ---: | ---: | ---: |
| executor | 51,165 | 51,032 | 51,165 | 51,032 | -133 |
| planner | 34,864 | 34,869 | 34,864 | 34,869 | +5 |
| refuter | 28,860 | 28,865 | 28,860 | 28,865 | +5 |
| release-close | 26,763 | 26,768 | 26,763 | 26,768 | +5 |
| reviewer | 45,506 | 45,511 | 45,506 | 45,511 | +5 |
| router | 19,697 | 19,697 | 19,697 | 19,697 | +0 |
| verifier | 41,955 | 41,960 | 41,955 | 41,960 | +5 |

The seven roots together use 108 fewer bytes per host. The planner has 7 bytes left under its 34,876-byte ceiling.

## WO-289-D004

```json
{
  "id": "WO-289-D004",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Separate each observation from the action offered when a stop refuses. Store unfinished status, witnessed running-task count and the most recent operator message class on the existing finish row. Determine completion from this order’s post-dispatch events. Determine operator steering from recorded message metadata and the dispatch boundary. Let Stop return its ordinary informational response.",
  "evidence": [
    "The live-gate producer formats its remedy at the configured level for both the launchpad and paired target paths. The command wrapper, hook and runner share the dispatch-bound observation. The subagent counter captures the count before admitting an advisory use.",
    "The hook journals the opening dispatch prompt after its dispatch receipt. An observed CLI dispatch creates a receipt but sends no such prompt. Host task notifications and worker hand-backs use their own recorded sources. The Stop fixture includes both envelopes, ordinary direction followed by a notification, a witnessed shell task and its terminal observation.",
    "The callback that records the finished row still releases the writer. The same predicate on the expected event serves the Stop judgment and the existing scratch-prune decision. The finish row can carry a null task count or unfinished status when the corresponding observation could not be read.",
    "The three fixture observations below come from the permission hook, before and after. Only its temporary gate run and process identifiers are represented by placeholders. Each refusal still matches the byte digest in D002."
  ],
  "rejected": [
    {
      "option": "Remove the remedy by scanning the printed refusal for particular words",
      "reason": "A producer knows which parts are observation and remedy. A string scan could remove words from the observation or miss other callers."
    },
    {
      "option": "Use completionReady or take the last prompt indiscriminately",
      "reason": "Output review can be pending on a completed dispatch, and a host notification is journaled with a prompt class of its own."
    },
    {
      "option": "Return a blocking Stop decision",
      "reason": "The order calls for recording the turn. A continued turn belongs to the separate triggered order."
    }
  ],
  "reopenWhen": "A written or faithfully reproduced Stop input loses its latest operator class, a completed attempt is reported unfinished, or one of these advisories asks for a refusal remedy."
}
```

**dispatch-bound at advise**

Before

```text
DotLn advisory: wall clock=0 h 0 min, bound=0 h 0 min. dispatch standing: 0 h 0 min of 0 h 0 min; complete runs 0 of 3; exceeded. Use analysis: to diagnose. The operator can authorize proceeding in ordinary language in this conversation, including an early run for as long as needed; the agent records the contextual authorization with npm run resume -- accept-overrun <wallClockMs|completeRuns|subagentCap> --ceiling <value|unlimited> --reason <text> --capture <path> --capture-hash sha256:<digest> <actor-flags> and continues in the same session. No special phrase, session exit or manual operator command is required. Stop dispatch-bound advises in this root and the work goes on; it protects a dispatch's wall clock and its number of complete runs. "stops": { "dispatch-bound": "refuse" } in dotln.config.json makes it refuse and "off" silences it; host permissions decide.
```

After

```text
DotLn advisory: wall clock=0 h 0 min, bound=0 h 0 min. dispatch standing: 0 h 0 min of 0 h 0 min; complete runs 0 of 3; exceeded. Stop dispatch-bound advises in this root and the work goes on; it protects a dispatch's wall clock and its number of complete runs. "stops": { "dispatch-bound": "refuse" } in dotln.config.json makes it refuse and "off" silences it; host permissions decide.
```

**live-gate at advise**

Before

```text
DotLn advisory: write may change gate inputs during active gate npm test (run <id>, pid <pid>). Stop that gate from this session with node scripts/harness.mjs evidence --stop (admitted now; it ends at its next boundary and records completed tasks as stopped, supplying no pass) or the harness's own task-stop tool, or wait for it to finish. Read-only commands stay admitted while it runs: cat, head, tail, wc, ls, grep, sed -n with a print-only script, git --no-pager diff|log|show|status|stash list, node scripts/harness.mjs writer --show|evidence --wait [--timeout seconds] and npm run resume --silent -- status, each stage without a heredoc, expansion or unquoted glob. Admitted forms: a quoted < or >, a Git revision suffix (~, ^, @{...}), an input redirect from a literal path, an output redirect to /dev/null, descriptor duplication such as 2>&1, and --silent before or after resume; any other redirect is judged by its destination. A Git read carries --no-pager, names no %G signature placeholder and needs a repository that configures no fsmonitor, external diff, textconv, filter or signature program, no %G pretty format and no post-index-change hook. Stop live-gate advises in this root and the work goes on; it protects the bytes a running gate is judging. "stops": { "live-gate": "refuse" } in dotln.config.json makes it refuse and "off" silences it; host permissions decide.
```

After

```text
DotLn advisory: write may change gate inputs during active gate npm test (run <id>, pid <pid>). Stop live-gate advises in this root and the work goes on; it protects the bytes a running gate is judging. "stops": { "live-gate": "refuse" } in dotln.config.json makes it refuse and "off" silences it; host permissions decide.
```

**worker-cap at advise**

Before

```text
DotLn advisory: count 1, cap 1; docs/control/budgets.json subagentCap, or the cap accepted for this dispatch, would be exceeded. Every launch, re-task and kit launch counts one use; batch the remaining work into fewer uses. The operator can state a larger cap for this dispatch in ordinary language; record it with npm run resume -- accept-overrun subagentCap --ceiling <n|unlimited> --reason <text> --capture <path> --capture-hash sha256:<digest> <actor-flags>, and never by editing the budgets file. Stop worker-cap advises in this root and the work goes on; it protects the worker uses one spawning session may make. "stops": { "worker-cap": "refuse" } in dotln.config.json makes it refuse and "off" silences it; host permissions decide.
```

After

```text
DotLn advisory: count 1, cap 1; docs/control/budgets.json subagentCap, or the cap accepted for this dispatch, would be exceeded. Stop worker-cap advises in this root and the work goes on; it protects the worker uses one spawning session may make. "stops": { "worker-cap": "refuse" } in dotln.config.json makes it refuse and "off" silences it; host permissions decide.
```

**Finish message when idle with an eligible unfinished dispatch**

Before

```text
(No line for the unfinished dispatch.)
```

After

```text
DotLn: this turn ended with WO-999's `resume: next` unfinished, and nothing recorded needs the operator.
```

## WO-289-D005

```json
{
  "id": "WO-289-D005",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Measure behavior with two actual adjacent-work items in an updated starter. Retain the restricted and corrected host runs. The corrected run took the second action in the turn that recorded its queue announcement and stopped on a scripted pause. Its separate chat announcement was unobserved. The restricted run supplied the Stop row that fires WO-290’s trigger.",
  "evidence": [
    "The recorder sent both operator inputs through Claude Code’s native stream. The marker observations, queue actions, native results and journal finish rows are recorded in episode.md. The host reported claude-opus-5-5. The selected effort was xhigh and effective effort readback was unavailable.",
    "The initial recorder misread a host notice. The next run encountered the fixture’s missing permission for a scratch request. The corrected launch admitted the session’s scratch directory. Three launches were used to collect the restricted and corrected observations.",
    "An additional fixture covers earlier completions before a new fix, verification or final-review dispatch in configured order roots. A subsequent status prompt exercises a recorded operator direction."
  ],
  "rejected": [
    {
      "option": "Infer a chat announcement from the queue's announcement record",
      "reason": "The native assistant stream shows which actions were announced in prose. The queue captures the actor’s attestation separately."
    },
    {
      "option": "Discard the session with restricted grants",
      "reason": "It produced an authentic eligible finish row and a printed unfinished line before its pause."
    }
  ],
  "reopenWhen": "A new episode records different behavior, or the continued-turn order uses its fired trigger."
}
```

[Starter episode and Stop rows](episode.md)

## WO-289-D006

```json
{
  "id": "WO-289-D006",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Judge the paired first round at tree 33927d2c59068fa2cc1d8c830f28a1c10b3fb8de against bc428fac4. Fix eight of eleven distinct findings. Keep the explicit three-field Stop predicate and the scope of the three advisory producers.",
  "evidence": [
    "Four independent default-worker reports judged the same pre-fix tree. The three Codex reports have unknown model and effort readback. The combined host reported claude-opus-5-5 and selected xhigh with no effective effort readback.",
    "The criteria worker ran generated hooks on compound dispatches and on a pre-update verification bound to configured records. The consistency worker reproduced five broken guide links using the actual kit preparation writer. The design and combined reads identify additional consumers and documentation."
  ],
  "roundFindings": [
    {
      "id": "attached-direction",
      "finders": [
        "criteria",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "repeated-briefing",
      "finders": [
        "design"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "retained-attempt",
      "finders": [
        "criteria",
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "exported-links",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "pattern-library",
      "finders": [
        "consistency",
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "kit-blocked-turn",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "plan-approval",
      "finders": [
        "criteria",
        "design"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "stop-formatters",
      "finders": [
        "combined"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "alternate-entry-coverage",
      "finders": [
        "combined"
      ],
      "class": "improvement",
      "disposition": "fixed"
    },
    {
      "id": "exception-order",
      "finders": [
        "combined"
      ],
      "class": "none",
      "disposition": "recorded"
    },
    {
      "id": "configured-release-note",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    }
  ],
  "rejected": [
    {
      "option": "Treat every independent label as another defect",
      "reason": "Several workers found the same producer and failure. Each distinct judgment below names the contributing report and its local finding number."
    }
  ],
  "reopenWhen": "A second-round probe reproduces one of these defects on the repaired tree or finds a broken criterion or base behavior."
}
```

| Judgment | First-round report | Writer, consequence and fix cost |
| --- | --- | --- |
| attached-direction | criteria F1 and combined F3 | The generated prompt hook accepts direction after a semicolon or a new line. It writes a direction row that Stop discarded. This admits a false unfinished line. Record whether a dispatched prompt has following content and test both forms. |
| repeated-briefing | design F1 | The prompt hook can rebrief an already-bound attempt without a lifecycle event. Discarding another resume prompt as an opening clears genuine steering and admits the line. Preserve this attempt’s opening and exercise a repeat. |
| retained-attempt | criteria F2, design F2 and combined F7 | The pre-update session writer counted default-path records even when the bound stored a configured phase-request position. Applying that count to configured events admits a false completion and can prune live scratch. Use the persisted request boundary and test the previous writer’s state. |
| exported-links | consistency F1 | The kit export writer carries the guides and omits this order’s evidence. A real export had five dangling links. Mark the five citations for the exporter’s existing upstream rewrite, then exercise the export. |
| pattern-library | consistency F2 and combined F2 | The standing product guide still directs a turn-boundary pause. It admits the previous behavior. Correct the table and adjacent-work passage and update their generated publication references. |
| kit-blocked-turn | combined F1 | The kit guide still describes the router’s instruction as the rule for every role. It directs five other roles and the executor to follow outdated text. Correct that paragraph and retain the router’s actual rule. |
| plan-approval | criteria F3 and design F3 | The plan-proposed lifecycle writer can put an order into awaiting-plan-approval while the implementation handoff is outstanding. This can produce the literal three-field diagnostic. Changing it would break the order’s message predicate. WO-290 separately checks plan approval when consuming the signal. Reopen the diagnostic’s wording if another consumer treats it as authority. |
| stop-formatters | combined F4 | No producer of the three specified stops was shown to emit a wrong answer at the selected level. All three have pinned refusals and independent advisory checks. A common observation/remedy representation would change other producers too. Reopen on an observed mismatch or a request extending the three-stop contract. |
| alternate-entry-coverage | combined F5 | Kit writers establish sessions through public session entry, CLI observation and a Codex dispatch phrase as well as the prompt hook. The tests did not exercise their first later operator message at Stop. Add executable coverage while correcting the same fold. |
| exception-order | combined F6 | No supported input was shown to make the operator metadata fold throw. Both versions already calculate output obligations before writing the finished row. The existing observation boundary guards its optional inputs. Further exception restructuring has no demonstrated benefit. Reopen on a missing finish row from a supported envelope. |
| configured-release-note | combined F7 | The release text omitted that completion feedback and eligible scratch cleanup now consult configured order storage. Document the changed consumers and retained-attempt behavior. |

## WO-289-D007

```json
{
  "id": "WO-289-D007",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Apply the first-round repairs. On prompt submission record a dispatchOnly flag for resume-prefixed observations. Only the bare opening is omitted from the Stop fold. Keep later rebriefings, genuine attached direction and the existing message classes. For completion prefer the persisted phase request in the configured order records.",
  "evidence": [
    "Four focused bounded cases passed. They exercise a bare, pasted or worker-qualified opening, semicolon and newline direction, a repeated briefing, public explicit entry with and without adopted outputs, an observed foreground CLI dispatch, a Codex dispatch, and the eight original Stop states. The configured-path case runs repair, verification and final review with the prior writer’s default-path count on the retained session.",
    "The Stop reader uses the stored flag, class, source, scope, time and position. For pre-update rows the digest identifies an exact bare phrase. With older decorated or compound input whose form cannot be established from that digest, the reader preserves the journaled direction. The original prompt is never fetched.",
    "A fresh baseline starter was updated from recovery checkpoint 8513af895. It passed its 27-surface harness check. Both exported guides have zero links into the absent WO-289 decisions path, and UPSTREAM.md names that evidence. Publication checks passed for both voices. Sync re-minted the changed authority source edition as WO-289/002.",
    "The earlier episode at 9e51d584f remains recorded. The repeat from checkpoint 8513af895 and its Stop rows are in episode.md."
  ],
  "rejected": [
    {
      "option": "Read the original conversation to resolve ambiguous old opening forms",
      "reason": "The finish path is authorized to use structured journal observations. The previous writer retained a digest of the message and its class."
    },
    {
      "option": "Rewrite the retained session state during a kit update",
      "reason": "The old bound already records the request’s position in the configured order log. The current reader can honor that request directly."
    }
  ],
  "reopenWhen": "A supported entry route loses genuine steering or a retained attempt admits an earlier completion."
}
```

[Episode on the repaired kit](episode.md)

## WO-289-D008

```json
{
  "id": "WO-289-D008",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Admit three second-round defects and record the cosmetic table note. A reopened handoff needs a fresh completion and a fresh operator-message boundary. A host paste with an id on the closing tag is a bare dispatch when its body holds only that dispatch. Preserve the physical-log cursor used by the existing Codex continuation adapter. The new finish reader judges the configured phase request separately.",
  "evidence": [
    "Round 2 judged tree bc1b37d84431d598bb69a59a581fb1d46fd37cd8 against bc428fac4. Each worker rechecked its earlier report. The first round’s steering, upgrade, export, guidance and coverage fixes held. The plan-approval note, generalized formatter proposal and exception-order note remain recorded.",
    "The criteria and consistency workers reproduced reopened ImplementationReady and RepairCompleted handoffs. The candidate credited the former handoff, suppressed the unfinished line and removed scratch the base retained. The actual reopen-handoff writer records HandoffReopened with the prior completion type. This is a wrong pass on supported input. The fix follows that event and its time in the existing phase history.",
    "The combined worker traced the id-bearing closing pasted_content tag to the compiler’s own host fixture. Counting its closing tag as attached direction suppresses an otherwise required line. Correct the delimiter check and retain the fixture.",
    "The combined worker found that the Codex writer stored a configured-path event count and the continuation adapter compared it with default-path events. A resumed prompt in that configured instance lost the reservation that main provided. Restore the existing adapter’s physical-log count at session and Codex entry. Verify the resumed reservation that main provided. A shared compiler-side reader was considered and removed: that change would require bumping the compiler’s artifact-identity source, a raw feedback subject excluded by this order. The existing adapter’s own completion lookup under custom paths remains a separate limitation.",
    "The pattern-library table renders with one padding difference and a long source line. This breaks no acceptance criterion or base behavior. The cosmetic round-2 finding remains recorded."
  ],
  "rejected": [
    {
      "option": "Credit any earlier successful handoff after the activation",
      "reason": "Reopening explicitly returns the order to work and requires a later completion."
    },
    {
      "option": "Let the Codex reader continue comparing different event stores",
      "reason": "A real writer can move the order files through configuration. Its cursor must address the files its reader sees."
    }
  ],
  "reopenWhen": "A reopened implementation or repair still consumes an earlier handoff, a supported paste loses the idle diagnostic, or the configured Codex reader misses an outstanding dispatch."
}
```

## WO-289-D009

```json
{
  "id": "WO-289-D009",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Keep the historical physical event count consumed by the Codex adapter and read the selected order’s configured request in the finish path. Fold a reopened handoff as pending and use its recorded time to start the new steering interval. Accept the id-bearing closing delimiter of a native paste.",
  "evidence": [
    "At second-round tree bc1b37d84, three added single-case controls failed. The reopened finish returned false where dispatchUnfinished had to be true. The id-bearing bare paste returned direction where null was required. The resumed Codex prompt had no reserved actor where its session’s actor was expected. All three controls passed on the repair. The earlier configured-record and 41-check Stop cases passed again.",
    "The reopened fixture covers both ImplementationReady and RepairCompleted. In the same thread it records the earlier operator direction, the earlier completion, a HandoffReopened event naming that completion, the new phrase and its eventual completion. The finish row is pending and retains its owned scratch before the fresh completion. The source-only Codex prompt fixture uses its emitted project hook and compares the writer reservation with the resumed session’s actor.",
    "An initial implementation shared a new helper through the compiler. It was removed before the candidate checkpoint. The compiler package version is pinned in artifact-identity.ts, which FEEDBACK_SOURCE_PATHS includes as raw bytes. This order explicitly excludes a change to that subject. Restoring the Codex adapter’s original cursor fixes the observed regression without widening the release. No compiler component changed.",
    "The closing delimiter recognized by the compiler’s pasted-message fixture can carry the same id attribute as the opening tag. Substantive trailing content still produces an operator direction."
  ],
  "rejected": [
    {
      "option": "Treat the first completion after the original phase request as final forever",
      "reason": "A recorded reopening retires that handoff and restarts its phase timing."
    },
    {
      "option": "Advance the embedded Codex adapter to a separate compiler release in this order",
      "reason": "The bound’s configured request and the existing adapter’s own cursor meet the required behavior within the approved source surface."
    }
  ],
  "followup": "Qualify and align the source-only Codex continuation adapter’s completion lookup in instances with relocated control or order roots. Its physical-path cursor preserves the existing resumed-prompt reservation; its source still reads the default log. Reopen on a configured instance resuming after a recorded completion, or when the adapter’s compiler and feedback identity may be changed together.",
  "reopenWhen": "A reopened dispatch, a qualified native paste or an outstanding Codex writer reservation fails on supported input."
}
```

## WO-289-D010

```json
{
  "id": "WO-289-D010",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Judge the final combined delta at tree 48a0fdd512af1f3e74ffa912dcd42bfbcfb98caf. Correct the two supported failures. Record the guide wording and spacing note. No further review worker is launched in this execution.",
  "evidence": [
    "Combined F1 identifies a real operator widening message followed by the executor’s reopen-handoff command in the same dispatch. The reopening invalidates completion, but the current candidate also moves the message boundary without another dispatch. That drops unclassified steering and admits a false unfinished line. Preserve the interval of the actual binding until a new dispatch begins.",
    "Combined F2 identifies a supported explicit session entry before a second verification request. Its historical request already has a completion before this session began. Reading from that request credits the earlier completion and can prune live scratch; main’s entry cursor excluded it. Store the configured event count at entry independently of the physical count kept for the Codex adapter. Retain the request fallback for older sessions.",
    "Combined F3 mentions the guide’s use of after dispatch and an extra blank line before the episode’s final checkpoint. After the two fixes the guide’s wording accurately describes the operator interval. The spacing has no effect on rendering or a criterion.",
    "Round 1 had eleven distinct findings, eight fixed and three recorded. Round 2 had four, three fixed and one recorded. Round 3 had three, two fixed and one recorded. The last two fixes are judged by the executor, individual controls, the starter observation and the selected gates."
  ],
  "rejected": [
    {
      "option": "Move the operator-message boundary whenever any reopening is appended",
      "reason": "A session can reopen its handoff without receiving a new dispatch. The message that widened it remains operator steering in the existing dispatch."
    },
    {
      "option": "Use the original phase request in place of a fresh manual entry",
      "reason": "The bounded event slice must start at the actual entry when its position is known."
    }
  ],
  "reopenWhen": "A kept regression loses operator steering in a continued dispatch or sees a completion from before the recorded entry."
}
```

The two new controls failed on the third-round subject. After reopening without a fresh dispatch the row gave null where the widening message required `unclassified`. A new manual verifier entry gave false where its outstanding completion required true. The repaired cases retain the widening message in the ongoing dispatch, start a new steering interval on an actual renewed dispatch, and leave a manual verifier's work pending until its later completion. The dispatch-bound anchor keeps its existing budget semantics. The session’s observation stores its own configured event position and start time. The physical cursor for the source-only Codex adapter remains at its historical location.

The earlier synchronization attempt overlapped an edit to the decisions and reported a stale decisions index. Serial follow-up synchronization, meter and index generation, and synchronization of the current candidate resolved it. The deferred Codex completion lookup is recorded under `FUP-0d9d6af0e545707a`.

## WO-289-D011

```json
{
  "id": "WO-289-D011",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Repeat the entire review selection with keep-going after an offline package dry-run aborted inside the sync inventory fixture. Preserve the package refusal, sync classification and scheduler settings.",
  "evidence": [
    "The first complete run judged code identity 50fc04d8a5846478b24b7ba81f30c8c10ac47f24936244aebe3d5bc0578a18c4 in 810625 ms. Its sync-fixtures inventory case expected the deliberately damaged release surface to be stale. The beacons package dry-run also exited with SIGABRT without the publication refusal marker, causing the result to be classified as a failure. The other package probes printed their required refusal. Twenty-one suites passed and the runner stopped the later work.",
    "The gate reported no memory failure and no deadline diagnostic. Its task timeline shows no other executing suite overlapping sync-fixtures. These observations do not establish the cause of SIGABRT.",
    "The identical real-inventory case in scripts/test-sync.mjs then passed alone under the bounded wrapper on the same worktree. The offline dry-run builds its own scratch manifests and configuration. No product or test-source changes answer this gate failure."
  ],
  "rejected": [
    {
      "option": "Accept a process abort as the publication refusal or count the isolated pass as a complete run",
      "reason": "The package must emit its refusal marker, and only a complete row can cover the review selection."
    },
    {
      "option": "Change the suite scheduling mode on this observation",
      "reason": "The failed suite already had no overlapping suite execution."
    }
  ],
  "reopenWhen": "The fresh complete run reproduces the package process failure or reports another failing suite."
}
```

## WO-289-D012

```json
{
  "id": "WO-289-D012",
  "date": "2026-12-01",
  "dispatch": "resume: next",
  "decision": "Repair the source rule found by the standalone document gate. Use the existing native harness prompt-line reader for trailing dispatch content. Only the host’s closing pasted_content wrapper is removed locally. Validate the new code identity in both complete selections.",
  "evidence": [
    "The review gate on code identity 50fc04d8a5846478b24b7ba81f30c8c10ac47f24936244aebe3d5bc0578a18c4 passed all 45 suites at 10:49:05.625 UTC. The subsequent document gate reported exactly one docs-check failure at harness-host.ts:1931: the prompt-tail expression read a fence by pattern. Twelve document suites passed before the runner stopped the later suites.",
    "The host already supplies harnessPromptLine for the first content line in a pasted or fenced input. The repaired producer reuses it for the remaining content after the dispatch; the finish hook still reads stored metadata only. The focused native-hook fixture covers both bare paste endings and a substantive widening line inside a fenced, id-bearing paste.",
    "The product gate passed before this source edit. Its row describes its own code identity. The source repair takes a fresh complete review and document gate, and its added lines stay in the handoff’s unreviewed count."
  ],
  "rejected": [
    {
      "option": "Exempt the new regular expression from the document source check",
      "reason": "The native transport reader already implements this distinction and is used for the dispatch’s opening line."
    }
  ],
  "reopenWhen": "The source check still reports a local fence reader, a bare paste is counted as steering, or actual direction inside the native paste is discarded."
}
```

## WO-289-D013

```json
{
  "id": "WO-289-D013",
  "date": "2026-12-01",
  "dispatch": "resume: verify",
  "decision": "Board the drive's budget advisory as a follow-up and return nothing on it. The shared worker-cap producer now gives the driven-budget stop the cap observation alone, so that advisory also leaves out the request sentence, and no criterion, decision or release-note line names it.",
  "evidence": [
    "docs/evidence/WO-289/verification-001-probes.md, F1: at the candidate the driven-budget advisory built from admitSubagentTool reads the count, the cap and that the work goes on, and its refusal still carries both remedy sentences. At bc428fac4, subagent-budget.ts set exceeded to the whole refusal text.",
    "scripts/lib/drive-session.mjs:663-700 prints stopAdvisory(\"driven-budget\", admission.exceeded) at advise, and harness-host.ts:8026 and :9339 pass admitDrivenTool's exceeded text on the same way. The advise cases of scripts/test-drive.mjs check only the continued-work clause and the refuse line.",
    "The Design says an advisory reports and asks for nothing, so the shorter text breaks no criterion and no behavior main had. The release notes' Substantive changes name three stops."
  ],
  "rejected": [
    {
      "option": "Fail the verification on it",
      "reason": "No criterion names the drive's budget, and the change follows the Design's rule for every advisory."
    },
    {
      "option": "Leave it as a sentence in the report",
      "reason": "An instance owner reading the release text would not learn that the drive's advisory no longer says how to raise its cap."
    }
  ],
  "followup": "Name the driven-budget advisory beside the three stops wherever the release text says which advisories now report only what they found, or record why it is left out. Reproduce with the F1 probe in docs/evidence/WO-289/verification-001-probes.md.",
  "reopenWhen": "The release text is written again at final review, or an instance reports that a drive's budget advisory left its owner without the way to raise the cap."
}
```

## WO-289-D014

```json
{
  "id": "WO-289-D014",
  "date": "2026-12-01",
  "dispatch": "resume: final review",
  "decision": "The final review judges all five criteria met, as VER-001 did, and returns nothing. Integration took in nothing. The review measures the three refusals on a build of the base, which VER-001 had left to the executor's digests, and finds them byte for byte the candidate's. It names the drive's driven-budget advisory beside the three stops in the release notes and the pull-request body, which is the repair WO-289-D013 asked for, and settles that follow-up. It commits the record of the v1.7.0 release close apart from this order's change.",
  "evidence": [
    "docs/evidence/WO-289/final-review-001-probes.md, The three refusals at the base: on a build of bc428fac4 outside the repository, the candidate's case 'an encountered dispatch bound, live gate and worker cap at refuse' passed its three digest comparisons, and the advise case failed its three 'advises without a refusal remedy' rows as the order's control for criterion 3 says. On the candidate both cases passed, 11 of 11.",
    "npm run worktree -- integrate WO-289 printed that the worktree is not behind main. origin/main, the merge base and HEAD are bc428fac4b0bc47e5e9d2cf922170b007e391e76, and the helper printed that a passing complete review row stands at the current code identity and that only npm run test:docs is owed.",
    "docs/final-reviews/WO-289/RELEASE-NOTES.md, Read before upgrading: the paragraph on advisories names dispatch-bound, live-gate, worker-cap and driven-budget, says an exported instance answers them at advise by default, and says the accept-overrun route is unchanged. packages/skeleton/src/stops.mjs, stopDefault: a row whose class is not work advises in an instance, and the four rows are of class record or bound.",
    "The edits of this review are to documents alone: the release notes, the pull-request body, this file, the probes and the report. No source file changed, so the complete review row of 2026-12-01 11:49:38 UTC stands.",
    "docs/product/07-execution-guide.md, Workflow closeout and releases: the next worktree start carries the pending sibling receipt into the new order's reviewed change. The untracked receipt names core commit bc428fac4b0b, which v1.7.0 tags."
  ],
  "rejected": [
    {
      "option": "Return the order on the fourth advisory",
      "reason": "The shorter driven-budget advisory follows the Design's rule that an advisory asks for nothing. It breaks no criterion and no behavior main had; only the account of what changed was incomplete, and the release text is the reviewer's to write."
    },
    {
      "option": "Carry criterion 3's refusal rows on the executor's digests alone",
      "reason": "A digest pinned from the candidate would pass on the candidate whatever the base printed. One build of the base and one named case settle it."
    },
    {
      "option": "Start another complete run",
      "reason": "The code identity did not change, and the closeout selection names the document gate alone."
    }
  ],
  "reopenWhen": "An instance reports that a drive's budget advisory left its owner without the way to raise the cap, or a refusal's bytes differ from main's at a later identity."
}
```

## WO-289-D015

```json
{
  "id": "WO-289-D015",
  "date": "2026-12-01",
  "dispatch": "resume: final review",
  "decision": "Record that the condition the planning pass of 2026-11-23 attached to the register row of WO-287-D027 is met, and change no role text in this review. That pass named the row's second item, the form the document check requires of a decision's dispatch field stated in the executor's role, as a boy-scout item of WO-289. The order as re-cut and filed carries no such item, so it closes without it.",
  "evidence": [
    "docs/planning/followups.json, FUP-fab6c96ffe7d5f46, latest disposition of 2026-11-23: deferred, with the reopening condition that WO-289 closes without its boy-scout item.",
    "A search of this order's text for the item, for 'dispatch field' and for the figure 240 finds nothing, and neither emitted executor root states the form.",
    "scripts/docs-check.mjs, validDispatch: a decision's dispatch field must open with a control prefix, stay on one line and hold at most 240 characters after the prefix, as WO-287-D027 describes."
  ],
  "rejected": [
    {
      "option": "State the form in the executor's role in this review",
      "reason": "It is a source edit at a new code identity, it adds bytes to the executor's root that the order's Cost line does not count, and a reviewer does not write a change and then certify it."
    },
    {
      "option": "Leave the row deferred",
      "reason": "Its own reopening condition names this order's close, and a planner reading the row would take the item as delivered."
    }
  ],
  "reopens": {
    "decisionId": "WO-287-D027",
    "observation": "WO-289 reached final review without the boy-scout item the planning pass of 2026-11-23 named for it, so the executor's role still does not state the form of a decision's dispatch field."
  },
  "reopenWhen": "A planning pass allocates or declines the dispatch-field item of WO-287-D027."
}
```
