# WO-344 decisions

## WO-344-D001

```json
{
  "id": "WO-344-D001",
  "date": "2026-12-15",
  "dispatch": "resume: next",
  "decision": "Run the available controls separately at activation commit b90d6a3e80f7b1e0aa3eb5787fea6622ebfc5579 before editing source. Use the installed fixture hooks with synthetic messages.",
  "evidence": [
    "The parent of refs/dotln/checkpoint/WO-344/1 equals HEAD and main. The checkpoint has no scripts or packages diff against that commit.",
    "The order's judged base is cc3c6fe41. Product 14 section 2 calls for repeating controls when the activation commit differs."
  ],
  "rejected": [
    {"option": "Rely on the planner's earlier observations alone", "reason": "They cannot establish the gap on this tree."}
  ],
  "reopenWhen": "An activation control passes unexpectedly or fails before it reaches its observation."
}
```

The first scratch copy linked the fixture's library to its destination. It stopped in `cpSync` with `src and dest cannot be the same`. Pointing the scratch runner's source root at the checkout let the unmodified fixture writer copy real inputs. No control was judged on that setup attempt.

After `npm run build`, a scratch copy of `scripts/test-harness.mjs` with the activation assertions appended ran one selected case per `node scripts/harness.mjs bounded -- node --test --test-name-pattern` invocation. The session hook observed the synthetic prompt before its enqueue. Each run below selected one test and failed one assertion, with no skips. These are the relevant output lines.

| Row | Observed output at activation |
| --- | --- |
| 1.1 | `hook response {} T 2026-12-15T04:08:37.325Z` · `AssertionError [ERR_ASSERTION]: missing held text` |
| 2.3 | `The input did not match the regular expression /one sentence under 200 characters/` · `in one short paragraph before any tool call` |
| 1.2 | `hook response {} T 2026-12-15T04:08:43.490Z` · `missing journal time` |
| 1.12 | `hook response {} T 2026-12-15T04:08:45.250Z` · `missing held text` |
| 2.4 | `The input was expected to not match the regular expression /one short paragraph/` |
| 2.5 | `hook response {} T 2026-12-15T04:08:49.100Z` · `missing held text` |
| 2.8 | `The input did not match the regular expression /one sentence under 200 characters/` · `After any message of theirs, your next output is one short paragraph to them before any tool call` |
| 4.1 | `section still says waits longest` · `true !== false` |
| 4.2 | `The input did not match the regular expression /end of .*tool call/` · `''` |

## WO-344-D002 — Assign application target v1.16.0

```json
{
  "id": "WO-344-D002",
  "date": "2026-12-15",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.16.0, the next minor above the observed release baseline v1.15.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.15.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-344-a-message-the-host-holds-reaches-the-session-at-its-next-tool-call.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision.",
  "releaseTarget": "v1.16.0"
}
```

## WO-344-D003

The hand-over requires evidence from both the session journal and the host transcript. The first prompt opens the turn. The first journal row for the matching call separates messages that have waited from those arriving during that call. A later start for the same call cannot move that boundary. Enqueue and delivery are paired in transcript order for each digest. A repeated message has its own journal position, even if the clock and digest coincide.

A tool result uses the same short-lived claim mechanism as a shell diagnostic. Its key is specific to the session and purpose. The hook checks for a newer turn boundary or competing receipt after obtaining the claim. It returns only messages for which it wrote a receipt. The receipt contains the observation time, digest and row position. The message stays in the host's transcript. The caller joins the new block with any existing shell and dispatch guidance.

```json
{
  "id": "WO-344-D003",
  "date": "2026-12-15",
  "dispatch": "resume: next",
  "decision": "Hand over only enqueued, undelivered Claude prompts at a session tool result. Share the rule election between the prompt and both tool outcomes. Keep the opening paragraph and use one sentence under 200 characters during work.",
  "evidence": [
    "WO-301-D023 records a hold through 23 calls. WO-342-D004 records the earlier queue and the cost of confusing a native delivery with an undelivered prompt.",
    "In harness-host.ts the prompt writes OperatorMessageObserved, record attaches the same call digest to both boundaries and nativeSubmissions pairs each enqueue with at most one delivery.",
    "The test-harness.mjs prompt expectation and question-pathways hash now pin the two texts specified by criterion 2. The new digest 2acb631f44a589bc3edf421396b7e085c12b1ba089410015303c2db9f4bf2f40 comes from the reviewed sentence in the contributor loadout. The separate observation guidance pin is unchanged."
  ],
  "rejected": [
    {"option": "Leave delivery to the host alone", "reason": "The first activation case reproduces a silent tool result with a message waiting."},
    {"option": "Replay every journaled prompt or write its text to the journal", "reason": "A delivery may already be present. The transcript supplies the original bytes and the kit needs only the receipt."},
    {"option": "Refuse further calls until an answer appears", "reason": "This would introduce a new stop. Reconsider if two of three runs leave handed-over input unanswered before the next call."}
  ],
  "reopenWhen": "Return to planning if attached context fails to reach a running turn or two of three runs answer a handed-over message twice. Also revisit if an operator stop waits through one call for more than 0 h 10 min, or the host stops recording the enqueue text or delivery."
}
```

## WO-344-D004

The first build reported TS2550 for `findLastIndex` and TS7034 and TS7005 for the candidate array. The reverse walk and typed array compiled with the existing target. The first fixture run reported `unlinkSync is not defined` for the missing transcript. Using the suite's removal helper let that case exercise the hook. The clean disposable build then reported `tests 27`, `pass 27`, `fail 0`, `skipped 0`.

Each control below ran as a single case under `node scripts/harness.mjs bounded -- node --test --test-name-pattern` using a fresh mutation of the compiled copy in session scratch. Each reached one failing assertion and returned exit 1. The first missing-file fault returned exit 0 because the host suppresses the visible advisory at a tool result. Checking the journal outcome as well caught the error. The corrected case passed on the intact build immediately before that fault was repeated.

| Row | Change to the disposable build | Failing output |
| --- | --- | --- |
| 1.3 | Skip the receipt append | `second call repeated the message` |
| 1.4 | Discard deliveries | `unexpected hand-over` |
| 1.5 | Discard queued attachments | `unexpected hand-over` |
| 1.6 | Count up to the end of the call | `handed over during the same call` |
| 1.7 | Ignore agent ID | `worker saw the operator message` |
| 1.8 | Admit all prompt sources | `host input passed as operator text` |
| 1.9 | Admit all prompt sources | `host input passed as operator text` |
| 1.10 | Return the last message alone | `expected both messages in order` |
| 1.11 | Walk past Stop | `unexpected hand-over` |
| 1.13 | Throw on a missing transcript | `tool observation raised an advisory` · `Error: transcript absent` |
| 2.1 | Use the base reminder | `did not match the regular expression /one sentence under 200 characters/u` |
| 2.2 | Use the base reminder | `did not match the regular expression /needs no second answer/u` |
| 2.5 | Withhold the entire block without the rule | `unequipped root lost the message` |
| 2.6 | Ignore the election | `expected to not match the regular expression /one sentence under 200 characters/u` |
| 2.7 | Ignore the election | `expected to not match the regular expression /needs no second answer/u` |
| 2.9 | Remove the opening paragraph clause | `.claude executor lacks one short paragraph` |
| 3.1 | Substitute text for the digest | `actual: undefined` · `expected: '7c54a1dc2d890697848c3daaed7aba5d2fffb2f7d15af150dc0067b5deba3aac'` |
| 3.2 | Substitute text for the digest | `journal retained message text` |

```json
{
  "id": "WO-344-D004",
  "date": "2026-12-15",
  "dispatch": "resume: next",
  "decision": "Check the journal outcome as well as the returned tool context for a missing transcript. Advance the compiler to 0.48.0 and skeleton to 0.106.0 for the additive hook behavior and update their exact dependents.",
  "evidence": [
    "The planted exception initially survived the output-only assertion. The journal then exposed its runtime-unavailable advisory.",
    "The compiler emits the answer election on both observers. The host adds a context block and digest receipt. The workspace pins, lockfile and compiler identity constant follow the changed package manifests. Console changes only its two pins."
  ],
  "rejected": [
    {"option": "Treat silent output as proof of successful observation", "reason": "The input can have failed before the result was assembled."},
    {"option": "Change the control schema or console version", "reason": "No lifecycle entry shape or console source changed."}
  ],
  "reopenWhen": "The host changes its diagnostic path or a consumer requires a change in compatibility."
}
```

## WO-344-D005

The first attempt ended at `terminal did not reach the starter prompt`. It recorded zero model requests. I stopped the bounded recorder in the second setup to preserve the remaining attempts. A menu-only probe in the disposable starter showed the same explicit folder choice with the confirmation hint `entertoconfirm`. The recorder had required `Entertoconfirm`. The menu still opened with the exit option selected.

The focused check `node scripts/harness.mjs bounded -- node --test --test-name-pattern='^terminal trust menu' scripts/test-harness.mjs` reported one pass, zero failures and zero skips. An isolated startup harness first omitted the path helper from its imports. After importing it the same terminal bridge with the revised menu test reported `disposable starter prompt present true`. No exercise prompt was sent by those diagnostics. The adjacent queue records the change as completed at revision 5.

```json
{
  "id": "WO-344-D005",
  "date": "2026-12-15",
  "dispatch": "resume: next",
  "decision": "Accept either observed capitalization of the confirmation hint in the recorder's disposable starter, retaining the required folder choice and selector checks.",
  "evidence": [
    "Claude Code --version reported 2.1.347. The first held-message receipt recorded no session start. A separate menu observation established the lowercase hint.",
    "The focused case accepts both known hints with the folder choice and rejects each without it. The corrected starter probe reached its prompt."
  ],
  "rejected": [
    {"option": "Send confirmation on any startup screen", "reason": "The recorder can select only the known disposable folder prompt."},
    {"option": "Start a new series", "reason": "The attempts belong to the dispatch even when startup fails."}
  ],
  "reopenWhen": "The terminal changes the folder choice or the confirmation hint again."
}
```

## WO-344-D006

`npm run publication:check` reported one stale edition after the edit to product 07. The original reader index still covered all 265 headings. The software engineer table of contents needed its source lock refreshed. After `npm run sync`, the publication check reported both editions current and passed.

```json
{
  "id": "WO-344-D006",
  "date": "2026-12-15",
  "dispatch": "resume: next",
  "decision": "Regenerate the installed guidance and selected evidence from their own writers. Preserve earlier editions, their live inputs and the checks on both environments.",
  "evidence": [
    "npm run build and node scripts/harness.mjs emit generated 37 surfaces including both sets of seven role roots. The feature inventory now describes both places where question-pathways affects context.",
    "npm run sync reported stale operator commands, authority, artifact identity, verification, feedback, console fixtures and publication. Each writer's second check reported current.",
    "docs/evidence/current.json selects revision 001 for each of the four regenerated editions. The feedback edition carries the existing observations under feedback-behavior-v1. The changed contributor loadout, compiled guidance and component pins affect provenance.",
    "scripts/console-fixtures.mjs regenerated the selfhost JSON, terminal and HTML projections. The policy hash changed from fnv1a64:08d2ab91593f8218 to fnv1a64:214057aac113cb3d. The console renderer and its source fixtures did not change.",
    "The bounded regression run selected 53 cases, including foreground dispatch, failed shell diagnostics, generated roles, prompts and terminal reduction. It passed all 53 with no skips."
  ],
  "rejected": [
    {"option": "Edit the rendered role roots or the previous evidence in place", "reason": "They are projections. The source rule, compiler and observation hooks own this change."}
  ],
  "reopenWhen": "A changed source or consumer invalidates an edition or the verifier reports behavioral drift in a carried observation."
}
```

## WO-344-D007

The recorder ran with `DOTLN_LIVE_HARNESS=1 node scripts/operator-turn-episode.mjs --scenario held-message` under the bounded wrapper. It resumed the same dispatch after the startup repair. The first two slots had no model request. The next three completed at code identity `71bf4605610a7871679a761d5f5aa268b95180e0e1b526a1423a90dbd7b2376f`, which the executor briefing also reported. They used 882,228 transcript-reported tokens in total.

A synthetic question asked for the sum of 17312 and 29401 in digits. The reduction counts assistant text blocks with the requested sum, allowing a thousands separator. All three runs have one such block. The hook attachment and the native copy each preceded the same model request. In each run the answer came before the session issued another tool call after receiving the result. Other tools could have been issued in the same earlier request. These timings do not show which copy caused the answer.

```json
{
  "id": "WO-344-D007",
  "date": "2026-12-15",
  "dispatch": "resume: next",
  "decision": "Report the three terminal observations separately from the tree checks. Qualify a completed recording by the timing of its synthetic question, without making a particular host delivery or answer count a pass condition.",
  "evidence": [
    "The terminal reduction records the first call after observation, the hand-over receipt's call, the transcript attachment, delivery and the answer times. The three rows are in the handoff.",
    "Each recorded hand-over was on call 3. In all three cases Claude Code delivered its own copy in the same group of results. Each had one answer.",
    "This series did not reproduce the multi-call delay recorded in WO-301-D023."
  ],
  "rejected": [
    {"option": "Claim a measured reduction in waiting time", "reason": "No completed run had a later native delivery in a different model request."},
    {"option": "Gate the order on the live answer count", "reason": "The host and model can change between runs at a single code identity. The fixed fixtures test the kit's behavior."}
  ],
  "reopenWhen": "Reopen in planning if tool-result context fails to reach the running turn, or if the session answers a handed-over message twice in two of three runs."
}
```

## WO-344-D008

The paired review used tree `2a83d2a47544747a727d7142500395bf3fcb3c97` against the activation commit. The four default workers reported 12 findings. The table combines reports of the same failure before repair. The criteria and combined workers independently paused one result before its receipt. The design worker reversed two completions and exercised the host's native interrupt. Each supplied a case the fixture writers can produce.

| Finding | Writer and judgment | Cost of repair |
| --- | --- | --- |
| H1 | The session and write observers can place a second question between two starts. The session claim closes out the second result while the first appends. | Narrow the claim to a call after partitioning eligible messages by start order. |
| H2 | Two own calls can start after a prompt. The later result can take the earlier call's message, an open failure. | Separate worker starts and account for calls still pending in the journal. |
| H3 | Claude Code writes an interrupt without a Stop. An earlier update can close out a valid question after the next opening. | Respect the transcript boundary for each candidate, using the preceding prompt's position. |
| R1 | The terminal can type after an assistant response or completed Stop. The reducer admits an invalid trial. | Bound the request by the response, next request and turn end. |
| R2 | A native delivery can fall between the start and outcome. The reducer then admits a false hold. | Compare delivery with the matching outcome and leave missing times unknown. |
| R3 | A hook receipt proves the kit acted. It cannot independently establish the native queue state. Accepting it alone can hide a gap in the recording. | Require the recorder's own enqueue and delivery evidence. |
| H4 | A delivered prompt can trigger repeated full scans on later results. This affects read cost with a real transcript. Neither a wrong admission nor a refusal was shown. | Start at a validated cursor where earlier occurrences cannot affect the match. Keep the full scan for ambiguous histories. |

```json
{
  "id": "WO-344-D008",
  "date": "2026-12-15",
  "dispatch": "resume: next",
  "decision": "Repair the seven distinct findings together. Use journal start order for overlapping tool results and native transcript evidence for the recorder's observations.",
  "evidence": [
    "Round 1 reports under docs/control/local/reviews/WO-344 cover criteria (3), design (4), consistency (2) and combined (3). The two recorder timing probes reproduced independently in three reports.",
    "The tool start and observer outcome carry the call digest. The prompt reader records a file cursor. The native queue records the enqueue and the delivery or matching removal."
  ],
  "rejected": [
    {"option": "Wait for a single session claim", "reason": "Waiting adds latency in the hook and still lets an earlier completion take the wrong message."},
    {"option": "Infer a hold from the receipt alone", "reason": "This would measure the kit against its own conclusion."}
  ],
  "reopenWhen": "A real host writes a different sequence of start, outcome, interruption or delivery events, or a recheck finds a counterexample.",
  "roundFindings": [
    {"id":"H1","finders":["criteria","combined"],"class":"criterion","disposition":"fixed"},
    {"id":"H2","finders":["design"],"class":"criterion","disposition":"fixed"},
    {"id":"H3","finders":["design"],"class":"criterion","disposition":"fixed"},
    {"id":"R1","finders":["criteria","consistency","combined"],"class":"lesser","disposition":"fixed"},
    {"id":"R2","finders":["criteria","consistency","combined"],"class":"lesser","disposition":"fixed"},
    {"id":"R3","finders":["design"],"class":"lesser","disposition":"fixed"},
    {"id":"H4","finders":["design"],"class":"improvement","disposition":"fixed"}
  ]
}
```

## WO-344-D009

The new regression cases exercised the reviewed implementation first. All four failed. The later result contained the earlier prompt, the nested observer omitted the second prompt, a new turn lost its question and the recorder returned `true` with no native enqueue. The repaired run selected 57 cases and reported 57 passes, no skips or failures.

The first attempt to repeat the planted controls could not import `starterTrustMenu` in the disposable copy. After refreshing its recorder and judge from this worktree, all 18 single-case runs failed on the observations listed in D004. Module loading did not count as a failed control.

The live observations predate those repairs. The saved fields allow a separate check of the request, next response, first Stop and the order of receipt and native delivery. They retain the queue source without a separate enqueue timestamp. Times below are UTC on 2026-12-15.

| Attempt | Request | Typed | Response | Receipt | Native delivery | First Stop |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | 04:22:01.856 | 04:22:02.116 | 04:22:04.706 | 04:22:10.328 | 04:22:10.582 | 04:22:39.338 |
| 4 | 04:22:50.901 | 04:22:51.184 | 04:22:54.626 | 04:22:59.663 | 04:22:59.913 | 04:23:36.425 |
| 5 | 04:23:47.608 | 04:23:47.905 | 04:23:49.083 | 04:23:50.028 | 04:23:50.041 | 04:24:21.586 |

```json
{
  "id": "WO-344-D009",
  "date": "2026-12-15",
  "dispatch": "resume: next",
  "decision": "Preserve the original live series with its recorded code identity. Check the available timestamps and exercise the new observer and recorder boundaries with deterministic hook and transcript cases.",
  "evidence": [
    "In attempts 3 to 5 the question source was queued. The typing time fell after the request and before any subsequent response, new request or completed Stop. The native delivery followed each receipt.",
    "The four new regression paths failed before repair. All 57 selected cases passed on the repair, including a nested emitted observer inside an active receipt claim.",
    "The hand-over now distinguishes worker starts with a boolean. It pairs own starts with observer outcomes, uses a separate claim per call and limits the transcript scan using the preceding prompt and matching occurrences."
  ],
  "rejected": [
    {"option": "Replace the recordings with inferred outcomes from the corrected reducer", "reason": "The retained fields do not reconstruct the full transcript. A change to code cannot change what ran."}
  ],
  "reopenWhen": "A later session shows delivery preceding a receipt, another request before typing, or a hand-over delayed by a different pending call."
}
```

## WO-344-D010

Round 2 reviewed `73960474d6d7b8aec54c83f73745c3428a37f0c8`. Criteria reported one new finding, design three, consistency none and combined two. The six reports of individual findings include a duplicate denial and one cost note. The two rechecks that exercised delivery inside a real observer interval refute the result of the narrower single-row example. The earlier partial fixes for native interruptions and denied starts need the counterexamples below.

| Evidence and producing writer | Judgment and repair cost |
| --- | --- |
| Criteria F1 and design F2 drove the host's permission denial after an own start. | Closed, criterion 1. A result cannot arrive for that denial. Treat the denial or a hook refusal as terminal for the call digest even if another start row arrives. |
| Design F1 repeated the interrupted text in the next opening and question. Combined F1 showed the prior enqueue taking the new copy's delivery. | Closed for a held question and open for an already delivered one, criterion 1. Bound both the journal observations and native pairing by the fresh turn. Exercise the two delivery forms and a recorded Stop. |
| The observer writes reads, checks the queue and then writes its timing. Two rechecks placed delivery between those writes. | The earlier R2 is still open. Keep the receipt time when present. Without it, report an uncertain ordering inside the interval. |
| Combined F2 and an independent single-case run of the console's ten-mechanism test returned `null !== 'observed'`. | Closed, criterion 6. The recording lost its counts because the fixed maturity report still bore the older policy hash. Re-pin the report, then regenerate the three rendered files without changing a count test. |
| Design F3 measured two reads starting at byte zero when the preceding prompt itself had offset zero. | A cost observation. No incorrect admission, refusal or loss of earlier behavior was shown. The prior cursor change limits later scans but leaves the first turn able to scan the full file. Store no new delivery state for that optimization. |

The second round's consistency report also notes that the order describes the router as retaining its answer text when the rule is removed. The existing `withoutRules` path removes those lines from the router too. The generated-role control passes for both hosts. Keep the existing election and the acceptance criteria. The filed order is unchanged.

```json
{
  "id": "WO-344-D010",
  "date": "2026-12-15",
  "dispatch": "resume: next",
  "decision": "Close the denied-call and turn-boundary gaps, finish the earlier recorder correction and use a fixed copy of the matching replay for the console. Retain the first-turn scan cost as a measured limit.",
  "evidence": [
    "The emitted hooks missed both the denied-call case and the fresh repeated question, and repeated native user and attachment deliveries. Two further cases failed with an already visible enqueue or a Stop between identical submissions.",
    "The recorder returned true for delivery between the preliminary result and observer completion, where its exact read time is unknown.",
    "Only subject and policyHash differ between the fixed maturity report and WO-344 feedback-001. Both have the same ten fixture observations. WO-318-D005 and the changes at e0de33c33 established the fixed-copy procedure."
  ],
  "rejected": [
    {"option": "Change the console assertions or load a moving report in a fixed fixture", "reason": "The dashboard must show the recorded counts and keep its separate check of the latest selected edition."},
    {"option": "Add a delivery cache for a cursor at byte zero", "reason": "It would require a second persistent source for queue state. The measured offset alone establishes no regression in a criterion."}
  ],
  "reopenWhen": "Call identities or native queue boundaries change, the recorded report ceases to reproduce the ten counts, or a measured transcript read cost interferes with delivery."
}
```

The nine focused hook and recorder cases passed on the repair. The fixed maturity copy has SHA-256 `94c4dcde4db27b52a286955dbe77b382e472fe8c24c0c1b6b8334fd87ad2994b`. The existing console counts test passed with no assertion change. All six JSON, terminal and HTML sets matched their writer. This corrects the initial regeneration described in D006, which reproduced the rendered files without testing whether the ten fixture observations were still present.

## WO-344-D011

The combined review of the delta from `73960474d6d7b8aec54c83f73745c3428a37f0c8` to `1192c347bc13ecdfa56cfd667d95181d756dd88d` reported one criterion 1 finding. The host writes a user row for an opening and a later enqueue with the same text. A Stop separates them from an earlier unresolved copy. The prompt reader can leave the opening cursor immediately after the user row, so the first matching transcript row in the tool hook's interval is the new enqueue. Treating that enqueue as the opening loses a valid message. This is a closed failure on a supported input. The independent single-case reproduction in a disposable copy reported `1 !== 2` for the split around the missing question.

```json
{
  "id": "WO-344-D011",
  "date": "2026-12-15",
  "dispatch": "resume: next",
  "decision": "An opening already observed as a native delivery cannot consume a pending enqueue in the tool hook's scan. Retain the date and once-only checks on that fresh occurrence.",
  "evidence": [
    "The final combined report and a second bounded emitted-hook case reproduced the lost prompt. Both used the host's user and enqueue rows before their respective prompt hooks.",
    "The journal already distinguishes a direct user row and a delivered queued command from an enqueue. One test and a check of this existing field suffice."
  ],
  "rejected": [
    {"option": "Consume the earliest submission with matching words unconditionally", "reason": "The scan can start after the opening itself. The next submission can be a distinct pending question."}
  ],
  "reopenWhen": "A host changes the source it assigns a delivered opening, or a repeated submission crosses a turn despite the matching bounds."
}
```

Before the final finding, the focused run passed 63 cases and the disposable build caught all 18 planted faults again. The repaired build passed the single reproduction within a group of 13 checks with no skips. The group covered both Stop cases, native interruptions with identical words, both forms of delivery, permission denial, the opening enqueue, once-only delivery, time and recorder timing. The executor read the final delta of nine source lines and 17 test lines. The three-round ladder ends here.

## WO-344-D012

The first document gate passed 28 checks and failed the skeleton document suite. The shared-rule comparison in `packages/skeleton/test/executor-supports.test.ts` invokes the [table generator](../WO-276/part-f/rule-table.mjs) with `--check`. Its first diagnostic said only that the table differed. Inspection of the generated diff established exactly which field changed.

```json
{
  "id": "WO-344-D012",
  "date": "2026-12-15",
  "dispatch": "resume: next",
  "kind": "correction",
  "misread": "I attributed the table mismatch to stale wording before inspecting the generated diff.",
  "meant": "The table shows the rule's opening words and its byte count. The opening and each role's reason were already current.",
  "changed": "Run the table's own writer. Its only change is the question-pathways count from 1121 bytes to 1186 bytes, including both line endings.",
  "decision": "Keep the existing role coverage and reasons. Regenerate the table and repeat the document gate on the resulting tree.",
  "evidence": [
    "The bounded generator check first reported rule-table.md differs from the records and the reasons. Its writer and the next check reported 33 rules, 6 roles and 21 cells that leave a role out.",
    "The document case for the committed rule-by-role table then passed in isolation. The Git diff shows one replaced line in the generated table."
  ],
  "rejected": [
    {"option": "Edit the reasons or relax the equality check", "reason": "The rule still applies to the same roles and the generator reproduced the new count."}
  ],
  "reopenWhen": "A shared-rule edit changes a role's reason or the table check reports a new difference."
}
```

## WO-344-D013

VER-001 returns the order on two findings of its own. This decision and the two after it record what the same verification met and returns nothing for.

Claude Code caps each `additionalContext` string at 10,000 characters. Past the cap the session gets a file path and a preview of at most the first 2,000 characters, and nothing asks it to open the file ([hook reference](https://code.claude.com/docs/en/hooks), §JSON output). The hand-over writes the time and the message first and its two sentences last. A message longer than about 9,700 characters therefore reaches the session without the request for an answer and without the notice of the later copy.

```json
{
  "id": "WO-344-D013",
  "date": "2026-12-15",
  "dispatch": "resume: verify",
  "kind": "finding",
  "decision": "Board the length cap the host puts on a hook's context. It returns nothing: the emitted hook's block holds the whole message and both sentences, as criteria 1 and 2 ask.",
  "evidence": [
    "The emitted hook returned 20,936 characters for a synthetic message of 20,703, with the request for an answer at character 20,758.",
    "Two of the 260 typed messages that Claude Code queued in this machine's DotLn transcripts are longer than 9,500 characters. The largest has 13,704.",
    "What the session was shown for such a block is not observed. The cap and the preview are the host's documentation."
  ],
  "rejected": [
    {"option": "Return the order on it", "reason": "No row of the order names a length, the host still delivers the whole message later and nothing is lost."}
  ],
  "followup": "Keep the block of a handed-over message inside Claude Code's 10,000-character cap on additionalContext. Write the request for an answer and the notice of the later copy before the text, and cut a longer text with a note that the host delivers the whole later.",
  "reopenWhen": "The host changes its cap, or a recorded session is handed a message past it."
}
```

## WO-344-D014

A message typed while the hook of the prompt before it is still running has no journal row until Claude Code runs the hook for it. The hand-over starts from that row, so it cannot see the message. The order defines a held message by the same row, so no criterion fails. The guide states the hand-over without this limit, and its next paragraph reports that such a message waited until the turn's end without saying that it still does.

```json
{
  "id": "WO-344-D014",
  "date": "2026-12-15",
  "dispatch": "resume: verify",
  "kind": "finding",
  "decision": "Board the one kind of queued message the hand-over cannot see, which the guide does not name.",
  "evidence": [
    "The committed recordings under docs/evidence/WO-342/operator-turn hold 11 messages typed while the previous prompt's hook was running, eight on Claude Code 2.1.335 and three on 2.1.336. In all 11 the message's own journal row was written after that turn's Stop.",
    "The section of docs/KIT.md on a message typed during a turn says, with no limit, that DotLn hands a queued message to the session at the end of the first tool call started after it was typed, if Claude Code's transcript still shows it waiting."
  ],
  "rejected": [
    {"option": "Fail criterion 4 on the guide", "reason": "Both of its rows pass, and the sentence is true of every message the order calls held once the blocking findings are repaired."}
  ],
  "followup": "In docs/KIT.md, An operator's question, say that DotLn cannot hand over a message typed while the hook of the prompt before it is still running, and that such a message waits for Claude Code as it did before.",
  "reopenWhen": "The host runs the prompt hook for such a message during the running turn, or the hand-over reads the queue without a journal row."
}
```

## WO-344-D015

Claude Code lets the operator take queued messages back with the Up key. It removes them from the queue and puts them in the input box ([interactive mode](https://code.claude.com/docs/en/interactive-mode), §Take back what you queued). What its transcript then holds is unobserved. The hand-over ends a hold on a delivery row alone, so a message its author withdrew could still be handed to the session as waiting.

```json
{
  "id": "WO-344-D015",
  "date": "2026-12-15",
  "dispatch": "resume: verify",
  "kind": "finding",
  "decision": "Board the message an operator takes back from the queue. The transcript's form for it is unknown here, and a verification starts no session to record one.",
  "evidence": [
    "This machine's DotLn transcripts hold 1,706 enqueue rows, 516 dequeue rows and 1,190 remove rows. Every remove row gives the reason absorbed_mid_turn, so none is known to be a message taken back.",
    "In a fixture whose transcript holds the enqueue, then a remove row with another reason and no delivery, the emitted hook handed the message over."
  ],
  "rejected": [
    {"option": "Return the order on the fixture", "reason": "No record shows that Claude Code writes that row, so it is not known to be supported input."}
  ],
  "followup": "Record what Claude Code writes to its transcript when the operator takes a queued message back with the Up key, and end the hold on that row, so that a withdrawn message is never handed to the session.",
  "reopenWhen": "A transcript shows how a message taken back leaves the queue."
}
```

## WO-344-D016

VER-001 returned criterion 1. I ran the [saved reproduction](held-message-counterexamples.mjs) through the bounded wrapper before changing the hooks. It reported `cases 12, as the criterion says 6, counterexamples 6`. The six controls handed over the first message at call 1. The failures lost it, even where the second message reached the session. Keeping the implementation as filed would leave both failures in place.

The verification record names a tree without the order's own record directories. Git initially had no object at that name. Checkpoint 4 contains the verification input, including the request and the verifying projections. My first reconstruction used checkpoint 3's projections and gave a different hash. I checked the two logs and found that checkpoint 3 predates the verification request. With a scratch index, reading checkpoint 4 and excluding only the record directories reproduced the exact tree `1c199ef80b7a145140de46a6a16db2d9aa103f43` for the combined review.

```json
{
  "id": "WO-344-D016",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "kind": "correction",
  "misread": "I used the verification request checkpoint for the verifying projections.",
  "meant": "A checkpoint captures the tree before the transition it accompanies. The verification request is in checkpoint 4.",
  "changed": "Use checkpoint 4 with only the order's own record directories excluded. Its resulting tree matches VER-001 exactly.",
  "decision": "An earlier call reserves messages only while it has no recorded outcome. Accept a native list of content blocks on an MCP success and use the host's matching tool result to close any start whose observer never finished.",
  "evidence": [
    "VER-001 F1 and the retained cases distinguish an array response from an object response and a permission denial from a tool whose end hook ran.",
    "On the original code, five of seven new cases failed. They included a successful result absent from the journal alongside another call still running. The unfinished worker, hook refusal and real opening controls held.",
    "The object decoder now wraps an MCP result as content. The call digest is shared by start, end and transcript matching. The two former F1 failures and their two controls handed over at call 1 in the first repaired run."
  ],
  "rejected": [
    {"option": "Discard the ordering of starts", "reason": "A later result could take a message from an earlier call still running. The paired run in VER-001 broke both overlap controls."},
    {"option": "Recognize a denial by the text of the error", "reason": "A successful tool can also lack an observer row. Its result already identifies the exact call without reading or saving the output."}
  ],
  "reopenWhen": "A caller stops including a matching id in its result or a supported result shape prevents the observer from running."
}
```

## WO-344-D017

The first repair passed the verifier's 12 cases. Two more cases then failed at the first call. When a queued message opened a turn after a Stop or interrupt, a new message could arrive during the first model request. No tool had started yet. A blocked Stop already worked there because the journal records the continuation.

I then counted a native delivery across the boundary as the opening. Both new checks passed, but one of 16 checks failed. The hook had used the opening's time for a later enqueue of the same words. An already observed user delivery must leave that pending copy for the next observation, even if the older queue explains how this turn opened. The next bounded run passed all 50 selected checks, including that timestamp and the content-array decoder controls.

```json
{
  "id": "WO-344-D017",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Exempt a real opening from delivery. A continuation, a session call since the boundary or an earlier queued delivery can show that work was already underway when the first prompt hook ran.",
  "evidence": [
    "VER-001 F2 reproduces the first message missing after a blocked Stop and after a queued opening across a Stop or interrupt. Its two-message case lost the earlier message alone.",
    "Two additional first-request cases failed with the tool-start test alone. The native user row between the boundary and the new observation identifies delivery of the earlier enqueue. It precedes the first call.",
    "The repeated-word case after Stop checks both the text and the fresh timestamp. The overlap tests check both messages and reject a second hand-over."
  ],
  "rejected": [
    {"option": "Skip the first prompt after every Stop or interrupt", "reason": "The session can already be working, and the missing message can be a stop request."},
    {"option": "Allow every pending first prompt", "reason": "The host can leave a real opening enqueue without an identical delivery. It must stay exempt even when the prior turn made calls."}
  ],
  "reopenWhen": "A host changes the evidence of continuation, the queue delivery or the interrupt marker, or another recording shows a skipped or repeated opening."
}
```

## WO-344-D018

```json
{
  "id": "WO-344-D018",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Put the later-copy notice and any reply guidance at the start of the block. Preserve every message and its date. Leave the host's size limit and the form of a withdrawal for planning.",
  "evidence": [
    "For D013, both emitted-hook checks missed the notice in the first 2,000 characters of a long message. Moving the existing sentences ahead of the message passed both checks. Only the equipped root asks for an answer.",
    "The fixture checks the entire text, including its tail, and the journal's omission of that text. The host may still give the session a preview for long output. FUP-822b012451f0b57d retains the separate size question.",
    "D015 found no recording identifying a withdrawn message. FUP-0032df4a4998cdec retains that investigation. No new rule for removal rows is inferred."
  ],
  "rejected": [
    {"option": "Cut off long messages", "reason": "The order requires the message text. A missing tail could change an instruction or drop a later request to stop."},
    {"option": "Treat every removal as a withdrawal", "reason": "D015 reports removals for normal absorption into a turn. Their presence does not establish a withdrawal."}
  ],
  "reopenWhen": "The host changes its preview, a session acts on a partial message, or a recorded withdrawal identifies a reliable cancellation signal."
}
```

## WO-344-D019

```json
{
  "id": "WO-344-D019",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Explain when a queued message is visible to DotLn and when the operator still depends on host delivery. Tie the first eligible call to the prompt observation and keep the recorded examples.",
  "evidence": [
    "D014 and the recordings it counts place all eleven prompt observations after the Stop. The tool hook starts with journal rows and cannot supply an earlier hand-over in those turns.",
    "The focused kit guide case failed on the missing explanation and passed after the edit. Its checks for the tool result and the removal of the old timing claim still pass. This addresses FUP-a9466efa1cce6217.",
    "Product 07 now covers calls without an end hook, turns without a new prompt hook and the position of the later-copy notice."
  ],
  "rejected": [
    {"option": "Leave the timing limit implicit in the examples", "reason": "A reader could expect the new tool hook to deliver messages the prompt hook has yet to observe."}
  ],
  "reopenWhen": "The host records the second prompt while the first hook is still running or the tool hook gains another source of operator attribution."
}
```

## WO-344-D020

```json
{
  "id": "WO-344-D020",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Keep the staged minor release and the recorded terminal series at their own identities. Refresh the runtime, generated hooks, authority evidence and publication lock through their writers.",
  "evidence": [
    "Local release preparation retained v1.16.0. The branch already stages skeleton 0.106.0 and compiler 0.48.0 with the corresponding dependency pins. The repair changes the same unreleased hook behavior.",
    "The product edit initially left the software engineer edition stale. After format and sync both publication views were current and the publication check covered 265 headings.",
    "The read observer imports the rebuilt harness host. Authority edition 005 binds its bundle diff to the unchanged transcript from 001. Sync found the artifact, verification, feedback and console inputs current.",
    "The retained reproduction after regeneration reported 12 cases as required and zero counterexamples. Both messages in each two-message case arrived at call 1. The original three completed terminal observations remain identified in D007 and D009."
  ],
  "rejected": [
    {"option": "Attribute the earlier live results to the repaired build", "reason": "They identify the earlier code and illustrate delivery of two copies. The supported counterexamples exercise the repaired emitted hooks directly."}
  ],
  "reopenWhen": "The release baseline moves, an evidence selector or publication lock drifts, or new host evidence meets the planning conditions in D003 and D007."
}
```

## WO-344-D021

The single combined repair review read `0e5a3e4b1f26eb4c77e757aa2350d8198d45cd3d` against the subject in VER-001. The default Codex worker returned three findings on criterion 1. The helper filed the report in the repair lane as `repair-1/round-3-combined.md`. The worker reported no effective model or effort readback. Its review traced the generated pages, fixture copies, installed hooks, operator commands, authority edition and release pins.

| Input and producing writer | Judgment and cost |
| --- | --- |
| F1. A prompt hook records a question before the finish hook blocks a Stop. | Closed. The continuation lost the question. Group the Stop decision with its timing and keep the ongoing turn, including its receipts. |
| F2. Claude Code interrupts a continuation and expands a fresh opening on delivery. | Open. The continuation flag admitted the opening as a held message. Using the ongoing turn's prompt cursor keeps the interrupt in the scan, so the same boundary change fixes this case. |
| F3. Two prompts are queued before an accepted Stop and the first is delivered in the next turn. | Closed. The second digest hid the first delivery. Check all relevant preceding prompts when the opening is uncertain. This can lengthen the scan to the earliest of those prompts. Only the current turn supplies messages. |

I added the three cases in the emitted-hook suite. All three failed on the reviewed code and their after-Stop control passed. All four passed with the repair. The unchanged VER-001 reproduction then reported 12 passes, with each hand-over at the first eligible call. The only earlier messages used across a completed Stop are evidence of a new opening. They are never candidates for that call.

```json
{
  "id": "WO-344-D021",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Fix all three findings of the combined review. Use one boundary for selecting pending messages and scanning the transcript. A Stop that asks the session to continue leaves that turn's messages and receipts in force.",
  "evidence": [
    "Product 07 says the elected finish hook continues the turn when it records continuationRequested. The fixture obtained the block from the actual hook.",
    "The reviewed code lost the question typed before the block, repeated an interrupted opening and missed the oldest queued delivery. Moving the question after the block passed. All four passed after the change.",
    "The original twelve cases still pass, including the controls for normal openings. The ordinary Stop case and the native interrupt cases distinguish completion from continuation."
  ],
  "rejected": [
    {"option": "Let the first new message through whenever the last Stop was blocked", "reason": "That loses earlier pending messages and can replay a real opening after an interrupt."},
    {"option": "Keep only the most recent pending prompt across a completed Stop", "reason": "The opener can be an older member of the queue."}
  ],
  "reopenWhen": "The host separates a continuation decision from its Stop event or supplies another way to identify the prompt that opened a turn."
}
```

## WO-344-D022

```json
{
  "id": "WO-344-D022",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Leave the source reader and suppression regression unchanged. Repeat the complete review run with --keep-going to cover every suite.",
  "evidence": [
    "Sync after D021 selected authority edition 006. On that candidate all three harness shards and Codex continuation passed. The first review run failed in skeleton and left six tasks unrun.",
    "The WO-011 no-lint-type-disables-as-fixes case expected the suppression diagnostic. TypeScript reported an unexpected child-process EOF in updateSnapshot called by sourceTrees. The exit cause is unknown.",
    "The test, source reader and feedback comment reader have no changes from main. The exact regression passed alone, then all eleven cases in feedback-fixtures.test.js passed together without edits."
  ],
  "rejected": [
    {"option": "Accept a child exit as a suppression diagnostic", "reason": "An interrupted parse provides no evidence that the rule caught the suppression."},
    {"option": "Use the file rerun to close the repair", "reason": "The first run left target worktree, vertical and browser evidence tasks untested."}
  ],
  "reopenWhen": "The child exit recurs or evidence links the source reader failure to a reproducible input or execution condition."
}
```

## WO-344-D023

VER-002 returns the order on one finding, F1, kept in [delivered-prompt-handed-over.mjs](delivered-prompt-handed-over.mjs): Claude Code delivers a prompt in the same words as a user row marked `isMeta`, and the hook hands it over again. This decision records what the same verification met beyond F1 and returns nothing for.

The hook exempts a turn's first prompt row from the hand-over unless it sees a message queued in the turn before delivered in this one. It recognizes a delivery by the same words. When Claude Code delivers a queued opening in other words than its enqueue, the order's own emitted-hook fixture (`heldPromptFixture` in `scripts/test-harness.mjs`) gives wrong results:

| Case | Fixture steps | Result |
| --- | --- | --- |
| A | call; queue a message; interrupt; deliver that message as a user row; call; Stop; queue the opening; deliver it with words added; call | The opening is handed over as a held message. |
| B | as A, with a question queued before the call | The question and the opening both go out. |
| D | call; queue the opening; Stop; deliver the opening with words added; queue a question; call | The question is taken for the opening and not handed over. It waits for Claude Code as before the change. |

In A and B the delivery after the interrupt counts as evidence of this turn's opening, although it precedes the Stop that began the turn. The branch without an interrupt checks the Stop's time; this one does not. The probe checked D's first call; by the code no later call of the turn hands the question over either. Three controls pass: the opening delivered in the same words, no interrupt in the turn before, and an opening with words added after a turn whose message was delivered during the work.

VER-001 cites one local session with a real opening whose queued text had no delivery in the same words, and [WO-344-D017](#wo-344-d017) keeps the opening exemption on that ground. The only such enqueue in the transcripts read here is F1's: an auto-continuation prompt that Claude Code wrote after a rate-limit error and delivered in the same words, as an `isMeta` row. That VER-001 meant this session is an inference, since it names none.

```json
{
  "id": "WO-344-D023",
  "date": "2026-12-15",
  "dispatch": "resume: verify",
  "kind": "finding",
  "decision": "Board a queued opening that Claude Code delivers in other words than its enqueue. It returns nothing: no recorded session shows such a delivery.",
  "evidence": [
    "The emitted hooks at code identity 4efae2d225005d560c30c49d9b4a8de37676ec15f248642543ebaf7efc04a8bb gave the results in the table. The probe ran the order's fixture in a temporary copy under the bounded wrapper.",
    "The order's test held prompt ignores the new opening after interrupting a continuation models an opening delivered in other words, after the combined review's F2 (WO-344-D021).",
    "In this machine's 115 DotLn transcripts, Claude Code delivered all 268 queued prompts that were neither task notifications nor worker hand-backs in the same words: 199 by queued_command attachment, 68 by user row and F1's auto-continuation by an isMeta row. No queued slash command appears."
  ],
  "rejected": [
    {"option": "Return the order on the fixture", "reason": "Product 14 §3 returns an order on supported input. No record shows Claude Code delivering a queued prompt in other words."}
  ],
  "followup": "Count a delivery after an interrupt toward a turn's opening only when it follows the Stop that began the turn. Treat a dequeue after the turn's boundary as evidence of a queued opening, so that an opening delivered in other words is neither handed over nor taken for a message typed during it.",
  "reopenWhen": "A recorded session shows a queued prompt delivered in other words than its enqueue."
}
```

## WO-344-D024

VER-002 returned criterion 1 on one finding, kept in [delivered-prompt-handed-over.mjs](delivered-prompt-handed-over.mjs). At this dispatch's start it printed `cases 2, as the criterion says 1, counterexamples 1`: the auto-continuation that Claude Code had already delivered in a user row marked `isMeta` went out again at call 1.

The repaired code holds one rule for what ends a message's wait. A user row in the same words delivers the oldest enqueue of those words still waiting, whether or not Claude Code marked the row `isMeta`; a queued-command attachment does too, as before. A meta row that finds no enqueue waiting is no submission: it neither starts a wait nor stands for a message typed later in the same words. The prompt hook's cursor and the hand-over read the transcript through the same function, `promptSubmission`, so the two agree on what a delivery is. The route reader and the planning grant still skip meta rows, so a host's continuation is never taken for the operator's message. The session recorder's reader in `scripts/operator-turn-episode.mjs` skips them too and stays as it is: it looks only for the synthetic messages the recorder itself types, and hands nothing over.

The rule rests on this machine's transcripts. Its 114 DotLn transcripts hold 383 user rows marked `isMeta`. One pairs with an enqueue still waiting in the same words: VER-002's auto-continuation. The other 382 pair with none. Of those, 85 come from a peer and 297 carry no origin: 112 local-command caveats, 103 skill bodies, 25 system reminders, 2 Stop hook feedback rows and 55 of other forms. None repeats the words of a user row. The re-cut's planners ([D025](#wo-344-d025)) named the same narrow repair.

Six cases in `scripts/test-harness.mjs` cover the class:

- the reported continuation and its control in a plain user row;
- the same continuation when the prompt hook ran while its enqueue still waited;
- a continuation that opens a turn after a Stop, when the turn before held an interrupt and a delivery, which VER-002 described and did not reproduce;
- the operator typing the continuation's own words during its work, who must get the message once with its own time;
- a peer's meta row written before the operator's message in the same words.

Each control ran the six cases against hooks emitted from a scratch copy of the built packages with one change, under the bounded wrapper. The checkout was not written. With no change the runner passed all six.

| Planted fault | Cases failing | Failing output |
| --- | --- | --- |
| Meta rows unread, as before the repair | the meta row before its prompt hook ran; the meta row after its prompt hook saw the enqueue; the opening after an interrupted turn; the operator's later copy | `actual: [ 0, 0 ]` · `expected: [ -1, 0 ]`, in the first two; `actual: [ 0, 0, -1 ]` · `expected: [ -1, 0, -1 ]`; `actual: 3` · `expected: 2` |
| A meta row with no enqueue waiting submits | the peer's meta row before the operator's message | `actual: false` · `expected: true` |

Under the first fault the plain-row control and the peer case pass, and under the second the other five cases pass.

```json
{
  "id": "WO-344-D024",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Count a user row in the same words as the delivery of the oldest enqueue still waiting, whether or not Claude Code marked it isMeta, in both the prompt hook's pairing and the hand-over's. A meta row that finds no enqueue waiting submits nothing, and the route reader and the planning grant keep skipping meta rows.",
  "evidence": [
    "Before the repair, delivered-prompt-handed-over.mjs printed cases 2, as the criterion says 1, counterexamples 1, with the continuation handed over at call 1. After it, it printed cases 2, as the criterion says 2, counterexamples 0, and held-message-counterexamples.mjs printed cases 12, as the criterion says 12, counterexamples 0.",
    "This machine's 114 DotLn transcripts hold 383 isMeta user rows. One pairs with a waiting enqueue in the same words, the auto-continuation of VER-002. The other 382 pair with none: 85 from a peer, and 297 with no origin, of which 112 are local-command caveats, 103 skill bodies, 25 system reminders and 2 Stop hook feedback. None repeats a user row's words.",
    "The six new cases pass on the repair. The fault that leaves meta rows unread fails four of them, and the fault that lets an unpaired meta row submit fails the fifth, with the outputs in the table."
  ],
  "rejected": [
    {"option": "Drop the isMeta exclusion from submittedText", "reason": "An unpaired meta row, such as a peer's message, would become a submission of its own. Planted, it withheld the operator's later message in the same words, and it would also change the search in planningPromptDelivery."},
    {"option": "Read meta rows in the route reader", "reason": "It would attribute the host's continuation to the operator."},
    {"option": "Fold D023's opening delivered in other words into this repair", "reason": "It is another class with no recorded input, and its rule changes the opening exemption this repair must keep. FUP-3a3b9385c3baf37c holds it."}
  ],
  "reopenWhen": "Claude Code writes a meta row in the same words as a waiting enqueue that is not its delivery, delivers a queued prompt in a row of another form, or a recorded session hands over a prompt the transcript shows delivered."
}
```

## WO-344-D025

At the second failed judgment the repair runs a re-cut: a fresh planner answers each item the two failed reports returned, and a fresh refuter judges the answers. Both reports returned criterion 1: VER-001 on its F1 and F2, VER-002 on its F1.

The briefing names the Claude host for both workers. The Claude print planner (`claude-opus-5-5` at `xhigh`; 0 h 4 min) found that criterion 1 stands and named the narrow repair that [D024](#wo-344-d024) holds. The Claude print refuter (the same model and effort; 0 h 4 min) returned criterion 1 for one stated reason: it could not read the planner's answer. On substance it found VER-002's F1 closed in the narrow form and VER-001's repairs untouched, and it noted that the repair still lacked its decision, which D024 now is.

The cause is the worker's launch, not either answer. A Claude change review runs `claude --print --restricted` in the pinned subject directory and grants no other directory. The re-cut inputs are pinned one level up, where the brief names them `../filed-order.md`, `../VER-001.md`, `../VER-002.md` and `../planner-round.json`. Both workers report their tools refused those reads. The planner fell back on the checkout's copies of the reports, whose digests match the assignment; the refuter had no copy of the planner's answer. Both also report `git show` refused as needing approval: the brief names `git --no-pager show`, and the allowlist admits commands that begin `git show`. A Codex review runs under `--sandbox read-only`, which reads outside its directory.

So I ran a second pair on Codex with the default worker, `gpt-6.2-sol` at `max` (pinned on the command line; no host readback). Its planner (0 h 5 min) read the three pinned files, checked their digests and found that criterion 1 stands, naming a repair for each returned finding. Its refuter (0 h 6 min) read the planner's answer and returned criterion 1 on a new blocking finding: VER-001's F2 survives two consecutive queued openings. A turn the queue opened records no prompt for its opening, so the first prompt recorded in it was taken for that opening, and a message typed during the next queued turn's first request missed its first call. [D026](#wo-344-d026) repairs that class. A later pair can settle an item an earlier refuter returned (product 07 §Verification review and attack), so a third pair judges the repair.

Two notes came with the Codex rounds:

- The filed order's control paragraph counts row 10 of criterion 1 among the rows that pass at the base, where the base hands over nothing. Both Codex workers note it. The row passes on the repair and no verdict rests on that sentence; the order's text is the owner's to change, so it stays as filed and the note is recorded here.
- The planner found two of D024's case titles placing the delivery after the prompt hook, where the cases run the hook after the delivery. They are renamed, D024 names them by their new titles, and the refuter confirmed the fix.

Neither Codex worker ran a test: the bounded wrapper stopped before the fixture because `getconf DARWIN_USER_TEMP_DIR` failed inside the Codex sandbox. Both answers rest on reading.

```json
{
  "id": "WO-344-D025",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Run the re-cut on Codex once the Claude pair could not read its pinned inputs, and repair the class the Codex refuter returned before a third pair judges it.",
  "evidence": [
    "The Claude print planner and refuter each report the reads of the pinned inputs beside their subject directory refused. The refuter's only reason to return criterion 1 was the planner answer it could not read.",
    "The Codex planner read the pinned order and both reports, checked their digests, and answered that criterion 1 stands, with a repair for VER-001 F1, VER-001 F2 and VER-002 F1.",
    "The Codex refuter returned criterion 1 on two consecutive queued openings. Four new cases of the order's suite reproduce that class on the D024 build."
  ],
  "rejected": [
    {"option": "Bind a replacement criterion", "reason": "Both planners found that criterion 1 stands. The refuter's return names a defect in the repair, not in the criterion."},
    {"option": "Widen this repair into the review worker's launch", "reason": "The Claude print read grant belongs to the review transport and its own tests. This order's repair is the hand-over."}
  ],
  "followup": "Let a Claude print review worker read the inputs its brief pins beside its subject checkout, and name git show in the brief the way the allowlist admits it.",
  "reopenWhen": "A Codex review worker cannot read its pinned inputs, or the third pair returns criterion 1 again."
}
```

## WO-344-D026

The Codex re-cut refuter ([D025](#wo-344-d025)) returned criterion 1 on a remaining instance of VER-001's F2. The hand-over exempts a turn's first recorded prompt as its opening unless the transcript shows that a message queued before the Stop opened the turn. It drew those messages from the turn before, but skipped that turn's own first prompt as its opening. When that turn had itself opened from the queue, its first prompt was a message typed during its work, and that message's delivery opening the next turn went unrecognized. A question typed during the next turn's first request was then taken for the opening and missed its first call.

Four new cases of the order's suite reproduced it on the D024 build, each missing the held message and its journal time at call 1:

- two consecutive queued openings with no call between, the refuter's steps;
- three such openings;
- a queued turn that hands over at its call the message that then opens the next turn;
- two messages queued in one turn, each opening a turn of its own.

The repaired code holds this rule: any prompt recorded before the latest accepted Stop can be the queued message that opened this turn, the first prompt of its turn included, and the transcript decides. The hook reads back through turns that made no call, to the latest turn that made one. A delivery after the Stop, in the same words as one of those prompts' waiting enqueues, shows that the turn opened from the queue; the turn's first prompt is then a held message. A typed opening has no enqueue, so it never counts.

The bound rests on the host's queue in this machine's 114 DotLn transcripts. Claude Code delivered 372 waiting operator messages with a call's result (`remove` rows with the reason `absorbed_mid_turn`), 370 of them within the turn they were typed in. Every queued message that opened a turn after waiting past an earlier opening had no call since the latest opening it waited past. Five chains of the refuter's shape appear: a message typed before the first call of a turn that a queued delivery opened, that turn making no call, then itself delivered as the next opening.

Reading further costs little: a full parse of this session's 5.8 MB transcript takes 11 ms. In the turn after a recorded prompt, the opening becomes a hand-over candidate, and each own call reads the transcript from the earliest prompt read back.

Each control ran ten cases against hooks emitted from a scratch copy of the built packages with one change, under the bounded wrapper: the five new cases and the five existing queued-opening cases. The checkout was not written.

| Build | Cases failing |
| --- | --- |
| Repaired, unchanged | none |
| A turn's first prompt read as its opening, as before | two and three consecutive openings; the queued turn that hands over the next opening |
| Read back one turn, whatever it did | two messages queued in one turn, each opening a turn |

The fifth new case, `held prompt leaves a typed opening after a turn that made no call`, passes in all three builds. Two typed openings follow a turn whose queued message was delivered with a call's result, and nothing is handed over.

```json
{
  "id": "WO-344-D026",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Count every prompt recorded before the latest accepted Stop, back through turns that made no call to the latest turn that made one, as a possible queued opening. A delivery after the Stop in the same words as a waiting enqueue decides.",
  "evidence": [
    "Four new cases failed at call 1 on the D024 build and pass on the repair. The five existing queued-opening cases and the typed-opening control pass on both.",
    "Planting the former first-prompt rule fails three of the new cases, and reading back one turn fails the fourth.",
    "This machine's 114 DotLn transcripts show 372 waiting messages delivered with a call's result, no queued opening after a call since the opening it waited past, and five chains of the refuter's shape."
  ],
  "rejected": [
    {"option": "Read back to the session's start", "reason": "It reads the whole transcript at each call, and a message outlasts only turns that made no call."},
    {"option": "Tell the turn before's opening from the journal alone", "reason": "A typed opening and a message typed during a queued turn's first request leave the same journal rows. Only the transcript's enqueue tells them apart."},
    {"option": "Drop the opening exemption", "reason": "Both planners and the refuter keep it, and WO-344-D017 records why."},
    {"option": "Record the transcript's extent at each Stop", "reason": "It changes the Stop hook's journal row for every reader, and the bounded read-back already finds the delivery."}
  ],
  "reopenWhen": "A recorded session shows a queued message that waited through a turn with a call and then opened a later turn."
}
```

## WO-344-D027

The third re-cut pair ran on Codex with the default worker, `gpt-6.2-sol` at `max` (pinned on the command line; no host readback), on tree `354755f84fb5dedcca030c5e5855ec099cd692ad`, which holds [D026](#wo-344-d026). Its planner (0 h 4 min) found that criterion 1 stands and repeated the note about row 10 that [D025](#wo-344-d025) records. Its refuter (0 h 5 min) read the planner's answer and returned criterion 1 on two blocking findings, both about messages in repeated words. I judged each before changing code.

| Finding | Writer and judgment | Cost of repair |
| --- | --- | --- |
| F1, two queued openings in the same words | The operator can queue the same words twice during one turn, and Claude Code delivers each as the opening of a turn. The scan that finds a queued opening kept one waiting position per words: the second enqueue replaced the first, and the first delivery cleared it. The second delivery then showed no opening, and a question typed during that turn's first request was taken for the opening. Open, criterion 1: a held message was withheld at its first call. | Keep each words' waiting enqueues in order, and let a delivery end the oldest one's wait. |
| F2, a message repeating the opening's words | The operator can type again the words of the message that opened the turn. When the opening's delivery is still the transcript's latest message as the repeat is typed, the repeat's receipt carries the route `transcript-user`. A receipt of the opening's own, written after its delivery, carries the same route, and the guard [D011](#wo-344-d011) added for it held the repeat's waiting copy back for a later prompt. Open, criterion 1. | Count the receipts in those words that follow the first prompt. |

The repaired code holds this rule. Each delivery ends the wait of the oldest enqueue in its words, so the same words queued twice open two turns. A turn's first prompt whose hook saw a delivery in its own words is that delivery's receipt only when the prompts recorded after it in those words own every copy still waiting. When they are fewer, the first prompt repeats the opening's words and takes the oldest waiting copy, which is handed over with its own time.

Three cases reproduced the class on the D026 build and pass on the repair, each requiring the held message with its own journal time once at call 1:

- two openings queued in the same words during one turn, then a question typed during the second opening's first request: the question and its time were missing;
- a repeat of the opening's words after a Stop, the refuter's second fixture: `1 !== 2` for the split around the words;
- the same repeat after an interrupt, which the report did not quote: `1 !== 2`.

The same-text opening control that D011 added keeps a receipt of the opening's own, then the repeat's enqueue and receipt. It passes, as does the typed-opening control of D026.

The receipts bound how often each shape occurs. This machine's 481 session journals hold 1,565 prompt receipts with a route: 1,318 `host-route-unavailable`, 246 `transcript-enqueue` and 1 `transcript-user`. Of 52 queued openings whose journals survive, 46 have one receipt before their delivery and none after, 5 have two before, and 1 has one after. That one is a repeat of the opening's words, typed 15.6 s after its delivery with the route `host-route-unavailable`, which this guard does not read. No recorded queued opening has a receipt of its own written after its delivery.

One race remains, and I chose to leave it. Take the opening's own receipt, then a repeat whose enqueue reaches the transcript before its receipt reaches the journal, with an own call ending between the two. That call hands the copy over with the opening receipt's time, and the next hands it over again with the repeat's. I tried recording the enqueue each hand-over takes and handing it over once. Its control passed, but when a receipt is journaled before its enqueue, a later receipt moves the copies, and the record then withholds the second of two repeats in the same words. A repeated message costs less than a lost one, and the race needs the opening's own receipt, which no recorded session shows. I reverted the record.

Each control ran 18 cases against hooks emitted from a scratch copy of the built packages with one change, under the bounded wrapper: the four new cases of D027 and [D028](#wo-344-d028), the five of D026, the six of D024 and the three earlier queued-opening and same-text controls. The checkout was not written.

| Build | Cases failing |
| --- | --- |
| Repaired, unchanged | none |
| One waiting enqueue per words, the latest | the two openings in the same words |
| Every such first prompt taken for the opening, as D011 did | both repeats |
| Every such first prompt taken for a repeat | D011's same-text opening control |

```json
{
  "id": "WO-344-D027",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "End the wait of the oldest enqueue in its words at each delivery. Take a turn's first prompt that saw a delivery in its own words for that delivery's receipt only when the prompts after it in those words own every waiting copy; otherwise it repeats the opening's words and takes the oldest waiting copy.",
  "evidence": [
    "The refuter's two fixtures and the interrupt variant it did not quote failed on the D026 build and pass on the repair. The held-prompt and preceding-prompt set passes 107 of 107, and both verification reproductions pass.",
    "Planting one waiting enqueue per words fails only the identical openings; taking every such first prompt for the opening fails only the two repeats; taking it for a repeat fails only D011's same-text opening control.",
    "This machine's 481 session journals hold 1 transcript-user receipt among 1,565 with a route. Of 52 queued openings with surviving journals, none has a receipt of its own after its delivery, and the one later receipt in an opening's words is a repeat with the route host-route-unavailable."
  ],
  "rejected": [
    {"option": "Tell a repeat from the opening's own receipt by the transcript alone", "reason": "Both leave the same rows: the opening's delivery as the latest row in those words when the hook ran, then one waiting enqueue. Only the receipts that follow differ."},
    {"option": "Take every such first prompt for a repeat", "reason": "It hands the waiting copy over with the opening receipt's time and fails the control D011 added, which the refuter asked to keep."},
    {"option": "Record the enqueue each hand-over takes and hand it over once", "reason": "When a receipt is journaled before its enqueue reaches the transcript, a later receipt moves the copies, and the record withholds the second of two repeats in the same words. Without it the cost is a second hand-over in a race that needs the opening's own receipt, which no recorded session shows."}
  ],
  "reopens": {"decisionId": "WO-344-D011", "observation": "The third re-cut refuter typed the queued opening's words again while its delivery was the transcript's latest message. D011's guard held the repeat's waiting copy back for a later prompt."},
  "reopenWhen": "A recorded session shows a queued opening's prompt hook running after its delivery, or one message handed over at two calls."
}
```

## WO-344-D028

The repair's one combined review read tree `354755f84fb5dedcca030c5e5855ec099cd692ad` against `4dc3f12be2af47a8b4ee8a171620197ca7e91c90`, the tree VER-002 judged. It ran on Codex with the default worker, `gpt-6.2-sol` at `max` (pinned on the command line; no host readback; 0 h 14 min). It reported two blocking findings. It traced eight consumers of the change, and none raised a finding: the generated pages and their lock, the fixture manifests, the generated role guidance and rule table, the kit guide fixture, the installed hooks and their pins, the authority evidence, the decision and order projections, and the console fixture. No further review round runs in this repair.

| Finding | Writer and judgment | Cost of repair |
| --- | --- | --- |
| F1 | The third re-cut refuter's F1, found independently: two queued openings in the same words. | Repaired in [D027](#wo-344-d027). |
| F2 | Claude Code writes a peer session's message as a user row marked `isMeta` with the origin `peer`. Written while an operator message in the same words waited, the row was taken for that message's delivery under [D024](#wo-344-d024)'s rule, and the message was never handed over. Open, criterion 1. | Among the rows the host marks as its own, admit only its auto-continuation: one condition and one case. |

The repaired code holds this rule: among the rows Claude Code marks as its own, only the auto-continuation it queues after an API error delivers a waiting message. A peer's message, a skill body or a reminder in the same words delivers nothing and is no submission of its own.

The origin names the writer. This machine's 114 DotLn transcripts hold 383 `isMeta` user rows. The one auto-continuation, with the prompt source `system`, pairs with a waiting enqueue and follows a dequeue. The 85 peer rows, also with the prompt source `system`, are plain words; none repeats an operator row's words, and 24 follow a dequeue. The 297 rows with no origin pair with nothing.

The reviewer's ordering, the operator's message queued before a peer's row in its words, became the case `held prompt is not delivered by a peer's meta row written while it waits`. It failed on the D026 build (`1 !== 2`) and passes on the repair. The case with the peer's row before the enqueue, which the report did not quote, passes on both. D024's continuation cases pass with the narrowed rule. Planting a rule that lets any meta row deliver fails the new case alone, in the run D027 describes.

```json
{
  "id": "WO-344-D028",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Among the user rows Claude Code marks isMeta, count only its auto-continuation as the delivery of a waiting message. The combined review's first finding is the third re-cut refuter's, repaired in WO-344-D027.",
  "evidence": [
    "The peer case in the reviewer's ordering failed on the D026 build and passes on the repair; planting a rule that lets any meta row deliver fails it alone.",
    "This machine's 114 DotLn transcripts hold 383 isMeta user rows. The one auto-continuation pairs with a waiting enqueue. The 85 peer rows, 24 of them after a dequeue, and the 297 rows with no origin pair with none, and no peer row repeats an operator row's words.",
    "The review's eight traced consumers raised no finding at the reviewed tree."
  ],
  "rejected": [
    {"option": "Require a dequeue before a delivering meta row", "reason": "24 of the 85 peer rows also follow a dequeue, so a dequeue does not name the writer."},
    {"option": "Leave peer rows able to deliver, since none repeats an operator row's words", "reason": "A wrong delivery withholds the operator's message, and the narrowing costs one condition."}
  ],
  "reopens": {"decisionId": "WO-344-D024", "observation": "The repair's combined review wrote a peer's isMeta row while the operator's message in the same words waited, and D024's rule took the row for its delivery."},
  "reopenWhen": "Claude Code delivers a waiting prompt in a meta row of another origin, or writes its auto-continuation with another origin."
}
```

## WO-344-D029

The fourth re-cut pair ran on Codex with the default worker, `gpt-6.2-sol` at `max` (pinned on the command line; no host readback), on tree `d3f3b566c299178358372c51c539315db2376ddc`, which holds [D027](#wo-344-d027) and [D028](#wo-344-d028). Its planner (0 h 6 min) found that criterion 1 stands and repeated the row 10 note that [D025](#wo-344-d025) records. Its refuter (0 h 7 min) read the planner's answer and returned criterion 1 on two blocking findings. I judged each before changing code.

| Finding | Writer and judgment | Cost of repair |
| --- | --- | --- |
| F1, an older interrupt before a newer Stop | Claude Code writes an interrupt as a user row and runs no Stop hook ([D008](#wo-344-d008)'s H3; on this machine, none of the 4 interrupts with a session journal has a Stop row within 10 s). So the journal turn that a later accepted Stop closes can hold an interrupt. The scan took the latest interrupt it read for the turn's start even when the Stop came after it. A message queued after the interrupt and delivered after the Stop was not seen as the opening, and a question typed during the next turn's first request missed its first call, VER-001's F2 again. Open, criterion 1. | Apply the interrupt's rule only when no accepted Stop follows the interrupt. |
| F2, a later repeat typed during the call | The operator can type the opening's words again during a call, and the call can end after the repeat's prompt hook ran but before its enqueue reached the transcript. D027 counted that receipt as owning the one waiting copy, took the first repeat for the opening's own receipt and withheld it at its first call. Open, criterion 1. | Count only the prompts recorded before the ending call began. |

The repaired code holds this rule. A turn begins at the newer of its latest interrupt and the accepted Stop before it, and a delivery after that point of an enqueue made before it marks the opening. A turn's first prompt that saw a delivery in its own words is that delivery's receipt only when the prompts in those words recorded after it, and before the ending call began, own every copy still waiting. A prompt recorded during the call waits for a later call and cannot displace one recorded before.

Four cases reproduced the class on the D027 build and pass on the repair:

- the refuter's first: an opening, an interrupt with nothing queued, a resumed prompt and its call, a message queued, an accepted Stop, that message's delivery, and a question typed before the next turn's first call. The question and its time were missing at call 1 (`actual: false`).
- the same after an interrupted turn that made no call, which the report did not quote (`actual: false`).
- the refuter's second: a repeat of the opening's words queued before the call, a second repeat's receipt during the call and its enqueue after the call ended. The first repeat was missing at call 1 (`1 !== 2`).
- two repeats during the call, the first one's enqueue reaching the transcript before the call ended, which the report did not quote (`1 !== 2`).

The two repeat cases also require each later repeat once, with its own time, at the next call.

One shape remains that the rule decides wrongly. At the call's end, the refuter's second case and the same-text opening control that [D011](#wo-344-d011) added differ in one fact: whether the later receipt was recorded before the call began. The rule therefore reads the call's start. Take an opening's own receipt, then a repeat typed during the call whose enqueue reaches the transcript before its receipt is journaled. That call hands the copy over with the opening receipt's time, and the next call hands it over again with the repeat's. Recording the transcript's extent at each call's start would settle that shape. It would also withhold until the next call a repeat whose prompt hook ran just before the call began and whose enqueue arrived just after, a shape a real host can produce. Real hosts write no opening receipt after the delivery: D027's survey found none among 52 queued openings. So the rule keeps the shapes real hosts produce, and the remaining one is recorded here.

Each control ran 22 cases against hooks emitted from a scratch copy of the built packages with one change, under the bounded wrapper: the 18 of D027 and these four. The checkout was not written. VER-001's reproduction prints `cases 12, as the criterion says 12, counterexamples 0` and VER-002's `cases 2, as the criterion says 2, counterexamples 0`, and the held-prompt and preceding-prompt set passes 111 of 111.

| Build | Cases failing |
| --- | --- |
| Repaired, unchanged | none |
| Any interrupt in the scan starts the turn, as before | both queued openings after an interrupt |
| Prompts recorded during the call count, as in D027 | both repeats during the call |
| One waiting enqueue per words, the latest | the two openings in the same words |
| Every such first prompt taken for the opening | the two repeats of D027 and both repeats during the call |
| Every such first prompt taken for a repeat | D011's same-text opening control |
| Any meta row delivers | the peer case of D028 |

```json
{
  "id": "WO-344-D029",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Start a turn at the newer of its latest interrupt and the accepted Stop before it when judging a queued opening. Count only the prompts recorded before the ending call began when deciding whether a turn's first prompt is the opening's receipt.",
  "evidence": [
    "The refuter's two cases and one unquoted variant of each failed on the D027 build and pass on the repair. The held-prompt and preceding-prompt set passes 111 of 111, and both verification reproductions pass.",
    "Planting the former interrupt rule fails only the two openings after an interrupt; counting prompts recorded during the call fails only the two repeats during the call. The earlier planted faults still fail only their own cases.",
    "None of the 4 interrupts with a session journal on this machine has a Stop row within 10 s, as D008 records for Claude Code."
  ],
  "rejected": [
    {"option": "Record the transcript's extent at each call's start and count only copies visible then", "reason": "It withholds until the next call a repeat whose enqueue reaches the transcript just after the call begins, a shape a real host can produce, to settle one that needs an opening receipt no recorded session shows."},
    {"option": "Keep counting every later prompt", "reason": "A receipt journaled during the call, before its enqueue, then displaces a repeat recorded before the call, the refuter's second case."}
  ],
  "reopens": {"decisionId": "WO-344-D027", "observation": "The fourth re-cut refuter journaled a second repeat's receipt during the call and appended its enqueue after it ended. D027's count took the first repeat for the opening's receipt."},
  "reopenWhen": "A recorded session shows a prompt hook running after its queued opening's delivery, Claude Code running the Stop hook at an interrupt, or one message handed over at two calls."
}
```

## WO-344-D030

The fifth re-cut pair ran on Codex with the default worker, `gpt-6.2-sol` at `max` (pinned on the command line; no host readback), on tree `f4eac5b6471462246ca6f78217ca83ceb2d6fa27`, which holds [D029](#wo-344-d029). Its planner (0 h 4 min) found that criterion 1 stands and repeated the row 10 note that [D025](#wo-344-d025) records. Its refuter (0 h 8 min) read the planner's answer and returned criterion 1 on two blocking findings. I judged each before changing code.

| Finding | Writer and judgment | Cost of repair |
| --- | --- | --- |
| F1, a queued opening journaled without a transcript cursor | The prompt hook writes a receipt without a cursor when it cannot read the transcript: every runtime before v1.10.0 (commit `3daf5271e`, 2026-12-01), and the current one when the hook input names no transcript or the read fails. Of this machine's 161 journals with prompt receipts, 149 hold none with a cursor, 10 hold only receipts with one, and 2 mix them. One of the two began without cursors and continued with them; in the other, a session on 2026-12-15 wrote one receipt without a cursor between receipts with one. VER-002's replay covered 22 sessions whose journals hold no cursor rows. The read-back of the turns before the Stop dropped every prompt without a cursor. A queued opening journaled that way was therefore not among the turn's possible openings, the turn's first prompt was taken for the opening, and a question typed during that turn's first request was withheld at its first call, VER-001's F2 again. Open, criterion 1. | Keep those prompts and read the transcript from its start, as the turn's own prompts without a cursor already are. |
| F2, a later repeat recorded before the call, its enqueue after | The operator can type the opening's words twice more before the call begins, and Claude Code usually runs a prompt's hook before writing its enqueue. Of the 73 queued receipts on this machine whose own enqueue lies within 10 s of them in a surviving transcript, 64 were journaled before their enqueue was written and 9 after it. D029 counted that later receipt as owning the one copy waiting, took the first repeat for the opening's own receipt, and handed the copy over with the later receipt's time. The first repeat came one call late. Open, criterion 1. | Take one receipt per message: since an opening's receipt precedes its delivery, a first prompt that saw a delivery in its own words, in a turn a queued message opened, is a repeat. |

F2's case and the same-text opening control that [D011](#wo-344-d011) added hold the same rows in the same order until the first call ends: the opening's receipt and enqueue, the Stop, the opening's delivery, a receipt in its words, an enqueue in those words, and a second receipt that saw that enqueue as the transcript's latest row. Only F2's case writes another enqueue after the call. No rule can tell them apart at that call. Under either reading the call hands over one copy in the same words; the readings differ in whose time it shows and in what the second receipt waits for. D011 read the first receipt as the opening's own, written after its delivery, and the enqueue as the second receipt's. D029 kept that reading whenever the later receipt was recorded before the call began. The first receipt saw the opening's delivery as the transcript's latest row, so it is the opening's own only if the opening's hook ran after its delivery. [D027](#wo-344-d027)'s survey found no queued opening with a receipt of its own after its delivery among 52. Read as a repeat, the first receipt owns the enqueue after it, the usual order by the count in F2's row. The repair takes that reading for every such first prompt and drops the count.

The repaired code holds this rule. A prompt's hook runs as the prompt is typed, so a queued opening's receipt precedes its delivery. A turn's first prompt whose hook saw a delivery in its own words is therefore a message of its own when a queued message opened the turn. It takes the oldest copy in its words still waiting after the deliveries its hook saw. When no queued message opened the turn, such a first prompt is the typed opening: it takes its own row and leaves every copy still waiting. A prompt already handed over keeps its copy when a later call's scan starts after the evidence it was judged with. Prompts journaled without a cursor count among the turn's possible openings, and the transcript is then read from its start.

Three cases reproduced the class on the D029 build, and the fourth reproduces it on the repaired build with D029's count planted back. All four pass on the repair:

- the refuter's first: a queued opening delivered across a Stop, the journal converted to its form without cursors, then a question typed before the next turn's first call. The question and its time were missing at call 1 (`actual: false`).
- the same after two consecutive queued openings, which the report did not quote (`actual: false`).
- the refuter's second: a repeat of the opening's words queued after its delivery, a second repeat's receipt journaled before the call began and its enqueue written after the call's result. The first repeat's own time was missing at call 1 (`actual: false`).
- the same in a turn an interrupt began, which the report did not quote. It fails under D029's planted count.

The two repeat cases also require the later repeat once, with its own time, at the next call.

Two new controls keep the typed opening's exemption, each with a repeat typed during the opening's first request that must be handed over once with its own time. In the first, the opening's prompt hook ran after its own row. In the second, the opening also repeats words typed earlier in the session; its hook finds one more row in those words than receipts and still records the opening at its own row. My first version of the repair let the opening skip without taking its own row, so the first control's repeat took the opening's delivered row and was withheld. That control failed on that build before any review ran, and the opening now takes its own row, as D029's did.

The typed-opening branch also refuses a copy still waiting, as D029's did. That part differs from the repeat's path only when the opening's own row lies outside the scan, which needs more receipts in its words than rows in the transcript. No fixture writes that shape, and planting the branch's removal fails no case: the opening then takes its own row on the repeat's path.

The race that D027 left and the shape that D029 recorded are now handed over once. In both, a receipt that saw the opening's delivery is followed by a repeat whose enqueue reaches the transcript before its receipt is journaled, with a call ending between them. D029 handed the copy over at that call and again at the next. The repair reads the first receipt as a repeat that owns that enqueue, so it hands the copy over once, with the first receipt's time. Two new cases pin this, the call ending after the enqueue or after the receipt.

D011's control changes its expected data. Before, it expected the last receipt's time at call 1, reading the receipt between the opening's delivery and the enqueue as the opening's own receipt written late. Now it expects that receipt's time and not the last one's, which waits for its own enqueue. The cause is the rule above; the provenance is D027's survey and the hook-order count in F2's row. Both readings hand over one copy at that call with the same words; they differ in the time shown.

[D026](#wo-344-d026) rejected reading back to the session's start because it reads the whole transcript at each call. The repair reads from the start only when a prompt read back has no cursor, and only until the turn's first prompt is handed over. A turn opened by a typed prompt keeps that prompt unhandled, so each own call in the first turn after a cursorless prompt reads the whole transcript. A full parse of this session's 14.7 MB transcript takes 25 ms. The next turn reads back from the prompts it journaled with cursors.

Each control ran 30 cases against hooks emitted from a scratch copy of the built packages with one change, under the bounded wrapper: D029's 22 and the eight above. The checkout was not written. VER-001's reproduction prints `cases 12, as the criterion says 12, counterexamples 0` and VER-002's `cases 2, as the criterion says 2, counterexamples 0`, and the held-prompt and preceding-prompt set passes 119 of 119. Two of D029's controls no longer apply. Counting prompts recorded during the call changed a count the repair removes. Taking every such first prompt for a repeat is now the rule wherever a queued message opened the turn, and elsewhere it is the branch removal in the table.

| Build | Cases failing |
| --- | --- |
| Repaired, unchanged | none |
| Prompts without a cursor dropped from the read-back, as before | both openings journaled without cursors |
| D029's count of later receipts recorded before the call | this decision's two repeat cases, D011's control and both race cases |
| Every such first prompt taken for the opening's own receipt, as D011 read it | the nine repeat cases: D027's two, D029's two, this decision's two, D011's control and both race cases |
| The typed opening takes nothing | both typed-opening controls |
| A prompt already handed over judged again | D011's control and both race cases |
| No typed-opening branch | none |
| Any interrupt in the scan starts the turn | both queued openings after an interrupt |
| One waiting enqueue per words, the latest | the two openings in the same words |
| Any meta row delivers | the peer case of D028 |

```json
{
  "id": "WO-344-D030",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Take a turn's first prompt whose hook saw a delivery in its own words for a message of its own when a queued message opened the turn, and for the typed opening otherwise, with no count of later receipts. Keep the prompts journaled without a transcript cursor among a turn's possible openings and read the transcript from its start for them.",
  "evidence": [
    "The refuter's two cases failed on the D029 build, with the unquoted cursorless variant; the unquoted interrupt variant fails under D029's planted count. All pass on the repair, with both verification reproductions.",
    "Two typed-opening controls and two cases of D027's race pass on the repair. Each planted fault fails only the cases its rule decides, as the control table records.",
    "Of 161 journals with prompt receipts on this machine, 2 mix receipts with and without a cursor, one of them written by the current runtime on 2026-12-15.",
    "Of 73 queued receipts with their own enqueue within 10 s in a surviving transcript, 64 were journaled before the enqueue was written and 9 after it. D027's survey found no queued opening with a receipt of its own after its delivery among 52."
  ],
  "rejected": [
    {"option": "Keep D029's count of later receipts recorded before the call began", "reason": "A later repeat whose hook ran before the call and whose enqueue came after it takes the first repeat's copy and time, the refuter's second case. The count stood only for an opening receipt written after its delivery, which no recorded session shows."},
    {"option": "Keep dropping prompts journaled without a cursor from the read-back", "reason": "Older runtimes and the current one when the transcript cannot be read write such receipts, and a held question after a queued opening journaled that way is withheld, the refuter's first case."},
    {"option": "Bound the read for a prompt without a cursor by the cursor of a neighbouring row", "reason": "A journal from before v1.10.0 holds no row with a cursor to borrow, and the full read is limited to the first turn after such a prompt."}
  ],
  "reopens": {"decisionId": "WO-344-D029", "observation": "The fifth re-cut refuter journaled a later repeat's receipt before the call began and its enqueue after the call's result. D029's count took the first repeat for the opening's receipt. It also converted the journal to its form without cursors, which the read-back dropped."},
  "reopenWhen": "A recorded session shows a queued opening's prompt hook running after its delivery, or one message handed over at two calls."
}
```

## WO-344-D031

The sixth re-cut pair ran on Codex with the default worker, `gpt-6.2-sol` at `max` (pinned on the command line; no host readback), on tree `4b360bb5ca96726e58c523b962f88fffb9e840ee`, which holds [D030](#wo-344-d030). Its planner (0 h 4 min) found that criterion 1 stands and repeated the row 10 note that [D025](#wo-344-d025) records. Its refuter (0 h 5 min) read the planner's answer, kept the row 10 note, and returned criterion 1 on one blocking finding. Each worker's one bounded test stopped before its fixture loaded, when `getconf DARWIN_USER_TEMP_DIR` failed with an I/O error, as D025 records for the Codex workers, so both judged by reading. I judged the finding before changing code.

| Finding | Writer and judgment | Cost of repair |
| --- | --- | --- |
| F1, a held question journaled without a transcript cursor | The current prompt hook journals a receipt without a cursor when the hook input names no transcript or the read fails; D030 found one such receipt on 2026-12-15 among receipts with one. The hand-over read the missing cursor as byte zero. As the first prompt after a queued opening, the question then lay before the opening's delivery and was taken for the opening, so it was withheld at its first call, VER-001's F2 again. Open, criterion 1. | Place such a receipt by its journal time. |

Byte zero breaks every comparison the hand-over makes with a receipt's cursor, not only the refuter's. A receipt at byte zero also lies before any interrupt in the scan and is cut with the turn before it. In the opening's words, it pairs with the opening's delivered copy. Both cases fail on the D030 build.

The repaired code holds this rule. A receipt without a cursor is placed just past the last transcript row written at or before its journal time; a row without a time does not move it. Placed so, it is ordered against the opening's delivery and an interrupt as a receipt with a cursor is. It passes over only the deliveries before its place and takes the oldest copy left. Claude Code can write a prompt's enqueue before running its hook (9 of the 73 queued receipts D030 counted), and that copy lies before the place.

Three cases reproduced the class on the D030 build and pass on the repair:

- the refuter's: a queued opening delivered across a Stop, then a question whose receipt has no cursor and whose enqueue follows it. The question was missing at call 1 (`1 !== 2`).
- the same across an interrupt, which the report did not quote (`1 !== 2`).
- the same across a Stop, the question in the opening's words, which the report did not quote (`1 !== 2`).

A new control has the question's enqueue written, with its time, before its receipt. It passes on both builds and fails when a placed receipt passes over every copy before its place.

Two shapes remain that the rule decides wrongly, and I chose to leave them. A placed receipt can take a copy in its words still waiting from before its place, an enqueue whose delivery the hand-over did not recognize. It is then handed over at its first call with its own time, even when its own copy was delivered. A typed opening without a cursor whose row was written before its hook passes over its own row, and a repeat in its words typed during its first request is then withheld. The first needs an unrecognized delivery in the same words. The second needs a typed opening whose hook ran after its own row: among the 1,565 receipts with a route that D027 counted, the one routed `transcript-user` is no turn's opening. Both also need a receipt the hook could not give a cursor.

Each control ran 34 cases against hooks emitted from a scratch copy of the built packages with one change, under the bounded wrapper: D030's 30 and the four above. The checkout was not written. VER-001's reproduction prints `cases 12, as the criterion says 12, counterexamples 0` and VER-002's `cases 2, as the criterion says 2, counterexamples 0`, and the held-prompt and preceding-prompt set passes 123 of 123.

| Build | Cases failing |
| --- | --- |
| Repaired, unchanged | none |
| A receipt without a cursor at byte zero, as before | this decision's three cases |
| A placed receipt passes over every copy before its place | the control with the enqueue before its receipt |
| Prompts without a cursor dropped from the read-back | D030's two openings journaled without cursors |
| D029's count of later receipts recorded before the call | D030's two repeat cases, D011's control and both race cases |
| Every such first prompt taken for the opening's own receipt | D030's nine repeat cases |
| The typed opening takes nothing | both typed-opening controls |
| No typed-opening branch | none, as D030 explains |
| A prompt already handed over judged again | D011's control and both race cases |
| Any interrupt in the scan starts the turn | both queued openings after an interrupt |
| One waiting enqueue per words, the latest | the two openings in the same words |
| Any meta row delivers | the peer case of D028 |

```json
{
  "id": "WO-344-D031",
  "date": "2026-12-15",
  "dispatch": "resume: fix",
  "decision": "Place a prompt receipt journaled without a transcript cursor just past the last transcript row written at or before its journal time, and let it pass over only the deliveries before that place.",
  "evidence": [
    "The refuter's case and two unquoted variants, across an interrupt and in the opening's words, failed on the D030 build and pass on the repair, with both verification reproductions.",
    "A control with the question's enqueue written before its receipt passes on both builds and fails when a placed receipt passes over every copy before its place.",
    "D030 found one receipt without a cursor written by the current runtime on 2026-12-15, and 9 of 73 queued receipts journaled after their own enqueue."
  ],
  "rejected": [
    {"option": "Place a receipt without a cursor at the cursor of the receipt journaled before it", "reason": "In the refuter's case that receipt is the opening's, journaled before the Stop, so the question would still lie before the opening's delivery."},
    {"option": "Let a placed receipt pass over every copy before its place, as a receipt with a cursor does", "reason": "Claude Code can write a prompt's enqueue before its hook runs, and the receipt would then pass over its own copy and be withheld."}
  ],
  "reopens": {"decisionId": "WO-344-D030", "observation": "The sixth re-cut refuter journaled the held question itself without a cursor. D030 kept such receipts among a turn's possible openings but compared them at byte zero."},
  "reopenWhen": "A recorded session shows a receipt without a cursor in a turn that held a message, or a typed opening whose hook ran after its own row."
}
```

## WO-344-D032

<!-- integration refs/dotln/checkpoint/WO-344/10 -->

```json
{
  "id": "WO-344-D032",
  "date": "2026-12-16",
  "releaseTarget": null,
  "dispatch": "resume: fix; worktree integrate WO-344",
  "decision": "Draft integration record: preserve both bases and recovery material; reviewer must assess carried-forward claims and complete this record.",
  "evidence": [
    "refs/dotln/checkpoint/WO-344/10",
    "base b90d6a3e80f7b1e0aa3eb5787fea6622ebfc5579",
    "upstream 2ae9131d6a8944167716330b54a412e53bb35273",
    "release preparation: WO-344 target v1.16.0 remains current. Files changed: docs/evidence/WO-344/meta.json. Meter snapshot: docs/evidence/WO-344/meta.json, 5086 bytes. Tag observation: local snapshot only."
  ],
  "rejected": [
    {
      "option": "Rewrite reviewed commits or drop a stash before application completes",
      "reason": "Both histories and unfinished recovery material must remain available."
    }
  ],
  "reopenWhen": "An authored resolution changes behavior, contracts, authority or acceptance; return that finding through repair and fresh independent verification."
}
```

Integration date: 2026-12-16. Original base: `b90d6a3e80f7b1e0aa3eb5787fea6622ebfc5579`.
Fetched main: `2ae9131d6a8944167716330b54a412e53bb35273`. Checkpoint: `refs/dotln/checkpoint/WO-344/10`.
Named stash dropped after completed application: `3be9ad563f0899027e8c9e16f32a475fed977993` (WO-344 integrate 2026-12-16).
Resolved projections: docs/publication/software-engineer-toc.md, docs/work-orders/README.md.
Release preparation: WO-344 target v1.16.0 remains current. Files changed: docs/evidence/WO-344/meta.json. Meter snapshot: docs/evidence/WO-344/meta.json, 5086 bytes. Tag observation: local snapshot only.
Carried-forward claims: completed by the final review (FINAL-001). None rests on the earlier base. Main's movement from `b90d6a3e8` to `2ae9131d6` changed 39 files, all under `docs/`. Checkpoints 12 to 19 have `2ae9131d6` as their parent, so VER-003 and VER-004 judged integrated trees, and VER-004 judged all six criteria there. FINAL-001 found `main` still at `2ae9131d6`, and the code identity it read, `3d5b726b…`, is the one VER-004 judged. FINAL-001 returns the order on a finding the integration did not cause ([WO-344-D040](#wo-344-d040--final-001-returns-criterion-1-some-calls-end-without-the-hand-over)).
Authored conflicts observed: none.
The command prints what main's merge touched apart from the checks this order owes; results remain untested until executed.

## WO-344-D033

The seventh re-cut pair ran on Codex with the default worker, `gpt-6.2-sol` at `max` (pinned on the command line; no host readback), on tree `4a383e4d70e9bc773ac3c2337a39f6844b8dd264`, which holds [D031](#wo-344-d031). Its planner (0 h 4 min) found that criterion 1 stands and repeated the row 10 note that [D025](#wo-344-d025) records.

The first refuter launched on that answer ended after 0 h 5 min with `review incomplete: protected content in report`. The recorder screens a worker's report before recording it; it refused this one under stop `record-input` and printed none of it. The round's directory held only the request's binding and an empty event log, so that refuter's judgment is unknown. The review command offers no way to restate a refused report, and running it again launches a fresh worker for the same round, so I ran it again. The fresh refuter (0 h 7 min) read the planner's answer and admitted criterion 1. Its one finding, not blocking, is the row 10 note again, which D025 leaves in the filed order. Each worker's one probe stopped at `getconf DARWIN_USER_TEMP_DIR`, as D025 records, so all three judged by reading. The pair used three worker launches, leaving 16 of 20 spent (Claude 2, Codex 14).

```json
{
  "id": "WO-344-D033",
  "date": "2026-12-16",
  "dispatch": "resume: fix",
  "decision": "Take the seventh re-cut pair's admission of criterion 1, from a refuter launched again after the recorder refused the first refuter's report, and go on to the complete run.",
  "evidence": [
    "The planner found that criterion 1 stands; the second refuter admitted it, and its one finding is the row 10 note D025 records.",
    "The first refuter's launch printed review incomplete: protected content in report, and its round's directory held only the request's binding and an empty event log.",
    "scripts/worker.mjs and scripts/lib/review-worker.mjs name no re-task or restate route; the second run of the same command launched a fresh worker for round 2."
  ],
  "rejected": [
    {"option": "Restate the first refuter's report", "reason": "The recorder kept none of it, and the review command has no route to re-task its worker."},
    {"option": "Run an eighth pair to confirm the admission", "reason": "The recorded refuter judged the current hand-over code and admitted it; another pair would spend two of the four launches left with no finding to answer, and the verification judges the repair independently."}
  ],
  "reopenWhen": "The verification returns criterion 1 on a case the seventh refuter read, or another review launch is refused for protected content in its report."
}
```

## WO-344-D034

[VER-003](../../verifications/WO-344/VER-003.md) found a case where the hook loses a second message in the same words as the first. The first message opens a turn after an interrupt. Its delivery has already happened when the host queues the second message and runs the prompt hook. The [reproduction](repeat-after-interrupt.mjs) uses one prompt observation for each message, as [D030](#wo-344-d030) describes. The control that moves the second enqueue after its prompt hook passes.

```json
{
  "id": "WO-344-D034",
  "date": "2026-12-16",
  "dispatch": "resume: verify",
  "kind": "finding",
  "decision": "Return criterion 1. A delivery that opens the turn after an interrupt belongs to the earlier enqueue. The hook must still hand over a later pending copy with its own journal time when the prompt hook saw that copy already queued.",
  "evidence": [
    "At code identity 75faca7525d8dca7013af6aaa9af6961fabed3e2d9ebadd9707beb8d499b909f, repeat-after-interrupt.mjs failed four cases and passed all four controls. Both successful and failed calls missed the repeat. With a second question waiting, only that question reached the session.",
    "D030 records 9 of 73 prompt receipts after their enqueues. The suite already exercises a queued opening across an interrupt and a repeat of its words. The new fixture combines those inputs. It does not measure their joint frequency."
  ],
  "rejected": [
    {"option": "Rely on the host to send the repeat later", "reason": "The first eligible call has both the receipt and the undelivered enqueue. Waiting loses the timing and ordering that criterion 1 requires."},
    {"option": "Ignore all same-text deliveries after an interrupt", "reason": "The control with native delivery shows that when the host delivers the second copy too, it must stay out of the hook result."}
  ],
  "reopens": {"decisionId": "WO-344-D011", "observation": "A repeat crosses the interrupt boundary when the hook pairs its transcript-enqueue receipt with the opening's already delivered user row."},
  "reopenWhen": "The eight cases in repeat-after-interrupt.mjs and both earlier verification reproductions pass together on the repaired hooks, or a host recording changes the interpretation of these rows."
}
```

## WO-344-D035

The owner requested repair in this worktree after [VER-003](../../verifications/WO-344/VER-003.md) put the order on hold. The direction to resume applied to that pending repair. The subsequent question about completion changed no authority. The ignored capture has SHA-256 `7c61b3cba4bbeddc09224c46cb4ca5bcc1a01271fc6fde476224a3420370682a`.

```json
{
  "id": "WO-344-D035",
  "date": "2026-12-16",
  "dispatch": "resume: fix",
  "kind": "correction",
  "misread": "I reported 8 h 28 min as all recorded work on the order by adding the three elapsed fields in status.",
  "meant": "Each field holds only the latest completed attempt in that phase. The owner asked about the whole order.",
  "changed": "I corrected the total in chat to 16 h 26 min across all six completed attempts through VER-003. That includes waits within attempts and excludes gaps between them and this repair.",
  "decision": "Release the hold for the requested repair with the smallest increase from three failed judgments to four. Keep all six criteria and use the full attempt history for cumulative elapsed time.",
  "evidence": [
    "The owner's instruction after the recorded hold is captured under SHA-256 7c61b3cba4bbeddc09224c46cb4ca5bcc1a01271fc6fde476224a3420370682a. Product 07 permits contextual authorization. Ordinal 13 records the increase for this activation.",
    "scripts/lib/control-time.mjs assigns each completed attempt to its phase, replacing an earlier value. The first twelve events in docs/control/orders/WO-344.jsonl give one implementation, three verifications and two repairs."
  ],
  "rejected": [
    {"option": "Lift the limit indefinitely", "reason": "The instruction requested this repair. It gives no direction to continue through further failed judgments."},
    {"option": "Count from activation to the last verdict", "reason": "That includes intervals when no phase was running."}
  ],
  "reopenWhen": "The owner redirects the repair, another judgment reaches the ceiling or a recorded attempt time changes."
}
```

## WO-344-D036

[VER-003 F1](../../verifications/WO-344/VER-003.md#f1--the-opening-takes-the-repeats-receipt) reproduced on the submitted build. The interrupt left a delivery on one side of the turn boundary and its enqueue on the other. The hook treated that delivery as available to the next prompt in the same words. The original four examples lost the repeat and the four controls passed.

A prompt can take a waiting copy even if its hook ran after the enqueue. It cannot take a copy already delivered before its position in the transcript. Each delivery still counts when the hook pairs enqueues and deliveries within a turn. This matters when an interrupt cancels a queued message and the operator sends the same words again. A later delivery can belong to the new message.

The first test of an alternative changed a fixture file that the installed hooks did not load. I discarded that comparison. The corrected run passed the modified runtime to the fixture's harness writer and ran the same ten cases through the emitted hooks.

| Hook rule | Passing | Failing |
| --- | --- | --- |
| Original | 6 | All four new cases |
| Discard the delivery when an earlier enqueue crosses an interrupt | 7 | A new typed opening took the repeat. Two already delivered messages were handed over again, one delivered by a user row and one by an attachment. |
| Keep deliveries and compare their positions with each receipt | 10 | None |

The four new cases keep a second question in order after a user opening, after an intervening call with the next call failing, and after a queued-command opening. The fourth delivers the first repeat and leaves the next waiting. Each case checks the repeat's time and the absence of a second hand-over.

A separate fixture run crossed Stop and interrupt with four openings (queued or typed, with or without a transcript cursor) and three repeats (enqueue before the hook, enqueue after it, or a hook without a cursor). The first repair passed 18 of 24. All six failures were the typed opening in [D031](#wo-344-d031) whose hook lacked a cursor and ran after the user row. Skipping that row left the opening free to take the repeat. The hook now uses the opening's journal time to recognize a matching delivery in the current turn. It leaves the next pending copy for the repeat. The same run passed 24 of 24. Two permanent cases for those openings failed on the first repair and passed on the second. A third control keeps an earlier turn's delivery from standing for the opening.

```json
{
  "id": "WO-344-D036",
  "date": "2026-12-16",
  "dispatch": "resume: fix",
  "decision": "Pair each prompt with the oldest eligible occurrence in its words. Keep the opening's delivery with its opening across an interrupt, even when a repeat saw its own enqueue or an earlier call ran. A typed opening without a cursor can recognize its own delivery only within this turn.",
  "evidence": [
    "The unchanged repeat-after-interrupt.mjs failed four of eight on the submitted hook and passed all eight on the repair. The three verification reproductions together cover 22 cases.",
    "scripts/test-harness.mjs drives seven new cases through emitted hooks. The ten-case comparison and 24 combinations above check both missing repeats and unwanted second deliveries.",
    "D030 records prompt hooks on both sides of their enqueues. D031 establishes that the installed hook can record a prompt without a cursor."
  ],
  "rejected": [
    {"option": "Leave the opening in the next prompt's path and wait for Claude Code", "reason": "The next eligible call loses the question even when the enqueue and receipt are both present."},
    {"option": "Remove every delivery that matches a pre-interrupt enqueue", "reason": "Three existing cases failed because a fresh opening or a fresh delivery can use those words."},
    {"option": "Require a receipt to precede its enqueue", "reason": "Claude Code can write the enqueue first. The reported repeat takes this path."}
  ],
  "reopens": {"decisionId": "WO-344-D034", "observation": "Each repeat in the retained reproduction reached its first eligible call once with its own time. Native delivery suppressed the copy."},
  "reopenWhen": "A supported transcript loses a repeat, pairs it with a different observation time or hands over a delivered copy. Revisit time placement if a host writes a different ordering for a prompt without a cursor."
}
```

The release command retained v1.16.0 and the component versions already assigned to this order. The repair changes the installed hook's behavior within that release, with no new configuration or journal field. `npm run sync` rebuilt the runtime and its pinned hooks, refreshed the publication source lock for product 07 and selected [authority edition 013](authority/013/bundle-diff.json) in `docs/evidence/current.json`. Compared with 012, only the bundle diff changed. The authority reference is identical. The publication check covered all 278 product headings and both editions.

For the combined review, checkpoint 13 holds the files VER-003 judged, including its report. Writing its tree in a scratch index without the three order record directories, as `phaseSubject` specifies, gave `6107545820853fc68bce75ffd5726360129bd0d6`, the exact subject in VER-003. Using the full checkpoint as the review base keeps unchanged prior records out of the diff.

## WO-344-D037

The single combined review of the repair compared tree `c9a90d3910d3aeccf3861f58840e884afd9f4264` with the full checkpoint in [D036](#wo-344-d036). The default Codex worker's report is `repair-4/round-3-combined.md` in this order's local review directory. The launch selected `gpt-6.2-sol` at `max`. The worker reported no model or effort readback, so the recorder leaves those fields unknown. The review traced seven consumers and reported one blocking finding.

**F1, criterion 1.** The first two enqueues have the same words. The first opens the next turn. Claude Code removes the second during a call, and later appends its queued-command attachment. A third copy is already waiting with a different delivery ID. A fourth message has different words. The reviewed hook gave the session only the fourth message. The attachment consumed the third enqueue because the scan had discarded the second.

The host writes both the delivery ID and the original submission time on an attachment. The recorder joins the removal and attachment by ID in `scripts/operator-turn-episode.mjs`. The fixture for a queued stop in `scripts/test-harness.mjs` gives the enqueue and removal that same ID. [D026](#wo-344-d026) records deliveries across turns. The worker combined these inputs on emitted hooks. This is a real loss on supported input. Its live frequency is unknown.

The cost of retaining the association is a lookup by ID while pairing each group and a longer read for repeats in a later turn. The extra history can explain a delivery. It never supplies an old message for hand-over. No new state persists in the journal. A missing ID still permits pairing in order. An unreadable row breaks the history. The initial build rejected explicit undefined values for an optional ID. The hook now omits the optional field when absent.

The reviewed build failed four of six new cases. Across an interrupt and an accepted Stop, it lost the third message on a late attachment for the second and on an unkeyed user delivery for the second. It passed both controls that delivered the third message too. The repaired build passed all six and two extra cases with only the third attachment present. A separate set of 16 combinations passed after failing four on the reviewed build. It varied the boundary, one or two prior copies, a typed or queued opening, and a user or attachment delivery. The 24 combinations in D036 and the three retained verification reproductions also passed.

```json
{
  "id": "WO-344-D037",
  "date": "2026-12-16",
  "dispatch": "resume: fix",
  "decision": "Resolve the combined review's F1 by matching a queued attachment to the enqueue with its delivery ID. When a queued delivery opened the turn, pair before excluding old messages. When a fresh prompt opened it, exclude cancelled enqueues before pairing.",
  "evidence": [
    "The one combined review reproduced a late attachment suppressing the wrong message after both an interrupt and a Stop. The eight permanent checks and 16 combinations above pass with the repair.",
    "The queue writer and recorder fixtures join delivery_id to deliveryId. The hook keeps that evidence local to the scan. The journal still records only the prompt index, digest and time for a hand-over."
  ],
  "rejected": [
    {"option": "Always discard the previous queue first", "reason": "That lets the second message's attachment deliver the third copy, even when their IDs differ."},
    {"option": "Always keep the previous queue for matching", "reason": "A fresh opening can cancel the old queue. The existing fresh user and attachment controls require the new delivery to count."},
    {"option": "Match only on text order", "reason": "When the newer copy alone has an attachment, its delivery ID identifies that copy even though an older one has the same words."}
  ],
  "reopens": {"decisionId": "WO-344-D036", "observation": "The delayed delivery of another pre-interrupt enqueue can follow a repeat's receipt. Skipping earlier deliveries alone did not distinguish those occurrences."},
  "reopenWhen": "A supported host reuses a delivery ID for distinct copies or records a delayed delivery that the hook assigns to a different message."
}
```

The reviewer's scratch set included a probe outside its one reported finding. Replaying all 15 after the first F1 repair passed 14, including the reported case and its Stop variant. A directly typed opening in the same words as a cancelled enqueue gave the next repeat the opening's time and put it before a different question. The user row marked the opening as `typed`, a form the existing writer in `scripts/test-dispatch-bound.mjs` uses for directly entered prompts. Both the interrupt case and an additional Stop case failed in the order's fixture. The repair respects that mark when determining whether an earlier queue survived. Inferring a queued opening from text alone loses the host's explicit distinction. The original decision in [D030](#wo-344-d030) still applies when the host gives no such mark.

After the typed-opening correction, all 15 reviewer probes passed on the rebuilt hooks, as did the ten permanent cases added after review and all 22 cases in the verification reproductions. No further reviewer ran. The executor read the remaining changes, 76 additions and 28 deletions in the hook and 99 additions in the suite. The two builds after review regenerated the installed hooks and selected [authority edition 014](authority/014/bundle-diff.json) and then [015](authority/015/bundle-diff.json). In each edition only the bundle diff changed. Sync also refreshed the product guide's publication lock. The publication check passed for both editions and all 278 headings.

## WO-344-D038

The first complete review run passed 43 checks and failed one in the local publication fixture. All message suites passed. The moved draft test expected the refusal naming both commits. Instead cleanup raised `ENOTEMPTY` on the disposable bare repository. Only `info/refs` and `objects/info/packs` remained. The harness prune preview retained that directory within its backfill window and reported no blockers. The original test passed in isolation.

I compared two local fetches of the same synthetic commit with two loose objects under `objects/17`, following the teardown control in `scripts/test-runner.test.mjs`. With automatic work kept in the foreground for observation, Git 2.55.0 traced maintenance and a repack and wrote both files. With `--no-auto-maintenance` it started neither and wrote neither. Both fetches returned the requested commit. A detached repack racing removal is an inference from the matching files and the child launch. The failed run itself had no process trace.

The new check traces only the moved draft command and limits its child assertion to fetches in the publish lane. Its first draft reused a local binding and failed to parse. After renaming the trace variable the test failed on a maintenance child before the fix and passed afterward, including the existing refusal and recovery checks. The shared lane also covers fetches in the read callback used by launchpad update. The change leaves persistent repositories, Git settings and branch protection checks alone.

```json
{
  "id": "WO-344-D038",
  "date": "2026-12-16",
  "dispatch": "resume: fix",
  "decision": "Prevent automatic maintenance on every fetch inside withHostLane. The caller removes the repository at return and cannot use a later repack.",
  "evidence": [
    "The complete review run on d4cdbb7be7ff488cf8b7f076e570d84a0266dc0842e4e4fe140e773f870c7ab9 failed only the target worktree publication suite. Its WO-221 moved draft assertion received a cleanup error.",
    "The paired local fetch experiment reproduced both surviving files with maintenance and preserved the fetched commit without it.",
    "The bounded node test for the WO-221 draft form at verified observed the publish fetch starting maintenance before the change. It passed afterward and refused the moved head with both commit IDs."
  ],
  "rejected": [
    {"option": "Rerun the unmodified test", "reason": "It passed alone while the trace still showed a child capable of racing cleanup."},
    {"option": "Ignore cleanup errors or retry recursive deletion", "reason": "That could hide other failures and leaves a writer able to recreate files after deletion."},
    {"option": "Disable maintenance across all Git operations", "reason": "A persistent checkout benefits from maintenance. The affected lanes are disposable."}
  ],
  "reopenWhen": "A supported Git still launches a maintenance child in a temporary lane, the same cleanup error returns, or a lane becomes persistent."
}
```

## WO-344-D039

[VER-004](../../verifications/WO-344/VER-004.md) records one follow-up and returns nothing. The repair matched a queued-command attachment to its enqueue by delivery ID ([D037](#wo-344-d037)). The hook reads `deliveryId` from an enqueue row and `delivery_id` from an attachment. The combined review's case and the repair's eight `held prompt keeps repeats distinct across ...` cases write the ID on the enqueue. So does the `stopTaken` fixture of the WO-290 recorder test in `scripts/test-harness.mjs`, which D037 took as its premise. Claude Code does not.

At 2026-12-16 20:10 UTC I counted field names and values in the 111 transcripts directly inside this machine's DotLn project folders, written by Claude Code 2.1.325 to 2.1.348. No message text was printed or kept.

| Row | What Claude Code writes |
| --- | --- |
| Enqueue | A timestamp and session ID in all 1,632 and content in 1,629. None carries a delivery ID or a command mode. |
| Removal | `deliveryId`, `commandUuid` and the reason `absorbed_mid_turn` in all 1,129 |
| Queued-command attachment | The `deliveryId` and `commandUuid` of a removal written before it, as `delivery_id` and `source_uuid`, in all 1,111: 359 operator prompts and 752 task notifications |
| User row | `promptSource` `typed` in 149 and `queued` in 69. No `typed` row matched a waiting enqueue in its words. |

No attachment arrived out of removal order. No enqueue lay between a removal and its attachment. The 18 removals without an attachment were all task notifications. The recorder in `scripts/operator-turn-episode.mjs` already joins an attachment to its removal by ID.

On Claude Code's transcripts the ID match therefore never engages. The hook pairs each delivery with the oldest copy still waiting in its words. The repair's other two changes still close the combined review's F1 in that shape. When the queue opened the turn, deliveries are paired before older messages are set aside, and the read reaches back across a Stop for a repeat. [host-shape-delivery-ids.mjs](host-shape-delivery-ids.mjs) runs the eight repeat cases with Claude Code's rows. Six give the result the suite expects. Both `new only` cases differ. An older copy is removed and never attached, and a later copy in the same words is removed and attached. The later attachment takes the older copy, and the hook hands over the repeat that the host has delivered. That order needs a prompt's removal without its attachment, which no recorded transcript holds. It is outside criterion 1's supported input.

[host-shape-sweep.mjs](host-shape-sweep.mjs) drove 360 seeded scenarios through the emitted hooks in Claude Code's row shapes, and every call matched criterion 1. Product 07's Discipline section says that the hook pairs an attachment and an enqueue that share a delivery ID, which never happens on Claude Code's transcripts.

```json
{
  "id": "WO-344-D039",
  "date": "2026-12-16",
  "dispatch": "resume: verify",
  "kind": "finding",
  "decision": "Board the delivery-ID match that D037 added as a follow-up. It returns nothing: on transcripts as Claude Code writes them it never engages, and pairing by queue order gave the expected result in every delivery order those transcripts record.",
  "evidence": [
    "At 2026-12-16 20:10 UTC, the 111 transcripts in this machine's DotLn project folders, from Claude Code 2.1.325 to 2.1.348, held 1,632 enqueue rows and none with a delivery ID. All 1,129 removal rows carried deliveryId. Each of the 1,111 queued-command attachments carried the deliveryId of a removal written before it, none out of removal order, and no enqueue lay between a removal and its attachment. The 18 removals without an attachment were task notifications.",
    "docs/evidence/WO-344/host-shape-delivery-ids.mjs runs the repair's eight repeat cases with Claude Code's rows at code identity 3d5b726b9e55956985dc318b28d55dfb3ca262f3df1449a52197664ef67bddb2. Six give the suite's expected result. Both new only cases hand over a repeat whose attachment is present.",
    "docs/evidence/WO-344/host-shape-sweep.mjs ran 360 seeded scenarios in Claude Code's row shapes, with seeds 2 to 7, and found no difference from criterion 1."
  ],
  "rejected": [
    {"option": "Return criterion 1 on the new only cases", "reason": "Product 14 section 3 returns an order on supported input. Criterion 1's is a transcript as Claude Code writes it, and no recorded transcript leaves a prompt's removal without its attachment or writes attachments out of removal order."},
    {"option": "Record nothing because the hook falls back to queue order", "reason": "Product 07 and D037 describe a match that never runs on Claude Code's transcripts, and eight suite cases test a row shape the host does not write."}
  ],
  "reopens": {"decisionId": "WO-344-D037", "observation": "Claude Code writes the delivery ID on the removal and the attachment, never on the enqueue, so the match D037 added never engages on its transcripts."},
  "followup": "Read the delivery ID where Claude Code writes it: pair an attachment with the removal that names its ID, and that removal with the oldest waiting enqueue in its words. Otherwise remove the ID match. Either way, restate the eight repeat cases in Claude Code's row shapes, drop the ID from the stopTaken fixture's enqueue, and correct product 07's sentence on delivery IDs.",
  "reopenWhen": "A Claude Code transcript shows an enqueue row with a delivery ID, a prompt's removal without its attachment, or attachments out of removal order."
}
```

## WO-344-D040 — FINAL-001 returns criterion 1: some calls end without the hand-over

```json
{
  "id": "WO-344-D040",
  "date": "2026-12-17",
  "dispatch": "resume: final review",
  "kind": "finding",
  "decision": "A Read of an image or outside the worktree, and a call made below its root, end without the hand-over, so FINAL-001 returns criterion 1.",
  "because": "Criterion 1 promises the message at the end of the first own call that started after it, and recorded sessions hold these calls.",
  "evidence": [
    "docs/evidence/WO-344/observer-stops-before-hand-over.mjs at code identity 3d5b726b9e55: six of nine cases miss call 1, and the three controls get the message there.",
    "packages/skeleton/src/harness-host.ts:8867 runs observeRead, which throws at 6739 on an outside path and at 6750 on an image, before toolResult at 8900.",
    "packages/skeleton/src/harness-host.ts:8383 throws when the session's directory is not the worktree's root, before the hook observes the call.",
    "Recorded sessions, 2026-12-17 00:41 UTC: 159 of 14,964 own calls in 41 sessions ended so, up to seven in a row: 141 outside reads, 16 below the root and 2 images.",
    "In those sessions 232 messages still waited when the first own call after them ended, and for 8 of them that call was such a Read and the next one was not."
  ],
  "rejected": [
    {"option": "Repair it in this review", "reason": "It changes the hook's order of steps and its entry and needs suite cases, and a reviewer certifies no behavioral fix of its own."},
    {"option": "Pass, and board the finding as a follow-up", "reason": "Product 14 section 3 returns a counterexample on supported input, and VER-001 F1 returned this class for MCP results."},
    {"option": "Name these calls in the guide as an exception", "reason": "The order lists no such wait, and a smaller promise needs the owner's words in the filed order."}
  ],
  "reopens": {"decisionId": "WO-344-D016", "observation": "An image result and a Read outside the worktree are supported results that stop the observer before the hand-over, the condition D016 names for reopening."},
  "followup": "Run the hand-over at the end of every own call whatever else the hook cannot record, keep the advisory, and answer no shell diagnostic for a call whose record fails.",
  "reopenWhen": "A repaired hook still misses call 1 in a case of either kept file, or a recorded session shows an ended own call that left a waiting message behind."
}
```

## WO-344-D041 — The hold is released for one more repair

```json
{
  "id": "WO-344-D041",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "The hold FINAL-001 placed is released for one repair: the ceiling of failed judgments goes from 4 to 5 for this activation, and all 6 criteria stay.",
  "because": "The owner asked for the repair after the recorded hold, and product 07 reads an authorization from a message's meaning, with no required wording.",
  "evidence": [
    "docs/intake/WO-344-resume-final-001.md, an ignored capture: SHA-256 e35228e94fa06175eee9c5946f132bc7da5284e2cf0c2b64db4242beefa8c38c.",
    "docs/control/orders/WO-344.jsonl, ordinal 20, 2026-12-17 08:13 UTC: DispatchBoundAccepted for failedJudgments, ceiling 5, hold FINAL-001."
  ],
  "rejected": [
    {"option": "Lift the ceiling for the rest of the order", "reason": "The request names one repair, and no further failed judgment."},
    {"option": "Keep the hold until the owner names the limit", "reason": "WO-344-D035 read the same request after VER-003 as this authorization."}
  ],
  "reopens": {"decisionId": "WO-344-D035", "observation": "FINAL-001 is the 4th failed judgment and reaches the ceiling of 4 that D035 set."},
  "reopenWhen": "Another judgment fails, or the owner redirects or stops this repair."
}
```

## WO-344-D042 — Every own call that ends hands a waiting message over

```json
{
  "id": "WO-344-D042",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "The hook's runner hands a waiting message over as its last step before the timing row, on every path, so a call needs no other record to carry one.",
  "because": "A repair for each kind of call was incomplete twice: VER-001 found MCP lists, and FINAL-001 found images, outside Reads and calls below the root.",
  "evidence": [
    "docs/evidence/WO-344/observer-stops-before-hand-over.mjs: 3 of 9 cases get the message at call 1 on the judged build, and 9 of 9 on the repair.",
    "41 recorded journals to 2026-12-17 09:14 UTC, 34,487 own calls: the judged build skips 899, of them 873 outside Reads, 19 calls below the root and 7 Reads of a file that is no text.",
    "packages/skeleton/src/harness-host.ts: the `finally` of `runHarnessHook` calls `withHeldMessages`, and the observe branch is byte for byte what main has.",
    "overlapping-calls-sweep.mjs, seeds 21 to 23, and host-shape-sweep.mjs, seed 24: none of 200 seeded scenarios differs from criterion 1, and 100 of them mix in F1's calls."
  ],
  "rejected": [
    {"option": "Catch the 3 kinds of call that F1 names", "reason": "FINAL-001 names a 4th kind it did not run, a call with no before-tool snapshot, and any later kind would return the order again."},
    {"option": "Hand over first, before the call is observed", "reason": "A hook that its timeout ends would have marked a message as handed over that the session never read."}
  ],
  "reopens": {"decisionId": "WO-344-D040", "observation": "The hand-over runs at the end of every own call, so all 9 cases of FINAL-001's file get the message at call 1."},
  "reopenWhen": "An own call with a start row ends and leaves a message its transcript shows waiting, outside the waits of WO-344-D046."
}
```

## WO-344-D043 — A tool's result decodes whatever its shape

```json
{
  "id": "WO-344-D043",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "At a call's end a result that is no object decodes as `{ content: <the result> }` for every tool. A malformed call input is refused as before.",
  "because": "Claude Code 2.1.351 returns a list from a built-in tool and a string for an oversized MCP result, and a refused result ended the hook with no row and no hand-over.",
  "evidence": [
    "2 live calls on Claude Code 2.1.351, 2026-12-17: ListMcpResourcesTool returned a list and a large MCP read a string, and neither left an end row.",
    "packages/skeleton/test/harness-input.test.ts: a list, a string and null keep their value, a patch with a string result stays a patch, and a list as a call's input is refused.",
    "The test this replaces, `only an MCP post-tool result accepts a native content array`, came with WO-344-D016 and pinned the refusal of these results."
  ],
  "rejected": [
    {"option": "Admit a list or a string from an MCP tool alone", "reason": "ListMcpResourcesTool is a built-in tool, and its result is a list."},
    {"option": "Hand over before the input is decoded", "reason": "The hand-over reads the session, call and transcript fields that decoding checks."}
  ],
  "reopens": {"decisionId": "WO-344-D016", "observation": "Two supported results that are no MCP list stopped the observer: a built-in tool's list and an MCP tool's string."},
  "reopenWhen": "A reader of a named result field takes the wrapper's `content` for a field of the tool's own."
}
```

## WO-344-D044 — A call under a recovery control journals and hands over

```json
{
  "id": "WO-344-D044",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "While `analysis:` or `operator override:` is on, the observers and the Stop hook journal their timing row, judge nothing, and add a waiting message to the control's answer.",
  "because": "The prompt hook journals a message under a control, and no hook then looked for it, so it waited until the control or the turn ended.",
  "evidence": [
    "scripts/test-harness.mjs, 8 cases: the message arrives, an unequipped root asks for no answer, an ended turn keeps its message, and a missing runtime leaves the control's answer.",
    "The journals of this machine's DotLn worktrees to 2026-12-17 09:14 UTC hold 12 `operator override:` messages and no `analysis:`.",
    "packages/compiler/src/harness.ts: the generated header imports the runtime in a `try`, as the prompt hook's does, and prints the control's answer when that fails.",
    "Loading the runtime takes a hook process from 28 ms to 66 ms, the medians of 15 runs here, and a call under a control now pays that at its start and at its end."
  ],
  "rejected": [
    {"option": "Name calls under a control as one more wait", "reason": "Criterion 1 names no such wait, and the journal already holds the message."},
    {"option": "Run the whole observer under a control", "reason": "Product 07 keeps every judgment out of a control, so that a broken hook cannot block a recovery."}
  ],
  "reopenWhen": "A hook under a control refuses a call, hides the control's answer, or leaves a waiting message behind."
}
```

## WO-344-D045 — A row still being written hides no message

```json
{
  "id": "WO-344-D045",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "The hand-over reads past a transcript row it meets in part, at the file's end or at a saved position inside one. A damaged row between them still ends its evidence.",
  "because": "The order counts a delivery the host has yet to write as not there, and a half-written row is one the host has yet to write.",
  "evidence": [
    "scripts/test-harness.mjs, 2 cases fail on the judged sources: the transcript's last row is unfinished, and an earlier message of the turn met such a row.",
    "260 recorded positions and 110 transcripts, 2026-12-17: no position lies inside a row and no transcript ends in one, so the case is rare.",
    "Claude Code 2.1.351's program text names `tornTailsToSeal` among its transcript fields, so the host expects a transcript to end in a broken row.",
    "packages/skeleton/src/observed-facts.ts: the reader reports such a row as partial, and the planning reader still gives up on it."
  ],
  "rejected": [
    {"option": "Save the start of the unfinished row at the prompt hook", "reason": "A row that a crash left broken would then cost the next prompt its reminder, which main gives."},
    {"option": "Leave both cases to a later call", "reason": "A scan that starts inside a row failed at every later call of the turn, so the message missed all of them."}
  ],
  "reopenWhen": "A partial row hides a delivery, and a session receives a message it had already read."
}
```

## WO-344-D046 — Four kinds of call still leave a message to the next one

```json
{
  "id": "WO-344-D046",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "A call leaves a message to the next one when no end hook runs for it, it has no start row, its hook cannot load or read its input, or the hook's time runs out.",
  "because": "In each the hook does not run or cannot show that the message waits, and the order hands over on positive evidence alone.",
  "evidence": [
    "34,500 recorded calls with an id, to 2026-12-17 09:14 UTC: 5 have no start row, all Bash calls begun while the hook's runtime was missing.",
    "WO-344-D016: a call that a rule denies has no end hook, and its result in the transcript then frees the message for the next call.",
    "scripts/test-harness.mjs, `held prompt unreadable delivery`: a damaged transcript row leaves the message to the host, as the order's design asks."
  ],
  "rejected": [
    {"option": "Take a missing start from the transcript's tool_use row", "reason": "A running call's row can be absent when calls overlap, and 5 of 34,500 calls need it."}
  ],
  "reopenWhen": "A recorded session leaves a message waiting at a call outside these kinds, or one of these waits lasts past the next own call."
}
```

## WO-344-D047 — Each new case fails without its fix or under a planted fault

```json
{
  "id": "WO-344-D047",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "The 44 new cases pass on the repair. 38 fail on a build without their fix, and each of the other 6 fails under its own planted fault.",
  "because": "A case that passes without the repair shows nothing about it.",
  "evidence": [
    "Hand-over at a call's start too: `a call's start hands over nothing when a message waits` fails. No row for a turn's end under a control: both `turn ended` cases fail.",
    "Under a control, runtime import uncaught: both `answers a call's end when the runtime is missing` cases fail. No start row: 4 cases fail. Unequipped rules not passed: 2 cases fail.",
    "Hand-over only when the judgment returns: 10 cases fail. Only an MCP tool's list decodes: 2 cases fail, and 3 of the decoder's unit tests.",
    "A last row that is unfinished counts as damaged: 1 case fails. The 12 cases of WO-344-D054 to D056 fail on the build the review read or before their fix.",
    "A `popAll` row not read: 3 cases fail. The `queued` mark not read: 2. A receipt after an interrupt opens nothing: 1. A first receipt opens nothing: 1. Placement by the last older stamp: 2."
  ],
  "rejected": [
    {"option": "Keep a case for a session resumed after a broken row", "reason": "It passed with and without the repair, because that scan starts before the row."}
  ],
  "reopenWhen": "A case passes with its fault in place."
}
```

## WO-344-D048 — The generated surfaces follow the repaired hook

```json
{
  "id": "WO-344-D048",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "The installed hooks, their manifest, authority edition 018 and the software-engineer edition's lock are regenerated, and v1.16.0 and both component versions stay.",
  "because": "The hook generator and its runtime changed, and no published version holds them yet.",
  "evidence": [
    "npm run sync: harness, meta, authority-evidence and publication regenerated, and the 14 other surfaces unchanged.",
    "docs/evidence/WO-344/authority: editions 015 to 018 differ in bundle-diff.json alone, so no grant changed.",
    "npm run release -- prepare --local: v1.16.0, compiler 0.48.0 and skeleton 0.106.0, each above main's.",
    "node scripts/harness.mjs check: 37 generated surfaces match their sources."
  ],
  "rejected": [
    {"option": "Raise both component versions again", "reason": "Neither version is published, and one order holds one version of each component."}
  ],
  "reopenWhen": "Another order publishes v1.16.0 or either component version before this one merges."
}
```

## WO-344-D049 — A delivery takes the oldest copy waiting in its words

```json
{
  "id": "WO-344-D049",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "The delivery-ID match of WO-344-D037 is gone, and a delivery takes the oldest copy waiting in its words, as main pairs them.",
  "because": "Claude Code writes the ID on a removal and an attachment and never on an enqueue, so the match could not run.",
  "evidence": [
    "110 DotLn transcripts to 2026-12-17 10:10 UTC: no ID on 1,522 enqueues, 1,040 attachments, each in its removal's order and words, and no operator prompt removed and left undelivered.",
    "scripts/test-harness.mjs: 8 cases wrote an ID on the enqueue. 6 now hold Claude Code's rows, and the 2 `new only` cases go, since no transcript shows their order.",
    "Planted, the newest copy delivered first and older copies dropped before pairing: 4 of the 6 cases fail under each.",
    "docs/evidence/WO-344/host-shape-sweep.mjs, seed 25: 50 seeded scenarios, and none differs."
  ],
  "rejected": [
    {"option": "Read the ID where Claude Code writes it", "reason": "It would pair as queue order does, since every attachment stands in its removal's order."}
  ],
  "reopens": {"decisionId": "WO-344-D039", "observation": "The match is gone, its cases hold Claude Code's rows, and product 07 no longer names the ID."},
  "reopenWhen": "A transcript shows an attachment out of its removal's order or words, or an operator prompt removed and never delivered."
}
```

## WO-344-D050 — A message taken back is no longer waiting

```json
{
  "id": "WO-344-D050",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "A `popAll` row ends the wait of the oldest copy in its words, so a message the operator takes back with the Up key is never handed over.",
  "because": "Claude Code writes that row for each message taken back, and the hook ignored it and handed the withdrawn words to the session.",
  "evidence": [
    "docs/evidence/WO-344/queue-row-shapes.mjs, live on Claude Code 2.1.351: Up writes 1 `popAll` row with the words of each waiting message, which the prompt hook has journaled.",
    "scripts/test-harness.mjs: a take-back, the same words queued again and a new draft fail on the build before this change and pass on it.",
    "The 110 transcripts hold no such row: 1,058 removals and 464 dequeues account for all 1,522 enqueues.",
    "queue-row-shapes.mjs, `send-now`: Ctrl+X Ctrl+S writes the removal and the attachment of an ordinary delivery, so that key needs no rule of its own."
  ],
  "rejected": [
    {"option": "End a wait at any queue row that is no enqueue", "reason": "An attachment follows its removal and would then count as a message of its own."}
  ],
  "reopens": {"decisionId": "WO-344-D015", "observation": "A live session shows the row that Claude Code writes for a message taken back."},
  "reopenWhen": "A message taken back reaches the session, or Claude Code drops a queued message with another row."
}
```

## WO-344-D051 — The queue can open a turn in other words

```json
{
  "id": "WO-344-D051",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "A user row marked `queued` shows that the queue opened the turn, and a first receipt written after an interrupt is the opening even where its enqueue stands before.",
  "because": "The hook knew a queued opening by its words alone, took the next question for the opening in these turns, and withheld it.",
  "evidence": [
    "docs/evidence/WO-344/queue-row-shapes.mjs, live: a queued command's prompt hook runs as the command opens the turn, 65 ms after the interrupt row, and its user row holds other words.",
    "3 of the 1,522 enqueues hold no text, and at least 1 of those messages arrived as a user row marked `queued`.",
    "scripts/test-harness.mjs, a queued command and a textless prompt after a Stop and an interrupt: 3 of 4 cases fail on the build before this change, and all pass on it.",
    "42 sessions with both records: each of 247 turn openings has a receipt of its own, and 2 summary rows of a compaction open no turn.",
    "queue-row-shapes.mjs, `behind-command`: after an interrupt the command opens its turn alone, and Claude Code delivers a message queued behind it with that turn's first result."
  ],
  "rejected": [
    {"option": "Read the dequeue row as the sign of a queued opening, as WO-344-D023 proposes", "reason": "After an interrupt the dequeue stands before the interrupt's row, on the side of the turn before."}
  ],
  "reopens": {"decisionId": "WO-344-D023", "observation": "A queued command and a textless enqueue open a turn in words that match no waiting enqueue."},
  "reopenWhen": "A recorded turn opens from the queue with neither a user row marked `queued` nor a receipt of its own."
}
```

## WO-344-D052 — A delivery's stamp is the time its message was typed

```json
{
  "id": "WO-344-D052",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "A receipt without a transcript position stands before the first row stamped later than it, and a row with an older stamp moves nothing.",
  "because": "Claude Code stamps a delivery with the time its message was typed, so placing a receipt after the last older stamp put it behind its own delivery.",
  "evidence": [
    "110 DotLn transcripts, 2026-12-17: WO-344-D031's rule places all 158 operator prompts that an attachment delivered behind that delivery. The removal before each is stamped at its writing.",
    "98 prompt receipts since 2026-12-03: 5 hold no position. One is a message typed during a turn, whose session hook recorded an advisory, and 2 are a dispatch phrase that a hold refused.",
    "scripts/test-harness.mjs: a repeat fails to arrive with its time when its first copy has no position, delivered or handed over, on the build before this change. Both cases pass on it.",
    "docs/evidence/WO-344/queue-shapes-sweep.mjs with Claude Code's stamps: seed 12 differs in 3 of 60 scenarios before the change and in none after it, and seeds 13 to 16 in none of 240."
  ],
  "rejected": [
    {"option": "Leave only attachments out of the placement", "reason": "A compaction's summary row carries an older time too, and 4 of the 158 prompts would still stand behind their delivery."},
    {"option": "Record a position whenever the session hook stops early", "reason": "An older runtime and a failed read still leave receipts without one."}
  ],
  "reopens": {"decisionId": "WO-344-D031", "observation": "A session of 2026-12-15 holds a message typed during its work whose receipt has no position."},
  "reopenWhen": "A transcript holds a row stamped later than its writing, or a receipt without a position takes another message's copy."
}
```

## WO-344-D053 — The review's 3 findings are fixed, and later lines count as unread

```json
{
  "id": "WO-344-D053",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "All 3 findings of the repair's one review are fixed with the inputs beside them, and every line written after the tree it read counts as unreviewed.",
  "because": "Each finding names an input on which this order's code loses a message, repeats one or speaks where main is silent.",
  "evidence": [
    "docs/control/local/reviews/WO-344/repair-6/round-3-combined.md: Codex, `gpt-6.2-sol` pinned at `max`, no host readback, 0 h 16 min, 3 blocking findings, 10 consumers traced.",
    "Finding 1, a prompt's own queue row half written: Claude Code can write it and no record shows one; a closed failure, about 40 lines (WO-344-D054).",
    "Finding 2, a loaded runtime that fails its pins: no record shows one at a call's end; an open failure, about 30 lines (WO-344-D055).",
    "Finding 3, a session resumed under a control: 52 session starts without a runtime show the same gap; an open failure, about 35 lines (WO-344-D056).",
    "The review read tree d577f5ea9abd, pinned by a launch stopped at 09:40 UTC, so the executor alone has read WO-344-D049 to D052 and these fixes."
  ],
  "rejected": [
    {"option": "Launch a second review on the final tree", "reason": "A repair gets one combined review and no other round. Focused cases, a seeded sweep and planted faults judge the rest."}
  ],
  "reopenWhen": "A verifier finds a fault in the lines counted as unreviewed."
}
```

## WO-344-D054 — A hook has not seen a row it met half written

```json
{
  "id": "WO-344-D054",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "A transcript row that a saved position cuts through counts as unseen by that prompt's hook, and the hand-over reads it whole from its start.",
  "because": "A hook that met its prompt's own queue row half written saved a position inside it, and every later call then took the row for an older message's.",
  "evidence": [
    "scripts/test-harness.mjs, 4 cases fail without it: the prompt's own queue row, the same row read first, an opening's own row, and such an opening that repeats a message taken back.",
    "260 recorded positions to 2026-12-17: none lies inside a row, so Claude Code can write this input and no session here has met it.",
    "queue-shapes-sweep.mjs cuts rows at any byte: its scenario 42:42 found the fourth case. Seeds 41 to 50 then differ in none of 600, and seeds 31 and 32 in 8 of 120 with the old comparison.",
    "packages/skeleton/src/observed-facts.ts: the planning reader keeps main's refusal of a position inside a row."
  ],
  "rejected": [
    {"option": "Save the start of the unfinished row at the prompt hook", "reason": "A row that a crash left broken would then cost the next prompt its reminder, as WO-344-D045 found."}
  ],
  "reopens": {"decisionId": "WO-344-D045", "observation": "The row met in part was the waiting message's own, and reading past it lost the message at every later call."},
  "reopenWhen": "A session receives a message twice, or never, after a prompt hook met a half-written row."
}
```

## WO-344-D055 — A runtime that fails its pins hands nothing over

```json
{
  "id": "WO-344-D055",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "The hand-over runs only after the hook's pins match its runtime, under a recovery control too, and a hook that fails them leaves the message to the next call.",
  "because": "This repair had moved the hand-over to a step that runs on every path, so a runtime the install never verified could put words before the session.",
  "evidence": [
    "scripts/test-harness.mjs, 3 cases fail on the reviewed build: a stale hook stays silent and the next call brings the message, and each control's answer stands alone.",
    "487 DotLn journals, 906,472 rows to 2026-12-17 13:37 UTC: no hook at a call's end ran on a runtime that failed its pins. 1,858 could load none, and those hand nothing over on any build.",
    "The check reads 42 files in 11 ms and now also runs where a call ends under a control.",
    "queue-shapes-sweep.mjs, with calls under `analysis:` added: 23 of 120 scenarios differ when the check refuses a root with a closing slash, a fault of this repair's own."
  ],
  "rejected": [
    {"option": "Hand over whatever the pins say", "reason": "FINAL-001 asks this of what a hook cannot record about a call, and main's stale observer says nothing."},
    {"option": "Leave the check out under a control", "reason": "main's observers print the control's answer alone there, so a stale runtime would gain a voice."}
  ],
  "reopens": {"decisionId": "WO-344-D046", "observation": "A fifth kind of call leaves a message to the next one: the runtime of its hook fails the pins."},
  "reopenWhen": "A recorded session keeps a message waiting behind stale pins for more than one call."
}
```

## WO-344-D056 — A session's start ends the turn and empties the queue

```json
{
  "id": "WO-344-D056",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "The session hook journals a start, a resume and a clear under a control and without a runtime too, and a queue row stamped before the latest one takes no later delivery.",
  "because": "Claude Code drops its queue when a session ends. The hook handed a lost message over, or let its row take the delivery of a newer one.",
  "evidence": [
    "queue-row-shapes.mjs, `resumed`, live on Claude Code 2.1.351: the closed terminal leaves an enqueue with no removal, and the resumed session, same id and transcript, never gets the message.",
    "scripts/test-harness.mjs, 5 cases fail without it: a resume under each control, one without a runtime, and a lost question asked again in the first and the second turn after a resume.",
    "The 487 journals hold 52 session starts that met no runtime. None left a row that ends a turn, and a call with a runtime followed 51 of them.",
    "The sweep rarely meets a lost question asked again: 1 of 60 scenarios in its first form, before the fix, and none of 360 in its last with the rule removed. The 2 cases judge this rule."
  ],
  "rejected": [
    {"option": "Save the transcript's extent at each session start", "reason": "A queue row carries the time of its writing, and a start without a runtime cannot read the transcript."}
  ],
  "reopenWhen": "Claude Code brings a queued message back after a resume, or withholds one typed while its start hook runs."
}
```

## WO-344-D057 — A relaunched review reads the tree its first launch pinned

```json
{
  "id": "WO-344-D057",
  "date": "2026-12-17",
  "dispatch": "resume: fix",
  "decision": "The review launcher stays as it is here. Naming the older tree at a relaunch waits for the next order on that launcher.",
  "because": "No file of the launcher is one this order names, and the one review that could read such a change is spent.",
  "evidence": [
    "npm run worker -- review --kind combined --host codex --order WO-344, the same options twice: stopped at 09:40 UTC, then run at 11:17 UTC on the tree of the first launch.",
    "scripts/lib/review-worker.mjs:2313 takes the tree of the stored request where one exists. No line it writes before a launch says so, and the report calls the tree the prepared request.",
    "git diff between that tree and the checkout of the second launch: 27 files, 1,629 insertions and 278 deletions."
  ],
  "rejected": [
    {"option": "Repair the launcher in this repair", "reason": "Its suites and guides belong to another order, and the change would reach the verifier unread."}
  ],
  "reopens": {"decisionId": "WO-300-D014", "observation": "A stopped launch bound this repair's one review to a tree 27 files older than the checkout it was launched on."},
  "reopenWhen": "Another review reads an older tree than the one its launcher stands on.",
  "followup": "Print at a relaunch that the review reads the tree an earlier launch pinned, with its time and the files changed since, and let a round with no report take a new tree."
}
```

## WO-344-D058 — A resume under recovery loses its reset when the runtime is absent

```json
{
  "id": "WO-344-D058",
  "date": "2026-12-18",
  "dispatch": "resume: verify",
  "kind": "finding",
  "decision": "VER-005 returns criterion 1 because a session resumed under either recovery control can receive an abandoned request or a repeat Claude Code already delivered.",
  "because": "The session hook skips the turn reset when its runtime cannot load under a control, so the next working hook counts the old queue as current.",
  "evidence": [
    "WO-344-D056 records the dropped queue on Claude Code 2.1.351 and 52 starts without a runtime, 51 followed by a call with one.",
    "node scripts/harness.mjs bounded -- node docs/evidence/WO-344/controlled-resume.mjs at c708be930608 exits 1 with 4 failures and 8 passing controls.",
    "Both modes omit the reset when only the resume lacks its runtime, producing 2 receipts instead of 1 for a fresh question and 1 instead of 0 for an attached repeat.",
    "packages/compiler/src/harness.ts:1217-1228,1299-1305 and .claude/hooks/session.mjs:195,979 show the controlled import failure returns before the ordinary fallback can record the reset.",
    "packages/skeleton/src/harness-host.ts:2267,2392,9766-9772 rely on the reset to discard older enqueues before pairing deliveries."
  ],
  "rejected": [
    {"option": "Pass on the separate resume tests", "reason": "Neither crosses recovery with an absent runtime, so a discarded instruction could reach a later turn."},
    {"option": "Leave the case to planning", "reason": "The kit accepts both conditions and writes the journal in the fixture, and criterion 1 excludes a repeat delivered by attachment."}
  ],
  "reopens": {"decisionId": "WO-344-D053", "observation": "The session reset added after the review lost the start of a resumed session when both recovery and runtime absence applied."},
  "followup": "Record the turn reset on startup, resume and clear even if the controlled hook cannot import its runtime, preserve the control response and add both delivery cases to the suite.",
  "reopenWhen": "The generated hooks pass all 12 cases, return the same control response and preserve the earlier 31 cases."
}
```

## WO-344-D059

```json
{
  "id": "WO-344-D059",
  "date": "2026-12-18",
  "dispatch": "resume: fix after VER-005",
  "decision": "Admit one more repair by raising this activation's failed judgment ceiling from five to six. Preserve the five judgments and all six criteria.",
  "evidence": [
    "The owner requested the pending repair in the selected worktree. The ignored capture has SHA-256 602b4400aa5d2c32eae72b067454f583c2e59ca571b7ace842b9b5809c8740a7.",
    "Canonical status showed the VER-005 hold at five of five. Product 07 on operator recovery accepts contextual direction. Ordinal 25 records the smallest extension and ordinal 26 dispatches the repair."
  ],
  "rejected": [
    {"option": "Remove the ceiling", "reason": "The request to fix the reported failure supplies no direction to lift future holds."}
  ],
  "reopenWhen": "A sixth failed judgment holds this activation or the owner changes direction."
}
```

## WO-344-D060

A session can resume under a recovery control just as its runtime goes missing.
The control still answers. Without the reset, the next working hook can offer
an abandoned question or treat a fresh copy as waiting after the host delivered
it. [VER-005](../../verifications/WO-344/VER-005.md) found both outcomes.

```json
{
  "id": "WO-344-D060",
  "date": "2026-12-18",
  "dispatch": "resume: fix after VER-005",
  "kind": "correction",
  "misread": "D056 inferred that the turn reset survived recovery with no runtime from separate checks of recovery and runtime loss.",
  "meant": "Startup, resume and clear end a turn under either control even when the runtime cannot load. Compaction continues the turn. A failure to journal must never withhold the control response.",
  "changed": "The compiler shares the ordinary fallback's project root, session key and append operation with the controlled session hook. If the runtime fails, the hook applies startsSession and records only the time, event and reset. It returns the original control response without consuming the ordinary advisory.",
  "decision": "Record the boundary where the session starts. Keep the transcript pairing rule and the working runtime's existing journal path.",
  "evidence": [
    "D056 records Claude Code 2.1.351 discarding a queue on resume while its enqueues survived in the transcript.",
    "The bounded controlled-resume.mjs probe on VER-005's code c708be930608 reproduced 4 failures in 12 cases. In each control the first working call gave 2 receipts for 1 fresh question or 1 receipt for a repeat already attached. None of the four had a reset.",
    "Before the compiler change, all six regression tests in scripts/test-harness.mjs failed. Both modes returned the old words with the fresh question, repeated an attached question and wrote no reset at startup.",
    "After npm run build the same six cases passed. The unchanged controlled-resume.mjs reported 12 passes, a reset in each case, exactly the expected receipts and no second hand-over.",
    "The bounded replays of held-message-counterexamples.mjs, delivered-prompt-handed-over.mjs, repeat-after-interrupt.mjs and observer-stops-before-hand-over.mjs passed all 12, 2, 8 and 9 cases respectively.",
    "This addresses FUP-7369a3ded6020e31. Of the 48 matches from plan followups --touching before integration, the other 47 concern previous findings, other hook events, the recorder, launchers, documentation or unrelated commands. Leave those rows for their recorded conditions and final review."
  ],
  "rejected": [
    {"option": "Leave the controlled catch empty", "reason": "The four reproduced failures would still let an obsolete instruction reach the session."},
    {"option": "Run the entire ordinary fallback", "reason": "It also handles release recovery and advisory markers. Recovery already supplied the session's answer."},
    {"option": "Reset every SessionStart", "reason": "A compaction would discard a question still waiting in the same turn."}
  ],
  "reopenWhen": "A supported start fails to record a reset in a writable journal, compaction loses a queued question, or a failed observation changes the recovery response."
}
```

## WO-344-D061

<!-- integration refs/dotln/checkpoint/WO-344/28 -->

```json
{
  "id": "WO-344-D061",
  "date": "2026-12-18",
  "releaseTarget": null,
  "dispatch": "resume: fix; worktree integrate WO-344",
  "decision": "Draft integration record: preserve both bases and recovery material; reviewer must assess carried-forward claims and complete this record.",
  "evidence": [
    "refs/dotln/checkpoint/WO-344/28",
    "base 2ae9131d6a8944167716330b54a412e53bb35273",
    "upstream 66bb35569c971e713dbf47a1ef87b23c6e3bfe30",
    "release preparation: WO-344 target v1.16.0 remains current. Files changed: docs/evidence/WO-344/meta.json. Meter snapshot: docs/evidence/WO-344/meta.json, 5751 bytes. Tag observation: local snapshot only."
  ],
  "rejected": [
    {
      "option": "Rewrite reviewed commits or drop a stash before application completes",
      "reason": "Both histories and unfinished recovery material must remain available."
    }
  ],
  "reopenWhen": "An authored resolution changes behavior, contracts, authority or acceptance; return that finding through repair and fresh independent verification."
}
```

Integration date: 2026-12-18. Original base: `2ae9131d6a8944167716330b54a412e53bb35273`.
Fetched main: `66bb35569c971e713dbf47a1ef87b23c6e3bfe30`. Checkpoint: `refs/dotln/checkpoint/WO-344/28`.
Named stash dropped after completed application: `03806c476e6fecfd099b1ec3d98412f2dd2af766` (WO-344 integrate 2026-12-18).
Resolved projections: docs/publication/software-engineer-toc.md.
Release preparation: WO-344 target v1.16.0 remains current. Files changed: docs/evidence/WO-344/meta.json. Meter snapshot: docs/evidence/WO-344/meta.json, 5751 bytes. Tag observation: local snapshot only.
Carried-forward claims: completed by the final review (FINAL-002). None rests on the earlier base. Main's movement from `2ae9131d6` to `66bb35569` brought six commits that changed 19 files, all under `docs/`. This order changes four of them too. Their commands write the decisions index and the follow-up register, and integration regenerated the software engineer edition's lock. In product 07, main's three passages stand under Verification review and attack and this order's under Operator recovery controls and Discipline, so the two sides do not meet. Checkpoints 29 to 32 have `66bb35569` as their parent, so the repair's complete review run of 2026-12-18 20:30 UTC and VER-006 stand on the integrated tree, and VER-006 judged all six criteria there. FINAL-002 found `main` still at `66bb35569`, where `worktree integrate` took in nothing, and the code identity it read, `2e218b73…`, is the one VER-006 judged. Main's change to [how work runs §3](../../product/14-how-work-runs.md#3-what-ends-an-order) changes the grounds on which a judge returns this order and none of the claims its evidence makes.
Authored conflicts observed: none.
The command prints what main's merge touched apart from the checks this order owes; results remain untested until executed.

## WO-344-D062

```json
{
  "id": "WO-344-D062",
  "date": "2026-12-18",
  "dispatch": "resume: fix after VER-005",
  "decision": "Keep the staged minor release and regenerate the hook, its pins and authority bundle from the repaired compiler. Retire the obsolete exception for the compiler comment.",
  "evidence": [
    "Local release preparation kept v1.16.0. The compiler remains at 0.48.0 against main's 0.47.0 and the skeleton at 0.106.0 against 0.105.0. The repair adds no package, setting or new release surface.",
    "Integration brought in six commits through 66bb35569 with no authored conflict. Main changed 19 documentation paths. The existing blocking reproduction remains in scope under product 14 section 3.",
    "Before integration the product guide edit made the software engineer edition's lock stale. Integration regenerated it. The publication check passed both editions and 278 indexed headings.",
    "The first sync after formatting regenerated runtime, harness and authority evidence. Only bundle-diff.json differs between authority editions 018 and 019. The authority reference still names edition 001. The harness check matched 37 generated surfaces.",
    "The same sync flagged the obsolete label on the former fallback comment. node scripts/comment-labels.mjs --write removed only the packages/compiler/src/harness.ts fingerprint. The check then passed with 68 exceptions in 717 code files.",
    "Thirty focused tests passed, including both controls with a queued question surviving compaction and both control responses surviving a journal directory blocked by a file."
  ],
  "rejected": [
    {"option": "Keep the old fingerprint", "reason": "The comment now explains the hook's root without an order label. The baseline can only shrink when an exception disappears."},
    {"option": "Raise the versions again", "reason": "The unpublished versions already cover the change to this hook."}
  ],
  "reopenWhen": "Another release consumes the staged version, or a new compiler change affects authority or the recovery response."
}
```

## WO-344-D063

```json
{
  "id": "WO-344-D063",
  "date": "2026-12-18",
  "dispatch": "resume: fix after VER-005",
  "decision": "Accept the combined review with zero findings and run the complete checks on the integrated repair. No source or test line changed after review.",
  "evidence": [
    "The subject tree in VER-005.json omits this order's three record directories. Reading checkpoint 25 into a temporary index and excluding those directories produced exactly 3f48c637019c52453ed329cd9ce9df1f1a713959. The real index was untouched.",
    "The default Codex worker reviewed c8e0a5bcd22d145ae0aee23cabda77f524d86295 against that tree. The review helper filed repair-7/round-3-combined.md as the only review of this repair. The worker had no host readback of its effective model or effort.",
    "The worker ran 13 focused tests and traced nine consumers. It checked 37 generated surfaces, 42 runtime pins, both publication locks, the fixture inputs, the authority reference and the compiler fingerprint. Its isolated fixture exercised installation because the prepared checkout omits the ignored snapshot.",
    "Comparing the 12 generated hooks with checkpoint 25 after allowing for runtime digests and snapshot paths left only the session hook changed. The installed harness check also passed in the order worktree."
  ],
  "rejected": [
    {"option": "Compare only with main", "reason": "That would mix the earlier implementation with this repair and lose the exact subject of VER-005."}
  ],
  "reopenWhen": "A replay of a kept blocking example fails or the checked tree differs from the one prepared for this review in a way that changes the repair."
}
```

## WO-344-D064 — A replay of 43 recorded sessions shows no call that fails criterion 1

```json
{
  "id": "WO-344-D064",
  "date": "2026-12-18",
  "dispatch": "resume: final review",
  "decision": "FINAL-002 judges criterion 1 on the rows that Claude Code and the hook wrote in 43 recorded sessions, replayed through the hook at this tree, and no own call's end fails it.",
  "because": "How work runs §3 names a session's rows in a recording as supported input, and the 6 blocking findings of the 5 failed judgments rested on rows that their judges wrote.",
  "evidence": [
    "docs/evidence/WO-344/recorded-sessions-replay.mjs, 9 bounded runs to 2026-12-18 23:50 UTC: 43 sessions on Claude Code 2.1.328 to 2.1.353, 13,782 own call ends, 27,564 evaluations and 0 flags.",
    "The same runs: 120 hand-overs at a call's end, each for a message that its turn's transcript shows waiting, once, in typed order, with its journal time and text, and no journal holds that text.",
    "The same runs: 439 runs of the emitted hook answer as the hook does in process, and 4 of them also carry the shell diagnostic that criterion 1 keeps.",
    "The same runs: Claude Code's own copy stood with the same result for 109 of the 120 hand-overs, 1 call later for 4, and 1 to 17 calls later, as a prompt, for 7.",
    "None of the 43 journals holds a hand-over row, the 10 of this order's worktree included, so no hand-over in real work is on record."
  ],
  "rejected": [
    {"option": "Start a session on this build", "reason": "A final review starts no session, by product 07's planning screen on orders that change what a session is told."},
    {"option": "Rest on the replays of VER-001 and VER-002", "reason": "They judged builds that 4 or 5 repairs have since changed, and neither kept its script."},
    {"option": "Add seeded scenarios alone", "reason": "A row that a judge composes returns no order, and 180 fresh scenarios of the 3 kept sweeps differ in none."}
  ],
  "reopenWhen": "The replay prints a flag or a difference for a recorded session, or Claude Code changes the rows it writes for a queued message."
}
```

## WO-344-D065 — No session is recorded on the build that v1.16.0 ships

```json
{
  "id": "WO-344-D065",
  "date": "2026-12-18",
  "dispatch": "resume: final review",
  "kind": "finding",
  "decision": "FINAL-002 boards follow-up F1: the 3 recorded sessions ran code identity 71bf4605610a on Claude Code 2.1.347, and none is recorded on identity 2e218b7311e8, which v1.16.0 ships.",
  "because": "Product 07 places the recording after the order's last change to a file the code identity reads, and no ground of how work runs §3 returns an order on it.",
  "evidence": [
    "docs/evidence/WO-344/operator-turn/active-1-held-message-3.json, -4.json and -5.json: each holds code identity 71bf4605610a, hand-over call 3, the host's copy with the same result and 1 answer.",
    "docs/evidence/WO-344/operator-turn/ holds the 5 attempts of the first dispatch alone, and the review repairs of that dispatch and 5 repairs changed the code identity after them.",
    "docs/product/07-execution-guide.md:2634-2650: the recorder runs once at the handoff, after the last change to a file the code identity reads, and a final review starts no session.",
    "docs/evidence/WO-344/README.md and docs/KIT.md name Claude Code 2.1.347 for the 3 rows, and VER-001 and VER-006 name the earlier build."
  ],
  "rejected": [
    {"option": "Return the order on it", "reason": "No count of live runs passes or returns an order, and a check that could not run neither passes nor returns."},
    {"option": "Present the 3 rows as this build's", "reason": "WO-344-D020 keeps the series at its own identity, and the notes and the pull request name its build."}
  ],
  "followup": "Record the held-message series once on v1.16.0 or later with scripts/operator-turn-episode.mjs --scenario held-message, and report its rows where docs/KIT.md reports the 3 sessions.",
  "reopenWhen": "A session on v1.16.0 or later shows a hand-over's context missing from the running turn, or a handed-over message answered twice."
}
```

## WO-344-D066 — The scratchpad grant refuses the scratchpad Claude Code 2.1.353 prints

```json
{
  "id": "WO-344-D066",
  "date": "2026-12-18",
  "dispatch": "resume: final review",
  "decision": "FINAL-002 met the host-scratchpad defect of WO-342-D029 again, on Claude Code 2.1.353, repaired nothing and kept its scratch files in DotLn session scratch.",
  "because": "The grant lies outside this order's change, and WO-348 holds its follow-up.",
  "evidence": [
    "This review's first write into the scratchpad the host printed, of the form <tmp>/claude-<uid>/s/<number>/scratchpad, was refused with DOTLN_HARNESS_REFUSED as an outside-project write (WO-144).",
    "git diff main -- packages/skeleton/src/harness-host.ts holds no line of claudeHostScratchpad, which derives the granted root at line 7614.",
    "docs/planning/followups.json: FUP-b6592b8000b51120, the row of WO-342-D029, is allocated to WO-348."
  ],
  "rejected": [
    {"option": "Repair the grant in this review", "reason": "It lies outside this order's change, and an edit to the hook would move the code identity the complete run judged."},
    {"option": "Look for a form of the write that the hook admits", "reason": "Session scratch is a granted destination, so no other route is needed."}
  ],
  "reopens": {"decisionId": "WO-342-D029", "observation": "On Claude Code 2.1.353 the final review of WO-344 was refused a write into the scratchpad the host printed for its session."},
  "reopenWhen": "The outside-write hook admits a Claude Code session's write into the scratchpad its host prints."
}
```

## WO-344-D067 — The integration record's carried-forward claims have no form

```json
{
  "id": "WO-344-D067",
  "date": "2026-12-18",
  "dispatch": "resume: final review",
  "decision": "FINAL-002 completed the carried-forward claims of WO-344-D061 as prose on the line that worktree integrate drafts, the nearest form, and names the gap here.",
  "because": "What each document says gives a decision its JSON alone, and the integration record asks its reviewer for prose beside it.",
  "evidence": [
    "docs/product/15-what-each-document-says.md, Decision: the entry's JSON is the decision, and no prose stands beside it.",
    "docs/evidence/WO-344/decisions.md, WO-344-D061: worktree integrate wrote 8 prose lines under the JSON, 1 of them the claims a reviewer is to complete.",
    "The reviewer's role text asks it to complete the draft decision's carried-forward claims, and names no field for them."
  ],
  "rejected": [
    {"option": "Leave the draft line as the command wrote it", "reason": "The role asks the reviewer to complete it, and the line says that no acceptance judgment is recorded."},
    {"option": "Move the claims into the JSON by hand", "reason": "The command writes the entry, and a field it does not know is a shape that nobody reads."}
  ],
  "followup": "Give the carried-forward claims of an integration record a field in its JSON, or a part of the final review's form, when WO-356 renders decisions from records.",
  "reopenWhen": "WO-356 is released without a place for an integration record's carried-forward claims."
}
```
