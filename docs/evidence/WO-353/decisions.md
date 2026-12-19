# WO-353 publication decisions

## WO-353-D001

```json
{
  "id": "WO-353-D001",
  "date": "2026-12-18",
  "dispatch": "resume: next for WO-353",
  "decision": "Proceed at activation base ba18ac451b420b59b4f92794012ed19f7eeac59d. All nine required pre-edit observations reproduce the gap. Keep the existing publication checks and flagged forms. The new spelling supplies the omitted inputs, and a host may still decline a command.",
  "evidence": [
    "git rev-parse HEAD main returned that commit for both. The order was judged at b90d6a3e8. The controls below ran against the activation checkout.",
    "Claude Code 2.1.353, default Claude worker claude-opus-5-5 at xhigh. A disposable project recorded the exact Bash request in PreToolUse and denied it before execution. Its retained input is scripts/fixtures/hook-input/altered-publish.json, with paths and identifiers replaced. The session reported PROBE-CONTINUED. This capture tests the input alone.",
    "The bounded fixture runs below use the target-worktree fixture with a local bare origin and recording gh, the emitted harness and the drive route. The launchpad and target cases completed the fixture lifecycle in their named directories. No project publication ran."
  ],
  "rejected": [
    {"option":"Leave the current commands in place","reason":"Both order commands printed usage and neither altered call received an updated command."},
    {"option":"Publish as part of recording a passing review","reason":"That would put a remote effect in the lifecycle transition."}
  ],
  "reopenWhen": "A required control no longer reproduces on the activation tree or the operator requests a title independent of the heading."
}
```

### Controls before source edits

- 1.1 and 1.2 each exited 1 with `error: usage: worktree publish WO-NNN --title "<title>" --body-file <contained regular-file path>; quote titles with spaces`. The launchpad's committed PR opened with the drive heading. The verified target's working draft opened with the courses heading and its order was WO-999-scene-courses.md.
- 3.1 printed `Recorded final review pass; commit the reviewed state, then run node scripts/worktree.mjs publish WO-999 --title "<title>" --body-file <contained-reviewed-body-path>.`
- 3.2 and 3.3 both printed the following suffix in the same paragraph as the commit instructions. The fixture root is replaced here.

```text
Publish the target with DOTLN_LAUNCHPAD='<launchpad>' node '<launchpad>/scripts/worktree.mjs' publish WO-999 --target-worktree --branch <type>/<slug> --title "<title>" --body-file <contained-reviewed-body-path>, and publish the records with DOTLN_LAUNCHPAD='<launchpad>' node '<launchpad>/scripts/worktree.mjs' publish WO-999 --title "<title>" --body-file <contained-reviewed-body-path>.
```

- 4.1 returned only `{"systemMessage":"DotLn advisory: Registered-target admission not judged: shell syntax (pipe) hides the helper; run the plain spelling; host permissions decide."}`. The unaltered call returned `{}` to the emitted allow rule.
- 4.2 returned `{}` for the altered absolute main helper. The bare flagged draft was allowed under the registered grant. Neither response to the altered calls had `updatedInput`.
- 6.1 and 6.2 read the two reviewer roots among 14 emitted skills. Both gave `then end the turn = true` and `short command in backquotes = false`.

Other base observations were consistent with those controls. Rows 2.1 and 2.2 returned `usage: plan publish --title <title> --body-file <path>` and 2.3 returned usage including `launchpad update --publish --title <title> --body-file <path>`. The first update probe used the target fixture's bootstrap double, which lacks the export the update script imports. The repeat used the actual script with the fixture selected as its launchpad. Row 3.6 gave `node scripts/worktree.mjs publish WO-999 --title "<title>" --body-file <contained-reviewed-body-path>`. Both planner roots lacked the short command and all four affected roots lacked the shared direction.

## WO-353-D002 — Assign application target v1.17.0

```json
{
  "id": "WO-353-D002",
  "date": "2026-12-19",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.17.0, the next minor above the observed release baseline v1.16.0, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.16.0 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-353-a-publish-is-one-command-the-kit-finishes-and-an-altered-one-runs-as-the-kit-wrote-it.md"
  ],
  "rejected": [
    {
      "option": "An activation-completion paragraph in the roadmap",
      "reason": "The roadmap derives its release history from tags. This decision records the baseline and classification used to assign the target."
    }
  ],
  "reopenWhen": "The observed baseline or the classification changes before publication; a later collision is recorded as its own decision.",
  "releaseTarget": "v1.17.0"
}
```

## WO-353-D003

```json
{
  "id": "WO-353-D003",
  "date": "2026-12-19",
  "dispatch": "resume: next, WO-353 steps 2 through 5",
  "decision": "Read the title from the bytes that pass the existing body checks. Share the exact command prefixes between compiler, roles and scripts. Resolve the path at printing time and the next body and branch at execution time. Use the working verified draft, then the closed committed subject and the publication log in main. Match the reviewed head including a filed records child. Preserve explicit flags and print a complete digest retry in the same directory.",
  "evidence": [
    "The final-review message precedes the records commit. Reading the committed body while printing it would make the required sequence impossible. scripts/resume.mjs and scripts/lib/drive-route.mjs now use orderCommand. scripts/lib/publish-command.mjs owns the fixed files under configured roots, the gitmoji mapping and the log read. The order filename supplies the slug. A recorded branch wins, and an unmapped symbol uses the outward vocabulary's chore type.",
    "scripts/lib/target-publish.mjs and scripts/lib/github-repository.mjs distinguish a draft, a reviewed target and an open launchpad request at the same head. A successful push alone can precede a failed create. The first repeat test exposed a missing identity field on the ensureGh result. Comparing the parsed URL with its normalized selector made the recorded-branch case pass through a second records invocation.",
    "The local fixtures in scripts/test-worktree.sh, scripts/test-target-worktree-publish.mjs, scripts/test-plan-refutation.mjs and scripts/test-launchpad-update.mjs exercise the existing publication paths. The target cases invoke the printed lines through a shell from both working directories. The planning probe also covered a missing file before any push."
  ],
  "rejected": [
    {"option":"Derive a fresh branch from every heading","reason":"A corrected title can otherwise strand a prepared draft."},
    {"option":"Treat any recorded push as complete","reason":"A draft or an earlier head would skip the reviewed change. A missing pull request would never be retried."}
  ],
  "reopenWhen": "An order needs a title different from its heading, a branch type outside the mapping, or an instance changes how it records a reviewed head."
}
```

### Fault controls for the publication sequence

A copy of the recorded-branch case planted each fault only in the fixture launchpad. It restored the normal path between observations. The names in angle brackets stand for disposable absolute paths.

- 1.3 with no log, after confirming the listed word, exited 1 with `error: target publish refused: one pull request per order: the draft is on feat/older-name; publish with --branch feat/older-name`. The first attempt had reached the terms screen, so it took the digest retry to see this fault.
- 1.4 with the publication omitted from the lookup tried the target again. It reported `1 review item waits for the reviewer` and `launchpad ref null`. With the log restored the ref matched the committed records.
- 1.5 with the retry reduced to the digest, the last line was `sha256:010b4c2b6b2e2575e5f8ec781bdbcaf2953fcdcd140cb1d57e120f2e43fd4ad4`.
- 3.4 with the passing review forced to print the relative path, executing its line in the target gave `Error: Cannot find module '<target>/scripts/worktree.mjs'`. 3.5 with only the retry forced relative gave the same error when the refusal's last line ran there.

### Read before upgrading

Run the publication line exactly as printed. The opening level-one heading supplies the title. Place `PR.md` and the target change's `TARGET-PR.md` beside the final review. Place an authorized `draft-body.md` under the order's evidence. A planning pass uses `docs/control/local/plan/pr-body.md` and a starter update uses `docs/control/local/plan/update-body.md`. Use the configured roots where they differ. Earlier flagged commands still work.

After updating an instance, run `node scripts/harness.mjs emit` to install Claude's response to added output handling. Auto mode can still decline. If your instance uses `autoMode.classifyAllShell`, please report whether the host ran the returned command. This [session](host-session.md) observed default permission mode only.

Product 07 assigns the reviewed release file to the final reviewer after the complete run. The two paragraphs above supply its requested upgrade copy.

## WO-353-D004

```json
{
  "id": "WO-353-D004",
  "date": "2026-12-19",
  "dispatch": "resume: next, WO-353 steps 6 through 9",
  "decision": "Use the shell reader's spans and the existing plain-word check. Keep the original helper and flags, account for both sides, and copy every Bash field except the command being replaced. Check dispatch, branch, working directory, correction and existing target or close admission before returning allow. Leave a mixed call to the host with advice. Give planner and reviewer one shared direction for a declined command.",
  "evidence": [
    "The original and changed PreToolUse calls and the host result are recorded in scripts/fixtures/hook-input/altered-publish.json and docs/evidence/WO-353/host-session.md. Claude Code's hooks reference at https://code.claude.com/docs/en/hooks describes replacement of the tool input and host deny and ask rules. The host sees the requested command in other PreToolUse hooks. The default-mode probe does not resolve auto mode.",
    "scripts/test-harness.mjs uses an emitted project, the captured input, a real typed correction and the bound registration fixture. A test initially looked for an advisory on its second occurrence. The host shows the same advice once per session, so the assertion now reads its first occurrence. A missing path followed by two dots also exposed normalization before a directory lookup. The native lookup now sees the actual path.",
    "The baseline in the order was 30 altered calls in 56, one denied and 24 minutes lost. Count again at the fifth release following v1.17.0. The two live sessions here are tests of behavior, not a new frequency estimate. This implements the second part of WO-297-D012 and the shared text and command work left by WO-343-D008 and WO-343-D009."
  ],
  "rejected": [
    {"option":"Add an allow rule for a pipeline","reason":"The trailing command could do other work."},
    {"option":"Require another turn for every alteration","reason":"The hook can remove output handling on an admitted call without spending another turn."}
  ],
  "reopenWhen": "The host stops honoring updatedInput, the fifth-release count shows the same interruption, or an owner reports a different result under classifyAllShell. The hook response can be removed independently of the printed commands."
}
```

## WO-353-D005

```json
{
  "id": "WO-353-D005",
  "date": "2026-12-19",
  "dispatch": "resume: next, compatibility and expected outputs for WO-353",
  "decision": "Ship additive publication forms at v1.17.0. Bump compiler to 0.49.0 for the shared command exports and skeleton to 0.107.0 with harness host 0.47.0 for the response and role contract. Keep the console implementation version and update its exact dependency pins. No external dependency was added.",
  "evidence": [
    "packages/compiler/src/publish-helpers.mjs supplies literal command prefixes to the build-free scripts, compiler allow rules and emitted roles. The snapshot inventory, export file set, fixture manifests, machinery inputs and evidence sources follow those imports. Historical inputs stay fixed.",
    "npm run build and npm run sync regenerate the pinned hook loaders and manifest, four affected role roots, the operator page from docs/KIT.md, the feature and decision indexes, evidence editions, the console selfhost fixture and the publication source lock. Compiler identity participates in generated component hashes. The console fixture is generated from those compiled components. npm run publication:check found 278 of 278 product headings and current source locks.",
    "The tests now check the literal printed line and the shared sentence. Earlier explicit forms keep their validation and fixture coverage. The new local forge view supplies the exact head, branch, base and repository for a repeat."
  ],
  "rejected": [
    {"option":"Maintain independent copies of the helper spellings","reason":"Roles and live commands had drifted, and a compiler build must not be required to print a command."}
  ],
  "reopenWhen": "The emitter or scripts gain a shared runtime that can replace the build-free module, or a test demonstrates a compatibility break for the flagged forms."
}
```

### Fault controls for the hook

A fixture used its own compiler and skeleton copies. With an unrestricted trailing command in place of the five printers, 5.2 (`&& git push`) wrongly returned `updatedInput.command node scripts/worktree.mjs publish WO-999`. With an unconditional return before eligibility and directory checks, the other results were as follows.

```text
5.1  updatedInput.command node scripts/worktree.mjs publish WO-999
5.3  updatedInput.command node scripts/worktree.mjs publish WO-999
5.4  updatedInput.command node scripts/worktree.mjs publish WO-998
5.5  updatedInput.command node scripts/worktree.mjs publish WO-999
5.6  updatedInput.command node scripts/worktree.mjs publish WO-999
5.7  updatedInput.command node scripts/worktree.mjs publish WO-999
5.8  updatedInput.command node scripts/worktree.mjs publish WO-999
```

The first plant changed a fixture copy outside the installed snapshot and had no effect. Redirecting its import by hand gave `Hook and worktree roots disagree`. I corrected the fixture by emitting from its own changed runtime root. Bypassing the inner admission alone still left 5.7 protected at hook entry. The last plant returned before that outer check as well. The committed cases use the ordinary emitter with all checks in force and a registered target for the cross-checkout case. The mixed-call probe and the registered-target, close and role-root cases passed separately.

The bounded worktree shell fixture recorded `pr create --repo github.com/dotln-fixture/worktree --head wo-099 --base main --title :bug: A drive starts off main --body-file <committed-PR-body>`. Its push stayed in the local bare fixture. I launched that probe while the previous hook probe still had a completion signal outstanding. Both completed, and I serialized subsequent bounded probes.

The direct declarations check named two missing inputs after the module split. The harness completion ownership fixture and the control-beacon CLI fixture now copy `packages/compiler/src/publish-helpers.mjs` as well. The same bounded `scripts/structural-checks.mjs declarations` probe then returned exit code 0. The launchpad final-review case for WO-999 and the exported starter's bare update also passed in their own probes.

## WO-353-D006

```json
{
  "id": "WO-353-D006",
  "date": "2026-12-19",
  "dispatch": "resume: next, paired review round 1",
  "decision": "Judge the four independent reviews together. Restore the console's observations, keep publication branch kinds consistent across accepted headings, retain advisory context, and exercise both records locations.",
  "evidence": [
    "All four default Claude reviewers reported tree 28b215b5e56a5fbd1fc70fbce87905a2c12baf20 against ba18ac451b420b59b4f92794012ed19f7eeac59d and unchanged checkouts. Claude Code 2.1.353 reported claude-opus-5-5, with xhigh selected and no effective-effort readback.",
    "Round 1 reports under docs/control/local/reviews/WO-353 are round-1-criteria.md (5), round-1-design.md (9), round-1-consistency.md (2) and round-1-combined.md (6). The judgments below count a shared problem once.",
    "The old console maturity file carried fnv1a64:214057aac113cb3d while feedback-001/feedback.json now carries fnv1a64:6a7ee927f089e9f6. The generated terminal output contains the mismatch diagnostic. The source for the replacement is the new audit, SHA-256 480addd32eb8ab028724a093ab36b201854bcedc40bf01c811b310261599f56f. Regeneration alone in D005 missed that the counts were lost."
  ],
  "rejected": [
    {"option":"Accept the regenerated unavailable counts","reason":"The console test requires the ten observed mechanisms. Its old input is incompatible with the current compiler."},
    {"option":"Change the target checkout's permission rules","reason":"The work order leaves that decision with the host."}
  ],
  "reopenWhen": "A recheck demonstrates a failed criterion or a regression on a produced input.",
  "roundFindings": [
    {"id":"console maturity","finders":["consistency","combined"],"class":"criterion","disposition":"fixed"},
    {"id":"branch kind","finders":["criteria","design"],"class":"lesser","disposition":"fixed"},
    {"id":"literal host rules","finders":["criteria"],"class":"none","disposition":"recorded"},
    {"id":"second reviewed head","finders":["criteria"],"class":"none","disposition":"recorded"},
    {"id":"host wildcard","finders":["criteria"],"class":"none","disposition":"recorded"},
    {"id":"nonpublish advice","finders":["criteria"],"class":"lesser","disposition":"fixed"},
    {"id":"withheld reasons","finders":["criteria","design"],"class":"lesser","disposition":"fixed"},
    {"id":"reviewed change due","finders":["design","combined"],"class":"lesser","disposition":"fixed"},
    {"id":"unused command lookup","finders":["design","combined"],"class":"improvement","disposition":"fixed"},
    {"id":"branch expressions","finders":["design","combined"],"class":"improvement","disposition":"recorded"},
    {"id":"repeat checks","finders":["design"],"class":"lesser","disposition":"fixed"},
    {"id":"partial flags","finders":["design","consistency"],"class":"lesser","disposition":"fixed"},
    {"id":"title diagnostic","finders":["design"],"class":"lesser","disposition":"fixed"},
    {"id":"shell reader comment","finders":["design"],"class":"improvement","disposition":"fixed"},
    {"id":"filed records case","finders":["combined"],"class":"improvement","disposition":"fixed"},
    {"id":"mixed authority observation","finders":["combined"],"class":"lesser","disposition":"fixed"},
    {"id":"launchpad advisory","finders":["combined"],"class":"lesser","disposition":"fixed"}
  ]
}
```

### Judgment before the changes

- Consistency F1 and combined F1 are open. The generator accepts an unavailable board. Copy the fresh proof into the console inputs, pin its provenance and hash, then regenerate without changing an assertion.
- Criteria and design F1 are open. A reviewer can write a conventional title or a Unicode symbol the lint accepts. Both reach a wrong branch. Add the missing aliases and take the type from a conventional heading without a symbol. Keep outward lint in charge of the registration's types.
- Criteria F2 and F4 are closed host questions. A target session gets an absolute command as specified, with host rules unchanged. The live session observed a hook answer, leaving plain wildcard handling unmeasured. Expanding authorization would cost a permission change outside this order. Criteria F3 postulates a second reviewed head after a final publication. No lifecycle writer was found for that input. A new branch reuse policy would affect the one-PR rule.
- Criteria F5 and design F4 are open for ordinary commands. A printer containing the word publish can make update finish look like a publication. A withheld close or target loses its explanation. Pair each script with its operation and keep the underlying advisory and admission fields.
- Design F2 and combined F6 are open. A review at the base followed by a records-only child makes the message promise an extra publish. Share the reviewed-change predicate with the drive and the printed guidance. Keep an unreadable log indeterminate in the drive and refuse to guess at execution.
- Design F3 and combined F5 identify a possible closed failure under a changed registry with no ordinary writer. Use the command where a retry actually needs it and avoid paying for an unused lookup. Design F5 and the branch expressions in combined F5 describe future drift. The expressions agree today. A new dependency from the planning-document reader would affect build-free consumers. Leave that boundary in place.
- Design F6 is closed on a repeat after a local input changes. Check for the exact open order request before applying the checks for a fresh push. Preserve the existing flagged routes. Design F7 and consistency F2 concern the closed response to partial flags. Add the finished command while keeping the diagnostic prefixes. Design F8 is a closed refusal to an author missing the heading. Restore its route prefix. Design F9 is a reader improvement at the cost of a comment.
- Combined F2 has no failing writer. Exercise the default target-records route in the clean case at the cost of one filing. Combined F3 and F4 are open in the record. Mixed input should still record its compiled authority result. A bare launchpad order should receive no spurious target advisory. Keep the normal observation path and check the repository before withholding implicit admission.

The repaired maturity input passed the console's original ten-mechanism case. The default records case published the filed child, then the launchpad records, then reported the already open request even after a local edit. The conventional and Unicode branch case passed. An added invalid-close case first showed that the original piped call overwrote the bare helper's reason with a shell-operator diagnostic. Skipping that second admission while retaining the authority observation restored the reason. The exact close and both pending-dispatch probes then passed. The mixed-call and registered-target probes passed as well.

## WO-353-D007

```json
{
  "id": "WO-353-D007",
  "date": "2026-12-19",
  "dispatch": "resume: next, four round 2 rechecks",
  "decision": "Restore main's exact release-close guidance on a withheld altered call and preserve the earlier priority of explicit npm and correction advisories. Keep host decisions unchanged. The last combined review will cover this delta.",
  "evidence": [
    "All four admitted round-2 reports name 898e5d4fbab6317e068f8c812f2047b6955b652c. Criteria reported 1, design 5, consistency 2 and combined 3. The first consistency and combined replies lacked the required generated-pages trace. The kit refused them. Retrying those same two requests against the unchanged input gave the admitted reports. The host and model were the same as in D006.",
    "Design F1 and combined F2 are regressions. Main's registeredTargetNearMiss named the exact publish and dry-run forms for a recorded release-close dispatch. Its WO-258 case checked the shell diagnostic for tee. A session can add an unsupported pipe or use node with a relative script. The closed response lost those alternatives. Restoring the diagnosis costs one fallback and checks of both spellings.",
    "Combined F1 is a closed regression in the explanation for a real flagged form. On main npm and typed correction were judged before reading control. Keep their precedence for explicit targets while checking repository identity first for the implicit form."
  ],
  "rejected": [
    {"option":"Return an allowed replacement for a relative close or an unrecognized printer","reason":"Neither meets the existing admission and output-only requirements."},
    {"option":"Restore a drive's acceptance of a draft at any head","reason":"The reviewed target must be published before the records."}
  ],
  "reopenWhen": "The final delta review or executable evidence shows that these explanations change an admission or a supported command fails."
}
```

The remaining eight reports of individual issues are recorded. Criteria F1 and combined F3 concern the narrower log match. A historic target without a recorded reviewed head could repeat a closed stop. No current writer omits that head and accepting an unrelated head would skip work. Design F2 concerns prose around an unchanged helper. Keep the command visually separate when restoring the close advice. Design F3 and consistency F2 describe registry errors for a checkout on the wrong branch or registered elsewhere. A valid start and dispatch produce neither. Bypassing that check could direct a retry into the wrong repository. Design F4 notes the target grant still applies to the implicit target-order helper on a records run. Relaxing the grant on log evidence would expand admission. Design F5 concerns two introductory sentences for different readers. Their command builder is shared. Consistency F1 notes a possible extra `--from` retry on an ambiguous update merge. The guide covers that explicit route. Retain the requested short form as the default.

The restored assertion failed on the exact helper followed by `| tee close.log` before the change. With the fallback in place, both it and the relative close named both expected forms, with no replacement or allow. The bounded run of the mixed publish, exact close, registered target and pending close cases passed all seven tests including subtests.

## WO-353-D008

```json
{
  "id": "WO-353-D008",
  "date": "2026-12-19",
  "dispatch": "resume: next, last combined review",
  "decision": "Preserve the diagnostic for a simple prefix on a close. On that same fallback, end the advice with the exact admissible form for the dispatched order when the requested action matches. Check the journal by reading it after a repeated call. This ends the review ladder.",
  "evidence": [
    "Round-3-combined.md reviewed 8322a1e6d7a80313b99c594d8aad9cee1a17fc7e against 898e5d4fbab6317e068f8c812f2047b6955b652c. The first two submissions lacked the generated-pages trace and were refused. The third on the same request was accepted with four notes. No stop setting changed.",
    "F2 is a closed regression. A session can prefix a close with an assignment. Main distinguished that from a pipeline in the same fallback. The parsed prefix already exists. F1 is the related closed advice for a relative close. Its final line should preserve the action and use the same absolute helper just named. Neither case admits the call.",
    "F3 is not a missing observation. The final hook record reads response.systemMessage and writes advisory before showHarnessAdvisory deduplicates display. Check that execution path rather than add a second journal write. F4 is a test coverage suggestion for the npm and typed correction priority verified by comparing the explicit route with main. It names no changed behavior."
  ],
  "rejected": [
    {"option":"Add a second journal write for a withheld call","reason":"The hook's final record already carries the advisory."},
    {"option":"Launch a further review","reason":"The work order's ladder ends at this delta. The executor judges and counts the remaining changes."}
  ],
  "reopenWhen": "A supported call gets an incorrect decision or an existing diagnostic is lost in executable evidence."
}
```

The probe reproduced the relative last line. After correction, the two different requests had identical advice and the second display was suppressed. The case now checks the first display and the new journal rows for both inputs. Each recorded the exact command. The prefixed call named the class for extra words before the helper. The case passed. The ladder ended with nine admitted reports from thirteen kit launches. The two live host episodes bring the conservative count to fifteen of twenty uses.

## WO-353-D009

```json
{
  "id": "WO-353-D009",
  "date": "2026-12-19",
  "dispatch": "resume: next, first complete review run",
  "decision": "Copy the one build-free compiler module into the isolated Beacon test and check the copy has no compiler build. Test the current snapshot without a record both with and without its serving list. Keep the two historical lists fixed.",
  "evidence": [
    "npm test -- --review reported 16 passed and 31 failed in 0 h 21 min. Two tasks failed assertions. Other work stopped after beacon-portability. Its copied control plane raised ERR_MODULE_NOT_FOUND for packages/compiler/src/publish-helpers.mjs. scripts/test-beacon-portability.fixture-inputs.json includes the shared Beacon manifest, but this minimal fixture copies its own files by hand.",
    "harness-fixtures shard 3 reported 412 passes and one failure at scripts/test-harness.mjs:8734. After removing the record, provenRuntimeSnapshot returned null without a serving list. The new compiler helper is in the current pins and absent from the historical ones. Supplying the runtime's pins still proves the input. The independent release fixture still verifies the lists and names from those installers.",
    "The bounded node --test run of scripts/test-beacon-portability.mjs passed both cases. The bounded WO-252 a snapshot selection in scripts/test-harness.mjs passed both cases, including the historical releases. The runtime proof code and release fixture are unchanged."
  ],
  "rejected": [
    {"option":"Extend the pre-record file lists","reason":"They describe published installers. The helper was absent from those releases."},
    {"option":"Copy the entire compiler package","reason":"The portability test must detect reliance on a build or TypeScript."}
  ],
  "reopenWhen": "The copied control plane gains another dependency or an installer changes the evidence that proves a runtime snapshot."
}
```

## WO-353-D010

```json
{
  "id": "WO-353-D010",
  "date": "2026-12-19",
  "dispatch": "resume: next, second complete review run",
  "decision": "Share the stored pull request body's heading check with title extraction. Use the project Git library in the local forge. Assert the redaction of the diagnostic and the entire final retry line separately.",
  "evidence": [
    "npm test -- --review --keep-going reported 43 passed and 4 failed in 1 h 9 min. Both tasks repaired in D009 passed. Five cases failed across four suites.",
    "launchpad-planning expected PASS docs-check but got ADVISED, launchpad export observed an extra docs-pattern-reader advisory, and the moved-records case in target-worktree found scripts/lib/publish-command.mjs:31 reading a heading by pattern. I had checked the leading marker separately after parsing. scripts/lib/github-body.mjs already judges a nonempty single-line level-one heading at the margin as the first block. Its predicate now serves both readers with the same parsed tree and inline source. Leading blank lines are accepted as in the stored-body fixture. Empty, lower-level, underlined, later and quoted headings are refused.",
    "process-debt found the recording gh spawning Git directly to look up a remote-tracking ref. The fixture imports runGit from its own scripts/lib/git.mjs. It still reads the same ref from the calling checkout.",
    "The private-term test expected no order number anywhere in stderr. The required retry names the order supplied on the command line. The diagnostic still omits the identifier, term and paths. The test now also requires the full flagged retry, with the supplied order and quoted title and the digest from that diagnostic.",
    "Bounded node --test selections passed the four target cases for title, clean publication, term redaction and moved records, both stored-body checks and the Git reuse check. The declarations check passed. No host permission, stop, list or stored test baseline changed."
  ],
  "rejected": [
    {"option":"Accept a new export advisory","reason":"The exported checks identified a second reader for a format that already has one."},
    {"option":"Drop the redaction assertion or the retry line","reason":"The diagnostic protects local vocabulary and the operator must still be able to run the last line."}
  ],
  "reopenWhen": "A permitted title fails the common heading rule, a local match appears in the diagnostic, or the retry changes a supplied argument."
}
```

The paths covered by that redaction assertion belong to the private match in the Change table. The diagnostic still names the public path `fixtures/launchpad-board.json` alongside its review word. The test requires both observations.

## WO-353-D011

```json
{
  "id": "WO-353-D011",
  "date": "2026-12-19",
  "dispatch": "resume: next, document check after D010",
  "decision": "Use the lifecycle prefix in the nine unfiled dispatch labels. Link First steps to the execution guide and cite D003 in the kit's publishing decisions. Express the two single-character shell separators as a character class.",
  "evidence": [
    "The bounded scripts/docs-check.mjs probe reported 11 failures. The dispatches of D001 and D003 through D010 used a role label where validDispatch requires a control prefix. D002 already had the prefix. First steps is a reader entry point and may only link to standing text.",
    "The remaining finding classified the leading escaped pipe in the shell operator alternatives as a Markdown table row. The input here is the gap between parsed shell words. The single pipe, semicolon and double ampersand remain the only accepted separators before a printer. No reader exception is needed.",
    "The bounded build passed. Seven hook assertions and cases passed in the altered publication, close and registered-target selection, including the new successful printer after a double ampersand and the existing refusals of a push and an alternative conditional."
  ],
  "rejected": [
    {"option":"Add a checker exception or a historical fingerprint","reason":"These are current inputs. The existing checks apply unchanged."}
  ],
  "reopenWhen": "The host parses a supported separator differently or a reader loses the route to the decision."
}
```

## WO-353-D012

```json
{
  "id": "WO-353-D012",
  "date": "2026-12-19",
  "dispatch": "resume: next, read the publication guidance after the documentation probe",
  "decision": "Separate the publication steps by task and make the two records locations explicit in the execution guide and playbook. Distinguish an explicit target retry from the next invocation of the finished command.",
  "evidence": [
    "The repeat scripts/docs-check.mjs probe after D011 found zero failures and flagged five long paragraphs. The target publication passage still said every clean target head had to be a records-only child.",
    "scripts/lib/target-publish.mjs checks the recorded child where filed, otherwise the reviewed commit when the registration keeps records in the instance. Its explicit retry names the previous publication. scripts/lib/publish-command.mjs selects the launchpad branch after the exact reviewed target head is on record. The clean and recorded cases cover the two locations."
  ],
  "rejected": [
    {"option":"Keep a single mandatory filing step","reason":"An instance that keeps its own records would be directed to change the reviewed target."}
  ],
  "reopenWhen": "The registration or publication log changes which head the publisher accepts."
}
```

## WO-353-D013

```json
{
  "id": "WO-353-D013",
  "date": "2026-12-19",
  "dispatch": "resume: next, first document gate",
  "decision": "Supply all six reasons for publish-command in the maintained rule table generator and regenerate its page. Keep the shared rule assigned to planner and reviewer.",
  "evidence": [
    "The third complete review run passed 47 suites in 1 h 14 min, with 124 fresh tasks and no unrun suites. The first npm run test:docs passed 28 suites and failed skeleton-docs. The shared-rule check reported no reason for publish-command in each role.",
    "Product 07 requires a reason for each role. packages/skeleton/src/loadouts/contributor.ts assigns the rule to the two roles that run these commands. docs/evidence/WO-276/part-f/rule-table.mjs is the maintained generator specified by the table and packages/skeleton/test/executor-supports.test.ts.",
    "The generator produced 34 rules, six roles and 25 omitted cells. The only changed page content was the summary and that rule's section. The bounded document case that runs the generator with --check then passed. No runtime source changed after the passing review run."
  ],
  "rejected": [
    {"option":"Edit the table directly","reason":"Its check regenerates the page in memory from the shared rules and the maintained reasons."}
  ],
  "reopenWhen": "Another role gains an order or planning publication step, or those steps leave their current roles."
}
```

## WO-353-D014

A redirect written between the publication helper's own words, as in `node scripts/worktree.mjs publish > out.txt WO-999`, gets no replacement, which is what criterion 5 asks. But the advice the hook gives with it ends `node scripts/worktree.mjs publish`, without the order. The helper's words stop at the first word that is not an argument of its command (`packages/skeleton/src/harness-host.ts:3388-3395`), and the advice for an unchanged call appends that span (`:9545`). Run as printed, the line is refused at the order-id check (`scripts/worktree.mjs:1464-1466`).

```json
{
  "id": "WO-353-D014",
  "date": "2026-12-19",
  "dispatch": "resume: verify",
  "kind": "finding",
  "decision": "Board the advice the hook gives when a redirect sits between the publication helper's own words. The hook correctly withholds the replacement, but the command its advice names ends before the order.",
  "evidence": [
    "docs/evidence/WO-353/altered-publication-advice.mjs runs the emitted permissions hook in a fixture built from this checkout. For node scripts/worktree.mjs publish > out.txt WO-999 the hook returned no decision, and its advice ended with the line node scripts/worktree.mjs publish. In the control, the same redirect after WO-999 was admitted as node scripts/worktree.mjs publish WO-999.",
    "alteredHelper takes the helper's words up to the first word that is not an argument of its command (packages/skeleton/src/harness-host.ts:3388-3395). The advice for an unchanged call appends that span (:9545). Run as printed, the line is refused with work order id must look like WO-003 (scripts/worktree.mjs:1464-1466)."
  ],
  "rejected": [
    {"option": "Return the order on it", "reason": "No row of criteria 4 or 5 names this spelling, the verifier composed the payload, and the advised line is refused before it has any effect."}
  ],
  "followup": "When the hook does not admit an altered publication helper, its advice names either the helper with every word it was given or no command. A redirect between the helper's words then never yields a line without the order.",
  "reopenWhen": "A recorded session writes a redirect or another operator between a publication helper's words, or the hook's reading of the helper's words changes."
}
```

## WO-353-D015

A Copilot CLI session that hides the order's publish or the dispatched release close in a pipe now gets no advice from the hook. On main, the near-miss advisory had no harness condition. For a hidden `worktree.mjs publish` or `release.mjs close` it said that the shell syntax hid the helper and to run the plain spelling, and for the dispatched close it gave both exact spellings (WO-226-D021). The order removes that advisory for a publish and gives in its place an answer that only Claude Code receives: `alteredPublication` answers only a Claude Code payload (`packages/skeleton/src/harness-host.ts:3468-3474`), and so does `releaseCloseAdmission` (`:3136-3140`).

```json
{
  "id": "WO-353-D015",
  "date": "2026-12-19",
  "dispatch": "resume: verify",
  "kind": "finding",
  "decision": "Board the advice that a Copilot CLI session no longer gets for a publish or a dispatched release close hidden in a pipe. The order removes the near-miss advisory for a publish, and only Claude Code receives the answer that replaces it.",
  "evidence": [
    "docs/evidence/WO-353/altered-publication-advice.mjs, with COPILOT_PROJECT_DIR set to the fixture root: node scripts/worktree.mjs publish WO-999 | tail -20 and the dispatched release.mjs close WO-999 --publish | cat each returned no decision and no advice. In a Claude Code session the piped publish was admitted as the bare command, and the piped close was advised with its exact spelling.",
    "On main (packages/skeleton/src/harness-host.ts at ba18ac451, lines 3352-3408 and 9286-9292), registeredTargetNearMiss had no harness condition. It told any harness that the shell syntax hid a worktree.mjs publish or release.mjs close helper and to run the plain spelling, and it gave the dispatched close both exact spellings. On the branch, alteredPublication returns nothing for a payload that is not Claude Code's (:3468-3474), and releaseCloseAdmission answers only Claude Code (:3136-3140).",
    "The order's Cost line removes the near-miss advisory for a publish. Its Design says that where no hook answers, the finished command and the shared sentence are the mechanism. It names no host other than Claude Code and Codex."
  ],
  "rejected": [
    {"option": "Return the order on it", "reason": "The order removes that advisory by name, the verifier composed the payloads, and the call still goes to the host's permissions, as it did on main."},
    {"option": "Give Copilot the replaced command", "reason": "Whether Copilot CLI runs a hook's updatedInput has not been observed. Advice without a replacement is the change that can be judged."}
  ],
  "followup": "A session on another hook host gets the advice the hook gives Claude Code for a publication helper it does not admit: that the command did not run as written, and the bare command, or for the dispatched release close its two exact spellings. It gets no replaced command.",
  "reopenWhen": "Copilot CLI is observed to run a hook's updatedInput, or a recorded Copilot session hides a publication helper in a pipe."
}
```

## WO-353-D016 — The host-scratchpad grant refused a write of the final review

```json
{
  "id": "WO-353-D016",
  "date": "2026-12-19",
  "dispatch": "resume: final review",
  "decision": "FINAL-001 met the host-scratchpad defect of WO-342-D029 on Claude Code 2.1.353, repaired nothing and kept its scratch files in DotLn session scratch.",
  "because": "The grant lies outside this order's change, and the register row of WO-342-D029 is allocated to WO-348.",
  "evidence": [
    "The review's first write into the scratchpad that the host printed, of the form <tmp>/claude-<uid>/s/<number>/scratchpad, was refused with DOTLN_HARNESS_REFUSED as an outside-project write (WO-144).",
    "git diff main -- packages/skeleton/src/harness-host.ts holds no line with scratchpad in it, and claudeHostScratchpad at line 7823 still derives the granted root.",
    "docs/planning/followups.json holds the row of WO-342-D029 as FUP-b6592b8000b51120, allocated to WO-348 on 2026-12-13.",
    "WO-344-D066 records the same refusal on the same host version in the final review before this one."
  ],
  "rejected": [
    {"option": "Repair the grant in this review", "reason": "An edit to the hook moves the code identity that the complete run judged, and no criterion of this order names the grant."},
    {"option": "Write the scratch files in another form", "reason": "DotLn session scratch is a granted destination and held every file this review needed."}
  ],
  "reopens": {"decisionId": "WO-342-D029", "observation": "On Claude Code 2.1.353 the final review of WO-353 was refused a write into the scratchpad that the host printed for its session."},
  "reopenWhen": "A Claude Code session's write into the scratchpad that its host prints passes the outside-write hook."
}
```

## WO-353-D017 — The handoff, the verification and 14 decisions of this order depart from their forms

```json
{
  "id": "WO-353-D017",
  "date": "2026-12-19",
  "dispatch": "resume: final review",
  "kind": "finding",
  "decision": "FINAL-001 boards that this order's handoff, verification and decisions D001 to D015 were written outside the forms of product 15, and rewrites none of them.",
  "because": "A record is never rewritten, no criterion of this order names a form, and WO-356 is filed to render these documents from their records.",
  "evidence": [
    "docs/evidence/WO-353/README.md opens with # WO-353 implementation handoff and holds the parts Checks and limits and Review, where the handoff form has 8 parts from its first line to Process cost.",
    "docs/verifications/WO-353/VER-001.md opens with # WO-353 verification VER-001, holds 11 level-two parts where the form has 8, and a search for I before a verb finds 25 lines.",
    "Of D001 to D015, 14 headings hold no short decision, 12 decision texts exceed 200 characters (D003 holds 454) and 2 entries hold prose beside their JSON.",
    "grep -rl what-each-document-says .claude/skills names no file: no emitted role text names the page, and the reviewer's text reaches it through product 08."
  ],
  "rejected": [
    {"option": "Rewrite the three records in their forms", "reason": "A filed handoff, verification and decision are dated records, and VER-001 judged the tree that holds them."},
    {"option": "Return the order on it", "reason": "No ground of product 14 §3 covers a record's form, and each of the 8 criteria is met."}
  ],
  "followup": "Until WO-356 renders them, the executor's and the verifier's role texts name product 15 as the form of a handoff, a verification and a decision.",
  "reopenWhen": "WO-356 is withdrawn or closes without rendering these documents, or the next order's handoff again leaves out a part of its form."
}
```
