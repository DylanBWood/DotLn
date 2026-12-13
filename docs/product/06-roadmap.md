# Roadmap — application release ladder

Application versions with exit criteria; pivots are gated on evidence at each
rung. Ideas recorded in the ledger never block a rung and never sneak into one —
the deferral list is part of each milestone's definition. Two pacing rules:
**point of view before efficiency** (explore until a perspective exists, then
optimize), and **every rung ships a visible payoff** — this is a solo project
run on momentum; six rungs of invisible infrastructure is a project-death risk,
so each version ends with something the operator can see, touch, or play with.
The environment for this ladder is the **personal machine** (macOS, personal
Claude Code plan, Codex CLI as second executor, personal GitHub);
managed-environment constraints (enterprise gateways, centrally managed
settings) are out of scope until such a deployment exists.

This ladder builds the author's personal reference implementation while
extracting reusable platform mechanisms from it. It is not the minimum policy
every DotLn implementation must adopt. Each rung should increasingly label
platform contract, personal-instance doctrine, and optional saved profile; the
eventual physical package boundary remains evidence-selected under ADR-0006.

The orders still to run are listed once, in the order they are planned to
run, in [the generated work-order index](../work-orders/README.md); the rungs
below say what each release must show, the rungs still ahead first.

## Application version pending — Harness lowering and rule migration

Make a saved build govern the sessions that actually run. A pure compiler
target, `harness-v1`, lowers a loadout, its equipped feedback units, and its
authority envelope into what a harness enforces: settings permissions and
hook scripts at rung 2 of the mechanism hierarchy, on-demand role skills at
rung 7, and a marked instruction block at rung 8 holding only the residue
nothing lower could carry, with a byte count. Every generated hook evaluates
the same compiled unit the audit host evaluates; there is no second
predicate, and surface language never triggers a correction. This
repository defines its own session build, the **Contributor** (four roles
selected by resume phrase, the ten personal units, the Clean Room floor, and
the harness posture as an envelope), emits its configuration from the
compiler, commits it, and refuses drift in the evidence gate (WO-039). Then
the remaining feedback shapes get a rung: a generated migration ledger
classifies every shape the operator has named into the founding taxonomy
with its chosen rung and status, and batches of about twelve compile through
the target into the Contributor build, each with fixtures and maturity stats
(WO-040, cut into WO-096 to WO-098 and merged back into WO-096 on
2026-10-13: the ledger and the first two batches; later batches from their
template). Exit: this
repository's sessions run under generated configuration that `harness
check` proves matches the build; a fresh fork of the starter runs on the
same mechanism from its first commit; the migration ledger reports the
number the one-paragraph story is about, shapes governing live sessions by
mechanism rather than by prose, before and after each batch, beside the
measured startup context. Filed by the 2026-09-06 redirect, which found
that ten compiled units governed no session the operator actually opened.

## Application version pending — Projections & console

Web console (UI framework and repository boundary decided _here_ by ADR with
representative evidence; Angular and its operator-fluent baseline are the
default conventional-shell candidate, Babylon.js is the spatial-view candidate,
and a plain workspace remains the default unless Nx proves enough measured value
and reliability to justify its weight — the kernel doesn't care). Synchronized
views: RPG loadout, statechart, function table, event timeline, and raw IR;
semantic-hash equality across editable views; glyph system with the visual
grammar; replay scrubber; the first full transmog skin beyond glyphs (Native
Emoji) — the friendly skin serves the teammate goal and does not wait for v2.0.0.
Terminal remains a complete control surface. Exit: the v0.2.0 demo watched
entirely from the console, then re-watched via replay; every animated element
opens its mechanics inspector.

### UIFA v0 actor board

The 2026-09-06 planning pass, as redirected the same day, named the rung's
first slice. **Implemented for `v0.14.0` (2026-09-07):** WO-032, UIFA v0,
a read-only actor board inside core with
Actors, Builds, Mechanisms, Work, and Blueprint panels over the documented
machine interfaces and evidence stores, each panel naming the UIFA role it
serves, rendered in the terminal and as a zero-asset static page, invoking
no command and adding no framework, and exported as the versioned
`uifa-board-v1` view model. The first draft's showrunner board over control
state is the Work panel. The framework decision above waits for the
cross-repository pilot's evidence; the Angular shell is console v1 in the
operator's example consumer, rendering that view model's actor panels,
reached through the launchpad rung below. The [console package](../../packages/console/README.md)
and [executor evidence](../evidence/WO-032/README.md) define this first slice's
source fidelity, five pinned fixture families, role-question mapping and
remaining independent review. It does not complete the richer rung's replay,
animation, authoring or command-parity exits.

## Application version pending — Launchpad and cross-repository workstreams

Make the control plane runnable outside core and export an instance that
carries a build: one configuration root, work orders that name a registered
target repository whose authority profile is an envelope and whose class is a
link group, a launchpad export with pinned provenance that carries the
Contributor build as an enforceable harness bundle plus the pinned runtime
build the bundle imports, kit and instance and overlay separation so a fork
takes updates and re-emits its own build, worktree-local harness emit for
targets so a target never sees a DotLn machinery file in a commit, and a lane sync
step for paired waves (WO-033, cut into WO-049, WO-064 and WO-069 to
WO-079); then one workstream whose bounded orders
span several target repositories, proven first on synthetic repositories
through the six demonstrations product 12 names and then by an
operator-witnessed real run from a fork of the starter, running that build,
into `DotLn-Angular`, measuring one bounded order after the foundational
work, the UIFA v1 shell over the actor board's view model among it, that the
fork cuts through its own planning (WO-034, cut into WO-080 to WO-083). Targets receive
conventional branches and pull requests and keep their own product
documents, planning passes and order records; the launchpad holds their
control state and raw evidence (operator direction, 2026-10-13). This is
Horizon 1's first product surface beyond this repository and the
process-level precursor of the source-to-deliverable vertical below; DotLn
runtime transports do not yet execute the target work. Exit: a session
opened in the export is refused a denied effect by a generated hook and
resolves a role skill by resume phrase; the pilot's real run opens a target
pull request through the workflow with its verification and final review
recorded in the launchpad, its receipt compares restatement, handoffs,
interruptions, and return time with the operator's separate-session
practice, and its hook logs report which compiled units fired in the fork's
sessions. The starter is intended for other organizations to fork as their
own launchpads, so this rung is where the ladder's personal-machine
assumption stops holding: each fork's first order is bounded environment
truth for its own host, harness, and gateway, extended with the harness
smoke, and the licensing decision in `docs/LEGAL.md` precedes the first
external fork. Once the starter exists, three orders make an instance
workable on a constrained managed host: one session that drives an order
through its lifecycle with a fresh worker for each phase (WO-192), and a
generic capability request an instance's operator files and planning
reads here (WO-193) [operator direction, 2026-10-02]. A second supported
Node line (WO-240, v0.105.0), the drive's finish on Codex with live receipts
bound to code identity (WO-247, v0.106.0) and a closed order's journals kept
in main's retained lane (WO-237, v0.107.0) landed on this rung on
2026-10-31 and 2026-11-01, and the kit's guide as a kit file (WO-245,
v0.108.0), desktop control as an opt-in (WO-251, v0.109.0), criteria that
judge the product (WO-249, v0.110.0), reviews that converge and count
(WO-250, v0.111.0), the pull-request table (WO-248, v0.111.1), a release
close that owns what the kit wrote (WO-252, v0.112.0), the document kinds
(WO-238, v0.113.0) and the features file (WO-241, v0.114.0) followed on
2026-11-02 and 2026-11-03, and temporary roots that leave with the gate
that made them (WO-253, v0.115.0), the hooks getting out of the operator's
way (WO-254, v0.116.0), the launchpad's own pull requests (WO-246,
v0.117.0) and reviews that find what the complete run finds (WO-255,
v0.118.0) on 2026-11-04 and 2026-11-05, and the instance returns of
2026-11-03 to 2026-11-05 (WO-257, v0.119.0), plan-first mode (WO-242,
v0.120.0) and the closeout selection for target orders (WO-243, v0.120.1)
on 2026-11-06 and 2026-11-07, and an instance's first cycle meeting the kit
(WO-258, v0.121.0) and committed words and filed records (WO-259, v0.122.0)
on 2026-11-08. The adoption work after v0.122.0 is the kit running on Git
2.31.0, the Git on the operator's work laptop (WO-260), the paired and
reviewed planning routes (WO-244, active), an instance's update keeping its
own files (WO-261), review findings judged before they are fixed (WO-262)
and the complete run taking its exclusive suites in one convoy (WO-263)
[operator directions, 2026-10-30, 2026-10-31, 2026-11-01,
2026-11-03, 2026-11-05, 2026-11-07 and 2026-11-08].
The 2026-09-06 redirect superseded the first draft of this
rung, which exported the process kit with no build in it.

## Application version pending — Pattern workshop v1

5S equipment set with compiled set bonuses; Marquet ladder as the operator-agent
protocol (autonomy rung computed, not set); mitigated-speech voice selector;
drag-and-drop equip with exact compiled diff preview. Exit: dragging Seiri onto
Repo Gardener in the console produces the same semantic hash as authoring the
equivalent link group in code.

The 2026-09-06 planning pass names the compiler-side first slice: WO-037,
since cut into WO-091 to WO-095 and merged back into WO-091 on 2026-10-13, compiles the 5S set as a multi-active link group with shared supports and
piece-count set bonuses, equips it on the Repo Gardener in a second
deterministic scenario, and renders every piece and the set as tooltips,
while existing programs keep their hashes; the redirect places it in wave 4
beside the migration's second batch, after the actor board can render it.
The drag-equip surface is console v1 work in the operator's example
consumer; the Marquet ladder and voice selector remain a later order.

## Application version pending — Source-to-deliverable vertical

The [first external source change is live-evidenced](../evidence/WO-053/README.md):
Claude and Codex each fix one synthetic module, turn a host-run test green and
commit, and a killed host recovers the same commit without redispatch.
[WO-054](../evidence/WO-054/implementation.md) adds sealed worktree snapshots
and independent confined host-test witnesses, including a contract failure
when the worker's superficial test passes.
[WO-055](../evidence/WO-055/implementation.md) adds bounded source repair and
original-contract re-verification; doubles establish green completion, exhaustion
and interruption recovery. Blinded verification and repair are now
[live-evidenced](../evidence/WO-056/README.md): on 2026-09-20 Claude and Codex
each failed the violated clause of a planted change whose superficial test
passed, a fresh worker of the same harness repaired only the blamed module,
and a different verifier episode passed every original criterion from the
unchanged contract; the Claude run's published log replays negative against
injected implementer events. The first four attempts failed and found two
runtime defects, repaired in that order: the verifier had never been told the
finding contract the host enforces, and Codex could not launch in the
files-only snapshot. This is one synthetic two-clause repository, as executor
evidence awaiting independent verification. [The scratch proof](../evidence/WO-112/README.md) now runs unaided: the composition's own intake and triage take a scratch issue to a generated PR and resolve its automated review, with Claude or Codex as every worker. The personal-flavor vertical is: GitHub Issue → SourceBundle →
StoryContract → RepoProfile + ImpactMap (fixture-proven surfaces/tests;
low coverage hands off) → **Live Witness baseline** (reproduce
before changing; preserve baseline evidence) → implementation episode → blinded
behavior verification **and** independent code review (two separate episodes) →
evidence-grounded PR on a personal repo (the deliverable-ready conjunction
checklist, 03 §DeliveryAdapter) → post-PR loop (CI classification; fixture-proven
triage → bounded repair → verified push → granted disposition → fresh
observation; human-controlled stops; source revision guard: changed sections/entries
and explicit supersession invalidate derived statements and drafts). The enterprise-tracker adapter remains a future
optional plug-in — the promise generalizes to "any tracked-work artifact +
registered repo + named authority profile → independently verified deliverable."
Exit: one real issue travels the pipeline with operator interruptions only at
material decisions.

## v2.0.0 — Teammate-ready

A person who has never read these docs declares one bounded intent and receives
a verifiable result, without learning the taxonomy and without a giant
transcript. Exit: witnessed run by a non-author (WO-183 names the run). The
rungs below this one are an early-access period, as a game holds an alpha or
beta for a long time: the operator places `v2.0.0` months away at the current
rate, expects critical product features not yet considered, and brings
direction once the current queue drains; until then planning drains the
queue with one delivery lane per pair and files product work only where this
ladder already promises a step [operator direction, 2026-09-30]. This rung
was numbered `v1.0.0` until WO-276 took that number for its own release, and a
record dated before 2026-11-11 that names `v1.0.0` means this rung
([decision](../evidence/WO-276/decisions.md#wo-276-d073--this-orders-release-is-v100-and-the-roadmaps-teammate-ready-rung-is-v200-on-the-operators-word)).

## Post-2.0 horizons

[`προτείνω`](11-protino.md) is the operator-named flagship first-party
application horizon: a compact persistent community where long-form prose is a
targeted, inspectable intervention; residents may ignore, resist, misinterpret,
adopt, adapt, or relay it; and paired branches show what changed inside a
declared simulation. It joins the executable pattern workshop to the simulation
laboratory without promoting application content into the kernel. Calling it the
prospective flagship records ambition, not product evidence, release priority,
or permission to expand a current work order. Within the application layer it
belongs to the intended first cohort; that sequencing signal does not move it
ahead of the platform ladder or select a delivery date. A small basketball
squad is a candidate first proof, not a selected milestone.

The broader simulation catalog remains: paired counterfactuals, first-divergence
search, agent swaps, all-clone towns, reflection-question design, time-dilation,
time-fidelity and observation-relative closure experiments, conservative
future-reachability envelopes, recognition-beyond-identifiers,
accuracy-vs-rationale decoupling, biographical seeding, bounded-inconsistency
generation, and length-scale attention aggregation (the full founding catalog
lives in the ledger's chat-005 entries; later operator-dispatched additions are
recorded in newer ledger sections); an Embodied Explorer fixture that learns
evidence-backed composite skills from bounded sensorimotor primitives in a 3D
simulator; a later commander-mediated strategy sibling where commander options,
operator riffs, issued tactics, actual execution, and outcomes remain separately
inspectable; the full pattern shelf (Compendium skin); remaining transmog
skins; physical-card importer; hypothesis flywheel. All are gated on the same
kernel, and no application, simulation, or embodiment choice may distort
Horizon 1.

Additional horizon: a lightweight offline-capable IR verifier; explicit
application/schema/artifact/component version lineage; inspectable JIT
compatibility and AOT migration of historical configurations; release-scoped,
non-monotonic active/support availability with declared inactive behavior; and a
general behavioral toolbox whose game-AI use tests whether actors, loadouts,
Programs, Cadences, preview, simulation, and replay genuinely generalize. See
10-ir-compatibility.md. Distribution as package, executable, cloneable repo, web
generator, or compact share code remains an evidence-driven choice.

Also unscheduled: make the platform/personal-implementation split physical and
ship an owner-sovereign instance profile that may remove DotLn-level approvals,
verification, retention, replay, and advisory warnings for an owner who chooses
that tradeoff. The profile is not preconfigured by this horizon statement, and
it cannot promise to override a model provider, harness, operating system, or
destination outside DotLn's control. Its presence policy must be able to
distinguish attention, work scope, effect authority, and external capability and
exercise hold, shrink, progressive-growth, cap, return/reset, and non-ratcheting
loop fixtures.

Also unscheduled: a private Clean Room list editor with a discoverable
Excluded terms view, current entries, add/remove actions and a No terms
configured state. The list grows incrementally without an exhaustive setup
requirement. The [open interface item](04-interfaces.md#candidate--private-exclusion-list-management)
keeps UI and storage choices pending; WO-039 provides the existing local checker,
not this editor.

Also unscheduled: replace worktree-local intake drift with one canonical private
store plus capture, status, backup, and reconciliation operations. The helper
must prove collision-safe, interruption-safe movement from a disposable
worktree, keep raw names and bytes out of public artifacts, and distinguish
storage reconciliation from the ideation/re-mining receipt that records
semantic reconciliation.

Two unscheduled infrastructure probes share that same gate. An orchestration
conformance probe may lower one bounded Program through LangGraph and compare it
with the pure TypeScript reference at the decision/event boundary; this selects
no framework dependency. An isolated-execution probe may compare the current
worktree/harness baseline with hardened container and VM/microVM profiles where
local discovery proves them available; it selects no deployment default and does
not expand WO-009. Neither starts until the smallest intent-to-evidence loop is
responsive, legible, independently evidenced, and pleasant enough to repeat.
External feature breadth is then admitted through exact primitive composition,
an explicit adapter, or evidence for a genuinely missing primitive—not
competitive checklist accumulation.

<!-- prettier-ignore -->
## v0.0.0 — Clean-room bootstrap  *(mostly complete)*

Repo, intake pipeline, blueprint docs, idea ledger, decision records, first work
orders. Exit: initial commit on `main`; `docs/` is the complete shared memory a
cold model session needs. No application code. `.claude/` grows iteratively with
use (one config-log line per change); decision records only for safety-boundary
config (permissions, hooks).

<!-- prettier-ignore -->
## v0.0.1 — Environment truth (bounded)  → WO-001

A 30–60 minute bounded inspection, not the comprehensive audit (that variant
stays preserved in the ledger for wrapped/managed environments). Record with
epistemic labels: node/package-manager/TS toolchain; git + worktree behavior;
Claude Code surface actually present (print mode, structured output, agents,
workflows, background, worktrees, hooks, session persistence); Codex CLI
surface; Playwright availability; SQLite; localhost serving. Exit:
`docs/discovery/environment.md` + machine-readable summary; a named choice of
worker-transport adapters to build first, from evidence.

<!-- prettier-ignore -->
## v0.1.0 — Pure kernel  → WO-002

TypeScript, **zero runtime dependencies, no I/O**. Events + EventEnvelope
(including the Comparison event type), immutable state, reactors
`(state, event, env) → Decision`, continuations, cadence with virtual time,
explicit RNG state, decision traces, append-only JSONL store + replay. Scope is
what the walking skeleton consumes — _types_ for the full Program and Cadence
grammars, _evaluation semantics_ only for the subset WO-002 names; the rest
arrives on contact at later rungs (the domain model holds the target shape).
Exit criteria: rows 1, 3, 5 of the canonical failure-injection matrix
(03-architecture) pass at the kernel boundary. For row 5 the kernel declares
cancellation and NoOp; the walking skeleton proves those declarations in its
fake scheduler, while durable scheduler ownership for real workers arrives with
WO-009. Same event log ⇒ same controller transitions, provably. Visible proof:
the evidence suite inspects the structured replay decisions and `DecisionTrace`;
the first human-readable CLI projection arrives with `v0.2.0`. Deferred:
remaining grammar/matrix rows, every UI, every real adapter, the pattern
compiler.

<!-- prettier-ignore -->
## v0.2.0 — Walking skeleton (fake executor)  → WO-003

The Repo Gardener + Seiri vertical against a deterministic fake executor: create
inspection task → operator Present/Away → virtual 20-minute pulse → kernel emits
bounded WorkOrder → fake worker returns evidence-backed deletion _candidates_
(no deletion authority) → separate fake verifier accepts/rejects → Operator
Returned cancels pulses → replay reproduces the identical final state. CLI
projection + human-readable event timeline are the first views. Exit: the
13-step demo runs end-to-end twice — live and from replay — with identical
traces, **and the run renders as an emoji-glyph scene** (the operator's own
visual-prototype-zero: 🐛 gardener plus glyph states from the visual grammar,
printed to terminal or a static HTML page — zero assets, a pure projection of
the log). Deferred: real model calls, interactive web UI.

<!-- prettier-ignore -->
## v0.2.1 — Environment truth addendum and lifecycle corrections  → WO-004 + WO-012

Close the gaps WO-001 deliberately deferred: both candidate transport launch
shapes exercised for real from an unsandboxed authenticated session, MCP as a
capability row, full startup-context accounting, effective settings loading, the
user-level `model` key. Exit: the WO-009 transport recommendation re-stated over
`observed` rows (or honestly re-labeled with cause), and `environment.json` row
parity including the Codex feature-surface row. The operator-authorized
expansion also makes the worktree, review, repair, and release-close lifecycle
executable and restartable.

WO-004 merged after passing independent verification and final review, but
publication of its eligible release was deferred on 2026-09-01 when release
close misclassified a protected `docs/intake/` pathname containing U+202F as
contaminating ignored material. That failed close created no `v0.2.1` tag.
WO-012 repairs that release-gate defect; the tag is cut only when WO-012 closes
and carries both work orders.

<!-- prettier-ignore -->
## v0.2.2 — Capability table v1  → WO-005

The Capability-progression section's own "first implementation can remain
simple": a reviewed Markdown table — evidence-linked levels,
minimum-of-dimensions composites, `E0 — unknown` efficiency defaults, one
recorded progression policy. Exit: `docs/planning/capability-table.md` with
every non-latent row naming its blocking gate.

<!-- prettier-ignore -->
## v0.2.3 — Publication bootstrap  → WO-006

Steps 1–4 of the publication-compiler bootstrap (08): audience/status index over
the blueprint, base outline + implementation-overlay template, two sharply
different tables of contents from the same sources, one dual-voice sample, and a
demonstrated staleness loop. This anchors 08's "first-class output from the
beginning" on the ladder; further editions stay gated on this loop working.
Exit: `docs/publication/` exists and the staleness demonstration is captured.

During execution the operator expanded this patch rung with thirteen bounded
same-release additions, fully enumerated in WO-006: Malcolm Check synthesis and
the durable `ideation:` dispatch; Prettier; personal-harness guidance and
checkpoint diagnostics; observable restraint accounting; external rule-source
mapping; Embodied Explorer; work-order navigation; an unmined Team Topologies
research nomination; the operator-flow mission; binary quench; Flow Steward;
temporal interaction interpretation plus the bounded RxJS `expand()` hypothesis;
and the brain/hands, harness/orchestration, isolation, LangGraph-accommodation,
and foundation-first synthesis. These remain documentation, process, and
dev-tooling changes; they add no exported runtime capability and do not move the
release boundary.

WO-006 merged after independent verification and final review. Its authorized
release close on 2026-09-01 then passed dependency installation, the declared
test evidence, and the built skeleton CLI before manifest derivation refused:
the cadence compatibility parser could not read the canonical Prettier-formatted
type union. No local or origin `v0.2.3` tag was created. WO-015 is the bounded
fix-in-place continuation of that interrupted release obligation. The target
remains unpublished until WO-015 completes its own ordinary verification, final
review, and merge, followed by a separately authorized release close.

<!-- prettier-ignore -->
## v0.3.0 — Audit-record baseline (three projections)  → WO-007

Bootstrap steps 1–3 of the audit map (09), against the walking skeleton's real
demo log: consequential-action enumeration with the question each record
answers, a minimal pinned AuditRecord envelope referencing the event store
(never a second truth), and three pure-fold projections — L0 receipt, causal
timeline, governed raw JSON. This anchors 09's bootstrap on the ladder; steps
4–7 wait for WO-009's machinery. Exit: identical projection output over live and
replayed logs, with step 9's structural refusal visible in the receipt.

<!-- prettier-ignore -->
## v0.4.0 — Composition compiler v1  → WO-008

LoadoutGraph with support facets, link type-checking, deterministic precedence,
and a CLI compiled-diff preview. The Seiri link group compiles to heterogeneous
mechanisms with per-support declared cost. Exit: an incompatible link fails at
compile time with the SUPPORT INACTIVE diagnosis; equipping/unequipping changes
the running program and the semantic hash proves view equivalence across at
least {code DSL, function table, statechart JSON}. Visible payoff: the
compiled-diff preview renders as an **RPG item tooltip** (GRANTS / RESTRICTIONS
/ OBLIGATION / PASSIVE / PULSE / INTERRUPT), not only CLI text.

<!-- prettier-ignore -->
## v0.5.0 — Compiled Entropy Reducer  → WO-023

One author-trusted instance loadout compiles the Entropy Reducer identity,
planning-reviewer role, Shine active, Standardize plus seven other supports,
bounded authority, typed output and refutation guards, and generated residue.
The operator-mediated run invokes Claude Fable 5.1 at `max`, then gives only
selected command/inspection subjects to a fresh blinded refuter. Exit: the
compiled artifact, refusal fixtures, byte-regenerated residue, typed review,
refutation report, model/effort attestation, and unchanged tracked-status pair
all agree. `Program.All` remains deferred and no runtime transport is added.

<!-- prettier-ignore -->
## v0.10.0 — Real disposable worker  → WO-009

WorkOrderTransport adapters chosen from discovery through WO-004's observed
evidence — expected: Claude CLI print-mode with the canonical launch shape
(fresh bounded invocation, project+local settings only, **ambient/auto memory
disabled** — no harness-owned memory loads into a fresh episode; external memory
is deliberate — isolated worktree, explicit model and effort, no session
persistence, JSON schema output) and a Codex equivalent using only controls the
installed host exposes. If Codex still offers no effort selector, record
`unknown`; never invent a flag. Worktree lifecycle is deterministic (create,
verify cwd, clean up). Exit: one real episode replaces the fake executor in the
v0.2.0 demo and returns a compact result envelope; the main session's transcript
grows by only the envelope; a killed worker leaves a recoverable pending command
(matrix rows 2, 4, 6 pass here); **`dotln status` exists** — a live in-flight
projection of the store (running episodes, leases/heartbeats, pending commands,
recent events) so real workers never run blind. **No silent model substitution**
— unavailable model ⇒ queue or fail closed.

**Implementation receipt (2026-09-05):** the staged source implements this exit
for one synthetic inventory inspection. Both actual CLI transports pass the
shared demo, read-only in-flight status, replay and worktree cleanup; Claude
also passes forced termination and recovery. Deterministic subprocess tests
cover rows 2/4/6 and both directions of unavailable-model refusal. Host process
checks use a 1,000 ms heartbeat, 5,000 ms lease and 180,000 ms deadline; the
verifier and remaining actors stay fake. See the [executor evidence](../evidence/WO-009/README.md)
and [runbook](../../packages/skeleton/README.md#disposable-workers). General
worker profiles and real verifier episodes remain separate work; independent
verification and publication have not been inferred from executor tests.

<!-- prettier-ignore -->
## v0.12.0 — Independent verification  → WO-010

Blinded verifier episodes; claim-typed evidence mapping; typed
VerificationFinding → focused repair continuation in a fresh episode;
substantive repair marks affected evidence stale. Exit: a deliberately-planted
defect is caught by the verifier, repaired via continuation, re-verified — and
the implementer episode never certifies itself.

Follow-on work orders should project the proven resume protocol as native,
on-demand agent skills rather than ambient role prose: (1) a shared typed
intent/transition contract and conformance fixtures, (2) verifier and repair
skills, and (3) final-review plus worktree-lifecycle skills. Each projection
must remain behaviorally equivalent to the CLI, refuse illegal transitions,
write the same immutable artifacts, and demonstrate measured startup-context
reduction. Runtime observability work should expose context remaining and the
delegation graph in a persistent TUI status projection when the host provides
those signals, with explicit unknown states otherwise. Exact release placement
waits on evidence from WO-009 and WO-010 rather than expanding those orders by
implication.

The recommended first Additional Opinion pilot also waits on WO-009 and WO-010:
two total blinded verification episodes over one immutable candidate, followed
by a sealed independent adjudication that routes only to fix or final review.
It must preserve dissent and every input result, label same-model reruns as
replicates, and prove that a supported blocking finding cannot be outvoted. Only
after that evidence model works should a later order attempt mutating
implementation variants, which require one writer/worktree per candidate, a
single integration branch, and fresh verification for any synthesized result.
This recommendation has no version, work-order identity, or activation
authority and does not expand WO-009, WO-010, or the current resume protocol.

<!-- prettier-ignore -->
## v0.13.0 — Feedback compiler v1 (ten units)  → WO-011

Ten representative FeedbackUnits authored from the corpus (this repo's ledger,
not any external rule stack): anti-oscillation; correctness-over-sycophancy; the
fail-conservative correction reactor (semantic events, not profanity triggers);
verify-app-before-done; no-attribution (settings + commit-msg hook as defense in
depth, with a precise predicate); concurrent-work-requires-worktrees;
no-lint/type-disables-as-fixes; read-your-own-output; no-partial-completion;
bounded boy-scout cleanup. Each: mechanism per the hierarchy + regression
fixture + maturity stats. Exit: measured startup-context reduction vs. prose
equivalents; each unit's fixture fails when the mechanism is removed; **and the
first self-hosted step** — one DotLn work order for this repo itself is
compiled, dispatched, executed, and verified by DotLn (ADR-0001's strangler
experiment gets its vehicle).

## Release boundary

The hand-kept release notes that stood here moved byte for byte to [the release-history notes](../planning/passes/release-history-notes.md) (WO-086); the annotated tags are the record, and the table below is generated from them.

**Current contract (WO-132, 2026-09-15).** Lifecycle completions record their
reports without requiring a product gate. The final reviewer runs
`npm test -- --review` once; PR publication and release close consume its
committed success row by code identity, with reviewed and merged trees recorded
separately. Close publishes without suites or installation and attempts cleanup
afterwards. Version/effort discovery and process-cost observations are advisory.
The dated activation records in the release-history notes retain their original
versions and evidence; WO-132 supersedes their repeated exact-tree gates, suite-cache and version-floor
requirements without rewriting that history.

The sole `vX.Y.Z` in a current work-order heading is its planned **application
release**, not its work-order number, package version, schema version, or
conceptual insertion point. The operator's 2026-09-07 workflow correction authorizes
`release prepare` to move an unpublished target past a version collision under its
existing release classification, recorded once as the order's decision. It does
not authorize reclassification, a scope/acceptance change, or publication; those
retain their explicit authority and independent evidence requirements. A published
tag may not move. Begin source releases when a rung
produces a reproducible artifact that another build, saved configuration, or
compatibility rule can name. The first useful boundary was `v0.2.0`: after
WO-003 received passing final review, its PR was merged, and the exact merged
commit passed the full evidence gate, an annotated Git tag and immutable release
manifest were created. Never tag the feature branch or an unreviewed commit.

The manifest records the Git commit, application release, package/component
versions, supported schema and artifact ranges, transformation-set version (or
explicitly `none`), evidence commands/results, evaluable and deferred cadence
kinds, toolchain, and known limitations. A release may initially be source-only.
Publishing npm packages, executables, containers, or hosted artifacts is a
separate projection selected only when a consumer needs it; a Git tag must not
imply those channels exist.

Source visibility is not itself a distribution license. Before accepting an
outside contribution, publishing any package/binary/container/data or asset
bundle, or operating a multi-user service, the operator must pass the explicit
[licensing and legal decision gate](../LEGAL.md): select the applicable code and
documentation posture, protect unpublished packages, establish inbound terms,
inventory incorporated third-party material, review privacy/data practices
before any app or service collects, retains, or transmits another person's data,
review service terms before offering an app or hosted service to others, and
review commercial and brand posture before sale, licensing, fundraising,
material marketing, or substantial investment in a DotLn or feature-brand
name. The list in `docs/LEGAL.md` is controlling; sale is not the first trigger.
The license posture was decided on 2026-09-06 (Apache-2.0 code, CC BY 4.0
documentation; `docs/LEGAL.md` §Decision), and WO-038 implements the package
metadata and publication guard; the remaining gates stay open.

The hand-closed `v0.2.0` manifest and notes under `docs/releases/` remain their
immutable historical projection. For later releases, the annotated tag message
is the immutable location for both the canonical JSON manifest and layered
notes. The generator starts from `docs/releases/tag-manifest.template.json`; the
validator re-derives its fields from the tagged source, control state, installed
toolchain, and observed evidence before any tag ref is created. This order is
deliberate: **the tag names the reviewed merged commit, and its annotation
carries the record**. A tracked manifest committed after the tag would describe
a different commit; committing one before the tag would require guessing its own
commit identity.

Beginning with `v0.3.2`, every passing final review supplies a five-section
reviewed notes artifact, including for no-release work orders. Release close
assembles all notes merged since the preceding tag in first-parent order, labels
older work orders with a time-indexed commit-subject fallback, appends
manifest-derived evidence and compatibility, and keeps that edition in the
annotated tag. After the validated tag push, the same human layer is projected
as a GitHub Release; the projection never replaces the tag's immutable JSON
record and is recovered by rerunning close rather than silently edited.
Current final-review PR and release-note bodies are authored as renderer-wrapped
Markdown: one physical source line per prose paragraph or list-item paragraph,
with semantic Markdown boundaries retained. The publisher checks the committed
current package and transports it byte for byte; historical packages and tag
re-derivation remain unchanged.

Version ownership stays separated. Planning pins the application target in the
active work-order H1, execution updates the delimited README source claim, and
publish/close tooling checks both against tag truth. Execution must also move a
component package version whenever that component's `src/` differs from the
preceding release; the release preflight proves it from the previous tag
manifest. Schema, artifact, transformation, and other compatibility axes move
only under their own contract owners and are never inferred from an application
or component bump.

**Operator default (2026-09-04).** Assign and update a release target as part of
ordinary work-order preparation unless the operator explicitly opts out. A
compatible control-plane, documentation, or evidence improvement takes the next
patch above the latest published release; new capability and breaking changes
follow the classification rules below. An activated order whose target was
omitted is completed under this default, with the classification and base
recorded, rather than asking the operator to opt in again. An already pinned
target still follows the collision rule above. This authorizes preparing the version
surfaces, not publishing a tag, Release, package, or branch without its existing
dispatch. WO-028 applies the default as `v0.5.1` above published `v0.5.0`.
WO-026 applies it as `v0.5.2` above published `v0.5.1`.
WO-020 assigns the next minor, `v0.6.0`, above published `v0.5.2`, with skeleton
component `0.6.0` and unchanged kernel/compiler versions. WO-030 assigns the
next minor, `v0.7.0`, above published `v0.6.0` (2026-09-05 planning pass); the
other horizon orders stay unassigned until their own activations.

Patch releases contain compatible corrections, documentation, and evidence
improvements; minor releases add backwards-compatible application capability;
breaking public contracts require the next major boundary unless an explicitly
experimental surface says otherwise. Below `v2.0.0` one case is ruled a minor
release: a change to what a command takes from a session, where the same
release ships the instructions that give the new form, a call in an old form
is refused with the new form named, every record already accepted stays
readable, and the release says so in its Read before upgrading
([how work runs](14-how-work-runs.md#1-what-programs-read), proposed by the
planning pass of 2026-11-25 and adopted by the merge of its pull request).
`v1.0.0` took the major boundary by the
operator's naming; by its content it was classified a minor release
([decision](../evidence/WO-276/decisions.md#wo-276-d073--this-orders-release-is-v100-and-the-roadmaps-teammate-ready-rung-is-v200-on-the-operators-word)). Historical tags and manifests
are immutable. Never move a tag to make the past resemble the present; issue a
new patch release. Do not invent a retroactive `v0.1.0` tag unless its exact
reviewed commit and evidence can be reconstructed. Tag creation and remote
publication remain explicit operator actions.

**Release closeout after WO-132 (2026-09-15).** The separately authorized
post-merge task proves egress, fast-forwards main and validates release surfaces,
notes and the manifest. The reviewer's single `npm test -- --review` run supplies
a passing `npm test` row in committed final-review control history. PR publication
and close require the same code identity; the manifest records both the reviewed
tree and merged tree. Documentation, reports, generated projections and release
text do not invalidate that code key. Close builds missing runtime output, runs
no suite or dependency installation, and creates/pushes the annotated tag and
GitHub Release only with explicit publication authority. `resume: release close`
is that authority. The raw command without `--publish` prepares and validates;
validation may fetch the latest existing annotated tag ref locally when it is
missing, before choosing any close path. It
never pushes a tag or creates a GitHub Release without `--publish`.

Worktree finish and derived-worktree settlement follow publication as best effort.
They preserve protected intake and local material and report cleanup blockers
without failing the release. Tracked dirt, missing reviewer evidence, mismatched
code identity or invalid release surfaces still prevent publication. If a failure
occurs before tag creation, preserve the obligation and target; do not fabricate
evidence or tag. WO-012 and WO-015 remain historical examples of bounded patch
recovery. A general durable fix-in-place recovery workflow remains future work.
WO-132 supersedes their teardown-first, install-and-rerun release procedure;
the historical evidence remains unchanged.

An application target in a work-order heading that is strictly below the latest
release is a successful no-release closeout. The command reports remaining
in-flight orders and cleanup blockers rather than publishing backwards. An equal version is
idempotent only when the existing validated annotated tag names that exact
commit; any conflict refuses. An operator who deliberately defers an otherwise
eligible release records the reason in a reviewed durable artifact; absence of a
tag alone must not leave the milestone's publication state ambiguous.

Each published release also carries layered patch notes. Lead with the release's
visible payoff and a short explanation of why it matters; isolate breaking,
migration, compatibility, security, data-loss, authority, and operator-action
items where they cannot be missed; then group substantive changes by product
area. Collapse low-signal repetition into honest aggregate lines such as
progressive copy, fixture, diagnostic, or visual polish instead of narrating
every touched file. The aggregate must not conceal a behavioral, schema,
compatibility, safety, or recovery change. Link detailed evidence and manifests
for readers who need the full trace.

<!-- dotln-release-history:start -->

Generated by `npm run release -- list --markdown --write` from the local annotated release tags recorded in `docs/control/release-history.json`, newest first. Dates are the tags' UTC dates; the classification is each tag's step over the previous release its manifest names. The docs check refuses a row that differs from its recorded tag, names a recorded tag this checkout lacks and reports a newer tag without refusing.

| Version | Date | Order | Classification | Components |
| --- | --- | --- | --- | --- |
| `v1.14.0` | 2026-12-13 | [WO-301](../work-orders/WO-301-a-handoff-and-a-judgment-are-records-the-command-validates-phaseresult-v1.md) A handoff and a judgment are records the command validates | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.46.0, console 0.7.0, kernel 0.8.0, skeleton 0.104.0 |
| `v1.13.2` | 2026-12-10 | [WO-299](../work-orders/WO-299-the-status-command-reads-a-long-gate-record-a-tree-at-a-time.md) The status command reads a long gate record a tree at a time | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.46.0, console 0.7.0, kernel 0.8.0, skeleton 0.103.2 |
| `v1.13.1` | 2026-12-09 | [WO-343](../work-orders/WO-343-a-reviewer-is-told-to-publish-in-the-spelling-the-host-admits.md) A reviewer is told to publish in the spelling the host admits | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.46.0, console 0.7.0, kernel 0.8.0, skeleton 0.103.1 |
| `v1.13.0` | 2026-12-09 | [WO-290](../work-orders/WO-290-a-turn-that-leaves-a-dispatch-unfinished-goes-on-once.md) A turn that leaves a dispatch unfinished goes on once | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.46.0, console 0.7.0, kernel 0.8.0, skeleton 0.103.0 |
| `v1.12.0` | 2026-12-07 | [WO-319](../work-orders/WO-319-at-the-second-failed-judgment-a-fresh-planner-and-a-fresh-refuter-re-cut-what-came-back-and-a-judge-says-what-returns-an-order-and-reads-the-repair.md) At the second failed judgment a fresh planner and a fresh refuter re-cut what came back, and a judge says what returns an order and reads the repair | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.46.0, console 0.7.0, kernel 0.8.0, skeleton 0.102.0 |
| `v1.11.0` | 2026-12-07 | [WO-300](../work-orders/WO-300-a-workers-result-is-one-whole-validated-record.md) A worker's result is one whole validated record | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.46.0, console 0.7.0, kernel 0.8.0, skeleton 0.101.0 |
| `v1.10.0` | 2026-12-06 | [WO-342](../work-orders/WO-342-a-session-answers-the-operators-messages-first-and-once-and-a-recorded-session-is-what-passes-it.md) A session answers the operator's messages first and once, and a recorded session is what passes it | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.46.0, console 0.7.0, kernel 0.8.0, skeleton 0.100.0 |
| `v1.9.2` | 2026-12-03 | [WO-341](../work-orders/WO-341-a-prompt-reads-no-gate-evidence-older-than-its-session.md) A prompt reads no gate evidence older than its session | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.45.0, console 0.7.0, kernel 0.8.0, skeleton 0.99.1 |
| `v1.9.1` | 2026-12-02 | [WO-316](../work-orders/WO-316-a-prepared-releases-decision-has-a-title-an-update-that-cannot-finish-names-what-is-in-its-way-and-the-follow-ups-command-says-what-a-request-holds.md) A prepared release's decision has a title, an update that cannot finish names what is in its way, and the follow-ups command says what a request holds | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.45.0, console 0.7.0, kernel 0.8.0, skeleton 0.99.0 |
| `v1.9.0` | 2026-12-02 | [WO-292](../work-orders/WO-292-a-driven-target-phase-can-run-its-orders-checks-and-a-drive-a-guard-stopped-says-so.md) A target worktree's guards follow the launchpad's levels, and a session there reads what the launchpad lets it read | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.45.0, console 0.7.0, kernel 0.8.0, skeleton 0.99.0 |
| `v1.8.1` | 2026-12-01 | [WO-335](../work-orders/WO-335-a-prompt-reports-that-its-session-had-recorded-no-end-to-the-turn-before-it.md) A prompt reports that its session had recorded no end to the turn before it | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.45.0, console 0.7.0, kernel 0.8.0, skeleton 0.98.1 |
| `v1.8.0` | 2026-12-01 | [WO-289](../work-orders/WO-289-a-session-is-told-to-go-on-and-ends-its-turn-only-for-what-the-operator-must-do.md) A session is told to go on, and a turn that ends with work owed is recorded | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.45.0, console 0.7.0, kernel 0.8.0, skeleton 0.98.0 |
| `v1.7.0` | 2026-12-01 | [WO-291](../work-orders/WO-291-a-target-order-starts-from-its-base-branchs-tip-and-its-heading-claims-no-version.md) A target order starts from its base branch's tip, and its heading claims no version | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.45.0, console 0.7.0, kernel 0.8.0, skeleton 0.97.0 |
| `v1.6.0` | 2026-11-30 | [WO-293](../work-orders/WO-293-a-verification-ends-a-repairs-verification-reads-the-repair-and-a-criterion-returned-twice-names-its-ways-out.md) The third failed judgment of an activation holds the order | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.45.0, console 0.6.0, kernel 0.8.0, skeleton 0.96.0 |
| `v1.5.1` | 2026-11-30 | [WO-294](../work-orders/WO-294-main-works-on-an-orders-worktree-whatever-its-configuration-holds-and-a-drive-starts-from-a-checkout-off-main.md) Main works on an order's worktree whatever its configuration holds, and a drive starts from a checkout off main | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.45.0, console 0.6.0, kernel 0.8.0, skeleton 0.95.1 |
| `v1.5.0` | 2026-11-30 | [WO-298](../work-orders/WO-298-a-reviewed-branch-that-was-never-pushed-is-named-and-an-instances-publish-is-not-refused-over-a-sign-off.md) A reviewed branch that was never pushed is named, and an instance's publish is not refused over a sign-off | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.45.0, console 0.6.0, kernel 0.8.0, skeleton 0.95.0 |
| `v1.4.1` | 2026-11-29 | [WO-297](../work-orders/WO-297-a-days-figure-that-is-reached-ends-no-turn.md) A day's figure that is reached ends no turn | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.45.0, console 0.6.0, kernel 0.8.0, skeleton 0.94.1 |
| `v1.4.0` | 2026-11-18 | [WO-287](../work-orders/WO-287-what-an-instance-meets-lands-as-one-order.md) What an instance meets lands as one order | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.45.0, console 0.6.0, kernel 0.8.0, skeleton 0.94.0 |
| `v1.3.0` | 2026-11-17 | [WO-284](../work-orders/WO-284-an-instance-sets-every-time-limit-of-its-gate.md) An instance sets every time limit of its gate in one file, the kit's own figures leave room for a slower machine, and a tree that is already green is not run again | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.44.0, console 0.6.0, kernel 0.8.0, skeleton 0.93.0 |
| `v1.2.0` | 2026-11-16 | [WO-282](../work-orders/WO-282-an-update-leaves-nothing-to-repair-by-hand.md) An instance takes a release without repairing by hand what the update left | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.44.0, console 0.6.0, kernel 0.8.0, skeleton 0.92.0 |
| `v1.1.0` | 2026-11-16 | [WO-281](../work-orders/WO-281-the-kit-guide-is-easy-to-follow.md) The kit guide is easy to follow | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.44.0, console 0.6.0, kernel 0.8.0, skeleton 0.92.0 |
| `v1.0.1` | 2026-11-15 | [WO-277](../work-orders/WO-277-the-starters-commands-page-tells-a-person-every-step.md) The starter's commands page tells a person every step | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.44.0, console 0.6.0, kernel 0.8.0, skeleton 0.91.0 |
| `v1.0.0` | 2026-11-14 | [WO-276](../work-orders/WO-276-the-queue-lands-as-one-order.md) The queue lands as one order | major | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.44.0, console 0.6.0, kernel 0.8.0, skeleton 0.91.0 |
| `v0.122.1` | 2026-11-09 | [WO-260](../work-orders/WO-260-the-kit-runs-on-git-2-31.md) The kit runs on Git 2.31.0 | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.43.0, console 0.5.0, kernel 0.8.0, skeleton 0.90.0 |
| `v0.122.0` | 2026-11-08 | [WO-259](../work-orders/WO-259-committed-words-and-filed-records.md) Committed words and filed records | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.43.0, console 0.5.0, kernel 0.8.0, skeleton 0.89.0 |
| `v0.121.0` | 2026-11-08 | [WO-258](../work-orders/WO-258-an-instances-first-cycle-meets-the-kit.md) An instance's first cycle meets the kit | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.42.1, console 0.5.0, kernel 0.8.0, skeleton 0.88.0 |
| `v0.120.1` | 2026-11-07 | [WO-243](../work-orders/WO-243-closeout-checks-follow-the-repositories-an-order-changed.md) Closeout checks follow the repositories an order changed | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.42.1, console 0.5.0, kernel 0.8.0, skeleton 0.87.1 |
| `v0.120.0` | 2026-11-07 | [WO-242](../work-orders/WO-242-plan-first-mode.md) Plan-first mode | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.42.1, console 0.5.0, kernel 0.8.0, skeleton 0.87.0 |
| `v0.119.0` | 2026-11-06 | [WO-257](../work-orders/WO-257-instance-returns-of-2026-11-03.md) Instance returns of 2026-11-03 to 2026-11-05 | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.42.0, console 0.5.0, kernel 0.8.0, skeleton 0.86.0 |
| `v0.118.0` | 2026-11-06 | [WO-255](../work-orders/WO-255-reviews-find-what-the-complete-run-finds.md) Reviews find what the complete run finds | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.41.0, console 0.5.0, kernel 0.8.0, skeleton 0.85.0 |
| `v0.117.0` | 2026-11-05 | [WO-246](../work-orders/WO-246-the-launchpads-own-pull-requests.md) The launchpad's own pull requests are opened by a helper on origin's repository | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.40.0, console 0.5.0, kernel 0.8.0, skeleton 0.84.0 |
| `v0.116.0` | 2026-11-04 | [WO-254](../work-orders/WO-254-the-hooks-get-out-of-the-operators-way.md) The hooks get out of the operator's way | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.39.0, console 0.5.0, kernel 0.8.0, skeleton 0.83.0 |
| `v0.115.0` | 2026-11-04 | [WO-253](../work-orders/WO-253-temporary-roots-leave-with-the-gate-that-made-them.md) Temporary roots leave with the gate that made them, and a prune is a bounded step | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.38.0, console 0.5.0, kernel 0.8.0, skeleton 0.82.0 |
| `v0.114.0` | 2026-11-03 | [WO-241](../work-orders/WO-241-the-features-file.md) The features file | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.38.0, console 0.5.0, kernel 0.8.0, skeleton 0.81.0 |
| `v0.113.0` | 2026-11-03 | [WO-238](../work-orders/WO-238-a-document-says-what-is-so.md) A document says what is so | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.38.0, console 0.5.0, kernel 0.8.0, skeleton 0.81.0 |
| `v0.112.0` | 2026-11-03 | [WO-252](../work-orders/WO-252-release-close-owns-what-the-kit-wrote.md) Release close owns what the kit wrote | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.37.0, console 0.5.0, kernel 0.8.0, skeleton 0.80.0 |
| `v0.111.1` | 2026-11-02 | [WO-248](../work-orders/WO-248-the-pull-request-table-says-what-its-reader-can-use.md) The pull-request process table says what its reader can use | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.37.0, console 0.5.0, kernel 0.8.0, skeleton 0.79.0 |
| `v0.111.0` | 2026-11-02 | [WO-250](../work-orders/WO-250-reviews-converge-and-every-worker-counts.md) Reviews converge and every worker counts | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.37.0, console 0.5.0, kernel 0.8.0, skeleton 0.79.0 |
| `v0.110.0` | 2026-11-02 | [WO-249](../work-orders/WO-249-criteria-judge-the-product.md) Criteria judge the product | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.36.0, console 0.5.0, kernel 0.8.0, skeleton 0.78.0 |
| `v0.109.0` | 2026-11-02 | [WO-251](../work-orders/WO-251-desktop-control-is-opt-in.md) Desktop control is opt-in | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.36.0, console 0.5.0, kernel 0.8.0, skeleton 0.77.0 |
| `v0.108.0` | 2026-11-02 | [WO-245](../work-orders/WO-245-the-kit-guide-is-a-kit-file.md) The kit's guide is a kit file and the front page is the instance's | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.35.0, console 0.5.0, kernel 0.8.0, skeleton 0.76.0 |
| `v0.107.0` | 2026-11-01 | [WO-237](../work-orders/WO-237-a-closed-order-keeps-its-journals.md) A closed order keeps its journals | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.35.0, console 0.5.0, kernel 0.8.0, skeleton 0.76.0 |
| `v0.106.0` | 2026-11-01 | [WO-247](../work-orders/WO-247-a-driven-codex-order-finishes.md) A driven Codex order finishes | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.35.0, console 0.5.0, kernel 0.8.0, skeleton 0.75.0 |
| `v0.105.0` | 2026-10-31 | [WO-240](../work-orders/WO-240-node-24-beside-node-26.md) Node 24 beside Node 26 | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.34.0, console 0.5.0, kernel 0.8.0, skeleton 0.74.0 |
| `v0.104.0` | 2026-10-31 | [WO-192](../work-orders/WO-192-router-drives-an-order.md) One session drives an order through its whole lifecycle | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.34.0, console 0.5.0, kernel 0.8.0, skeleton 0.74.0 |
| `v0.103.1` | 2026-10-30 | [WO-239](../work-orders/WO-239-release-close-prepares-before-it-loads-and-runs-once.md) Release close prepares before it loads and runs once | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.33.0, console 0.5.0, kernel 0.8.0, skeleton 0.73.1 |
| `v0.103.0` | 2026-10-30 | [WO-235](../work-orders/WO-235-no-artifact-shaped-by-its-predecessor.md) Derive useful artifacts from their contracts and add a document quality pass | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.33.0, console 0.5.0, kernel 0.8.0, skeleton 0.73.0 |
| `v0.102.0` | 2026-10-29 | [WO-234](../work-orders/WO-234-a-dispatch-cannot-run-away.md) A dispatch cannot run away | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.33.0, console 0.5.0, kernel 0.8.0, skeleton 0.72.0 |
| `v0.101.0` | 2026-10-28 | [WO-236](../work-orders/WO-236-executor-edits-the-registered-target-worktree.md) The executor edits the registered target worktree | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.32.0, console 0.5.0, kernel 0.8.0, skeleton 0.71.0 |
| `v0.100.0` | 2026-10-28 | [WO-233](../work-orders/WO-233-dotln-cleans-up-after-itself.md) DotLn cleans up after itself | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.31.0, console 0.5.0, kernel 0.8.0, skeleton 0.70.0 |
| `v0.99.0` | 2026-10-25 | [WO-204](../work-orders/WO-204-source-writer-cleanup-revocation.md) Source-writer containment and requests | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.31.0, console 0.5.0, kernel 0.8.0, skeleton 0.69.0 |
| `v0.98.0` | 2026-10-25 | [WO-232](../work-orders/WO-232-a-release-does-not-break-the-instance.md) A starter release does not break the instance that takes it | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.31.0, console 0.5.0, kernel 0.8.0, skeleton 0.68.0 |
| `v0.97.1` | 2026-10-25 | [WO-231](../work-orders/WO-231-final-review-lint-from-the-described-base.md) The final-review lint of a target order's commits reads the described base | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.31.0, console 0.5.0, kernel 0.8.0, skeleton 0.68.0 |
| `v0.97.0` | 2026-10-24 | [WO-224](../work-orders/WO-224-entropy-reducer-on-a-registered-target.md) The Entropy Reducer reviews a registered target repository or a workstream's repositories | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.31.0, console 0.5.0, kernel 0.8.0, skeleton 0.68.0 |
| `v0.96.1` | 2026-10-24 | [WO-230](../work-orders/WO-230-target-publish-against-the-base-branch.md) A target publish describes the change its pull request shows | patch | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.31.0, console 0.5.0, kernel 0.8.0, skeleton 0.68.0 |
| `v0.96.0` | 2026-10-24 | [WO-080](../work-orders/WO-080-workstream-document-and-index.md) Workstreams from document to board and pilot | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.31.0, console 0.5.0, kernel 0.8.0, skeleton 0.68.0 |
| `v0.95.0` | 2026-10-24 | [WO-220](../work-orders/WO-220-boarded-follow-ups-the-resident-and-the-vertical.md) Boarded follow-ups, batch 4 | minor | beacons 0.1.1, browser-evidence 0.2.0, compiler 0.31.0, console 0.4.8, kernel 0.8.0, skeleton 0.68.0 |
| `v0.94.0` | 2026-10-23 | [WO-219](../work-orders/WO-219-boarded-follow-ups-records-roles-and-the-harness.md) Boarded follow-ups, batch 3 | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.31.0, console 0.4.7, kernel 0.7.0, skeleton 0.67.0 |
| `v0.93.0` | 2026-10-23 | [WO-229](../work-orders/WO-229-host-lane-visibility.md) A gate says who it waited for | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.30.0, console 0.4.6, kernel 0.6.0, skeleton 0.66.0 |
| `v0.92.0` | 2026-10-23 | [WO-225](../work-orders/WO-225-console-host-contracts.md) The console's host contracts for an instance's browser shell | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.30.0, console 0.4.6, kernel 0.6.0, skeleton 0.66.0 |
| `v0.91.0` | 2026-10-23 | [WO-227](../work-orders/WO-227-outward-publication-as-intended.md) Outward publication reads as the operator intended | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.30.0, console 0.4.5, kernel 0.6.0, skeleton 0.65.0 |
| `v0.90.0` | 2026-10-22 | [WO-226](../work-orders/WO-226-kit-runtime-after-an-update.md) An instance's kit works after its update without a hand step | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.30.0, console 0.4.5, kernel 0.6.0, skeleton 0.65.0 |
| `v0.89.0` | 2026-10-21 | [WO-217](../work-orders/WO-217-boarded-follow-ups-the-gate.md) Boarded follow-ups, batch 1 | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.29.0, console 0.4.4, kernel 0.6.0, skeleton 0.64.0 |
| `v0.88.0` | 2026-10-21 | [WO-223](../work-orders/WO-223-an-instance-takes-a-starter-update.md) An instance with moved target records takes a starter update and publishes under it without a step the kit did not name | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.28.0, console 0.4.3, kernel 0.6.0, skeleton 0.63.1 |
| `v0.87.0` | 2026-10-20 | [WO-218](../work-orders/WO-218-boarded-follow-ups-the-instance-and-publication.md) Boarded follow-ups, batch 2 | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.28.0, console 0.4.3, kernel 0.6.0, skeleton 0.63.0 |
| `v0.86.0` | 2026-10-19 | [WO-222](../work-orders/WO-222-the-complete-run-fits-the-machine.md) The complete run fits the machine | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.1, console 0.4.2, kernel 0.6.0, skeleton 0.62.0 |
| `v0.85.0` | 2026-10-19 | [WO-221](../work-orders/WO-221-target-order-without-an-operator-step.md) A registered target order runs under each host's default restrictive mode and closes without an operator step | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.1, console 0.4.2, kernel 0.6.0, skeleton 0.61.0 |
| `v0.84.0` | 2026-10-18 | [WO-216](../work-orders/WO-216-no-gate-fails-late-on-bookkeeping.md) No gate fails late on bookkeeping | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.1, console 0.4.2, kernel 0.6.0, skeleton 0.60.0 |
| `v0.83.0` | 2026-10-17 | [WO-213](../work-orders/WO-213-private-paths-in-every-record.md) Private paths stay out of every committed record | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.1, console 0.4.2, kernel 0.6.0, skeleton 0.59.1 |
| `v0.82.0` | 2026-10-15 | [WO-210](../work-orders/WO-210-instance-orders-reach-release-close.md) An instance's own orders, a registered target's among them, publish and reach release close | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.0, console 0.4.2, kernel 0.6.0, skeleton 0.59.0 |
| `v0.81.0` | 2026-10-14 | [WO-215](../work-orders/WO-215-release-close-refreshes-the-starter.md) Core's release close refreshes DotLn-Enterprise-Starter | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.0, console 0.4.2, kernel 0.6.0, skeleton 0.59.0 |
| `v0.80.0` | 2026-10-13 | [WO-118](../work-orders/WO-118-resident-owned-loop-from-starter.md) The resident-owned loop from a starter instance | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.0, console 0.4.2, kernel 0.6.0, skeleton 0.58.1 |
| `v0.79.0` | 2026-10-13 | [WO-203](../work-orders/WO-203-update-preview.md) Update preview | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.0, console 0.4.2, kernel 0.6.0, skeleton 0.58.0 |
| `v0.78.0` | 2026-10-12 | [WO-202](../work-orders/WO-202-planning-machinery-runs-in-an-instance.md) The planning machinery runs in an instance | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.0, console 0.4.2, kernel 0.6.0, skeleton 0.58.0 |
| `v0.77.0` | 2026-10-12 | [WO-201](../work-orders/WO-201-export-runs-core-suites.md) The export runs core's suites | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.0, console 0.4.2, kernel 0.6.0, skeleton 0.58.0 |
| `v0.76.1` | 2026-10-12 | [WO-200](../work-orders/WO-200-pinned-collector-bytes-observed.md) Pinned collector bytes are watched where they change | patch | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.0, console 0.4.2, kernel 0.6.0, skeleton 0.58.0 |
| `v0.76.0` | 2026-10-12 | [WO-076](../work-orders/WO-076-instance-build-overlay.md) Instance build overlay | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.27.0, console 0.4.2, kernel 0.6.0, skeleton 0.58.0 |
| `v0.75.0` | 2026-10-11 | [WO-072](../work-orders/WO-072-target-worktree-lifecycle.md) Target worktree lifecycle | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.26.0, console 0.4.2, kernel 0.6.0, skeleton 0.57.2 |
| `v0.74.3` | 2026-10-11 | [WO-078](../work-orders/WO-078-sibling-registry.md) Sibling registry and export receipts | patch | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.26.0, console 0.4.2, kernel 0.6.0, skeleton 0.57.2 |
| `v0.74.2` | 2026-10-11 | [WO-191](../work-orders/WO-191-reader-profiles.md) What DotLn publishes is written to a committed reader profile per surface, chosen from examples and scored by fresh readers | patch | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.26.0, console 0.4.2, kernel 0.6.0, skeleton 0.57.2 |
| `v0.74.1` | 2026-10-10 | [WO-189](../work-orders/WO-189-front-page.md) The front page is rewritten once from what it already says well, chosen by the operator from three candidates, and then guarded so that an order cannot append to it | patch | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.26.0, console 0.4.2, kernel 0.6.0, skeleton 0.57.1 |
| `v0.74.0` | 2026-10-10 | [WO-077](../work-orders/WO-077-launchpad-export-update.md) Launchpad export update | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.26.0, console 0.4.2, kernel 0.6.0, skeleton 0.57.1 |
| `v0.73.1` | 2026-10-10 | [WO-198](../work-orders/WO-198-a-worktree-gate-names-what-moved.md) A worktree's gate judges only what its branch can see, records the shared refs it saw, and names the ones that moved when a task fails | patch | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.26.0, console 0.4.2, kernel 0.6.0, skeleton 0.57.1 |
| `v0.73.0` | 2026-10-09 | [WO-073](../work-orders/WO-073-repository-class-and-profile.md) Repository class and profile documents | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.26.0, console 0.4.2, kernel 0.6.0, skeleton 0.57.0 |
| `v0.72.0` | 2026-10-09 | [WO-075](../work-orders/WO-075-kit-runtime-and-bundle.md) Kit runtime and harness bundle in the export | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.26.0, console 0.4.2, kernel 0.6.0, skeleton 0.56.0 |
| `v0.71.1` | 2026-10-09 | [WO-190](../work-orders/WO-190-index-and-roadmap-show-the-work-ahead.md) The work-order index and the roadmap lead with the work ahead, in one sequence; history moves to a companion page | patch | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.26.0, console 0.4.2, kernel 0.6.0, skeleton 0.56.0 |
| `v0.71.0` | 2026-10-09 | [WO-188](../work-orders/WO-188-boarded-machinery-items.md) Twenty-four boarded machinery items in one order | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.26.0, console 0.4.1, kernel 0.6.0, skeleton 0.56.0 |
| `v0.70.0` | 2026-10-09 | [WO-074](../work-orders/WO-074-launchpad-export-kit.md) Launchpad export kit | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.25.5, console 0.4.0, kernel 0.6.0, skeleton 0.55.1 |
| `v0.69.2` | 2026-10-08 | [WO-199](../work-orders/WO-199-the-vertical-survives-an-interrupt.md) The vertical survives an interrupt and a host crash | patch | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.25.5, console 0.4.0, kernel 0.6.0, skeleton 0.55.1 |
| `v0.69.1` | 2026-10-08 | [WO-197](../work-orders/WO-197-slow-suites-back-to-their-medians.md) Three gate tasks that grew past their thirty-day medians are brought back at their cause, and the vertical suite's slowest cases are named | patch | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.25.5, console 0.4.0, kernel 0.6.0, skeleton 0.55.0 |
| `v0.69.0` | 2026-10-07 | [WO-196](../work-orders/WO-196-the-handoff-is-one-command.md) The handoff is one command | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.25.4, console 0.4.0, kernel 0.6.0, skeleton 0.55.0 |
| `v0.68.0` | 2026-10-07 | [WO-112](../work-orders/WO-112-core-run-loop-proof.md) The loop from core | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.25.3, console 0.4.0, kernel 0.6.0, skeleton 0.54.0 |
| `v0.67.1` | 2026-10-06 | [WO-187](../work-orders/WO-187-verification-attacks-and-reviews.md) Verification attacks the change and reviews the implementation; the executor self-reviews first; what final review still finds is counted | patch | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.25.3, console 0.4.0, kernel 0.6.0, skeleton 0.53.1 |
| `v0.67.0` | 2026-10-05 | [WO-123](../work-orders/WO-123-vertical-composition.md) &#96;dotln vertical&#96; composition | minor | beacons 0.1.1, browser-evidence 0.1.0, compiler 0.25.2, console 0.4.0, kernel 0.6.0, skeleton 0.53.0 |
| `v0.66.3` | 2026-10-05 | [WO-186](../work-orders/WO-186-gate-time-follows-the-change.md) Gate time goes where the change is | patch | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.25.2, console 0.4.0, kernel 0.6.0, skeleton 0.52.3 |
| `v0.66.2` | 2026-10-04 | [WO-195](../work-orders/WO-195-roles-finish-what-was-dispatched.md) Roles finish what the operator dispatched | patch | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.25.1, console 0.4.0, kernel 0.6.0, skeleton 0.52.2 |
| `v0.66.1` | 2026-10-04 | [WO-185](../work-orders/WO-185-no-order-can-exhaust-the-host.md) No order can exhaust the host | patch | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.25.0, console 0.4.0, kernel 0.6.0, skeleton 0.52.1 |
| `v0.66.0` | 2026-10-03 | [WO-184](../work-orders/WO-184-seams-before-the-vertical.md) The seams the vertical inherits are settled in one order before it is composed | minor | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.25.0, console 0.4.0, kernel 0.6.0, skeleton 0.52.0 |
| `v0.65.0` | 2026-10-02 | [WO-062](../work-orders/WO-062-github-issue-source-adapter.md) GitHub Issue source adapter | minor | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.24.0, console 0.4.0, kernel 0.6.0, skeleton 0.51.0 |
| `v0.64.1` | 2026-10-02 | [WO-107](../work-orders/WO-107-profiling-baseline.md) Deterministic profiling harness and first baseline observation corpus | patch | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.24.0, console 0.4.0, kernel 0.6.0, skeleton 0.50.0 |
| `v0.64.0` | 2026-10-02 | [WO-124](../work-orders/WO-124-impact-surfaces-derivation.md) Impact surfaces derivation | minor | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.24.0, console 0.4.0, kernel 0.6.0, skeleton 0.50.0 |
| `v0.63.1` | 2026-10-02 | [WO-179](../work-orders/WO-179-role-text-carries-the-confirmed-corrections.md) Role text carries the corrections the survey confirmed | patch | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.23.0, console 0.4.0, kernel 0.6.0, skeleton 0.49.2 |
| `v0.63.0` | 2026-10-01 | [WO-061](../work-orders/WO-061-story-contract-compile.md) StoryContract compile | minor | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.23.0, console 0.4.0, kernel 0.6.0, skeleton 0.49.1 |
| `v0.62.0` | 2026-10-01 | [WO-182](../work-orders/WO-182-deliverable-ready-conjunction.md) Deliverable-ready conjunction | minor | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.22.1, console 0.4.0, kernel 0.6.0, skeleton 0.49.1 |
| `v0.61.3` | 2026-10-01 | [WO-177](../work-orders/WO-177-spawned-agents-run-the-pinned-models.md) Spawned agents run the pinned models | patch | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.22.1, console 0.4.0, kernel 0.6.0, skeleton 0.49.1 |
| `v0.61.2` | 2026-10-01 | [WO-178](../work-orders/WO-178-the-record-holds-what-the-operator-sees.md) The record holds what the operator sees | patch | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.22.1, console 0.4.0, kernel 0.6.0, skeleton 0.49.1 |
| `v0.61.1` | 2026-10-01 | [WO-105](../work-orders/WO-105-crash-shape-corpus.md) Crash-shape corpus | patch | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.22.0, console 0.4.0, kernel 0.6.0, skeleton 0.49.0 |
| `v0.61.0` | 2026-10-01 | [WO-181](../work-orders/WO-181-independent-review-episode.md) Independent review episode | minor | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.22.0, console 0.4.0, kernel 0.6.0, skeleton 0.49.0 |
| `v0.60.3` | 2026-10-01 | [WO-102](../work-orders/WO-102-cadence-corpus.md) Cadence virtual-time grid sweep and golden vector corpus | patch | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.21.0, console 0.4.0, kernel 0.6.0, skeleton 0.48.0 |
| `v0.60.2` | 2026-10-01 | [WO-103](../work-orders/WO-103-authority-outbox-corpus.md) Authorization guard and outbox factorial decision-table corpus | patch | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.21.0, console 0.4.0, kernel 0.6.0, skeleton 0.48.0 |
| `v0.60.1` | 2026-10-01 | [WO-176](../work-orders/WO-176-release-close-finishes-on-the-handoff.md) Release close finishes on the handoff's word | patch | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.21.0, console 0.4.0, kernel 0.6.0, skeleton 0.48.0 |
| `v0.60.0` | 2026-10-01 | [WO-180](../work-orders/WO-180-baseline-witness-before-any-change.md) Baseline witness before any change | minor | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.21.0, console 0.4.0, kernel 0.6.0, skeleton 0.48.0 |
| `v0.59.0` | 2026-10-01 | [WO-059](../work-orders/WO-059-playwright-evidence-adapter.md) Playwright evidence adapter | minor | beacons 0.1.0, browser-evidence 0.1.0, compiler 0.21.0, console 0.4.0, kernel 0.6.0, skeleton 0.47.2 |
| `v0.58.2` | 2026-10-01 | [WO-175](../work-orders/WO-175-reopening-conditions-report-themselves.md) A numeric reopening condition reports itself | patch | beacons 0.1.0, compiler 0.21.0, console 0.4.0, kernel 0.6.0, skeleton 0.47.1 |
| `v0.58.1` | 2026-09-30 | [WO-174](../work-orders/WO-174-gate-rows-cover-what-suites-read.md) A passing gate row stands for what its suites read and execute | patch | beacons 0.1.0, compiler 0.21.0, console 0.4.0, kernel 0.6.0, skeleton 0.47.0 |
| `v0.58.0` | 2026-09-30 | [WO-058](../work-orders/WO-058-visual-and-network-claim-types.md) &#96;verification-v1&#96; gains &#96;visual&#96; and &#96;network&#96; claim types with witness rules | minor | beacons 0.1.0, compiler 0.21.0, console 0.4.0, kernel 0.6.0, skeleton 0.47.0 |
| `v0.57.0` | 2026-09-30 | [WO-066](../work-orders/WO-066-review-comment-resolution-loop.md) Review-comment resolution loop | minor | beacons 0.1.0, compiler 0.20.0, console 0.4.0, kernel 0.6.0, skeleton 0.46.0 |
| `v0.56.4` | 2026-09-30 | [WO-057](../work-orders/WO-057-browser-runtime-truth.md) Browser runtime truth | patch | beacons 0.1.0, compiler 0.20.0, console 0.4.0, kernel 0.6.0, skeleton 0.45.2 |
| `v0.56.3` | 2026-09-30 | [WO-087](../work-orders/WO-087-roadmap-split.md) Candidates leave the roadmap | patch | beacons 0.1.0, compiler 0.20.0, console 0.4.0, kernel 0.6.0, skeleton 0.45.2 |
| `v0.56.2` | 2026-09-29 | [WO-172](../work-orders/WO-172-failures-reach-planning.md) Failures reach planning | patch | beacons 0.1.0, compiler 0.20.0, console 0.4.0, kernel 0.6.0, skeleton 0.45.2 |
| `v0.56.1` | 2026-09-29 | [WO-086](../work-orders/WO-086-generated-release-history.md) Generated release history | patch | beacons 0.1.0, compiler 0.20.0, console 0.4.0, kernel 0.6.0, skeleton 0.45.1 |
| `v0.56.0` | 2026-09-29 | [WO-117](../work-orders/WO-117-console-live-host.md) Console live host | minor | beacons 0.1.0, compiler 0.20.0, console 0.4.0, kernel 0.6.0, skeleton 0.45.1 |
| `v0.55.0` | 2026-09-29 | [WO-065](../work-orders/WO-065-pull-request-state-observation.md) Pull-request state observation | minor | beacons 0.1.0, compiler 0.20.0, console 0.3.1, kernel 0.6.0, skeleton 0.45.0 |
| `v0.54.0` | 2026-09-29 | [WO-116](../work-orders/WO-116-audit-projection-served.md) Audit projection served | minor | beacons 0.1.0, compiler 0.20.0, console 0.3.1, kernel 0.6.0, skeleton 0.45.0 |
| `v0.53.2` | 2026-09-28 | [WO-173](../work-orders/WO-173-handoff-states-what-it-knows.md) A handoff states what it knows | patch | beacons 0.1.0, compiler 0.20.0, console 0.3.1, kernel 0.6.0, skeleton 0.44.4 |
| `v0.53.1` | 2026-09-28 | [WO-167](../work-orders/WO-167-execution-guide-folded.md) The execution guide folded | patch | beacons 0.1.0, compiler 0.20.0, console 0.3.1, kernel 0.6.0, skeleton 0.44.3 |
| `v0.53.0` | 2026-09-28 | [WO-060](../work-orders/WO-060-source-bundle-contract.md) SourceBundle v1 | minor | beacons 0.1.0, compiler 0.20.0, console 0.3.1, kernel 0.6.0, skeleton 0.44.3 |
| `v0.52.10` | 2026-09-28 | [WO-162](../work-orders/WO-162-in-unit-helper-reuse.md) Reduce, reuse, recycle inside the scripts unit | patch | beacons 0.1.0, compiler 0.19.4, console 0.3.1, kernel 0.6.0, skeleton 0.44.3 |
| `v0.52.9` | 2026-09-28 | [WO-163](../work-orders/WO-163-5s-sort-and-set-in-order.md) 5S on the launchpad, Sort and Set in order | patch | beacons 0.1.0, compiler 0.19.3, console 0.3.1, kernel 0.6.0, skeleton 0.44.3 |
| `v0.52.8` | 2026-09-27 | [WO-170](../work-orders/WO-170-meter-keeps-what-sessions-observed.md) The meter keeps what an order's sessions observed and counts the operator's directions | patch | beacons 0.1.0, compiler 0.19.3, console 0.3.1, kernel 0.6.0, skeleton 0.44.3 |
| `v0.52.7` | 2026-09-27 | [WO-164](../work-orders/WO-164-constant-process-console-collection.md) Constant-process console collection | patch | beacons 0.1.0, compiler 0.19.3, console 0.3.1, kernel 0.6.0, skeleton 0.44.3 |
| `v0.52.6` | 2026-09-27 | [WO-171](../work-orders/WO-171-prune-apply-finishes.md) Prune apply finishes | patch | beacons 0.1.0, compiler 0.19.3, console 0.3.0, kernel 0.6.0, skeleton 0.44.3 |
| `v0.52.5` | 2026-09-27 | [WO-168](../work-orders/WO-168-printed-path-exists.md) A printed path exists | patch | beacons 0.1.0, compiler 0.19.3, console 0.3.0, kernel 0.6.0, skeleton 0.44.3 |
| `v0.52.4` | 2026-09-27 | [WO-169](../work-orders/WO-169-followups-reach-their-seam.md) Follow-ups reach the order that opens their seam | patch | beacons 0.1.0, compiler 0.19.2, console 0.3.0, kernel 0.6.0, skeleton 0.44.2 |
| `v0.52.3` | 2026-09-26 | [WO-166](../work-orders/WO-166-session-boundaries.md) Session boundaries | patch | beacons 0.1.0, compiler 0.19.2, console 0.3.0, kernel 0.6.0, skeleton 0.44.2 |
| `v0.52.2` | 2026-09-26 | [WO-085](../work-orders/WO-085-spec-receipt-boundary.md) Product documents stop accreting | patch | beacons 0.1.0, compiler 0.19.1, console 0.3.0, kernel 0.6.0, skeleton 0.44.1 |
| `v0.52.1` | 2026-09-26 | [WO-165](../work-orders/WO-165-entropy-review-route-agreement.md) The Entropy Reducer's route and its compiled authority agree | patch | beacons 0.1.0, compiler 0.19.1, console 0.3.0, kernel 0.6.0, skeleton 0.44.1 |
| `v0.52.0` | 2026-09-26 | [WO-115](../work-orders/WO-115-console-parity-contract.md) Console parity contract | minor | beacons 0.1.0, compiler 0.19.1, console 0.3.0, kernel 0.6.0, skeleton 0.44.0 |
| `v0.51.1` | 2026-09-26 | [WO-070](../work-orders/WO-070-beacon-portability.md) Beacon portability | patch | beacons 0.1.0, compiler 0.19.1, console 0.2.0, kernel 0.6.0, skeleton 0.43.2 |
| `v0.51.0` | 2026-09-25 | [WO-160](../work-orders/WO-160-wo111-machinery-followups.md) The machinery WO-111 exposed, fixed in one order | minor | compiler 0.19.1, console 0.2.0, kernel 0.6.0, skeleton 0.43.1 |
| `v0.50.0` | 2026-09-25 | [WO-161](../work-orders/WO-161-sandbox-vocabulary.md) Sandbox vocabulary made true | minor | compiler 0.19.1, console 0.2.0, kernel 0.6.0, skeleton 0.43.0 |
| `v0.49.0` | 2026-09-25 | [WO-158](../work-orders/WO-158-lifecycle-off-ramps.md) Lifecycle off-ramps | minor | compiler 0.19.0, console 0.2.0, kernel 0.6.0, skeleton 0.42.0 |
| `v0.48.0` | 2026-09-25 | [WO-159](../work-orders/WO-159-codex-episode-isolation.md) Codex episode isolation | minor | compiler 0.18.0, console 0.2.0, kernel 0.6.0, skeleton 0.41.0 |
| `v0.47.1` | 2026-09-25 | [WO-111](../work-orders/WO-111-unattended-live-proof.md) The unattended hour | patch | compiler 0.18.0, console 0.2.0, kernel 0.6.0, skeleton 0.40.0 |
| `v0.47.0` | 2026-09-24 | [WO-114](../work-orders/WO-114-runtime-status-projection.md) Runtime status projection | minor | compiler 0.18.0, console 0.2.0, kernel 0.6.0, skeleton 0.40.0 |
| `v0.46.2` | 2026-09-24 | [WO-156](../work-orders/WO-156-plan-check-sub-second.md) plan check in the sub-second band | patch | compiler 0.18.0, console 0.1.11, kernel 0.6.0, skeleton 0.39.1 |
| `v0.46.1` | 2026-09-24 | [WO-155](../work-orders/WO-155-single-source-floor.md) Single-source floor and a cold-start trend | patch | compiler 0.18.0, console 0.1.11, kernel 0.6.0, skeleton 0.39.1 |
| `v0.46.0` | 2026-09-24 | [WO-154](../work-orders/WO-154-evidence-editions-by-reference.md) Evidence editions keyed by behavior and recorded by reference | minor | compiler 0.18.0, console 0.1.11, kernel 0.6.0, skeleton 0.39.0 |
| `v0.45.1` | 2026-09-24 | [WO-153](../work-orders/WO-153-codex-session-entry-advisory.md) Codex session entry advisory | patch | compiler 0.17.0, console 0.1.10, kernel 0.6.0, skeleton 0.38.1 |
| `v0.45.0` | 2026-09-24 | [WO-157](../work-orders/WO-157-closeout-followups.md) Closeout follow-ups, one order | minor | compiler 0.17.0, console 0.1.10, kernel 0.6.0, skeleton 0.38.0 |
| `v0.44.0` | 2026-09-22 | [WO-100](../work-orders/WO-100-preauthorized-portfolio.md) Preauthorized portfolio and work derivation | minor | compiler 0.17.0, console 0.1.9, kernel 0.6.0, skeleton 0.37.0 |
| `v0.43.0` | 2026-09-22 | [WO-064](../work-orders/WO-064-target-publish.md) Target publish | minor | compiler 0.17.0, console 0.1.8, kernel 0.6.0, skeleton 0.36.0 |
| `v0.42.0` | 2026-09-22 | [WO-151](../work-orders/WO-151-entropy-reducer-dispatch.md) Entropy Reducer dispatch | minor | compiler 0.17.0, console 0.1.8, kernel 0.6.0, skeleton 0.36.0 |
| `v0.41.1` | 2026-09-22 | [WO-152](../work-orders/WO-152-mission-check-schema-ids.md) Mission-check schema without duplicate ids | patch | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.35.1 |
| `v0.41.0` | 2026-09-22 | [WO-120](../work-orders/WO-120-derived-work-identity.md) Derived work identity | minor | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.35.0 |
| `v0.40.3` | 2026-09-22 | [WO-063](../work-orders/WO-063-outward-artifact-lint.md) Outward-artifact lint | patch | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.34.2 |
| `v0.40.2` | 2026-09-22 | [WO-149](../work-orders/WO-149-codex-sessions-begin.md) Codex sessions begin | patch | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.34.2 |
| `v0.40.1` | 2026-09-21 | [WO-147](../work-orders/WO-147-resident-lock-contention.md) Resident lock contention | patch | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.34.1 |
| `v0.40.0` | 2026-09-21 | [WO-148](../work-orders/WO-148-resident-binding.md) Bind a resident to the active order | minor | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.34.0 |
| `v0.39.0` | 2026-09-21 | [WO-150](../work-orders/WO-150-tinkerer-economy-default.md) Tinkerer economy on by default | minor | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.34.0 |
| `v0.38.1` | 2026-09-21 | [WO-138](../work-orders/WO-138-local-model-role-qualification.md) Local-model role qualification pilot | patch | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.33.1 |
| `v0.38.0` | 2026-09-21 | [WO-071](../work-orders/WO-071-registered-target-repositories.md) Registered target repositories | minor | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.33.1 |
| `v0.37.2` | 2026-09-21 | [WO-069](../work-orders/WO-069-configuration-root.md) Configuration root | patch | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.33.1 |
| `v0.37.1` | 2026-09-21 | [WO-079](../work-orders/WO-079-worktree-sync.md) Worktree integrate | patch | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.33.1 |
| `v0.37.0` | 2026-09-20 | [WO-099](../work-orders/WO-099-mission-check.md) Mission check | minor | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.33.0 |
| `v0.36.0` | 2026-09-20 | [WO-110](../work-orders/WO-110-local-model-transport.md) Local-model transport | minor | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.32.0 |
| `v0.35.1` | 2026-09-20 | [WO-090](../work-orders/WO-090-shorter-cold-start.md) Shorter cold start | patch | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.31.0 |
| `v0.35.0` | 2026-09-20 | [WO-146](../work-orders/WO-146-copilot-cli-harness.md) Copilot CLI as an operator-launched harness | minor | compiler 0.17.0, console 0.1.7, kernel 0.6.0, skeleton 0.31.0 |
| `v0.34.0` | 2026-09-20 | [WO-145](../work-orders/WO-145-tinkerer-economy-experiment.md) Tinkerer, first experiment | minor | compiler 0.16.0, console 0.1.7, kernel 0.6.0, skeleton 0.30.0 |
| `v0.33.2` | 2026-09-20 | [WO-056](../work-orders/WO-056-live-verification-and-repair.md) Live blinded verification and repair | patch | compiler 0.16.0, console 0.1.7, kernel 0.6.0, skeleton 0.29.2 |
| `v0.33.1` | 2026-09-20 | [WO-140](../work-orders/WO-140-gate-sandbox-preflight.md) Gate sandbox preflight and usage readback | patch | compiler 0.16.0, console 0.1.7, kernel 0.6.0, skeleton 0.29.1 |
| `v0.33.0` | 2026-09-20 | [WO-144](../work-orders/WO-144-outside-project-write-grant.md) Outside-project writes need a grant | minor | compiler 0.16.0, console 0.1.7, kernel 0.6.0, skeleton 0.29.0 |
| `v0.32.1` | 2026-09-19 | [WO-143](../work-orders/WO-143-resident-lock-recovery.md) Resident lock recovery | patch | compiler 0.15.0, console 0.1.7, kernel 0.6.0, skeleton 0.28.1 |
| `v0.32.0` | 2026-09-19 | [WO-142](../work-orders/WO-142-outstanding-cleanup.md) Outstanding cleanup | minor | compiler 0.15.0, console 0.1.7, kernel 0.6.0, skeleton 0.28.0 |
| `v0.31.2` | 2026-09-19 | [WO-084](../work-orders/WO-084-ledger-order-and-index.md) Ledger order and index | patch | compiler 0.14.0, console 0.1.6, kernel 0.5.0, skeleton 0.27.0 |
| `v0.31.1` | 2026-09-19 | [WO-137](../work-orders/WO-137-local-runner-readiness.md) Local runner readiness | patch | compiler 0.14.0, console 0.1.6, kernel 0.5.0, skeleton 0.27.0 |
| `v0.31.0` | 2026-09-19 | [WO-055](../work-orders/WO-055-repair-continuation.md) Repair continuation | minor | compiler 0.14.0, console 0.1.6, kernel 0.5.0, skeleton 0.27.0 |
| `v0.30.0` | 2026-09-18 | [WO-054](../work-orders/WO-054-verification-over-real-worktree.md) Verification over a real worktree | minor | compiler 0.14.0, console 0.1.6, kernel 0.5.0, skeleton 0.26.0 |
| `v0.29.5` | 2026-09-18 | [WO-139](../work-orders/WO-139-subagent-cap.md) Subagent admission cap | patch | compiler 0.13.2, console 0.1.6, kernel 0.5.0, skeleton 0.25.4 |
| `v0.29.4` | 2026-09-18 | [WO-135](../work-orders/WO-135-capability-id-admission.md) Planning-gate corrections | patch | compiler 0.13.1, console 0.1.6, kernel 0.5.0, skeleton 0.25.3 |
| `v0.29.3` | 2026-09-18 | [WO-053](../work-orders/WO-053-first-external-source-change.md) The first external source change | patch | compiler 0.13.0, console 0.1.6, kernel 0.5.0, skeleton 0.25.2 |
| `v0.29.2` | 2026-09-17 | [WO-136](../work-orders/WO-136-authority-enforcement-boundary.md) Authority enforcement boundary | patch | compiler 0.13.0, console 0.1.6, kernel 0.5.0, skeleton 0.25.1 |
| `v0.29.1` | 2026-09-17 | [WO-141](../work-orders/WO-141-no-guessing-enforced.md) No guessing, enforced without gating the operator | patch | compiler 0.13.0, console 0.1.6, kernel 0.5.0, skeleton 0.25.1 |
| `v0.29.0` | 2026-09-17 | [WO-122](../work-orders/WO-122-actor-catalog-cli-and-human.md) Actor catalog, second slice | minor | compiler 0.13.0, console 0.1.6, kernel 0.5.0, skeleton 0.25.0 |
| `v0.28.0` | 2026-09-17 | [WO-052](../work-orders/WO-052-source-change-host.md) Source-change host | minor | compiler 0.13.0, console 0.1.6, kernel 0.5.0, skeleton 0.24.0 |
| `v0.27.0` | 2026-09-17 | [WO-121](../work-orders/WO-121-presence-signals-with-origin.md) Presence signals with origin | minor | compiler 0.13.0, console 0.1.6, kernel 0.5.0, skeleton 0.23.0 |
| `v0.26.0` | 2026-09-17 | [WO-119](../work-orders/WO-119-executable-discovery-producer.md) Executable discovery producer | minor | compiler 0.12.0, console 0.1.6, kernel 0.5.0, skeleton 0.22.0 |
| `v0.25.0` | 2026-09-16 | [WO-049](../work-orders/WO-049-target-worktree-bundle.md) Target-worktree harness bundle | minor | compiler 0.12.0, console 0.1.6, kernel 0.5.0, skeleton 0.21.0 |
| `v0.24.0` | 2026-09-16 | [WO-051](../work-orders/WO-051-source-change-transport-profile.md) Source-change writer request and transport profile | minor | compiler 0.11.2, console 0.1.6, kernel 0.5.0, skeleton 0.20.0 |
| `v0.23.0` | 2026-09-16 | [WO-134](../work-orders/WO-134-planning-pass-selection.md) Planning-pass selection; [WO-068](../work-orders/WO-068-resident-host.md) Resident host | minor | compiler 0.11.2, console 0.1.6, kernel 0.5.0, skeleton 0.19.0 |
| `v0.22.1` | 2026-09-16 | [WO-133](../work-orders/WO-133-stand-down-residue.md) Stand-down residue | patch | compiler 0.11.2, console 0.1.6, kernel 0.5.0, skeleton 0.18.4 |
| `v0.22.0` | 2026-09-16 | [WO-047](../work-orders/WO-047-replay-environment-projector.md) Replay takes an explicit environment projector | minor | compiler 0.11.1, console 0.1.6, kernel 0.5.0, skeleton 0.18.3 |
| `v0.21.2` | 2026-09-16 | [WO-050](../work-orders/WO-050-reactor-typed-state-slices.md) The skeleton reactor's state splits into typed slices behind one decider, with every recorded trace byte-identical, so the next host branch lands in its own slice | patch | compiler 0.11.1, console 0.1.6, kernel 0.4.0, skeleton 0.18.2 |
| `v0.21.1` | 2026-09-16 | [WO-048](../work-orders/WO-048-worker-host-on-disk-decode.md) Every on-disk value the worker and verification hosts trust is decoded positively before dispatch, and malformed state refuses without partial execution | patch | compiler 0.11.1, console 0.1.6, kernel 0.4.0, skeleton 0.18.1 |
| `v0.21.0` | 2026-09-15 | [WO-046](../work-orders/WO-046-executable-program-split.md) The executable program grammar is a type | minor | compiler 0.11.1, console 0.1.6, kernel 0.4.0, skeleton 0.18.0 |
| `v0.20.0` | 2026-09-15 | [WO-045](../work-orders/WO-045-store-and-hook-input-decoders.md) Positive decoders for the kernel event log and the harness hook input | minor | compiler 0.11.1, console 0.1.6, kernel 0.3.0, skeleton 0.17.0 |
| `v0.19.0` | 2026-09-15 | [WO-067](../work-orders/WO-067-presence-policy-compiled.md) PresencePolicy compiled | minor | compiler 0.11.0, console 0.1.6, kernel 0.2.1, skeleton 0.16.0 |
| `v0.18.0` | 2026-09-15 | [WO-132](../work-orders/WO-132-machinery-stand-down.md) Machinery stand-down | minor | compiler 0.10.0, console 0.1.6, kernel 0.2.1, skeleton 0.16.0 |
| `v0.17.7` | 2026-09-15 | [WO-044](../work-orders/WO-044-writing-worker-harness-truth.md) Writing-worker and unattended-launch harness truth; [WO-131](../work-orders/WO-131-remaining-suites-under-replica.md) Every remaining reusable suite is declared and executed in its replica or retained with a reason, so a document-only change composes the full gate to the build, preparation, the live checks and the current-tree checks | patch | compiler 0.9.3, console 0.1.5, kernel 0.2.1, skeleton 0.15.12 |
| `v0.17.5` | 2026-09-13 | [WO-130](../work-orders/WO-130-declared-suite-inputs-replica.md) Narrowed suites execute inside a replica of their declared inputs, so an undeclared file cannot influence any run, and the package suites stop re-executing for source they never read | patch | compiler 0.9.1, console 0.1.5, kernel 0.2.1, skeleton 0.15.9 |
| `v0.17.4` | 2026-09-13 | [WO-129](../work-orders/WO-129-suite-evidence-input-identity.md) Suite evidence keyed by declared inputs | patch | compiler 0.9.1, console 0.1.5, kernel 0.2.1, skeleton 0.15.4 |
| `v0.17.3` | 2026-09-13 | [WO-128](../work-orders/WO-128-fresh-gates-pass-first-time.md) Fresh gates pass first time | patch | compiler 0.9.1, console 0.1.5, kernel 0.2.1, skeleton 0.15.3 |
| `v0.17.2` | 2026-09-12 | [WO-125](../work-orders/WO-125-codex-effort-selection.md) Codex effort selection | patch | compiler 0.9.1, console 0.1.4, kernel 0.2.1, skeleton 0.15.2 |
| `v0.17.1` | 2026-09-11 | [WO-043](../work-orders/WO-043-typed-dependency-truth.md) Typed dependency truth | patch | compiler 0.9.1, console 0.1.4, kernel 0.2.1, skeleton 0.15.1 |
| `v0.17.0` | 2026-09-11 | [WO-127](../work-orders/WO-127-release-close-recovery.md) Preserve retained worktree state and unblock release close; [WO-126](../work-orders/WO-126-process-debt.md) Process debt | minor | compiler 0.9.0, console 0.1.3, kernel 0.2.1, skeleton 0.15.0 |
| `v0.16.0` | 2026-09-09 | [WO-042](../work-orders/WO-042-authority-provenance.md) Authority provenance and monotone envelopes | minor | compiler 0.8.0, console 0.1.2, kernel 0.2.1, skeleton 0.14.0 |
| `v0.15.0` | 2026-09-08 | [WO-039](../work-orders/WO-039-harness-lowering.md) Harness lowering; [WO-109](../work-orders/WO-109-shape-first-source-remine.md) Re-mining Well | minor | compiler 0.7.0, console 0.1.1, kernel 0.2.1, skeleton 0.13.0 |
| `v0.14.0` | 2026-09-07 | [WO-032](../work-orders/WO-032-uifa-actor-board.md) UIFA v0 | minor | compiler 0.6.0, console 0.1.0, kernel 0.2.1, skeleton 0.12.1 |
| `v0.13.3` | 2026-09-07 | [WO-041](../work-orders/WO-041-plan-refutation-mechanism.md) Plan refutation as a mechanism | patch | compiler 0.6.0, kernel 0.2.1, skeleton 0.12.1 |
| `v0.13.2` | 2026-09-07 | [WO-038](../work-orders/WO-038-license-posture-lands.md) License posture lands in package metadata, publication guards, and the contribution rule | patch | compiler 0.6.0, kernel 0.2.1, skeleton 0.12.0 |
| `v0.13.1` | 2026-09-06 | [WO-108](../work-orders/WO-108-mutation-probe.md) Mutation evidence campaign for the current kernel, compiler, and skeleton | patch | compiler 0.6.0, kernel 0.2.1, skeleton 0.12.0 |
| `v0.13.0` | 2026-09-06 | [WO-011](../work-orders/WO-011-feedback-compiler.md) Feedback compiler v1 | minor | compiler 0.6.0, kernel 0.2.1, skeleton 0.12.0 |
| `v0.12.0` | 2026-09-06 | [WO-010](../work-orders/WO-010-independent-verification.md) Independent verification | minor | compiler 0.5.0, kernel 0.2.1, skeleton 0.11.0 |
| `v0.11.0` | 2026-09-06 | [WO-022](../work-orders/WO-022-senses.md) Senses | minor | compiler 0.4.0, kernel 0.2.1, skeleton 0.10.0 |
| `v0.10.1` | 2026-09-06 | [WO-031](../work-orders/WO-031-actor-usage-projection.md) Actor usage projection | patch | compiler 0.3.0, kernel 0.2.1, skeleton 0.9.0 |
| `v0.10.0` | 2026-09-05 | [WO-009](../work-orders/WO-009-real-disposable-worker.md) Real disposable worker | minor | compiler 0.3.0, kernel 0.2.1, skeleton 0.9.0 |
| `v0.9.0` | 2026-09-05 | [WO-029](../work-orders/WO-029-pinned-artifact-identity.md) Pinned artifact identity | minor | compiler 0.3.0, kernel 0.2.1, skeleton 0.8.0 |
| `v0.8.0` | 2026-09-05 | [WO-021](../work-orders/WO-021-control-plane-beacons.md) Beacons for the control plane | minor | compiler 0.2.0, kernel 0.2.1, skeleton 0.7.0 |
| `v0.7.0` | 2026-09-05 | [WO-030](../work-orders/WO-030-concurrent-control-state.md) Concurrent control state | minor | compiler 0.2.0, kernel 0.2.1, skeleton 0.6.0 |
| `v0.6.0` | 2026-09-05 | [WO-020](../work-orders/WO-020-beacon-codebook.md) Beacons | minor | compiler 0.2.0, kernel 0.2.1, skeleton 0.6.0 |
| `v0.5.2` | 2026-09-05 | [WO-026](../work-orders/WO-026-work-order-index.md) Work-order index | patch | compiler 0.2.0, kernel 0.2.1, skeleton 0.5.0 |
| `v0.5.1` | 2026-09-04 | [WO-028](../work-orders/WO-028-control-event-time.md) Control-event time | patch | compiler 0.2.0, kernel 0.2.1, skeleton 0.5.0 |
| `v0.5.0` | 2026-09-04 | [WO-023](../work-orders/WO-023-compile-entropy-reducer.md) Compile the Entropy Reducer | minor | compiler 0.2.0, kernel 0.2.1, skeleton 0.5.0 |
| `v0.4.1` | 2026-09-04 | [WO-018](../work-orders/WO-018-control-plane-consolidation.md) Control-plane consolidation | patch | compiler 0.1.0, kernel 0.2.1, skeleton 0.4.0 |
| `v0.4.0` | 2026-09-04 | [WO-008](../work-orders/WO-008-composition-compiler.md) Composition compiler v1 | minor | compiler 0.1.0, kernel 0.2.0, skeleton 0.4.0 |
| `v0.3.6` | 2026-09-03 | [WO-016](../work-orders/WO-016-skeleton-reactor.md) Skeleton reactor | patch | kernel 0.2.0, skeleton 0.3.2 |
| `v0.3.5` | 2026-09-03 | [WO-017](../work-orders/WO-017-kernel-truthfulness.md) Kernel truthfulness; [WO-027](../work-orders/WO-027-local-inference-probe.md) Local inference probe | patch | kernel 0.2.0, skeleton 0.3.1 |
| `v0.3.4` | 2026-09-03 | [WO-019](../work-orders/WO-019-effort-truth.md) Effort truth | patch | kernel 0.1.0, skeleton 0.3.0 |
| `v0.3.3` | 2026-09-03 | [WO-025](../work-orders/WO-025-version-bearing-surfaces.md) Version-bearing surfaces | patch | kernel 0.1.0, skeleton 0.3.0 |
| `v0.3.2` | 2026-09-03 | [WO-024](../work-orders/WO-024-release-notes-surfaced.md) Release notes surfaced | patch | kernel 0.1.0, skeleton 0.2.0 |
| `v0.3.1` | 2026-09-02 | [WO-013](../work-orders/WO-013-portable-fixture-temp-roots.md) Portable temporary roots for shell test fixtures | patch | kernel 0.1.0, skeleton 0.2.0 |
| `v0.3.0` | 2026-09-02 | [WO-007](../work-orders/WO-007-audit-record-baseline.md) Audit-record baseline (three projections) | minor | kernel 0.1.0, skeleton 0.2.0 |
| `v0.2.3` | 2026-09-02 | [WO-015](../work-orders/WO-015-release-cadence-parser.md) Release-manifest cadence parser repair; [WO-006](../work-orders/WO-006-publication-bootstrap.md) Publication bootstrap (two contents, one staleness loop) | patch | kernel 0.1.0, skeleton 0.2.0 |
| `v0.2.2` | 2026-09-01 | [WO-005](../work-orders/WO-005-capability-table.md) Capability table v1; [WO-101](../work-orders/WO-101-program-and-hash-corpus.md) Program stepper enumeration, continuation round-trip, and hash-identity corpus | patch | kernel 0.1.0, skeleton 0.2.0 |
| `v0.2.1` | 2026-09-01 | [WO-012](../work-orders/WO-012-release-gate-path-quoting.md) Release-gate path quoting fix; [WO-004](../work-orders/WO-004-environment-truth-addendum.md) Environment truth addendum and lifecycle corrections | patch | kernel 0.1.0, skeleton 0.2.0 |
| `v0.2.0` | 2026-08-31 | [WO-003](../work-orders/WO-003-walking-skeleton.md) Walking skeleton (fake executor) | initial | kernel 0.1.0, skeleton 0.2.0 |

<!-- dotln-release-history:end -->
