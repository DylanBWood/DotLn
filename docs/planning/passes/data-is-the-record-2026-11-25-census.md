# The census of what programs read, at `77b5fc11e`

A record of [the planning pass of 2026-11-25](data-is-the-record-2026-11-25.md).
The GPT-6.2 Astra seat of the room took this census in rounds 8 and 9, and
[how work runs](../../product/14-how-work-runs.md#1-what-programs-read) cites
it. It is pinned to the commit `77b5fc11e` and is not kept current: a path
and a line say where a reader stood at that commit.

**How to read it.** A row names one decision a program takes from text, so
the same parser can leave one path and stay on another. The round-8 census
counted 486 executable paths, 44 modules that import the Markdown link module
directly and 21 that import the order document's module. Those are counts of
readers and not of failures.

**The last column** says what becomes of the reader:

- **Filed** names the order of this pass that replaces it.
- **Not filed** names the draft that would replace it and the observation
  that files the draft. Each observation is a proposed trigger. None is a
  claim that the failure has occurred.
- **Kept** means the document, the protocol or the historical record is
  itself what is being checked, with what would reopen the question.

| The decision, and where it is read today | The record | Who writes it | Who checks it | What becomes of the reader |
| --- | --- | --- | --- | --- |
| Claude review transport · `packages/skeleton/src/worker-transport.ts:1461` | `ReviewResult` v2 | Worker on bound structured channel | Transport and review validator | Filed: WO-300. |
| Codex review transport · `packages/skeleton/src/worker-transport.ts:1500` | Same | Worker on bound final-output channel | Transport and review validator | Filed: WO-300. Remove stream substitution for this result. |
| In-session result selection · `scripts/lib/review-worker.mjs:2370` | Same, with prepared request | Bound session worker | Recorder | Filed: WO-300. Delete `readReturn` at release. |
| Reviewed tree selection · `scripts/lib/review-worker.mjs:2449` | Bound request identity | Helper at preparation | Recorder | Filed: WO-300. Delete `namedTree`. |
| Captured item disposition · `scripts/lib/review-worker.mjs:1305` | `items[]` | Worker | Review validator | Filed: WO-300. The nine-cell incident. |
| Coverage of captured items · `scripts/lib/review-worker.mjs:1567` | Assigned item IDs | Request preparer | Review validator | Filed: WO-300. Compare sets directly. |
| Consistency trace · `scripts/lib/review-worker.mjs:1265` | `tracedConsumers[]` | Consistency worker | Review validator | Filed: WO-300. |
| Batch result · `scripts/lib/review-worker.mjs:1096` | Validated batch records | Helper | Aggregate review validator | Filed: WO-300. Remove table alignment and merging. |
| Prior findings · `scripts/lib/review-worker.mjs:361` | Accepted result at its version | Original recorder | Prior-result decoder | Filed: WO-300. Retain filed v1 findings and IDs. |
| Adoption or retry · `packages/skeleton/src/worker-store.ts:467` | Request key and accepted result digest | Store under its host lock | Store and recorder | Filed: WO-300. Distinguish a conflicting retry. |
| Common failed-judgment count · `scripts/lib/control.mjs:519` | Accepted completion for this activation | Lifecycle command | Fold and drive | Filed: WO-293. |
| Second-failure repair handoff · `scripts/resume.mjs:2369` | Bound planner and refuter results | Two fresh workers | Amendment and handoff commands | Filed: WO-300 supplies `recut[]`, WO-319 uses it. |
| Executor handoff · `scripts/lib/handoff-ledger.mjs:302` | `PhaseResult` v1 | Executor | Handoff command | Filed: WO-301, including repair. |
| Verification completion · `scripts/lib/off-ramps.mjs:478` | `PhaseResult` v1 | Verifier | Verification command | Filed: WO-301. |
| Final-review completion · `scripts/lib/review-findings.mjs:196` | `PhaseResult` v1 | Reviewer | Final-review command | Filed: WO-301. |
| Drive finding · `scripts/lib/drive-route.mjs:331` | Event-bound result | Lifecycle command | Drive fact reader | Filed: WO-301. |
| Receipt cost · `scripts/lib/receipt-cost.mjs:116` | Cost or reason for unknown in accepted result | Dispatched role | Cost validator | Filed: WO-301. |
| Target phase evidence · `scripts/lib/target-worktrees.mjs:175` | Accepted result path and digest | Lifecycle command | Target copier and replay reader | Filed: WO-301. |
| Actual activation base · `scripts/resume.mjs:2129` | `WorkOrderActivated.resolvedBase` | Shared activation writer | Start and recovery | Not filed: draft WO-305. Files when the first order carried by `drive:` after WO-294 has reached its reviewed pull request, and the drive's account shows a separate start or handoff that cost the owner an act or a delivery window. Preserve the target’s `baseCommit`. |
| Self-order publication · `scripts/worktree.mjs:1851` | Observed PR tuple | Forge-facing publisher | Publisher on create and recovery | Not filed: draft WO-340. Files when a publication of one of this repository's own orders leaves the branch pushed while the reviewed pull request is absent, a draft, stale or unconfirmed, and the owner has to reconcile it. |
| Grant membership and effects · `scripts/lib/drive-session.mjs:1195` | `ExecutionGrant` v1 naming merged order revisions | Planner files, owner issues by merge | Canonical host at each new admission | Not filed: draft WO-306. Files when a wait for the owner's merge leaves a second merged order idle that could have run by itself, and a host is shown to enforce the bound publication effects. |
| Settled close · `scripts/lib/drive-route.mjs:431` | Existing close receipt with required destinations | Close and refresh producers | Drive | Not filed: draft WO-320. Files when a granted run reaches a merge of the owner's and then waits for the close and the next handoff. |
| Native planning worker cap · `packages/skeleton/src/harness-host.ts:7803` | Scoped `DispatchBoundAccepted` | Session with attributable owner input | Admission fold | Filed: WO-318. |
| Helper planning worker cap · `scripts/lib/review-worker.mjs:1632` | Same event and counter | Same session | Helper using the same fold | Filed: WO-318. |
| Current gate observation · `scripts/harness-entry.mjs:11` | Existing tree-bound check and run outcome | Gate producer | Build-free observer | Filed: WO-307. The minor-release read is `--status`. |
| Planning judgment of an order’s promise · `scripts/lib/plan-subject.mjs:323` | Adjacent `OrderContract` | Planner | Filing validator | Not filed: draft WO-302. Files when a formed, independently read criterion still returns because its declaration was misread. |
| Proof at filing · `scripts/lib/plan-receipts.mjs:1634` | Independent control receipt bound to the order and fixture | Independent reader | Filing check | Not filed: draft WO-295. Files when the adopted control practice again passes a missed control or a setup failure as the promised observation. |
| Manual start or recovery authority · `scripts/worktree.mjs:838` | Bound order revision and contract | Planner | Shared start | Not filed: draft WO-321. Files when a supported start admits different authority from the one judged. |
| Declared criterion at handoff · `scripts/lib/handoff-ledger.mjs:72` | Complete declared criterion | Planner | Lifecycle admission | Not filed: draft WO-321. Files when a later paragraph or scenario changes the promise and the judgment drops it. |
| Required gate claim · `scripts/lib/handoff-ledger.mjs:269` | Declared evidence duty | Planner | Handoff validator against actual selected evidence | Not filed: draft WO-321. Files when wording gives the order the wrong required check. |
| Verification briefing · `scripts/lib/verification-briefing.mjs:115` | Bound declaration and evidence references | Planner and evidence producer | Briefing reader | Not filed: draft WO-321. Files when the verifier receives another obligation or identity. |
| Dependency status · `scripts/lib/dependencies.mjs:91` | Typed dependency relation | Planner | Index and activation fold | Not filed: draft WO-322. Files on an erroneous block or start attributable to projection of the order. |
| Order card · `scripts/lib/work-order-cards.mjs:35` | Catalog projection of the order revision | Index | Card reader | Not filed: draft WO-322. Files when the board shows a different scope or standing from the filed revision. |
| Resident binding · `scripts/resident-bind.mjs:378` | Same order identity | Catalog | Resident binder | Not filed: draft WO-322. Files when a resident binds another revision. |
| Mission projection · `packages/skeleton/src/mission-check-source.ts:396` | Catalog mission and scope | Catalog | Mission check | Not filed: draft WO-322. Files on an accepted wrong mission or lost declared scope. |
| Derived-order admission · `scripts/lib/derived-contract.mjs:131` | Allocation-bound derived contract | Existing allocator | Derived-order validator | Not filed: draft WO-323. Files when a supported derived order loses its allocation or gains another’s authority. |
| Derived-order creation · `scripts/lib/derived-orders.mjs:217` | Same allocation and revision | Allocator | Creation and recovery | Not filed: draft WO-323. Files on duplicate or mismatched provenance at creation. |
| Release classification · `scripts/lib/release-preparation.mjs:178` | Bound release policy | Planner | Release preparation | Not filed: draft WO-329. Files when preparation assigns a different policy from the filed one. |
| Target order copy · `scripts/lib/target-worktrees.mjs:155` | Bound narrative and contract | Filing writer | Target copier | Not filed: draft WO-329. Files when the target receives an incomplete or different order revision. |
| Sequence projection · `scripts/work-orders.mjs:189` | Ordered groups and standings | Planner | Index | Not filed: draft WO-308. Files when the marked sequence loses, changes or wrongly pairs a live entry. |
| Planning subject’s sequence · `scripts/lib/plan-subject.mjs:489` | Same ordered groups | Planner | Planning subject builder | Not filed: draft WO-308. Files when the judged and displayed sequence differ. |
| Pass identity · `scripts/lib/plan-subject.mjs:1011` | `PlanningPass` v1 bound to original dispatch | Planning command | Pass and receipt reader | Not filed: draft WO-304. Files on a pass whose close loses part of its commissioned subject. |
| Planning publication readiness · `scripts/refute-plan.mjs:393` | Same obligations and disposition evidence | Planning command | Close and publisher | Not filed: draft WO-304. Files when a pass again closes with its own subject deferred. |
| Follow-up discovery · `scripts/lib/planning-followups.mjs:229` | Entry in the existing follow-up register | Planner or accepting command | Register validator | Not filed: draft WO-324. Files when a heading creates a false candidate or drops an accepted one. |
| Accepted review candidate · `scripts/lib/entropy-review.mjs:2278` | Register entry bound to finding | Accepting command | Register validator | Not filed: draft WO-324. Files on duplicated or lost accepted intake. |
| Decision allocation · `scripts/lib/meta.mjs:119` | Existing decision fields with operation key | Decision command | Decision reader | Not filed: draft WO-309. Files on a duplicate or misattributed decision. |
| Integration retry · `scripts/lib/worktree-integration.mjs:397` | Accepted decision and operation key | Integrator | Recovery reader | Not filed: draft WO-309. Files when a marker claims an integration that did not finish. |
| Amendment’s decision reference · `scripts/lib/plan-receipts.mjs:1332` | Accepted decision revision | Decision writer | Amendment validator | Not filed: draft WO-309. Files when an amendment can adopt different decision bytes. |
| Target decision history · `scripts/lib/target-record-reader.mjs:85` | Same accepted revision | Decision writer | Target history reader | Not filed: draft WO-309. Files on loss of its original identity in transit. |
| Resident decision history · `scripts/lib/mission-documents.mjs:51` | Same accepted revision | Decision writer | Resident reader | Not filed: draft WO-309. Files on a different attributed decision. |
| Release-notes selection · `scripts/lib/release-notes.mjs:129` | Reviewed publication fields | Final reviewer | Release-note generator | Not filed: draft WO-310. Files when the released content differs from the reviewed content. |
| Forge body selection · `scripts/lib/github-body.mjs:1272` | Same reviewed publication fields | Final reviewer | Publisher | Not filed: draft WO-310. Files on a supported omitted disclosure or substituted body. Screen the rendered document too. |
| Release listing · `packages/console/src/text-sources.ts:239` | Structured release-list response | Release command | Console adapter | Not filed: draft WO-325. Files when a printed row loses or misstates a release. |
| Cleanup outcome · `scripts/release.mjs:2707` | Finish result for the observed operation | Worktree finish command | Close reader | Not filed: draft WO-326. Files when a message makes incomplete cleanup appear settled. |
| Installed starter provenance · `scripts/launchpad.mjs:2622` | Upstream identity on installed manifest | Installer | Update reader | Not filed: draft WO-328. Files when prose selects the wrong upstream revision. |
| Capability assessment · `scripts/lib/plan-subject.mjs:845` | Identified, dated assessment with scope | Product editor | Planning reader | Not filed: draft WO-311. Files on a lost dated or scoped assessment. |
| Board capability display · `packages/console/src/text-sources.ts:144` | Same scoped assessment | Product editor | Board projection | Not filed: draft WO-311. Files when the board conflates assessments, including the distinct `runtime.resident` scopes. |
| Beacon display · `packages/console/src/text-sources.ts:264` | Public beacon observation | Beacon producer | Board adapter | Not filed: draft WO-327. Files on a wrong group, age, refusal or provenance. |
| Installed read selectors · `scripts/lib/harness-context.mjs:219` | Extended install manifest | Emitter | Read meter | Not filed: draft WO-312. Files when a supported installation charges or omits the wrong read. |
| Support origin · `scripts/authority-evidence.mjs:1014` | Manifest origin | Emitter | Attribution reader | Not filed: draft WO-312. Files when an installed support is credited to the wrong source. |
| Staleness classification · `scripts/lib/generated-artifacts.mjs:191` | Check result bound to checker and inputs | Registered checker | Artifact checker adapter | Not filed: draft WO-313. Files when diagnostic wording misclassifies a check. |
| Writer selection · `scripts/sync.mjs:165` | Same result, rechecked at effect | Registered checker | `sync` writer dispatch | Not filed: draft WO-313. Files when a check selects the wrong writer or stale inputs authorize a write. |
| Approved plan-first proposal · `scripts/lib/plan-first.mjs:369` | Patch digest on the proposal and approval | Elected proposal and approval commands | Approval reader | Not filed: draft WO-314. Files when the approved proposal resolves to different bytes. |
| Plan-first application · `scripts/lib/plan-first.mjs:387` | Same approved patch and candidate identity | Proposal command | Applying writer | Not filed: draft WO-314. Files on application to a different candidate or of a different patch. |
| Red-tag predecessor · `scripts/lib/document-kinds.mjs:729` | Existing framed entry | Decision author | Predecessor check | Kept. Reopen on a false predecessor admitted. |
| Rule attribution · `scripts/lib/planning-document.mjs:73` | Existing framed rule and journal attribution | Planning author | Rule reader | Kept. Reopen on a wrongly attributed rule. |
| Idea-ledger heading · `scripts/lineage.mjs:39` | Human ledger entry | Editor | Lineage display | Kept. Reopen when a heading changes a live obligation. |
| Workstream membership · `scripts/lib/work-order-workstream.mjs:40` | Existing bounded declaration | Planner | Workstream reader | Kept. Reopen on a supported membership wrongly admitted or lost. |
| Area paths · `scripts/lib/area-notes.mjs:37` | Existing contained paths | Area author | Area reader | Kept. Reopen on a wrongly assigned supported path. |
| Generated-source discovery · `scripts/lib/document-kinds.mjs:204` | Source annotation, with inferred status | Document producer | Inventory | Kept. Reopen if a copied annotation admits a program action. |
| Machine-reader discovery · `scripts/lib/document-kinds.mjs:573` | Source reference, with inferred status | Source author | Inventory | Kept. Reopen if a quoted filename supplies authority. |
| Product standard · `scripts/lib/vision-document.mjs:21` | Reviewed vision document | Product editor | Planning reader | Kept. Reopen when a heading edit changes the judged standard without a substantive edit. |
| Purpose or role in the planning subject · `scripts/lib/plan-subject.mjs:609` | Reviewed product document | Product editor | Subject builder | Kept. Reopen on loss or substitution of a judged passage. |
| Roadmap rung · `packages/console/src/text-sources.ts:332` | Reviewed roadmap | Product editor | Board reader | Kept. Reopen when a supported rung is lost. |
| Editorial audience · `scripts/lib/reader-profiles.mjs:332` | Reviewed audience or catalog entry | Editor | Editorial check | Kept. Reopen on a wrong audience or member. |
| Locked publication source · `scripts/check-publication.mjs:537` | Actual locked source bytes | Editor | Publication check | Kept. Reopen on a wrong source assignment. |
| Operator command example · `scripts/lib/operator-commands.mjs:86` | Marked example | Guide producer | Rendered guide check | Kept. Reopen when an example selects an effect or a supported export prints a different command. |
| Installed instruction bytes · `scripts/lib/process-budget.mjs:278` | Actual installed root and floor | Emitter and instance owner | Byte meter | Kept. Both files are the delivery being measured. |
| Outward content · `scripts/lib/verbatim-screen.mjs:461` | Actual delivered text | Document producer | Content screen | Kept. The delivered bytes are the screening subject. |
| Navigation · `scripts/lib/markdown-links.mjs:497` | Actual links and anchors | Document author | Document checker | Kept. A valid source record can still render a broken link. |
| Historical planning judgment · `scripts/lib/plan-receipts.mjs:243` | Original subject and accepted receipt | Original filing command | Versioned replay | Kept. Reopen caching only on a profile showing repeated reconstruction despite sufficient retained proof. |
| Host command · `packages/compiler/src/operator-control.mjs:15` | Operator input with host provenance | Owner through host | Command router | Kept: the documented input protocol. |
| External process observation · `scripts/lib/drive-stream.mjs:155` | Host or tool’s actual protocol output | External producer | Protocol adapter | Kept. A diagnostic refusal count alone cannot identify the cause of an unfinished dispatch. |

Two things survive this census unchanged. WO-088 keeps its obligation on the
table of resume phrases. And the open candidate for a release's tag to carry
its Read before upgrading stays open: a publication record for the pull
request or the Release would prove nothing about what an annotated tag holds.
