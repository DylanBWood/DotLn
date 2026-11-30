# WO-298 decisions

## WO-298-D001

```json
{
  "id": "WO-298-D001",
  "date": "2026-11-29",
  "dispatch": "resume: next; release prepare",
  "decision": "Assign application target v1.5.0, the next minor above the observed release baseline v1.4.1, to the heading and the README version claim.",
  "evidence": [
    "release baseline v1.4.1 (ancestral local release tags, excluding annotated starter refresh tags)",
    "minor classification declared in docs/work-orders/WO-298-a-reviewed-branch-that-was-never-pushed-is-named-and-an-instances-publish-is-not-refused-over-a-sign-off.md"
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

## WO-298-D002

```json
{
  "id": "WO-298-D002",
  "date": "2026-11-29",
  "dispatch": "resume: next, execution plan step 1",
  "decision": "Project awaiting-publish from the shared closed-order route. In a clone with origin, the launchpad needs both a successful tracking-ref read showing absence and a negative ancestry result for the local branch tip against origin/main. A registered target whose base does not hold the change uses its order publication store's PullRequestOpened events. Read existing stores with WorkerStore and the kernel decoder, loaded only when there is a store to read. A known absence on either branch contributes its own account.",
  "evidence": [
    "`scripts/lib/drive-route.mjs`: `routeFacts` supplies observations to `routeOrder` for both status and drive.",
    "`scripts/lib/target-publish.mjs`: the worktree form writes its PullRequestOpened event in the order's WorkerStore in main. `scripts/worktree.mjs` pushes the launchpad branch to origin.",
    "`scripts/test-drive.mjs`: the six cases and the bounded controls below. The prior ancestry/close fixture already places the launchpad branch in origin/main, and the retained-close tests without a branch have no local tip to compare. No existing fixture needs an additional push. The two no-origin assertions in scripts/test-resume.sh retain their baseline inputs."
  ],
  "rejected": [
    {
      "option": "Always tell the operator to merge",
      "reason": "The two missing-publication controls reach that instruction before either reviewed branch can be merged."
    },
    {
      "option": "Look for the target branch's tracking ref",
      "reason": "The target publish uses a separate lane. The target's clone receives no tracking ref from that publish."
    },
    {
      "option": "Fetch publication status from the forge",
      "reason": "A local status read can use the evidence already written by the two publish forms."
    },
    {
      "option": "Treat a failed read as missing",
      "reason": "Failed or incomplete ref, ancestry and target-patch reads do not establish absence. An undecodable log preserves the previous route for its branch."
    }
  ],
  "reopenWhen": "An attended case reports a publish despite a record from the kit, or needs more than the two states this order defines, including a partial clone, draft, older log event, request-file publish or push from another clone."
}
```

## WO-298-D003

```json
{
  "id": "WO-298-D003",
  "date": "2026-11-29",
  "dispatch": "resume: next, execution plan step 3",
  "decision": "Make contribution-signoff a settable record stop at the launchpad publish call site before gh preflight. Core defaults to refuse and an exported instance defaults to advise. Advise with a declared author prints the existing commit checks and one advisory on failure. An undeclared author roster gets one advisory without per-commit judgments. Off skips the check. Keep the shared commit sign-off predicate for its other callers.",
  "evidence": [
    "`scripts/lib/contributions.mjs` retains contributionSignoffRules and adds the publish judgment. The rule and stop class are exercised by scripts/test-worktree.sh and scripts/test-configuration-root.mjs.",
    "All four bounded sign-off controls on base c7f130ba9c reached FAIL contribution-signoff and missed their expected stop text or gh boundary. On the candidate the four cases pass with no branch written to the fixture origin.",
    "The original signed outside author and operator-exempt commit cases still exercise the same predicate in the worktree suite."
  ],
  "rejected": [
    {
      "option": "Change which commits pass the contributor rule",
      "reason": "The desired change is the instance owner's ability to choose what publication does with the judgment."
    },
    {
      "option": "Add a hard exemption for every exported instance",
      "reason": "The documented owner setting must allow refuse, advise and off on every root."
    }
  ],
  "reopenWhen": "An instance still reports a hard refusal from the sign-off judgment at advise, or a core or instance explicitly set to refuse publishes an unsigned outside commit."
}
```

## WO-298-D004

```json
{
  "id": "WO-298-D004",
  "date": "2026-11-29",
  "dispatch": "resume: next, execution plan controls",
  "decision": "Run the prescribed failing controls before changing the corresponding behavior. Keep isolated named regressions for routing, emitted role text, and feature levels. In the shell fixture, each configuration uses a matching synthetic reviewer identity and the four publish cases share the same setup in the complete gate.",
  "evidence": [
    "The bounded test names, base failures and candidate accounts are recorded below. The fixture remote is local, and the sign-off oracle is the missing-gh preflight before any push.",
    "An initial target fixture was rejected by commit subject and event envelope validation. The controls use a conventional fix subject, a numeric occurredAt and the production store writer. The configuration probe explicitly binds the temporary launchpad because running features.mjs from a different cwd still resolves the tool's checkout without an override.",
    "The four isolated sign-off negatives used 0 h 8 min in total under the wrapper. The grouped candidate check exercised the same four configurations in 0 h 2 min with one fixture setup. These timings span different product results."
  ],
  "rejected": [
    {
      "option": "Update the base expectations to accept the old route",
      "reason": "That would remove the regression evidence for the two missing-publication outputs."
    },
    {
      "option": "Exercise real publication or supply gh",
      "reason": "The fixture already observes the actual publish's decision before remote mutation."
    }
  ],
  "reopenWhen": "A test passes on the baseline for a control designated to fail, or a candidate case stops before it observes the publication decision."
}
```

## WO-298-D005

```json
{
  "id": "WO-298-D005",
  "date": "2026-11-29",
  "dispatch": "resume: next, execution plan steps 2 and 4",
  "decision": "Install the reviewer rule for a declined publish and add awaiting-publish to the router's stop list. Keep the reviewer rule whole and board the overrun under product 07's cold-start ceiling rule.",
  "evidence": [
    "`wc -c` on CLAUDE.md and both installed skill roots. Reviewer skill 37,367 to 37,563 bytes plus the 7,943-byte floor, giving 45,310 to 45,506 bytes. The effective ceiling of 45,385 leaves a 121-byte overrun.",
    "The router skill is 11,693 to 11,711 bytes plus the same floor, giving 19,636 to 19,654 bytes. Both emitted host copies agree.",
    "The bounded emitted-role cases show that both phrases are missing on the base and present in the candidate. The harness emitter reported 37 generated surfaces."
  ],
  "rejected": [
    {
      "option": "Cut reviewed instructions or raise the ceiling",
      "reason": "The standing rule retains the guidance and directs any optimization to a follow-up with equivalent usefulness."
    }
  ],
  "followup": "Optimize the installed final-review cold start with equivalent usefulness and the same duties. Preserve the declined-publish rule and measure CLAUDE.md plus both reviewer skill copies against their effective 45,385-byte ceiling. WO-298 increased the total to 45,506 bytes.",
  "reopenWhen": "A reviewed reduction preserves the declined-publish behavior and the final-review duties, and the measured installed root fits the effective ceiling."
}
```

The cold-start optimization is tracked as [FUP-8e6b297706605609](../../planning/followups.json).

## WO-298-D006

```json
{
  "id": "WO-298-D006",
  "date": "2026-11-29",
  "dispatch": "resume: next, classified release preparation",
  "decision": "Version the skeleton component at 0.95.0 for the additive stop and installed behavior. Update the console's existing exact dependency pin and both lockfile entries. The release preparation command assigned application release v1.5.0 from v1.4.1.",
  "evidence": [
    "`node scripts/release.mjs prepare --local` assigned WO-298 v1.5.0 and recorded the baseline in WO-298-D001.",
    "`packages/skeleton/src/stops.mjs` adds one owner setting and the contributor loadout changes installed procedure. The console source keeps its current behavior through the exact dependency pin."
  ],
  "rejected": [
    {
      "option": "Bump consumers or unrelated components",
      "reason": "The console only follows the changed skeleton version. No separate change to another component's source or interface is needed."
    }
  ],
  "reopenWhen": "A change in the prepared source introduces a new compatibility impact or changes the component set."
}
```

## Baseline controls and candidate accounts

The bounded cases used `node scripts/harness.mjs bounded -- node --test --test-name-pattern` with the case's name and suite file. The sign-off tests used the existing worktree fixture with one level selected and its reviewed identity recorded before publication. The two features controls were repeated with the baseline's exact `stops.mjs` loaded into the same root fixtures and both produced the missing-row diagnostic.

| Case | Baseline observation | Candidate observation |
| --- | --- | --- |
| Launchpad branch absent | `awaiting-merge` instead of `awaiting-publish` | `awaiting-publish`, launchpad branch and publish command below |
| Target log absent | `awaiting-merge` instead of `awaiting-publish` | `awaiting-publish`, target branch and publish command below |
| Target opened | `awaiting-merge` | `awaiting-merge` |
| Main has no origin | `awaiting-merge` | `awaiting-merge` |
| Launchpad tip in origin/main, with no events | `awaiting-merge` | `awaiting-merge` |
| Target committed change in the base | `awaiting-merge` | `awaiting-merge` |
| Emitted reviewer root | `.claude/skills/dotln-reviewer/SKILL.md must hold A publish that a stop or the host declines is not tried again` | Both installed host roots hold the rule |
| Emitted router root | `.claude/skills/dotln-router/SKILL.md must hold awaiting-publish` | Both installed host roots list the stop |
| Sign-off at refuse | `FAIL contribution-signoff` for the outside commit, without `This is stop contribution-signoff` | Failing commit reported and named stop refuses before gh |
| Sign-off at advise, author declared | `FAIL contribution-signoff`, without `gh is required before any remote mutation` or the advisory | Per-commit judgment, one named advisory and the missing-gh preflight |
| Sign-off at advise, no author declared | `FAIL contribution-signoff` for the unsigned commits, without the no-author advisory or the gh preflight | One `names no author of its own` advisory and the missing-gh preflight |
| Sign-off at off | `FAIL contribution-signoff`, without the gh preflight | Missing-gh preflight with no sign-off message |
| Features list, core | `the features list has no contribution-signoff row` | The `record` row reads `refuse` |
| Features list, exported instance | `the features list has no contribution-signoff row` | The `record` row reads `advise` |

The planted unconditional publication stop changed each of the four merge controls to `awaiting-publish` and each failed with expected `awaiting-merge`. Removing the merged-target guard also changed the last route case to `awaiting-publish` and failed its merge assertion.

The current launchpad-only and target-only publication accounts are:

```text
Launchpad branch wo-999 has no record in this clone. In the launchpad checkout, supply the reviewed values and run:
  npm run worktree -- publish WO-999 --title "<title>" --body-file <contained-reviewed-body-path>
Target branch wo-999 has no record in this clone. In the launchpad checkout, supply the reviewed values and run:
  npm run worktree -- publish WO-999 --target-worktree --branch <type>/<slug> --title "<title>" --body-file <contained-reviewed-body-path>
```

The four remaining cases carry the same account: “The operator merges the reviewed pull request(s), then types the same drive phrase again.”

## Read before upgrading

A drive now names a reviewed branch that has no publication record in this clone and gives its publish command. In an exported instance, contributor sign-off advises by default and publication continues. To require matching author sign-offs at publish, set `"stops": { "contribution-signoff": "refuse" }` in `dotln.config.json`.

## WO-298-D007

```json
{
  "id": "WO-298-D007",
  "date": "2026-11-29",
  "dispatch": "resume: next, paired review round 1",
  "decision": "Judge the union of the four independent reports on the same tree. Repair supported publication and compatibility findings, including the reader and fixture contracts. Record the other three findings.",
  "evidence": [
    "The default Codex kit worker reports all name 7a618ed83dfd00d50b0c809d155874cc3184c994 against c7f130ba9c. Counts: criteria 4, design 6, consistency 7, combined 5. Effective worker effort and model readback were unavailable.",
    "The native review launch was refused with worker entry belongs to another native session. Two other native launches were stopped before their reports. The four kit review launches supplied the adjudicated reports.",
    "Bounded Git comparison with a local origin: normal and single-branch clones both pushed; the normal clone recorded a local tracking ref and the single-branch clone did not. Adding an invocation-scoped branch refspec produced the local tracking ref with no change to the saved mapping."
  ],
  "rejected": [
    {
      "option": "Rely on a fresh review dispatch after the pass",
      "reason": "Canonical phase is closed, and the new route exists to hand off publication at that phase."
    },
    {
      "option": "Persist a wider fetch mapping in the clone",
      "reason": "The push can carry an exact invocation-scoped mapping for the branch it already publishes."
    },
    {
      "option": "Copy active-order evidence into the kit or alter its permission rules",
      "reason": "Exported guides use pinned upstream pointers for core evidence, and the prior spelling issue is already filed for a bounded follow-up."
    }
  ],
  "roundFindings": [
    {
      "id": "R1-01",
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
      "id": "R1-02",
      "finders": [
        "criteria",
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "R1-03",
      "finders": [
        "design",
        "combined"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "R1-04",
      "finders": [
        "criteria",
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-05",
      "finders": [
        "criteria"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "R1-06",
      "finders": [
        "design",
        "consistency",
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-07",
      "finders": [
        "combined"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-08",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "R1-09",
      "finders": [
        "design"
      ],
      "class": "improvement",
      "disposition": "recorded"
    },
    {
      "id": "R1-10",
      "finders": [
        "consistency"
      ],
      "class": "criterion",
      "disposition": "fixed"
    },
    {
      "id": "R1-11",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-12",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "fixed"
    },
    {
      "id": "R1-13",
      "finders": [
        "consistency"
      ],
      "class": "lesser",
      "disposition": "recorded"
    }
  ],
  "reopenWhen": "A recheck disproves a repair or shows another supported criterion failure or regression in the reviewed change."
}
```

| Finding | Writer, judgment and cost |
| --- | --- |
| R1-01 | The phase and native stream writers can file a passing review and then record a denied publish. This admits a wrong next step. Preserve the settled stop and denial detail in their existing fields, and test the next status read. |
| R1-02 | The registry admits partial clones. A branch ahead of an unchanged activation base can prove absence with a local ref read. The blanket fallback refuses that valid judgment. |
| R1-03 | A missing target base or a patch comparison past its byte limit is an unknown read. Treating it as absent admits a wrong publish instruction. Keep the existing merge route when that target is the only evidence. |
| R1-04 | The target publisher can create an empty store before its preflight refuses. Add that case to distinguish a healthy reader from the safe fallback. |
| R1-05 | A single-branch clone's normal push can open a reviewed branch while omitting its local tracking ref. A bounded local probe reproduced the wrong route input. A push-scoped ref mapping supplies the record without editing the saved fetch mapping. |
| R1-06 | The guide and generated operator page direct readers to the earlier stop list. Update their current re-entry guidance for the new attended publication step. |
| R1-07 | The start writer advertises mandatory sign-off even when a fresh instance advises. Make the missing-author notice describe the effective publish level and keep the core message. |
| R1-08 | The current path, store reader and decoder agree with the publication writer. Extracting a shared store builder would change additional runtime imports, and the findings identify no current wrong input or result. |
| R1-09 | The apparent config snapshot race requires another writer to edit the reviewed worktree during publication. No supported writer was identified. Keep the existing centralized stop and configuration readers. |
| R1-10 | The harness fixture imports WorkerStore from the compiled runtime. Add its source file to the registered suite inputs so the declarations preflight recognizes the dependency. |
| R1-11 | The export intentionally leaves core evidence upstream and lists a pinned pointer. Make that citation path explicit to kit readers and give the synthetic export source a pinned decision destination to exercise it without reading this order's evidence during a product gate. |
| R1-12 | Release preparation needs the skeleton and console pin edits. Record the difference between raw registered bytes and the behavior projection that keeps the feedback edition current. |
| R1-13 | The reviewer and Claude allow-list use different spellings. The earlier order records the issue as FUP-f6686358b769fef3. This order specifies the attended command and changes no publication permission rules. |

## WO-298-D008

```json
{
  "id": "WO-298-D008",
  "date": "2026-11-29",
  "dispatch": "resume: next, paired review repairs",
  "decision": "Retain the existing feedback edition after the release label edits, and keep core decision citations navigable through the export's pinned upstream pointers. The publication and startup repairs preserve the existing writer and permission boundaries.",
  "evidence": [
    "FEEDBACK_SOURCE_PATHS names package-lock.json and packages/skeleton/package.json. The required component release labels change those files, including the console's skeleton pin. The consistency report traced both to equal normalized feedback behavior projections.",
    "`node scripts/feedback-evidence.mjs --check` passed. It carried WO-284/feedback-002 through the selected WO-287/feedback-001 edition, attributed the change to component release labels, and verified ten passing regressions and ten removal failures.",
    "The bounded driver case retained awaiting-publish after a host denial and read the same stop back through status. The target check read an empty store, a partial target still at its base, and an unavailable base. Target startup and the export fixture's pinned decision citation passed their focused checks.",
    "The declarations checker passed with WorkerStore's source registered for harness-fixtures. The narrowed-refspec probe showed that the invocation-scoped mapping records the pushed commit."
  ],
  "rejected": [
    {
      "option": "Remint the live feedback episode only for release labels",
      "reason": "The existing edition's validator recognizes the normalized behavioral projection."
    },
    {
      "option": "Ship the core decision as kit contents",
      "reason": "The kit's upstream pointers keep the public citation bound to the source revision and leave evidence owned by core."
    },
    {
      "option": "Resolve the earlier publication-spelling follow-up in this order",
      "reason": "The retained FUP-f6686358b769fef3 concerns the role and allow-list contract. The repair preserves the specified attended command and prevents a closed phase from being dispatched again."
    }
  ],
  "reopenWhen": "The feedback checker finds a behavioral source change, the export pointer no longer resolves at the pinned source, or the next planning session takes up the existing publication-spelling follow-up."
}
```

## WO-298-D009

```json
{
  "id": "WO-298-D009",
  "date": "2026-11-29",
  "dispatch": "resume: next, review round 2",
  "decision": "Admit six distinct recheck findings with a direct criterion, supported reader or existing-suite consequence. Preserve the diagnosed fallback states and repair the remaining inputs before the final delta review.",
  "evidence": [
    "The four rechecks name f8dc51e0ecff70bf5ba3d59b119d5e4866ffb35d. New findings: criteria 2, design 1, consistency 2, combined 2. The retained final-review refusal appeared in both the consistency and combined reports.",
    "The partial-clone writer can advance the target base on unrelated paths. A bounded file-history comparison found the disjoint base and also retained a reviewed path in the history after its squash was reverted. Use bounded, offline tree and commit reads and preserve the inconclusive result when paths overlap or any read fails.",
    "The closed-order status reader can run in the default human form. It needs the same live publication instruction as JSON without adding a live route to the generated control page.",
    "The base drive writer can keep a refusal at the post-pass event count. An attended commit changes Git without an event. When Git now proves publication is missing, give that stop precedence over the retained refusal and retain the diagnostic on its original attempt.",
    "The target record binding can describe a passing review of an unchanged target. The close's empty-branch rule does not establish a publishable target change. Require the branch to have left its recorded base before directing target publication.",
    "The kit export writer carries the guides and excludes core evidence. Give the marked new citations a clickable destination on the export's existing upstream pointer page while preserving the pinned core link when reading the source guide.",
    "The launchpad-planning fixture reads first-start output from a fresh exported instance with no author roster. Its old hard-refusal instruction must be replaced by a named advisory and the existing startup assertions."
  ],
  "rejected": [
    {
      "option": "Compare only the tip's net changed paths",
      "reason": "A landed change followed by a revert would disappear from the net diff but remains relevant to the existing history-based merge judgment."
    },
    {
      "option": "Clear the drive's retained refusal record by amending past bytes",
      "reason": "Status can prefer its current Git evidence while keeping the original attempt for diagnosis."
    },
    {
      "option": "Rewrite every historical reference on export",
      "reason": "The new marked citations can use the existing pointer page without changing unmarked carried links."
    }
  ],
  "reopenWhen": "The final independent delta review or the selected complete and document gates find a failure on a supported writer input."
}
```

## WO-298-D010

```json
{
  "id": "WO-298-D010",
  "date": "2026-11-29",
  "dispatch": "resume: next, second-round repairs",
  "decision": "Use bounded rev-list and diff-tree reads for the partial-target path comparison. Use parsed Link nodes marked Core evidence to route the three new exported citations to the existing Upstream pointers section. Update the first-export sign-off fixture from the actual startup behavior.",
  "evidence": [
    "The structural inventory flagged the initial git-log form and lazy-fetch switch. The final comparison uses Git's path-only diff-tree form with NUL separators and per-parent merge diffs, plus existing rev-list. GIT_ALLOW_PROTOCOL restricts the local target observations to zero transport protocols.",
    "The minimum Git 2.31 manuals support the comparison and fixture commands. The command inventory generator added only revert and revert --no-edit, both from the synthetic reverted-squash case.",
    "Bounded cases passed for ordinary status, retained historical refusal, an unchanged target, an empty store, an unchanged or disjoint partial base, an overlapping or reverted squash, an unavailable base, and the existing target merge behavior.",
    "The bounded export fixture checked all three clickable hrefs, the shipped anchor, both original decision headings at the fixture's pinned commit, and the absence of the core decision file from the export. The original core guides continue to link to their own decision record.",
    "The first-export planning fixture's former mandatory DCO wording came from worktree start. Its replacement asserts one missing-author message and the named advise level, then checks that the order starts in its worktree."
  ],
  "rejected": [
    {
      "option": "Treat a local path comparison error as a disjoint base",
      "reason": "Publication needs conclusive negative evidence. The existing merge route remains available when a read fails."
    },
    {
      "option": "Use a forge URL assembled from the active branch",
      "reason": "The shipped pointer is clickable in an offline export and names the immutable core revision that carries the decision."
    }
  ],
  "reopenWhen": "The final delta review or a selected check demonstrates a supported case that reaches the wrong route, citation or fixture verdict."
}
```

The recorded forms use the [Git 2.31 diff-tree manual](https://git-scm.com/docs/git-diff-tree/2.31.0), [the Git 2.31 environment reference](https://git-scm.com/docs/git/2.31.0) and [the Git 2.31 revert manual](https://raw.githubusercontent.com/git/git/v2.31.0/Documentation/git-revert.txt).

## WO-298-D011

```json
{
  "id": "WO-298-D011",
  "date": "2026-11-29",
  "dispatch": "resume: next, final review-ladder delta",
  "decision": "Repair both final-round criterion 1 failures and retain the note about reference-style export links for a documented use. Keep the refusal in its attempt history and judge publication against the passing review's bound subject.",
  "evidence": [
    "The combined review judged tree 19817ed6decc8074cc9a612acc4f5e9968127066 against round two's f8dc51e0ecff70bf5ba3d59b119d5e4866ffb35d, with two blocking findings and one note. Its own test stopped before execution when the host's temporary-directory lookup failed.",
    "The attended recovery fixture reproduced an open failure: a successful push left the status reader showing the old final-review refusal. The repair uses the committed pass on the order branch to retire only the matching completed review's refusal. After repair, the fixture observes awaiting-publish after the commit, awaiting-merge after the push, and the unchanged historical record.",
    "The default target-records writer reproduced an open failure: its records-only commit made a review whose bound subject equaled the activation base appear publishable. The reader now checks the pass's target subject against its bound base, as the publisher does. The real records writer fixture and canonical status both return awaiting-merge after the launchpad push.",
    "A first repair imported the shared refusal rendering through the diagnostics module. The target startup fixture failed before activation because diagnostics needs the built command parser. Keep the one renderer in the route module, which status can load before a build. The focused denial, absent target log and merged target cases then passed as well.",
    "The three exported citations in this change are inline links and the export fixture checks their shipped destinations. The reference-style boundary is prospective: no current carried guide uses a marked reference definition. The final product gate will judge the repairs, with the post-review source and test edits counted in the handoff."
  ],
  "rejected": [
    {
      "option": "Leave the reviewed delta as written",
      "reason": "The bounded fixtures reproduced both wrong routes through the kit's ordinary writers."
    },
    {
      "option": "Drop all retained refusals whenever a branch was pushed",
      "reason": "The matching completed attempt and its committed pass identify the stale review refusal while preserving a current refusal of another phase."
    },
    {
      "option": "Treat the records commit as the reviewed subject",
      "reason": "The publisher checks the bound reviewed commit independently of any later records commit."
    }
  ],
  "followup": "If a carried guide needs a reference-style Core evidence citation, support its marked Markdown definition alongside inline links and verify the shipped href and retained upstream pointer in the export fixture.",
  "reopenWhen": "A carried guide needs a reference-style evidence citation, or a supported invocation reproduces either of the repaired route failures."
}
```

Reference-style citations are tracked as [FUP-135483d7dfc48aac](../../planning/followups.json).

## WO-298-D012

```json
{
  "id": "WO-298-D012",
  "date": "2026-11-29",
  "dispatch": "resume: next, complete-run recovery",
  "decision": "Repeat the complete review run with keep-going after the fresh-export planning fixture passed against the worktree's populated npm cache.",
  "evidence": [
    "The first complete review row ended at 2026-11-29T21:14:33.397Z after 0 h 44 min. At code identity 686486f45a62cc0c22149df1fbc82a8013028305d9d76a77d44fcb622cc2f43d, launchpad-planning failed at its offline npm ci with ENOTCACHED for the locked undici-types 8.9.0 archive. The other undispatched suites remained pending.",
    "The fixture inherits the launchpad worktree's native npm cache. A subsequent npm cache ls found the lockfile's undici-types archive there, along with the other resolved archives for this host's exported kit. The archive's population was observed through the cache listing and its producer is unknown.",
    "The bounded planning and release-close reads run in a fresh exported instance case then passed all four tests, including the unmodified offline installation and the startup advisory exercised by this order. The recovery required only the cache already present by that point."
  ],
  "rejected": [
    {
      "option": "Change the export fixture to install online",
      "reason": "The existing fixture checks that the exported lockfile installs offline, and that check passed once its locked archive was present."
    },
    {
      "option": "Carry the focused success as the handoff gate",
      "reason": "Only one fresh complete passing review row can cover the selected product and preflight checks."
    }
  ],
  "reopenWhen": "The next complete review run identifies a missing archive or another failing case."
}
```

## WO-298-D013

```json
{
  "id": "WO-298-D013",
  "date": "2026-11-29",
  "dispatch": "resume: next, complete-run recovery",
  "decision": "Append the new publication route after existing plain-status diagnostics. The interrupted target-records recovery stays immediately after the control projection when it is owed.",
  "evidence": [
    "The second complete review row ended at 2026-11-29T21:40:13.028Z after 0 h 18 min. It covered 44 passing suites and named one failure at the same code identity as the first run: target-worktree:file:test-target-worktree-publish.mjs, in the case target records resume interrupted commits and removals with literal document roots.",
    "That case's real records receipt and plain resume status reproduced the failure under the bounded runner. The fixture expected Local recovery directly after the projection and received Route for WO-999: awaiting-publish first.",
    "After moving the new status text behind the existing diagnostics in scripts/resume.mjs, the interrupted-recovery case and reviewed publication: target log absent both passed under the bounded runner. The change is after the independent ladder and is judged by the new complete run."
  ],
  "rejected": [
    {
      "option": "Change the existing recovery oracle to search anywhere in the output",
      "reason": "The recovery instruction names unfinished local work. Its position immediately after the projection puts that work before any publication command."
    }
  ],
  "reopenWhen": "Plain status places an outstanding local recovery behind publication or omits the publication handoff once the existing diagnostics have been rendered."
}
```

## WO-298-D014

```json
{
  "id": "WO-298-D014",
  "date": "2026-11-29",
  "dispatch": "resume: next, document-gate recovery",
  "decision": "Route readers from the First steps entry point through the standing merge section to its publication decision. Apply the dispatch field's control prefix to this order's new decision entries.",
  "evidence": [
    "The first document row ended at 2026-11-29T22:54:55.882Z. The docs-check suite identified thirteen failures: First steps directly named the decision record and twelve new dispatch fields lacked a control prefix.",
    "The document control table binds the whole First steps section as an entry point. Its publication guidance now links to the standing section on pull request merges. That section carries the same marked decision link, preserving the kit's two marked citations and the export pointer destination.",
    "The twelve new dispatch fields now name this phase's resume control prefix and the step each decision records. The change is limited to documents and their generated indexes, so the candidate needs a fresh document row."
  ],
  "rejected": [
    {
      "option": "Exempt the entry point or replace the original decision link with a generic pointer",
      "reason": "The standing section can keep a navigable source decision and the shipped upstream pointer while the entry point follows the existing reader rule."
    }
  ],
  "reopenWhen": "A document check again names a record in this entry point or the export ceases to carry the relocated link and its upstream pointer."
}
```

## WO-298-D015

```json
{
  "id": "WO-298-D015",
  "date": "2026-11-29",
  "dispatch": "resume: verify",
  "decision": "The verifier judges all five criteria met at code identity a6ac76a3aac25108835882048ed9d7cc4ffe2aecc388cf0c63e392ec1bc68e94 and leaves the implementation unchanged. It boards one defect of the route that the change neither made nor repairs: a released order whose last drive kept a refusal reads dispatch-refused.",
  "evidence": [
    "docs/verifications/WO-298/VER-001.md: the criterion judgments, the probes, the findings and the limits.",
    "docs/evidence/WO-298/verifier-001/results.md: the six rows of criterion 1 on the candidate, against the base's route module and under the two planted faults; the launchpad, target and refusal variations; the sign-off judgment in ten roots; the gate rows at the current code identity.",
    "The same file, This repository's own orders: of 229 orders read, WO-297 alone reads dispatch-refused. It is released as v1.4.1, and its drive record keeps the refusal of a completed final review stamped at the order's current event count. The base's route module returns the same stop for it.",
    "scripts/lib/drive-route.mjs: routeOrder returns a retained refusal before it reads the release, and routeFacts returns at the release before the lines that retire a completed review's refusal."
  ],
  "rejected": [
    {
      "option": "Fail the verification on the released order's stop",
      "reason": "No criterion states it, and main returns the same stop for the same order, so it is no regression of this change."
    },
    {
      "option": "Run the complete product gate again",
      "reason": "The passing complete review row stands at the current code identity. A verifier's probes run alone under the bounded runner."
    }
  ],
  "followup": "A closed order that is released reads released whatever refusal its last drive kept. Reproduction: this repository's WO-297 (docs/evidence/WO-298/verifier-001/results.md). Hold the rule with a case in scripts/test-drive.mjs whose drive record keeps a refusal stamped at the current event count on a released order.",
  "reopenWhen": "The code identity changes before final review, or a supported input shows an unmet criterion or a regression against main."
}
```

## WO-298-D016

```json
{
  "id": "WO-298-D016",
  "date": "2026-11-29",
  "dispatch": "resume: verify",
  "decision": "Board the reach of the export's Core evidence marker. The export rewrites a carried guide's link to the upstream pointers only where the link carries that title, and the change gives the title to its three new links alone.",
  "evidence": [
    "scripts/launchpad.mjs, kitDocumentBytes: the two rewrites are the harness-security link and an inline link titled Core evidence. This is a reading of the source; no export was run for it.",
    "A count of inline links whose target begins evidence/WO- or ../evidence/WO-: docs/KIT.md holds 103, two of them titled; docs/product/07-execution-guide.md holds 274, one of them titled. The base holds 101 and 273, none titled.",
    "docs/KIT.md, the kit's contents: the sentence says core evidence links in carried guides open the upstream pointers section in an export, which holds for the titled three.",
    "scripts/test-launchpad-export.mjs: the case counts two rewritten links in the kit guide and one in product 07, and asserts nothing of the untitled ones."
  ],
  "rejected": [
    {
      "option": "Treat the untitled links as a failed criterion",
      "reason": "No criterion names the export, and an export carries the untitled links as main's did."
    }
  ],
  "followup": "Give every carried link into core evidence one treatment in an export: title them all, rewrite by target path, or retire the title; then the kit guide's sentence holds of every such link. The reference-style form of WO-298-D011's follow-up belongs to the same choice.",
  "reopenWhen": "A reader of an exported guide reports an evidence link that leads nowhere, or planning takes up WO-298-D011's follow-up."
}
```

## WO-298-D017

```json
{
  "id": "WO-298-D017",
  "date": "2026-11-30",
  "dispatch": "resume: final review; the operator's message in this session asking for a note on why the drive stopped before verification",
  "decision": "Record why the drive of this order ended after its executor phase and launched no verifier. The executor's attempt completed and the order stood at ready-to-verify. The driver then refused its own next launch with harness drift on the reviewer's emitted root. The roots were current. The one driver process had loaded the worktree's harness module and compiled role loadout when it launched the executor, the executor changed the reviewer's and the router's rules and emitted them, and the driver's check before the verifier's launch compared the new roots with the loadout from before that change. The verification and this final review were run attended in the order's worktree. Board the defect, which main holds and this order did not make.",
  "evidence": [
    "The operator's message in ignored intake, paraphrased here: SHA-256 a5bf6581d998d8a513020e1b5e649a58bd4db2dd92cda09c0f7ddc360e30703e (add a note saying why the drive failed and did not go on to verification)",
    "node scripts/drive.mjs why WO-298: the last drive stopped at dispatch-refused with one attempt on codex; stop: harness drift: .agents/skills/dotln-reviewer/SKILL.md; attempt 1, resume: next as executor, started 2026-11-29 18:37 UTC, ran 4 h 26 min, exited 0, recorded the phase's completion with the order at ready-to-verify",
    "The drive's record in the main checkout: refused null, and a stop of dispatch-refused whose next step is the drift line, the shape runDriveUnlocked in scripts/lib/drive-session.mjs writes when a launch throws",
    "scripts/lib/drive-session.mjs, phaseDefinition: each launch imports scripts/lib/harness.mjs from the order's worktree by the same URL and calls checkHarness; that module imports the compiled loadout packages/skeleton/dist/src/loadouts/contributor.js. This diff does not touch phaseDefinition",
    "File times, UTC on 2026-11-29: the driver started at 18:37:43; packages/skeleton/src/loadouts/contributor.ts was last written at 18:57:09 and both dotln-reviewer roots at 19:01:41; the executor's document gate passed on those roots at 23:01:25; the attempt ended at 23:03:58",
    "docs/evidence/WO-298/final-001/drift-probe.mjs, run under the bounded runner: a second import of one URL after the file is rewritten returns the first module; the base checkout's harness module reads the candidate's emitted files as harness drift: .agents/skills/dotln-reviewer/SKILL.md, the drive's own line; the candidate's module reads them as current, 37 generated surfaces",
    "docs/evidence/WO-298/final-001/results.md holds the account, the times and the probe's output. The driver process was not observed at its check: the cause is an inference from its record, the source, the file times and the probe",
    "A search of every order's decisions and of docs/planning/followups.json for the drift line beside a module cache or the driver process found no earlier record of this cause; reports and planning passes were not searched"
  ],
  "rejected": [
    {
      "option": "Repair the driver's check in this review",
      "reason": "It is behavioral code outside the order's criteria. A reviewer does not write a behavioral fix and certify it, and the change would owe a new complete run and a verification."
    },
    {
      "option": "Lay the stop to the executor's emit or to the reviewer root's 121 bytes over its ceiling",
      "reason": "The document gate passed on the same emitted bytes two minutes before the driver's check and a fresh process's check passes on them now. The check that threw compares each emitted file's bytes with the loadout's and reads no ceiling."
    }
  ],
  "followup": "A drive whose phase changes an emitted harness surface launches its next phase. In scripts/lib/drive-session.mjs, phaseDefinition judges the order's worktree with the harness module and compiled loadout the driver process loaded at its first launch, and builds the next phase's definition from the same loaded program. Judge the worktree and build the definition from what the worktree holds at each launch, for example in a fresh process. Hold it with a case in scripts/test-drive.mjs in which a phase changes a role's rule and emits before the next launch. Reproduction: docs/evidence/WO-298/final-001/drift-probe.mjs with its output in results.md beside it. Until then the drive's own next step stands: typing the same drive phrase starts a new driver process, which by this cause loads the current loadout; that was not run here.",
  "reopenWhen": "Planning takes up the follow-up, or a drive stops with harness drift after a phase that emitted nothing."
}
```

The driver's stale loadout is tracked as [FUP-36cba50d2b4a74dd](../../planning/followups.json).

## WO-298-D018

```json
{
  "id": "WO-298-D018",
  "date": "2026-11-30",
  "dispatch": "resume: final review",
  "decision": "Pass the final review at code identity a6ac76a3aac25108835882048ed9d7cc4ffe2aecc388cf0c63e392ec1bc68e94 on base c7f130ba9cd7, which is the base VER-001 judged and the integrated one: integration took in nothing. Repair two passages of the kit guide in review, as document edits that leave the code identity as it was. Publish in the spelling the emitted allow list names.",
  "evidence": [
    "npm run worktree -- integrate WO-298: Integration took in nothing: the worktree is not behind main. Owed by the order: npm run test:docs; the passing complete review row of 2026-11-29T22:49:50.939Z stands at the current code identity",
    "docs/evidence/WO-298/final-001/results.md: the cases of criteria 1 to 4 run alone under the bounded runner, the features row and the emitted roots",
    "docs/KIT.md, When a routed run stops: the section opens again with what a routed run stops for, and the step sentence that docs/OPERATOR.md is generated from says again that a drive stops for the operator's merge. The base held both statements and the candidate had replaced them with the awaiting-publish stop alone, which VER-001 left to this review. node scripts/lib/operator-commands.mjs regenerated the page",
    "docs/KIT.md, what the kit holds: the sentence now says that a link titled Core evidence in a carried guide opens the upstream pointers in an export, which is what kitDocumentBytes in scripts/launchpad.mjs rewrites. The candidate's sentence read as true of every link into core evidence (VER-001 F2, WO-298-D016)",
    "packages/skeleton/src/gate-evidence.mjs, gateCodeIdentity: paths under docs/, .claude/ and .agents/ and root Markdown are outside the identity, so these edits owe the document gate and no complete run. The identity read the same before and after them",
    ".claude/settings.json, permissions.allow: Bash(node scripts/worktree.mjs publish *). package.json maps worktree to node scripts/worktree.mjs. WO-297-D012 records the host's two denials of the npm spelling and the direct form's publish on 2026-11-29",
    "docs/planning/followups.json: FUP-f6686358b769fef3, WO-297-D012's follow-up on one spelling for the publish and on what a session does after a denial, has no disposition. This order installs the declined-publish sentence its criterion 2 fixes byte for byte and changes neither the spelling in the reviewer's root nor the allow list (WO-298-D007, R1-13)"
  ],
  "rejected": [
    {
      "option": "Return the order to repair for the two passages",
      "reason": "A reader can follow each as the candidate had it. What they lost was one framing sentence and one qualifier, inside the order's write-back surfaces and outside the code identity."
    },
    {
      "option": "Run the publish in the npm spelling the reviewer's root names",
      "reason": "The host denied that spelling twice on 2026-11-29 and the direct form ran. The two are one command by package.json, and the allow list names the direct one."
    },
    {
      "option": "Fail the review on the conflict between the installed declined-publish sentence and WO-297-D012",
      "reason": "Criterion 2 requires the sentence as written, the conflict is outside the criteria and breaks no behavior main had, and the operator's correction sends it to planning."
    }
  ],
  "reopenWhen": "The code identity changes before the merge, the document gate refuses the candidate tree, or the host declines this review's publish."
}
```

## WO-298-D019

```json
{
  "id": "WO-298-D019",
  "date": "2026-11-30",
  "dispatch": "resume: final review",
  "decision": "Board the one state VER-001 named in which the route still tells an operator to merge what is not there: a pass recorded while nothing is committed on the order's branch. The branch's tip is then origin/main's, which the Design counts as published, so the route stops as awaiting-merge. The criteria are met as written and main reads the same, so it is no ground to return the order.",
  "evidence": [
    "docs/verifications/WO-298/VER-001.md, Implementation review, third proposal: the state, left there as a sentence of the report with no follow-up",
    "docs/evidence/WO-298/final-001/route-uncommitted-pass.mjs, run under the bounded runner on this order's own worktree before its pass, with a pass added in memory: unpublished null; awaiting-merge: The operator merges the reviewed pull request(s), then types the same drive phrase again. The branch stood at c7f130ba9cd7 with no commit of its own, and the clone held no tracking ref for it",
    "scripts/lib/drive-route.mjs, routeFacts: a branch enters the unpublished list only where its tip is no ancestor of origin/main",
    "The order's Objective says nothing tells the operator to merge what is not there; its Design counts a branch whose commits origin/main holds as published, and its criterion 1 has no row for a branch with no commit"
  ],
  "rejected": [
    {
      "option": "Fail criterion 1 on it",
      "reason": "No row of the criterion states it, the fifth row requires awaiting-merge for a tip that origin/main holds, and the base returns the same stop."
    },
    {
      "option": "Leave it as the verification report's sentence",
      "reason": "A defect met and not fixed is boarded with a named follow-up."
    }
  ],
  "followup": "A closed, unmerged order whose branch holds no commit of its own beyond origin/main, while its worktree holds the reviewed change uncommitted, is not told to merge. Decide what the route names there, for example the uncommitted reviewed state and the attended commit, and hold it with a case in scripts/test-drive.mjs beside the attended-commit case. Reproduction: docs/evidence/WO-298/final-001/route-uncommitted-pass.mjs.",
  "reopenWhen": "Planning takes up the follow-up, or an operator reports being told to merge an order whose reviewed change was never committed."
}
```

The uncommitted-pass route is tracked as [FUP-878890af04a710af](../../planning/followups.json).
